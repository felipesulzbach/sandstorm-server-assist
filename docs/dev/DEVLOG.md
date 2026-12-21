# Dev log

Short notes of each development session, newest last. They help a new session pick up the work. Decisions are in
[DECISIONS.md](../DECISIONS.md); the plan is in [ROADMAP.md](ROADMAP.md).

## What the app was asked to do (2026-11-09)

1. Help set up and start an Insurgency: Sandstorm dedicated server, following a server that was first configured by
   hand (those private notes stay out of git).
2. Guides with links for what the user has to get elsewhere (SteamID, GSLT, GameStats, mod.io).
3. Visible download progress (SteamCMD, server, mods).
4. Errors always with what happened, the likely cause and a solution.
5. Server logs hidden by default, opened with one click.
6. Sensitive data kept safe.
7. Backup and restore of everything needed to run the server on another PC.
8. A public project with a license that protects the authors from misuse.
9. Interface in en-US (default), pt-PT, es-ES, ru and uk.
10. Color themes and layout skins.

## 2026-11-09 · 0.1.0 to 0.1.2

- **0.1.0:** all phases done and verified (Go back end, React screens, 5 languages, themes and skins, app icon,
  portable zip, per-user installer, signed automatic updates, terms and privacy acceptance).
- **Existing server (ADR-013):** the fields are filled from the server's own `LogInit: Command Line:` plus
  `Game.ini`, `Admins.txt` and `MapCycle.txt`, asking field by field when the app and the server differ. Found in a real
  test: the config pointed to the parent folder of the server; the app now picks the subfolder by itself. "Running
  since" now uses the real process start time.
- **Download page (ADR-016)** prepared and later published on the author's server.
- **0.1.1 (ADR-017):** on the first real run only 2 of 7 mods were mounted. Cause: with new subscriptions the server
  mounts only the new mods. The app now restarts once by itself; it also fixes repeated `Scenario=` in the map
  cycle, hides removed mods and treats known game noise as warnings.
- **0.1.2 (ADR-018):** logs per server run, a selector for old runs, optional cleanup of old logs (off by default) and
  a single app instance (two open copies had overwritten `config.json`).
- The public repository was created on GitHub (first commit 0.1.2) after removing server paths from docs and tests
  and a secret scan.

## 2026-11-10 · 0.1.3 to 0.1.7

- **Map change by RCON (ADR-019)**, message of the day and join/leave messages (ADR-020), neutral network texts and
  an internet port test service (ADR-021), and 14 more server settings (ADR-022): game rules, mutators, day/night,
  players panel, scheduled messages, automatic restart, Discord, start with Windows, Firewall rule, network adapter,
  tick rate, profiles and mod list. Published as **0.1.3**.
- Lesson from publishing: after changing the web server config, the container must be recreated, or it keeps the old
  file.
- **0.1.4 (ADR-023):** mutators found inside the installed mods' `.pak` files.
- **0.1.5 (ADR-024):** mod map picker; message formatting (later removed).
- **0.1.6 (ADR-025):** "Show players" with an empty server turned the app black (Go sent `null`). Lists are never null
  now, and screen errors show a message instead of a black window.
- **0.1.7 (ADR-026):** a reopened app recognises the server it started.

## 2026-11-11 · 0.1.8 to 0.1.10

- **0.1.8 (ADR-027):** after a map change the Dashboard stayed on "loading the map". The wait for the mod map now ends
  at the first travel.
- **0.1.9 (ADR-028):** the Dashboard showed the old map after changing to a mod map; the travel line has the map path.
- **0.1.10 (ADR-029 to 031):** map change uses the mods loaded in the run, with map and mode lists; map cycle entries
  without their mod are flagged; messages are plain text (the game showed the tags). Built with Go 1.27.4 after
  `govulncheck` found GO-2026-6859 (HTTP/1 server crash); the port checker service was rebuilt with it too.

## 2026-11-11 · 0.2.0 (community release)

- The maintainer decided to make the app a free community project and to stop depending on their own server:
  - **Updates from GitHub Releases (ADR-032)**, with the old server as a bridge for apps up to 0.1.10.
  - **Port diagnosis from the PC (ADR-033)** instead of the internet test service, plus step-by-step instructions to
    confirm with a friend outside the network.
  - **Feedback page (ADR-034):** bug reports and ideas through GitHub issues; the app prepares a zip (masked log,
    optional screenshot) and opens the form filled in. Description and image are optional.
  - **Docs in English (ADR-035)**, README and user guide in the 5 app languages with a language bar; the development
    notes became this log and the roadmap; credits added.
- Screenshots taken from the dev app with empty temporary data and demo values.
- **Published** the same day: GitHub Release `v0.2.0` and, as the bridge, the old download server. Installed apps
  up to 0.1.10 update from the old server to 0.2.0 and then use GitHub.

## 2026-11-11 · 0.2.1 (installation feedback)

- The maintainer clicked "Check for updates" and saw nothing, then "Verify files" showed "Wait for the current task"
  at the top of the page, out of view; "Download SteamCMD" also seemed to do nothing. The installer now tells the
  screen when a task starts, and progress, result and errors show in the card of the button (ADR-036). With SteamCMD
  present the button is "Check SteamCMD" and explains that SteamCMD updates itself.
- Also in 0.2.1: the maintainer asked to delete a downloaded mod so the server downloads it again, right away or on
  the next start (ADR-037). The app removes the mod from mod.io's `state.json` and deletes its folder; with the
  server running, "Delete and download again" stops it, deletes and starts it.
- Also in 0.2.1: new subscriptions showed as "will be downloaded" with no way to download them. The Mods screen now
  offers to start the server (or restart it, with a confirmation) so mod.io downloads them (ADR-038).

## 2026-11-11 · 0.2.1 (mods with problems)

- The maintainer's game crashed on maps that used to work: "Serial size mismatch" on a `/Game/...` static mesh.
  Reading the index of every installed mod showed that only the Daybreak mod ships that file, with a copy made for
  another game version; the app was not involved. The maintainer asked whether the app can find this kind of
  problem, ideally before starting the server (it had happened before when loading two map mods).
- Done (ADR-039): the Mods screen compares the mods' files (same game file in different sizes = conflict), finds the
  mod of a pasted crash message, the server's "Serial size mismatch" error names the file and the mod, and mods
  with the older `.pak` format are read too.
- Limit: a mod whose file does not match the game version (like Daybreak here) does not show as a conflict, because
  no other mod has the file; it shows when the crash message is checked.
- Published the same day as `v0.2.1` (GitHub and the bridge server), together with the 0.2.1 work from the other PC
  (installation feedback, delete a mod, download new mods now).

## 2026-11-12 · 0.2.2 (every player listed)

- The maintainer saw only one player on the Players card with three on the server. The real `listplayers` answer
  (read by the app, names and addresses masked) has every player and bot on one line, 5 cells each; the parser read
  one player per line. Fixed and tested with that shape; the Players card now lists players by score and folds the
  bots (19 in that match).
- Also in 0.2.2: "Set the game rules here" was off on a server with rules in `Game.ini`. The import was not at
  fault (run on a copy of the maintainer's config: it turns the option on with the 15 rules); the rules arrived
  after the first import. The Game rules tab now offers the server's rules with one click (ADR-040).
- Also in 0.2.2: asked whether Bullet Sponge and Ultralethal override each other. The logs show the server refusing
  Ultralethal every time the two were together, without a reason; the app now warns about refused mutators, read
  from the log (ADR-041). The maintainer then started the server without Bullet Sponge: Ultralethal was refused
  again, so Bullet Sponge was not the cause.
- Published on 2026-11-13 as `v0.2.2` (GitHub and the bridge server).

## 2026-11-13 · 0.2.3 (SteamCMD folder)

- On a new PC the maintainer chose the server folder and, inside it, the SteamCMD folder. "Install server" ended
  with "SteamCMD could not install". The SteamCMD log said "Please set the game install path to something other
  than the Steam install folder", then "Missing configuration" (first try) and, on the automatic second try,
  "Success!", but into `steamcmd\steamapps\common\sandstorm_server`. The app did not find the server in its
  folder and showed the generic error.
- Fixed (ADR-042): nested folders are refused when chosen and before installing, the Installation screen warns about
  them, and the SteamCMD warning becomes the new `folders-nested` problem.
- Published the same day as `v0.2.3` (GitHub and the bridge server).

## 2026-11-13 · 0.2.4 (error card layout)

- The maintainer saw the new `folders-nested` card overflow its column (horizontal scroll). Cause: long paths
  without spaces in the text and a grid column that would not shrink. Fixed in CSS and checked in the dev app at
  two window widths.

- Also in 0.2.4: a fresh install showed NoRestrictedArea among the mutators before mod.io was set up. The mod.io
  folder is shared with the game on that PC; `state.json` lists the subscribed accounts of each mod, so the app
  now keeps only the server account's mods (ADR-043). The maintainer also asked for a default map rotation:
  a new server now starts with the game maps in the mode of the start map.
- Published the same day as `v0.2.4` (GitHub and the bridge server).

## 2026-11-13 · 0.2.5 (mod.io code)

- On the new server, "Authorize" failed with mod.io 401 "Invalid security code" (`error_ref` 11014). mod.io's
  documentation says the exchange must use the API key of the original request; the server exchanges with the
  game's own key, but the app had requested the code with the key typed in Mods (the new mod.io plugin no longer
  writes the key in the server log, so it could not be found there). The game key is in
  `Insurgency/Config/DefaultGame.ini` inside `pakchunk0`; the app now reads it and requests the code with it
  (ADR-044).
- Published the same day as `v0.2.5` (GitHub and the bridge server).

## 2026-11-13 · 0.2.6 (layout)

- The maintainer saw the Dashboard start-up steps and the scenario name go past the status card. Cause: grid
  columns sized `1fr` (minimum = content) and a fixed 5-column step grid. Fixed in every screen, not only the
  Dashboard, and checked with a scan script that walks all screens and tabs through the DevTools protocol and
  reports any element outside its card (kept outside the repository, with demo data only).
- Published the same day as `v0.2.6` (GitHub and the bridge server).

## 2026-11-13 · 0.2.7 (map rotation by map)

- The maintainer asked to add mod maps without editing MapCycle by hand and to see the rotation split by map. The
  file stays a flat list; the app groups consecutive lines of the same map and edits the list through Go
  (ADR-046). A map that comes back later in the rotation shows as a second block, so the order on screen is the
  real order. Every line is now written as `(Scenario="...",Lighting="Day|Night")` and the default rotation and new
  maps come by day and by night, as the maintainer asked after reviewing the dev app.
- Published on 2026-11-14 as `v0.2.7` (GitHub and the bridge server).

## 2026-11-13 · 0.2.7 (mutator conflicts)

- The maintainer asked whether supply mutators (All You Can Eat, Strapped...) override each other. The mutator
  blueprints in the server `pakchunk0` (read with a throwaway test, not committed) confirm it: six of them only
  set `InitialSupply` (0, 1, 5, 10, 30, 100). The same check found three more shared settings: the squad layout
  (weapon-only mutators and Competitive Loadouts), the movement speed (Fast/Slow Movement, Hardcore) and the
  capture time (Competitive, Hardcore, Slow Capture Times). Ultralethal, Headshots Only, Hot Potato and Vampirism
  are native classes (not readable); they stay free (ADR-045).

## 2026-11-14 · 0.2.8 (folder moved away)

- The maintainer moved the server and SteamCMD folders to start from scratch; **Choose…** then showed an unknown
  error and never opened. Wails checks the dialog's start folder with `os.Stat` and returns an error when it does not
  exist. The app now opens the dialog at the nearest existing parent folder (`dialogStart`), and once more without a
  start folder if Windows still refuses.
- Published the same day as `v0.2.8` (GitHub and the bridge server).

## 2026-11-14 · 0.2.9 (start from scratch)

- After moving the server folder away, the app still had every setting of the old server. The app does not clear by
  itself (a disk that is off looks the same); the Installation and Server screens now offer **Start from scratch**,
  with a confirmation and a choice to clear the shared vault too (ADR-047).
- In the maintainer's test the downloaded mods and the server's mod.io authorization stayed: they are mod.io's, in
  Windows folders. They became two more options of the confirmation, off by default.
- Published the same day as `v0.2.9` (GitHub and the bridge server).

## 2026-11-14 · several servers at once (ADR-048)

- The maintainer chose one shared install, servers running at the same time, a Dashboard list with a selector at
  the top, and the same mods for every server (the server binary no longer has `-CmdModList`).
- Read from `InsurgencyServer-Win64-Shipping.exe`: `-saveddirsuffix=`, `AdminList=`, `Motd=`, `ABSLOG=`. A short test
  instance (approved, primary server stopped, no mods) showed the engine adds `_` to the suffix (`Saved__ssatest`),
  read its own 2-line MapCycle file and bound only the game and query ports (voice picks 25000-25200 by itself).
  Both server processes carry the full command line, so the app tells the instances apart by `-saveddirsuffix`.
- The profiles became servers, each with an instance number, its own secrets and its own services; a server that
  uses mods waits while another one starts or syncs mods (one `state.json` for all).
- The server log has Pros SDK tokens in `LogPros` lines; the log mask already hides them (JWT rule of `redact`).
- Maintainer's review in the dev app: the server selector slid under **New server** (a `min-width` in % counts as 0
  in the label's width; now 220 px); ticks in the Dashboard list start several servers with **Start servers (N)**;
  the status card says which server it shows.
- The dev window went black twice: a changed locale file reloaded `i18n/index.tsx`, which made a new React context;
  the open screens, and the error screen too, lost the provider and the window lost its Wails link. The context now
  lives in `i18n/context.ts` and `useI18n` falls back to English instead of throwing.
- The vault format changed twice during the session (per-server secrets, then `vaultVersion`); the second migration
  overwrote each server's secrets with the old top level, already emptied by the first. The maintainer's main server
  lost its GSLT and GameStats tokens (restored from the copy taken before the dev app ran) and its servers started
  without RCON. `migrateVault` now only fills servers without their own entry. The status card also polls the
  status every 5 s, after a live reload left it showing "Stopped" for a running server.
- The third server's RCON still failed: MongoDB listens on `127.0.0.1:27017`, the server opened `0.0.0.0:27017`
  and local connections went to MongoDB. The port check now also opens 127.0.0.1, free ports skip busy ones, and
  the Server screen lists ports used by other programs.
- Restart and Stop also act on the ticked servers; **Select all** in the list.
- Published the same day as `v0.3.0` on GitHub only (bridge skipped by the maintainer).

## 2026-11-14 · adjustments after 0.3.0

- The maintainer's list of eight adjustments: ini keys and search in Game rules, mutator search, collapsed map
  blocks in the rotation, a scroll for the mods table, version and release date in the title bar, required feedback
  title, a notice for new dedicated server versions and more useful links.
- Server versions come from SteamCMD `app_info_print` (the public branch `buildid`) compared with the installed
  appmanifest; SteamCMD self-updates on each run, so it gets no notice. The check never runs during an install.
- The old official domain `insurgency-sandstorm.com` now serves an unrelated gambling page; the link uses the Saber
  Interactive game page the maintainer pointed to.
- The maintainer checked it in the dev app; published on 2026-11-15 as `v0.3.1` on GitHub only (bridge skipped, as in
  0.3.0).

## 2026-11-26 · 0.3.2 (only one mod after a mod update)

- The server came up with only one mod. Its log: `Mod added, id: 5748299 to PendingChanges with state Updated`
  (Daybreak), then only Daybreak activated and the travel to Border. Same server rule as new subscriptions
  (ADR-017), but the runner only counted `Added`. It now counts every pending change except `Removed`, so the app
  restarts once and every mod loads. Test with the real lines.
- Published on 2026-11-26 as `v0.3.2` on GitHub only (bridge skipped, as in 0.3.0 and 0.3.1).

## 2026-11-26 · 0.3.3 (restart and busy ports)

- **Restart** showed "Port used by another program" for the RCON port, and **Start** a moment later worked. The
  restart waits for the processes to end, but Windows still holds the ports for a few seconds (the app's own RCON
  connection for chat and players was on that port). The runner remembers when the server stopped; within a minute
  of that, the start check waits up to 30 s for `port-taken` to clear. Otherwise the error is immediate.
- Published on 2026-11-26 as `v0.3.3` on GitHub only (bridge skipped, as in 0.3.0 to 0.3.2).

## 2026-12-08 · 0.3.4 (unlimited supply)

- Asked which game setting gives unlimited supply points. There is no such switch: `InitialSupply` sets the start,
  `MaximumSupply` the cap and `bSupplyGainEnabled` the gain; a server log showed `MaximumSupply = "-1"` with the
  Soldier of Fortune mutator, the game's own "no limit". The `maximumSupply` rule now accepts -1 (hint in 5 languages).
- Also in 0.3.4: asked for a way to use any weapon in any class. The current Server Admin Guide (read in the browser
  pane; the mod.io page is built by JavaScript and a plain fetch gets only the title) lists **Fully Loaded**.
  Compared with the guide, the app was missing 19 of 44 mutators and 92 of 147 settings; they were added (ADR-049).
  The picker also lists the game's own mutators that the guide does not have (Strike).
- Before the release, `npm run audit` failed on new advisories in dev tools only (cross-spawn via audit-ci and eslint,
  minimatch via eslint/typescript-eslint); production deps were clean. `npm audit fix` (no `--force`) moved them to
  fixed versions, minimatch reached 11 and the old GHSA-g3hv-75wg-m249 allowlist entry was removed.
- Published on 2026-12-08 as `v0.3.4` on GitHub only (bridge skipped, as in 0.3.0 to 0.3.3).

## 2026-12-09 · 0.3.5: mutator mods the server cannot use yet

- A community user could not add mutators of mods they had subscribed to. A read-only look at this PC's mod.io
  folder showed why: the list only has mods of the server's account already on disk, and five mutator mods
  subscribed by the player account in the game (Tactical Bots, Double Health and others) were left out silently.
- ADR-050: `modio.PendingMutators` + `ServerAPI.PendingModMutators`; the picker lists them under the mod mutators with
  the reason (player account, not downloaded, server without mod.io account), without a checkbox.
- Checked in the dev app with the maintainer's real data: the six mutator mods of the player account show in one
  notice. The first version repeated the long text on each mod, so the notices are grouped by reason.
- Published on 2026-12-09 as `v0.3.5` on GitHub only (bridge skipped, as in 0.3.0 to 0.3.4); installer hash checked
  after download.

## 2026-12-09 · French (for 0.3.6)

- The maintainer saw many French players and asked for French. ADR-051: `fr-FR` locale (all keys of en-US, `npm
test` checks), picked by Windows for any `fr-*`; `config.Languages` in Go; `README.fr-FR.md` and
  `docs/fr-FR/GUIDE.md` with the same sections and images; Français in every language bar; French in the installer.
- `scripts/check-docs.mjs` now counts the language bar links from its language list instead of a fixed 4.
- `legal.Version` not bumped: the terms did not change, only a new translation of them.

## 2026-12-09 · Unsaved changes on the Server page (for 0.3.6)

- The maintainer noticed that the Save button scrolls out of view and that leaving the Server page lost the changes
  without a word. Switching tabs inside the page was always safe (the form lives in the page); leaving the page was
  not.
- ADR-052: a save bar sticks to the bottom while something is not saved (Undo, Save), and `shared/unsaved.tsx` asks
  before leaving the page, switching servers or closing from the title bar. Tests in `unsaved.test.tsx`; the first
  run caught that "Leave without saving" switched the guard off even if the page stayed open.

## 2026-12-09 · Check for new mods (for 0.3.6)

- The maintainer asked for a button that checks new mod.io subscriptions and downloads them, safe against someone
  clicking without stopping. Reading the code showed `DownloadNewMods` restarted the server on every call (even
  with nothing new or while it was still starting) and the subscription request had no limit.
- ADR-053: `domain/throttle.Gate` (one at a time, at most one per interval); subscriptions moved from `ServerAPI` to
  `app.subs`, read from mod.io at most every 30 s; `ServerAPI.CheckNewMods`; `modfiles.DownloadNew` returns
  `started` and refuses while the server is starting or stopping or within 2 minutes of the last one. The Mods page
  has **Check for new mods** (with a countdown) in place of "Read subscriptions from mod.io".
- Checked in the dev app with the maintainer's real data, without starting the server: 5 checks in a row and 20 at
  once reached mod.io only once; with nothing new, "download" left the server stopped.
- French, the save bar and this button published on 2026-12-09 as `v0.3.6` on GitHub only (bridge skipped, as in
  0.3.0 to 0.3.5); installer hash checked after download.

## 2026-12-21 · Player reinforcement waves (ADR-054)

- The maintainer asked for more player respawns in Checkpoint and found `SoloWaves`,
  `SoloWaveIncrementOnObjectiveCapture` and `SoloReinforcementTime` in a search. The three names are in the server
  executable (searched as UTF-16 strings); their defaults are not in the game's ini files we can read, so the rules
  have none.
- Added to the Checkpoint group with texts in 6 languages; **Reinforcement waves** renamed to **Player
  reinforcement waves** with a plainer hint. Test: the four keys land in `INSCheckpointGameMode`.
- Not checked live yet.
- A player on the Steam guide said Map Vote Labels and Old Dogs don't show up as mutators even after the download,
  and that the release link in the guide was broken. With the maintainer's OK, both mod files were downloaded to a
  temporary folder to read the `.pak` index (then deleted): Map Vote Labels keeps `MapVoteLabels` and
  `MapVoteLabels_Legacy` in `Content/Mutator/` (singular), which the scan skipped; OLD DOGS MOD (985065) already
  showed `BP_odmed`, `BP_odmod`, `BP_odop` and `BP_odop1`. `pak.isMutatorDir` accepts both folder names. The link
  itself works: the guide post had it right before `).`, and Steam made those characters part of the link.
- Audits: Go 1.27.5 (GO-2026-7052, 7051, 7049, 7038) and Vite 8.4.5 (GHSA-p4f5-76q4-ffq7, dev server).
- Published on 2026-12-21 as `v0.3.7` on GitHub only (bridge skipped, as in 0.3.0 to 0.3.6); installer hash checked
  after download.

## Cautions for future sessions

- The maintainer's real server folder has secrets in plain text (`Game.ini`, notes next to the `.bat`) and the mod.io
  session token (`user.json`): never display their values.
- Never start, stop or restart the maintainer's real game server unless asked.
- The update signing key (`~/.sandstorm-server-assist/update-signing-key.pem`) never goes into git or logs; without
  it installed apps reject updates.
- Windows Bash: text with backticks inside `node -e "..."` or quoted heredocs breaks; write a file instead.
