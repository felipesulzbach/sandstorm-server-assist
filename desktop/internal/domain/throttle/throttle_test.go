package throttle

import (
	"sync"
	"testing"
	"time"
)

var t0 = time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)

func TestGateInterval(t *testing.T) {
	g := &Gate{Every: 30 * time.Second}
	if ok, _ := g.Begin(t0); !ok {
		t.Fatal("a primeira passa")
	}
	g.End()
	if ok, wait := g.Begin(t0.Add(10 * time.Second)); ok || wait != 20*time.Second {
		t.Fatalf("10 s depois: ok=%v wait=%v", ok, wait)
	}
	if ok, _ := g.Begin(t0.Add(30 * time.Second)); !ok {
		t.Fatal("30 s depois passa")
	}
	g.End()
	if got := g.Next(); !got.Equal(t0.Add(60 * time.Second)) {
		t.Fatalf("próxima: %v", got)
	}
}

// Enquanto uma está em andamento, nenhuma outra passa, nem depois do intervalo.
func TestGateOneAtATime(t *testing.T) {
	g := &Gate{Every: time.Second}
	if ok, _ := g.Begin(t0); !ok {
		t.Fatal("a primeira passa")
	}
	if ok, wait := g.Begin(t0.Add(time.Hour)); ok || wait != 0 {
		t.Fatalf("em andamento: ok=%v wait=%v", ok, wait)
	}
	g.End()
	if ok, _ := g.Begin(t0.Add(time.Hour)); !ok {
		t.Fatal("depois de terminar passa")
	}
}

// Muitos cliques ao mesmo tempo: só um passa.
func TestGateConcurrent(t *testing.T) {
	g := &Gate{Every: time.Minute}
	var wg sync.WaitGroup
	var mu sync.Mutex
	passed := 0
	for range 50 {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if ok, _ := g.Begin(t0); ok {
				mu.Lock()
				passed++
				mu.Unlock()
			}
		}()
	}
	wg.Wait()
	if passed != 1 {
		t.Fatalf("passaram %d", passed)
	}
	if !(&Gate{}).Next().IsZero() {
		t.Fatal("sem ação, a próxima pode já")
	}
}
