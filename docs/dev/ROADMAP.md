# Roadmap

> Living document, updated at each step. Last update: 2026-12-21 (player reinforcement waves, ADR-054).
> See also: [Architecture](../ARCHITECTURE.md) · [Decisions](../DECISIONS.md) · [Dev log](DEVLOG.md) ·
> [Releasing](../RELEASING.md)

## Status

| Phase                                | What it delivers                                                                                             | Status  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------- |
| 0. Foundation                        | Docs, Wails 2 + React, scripts, lint, tests, `security-audit` skill                                          | ✅ Done |
| 1. Profile, vault and settings       | Profile, DPAPI vault, Server screen with "How to get it?" guides, import an existing server                  | ✅ Done |
| 2. Install with progress             | SteamCMD download (Valve signature checked), install/update/verify with bar, speed and time left             | ✅ Done |
| 3. Start and follow                  | Command line in Go, start/stop/restart, phases from the log, server started outside the app                  | ✅ Done |
| 4. mod.io                            | Request a code, authorize (back to `none` by itself), API key from the log, mods with progress               | ✅ Done |
| 5. Errors and logs                   | Error catalog (what/cause/solution + links), log drawer closed by default, filters, mask                     | ✅ Done |
| 6. Backup and restore                | `.ssbackup` (Argon2id + AES-256-GCM), create, check and restore on another folder or PC                      | ✅ Done |
| 7. Languages                         | en-US (default), pt-PT, es-ES, ru, uk; a test checks every key                                               | ✅ Done |
| 8. Public project                    | Apache 2.0, NOTICE, DISCLAIMER, CONTRIBUTING, SECURITY, no personal data in code                             | ✅ Done |
| 9. Appearance                        | 5 color themes and 4 layout skins (ADR-011)                                                                  | ✅ Done |
| 10. Distribution                     | App icon, portable zip with the legal files                                                                  | ✅ Done |
| 11. Existing server (ADR-013)        | Fill the fields from a configured server (log + ini/txt), ask to keep or overwrite                           | ✅ Done |
| 12. Installer and updates            | Per-user installer, signed automatic updates, terms and privacy acceptance (ADR-014/015)                     | ✅ Done |
| 13. Download page                    | Static page on the author's server (ADR-016), now a bridge only                                              | ✅ Done |
| 14–15. First real use (0.1.1–0.1.2)  | Restart once when new mods leave others out (ADR-017), logs per run and cleanup (ADR-018)                    | ✅ Done |
| 16–19. Server control (0.1.3)        | Map change by RCON, messages, neutral network texts, game rules, players, automation, Discord, profiles      | ✅ Done |
| 20–26. Mods and fixes (0.1.4–0.1.10) | Mod mutators and maps, screen error protection, own-server recognition, map change fixes (ADR-023 to 031)    | ✅ Done |
| 27. Community release (0.2.0)        | GitHub Releases updates, local port diagnosis, Feedback page, English docs in 5 languages (ADR-032 to 035)   | ✅ Done |
| 28. Installation feedback (0.2.1)    | Progress, result and errors next to the button; task shown as soon as it starts; Check SteamCMD (ADR-036)    | ✅ Done |
| 29. Delete a mod (0.2.1)             | Delete a downloaded mod so the server downloads it again, now or on the next start (ADR-037)                 | ✅ Done |
| 30. Download new mods now (0.2.1)    | Subscribed mods not on disk: start or restart the server to download them (ADR-038)                          | ✅ Done |
| 31. Mods with problems (0.2.1)       | Conflicts between mods, mod of a crash message, server error names the mod (ADR-039)                         | ✅ Done |
| 32. Every player listed (0.2.2)      | `listplayers` read as one row of records; players by score, bots folded                                      | ✅ Done |
| 33. Server rules offered (0.2.2)     | Game rules tab offers the rules the server's Game.ini already sets (ADR-040)                                 | ✅ Done |
| 34. Refused mutators (0.2.2)         | Warn when the server refuses a mutator on the current map, read from its log (ADR-041)                       | ✅ Done |
| 35. SteamCMD folder (0.2.3)          | Refuse a SteamCMD folder inside the server folder, and the other way around (ADR-042)                        | ✅ Done |
| 36. Mutator mods not ready (0.3.5)   | Subscribed mutator mods the server cannot use yet listed with the reason (ADR-050)                           | ✅ Done |
| 37. French (0.3.6)                   | App, installer, README and user guide in French (ADR-051)                                                    | ✅ Done |
| 38. Unsaved changes (0.3.6)          | Save bar always in view and a warning before leaving the Server page without saving (ADR-052)                | ✅ Done |
| 39. Check for new mods (0.3.6)       | One button reads mod.io subscriptions and downloads new mods; limits in Go against repeated clicks (ADR-053) | ✅ Done |

Details of each version are in the [dev log](DEVLOG.md) and in the [changelog](../../CHANGELOG.md).

## Phase 27 · Community release (0.2.0)

- **Updates from GitHub Releases** (ADR-032): `adapters/updater` reads `releases/latest/download/latest.json` and
  downloads `releases/download/v<version>/<installer>`; `netx` allows GitHub hosts; `npm run release:publish`
  publishes the release with notes from `CHANGELOG.md`.
- **Port diagnosis from the PC** (ADR-033): `domain/netcheck` (rules), `adapters/netdiag` (STUN, UPnP read only,
  A2S, Steam `GetServersAtAddress`); new screen with verdict, items and the "test with a friend" steps.
- **Feedback** (ADR-034): `domain/report`, `ReportAPI`, Feedback page, GitHub issue forms in `.github/ISSUE_TEMPLATE`.
- **Docs** (ADR-035): all docs in English; README and user guide in 5 languages with a language bar; `npm test`
  checks the translations' structure; credits in README, About and `NOTICE`.
- Terms and privacy version 2026-11-11 (new hosts: GitHub, STUN, Steam Web API).
- Verified: Go and front-end tests (new: netcheck rules, STUN parser, UPnP against a fake router, A2S against a fake
  server, report zip masking, i18n codes), lint, typecheck, audits.
- Real network check (`SSA_NETDIAG_E2E=1 go test ./internal/adapters/netdiag/ -run TestRealNetwork -v`): STUN
  found the public IP; the maintainer's router does not answer UPnP, which shows as information. Screenshots taken
  from the dev app with empty temporary data and demo values (no real IP, server or player).

- **Published** on 2026-11-11: GitHub Release `v0.2.0` (installer, portable zip, `latest.json`, `SHA256SUMS.txt`)
  and, as the bridge, on the old download server. Both `latest.json` point to 0.2.0 and serve the same installer
  (SHA-256 checked after download).

## Phase 28 · Installation feedback (0.2.1)

- `installer.begin` notifies the screen at once; `State` gains `last`, `validate`, `upToDate` and `present`;
  `steamcmd.Parse` reads "already up to date".
- `InstallPage`: `TaskPanel` in the SteamCMD and server cards (progress with Cancel, result, error), scrolled into
  view on start; the old "Progress" card at the top is gone. **Check SteamCMD** when it is present. ADR-036.
- Verified: Go tests (notify on start, up-to-date parsing) and front-end tests of the panel; not run against the
  real server folder.

## Phase 29 · Delete a downloaded mod (0.2.1)

- `modio.RemoveInstalled` (state.json entry and folder), `app/modfiles` (stop, delete, start), `ServerAPI.DeleteMod`;
  delete button with the confirmation on each downloaded mod's row. ADR-037.
- Verified: adapter test with the real `state.json` shape, use case tests (stopped, running, failure, busy) and
  front-end tests of the row; not run on the real mods.

## Phase 30 · Download new mods now (0.2.1)

- `modfiles.DownloadNew` (start, or stop and start), `ServerAPI.DownloadNewMods`; `PendingMods` above the Mods table
  with the confirmation for a running server. ADR-038.
- Verified: use case and front-end tests; not run on the real server.

## Phase 31 · Mods with problems (0.2.1)

- `domain/pak`: `ModernFiles` (all files with their size, from the encoded entries), `LegacyFiles` (formats 8 and 9,
  with the UE 4.22 variant), `FooterAny`, `ContentsOf`; fuzz tests. `adapters/modio`: `openPak`, `pakFiles`,
  `InstalledFiles`; old mods also get mutators and maps.
- `domain/modcheck`: `Conflicts` (same asset, different sizes), `Assets` (objects named in a message), `Owners`,
  `Check`. `logparse` keeps the object of a "Serial size mismatch" line; the runner adds the file and the mod to the
  `mod-conflict` problem (`ModOwners`). `ServerAPI.CheckMods` and `CheckCrash`.
- Mods screen: **Mods with problems** card (pairs in conflict, unreadable mods) and **Find the mod** for a pasted crash
  message. ADR-039.
- Verified: unit and fuzz tests; real check on the maintainer's PC (10 installed mods read in about 10 ms, 5 pairs in
  conflict, and the crash of the maintainer's game traced to the Daybreak mod).

- **0.2.1 published** on 2026-11-11: GitHub Release `v0.2.1` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## Phase 32 · Every player listed (0.2.2)

- The server sends `listplayers` with every player on one line, one 5-cell record after another; the app read one
  player per line and showed only the first. `admin.ParsePlayers` now reads the cells as one sequence and starts a
  record at each numeric ID (one player per line still works).
- Players card: players by score, the bots folded in one row ("Show the 19 bots").
- Verified: parser test with the real one-line shape, screen test, and the real server's answer read by the app
  (3 players and 19 bots).

## Phase 33 · Server rules offered (0.2.2)

- `config.ServerRules` and `ConfigAPI.ServerRules` (read the rules of `Game.ini`/`Engine.ini`); the Game rules tab,
  with the option off, shows how many the server sets and **Use the server rules**. ADR-040.
- Verified: config test (no folder, no file, two rules, profile unchanged) and screen tests.

## Phase 34 · Refused mutators (0.2.2)

- `logparse` `MutatorList`/`MutatorRefused` and `MutatorName`; runner `Status.RefusedMutators`; warning on the
  Dashboard and in the mutator picker, with the refused ones marked. ADR-041.
- Verified: parser and runner tests with the real lines, a real log replayed (Ultralethal refused), screen test.

- **0.2.2 published** on 2026-11-13: GitHub Release `v0.2.2` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## Phase 35 · SteamCMD folder inside the server folder (0.2.3)

- `steamcmd.NestedDirs` and `steamcmd.WrongInstallDir`; `config.SetServerDir`/`SetSteamCMDDir` refuse nested
  folders, `installer.Install` checks again before running, `runSteamCMD` turns the SteamCMD warning into the
  problem even when SteamCMD then says "Success!", and there is no second attempt for it. `installer.Info` has
  `foldersNested` for a warning on the Installation screen. New problem `folders-nested`. ADR-042.
- Verified: domain, config and installer tests; the maintainer's real SteamCMD log shows the warning followed by a
  successful install into `steamcmd\steamapps\common`.

- **0.2.3 published** on 2026-11-13: GitHub Release `v0.2.3` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.4 · Server mods only, default rotation (ADR-043)

- `modio.ReadInstalled` keeps `SubscriptionCount` (`Subscribers`); `modio.ServerUserID` reads only the id of the
  server account; `ForServer`/`ServerInstalled` keep the mods of that account (none before mod.io is authorized;
  mods without the list stay). Every server-side reader uses `ServerInstalled`.
- `server.DefaultMapCycle` (mode of the start map, both sides in Checkpoint, from the server `.pak` scenarios or
  the `Maps` list); `ConfigAPI.DefaultMapCycle`; `DefaultCycle` on the Maps tab fills a new server once and offers
  the default rotation with a confirmation.
- Verified: unit tests; on the maintainer's PC the game's 42 mods are hidden (all subscribed by the player account)
  and the default rotation from the real server files has 20 maps (40 lines, Hold and Trainyard included).

## 0.2.4 · Error card layout

- The `folders-nested` card overflowed its column with a horizontal scroll: the long paths in its text have no
  spaces and the `1fr` column would not shrink below them. `.errorcard` wraps anywhere and is a size container;
  its grid uses `minmax(0, 1fr)` and stacks labels over the text below 520 px; grid items and cards get
  `min-width: 0`; `.grid--2` columns are at most 100% wide. Checked in the dev app at 1060 and 800 px.

- **0.2.4 published** on 2026-11-13: GitHub Release `v0.2.4` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.5 · mod.io code requested with the game key (ADR-044)

- `pak.File.Offset`, `pak.ParseEntry`, `pak.ReadData` (Zlib only, size-limited), `pak.Methods`,
  `pak.ModioAPIKey`; fuzz tested. `modio.GameAPIKey` reads `Insurgency/Config/DefaultGame.ini` from the
  server `pakchunk0` (cached by file date). `RequestCode` uses it first; the Mods screen hides the key field when
  it is found (`ModsView.gameKey`).
- Verified: unit and fuzz tests; on the maintainer's new server the key is found in about 40 ms (value never shown).

- **0.2.5 published** on 2026-11-13: GitHub Release `v0.2.5` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.6 · layout on narrow windows

- Grid columns use `minmax(0, 1fr)` (app shell, dashboard facts, lists, log lines, sync rows); auto-fill grids
  use `min(<size>, 100%)`; the start-up steps wrap (`auto-fit`); cards break long words; fixed minimum widths are
  capped at 100%; the mod and player tables sit in `.table-scroll` and mod names break.
- Verified: a headless scan of every screen and tab (demo data with long names) at 1280, 1060, 900 and 780 px,
  in pt-PT and ru and in the four layout skins, finds no element past its card or page. The same scan on the old
  CSS finds the reported Dashboard break and a Mods table overflow.

- **0.2.6 published** on 2026-11-13: GitHub Release `v0.2.6` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.9 · start from scratch (ADR-047)

- `config.FreshState`/`StartFresh`, `ConfigAPI.FreshState` (with the mod.io mods and session), `ServerAPI.ClearModio`
  (`modio.RemoveAllInstalled`, `modio.Logout`; server stopped), `FreshStart` on the Installation and Server screens.
- **0.2.9 published** on 2026-11-14: GitHub Release `v0.2.9` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.8 · folder dialog after a folder was moved

- `dialogStart` opens **Choose…** at the nearest existing parent folder, and the dialog retries without a start
  folder if Windows still refuses (`dialogs.go`, tested).
- **0.2.8 published** on 2026-11-14: GitHub Release `v0.2.8` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.7 · map rotation by map (ADR-046)

- `server.CycleCatalog` (game scenarios from the server paks, or the `Maps` list; mod scenarios with their mod),
  `GroupMapCycle` (blocks of consecutive lines of the same map, in file order), `AddToMapCycle`,
  `RemoveFromMapCycle`, `MoveMapCycleGroup`. `ConfigAPI.MapCycleView` (cached catalog, 15 s) and the edit calls;
  `MapCycleLines` and the old `CycleLighting` list were removed. Front end: `CycleEditor` (blocks, add map, add
  scenario, move, remove, lighting) and the textarea under "Edit as text".
- Verified: Go and front-end tests; reviewed by the maintainer in the dev app with real data.
- **0.2.7 published** on 2026-11-14: GitHub Release `v0.2.7` and the bridge server; both `latest.json` serve the
  same installer (SHA-256 checked after download).

## 0.2.7 · conflicting game mutators (ADR-045)

- `server.Mutator.Changes` (supply, loadout, speed, captureTime) and `Conflicts`; `CheckMutatorConflicts` runs in
  `config.SaveProfile` only. The picker disables a game mutator whose setting is taken by a chosen one, and flags
  a pair kept from an older profile without locking it.
- Verified: what each mutator changes was read from the game files (blueprints in `pakchunk0`); Go and front-end
  tests.

## 0.3.0 · several servers at once (ADR-048)

- `domain/server`: `Profile.Instance`, `InstanceFiles` (`Saved_N`, `Admins_N`, `MapCycle_N`, `Motd_N`), launch
  arguments per instance (`-saveddirsuffix=N`, `-AdminList`, `-Motd`, `-MapCycle`), `InstanceOf` (instance from a
  process command line), `PortConflicts`, `FreePorts`, `CheckStart` (ports and GSLT), `Vault` (secrets of the
  account and of each server). New problems `ports-shared`, `gslt-shared`, `others-running`.
- `config`: the profiles are the servers (file kept in the old shape), unique instances, per-server secrets with
  the old vault migrated, `CurrentOf`, `Peers`, a new server with free ports, install folder moved for every server
  that shared it, instance paths in Prepare, import, logs and rules.
- `proc.FindInDir` reads each process command line; `runner` keeps only its instance's processes, checks ports and
  GSLT before starting and waits (phase `waiting`) while another server syncs mods; one run record per server.
- Bridge: one runner, log, chat, players, map change, Discord and watchdog per server (`fleet.go`); `Servers`,
  `StartServer`, `StopServer`, `RestartServer`, `PortConflicts`, `FreePorts`; events `fleet:status` and the
  selected server's `server:status` and `log:lines`. Backup per server with its instance files.
- `ServerAPI.StartServers(ids)` / `StopServers(ids)` / `RestartServers(ids)`: start, stop or restart (stop all, wait,
  start in order) the ticked servers in instance order (the others
  skipped, each failure in its log). The Dashboard list has a tick per server and **Select all**; the main button
  becomes **Start servers (N)**, **Stop servers (N)** or **Restart servers (N)**. A refused start (`ports-shared`, new `port-taken`) carries
  `portField`, shown as the port's name.
- Front end: `ServersProvider`, the selector at the top (`ServerBar`), the Dashboard **Servers** list, the Server
  screen's servers bar and the port warning with **Use free ports**; texts in the 5 languages.
- Verified: a test instance on the maintainer's install (no mods) used `Saved__ssatest` and its own MapCycle file;
  Go tests (instances, ports, migration, per-server secrets, runner per instance, waiting for mods, command line of
  a real process), front-end tests, lint, typecheck and audits. The maintainer then ran three servers with mods at
  once from the dev app (each with its own port, logs, rotation and RCON) and used start, stop and restart of
  several together.
- **0.3.0 published** on 2026-11-14: GitHub Release `v0.3.0` (installer and `latest.json` checked after download,
  same SHA-256). Not published on the bridge server this time (the maintainer skipped it).

## 0.3.1 · adjustments after 0.3.0 (maintainer's list of 2026-11-14)

- Game rules: translated name plus the ini key in brackets; search by either (`shared/search.tsx`). Mutator search.
- Map rotation: map blocks collapsed by default, **Expand all** / **Collapse all**.
- Mods table: own vertical scroll with a sticky header.
- Title bar: version and release date (`AppReleased` set at build time from the CHANGELOG section), click → About.
- Feedback: title required (`report.CheckTitle`, `validation.reportTitle`).
- Server update notice: `steamcmd.InfoArgs` / `PublicBuildID` / `NewerBuild`, `installer.LatestBuild` (one SteamCMD
  run at a time), `servercheck.go` (2 min after start, then every 6 h; event `server:update`). No SteamCMD notice:
  it self-updates on every run.
- Useful links: official game page (Saber Interactive), Steam and Epic stores, mod.io. Console stores left out (the
  dedicated server is for PC players).
- **0.3.1 published** on 2026-11-15 after the maintainer's check in the dev app: GitHub Release `v0.3.1`. Not
  published on the bridge server (skipped, as in 0.3.0).

## Bridge from the old download server

Apps up to 0.1.10 only know the old download server. Plan:

1. ✅ 0.2.0 published on GitHub (`npm run release:publish`) **and** on the old server (`npm run site:publish`), so
   old apps update to 0.2.0. From then on they update from GitHub.
2. Keep the old server's `latest.json` and port checker online for about 3 months (until 2027-02).
3. Then remove the `/sandstorm/` route and the `sandstorm-check` service from the author's server, delete
   `checker/` and `scripts/publish-site.mjs` and `site/` from this repository, and update ADR-016/021 and
   `docs/RELEASING.md`.

## Pending (needs the maintainer)

- Human checks in the native window: choose folders, import the real server, move the RCON password to the vault,
  start/stop, backup/restore with the Windows dialogs.
- Live checks with players: kick/ban, map change with day/night, game rules, Discord webhook, Firewall rule (asks
  for administrator), daily restart, join/leave messages.
- 0.2.0: run "Diagnose ports" with the server running, and send a test report from the Feedback page.
- Screenshots for the README and the user guide (`docs/images/`).
- Player reinforcement waves in Checkpoint (ADR-054): check live that dead players come back in waves and how
  the three values behave.

## Ideas

- Detect mod conflicts before starting (repeated paths inside the `.pak` files).
- Open the router ports through UPnP from the app (today the diagnosis only reads).
- CI on GitHub (tests, lint and audits on every push).
- Translate the code comments to English.
