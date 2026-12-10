// Package throttle limita uma ação cara ou perigosa que vem de um botão (ADR-053): uma de cada vez e no máximo uma
// a cada intervalo. Quem clica sem parar (ou chama o método exposto direto do JavaScript) não consegue repetir a
// consulta ao mod.io nem reiniciar o servidor em sequência. O relógio vem de fora (testes).
package throttle

import (
	"sync"
	"time"
)

// Gate deixa passar uma ação por vez e no máximo uma a cada Every. O valor zero deixa passar sempre (uma por vez).
type Gate struct {
	Every time.Duration

	mu   sync.Mutex
	last time.Time
	busy bool
}

// Begin tenta começar a ação em now. ok=false: outra está em andamento ou a última começou há menos de Every; wait
// diz quanto falta (zero se outra está em andamento). Com ok=true, chame End ao terminar. Uma ação que falhou também
// conta para o intervalo: o erro não abre espaço para repetir em sequência.
func (g *Gate) Begin(now time.Time) (ok bool, wait time.Duration) {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.busy {
		return false, 0
	}
	if !g.last.IsZero() {
		if left := g.last.Add(g.Every).Sub(now); left > 0 {
			return false, left
		}
	}
	g.busy, g.last = true, now
	return true, 0
}

// End marca o fim da ação começada com Begin.
func (g *Gate) End() {
	g.mu.Lock()
	g.busy = false
	g.mu.Unlock()
}

// Next diz quando a próxima ação pode começar (zero se já pode).
func (g *Gate) Next() time.Time {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.last.IsZero() {
		return time.Time{}
	}
	return g.last.Add(g.Every)
}
