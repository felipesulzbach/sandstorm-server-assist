package modfiles

import (
	"errors"
	"reflect"
	"testing"
	"time"

	"sandstorm-server-assist/desktop/internal/domain/problems"
)

type rig struct {
	running, busy bool
	removeErr     error
	calls         []string
}

func (r *rig) service() *Service {
	return New(Deps{
		Running: func() bool { return r.running },
		Busy:    func() bool { return r.busy },
		StopAndWait: func() error {
			r.calls = append(r.calls, "stop")
			r.running = false
			return nil
		},
		Start: func() error {
			r.calls = append(r.calls, "start")
			r.running = true
			return nil
		},
		Remove: func(id int) error {
			r.calls = append(r.calls, "remove")
			return r.removeErr
		},
		Log: func(string, string) {},
	})
}

func code(err error) string {
	var pe *problems.Error
	if errors.As(err, &pe) {
		return pe.Code
	}
	return ""
}

func TestDeleteWithServerStopped(t *testing.T) {
	r := &rig{}
	if err := r.service().Delete(42, false); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(r.calls, []string{"remove"}) {
		t.Fatalf("só apagar: %v", r.calls)
	}
	r.calls = nil
	if err := r.service().Delete(42, true); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(r.calls, []string{"remove", "start"}) {
		t.Fatalf("apagar e baixar: %v", r.calls)
	}
}

// Com o servidor rodando: para, apaga e inicia (o servidor regravaria o state.json ao fechar).
func TestDeleteWithServerRunning(t *testing.T) {
	r := &rig{running: true}
	if err := r.service().Delete(42, false); code(err) != problems.ServerRunning || r.calls != nil {
		t.Fatalf("só apagar com o servidor rodando: %v %v", err, r.calls)
	}
	if err := r.service().Delete(42, true); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(r.calls, []string{"stop", "remove", "start"}) {
		t.Fatalf("%v", r.calls)
	}
}

// Falha ao apagar depois de parar: o servidor volta como estava.
func TestDeleteFailureRestoresServer(t *testing.T) {
	r := &rig{running: true, removeErr: errors.New("in use")}
	if err := r.service().Delete(42, true); code(err) != problems.ModDelete {
		t.Fatalf("%v", err)
	}
	if !reflect.DeepEqual(r.calls, []string{"stop", "remove", "start"}) {
		t.Fatalf("%v", r.calls)
	}
}

func TestDeleteRefusals(t *testing.T) {
	r := &rig{busy: true}
	if err := r.service().Delete(42, true); code(err) != problems.Busy || r.calls != nil {
		t.Fatalf("instalação em andamento: %v %v", err, r.calls)
	}
	var pe *problems.Error
	if err := (&rig{}).service().Delete(0, true); !errors.As(err, &pe) || pe.Msg != "validation.modId" {
		t.Fatalf("id 0: %v", err)
	}
}

// Mods inscritos e ainda não baixados: o servidor baixa ao iniciar (parado: inicia; rodando: reinicia).
func TestDownloadNew(t *testing.T) {
	r := &rig{}
	if started, err := r.service().DownloadNew(); err != nil || !started {
		t.Fatal(started, err)
	}
	if !reflect.DeepEqual(r.calls, []string{"start"}) {
		t.Fatalf("parado: %v", r.calls)
	}
	r = &rig{running: true}
	if _, err := r.service().DownloadNew(); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(r.calls, []string{"stop", "start"}) {
		t.Fatalf("rodando: %v", r.calls)
	}
	r = &rig{busy: true}
	if _, err := r.service().DownloadNew(); code(err) != problems.Busy || r.calls != nil {
		t.Fatalf("instalação em andamento: %v %v", err, r.calls)
	}
}

// ADR-053: clicar sem parar (ou chamar o método do JavaScript) não reinicia o servidor em sequência.
func TestDownloadNewProtections(t *testing.T) {
	now := time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)
	pending, moving := 2, false
	r := &rig{running: true}
	d := r.service().d
	d.Pending = func() int { return pending }
	d.Transitioning = func() bool { return moving }
	d.Now = func() time.Time { return now }
	s := New(d)

	if started, err := s.DownloadNew(); err != nil || !started {
		t.Fatal(started, err)
	}
	r.calls = nil
	// Logo depois: recusado, sem parar o servidor.
	now = now.Add(30 * time.Second)
	if _, err := s.DownloadNew(); code(err) != problems.Busy || r.calls != nil {
		t.Fatalf("30 s depois: %v %v", err, r.calls)
	}
	// Passado o intervalo, mas o servidor ainda iniciando: recusado.
	now = now.Add(DownloadEvery)
	moving = true
	if _, err := s.DownloadNew(); code(err) != problems.Busy || r.calls != nil {
		t.Fatalf("iniciando: %v %v", err, r.calls)
	}
	// Nada novo para baixar: não mexe no servidor.
	moving, pending = false, 0
	if started, err := s.DownloadNew(); err != nil || started || r.calls != nil {
		t.Fatalf("sem mod novo: %v %v %v", started, err, r.calls)
	}
	pending = 1
	if started, err := s.DownloadNew(); err != nil || !started {
		t.Fatalf("depois do intervalo: %v %v", started, err)
	}
}

// Começar do zero (ADR-047): mods e autorização do mod.io só com o servidor parado.
func TestClear(t *testing.T) {
	var calls []string
	d := Deps{
		Running:   func() bool { return false },
		RemoveAll: func() error { calls = append(calls, "mods"); return nil },
		Logout:    func() error { calls = append(calls, "session"); return nil },
		Log:       func(string, string) {},
	}
	if err := New(d).Clear(true, true); err != nil || !reflect.DeepEqual(calls, []string{"mods", "session"}) {
		t.Fatalf("%v %v", err, calls)
	}
	calls = nil
	if err := New(d).Clear(false, false); err != nil || calls != nil {
		t.Fatalf("nada pedido: %v %v", err, calls)
	}
	d.Running = func() bool { return true }
	if err := New(d).Clear(true, false); code(err) != problems.ServerRunning || calls != nil {
		t.Fatalf("servidor rodando: %v %v", err, calls)
	}
}
