# Changelog

All notable changes to Sandstorm Server Assist. Versions follow `MAJOR.MINOR.PATCH`. The GitHub release notes of
each version come from its section here (`npm run release:publish`).

## [0.3.7] - 2026-12-21

### Added

- **More respawns for players in Checkpoint:** Server › Game rules › Checkpoint now has the starting waves, the
  waves added per objective and the wait before a wave. With **Player reinforcement waves** on, dead players come
  back in waves instead of waiting for the team to take an objective.

### Fixed

- **Mutators missing from mods that keep them in a "Mutator" folder.** Mods such as Map Vote Labels put the mutator
  in a folder named `Mutator` instead of `Mutators`, so the app did not list it even after the download. Now both
  are read.

### Security

- Built with Go 1.27.5 (security fixes in `net/http` and `encoding/json`). The Vite development tool was updated
  (a fix for its development server, which is not part of the app).

## [0.3.6] - 2026-12-09

### Added

- **French:** the app, the installer, the README and the user guide are now also in French. On a Windows in French
  the app opens in French; any language can be chosen in Settings.
- **Check for new mods:** a button on the Mods page reads the server account's subscriptions on mod.io and downloads
  the new mods right away (the server starts, or restarts after you confirm). Before, new subscriptions were only
  noticed when the server started. It can check once every 30 seconds.

### Security

- **Mod buttons cannot be repeated without limit.** The app asks mod.io for the subscriptions at most once every 30
  seconds, and "download new mods" only acts when there is a new mod, never while the server is starting or
  stopping, and at most once every 2 minutes. These limits are in the app's core, not only on the screen.

### Fixed

- **Server changes lost without a warning.** The Save button stayed at the top of the Server page, so after
  scrolling it was out of view, and leaving the page threw away what was not saved. Now a bar at the bottom of the
  page keeps **Save** and **Undo** in view while something is not saved, and leaving the page, choosing another
  server or closing the app asks first: keep editing, leave without saving, or save and leave.

## [0.3.5] - 2026-12-09

### Fixed

- **Subscribed mutator mods missing from the mutator list without a reason.** In Server › Maps, a mutator mod the
  server cannot use yet now shows below the mod mutators with what to do: it was subscribed with your player
  account in the game (the server only loads the mods of its own mod.io account), it is not downloaded yet, or the
  server has no mod.io account yet.

## [0.3.4] - 2026-12-08

### Changed

- **Maximum supply points without a limit:** in Server › Game rules, the maximum supply points accept `-1`, which the
  game reads as "no limit" (it is the value the Soldier of Fortune mutator uses).

### Added

- **All 44 mutators of the official guide**, 19 more than before, among them **Fully Loaded** (every weapon,
  equipment and explosive for any class), First Blood (LMG only), Welrods, No Drops, Tie Breaker, Small Firefight
  and Tactical Voice Chat. Mutators that exist in the installed game but are not in the guide show in their own
  group, marked as not documented.
- **92 more game rules** from the official guide: every setting of Push, Frontline, Skirmish, Survival, Outpost,
  Ambush and Defusal, the options of the Headshots Only, Hot Potato and Vampirism mutators, and general settings
  such as supply gain, game time limit, overtime, team switching and voting.

## [0.3.3] - 2026-11-26

### Fixed

- **Restart said "Port used by another program".** Right after the server stops, Windows keeps its ports (the RCON
  port) for a few seconds, so the port check before starting failed and a second click on Start worked. When the
  server has just stopped, the start now waits up to 30 seconds for the ports to be freed. A port used by another
  program still shows the error right away.

## [0.3.2] - 2026-11-26

### Fixed

- **Only one mod loaded after a mod update.** When a mod had an update waiting, the server downloaded it, loaded only
  that mod and went to the mod map without the others. The app already restarted the server once for new
  subscriptions; it now does the same after a mod update, so every mod loads.

## [0.3.1] - 2026-11-15

### Added

- **Search** in Server › Game rules and in the mutator list. Each game rule also shows, in brackets, its key in
  Game.ini or Engine.ini (for example `AIDifficulty`), and the search finds a rule by either.
- **Version always visible:** the title bar shows the app version and its release date; click it to open About.
- **Server update notice:** when a new version of the dedicated server is out, a notice appears in the title bar
  next to **?** and on the Installation screen. The app asks Steam (through SteamCMD) when it opens and every
  6 hours. SteamCMD needs no notice: it updates itself every time the app uses it.
- **Useful links** in About: the official game page, the Steam and Epic stores and mod.io.

### Changed

- The map rotation starts with each map collapsed: click a map to see its game modes, or **Expand all**.
- The mods list scrolls inside its card, with the header always visible.
- Feedback: the title is now required (the description, log and screenshot stay optional).

## [0.3.0] - 2026-11-14

### Added

- **Several servers at the same time.** Server › **New server** creates another server from the same install (a
  copy of the current one, or the defaults). Each server gets free ports, its own config files, logs, passwords,
  GSLT token and Discord webhook, and its own automatic restarts and messages. The Dashboard lists every server
  with Start and Stop, and a selector at the top chooses the server the screens show; you can switch while servers
  run. The mod.io account and the downloaded mods are shared, so a server that uses mods waits while another one is
  starting or loading mods.
- **Start or stop several servers at once:** tick servers in the Dashboard list (or **Select all**) and the main
  button becomes **Start servers (N)**, or **Stop servers (N)** and **Restart servers (N)** while the shown server
  runs. A refused start names
  the port in use: game, query or RCON.

### Changed

- Profiles are now servers. Existing profiles become servers with the same ports: give one of them other ports
  (Server › General › **Use free ports**) before running both at once. The mod.io e-mail and API key stay shared;
  the other passwords and tokens are now per server.
- A start is refused when another running server uses the same port or GSLT token, or when Windows reports the
  port taken (also when another program uses it only on 127.0.0.1, like MongoDB on 27017). New servers and
  **Use free ports** skip ports other programs use. Updating the server install, authorizing mod.io with a code and
  deleting mods need the other servers stopped.

## [0.2.9] - 2026-11-14

### Added

- **Start from scratch:** when the server folder no longer exists, or has no server installed, and the app still
  keeps the previous server's settings, the Installation and Server screens offer to clear them (after a
  confirmation). The chosen folders stay; you choose whether the saved passwords and tokens go too, and, as extra
  options that start off, the downloaded mods and the server's mod.io authorization (they live in Windows' mod.io
  folders, which the game on the same PC may also use). Nothing is cleared by itself, since a disk that is off also
  looks like a missing folder.

## [0.2.8] - 2026-11-14

### Fixed

- **Choose…** for the server or SteamCMD folder showed "Something went wrong" and did not open when the saved folder
  had been moved or deleted, so a new folder could not be chosen. The folder window now opens at the nearest folder
  that still exists.

## [0.2.7] - 2026-11-13

### Added

- **Map rotation by map.** Server › Maps shows the rotation in one block per map. **Add map** lists the game maps
  and the maps of your installed mods; you tick the scenarios and they go to the end of the rotation (both
  Checkpoint sides are suggested); maps already in the rotation are marked with ✓ and cannot be picked again, and
  when all of them are in, the app says so. Each map can get another scenario, move up or down, or be removed, and each
  scenario is by day or by night. The same scenario can be in the rotation twice, once by day and once by night:
  new maps and the default rotation come by day and by night, or pick the other lighting in the map's block. MapCycle.txt is still one scenario
  per line, in the order shown, now always as `(Scenario="...",Lighting="Day|Night")` (lines without a lighting
  become Day, the default of the game scenarios); the text editor is under **Edit as text**.

### Changed

- **Game mutators that cancel each other.** Some game mutators change the same setting, so only one of them
  works: starting supply points (All You Can Eat, Broke, Guerrillas, Special Operations, Strapped, Warlords),
  classes and weapons (Anti-Materiel, Bolt-Actions, Pistols and Shotguns Only, Competitive Loadouts), movement
  speed (Fast Movement, Slow Movement, Hardcore) and capture time (Competitive, Hardcore, Slow Capture Times).
  In Server › Maps, choosing one now turns off the others of the same setting, and saving refuses such a pair.

## [0.2.6] - 2026-11-13

### Fixed

- **Layout on narrow windows.** On the Dashboard, the start-up steps and long values (such as the scenario name)
  went past the card and under the next column. The steps now wrap to a new line and long text breaks inside the
  card. The same kind of fix was applied to every screen: forms, mod and player tables (they scroll inside the
  card), mutators, sync rows and fixed-width fields.

## [0.2.5] - 2026-11-13

### Fixed

- **mod.io "Invalid security code" on a new server.** mod.io only accepts the code with the same API key that
  requested it, and the server exchanges it with the game's own key. The app requested the code with the key typed
  in Mods, so the authorization always failed on a new install. The app now reads the game's mod.io key from the
  installed server and requests the code with it; you no longer need a key of your own.

## [0.2.4] - 2026-11-13

### Added

- **Default map rotation:** a new server (empty rotation, no `MapCycle.txt` yet) starts with the game maps in the
  mode of the start map, read from the server files (Checkpoint: both sides, 20 maps). **Use the default rotation**
  on Server › Maps fills it again at any time.

### Fixed

- **Mods of the game showed as server mods.** The mod.io folder is shared by the game and the server on the same PC;
  the app listed every installed mod, even before the server had a mod.io account. Now only the mods of the
  server's mod.io account show (mutators, mod maps, Mods list, conflict checks).
- **Error cards no longer overflow the screen.** Long paths and names without spaces (such as
  `steamcmd\steamapps\common\sandstorm_server`) now wrap inside the card; in a narrow card the labels go above the
  text. Cards in a grid no longer grow wider than their column.

## [0.2.3] - 2026-11-13

### Fixed

- **Server not installed when the SteamCMD folder is inside the server folder.** SteamCMD does not install into a
  folder that contains SteamCMD itself: it put the server in its own folder (`steamcmd\steamapps\common`) and the
  app showed a generic "SteamCMD could not install" error. The app now refuses this folder choice with a clear
  message, warns on the Installation screen when the folders are already set that way, and recognises the
  SteamCMD warning if it still happens.

## [0.2.2] - 2026-11-12

### Added

- **Game rules from the server:** when "Set the game rules here" is off and the server's `Game.ini` already sets
  rules, the Game rules tab says how many and offers **Use the server rules**.
- **Refused mutators:** when the server refuses a mutator on the current map (seen with Ultralethal in Checkpoint),
  the Dashboard and the mutator list in Server › Maps say which one. The game gives no reason.

### Fixed

- The Players card showed only one player: the server sends every player on one line, and the app read one per line.
  Now every player shows, with the highest score on top, and the bots fold into one row you can open.

## [0.2.1] - 2026-11-11

### Added

- **Mods with problems** on the Mods screen: the app compares the files of the installed mods and lists pairs that
  ship the same game file in different versions, which can crash the game or the server with "Serial size mismatch"
  when a map loads. Identical copies are not listed.
- **Find the mod of a crash:** paste the crash message a player got (or the server's) and the app names the
  installed mod that ships the file in it. When the server itself closes with "Serial size mismatch", the error card
  now names the file and the mod.
- Mods made for older versions of the game (older `.pak` format) are now read too: their mutators and maps show up,
  and they take part in the checks above.
- **Delete a downloaded mod** on the Mods screen, so the server downloads it again: **Delete and download again**
  (stops and starts the server if needed) or **Only delete** (the server downloads it on its next start, if you are
  still subscribed). Useful for a broken mod or to force a fresh copy.
- **Download new mods now:** subscribed mods that are not downloaded yet show above the Mods list with **Download
  now** (starts the server) or **Restart and download now** (asks first, since the match ends).

### Changed

- **Installation screen:** progress, result and errors now show in the card of the button you clicked, and the
  screen reacts as soon as you click (before, nothing showed while SteamCMD updated itself). It also says when the
  server already had the latest version.
- With SteamCMD already installed, the button is **Check SteamCMD**: SteamCMD updates itself every time the app uses
  it, so there is nothing to download again unless the file is damaged.

## [0.2.0] - 2026-11-11

### Added

- **Feedback page:** report a problem or suggest an improvement. The app prepares a `.zip` (your text, the app
  log with passwords, tokens, IP addresses and SteamIDs masked, and an optional screenshot up to 5 MB) and opens
  the GitHub form already filled in. Title, description and screenshot are optional. Nothing is sent by the app.
- **Port diagnosis from your PC:** checks that the server answers, the Windows Firewall rules, the router port
  forwards (UPnP), your public IP and CGNAT (STUN), the route through your public IP and whether Steam lists your
  server. It also explains, step by step, how to confirm with a friend outside your network.
- **Credits and project links** in About.

### Changed

- **Updates now come from GitHub Releases.** Installed apps read the signed `latest.json` of the latest release
  and download the installer of that exact version. Signatures are checked as before.
- The port test no longer uses the project server.
- Terms of use and privacy notice updated (version 2026-11-11): the app asks you to accept them again.
- Built with Go 1.27.4 (security fix GO-2026-6859).

## [0.1.10] - 2026-11-11

- Map change uses the mods loaded on the server, with separate map and mode lists.
- Map cycle entries whose mod is not installed are flagged, with a "Remove" button.
- Messages are plain text again (the game showed formatting tags as text).

## [0.1.9] - 2026-11-11

- The dashboard shows the new map after changing to a mod map.

## [0.1.8] - 2026-11-11

- The dashboard no longer stays on "loading the map" after a map change.
- A harmless warning of the Border map no longer counts as an error.

## [0.1.7] - 2026-11-10

- A reopened app recognises the server it started.

## [0.1.6] - 2026-11-10

- Fixed a black screen when the player list was empty; screen errors now show a message instead.

## [0.1.5] - 2026-11-10

- Mod map picker for the map change.

## [0.1.4] - 2026-11-10

- Mutators read from installed mods.

## [0.1.3] and earlier

- First public versions: installation with SteamCMD, server settings, mod.io mods, dashboard, logs, backups,
  automatic updates, terms of use and privacy notice in 5 languages.
