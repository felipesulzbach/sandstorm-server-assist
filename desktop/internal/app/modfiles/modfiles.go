// Package modfiles apaga um mod baixado para o servidor baixar de novo (ADR-037).
//
// O mod.io do servidor baixa os mods inscritos ao iniciar. Sem o mod no disco (pasta e registro no state.json), a
// próxima partida o baixa outra vez: é o jeito de consertar um mod corrompido ou forçar a versão mais nova. O
// servidor precisa estar parado, porque ele regrava o state.json ao fechar e desfaria a mudança.
package modfiles

import (
	"strconv"
	"sync"
	"time"

	"sandstorm-server-assist/desktop/internal/domain/problems"
	"sandstorm-server-assist/desktop/internal/domain/throttle"
)

// Deps são as partes do sistema que o serviço usa (dublês nos testes).
type Deps struct {
	// Running diz se o servidor está rodando.
	Running func() bool
	// Busy diz se há outra tarefa que não pode rodar junto (instalação do servidor).
	Busy        func() bool
	StopAndWait func() error
	Start       func() error
	// Remove apaga a pasta do mod e o registro dele no state.json.
	Remove func(id int) error
	// RemoveAll apaga todos os mods baixados; Logout apaga a sessão do mod.io do servidor (ADR-047). Podem ser nil.
	RemoveAll func() error
	Logout    func() error
	Log       func(text, level string)
	// Pending conta os mods inscritos que ainda não estão no disco; Transitioning diz se o servidor está iniciando
	// ou parando (ADR-053). Now é o relógio. Podem ser nil.
	Pending       func() int
	Transitioning func() bool
	Now           func() time.Time
}

// Service faz um pedido por vez.
type Service struct {
	d        Deps
	mu       sync.Mutex
	busy     bool
	download throttle.Gate
}

// New cria o serviço.
func New(d Deps) *Service { return &Service{d: d, download: throttle.Gate{Every: DownloadEvery}} }

// Delete apaga o mod. redownload=true inicia o servidor logo depois, e ele baixa o mod de novo (se o mod continua
// inscrito). Com o servidor rodando, só "apagar e baixar de novo" é aceito: o servidor para, o mod é apagado e o
// servidor volta. Se apagar falhar depois de parar, o servidor volta como estava.
func (s *Service) Delete(id int, redownload bool) error {
	if id <= 0 {
		return problems.Field("mod", "validation.modId", "value", strconv.Itoa(id))
	}
	if !s.lock() {
		return problems.New(problems.Busy, "")
	}
	defer s.unlock()
	if s.d.Busy != nil && s.d.Busy() {
		return problems.New(problems.Busy, "")
	}
	running := s.d.Running()
	if running && !redownload {
		return problems.New(problems.ServerRunning, "")
	}
	name := "mod " + strconv.Itoa(id)
	if running {
		s.d.Log("Stopping the server to delete "+name, "info")
		if err := s.d.StopAndWait(); err != nil {
			return err
		}
	}
	if err := s.d.Remove(id); err != nil {
		s.d.Log("Could not delete "+name+": "+err.Error(), "error")
		if running {
			_ = s.d.Start()
		}
		return problems.Wrap(problems.ModDelete, err)
	}
	s.d.Log("Deleted "+name+"; the server downloads it again on its next start if it is still subscribed", "info")
	if redownload {
		s.d.Log("Starting the server to download "+name+" again", "info")
		return s.d.Start()
	}
	return nil
}

// DownloadEvery é o intervalo mínimo entre dois "baixar mods novos" (ADR-053): cada um inicia ou reinicia o
// servidor, e repetir em sequência derrubaria a partida várias vezes.
const DownloadEvery = 2 * time.Minute

// DownloadNew baixa os mods inscritos que ainda não estão no disco (ADR-038). Quem baixa é o mod.io do servidor, e
// só ao iniciar: com o servidor parado, ele inicia; rodando, ele reinicia (o mod novo não entra numa partida em
// andamento). Depois do download o runner reinicia uma vez sozinho para montar todos os mods (ADR-017).
//
// Proteções (ADR-053), aqui e não só na tela: sem mod novo, não faz nada (started=false); com o servidor iniciando
// ou parando, ou menos de DownloadEvery depois do último, recusa com Busy.
func (s *Service) DownloadNew() (started bool, err error) {
	if !s.lock() {
		return false, problems.New(problems.Busy, "")
	}
	defer s.unlock()
	if s.d.Busy != nil && s.d.Busy() {
		return false, problems.New(problems.Busy, "")
	}
	if s.d.Pending != nil && s.d.Pending() == 0 {
		s.d.Log("No new mods to download: every subscribed mod is already on disk", "info")
		return false, nil
	}
	if s.d.Transitioning != nil && s.d.Transitioning() {
		return false, problems.New(problems.Busy, "")
	}
	if ok, _ := s.download.Begin(s.now()); !ok {
		s.d.Log("Download of new mods refused: the last one was less than 2 minutes ago", "warn")
		return false, problems.New(problems.Busy, "")
	}
	defer s.download.End()
	if s.d.Running() {
		s.d.Log("Restarting the server to download the new mods", "info")
		if err := s.d.StopAndWait(); err != nil {
			return false, err
		}
	} else {
		s.d.Log("Starting the server to download the new mods", "info")
	}
	if err := s.d.Start(); err != nil {
		return false, err
	}
	return true, nil
}

func (s *Service) now() time.Time {
	if s.d.Now != nil {
		return s.d.Now()
	}
	return time.Now()
}

// Clear apaga, para começar do zero (ADR-047), os mods baixados (mods) e a autorização do servidor no mod.io
// (session). O servidor precisa estar parado: ele regrava o state.json ao fechar.
func (s *Service) Clear(mods, session bool) error {
	if !mods && !session {
		return nil
	}
	if !s.lock() {
		return problems.New(problems.Busy, "")
	}
	defer s.unlock()
	if s.d.Busy != nil && s.d.Busy() {
		return problems.New(problems.Busy, "")
	}
	if s.d.Running() {
		return problems.New(problems.ServerRunning, "")
	}
	if mods && s.d.RemoveAll != nil {
		if err := s.d.RemoveAll(); err != nil {
			s.d.Log("Could not delete every downloaded mod: "+err.Error(), "error")
			return problems.Wrap(problems.ModDelete, err)
		}
		s.d.Log("Deleted every downloaded mod (start from scratch)", "info")
	}
	if session && s.d.Logout != nil {
		if err := s.d.Logout(); err != nil {
			return problems.Wrap(problems.ModDelete, err)
		}
		s.d.Log("Removed the server's mod.io authorization (start from scratch)", "info")
	}
	return nil
}

func (s *Service) lock() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.busy {
		return false
	}
	s.busy = true
	return true
}

func (s *Service) unlock() {
	s.mu.Lock()
	s.busy = false
	s.mu.Unlock()
}
