package desktop

import (
	"context"
	"fmt"
	"sort"
	"strings"
	"sync"
	"time"

	"sandstorm-server-assist/desktop/internal/adapters/modio"
	"sandstorm-server-assist/desktop/internal/app/runner"
	"sandstorm-server-assist/desktop/internal/domain/problems"
	"sandstorm-server-assist/desktop/internal/domain/throttle"
)

// SubsEvery é o intervalo mínimo entre duas consultas das inscrições ao mod.io (ADR-053). Dentro dele, o app
// devolve a última lista lida, sem pedir de novo.
const SubsEvery = 30 * time.Second

// subscriptions guarda a última lista de inscrições da conta do servidor no mod.io. Uma consulta por vez e no
// máximo uma a cada SubsEvery, venha o pedido da tela ou de uma chamada direta ao método exposto (ADR-053).
type subscriptions struct {
	mu   sync.Mutex
	list []modio.Mod
	at   time.Time
	gate throttle.Gate
}

func newSubscriptions() *subscriptions { return &subscriptions{gate: throttle.Gate{Every: SubsEvery}} }

func (c *subscriptions) get() ([]modio.Mod, time.Time) {
	c.mu.Lock()
	defer c.mu.Unlock()
	return append([]modio.Mod(nil), c.list...), c.at
}

// refresh lê as inscrições do mod.io, se o intervalo deixar. fresh=false: devolveu a lista guardada sem pedir.
func (c *subscriptions) refresh() (fresh bool, err error) {
	if ok, _ := c.gate.Begin(time.Now()); !ok {
		return false, nil
	}
	defer c.gate.End()
	uf, err := modio.UserFile()
	if err != nil {
		return false, problems.Wrap(problems.ModioNotAuthorized, err)
	}
	sess, token, _ := modio.ReadSession(uf)
	if !sess.Valid || token == "" {
		return false, problems.New(problems.ModioNotAuthorized, "")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	list, err := modio.New().Subscribed(ctx, token)
	if err != nil {
		return false, err
	}
	c.mu.Lock()
	c.list, c.at = list, time.Now()
	c.mu.Unlock()
	return true, nil
}

// modsView monta a lista de mods: o que está instalado, o que está inscrito e o que acontece agora no servidor.
func (a *app) modsView() ModsView {
	root := modio.RootDir()
	v := ModsView{Session: modioSession(), Root: root, NextCheck: a.subs.gate.Next()}
	sec, _ := a.cfg.SecretsState()
	v.HasAPIKey, v.HasEmail = sec["modioApiKey"], sec["modioEmail"]
	v.GameKey = modio.GameAPIKey(a.cfg.Profile().ServerDir) != ""
	rows := map[int]*ModRow{}
	get := func(id int) *ModRow {
		if r, ok := rows[id]; ok {
			return r
		}
		r := &ModRow{ID: id}
		rows[id] = r
		return r
	}
	if inst, err := modio.ServerInstalled(root); err == nil {
		for _, m := range inst {
			r := get(m.ID)
			r.Name, r.Size, r.Installed, r.OnDisk = m.Name, m.Size, true, m.SizeOnDisk
		}
	}
	subs, at := a.subs.get()
	v.SubscribedAt = at
	for _, m := range subs {
		r := get(m.ID)
		r.Subscribed = true
		if r.Name == "" {
			r.Name = m.Name
		}
		if r.Size == 0 {
			r.Size = m.Size
		}
	}
	for _, m := range a.sel().runner.Status().Mods {
		r := get(m.ID)
		r.Live, r.Done = m.State, m.Done
		if r.Name == "" {
			r.Name = m.Name
		}
		if m.Total > 0 {
			r.Size = m.Total
		}
	}
	for _, r := range rows {
		// Desinstalado pelo servidor nesta partida e sem arquivos: some da lista.
		if r.Live == "removed" && !r.Installed {
			continue
		}
		if r.Name == "" {
			r.Name = fmt.Sprintf("#%d", r.ID)
		}
		v.Mods = append(v.Mods, *r)
	}
	sort.Slice(v.Mods, func(i, j int) bool { return strings.ToLower(v.Mods[i].Name) < strings.ToLower(v.Mods[j].Name) })
	return v
}

// newMods são os mods inscritos que ainda não estão no disco nem baixando agora (ADR-038).
func newMods(rows []ModRow) []ModRow {
	var out []ModRow
	for _, r := range rows {
		if r.Subscribed && !r.Installed && r.Live == "" {
			out = append(out, r)
		}
	}
	return out
}

// transitioning diz se o servidor escolhido está iniciando, esperando a vez ou parando.
func (a *app) transitioning() bool {
	switch a.sel().runner.Status().Phase {
	case runner.Waiting, runner.Starting, runner.Modio, runner.Mods, runner.Traveling, runner.Stopping:
		return true
	}
	return false
}
