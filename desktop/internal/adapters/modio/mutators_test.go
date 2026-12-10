package modio

import (
	"os"
	"reflect"
	"testing"
)

// 09/12/2026: na comunidade, mutators de mods inscritos não apareciam na lista, sem dizer por quê (ADR-050).
func TestPendingMutators(t *testing.T) {
	const server, player = 10, 20
	mod := func(id int, name string, state int, subs []int, tags ...string) Installed {
		return Installed{Mod: Mod{ID: id, Name: name}, State: state, Subscribers: subs, Tags: tags}
	}
	all := []Installed{
		mod(1, "Ready", StateInstalled, []int{server}, "Mutator"),             // na lista de mutators
		mod(2, "Player only", StateInstalled, []int{player}, "Mutator"),       // inscrito no jogo
		mod(3, "Waiting", 0, []int{server, player}, "Mutator"),                // o servidor ainda vai baixar
		mod(4, "A map", 0, []int{player}, "Checkpoint"),                       // não é mutator
		mod(5, "Player now server", StateInstalled, []int{player}, "Mutator"), // a conta do servidor se inscreveu depois
	}
	subs := []Mod{{ID: 5, Name: "Player now server", Mutator: true}, {ID: 6, Name: "New one", Mutator: true},
		{ID: 1, Name: "Ready", Mutator: true}, {ID: 7, Name: "Map", Mutator: false}}
	got := PendingMutators(all, server, subs)
	want := []PendingMutator{
		{ModID: 6, ModName: "New one", Reason: PendingNotDownloaded},
		{ModID: 5, ModName: "Player now server", Reason: PendingNotDownloaded},
		{ModID: 2, ModName: "Player only", Reason: PendingOtherAccount},
		{ModID: 3, ModName: "Waiting", Reason: PendingNotDownloaded},
	}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("got %+v", got)
	}
	var a apiMod
	a.Tags = append(a.Tags, struct {
		Name string `json:"name"`
	}{"mutator"})
	if !a.toMod().Mutator {
		t.Error("tag Mutator not read")
	}
	// Servidor sem conta: os mods de mutator do jogo pedem a autorização.
	for _, p := range PendingMutators(all, 0, nil) {
		if p.Reason != PendingNoServerAccount {
			t.Errorf("no server account %+v", p)
		}
	}
}

// Teste opcional com os mods instalados nesta máquina (SSA_MODIO_TEST=1): só lê.
func TestMutatorsReal(t *testing.T) {
	if os.Getenv("SSA_MODIO_TEST") == "" {
		t.Skip("set SSA_MODIO_TEST=1 to read the installed mods")
	}
	for _, m := range Mutators(RootDir()) {
		t.Logf("%s (mod %d)", m.ID, m.ModID)
	}
	for _, s := range Scenarios(RootDir()) {
		t.Logf("%s · %s (mod %d)", s.Map, s.Scenario, s.ModID)
	}
}
