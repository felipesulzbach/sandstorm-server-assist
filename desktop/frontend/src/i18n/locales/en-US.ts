// Reference language (ADR-009). Every other locale must have exactly these keys.
export const enUS = {
  app: {
    name: 'Sandstorm Server Assist',
    beta: 'BETA',
    version: 'Version {version}',
    loading: 'Loading…',
  },
  titlebar: {
    version: 'v{version}',
    versionHint: 'Version {version}, released on {date}',
    serverUpdate: 'Server update available',
    serverUpdateHint:
      'A new version of the dedicated server is out (installed build {installed}, new build {latest}). Click to open Install.',
    help: 'Help',
    minimize: 'Minimize',
    maximize: 'Maximize',
    restore: 'Restore',
    close: 'Close',
  },
  nav: {
    label: 'Sections',
    dashboard: 'Dashboard',
    install: 'Installation',
    server: 'Server',
    mods: 'Mods',
    backup: 'Backup',
    settings: 'Settings',
    feedback: 'Feedback',
    about: 'About',
  },
  common: {
    clearSearch: 'Clear search',
    noResults: 'Nothing found for "{query}".',
    save: 'Save',
    saved: 'Saved',
    cancel: 'Cancel',
    close: 'Close',
    choose: 'Choose…',
    notChosen: 'Not chosen',
    copy: 'Copy',
    copied: 'Copied!',
    show: 'Show',
    hide: 'Hide',
    change: 'Change',
    set: 'Set',
    remove: 'Remove',
    add: 'Add',
    open: 'Open',
    refresh: 'Refresh',
    optional: 'optional',
    yes: 'Yes',
    no: 'No',
    go: 'Go',
    howTo: 'How do I get this?',
    unsaved: 'Unsaved changes',
    appliesNextStart: 'Changes apply the next time the server starts.',
  },
  unsaved: {
    title: 'Unsaved changes',
    text: 'You changed settings on the Server page and did not save them. If you leave now, the changes are lost.',
    stay: 'Keep editing',
    discard: 'Leave without saving',
    save: 'Save and leave',
    undo: 'Undo',
    barHint: 'Save before leaving this page. Switching tabs keeps the changes.',
  },
  units: {
    b: 'B',
    kb: 'KB',
    mb: 'MB',
    gb: 'GB',
    perSecond: '{value}/s',
    seconds: '{n} s',
    minutes: '{n} min',
    hours: '{h} h {m} min',
    left: '{time} left',
  },
  phase: {
    'not-installed': 'Not installed',
    stopped: 'Stopped',
    starting: 'Starting',
    modio: 'Connecting to mod.io',
    mods: 'Loading mods',
    traveling: 'Loading the map',
    ready: 'Ready to play',
    stopping: 'Stopping',
    waiting: 'Waiting for the other server',
    crashed: 'Stopped unexpectedly',
  },
  phaseHint: {
    'not-installed': 'Install the server in Installation first.',
    stopped: 'The server is not running.',
    starting: 'The server is opening. This takes a few seconds.',
    modio: 'Signing in to mod.io with the server account.',
    mods: 'Syncing subscriptions and mounting the mods. New mods are downloaded now.',
    traveling: 'Changing to the mod map. Big maps take up to a minute.',
    ready: 'Players can join now.',
    stopping: 'Closing the server.',
    waiting: 'Another server is starting or loading mods. This one starts as soon as it finishes.',
    crashed: 'The server closed by itself. See the error below and the logs.',
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Start your server and follow what it is doing.',
    start: 'Start server',
    startMany: 'Start servers ({n})',
    startOne: 'Start {name}',
    stopMany: 'Stop servers ({n})',
    stopOne: 'Stop {name}',
    restartMany: 'Restart servers ({n})',
    restartOne: 'Restart {name}',
    statusOf: 'Server: {name}',
    stop: 'Stop server',
    restart: 'Restart',
    timeline: 'Startup',
    step: {
      start: 'Process started',
      modio: 'mod.io connected',
      mods: 'Mods mounted',
      map: 'Map loaded',
      ready: 'Ready',
    },
    map: 'Map',
    scenario: 'Scenario',
    port: 'Port',
    since: 'Running since',
    modsActive: '{n} mods active',
    external:
      "This server was already running when the app opened, and the app did not start it. The app follows and controls it as usual; it just won't restart it by itself to load new mods.",
    mutatorsRefused:
      'The server refused these mutators on this map: {names}. The game does not say why: a mutator may not work in this game mode or together with another one you chose (seen with Ultralethal in Checkpoint, with or without Bullet Sponge). Remove it in Server › Maps.',
    authorizing:
      'Authorizing on mod.io with the code. The server will restart by itself in normal mode.',
    remount:
      'New mods were downloaded and the server did not load the ones already installed (map mod and mutators). Restarting once to load all of them.',
    gameStatsMissing:
      'No GameStats token: the server runs normally, but players do not earn stats/XP. You can add one in Server › Passwords & tokens.',
    cmdLine: 'Command line (secrets hidden)',
    mapChange: {
      title: 'Change map',
      mapLabel: 'Map',
      modeLabel: 'Mode',
      text: 'Change the map while the server is running. Players stay connected and go to the new map. Mod maps come from the mods loaded on the server.',
      needsRcon:
        'To change the map with the server running, turn on RCON (with a password) in Server › Passwords & tokens, then restart the server.',
      openServer: 'Open server settings',
      load: 'Show available maps',
      reload: 'Ask the server for the list again',
      empty: 'The server did not list any map. Try again in a few seconds.',
      fromConfig: 'mod map',
      fromConfigHint:
        'Mod maps come from the mods loaded in this match. A mod you just subscribed to shows up after the server restarts.',
      notLoaded: 'mod not loaded',
      notLoadedHint:
        'Maps marked "mod not loaded" are in your map rotation, but their mod is not loaded. Remove them from the rotation in Server › Maps, or restart the server if you just subscribed to the mod.',
      current: 'now',
      change: 'Change map',
      confirm: 'Change to {map}? The current match ends and everyone goes to the new map.',
      confirmYes: 'Change now',
      sent: 'Changing to {map}… The status above shows when it is ready.',
      waitReady: 'Available when the server is ready.',
      restartNote: 'When the server restarts, it goes back to the map set in Server › Maps.',
    },
    connect: {
      title: 'How players join',
      text: 'Players join over the internet (with the router ports open) or over a VPN program that you and the players share.',
      console: 'In the game, open the console (~ key) and type:',
      noIp: 'Set the IP players use in Server › Network.',
    },
    checklist: {
      title: 'First steps',
      allDone: 'All set! You can start the server.',
      serverDir: 'Choose the server folder',
      steamcmd: 'Get SteamCMD',
      serverInstalled: 'Install the dedicated server',
      hostname: 'Name your server',
      modioAuth: 'Authorize the server on mod.io',
      admins: 'Add administrators',
      connectIp: 'Set the IP players use',
      secretsSafe: 'Keep passwords out of config files',
      gslt: 'Add a Steam server token (GSLT)',
    },
  },
  fresh: {
    missing: 'The server folder no longer exists.',
    notInstalled: 'There is no server installed in this folder.',
    text: 'The app still keeps the settings of the previous server (name, admins, maps, rules, messages and, if any, passwords and tokens). If you are starting over, you can clear them.',
    start: 'Start from scratch',
    keep: 'Keep the settings',
    confirm:
      'The settings go back to the defaults; the chosen folders stay. This cannot be undone.',
    clearSecrets: 'Also delete the saved passwords, tokens and keys',
    sharedSecrets:
      'The mod.io e-mail and API key are also used by your other {n} server(s); they lose them too. Their own passwords stay.',
    clearMods: 'Also delete the {n} downloaded mods',
    clearModsHint:
      'They are in the mod.io folder of Windows, not in the server folder. If the game is installed on this PC, it may use the same folder and lose its mods too. The server downloads its subscribed mods again when it starts.',
    logout: "Also remove the server's mod.io authorization",
    logoutHint:
      'The server will need a new code from mod.io (Mods › Authorize) before it can download mods.',
    confirmYes: 'Clear and start from scratch',
    done: 'Done: the settings are back to the defaults. Install the server and configure it again.',
  },
  install: {
    title: 'Installation',
    subtitle: 'Download SteamCMD and install or update the dedicated server.',
    folders: 'Folders',
    serverDir: 'Server folder',
    serverDirHint:
      'Needs about 25 GB free, plus the mods (map mods can be 5 GB each). Avoid system folders.',
    steamcmdDir: 'SteamCMD folder',
    steamcmdDirHint: 'If empty, the app uses a "steamcmd" folder next to the server folder.',
    foldersNested:
      'The SteamCMD folder is inside the server folder (or the other way around). SteamCMD does not install there: it would put the server in its own folder. Choose a SteamCMD folder next to the server folder, not inside it.',
    steamcmd: {
      title: 'SteamCMD',
      text: "Valve's command-line tool that downloads the server. The app checks Valve's digital signature before running it.",
      fetch: 'Download SteamCMD',
      check: 'Check SteamCMD',
      selfUpdates:
        'SteamCMD updates itself every time the app uses it. This button only checks the file and downloads it again if it is damaged.',
      ready: 'SteamCMD ready',
      missing: 'SteamCMD not found',
    },
    server: {
      newBuild:
        'A new version of the dedicated server is available (installed build {installed}, new build {latest}). Stop the servers and click "Check for updates".',
      title: 'Dedicated server',
      installed: 'Installed',
      notInstalled: 'Not installed',
      build: 'Build {id}',
      size: '{size} on disk',
      updated: 'Updated {date}',
      install: 'Install server',
      update: 'Check for updates',
      validate: 'Verify files',
      validateHint:
        'Checks every file and repairs what is broken. Slower; use it if the server stops opening.',
      runningWarn: 'Stop the server before installing or updating.',
    },
    progress: {
      title: 'Progress',
      'self-update': 'Updating SteamCMD',
      login: 'Connecting to Steam',
      preallocating: 'Reserving disk space',
      downloading: 'Downloading',
      verifying: 'Verifying files',
      committing: 'Writing files',
      reconfiguring: 'Configuring',
      done: 'Done',
      failed: 'Failed',
      waiting: 'Starting…',
      cancel: 'Cancel',
      finished: {
        steamcmd: 'SteamCMD downloaded and verified.',
        steamcmdPresent:
          'SteamCMD is already here and the Valve signature is valid. Nothing to download.',
        server: 'The server is installed and up to date.',
        upToDate: 'The server already has the latest version. Nothing to download.',
        validated: 'All server files were checked; anything damaged was repaired.',
      },
    },
    import: {
      title: 'Already have a server in this folder?',
      text: 'Fetch the data of the server already configured here, running or stopped: name, ports, maps, mods, administrators, map rotation and passwords. The app reads the last server log and the configuration files.',
      button: 'Fetch server data',
    },
  },
  server: {
    mutatorsSearch: 'Search the mutators',
    mutatorsSearchPlaceholder: 'Search by name or description',
    travelNoMods:
      'No map found in the installed mods. Subscribe to a map mod and start the server once.',
    travelNotInstalled: '{name} (not in the installed mods)',
    mutatorsHint: 'Mutators from your installed mods are found by the app and marked MOD.',
    mutatorsMods: 'From your mods',
    mutatorsGame: 'From the game',
    mutatorsBadge: 'MOD',
    mutatorsRefused:
      'On the current map the server refused: {names}. The game does not say why: it may not work in this game mode or with another mutator you chose (seen with Ultralethal in Checkpoint, with or without Bullet Sponge).',
    mutatorsRefusedBadge: 'refused by the server',
    mutatorsConflictHint:
      'Some game mutators change the same setting (starting supply points, classes and weapons, movement speed, capture time). Only one of them works at a time, so the others are turned off while one is on.',
    mutatorsConflict: 'Changes the same setting as {names}. Turn that one off to use this.',
    mutatorsConflictBoth:
      'Changes the same setting as {names}: only one of them works. Keep just one.',
    mutatorsConflictBadge: 'conflict',
    mutatorsFromMod: 'Mod: {name}',
    mutatorsMissing: 'No installed mod has this mutator: the server will not load it.',
    mutatorsNoMods:
      'No mutator in the installed mods. Subscribe to a mutator mod on mod.io and start the server once to download it.',
    mutatorsPendingTitle: 'Mutator mods the server cannot use yet:',
    mutatorsPending: {
      otherAccount:
        'Subscribed with another mod.io account (probably your player account, in the game), not the server’s. The server only loads the mods of its own account: sign in on mod.io with the e-mail you authorized on the Mods page and subscribe there.',
      notDownloaded:
        'Subscribed by the server, but not downloaded yet. Download it on the Mods page ("Download now") or start the server once; then it shows up here.',
      noServerAccount:
        'The server has no mod.io account yet. Authorize it on the Mods page, then subscribe to this mod with that account.',
    },
    mutatorsUndocumented: 'From the game, not documented',
    mutatorsUndocumentedHint:
      'It is in the game files but not in the official guide, so the app does not know what it does. Test it first.',
    modList: 'Send my mod list to the server (-CmdModList)',
    modListHint:
      'Advanced. Normally the server loads the mods subscribed by its mod.io account. Turn on only if you want to set the list here; recent game versions may ignore it.',
    modIds: 'Mod ids',
    modIdsHint: 'The numbers of the mods on mod.io, separated by commas.',
    title: 'Server',
    subtitle: 'Name, maps, administrators and passwords. Used the next time the server starts.',
    tabs: {
      rules: 'Game rules',
      automation: 'Automation',
      general: 'General',
      maps: 'Maps',
      admins: 'Administrators',
      secrets: 'Passwords & tokens',
      network: 'Network',
      messages: 'Messages',
    },
    reset: 'Restore defaults',
    hostname: 'Server name',
    hostnameHint: 'Shown in the server browser. Up to 64 characters, no quotes.',
    maxPlayers: 'Max players',
    port: 'Game port',
    queryPort: 'Query port',
    portsHint: 'Players connect to the game port. The query port answers the server browser.',
    useMods: 'Use mod.io mods',
    useModsHint: 'The server downloads the mods its mod.io account is subscribed to.',
    startMap: 'Start map',
    startMapHint: 'Must be a base-game map. Mod maps go in "Mod map" below.',
    mode: 'Scenario',
    customScenario: 'Scenario name',
    travel: 'Change to a mod map after loading mods',
    travelHint:
      'Uses -ModDownloadTravelTo. Example: map Containment, scenario Scenario_Containment_Checkpoint_Security.',
    travelMap: 'Mod map name',
    travelScenario: 'Mod map scenario',
    mutators: 'Mutators',
    mapCycle: 'Map rotation (MapCycle.txt)',
    mapCycleHint: 'One entry per line. Leave empty to keep the file the server already has.',
    cycleDefault: {
      button: 'Use the default rotation ({n} game maps)',
      filled:
        'Filled with the default rotation: {n} game maps in the mode of the start map, each by day and by night. Click Save to use it, or edit the list.',
      replace: 'Replace the current rotation with the default one?',
    },
    admins: {
      title: 'Administrators',
      text: 'Administrators can kick, ban and change maps in game. They are identified by the SteamID64.',
      steamId: 'SteamID64 or Steam profile link',
      name: 'Name (optional)',
      empty: 'No administrators yet.',
      found: 'SteamID64 found: {id}',
    },
    secrets: {
      vaultNote:
        'Stored encrypted by Windows (DPAPI). Only your Windows user on this PC can open it. Values never go to config files.',
      set: 'Saved in the vault',
      notSet: 'Not set',
      serverPassword: 'Join password',
      serverPasswordHint: 'Leave empty for a server anyone on the network can join.',
      rcon: 'Enable RCON (remote admin)',
      rconPassword: 'RCON password',
      rconPort: 'RCON port',
      gsltToken: 'Steam game server token (GSLT)',
      gsltTokenHint:
        'Optional on a private network (VPN). Needed to appear in the public server list.',
      gameStatsToken: 'GameStats token',
      gameStatsTokenHint: 'Optional. Lets players earn stats and XP on your server.',
      rconInIni: 'The RCON password is saved in plain text in Game.ini.',
      moveToVault: 'Move to the vault',
      moved: 'Done: the password is now only in the vault.',
    },
    network: {
      bindIp: 'Network card of the server',
      bindIpHint:
        'Leave on "All" in most cases. Choose one card only if the server must answer on a single network, such as the network of a VPN program (-MultiHome).',
      bindIpMissing:
        'This address is not on this computer now. If it belongs to a VPN program, connect the VPN before starting the server.',
      bindIpAll: 'All network cards',
      connectIp: 'IP players use',
      connectIpHint:
        'Over the internet, it is your public IP. Over a VPN program, it is the IP the program shows for this PC.',
      firewall:
        'If friends cannot join, allow InsurgencyServer.exe in Windows Firewall, on the network type you use (Private or Public).',
      ports:
        'Ports to open on the router (UDP): {port} (game) and {queryPort} (query). Do not open the RCON port ({rconPort}).',
    },
    messages: {
      announcements: 'Scheduled messages in the chat',
      announcementsHint:
        'One message per line, up to 10. The app sends one at a time, in order, while the server is ready.',
      announcementsExample: 'Join our Discord: discord.gg/example',
      every: 'Every (minutes)',
      motd: 'Message of the day',
      motdHint:
        'Shown to players on the loading screen when they join. Up to 1000 characters; it can have several lines. Applies on the next start.',
      join: 'Message when a player joins',
      leave: 'Message when a player leaves',
      chatHint:
        'Sent to the game chat. {name} becomes the player name. Up to 150 characters. Empty = off.',
      joinExample: 'Welcome, {name}! Have fun.',
      leaveExample: '{name} left the server.',
      howChat:
        'The game has no setting for these messages: the app reads in the server log who joined or left and sends the message through RCON, while the app is open.',
      needsRcon:
        'The join and leave messages are sent through RCON. Turn on RCON (with a password) in Passwords & tokens to use them.',
    },
    portCheck: {
      button: 'Diagnose ports',
      running: 'Checking… (up to 15 s)',
      hint: 'Checks from this PC: the server, Windows Firewall, the router (UPnP), your public IP and Steam. Only a test from outside your network proves the ports are open: see the steps below.',
      gamePort: 'Game port UDP {port}: forward it in the router together with the query port.',
      publicIp: 'Your public IP: {ip}',
      useIp: 'Use as "IP players use"',
      verdict: {
        open: 'The ports look open: the server answered through your public IP.',
        likely:
          'Everything this PC can check looks right. Confirm with a test from outside your network.',
        problem: 'Found a problem. Fix the red items below and run the check again.',
        unsure: 'Could not confirm from this PC. Do the test from outside your network (below).',
      },
      items: {
        serverOff:
          'The server is not running. Start it to check the query port, the public IP route and Steam.',
        localOk: 'The server answers on query port UDP {port} on this PC.',
        localNo:
          'The server does not answer on query port UDP {port}, not even on this PC. Wait until it finishes loading, or check the query port.',
        firewallOk: 'Windows Firewall has the rules for the server.',
        firewallMissing:
          "The app's Windows Firewall rules were not found. Create them in Server › Network (ignore this if you made your own rule).",
        routerUnknown:
          'The router did not answer over UPnP, so the app cannot read its port forwards. Check them in the router page.',
        routerMapped: 'Router: port UDP {port} is forwarded to this PC.',
        routerNoMap:
          'Router: no UPnP forward for port UDP {port}. Forwards made by hand in the router page often do not show here; check that they exist.',
        routerOtherPc:
          'Router: port UDP {port} is forwarded to another device ({client}), not to this PC.',
        routerWrongPort:
          'Router: port UDP {port} is forwarded to internal port {internal}. Both numbers must be the same.',
        routerDisabled: 'Router: the forward of port UDP {port} exists but is turned off.',
        rconForwarded:
          'Router: the RCON port TCP {port} is forwarded to the internet. Anyone can try your RCON password. Remove this forward.',
        cgnat:
          "Your router's internet address ({ip}) is not a public IP: your provider uses CGNAT. Port forwarding will not work; ask your provider for a public IP.",
        ipMismatch:
          'The router says its internet IP is {router}, but the internet sees {public}. Your provider may use CGNAT, or a VPN program is active.',
        publicOk: 'The router has your public IP ({ip}), so there is no CGNAT.',
        publicIp: 'Public IP seen by the internet: {ip}.',
        publicUnknown: 'Could not find your public IP (no internet, or STUN is blocked).',
        loopbackOk:
          'The server answered through your public IP {ip}:{port}: the router forwards the query port.',
        loopbackNo:
          'No answer through your public IP from this PC. Many routers do not allow this, so it does not mean the port is closed.',
        steamListed: 'Steam lists your server at your public IP.',
        steamNotListed:
          'Steam does not list your server at your public IP yet. Right after starting this can take a few minutes; if it stays like this, check the Steam token (GSLT).',
      },
      manual: {
        title: 'Test from outside your network (the only sure test)',
        intro:
          'A PC cannot test its own ports from the internet. Ask a friend who is on another network to do this while your server is running:',
        yourIp: 'your public IP',
        steps: [
          'Open Steam and go to View › Game Servers.',
          'Open the Favorites tab and click "Add a server" (the + button).',
          'Type {ip}:{port} and click "Find games at this address".',
          'If your server shows up with its name and map, the ports are open. Your friend can then join it from the list.',
        ],
        tipsTitle: 'Tips:',
        tips: [
          'Do not test from a PC on your own network: most routers block the way back to their own public IP.',
          'Mobile data (a phone as hotspot) counts as another network.',
          'Websites that "check ports" usually test only TCP. The game uses UDP, so they may say "closed" even when it is open.',
          'Players need the game port and the query port forwarded (both UDP). Never forward the RCON port.',
        ],
      },
    },
  },
  sync: {
    button: 'Fetch from server',
    buttonHint:
      'Fill the fields with the data of the server already configured in the chosen folder',
    needDir: 'Choose the server folder in Install first',
    title: 'Data from the existing server',
    source: 'Read from {file}',
    sourceFiles: 'Read from the configuration files',
    running: 'server running now',
    stopped: 'server stopped',
    conflictsTitle: 'You changed {n} field(s) and the server has a different value',
    conflictsText:
      'Choose which value stays: what you typed in the app or what the server is using.',
    keepAllMine: 'Keep all mine',
    useAllServer: 'Use all from the server',
    mine: 'Mine (app)',
    server: 'Server',
    fillTitle: '{n} field(s) will be filled with the server data',
    fillText: 'These fields were empty or still had the default value in the app.',
    sameCount: '{n} field(s) are already the same in the app and on the server.',
    chooseEach: 'Choose a value for each field above.',
    apply: 'Apply',
    secretMine: 'Saved in the app',
    secretServer: 'Different on the server',
    secretFound: 'Found on the server (goes to the vault)',
    empty: 'empty',
    items: '{n} items',
    upToDate: 'The app already has the same data as the server. Nothing to change.',
    notFound:
      'No data from a configured server was found in this folder. Has the server been started at least once?',
    done: 'Done: {applied} field(s) updated with the server data and {kept} kept as you typed.',
    skipped: 'Not used because the value on the server is not valid here: {fields}.',
    rconInIni:
      'The RCON password is still written in Game.ini. Go to Server › Passwords & tokens and use "Move to the vault".',
    fields: {
      startLighting: 'Start map lighting',
      bindIp: 'Network card of the server',
      modIds: 'Mod list',
      rules: 'Game rules',
      motd: 'Message of the day',
      hostname: 'Server name',
      port: 'Game port',
      queryPort: 'Query port',
      maxPlayers: 'Max players',
      startMap: 'Start map',
      travelMap: 'Mod map after loading mods',
      useMods: 'Use mods',
      mutators: 'Mutators',
      rcon: 'RCON',
      rconPort: 'RCON port',
      admins: 'Administrators',
      mapCycle: 'Map rotation',
      serverPassword: 'Server password',
      rconPassword: 'RCON password',
      gsltToken: 'GSLT token',
      gameStatsToken: 'GameStats token',
      modioApiKey: 'mod.io API key',
    },
  },
  maps: {
    mode: {
      Checkpoint_Security: 'Checkpoint (Security)',
      Checkpoint_Insurgents: 'Checkpoint (Insurgents)',
      custom: 'Other (type the name)',
    },
  },
  mods: {
    check: {
      button: 'Check for new mods',
      wait: 'Check again in {s} s',
      hint: "Reads the server account's subscriptions on mod.io and downloads the new mods: the server starts to download them (or restarts, after you confirm).",
      none: 'No new mods: every subscribed mod is already downloaded.',
    },
    title: 'Mods (mod.io)',
    subtitle: 'The server downloads the mods its mod.io account is subscribed to.',
    session: {
      title: 'Server authorization',
      valid: 'Authorized as {user} until {date}.',
      expired: 'The authorization expired on {date}. Authorize again.',
      none: 'This PC is not authorized on mod.io yet.',
    },
    auth: {
      title: 'Authorize the server',
      text: 'Use a mod.io account only for the server (not your personal one). Done once; it lasts about a year.',
      email: 'Server account e-mail',
      apiKey: 'mod.io API key',
      gameKey:
        "The app uses the game's own mod.io key, read from the server files. You do not need a key of your own.",
      detect: 'Find in server logs',
      detected: 'Key found in the server logs and saved in the vault.',
      notFound: 'No key in the logs yet. Paste one created at mod.io (link in the guide).',
      requestCode: 'Send code by e-mail',
      codeSent: 'Code sent. Check the inbox and the spam folder.',
      code: '5-character code',
      authorize: 'Authorize',
      authorizeHint:
        'The server starts once with the code and then restarts by itself in normal mode (SecurityCode=none).',
    },
    health: {
      title: 'Mods with problems',
      text: 'The app compares the files of your installed mods. Two mods that ship the same game file in different versions can crash the game or the server with "Serial size mismatch" when a map loads.',
      recheck: 'Check again',
      none: 'No conflicts found between your {n} installed mods.',
      found: '{n} pair(s) of mods ship the same game files in different versions:',
      and: 'and',
      pair: '{n} file(s) in different versions',
      example: 'e.g. {file}',
      advice:
        'If the game or the server crashes when loading a map, keep only one mod of the pair: unsubscribe the other one on mod.io (server account). Identical copies of a file are not listed: they do not cause problems.',
      unreadable:
        'Could not read the files of: {names}. Conflicts with these mods may not show here.',
    },
    crash: {
      title: "A player's game (or the server) crashed? Find the mod",
      text: 'Paste the crash message (for example the one with "Serial size mismatch"). The app finds which installed mod ships the file named in it. The text is not saved or sent.',
      placeholder: 'StaticMesh /Game/…: Serial size mismatch: Got …, Expected …',
      find: 'Find the mod',
      noObject:
        'No game file was found in this message. Paste the line that names the file (it starts with /Game/ or the mod name).',
      inMods: 'shipped by {names}',
      inNoMod: 'no installed mod has this file',
      adviceMismatch:
        '"Serial size mismatch" means this mod has a copy of the file made for another version of the game. Unsubscribe the mod on mod.io (server account) until its author updates it. If you think the download is damaged, use the delete button on the mod\'s row to download it again.',
      advice:
        'Try removing this mod: unsubscribe it on mod.io (server account), or delete it on its row to download it again.',
      adviceNone:
        "The file is not in the server's mods. It may come from the game itself or from a mod the player has but the server does not: the player can verify the game files in Steam (Properties › Installed files) and delete the mod folder in C:\\Users\\Public\\mod.io\\254\\mods to download it again.",
    },
    list: {
      title: 'Mods',
      refreshed: 'Updated {date}',
      empty: 'No mods yet. Subscribe to mods on mod.io with the server account.',
      name: 'Mod',
      size: 'Size',
      status: 'Status',
      openSite: 'Open mod.io',
      conflict:
        'Map mods that ship the same game files conflict (example: Containment with Old World or Containment Storm). If the server closes with "Serial size mismatch", unsubscribe one of them.',
    },
    pending: {
      text: 'Not downloaded yet: {names}. The server downloads subscribed mods when it starts.',
      stoppedHint:
        '"Download now" starts the server; after the download it restarts once by itself to load every mod.',
      runningHint:
        'A running server does not load new mods: "Restart and download now" restarts it.',
      start: 'Download now',
      restart: 'Restart and download now',
      confirm: 'The current match ends and players leave for a moment. Restart now?',
      confirmYes: 'Restart now',
      started:
        'The server is starting and downloads the new mods. Follow the progress in the list; it restarts once by itself to load every mod.',
    },
    delete: {
      column: 'Actions',
      button: 'Delete the downloaded files of {name}',
      confirm:
        'Delete the downloaded files of {name}? The server downloads the mod again when it starts, if it is still subscribed. Use it to fix a broken mod or to force a fresh download.',
      redownload: 'Delete and download again',
      only: 'Only delete',
      working: 'Deleting…',
      runningHint:
        '"Delete and download again" stops the server, deletes the mod and starts the server, which downloads it again. To only delete, stop the server first.',
      stoppedHint:
        '"Delete and download again" starts the server, which downloads the mod. "Only delete" leaves the download for the next start.',
      doneRedownload:
        '{name} deleted. The server is starting and downloads it again; follow the progress here.',
      done: '{name} deleted. The server downloads it again on its next start, if it is still subscribed.',
    },
    state: {
      installed: 'Installed',
      subscribed: 'Will be downloaded',
      orphan: 'Not subscribed (will be removed)',
      active: 'Active',
      installing: 'Downloading',
      updating: 'Updating',
      uninstalling: 'Removing',
      removed: 'Removed',
      pending: 'Waiting',
    },
  },
  backup: {
    title: 'Backup',
    subtitle: 'One encrypted file with everything needed to set up this server on another PC.',
    create: {
      title: 'Create a backup',
      contents:
        'Includes: server settings, passwords and tokens, Game.ini, Engine.ini, Admins.txt, MapCycle.txt, Bans.json and Motd.txt.',
      password: 'Backup password',
      confirm: 'Repeat the password',
      passwordHint:
        'At least 10 characters. Without it the backup cannot be opened: there is no recovery.',
      mismatch: 'The passwords do not match.',
      includeModio: 'Include the mod.io session (the new PC stays authorized)',
      includeModioWarn: 'The session works like a password. Keep the backup file in a safe place.',
      button: 'Save backup…',
      done: 'Backup saved: {file}',
    },
    restore: {
      title: 'Restore on this PC',
      choose: 'Choose backup file…',
      file: 'File: {file}',
      password: 'Backup password',
      open: 'Open backup',
      createdAt: 'Created',
      machine: 'PC',
      hostname: 'Server',
      files: 'Files',
      secrets: 'Passwords and tokens',
      modio: 'mod.io session',
      included: 'included',
      notIncluded: 'not included',
      serverDir: 'Server folder on this PC',
      restoreModio: 'Restore the mod.io session',
      button: 'Restore',
      done: 'Restored. Next: install the server in Installation (if this PC does not have it) and start it.',
      runningWarn: 'Stop the server before restoring.',
    },
  },
  settings: {
    startWithWindows: 'Open the app when Windows starts',
    startWithWindowsHint: 'The app opens minimized when you sign in to Windows.',
    autoStartServer: 'Start the server when the app opens with Windows',
    autoStartServerHint: 'Useful for a computer that stays on as a server.',
    title: 'Settings',
    subtitle: 'Language, appearance and app preferences.',
    language: 'Language',
    appearance: 'Appearance',
    color: 'Color',
    skin: 'Layout',
    savedHere: 'Saved on this computer.',
    themes: {
      sand: 'Sand',
      black: 'Black',
      olive: 'Olive',
      blue: 'Dark blue',
      light: 'Light',
    },
    skins: {
      sidebar: 'Sidebar',
      sidebarDesc: 'Menu with names on the left.',
      compact: 'Compact',
      compactDesc: 'Icons only on the left, more room for content.',
      cards: 'Cards',
      cardsDesc: 'Floating panels with rounded corners.',
      top: 'Top bar',
      topDesc: 'Menu in a horizontal bar at the top.',
    },
    console: 'Show the server console window',
    consoleHint:
      'Off: the console stays hidden and the logs appear in the app. Applies on the next start.',
    logs: {
      title: 'Server logs',
      text: 'The server keeps one log file per run. There are {n} runs saved now.',
      auto: 'Delete old logs automatically',
      autoOff: 'Off: the app does not delete any log.',
      autoOn:
        'On: each time the server starts, the oldest runs are deleted and the newest ones are kept.',
      keep: 'Runs to keep',
      keepHint:
        'From {min} to {max}. The minimum is the current run and the previous one: the app reads them for "Get from server" and to find the mod.io key.',
      cleanNow: 'Delete old logs now',
      confirm: 'Delete {n} old runs ({size})? The newest {keep} stay.',
      confirmYes: 'Delete {n}',
      wouldDelete: 'Keeping {keep} runs, {n} old runs would be deleted ({size}).',
      nothing: 'Nothing to delete: there are {keep} runs or fewer.',
      done: '{n} files deleted ({size} freed).',
    },
  },
  about: {
    gameLinks: 'The game',
    helpLinks: 'Guides and tools',
    title: 'About',
    text: 'Sandstorm Server Assist helps you install, configure and run an Insurgency: Sandstorm dedicated server with mod.io mods.',
    license: 'License',
    licenseText:
      'Apache License 2.0. Free to use, change and share, provided "as is", without warranty.',
    disclaimer: 'Disclaimer',
    disclaimerText:
      'Unofficial project, not affiliated with or endorsed by Saber Interactive, New World Interactive, Focus Entertainment, Valve or mod.io. Insurgency, Steam and mod.io are trademarks of their owners. You are responsible for how you use your server and for following the game, Steam and mod.io terms and your local laws. The app does not distribute the game or SteamCMD: it downloads them from the official sources.',
    links: 'Useful links',
    serverGuide: 'Community server guide',
    modioGuide: 'mod.io server admin guide',
    credits: 'Credits',
    creditsText:
      'Created by Felipe Sulzbach, with the help of Claude Code (Anthropic). Free and open source, made for the Insurgency: Sandstorm community.',
  },
  feedback: {
    titleNeeded: 'Write a title first.',
    title: 'Feedback',
    subtitle: 'Report a problem or suggest an improvement',
    kindLabel: 'Type',
    kind: {
      bug: 'Report a problem',
      idea: 'Suggest an improvement',
    },
    intro: {
      bug: 'Tell what went wrong. The app prepares a file with the details and opens the GitHub form already filled in.',
      idea: 'Share an idea to make the app better. The app opens the GitHub form already filled in.',
    },
    titleField: 'Title',
    titleHint: 'Required. One line that sums up the problem or the idea.',
    description: 'Description (optional)',
    descriptionHint: {
      bug: 'What you did, what you expected and what happened.',
      idea: 'What you would like the app to do, and why it would help.',
    },
    includeLog: 'Include the app log',
    includeLogHint:
      'The last lines of the Logs panel. Passwords, tokens, IP addresses and SteamIDs are masked.',
    image: 'Screenshot (optional)',
    imageHint: 'PNG, JPG, GIF or WebP, up to 5 MB.',
    chooseImage: 'Choose image',
    removeImage: 'Remove',
    create: 'Prepare and open GitHub',
    privacy:
      'Nothing is sent by the app. It saves a .zip file on this PC and opens the form in your browser; you decide what to post. You need a free GitHub account.',
    done: 'Saved {file} ({size}).',
    next: [
      'Sign in to GitHub in the browser window that opened.',
      'Drag the .zip file (shown in the Explorer window) into the last box of the form.',
      'Check the text and click "Create".',
    ],
    showFile: 'Show the file',
  },
  update: {
    title: 'Updates',
    check: 'Check for updates',
    install: 'Update',
    installFailed: 'The update did not start',
    readyHint:
      'Version {version} is downloaded. Click to restart the app on it (or it is installed when you close the app).',
    manualHint:
      'Version {version} is available. This is the portable version: download it from the download page.',
    manualButton: 'Version {version}',
    errorCheck: 'Could not check for updates now. The app tries again later.',
    errorDownload: 'Could not download the update. The app tries again later.',
    hint: 'The app checks for new versions by itself and installs only updates signed by the project. The game server keeps running during the update.',
    status: {
      idle: 'The app checks for new versions a few seconds after it opens.',
      checking: 'Checking for a new version…',
      uptodate: 'You have the latest version.',
      downloading: 'Downloading version {version}… {percent}%',
      ready:
        'Version {version} is ready. Click Update (or it is installed when you close the app).',
      manual:
        'Version {version} is available. This is the portable version: download it from the download page.',
      dev: 'Development or portable build without updates: automatic update is off.',
    },
  },
  legal: {
    title: 'Terms of use and privacy',
    intro: 'Before using the app, read and accept the terms of use and the privacy notice.',
    tabs: {
      terms: 'Terms of use',
      privacy: 'Privacy and data',
    },
    agree: 'I have read and accept the terms of use and the privacy notice.',
    accept: 'Accept and continue',
    exit: 'Exit',
    version: 'Version of the terms: {version}',
    acceptedOn: 'Version {version} accepted on {date}.',
    terms: {
      about: {
        title: '1. What this app is',
        text: [
          'Sandstorm Server Assist is a free, open-source and unofficial tool to install, configure and run an Insurgency: Sandstorm dedicated server.',
          'It is not affiliated with, endorsed by or sponsored by New World Interactive, Focus Entertainment, Valve or mod.io. Their names and trademarks are used only to describe what the app works with.',
        ],
      },
      asIs: {
        title: '2. No warranty',
        text: [
          'The app is provided "as is", without warranty of any kind, under the Apache License 2.0.',
          'The authors and contributors are not liable for any damage, data loss, account action, ban, cost or legal consequence that comes from using it.',
        ],
      },
      responsibility: {
        title: '3. Your responsibility',
        text: [
          'You are responsible for how you use the app and the servers you run with it.',
          'This includes following the game license and terms, the Steam Subscriber Agreement and Steam game server rules, the mod.io terms, and the laws of your country and of your players.',
          'You are also responsible for the content, mods, names and messages on your server, and for who you let join and administer it.',
        ],
      },
      prohibited: {
        title: '4. What is not allowed',
        text: [
          'Do not use the app for illegal purposes, to harm others, to bypass protections of the game, Steam or mod.io, or to share content you do not have the right to share.',
        ],
      },
      thirdParty: {
        title: '5. Third-party services',
        text: [
          'The app does not distribute the game server, SteamCMD or mods. It downloads them from the official sources (Valve and mod.io), under their own terms.',
          'Tokens and accounts from Steam, GameStats and mod.io are yours and follow the rules of each service.',
        ],
      },
      updates: {
        title: '6. Automatic updates',
        text: [
          'The installed app checks the project releases on GitHub for new versions, downloads them in the background and installs them when you click Update or close the app.',
          'Only updates signed with the project key are accepted. The portable version only tells you that a new version exists.',
        ],
      },
      changes: {
        title: '7. Changes to these terms',
        text: [
          'If these terms or the privacy notice change, the app shows them again and asks for your acceptance before you continue.',
        ],
      },
    },
    privacy: {
      summary: {
        title: '1. In short',
        text: [
          'The app has no account, no ads and no telemetry. It does not send your data to the authors of the project.',
          'Everything you type stays on this PC, except what goes to the services you choose to use (below).',
        ],
      },
      stored: {
        title: '2. What stays on this PC',
        text: [
          'Server settings and app preferences: in the folder %APPDATA%\\sandstorm-server-assist.',
          'Passwords, tokens, the mod.io e-mail and API key: in a vault protected by Windows (DPAPI), which only your Windows user on this PC can open.',
          'Backups: only where you save them, encrypted with the password you choose.',
          'Server logs: read from the server folder to show them in the app. Passwords and tokens are masked before they are shown.',
        ],
      },
      sent: {
        title: '3. What leaves this PC, and to whom',
        text: [
          'Valve (Steam): download of SteamCMD and of the game server.',
          'mod.io: the server account e-mail (to receive the login code), the code itself and the server API key, to authorize and download mods.',
          'GitHub (project page): the check for updates asks for the latest version file and downloads the installer from there. Like any website, GitHub sees your IP address and the request time. No identifier of yours is sent.',
          'Port diagnosis (only when you click "Diagnose ports"): public STUN servers of Cloudflare and Google answer with your public IP address; Steam (Valve) is asked whether it lists a server at that address; your router is asked about its port forwards (UPnP, inside your network). Nothing else is sent.',
          'Discord (only if you set a webhook in Server › Automation): the notice texts you wrote, with the server name, the map and the names of players who join or leave, go to your Discord channel. Discord receives your IP, like any website.',
          'Feedback (report a problem or suggest an improvement): the app sends nothing. It saves a file on this PC and opens the GitHub form in your browser; you choose what to post publicly.',
          'Links you click open in your browser, under the rules of each site.',
        ],
      },
      server: {
        title: '4. Your game server',
        text: [
          'The game server you run connects to Steam, GameStats, mod.io and the players, under the rules of those services. Admin SteamIDs you add are written to the server files (Admins.txt).',
          'If players join your server, you are the one responsible for their data on it (names, SteamIDs, chat, logs).',
        ],
      },
      control: {
        title: '5. Your control',
        text: [
          'You can see and change everything in the app. To delete everything: uninstall the app and delete the folder %APPDATA%\\sandstorm-server-assist.',
          'Tokens and keys can be revoked at any time on the Steam and mod.io sites.',
        ],
      },
      changes: {
        title: '6. Changes',
        text: ['If this notice changes, the app shows it again and asks for your acceptance.'],
      },
    },
  },
  logs: {
    button: 'Logs',
    errors: '{n} errors',
    oneError: '1 error',
    title: 'Logs',
    filter: {
      all: 'All',
      important: 'Important',
      warning: 'Warnings',
      error: 'Errors',
    },
    search: 'Search…',
    follow: 'Follow',
    copy: 'Copy visible',
    openFolder: 'Open log folder',
    clear: 'Clear',
    empty: 'No log lines yet.',
    source: {
      server: 'server',
      steamcmd: 'steamcmd',
      app: 'app',
    },
    run: 'Server run',
    runLive: 'Current run (started {time})',
    runSession: 'Current run',
    runAt: 'Run of {time} ({size})',
    runLast: 'Last run, {time} ({size})',
    runStarted: 'Server started at {time}',
    savedRun: 'Saved run, read from the server log file. {n} errors.',
    savedRunOneError: 'Saved run, read from the server log file. 1 error.',
    backToLive: 'Back to the current run',
    loading: 'Loading…',
    masked: 'Passwords and tokens appear as •••.',
  },
  error: {
    modFile: 'File named in the error: {object}. No installed mod has it.',
    modOwners: 'File named in the error: {object}. It is in: {mods}.',
    screenTitle: 'This screen had an error',
    screenText:
      'The rest of the app keeps working. Try again or go back to the Dashboard. The detail is in Logs.',
    appTitle: 'The app had an error',
    appText: 'Reload the app to keep using it. The server keeps running. The detail is in Logs.',
    reload: 'Reload the app',
    retry: 'Try again',
    home: 'Back to the Dashboard',
    what: 'What happened',
    cause: 'Possible cause',
    solution: 'How to fix',
    details: 'Technical details',
    openLogs: 'Open logs',
    help: 'Help',
  },
  links: {
    'official-site': 'Official game page',
    'steam-store': 'Steam store',
    'epic-store': 'Epic Games Store',
    'steam-gslt': 'Steam: game server accounts',
    gamestats: 'Sandstorm GameStats',
    'steamid-io': 'steamid.io',
    'steam-profile': 'Your Steam profile',
    modio: 'mod.io: Insurgency: Sandstorm',
    'modio-subscriptions': 'mod.io: subscriptions',
    'modio-api-access': 'mod.io: API access',
    'modio-status': 'mod.io status',
    'modio-admin-guide': 'mod.io server admin guide',
    'steamcmd-docs': 'SteamCMD documentation',
    'server-guide': 'Community server guide',
    'apache-license': 'Apache License 2.0',
    wails: 'Wails',
    'download-page': 'Releases on GitHub',
    project: 'Project on GitHub',
    'user-guide': 'User guide',
    author: 'Felipe Sulzbach on GitHub',
  },
  guides: {
    steamId: {
      title: 'Finding a SteamID64',
      steps: [
        'Open the Steam profile of the person (in Steam: click the name › Profile).',
        'If the address is steamcommunity.com/profiles/7656119…, the 17-digit number is the SteamID64. Paste the whole link here: the app finds it.',
        'If the address has a custom name (steamcommunity.com/id/name), paste it on steamid.io and copy the "steamID64".',
        'In the Steam app, turn on Settings › Interface › "Display web address bars when available" to see the address.',
      ],
    },
    gslt: {
      title: 'Getting a GSLT token',
      steps: [
        'Open the Steam game server accounts page and sign in.',
        'In "App ID of base game" type 581320 (Insurgency: Sandstorm) and give it a memo, for example your server name.',
        'Click Create and copy the "Login Token".',
        'One token per server. Your Steam account must not be limited (it needs at least one purchase).',
      ],
    },
    gameStats: {
      title: 'Getting a GameStats token',
      steps: [
        'Open the Sandstorm GameStats page and sign in with Steam.',
        'Create a token for your server and copy it.',
        'Paste it here. Without it the server still works; players just do not earn stats.',
      ],
    },
    modioAccount: {
      title: 'mod.io account for the server',
      steps: [
        'Create a mod.io account with an e-mail only for the server (do not use your personal account).',
        'With that account, open Insurgency: Sandstorm on mod.io and subscribe to the mods the server should run.',
        'Type that e-mail here, send the code and authorize. The server downloads the subscribed mods on every start.',
      ],
    },
    modioApiKey: {
      title: 'Getting a mod.io API key',
      steps: [
        'First try "Find in server logs": the server writes its key in the log after it starts once with mods.',
        'If not found: sign in on mod.io and open "API access".',
        'Create a read-only API key and copy it (32 letters and numbers).',
        'The key stays in the vault. It is not part of the app code because the project is public.',
      ],
    },
    ports: {
      title: 'Over the internet: open the router ports',
      steps: [
        'Open the router admin page (usually 192.168.0.1 or 192.168.1.1) and find "Port forwarding" (it may be called "Virtual server" or "NAT").',
        'Forward UDP {port} and UDP {queryPort} to the IP of this PC on your local network (run ipconfig and look at "IPv4 Address").',
        'Allow InsurgencyServer.exe in Windows Firewall.',
        'Players use your public IP (search for "what is my IP"). Type it in "IP players use".',
        'Do not forward the RCON port ({rconPort}): it controls the server.',
        'If it still does not work, your provider may share one public IP among many customers (CGNAT). Ask the provider for a public IP or use a VPN program.',
      ],
    },
    vpn: {
      title: 'Over a VPN program (virtual network)',
      steps: [
        'Install the same virtual network program on the server PC and on each player PC.',
        'Create a network on the server PC and share its name and password with the players.',
        'The server IP is the one the program shows for this PC. Type it in "IP players use".',
        'No router port forwarding is needed.',
      ],
    },
  },
  cycle: {
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    expand: 'Show the game modes of {map}',
    collapse: 'Hide the game modes of {map}',
    modes: 'Modes: {n}',
    hint: 'The rotation is shown by map here. The MapCycle.txt file is still one scenario per line, in this order.',
    empty:
      'The rotation is empty: the server keeps the MapCycle.txt it already has. Add maps or use the default rotation.',
    unknownGroup: 'Lines the app does not read',
    fromMod: 'Mod: {name}',
    moveUp: 'Move {map} up',
    moveDown: 'Move {map} down',
    removeMap: 'Remove {map} from the rotation',
    removeLine: 'Remove {scenario}',
    addScenario: '+ Add a scenario of this map…',
    addScenarioTo: 'Add a scenario of {map}',
    addMap: 'Add map',
    addMapTitle: 'Add a map to the rotation',
    pickMap: 'Map',
    pickScenarios: 'Scenarios',
    inCycle: 'already in the rotation',
    mapIn: 'in the rotation ({n} of {total} scenarios)',
    lightsHint:
      'Each ticked scenario goes in once for each ticked lighting. Tick both to play the map by day and again by night.',
    addMapHint:
      "Maps with ✓ are already in the rotation. To add more of their scenarios, use “Add a scenario of this map” in the map's block.",
    allMapsIn:
      'Every available map is already in the rotation. To add more scenarios, use “Add a scenario of this map” in each block.',
    addSelected: 'Add to the rotation',
    groupMods: 'From your mods',
    groupGame: 'From the game',
    noMaps: 'No map found. Install the server, or subscribe to map mods and start the server once.',
    textEdit: 'Edit as text (advanced)',
  },
  lighting: {
    label: 'Lighting',
    default: 'Scenario default',
    Day: 'Day',
    Night: 'Night',
    start: 'Start map lighting',
    cycleTitle: 'Day or night in the rotation',
    allDay: 'All day',
    allNight: 'All night',
    allDefault: 'All default',
    unknownLine: 'line the app does not read',
    cycleMissing:
      'Some maps in the rotation are not in the base game or in any installed mod. When the rotation reaches them, the server has nowhere to go.',
    cycleRemoveMissing: 'Remove these maps',
    notInstalled: 'mod not installed',
    remove: 'Remove',
  },
  mutators: {
    AllYouCanEat: 'Start with 100 supply points.',
    AntiMaterielRiflesOnly: 'Only anti-materiel rifles, plus normal equipment and explosives.',
    BoltActionsOnly: 'Only bolt-action rifles, plus normal equipment and explosives.',
    Broke: 'Start with 0 supply points.',
    BulletSponge: 'More health.',
    Competitive: 'More expensive equipment, shorter rounds, faster captures.',
    CompetitiveLoadouts: 'Classes replaced by the Competitive ones.',
    FastMovement: 'Move faster.',
    Frenzy: 'AI enemies that only attack with melee. Watch out for special enemies.',
    Guerrillas: 'Start with 5 supply points.',
    Hardcore: 'Slower movement and longer captures.',
    HeadshotOnly: 'Players only take damage from headshots.',
    HotPotato: 'A live grenade drops when a player dies.',
    LockedAim: 'Weapons always point to the center of the screen.',
    NoAim: 'No aiming down sights.',
    PistolsOnly: 'Only pistols, plus normal equipment and explosives.',
    ShotgunsOnly: 'Only shotguns, plus normal equipment and explosives.',
    SlowCaptureTimes: 'Objectives take longer to capture.',
    SlowMovement: 'Move slower.',
    SoldierOfFortune: 'Gain supply points as your score goes up.',
    SpecialOperations: 'Start with 30 supply points.',
    Strapped: 'Start with 1 supply point.',
    Ultralethal: 'Everyone dies with one shot.',
    Vampirism: 'Gain health equal to the damage you deal to enemies.',
    Warlords: 'Start with 10 supply points.',
    ArmsRace: 'Every two kills give a new weapon. A kill with the final weapon wins the round.',
    BudgetAntiquing: 'Normal equipment and explosives, but only old and inexpensive weapons.',
    ChadTeam666Night: '100 supply points, melee and special enemies, and vampirism.',
    DesertEaglesOnly: 'Only Desert Eagle pistols, plus normal equipment and explosives.',
    FullyLoaded:
      'Every weapon, piece of equipment and explosive in the game is available in the loadout, for any class.',
    GrenadeLaunchersOnly: 'Only grenade launchers.',
    Gunslingers: 'Big revolvers only, plus explosives.',
    LMGOnly: 'Only light machine guns, plus normal equipment and explosives.',
    MakarovsOnly: 'Makarov pistols are the only option.',
    NoDeathCam: 'The death camera is off for every player.',
    NoDrops: 'No picking up weapons from the ground.',
    NoThirdPerson: 'No third-person camera in spectator mode.',
    OfficialRules: 'Every game mode is forced to its default rules.',
    Poor: 'Start with few supply points.',
    SmallFirefight: 'Firefight for fewer players: fewer rounds, shorter timer and faster captures.',
    TacticalVoiceChat: 'Dead players can talk to the living; the enemy cannot hear proximity chat.',
    TieBreaker: 'In Firefight, overtime and a replayed round when it ends in a draw.',
    Welrods: 'Every player must use the bolt-action Welrod pistol.',
    WelrodsOnly: 'Only bolt-action Welrod pistols, plus normal equipment and explosives.',
  },
  rules: {
    search: 'Search the game rules',
    searchPlaceholder: 'Name or Game.ini key',
    manage: 'Set the game rules here',
    manageHint:
      'The app writes these options to Game.ini and Engine.ini when the server starts. Empty options use the game default. Off: the app does not touch these files.',
    fromServer:
      "The server's Game.ini already sets {n} game rules. The app is not managing them yet, so it leaves the files as they are.",
    useServer: 'Use the server rules',
    default: 'Default: {value}',
    gameDefault: 'Game default',
    on: 'On',
    off: 'Off',
    groups: {
      coop: 'Coop: bots',
      checkpoint: 'Checkpoint',
      objectives: 'Objectives',
      friendlyFire: 'Friendly fire and teams',
      teamKills: 'Team kills',
      chat: 'Chat, voice and kill feed',
      match: 'Match',
      supply: 'Supply points',
      votes: 'Vote to kick',
      network: 'Performance (Engine.ini)',
      push: 'Push',
      frontline: 'Frontline',
      skirmish: 'Skirmish',
      survival: 'Survival (coop)',
      outpost: 'Outpost (coop)',
      ambush: 'Ambush',
      defusal: 'Defusal',
      mutators: 'Mutator options',
    },
    items: {
      aiDifficulty: {
        label: 'Bot difficulty',
        hint: '0 is the easiest, 1 the hardest',
      },
      minimumEnemies: {
        label: 'Minimum enemies',
        hint: 'Enemy bots with few players',
      },
      maximumEnemies: {
        label: 'Maximum enemies',
        hint: 'Enemy bots with the server full',
      },
      friendlyBotQuota: {
        label: 'Friendly bots',
        hint: 'Bots on the players team',
      },
      vehicleInsertion: {
        label: 'Enemies arrive by vehicle',
        hint: 'Insertion with trucks where the map has it',
      },
      defendTimer: {
        label: 'Counter-attack time (s)',
        hint: 'Time to defend each point',
      },
      defendTimerFinal: {
        label: 'Final counter-attack time (s)',
        hint: 'Time to defend the last point',
      },
      retreatTimer: {
        label: 'Bot retreat time (s)',
        hint: 'After the counter-attack',
      },
      respawnDpr: {
        label: 'Bot respawn ratio',
        hint: 'Share of bots dead before they respawn',
      },
      respawnDelay: {
        label: 'Bot respawn delay (s)',
        hint: 'Wait before bots respawn',
      },
      postCaptureRushTimer: {
        label: 'Rush after the cache (s)',
        hint: 'Bots rush after a cache is destroyed',
      },
      counterAttackRespawnDpr: {
        label: 'Respawn ratio in counter-attack',
        hint: 'Share of bots dead before they respawn',
      },
      counterAttackRespawnDelay: {
        label: 'Respawn delay in counter-attack (s)',
        hint: 'Wait before bots respawn',
      },
      enemyRespawnMin: {
        label: 'Enemy waves with few players',
        hint: 'Multiplier',
      },
      enemyRespawnMax: {
        label: 'Enemy waves with the server full',
        hint: 'Multiplier',
      },
      finalCacheBots: {
        label: 'Bots at the final cache',
        hint: 'Multiplier',
      },
      captureTime: {
        label: 'Capture time (s)',
        hint: 'Time to take a point',
      },
      resetTime: {
        label: 'Capture reset time (s)',
        hint: '-1 keeps the progress',
      },
      captureSpeedup: {
        label: 'Speed-up per player',
        hint: 'Each extra player captures faster',
      },
      captureSpeedupPlayers: {
        label: 'Players that speed up',
        hint: 'Maximum counted',
      },
      friendlyFire: {
        label: 'Friendly fire',
        hint: 'Damage to teammates',
      },
      friendlyFireModifier: {
        label: 'Friendly fire damage',
        hint: '0 is none, 1 is full damage',
      },
      friendlyFireReflect: {
        label: 'Damage reflected to the attacker',
        hint: '0 is none, 1 is full damage',
      },
      autoBalance: {
        label: 'Balance teams',
        hint: 'Moves players when teams are uneven',
      },
      autoBalanceDelay: {
        label: 'Wait to balance (s)',
        hint: 'After the teams become uneven',
      },
      teamSelect: {
        label: 'Players choose the team',
        hint: 'Allow switching teams',
      },
      teamKillLimit: {
        label: 'Team kills before kick',
        hint: '0 turns off the kick',
      },
      teamKillGrace: {
        label: 'Time between team kills (s)',
        hint: 'Kills in this window count once',
      },
      teamKillReduceTime: {
        label: 'Forgive a team kill after (s)',
        hint: 'The count goes down by 1',
      },
      killFeed: {
        label: 'Kill feed',
        hint: 'Shows who killed whom',
      },
      killFeedSpectator: {
        label: 'Kill feed for spectators',
        hint: 'And in replays',
      },
      killerInfo: {
        label: 'Show who killed you',
        hint: 'Killer and weapon on the death screen',
      },
      killDistance: {
        label: 'Show the kill distance',
        hint: 'On the death screen',
      },
      deadSay: {
        label: 'Living players read the dead',
        hint: 'Chat from dead players',
      },
      deadSayTeam: {
        label: 'Read dead teammates',
        hint: 'Team chat from the dead',
      },
      deadVoice: {
        label: 'Living players hear the dead',
        hint: 'Voice of dead players',
      },
      enemyHearsLocal: {
        label: 'Enemies hear local voice',
        hint: 'Nearby voice chat',
      },
      intermissionVoice: {
        label: 'Everyone talks between rounds',
        hint: 'Both teams',
      },
      mapVoting: {
        label: 'Map vote',
        hint: 'At the end of the match',
      },
      useMapCycle: {
        label: 'Use the map rotation',
        hint: 'Off repeats the same map',
      },
      minimumPlayers: {
        label: 'Players to start',
        hint: 'Per team',
      },
      roundLimit: {
        label: 'Rounds per match',
        hint: 'Varies by mode',
      },
      winLimit: {
        label: 'Rounds to win',
        hint: 'Varies by mode',
      },
      roundTime: {
        label: 'Round time (s)',
        hint: 'Varies by mode',
      },
      preRoundTime: {
        label: 'Freeze time (s)',
        hint: 'At the start of the round',
      },
      postRoundTime: {
        label: 'Time between rounds (s)',
        hint: 'Intermission screen',
      },
      idleLimit: {
        label: 'Kick idle players after (s)',
        hint: '0 never kicks',
      },
      idleLimitLow: {
        label: 'Idle limit with few reinforcements (s)',
        hint: 'When the team has few lives',
      },
      bots: {
        label: 'Bots in versus',
        hint: 'Fill the teams with bots',
      },
      botQuota: {
        label: 'Number of bots in versus',
        hint: 'With bots on',
      },
      initialSupply: {
        label: 'Starting supply points',
        hint: 'To buy equipment',
      },
      maximumSupply: {
        label: 'Maximum supply points',
        hint: 'Limit that can be earned; -1 = no limit',
      },
      supplyGain: {
        label: 'Earn supply during the round',
        hint: 'By score',
      },
      voteKick: {
        label: 'Vote to kick',
        hint: 'Players call the vote with Esc › Call Vote',
      },
      voteMinPlayers: {
        label: 'Players to start a vote',
        hint: 'Minimum on the server',
      },
      votePassRatio: {
        label: 'Yes votes to pass',
        hint: 'Share of the team (0 to 1)',
      },
      voteBanDuration: {
        label: 'Ban after the vote (s)',
        hint: '-1 only kicks',
      },
      tickRate: {
        label: 'Tick rate',
        hint: 'Updates per second; more uses more CPU and bandwidth',
      },
      maxClientRate: {
        label: 'Max client rate (LAN)',
        hint: 'Bytes per second per player',
      },
      maxInternetClientRate: {
        label: 'Max client rate (internet)',
        hint: 'Bytes per second per player',
      },
      radioLocal: {
        label: 'Radio also on local voice',
        hint: 'Radio chat is also heard nearby',
      },
      restrictedAreaBoth: {
        label: 'Restricted areas for both teams',
        hint: 'Show the restricted areas to both teams',
      },
      startIntermission: {
        label: 'Wait for players at the start (s)',
        hint: 'Extra time for players before the game',
      },
      winTime: {
        label: 'Freeze after a round (s)',
        hint: 'Before the round results screen',
      },
      postGameTime: {
        label: 'Time after the game (s)',
        hint: 'Between the last round and game over',
      },
      idleCheck: {
        label: 'Idle check every (s)',
        hint: 'How often idle players are checked',
      },
      thirdPersonSpectate: {
        label: 'Third-person spectating',
        hint: 'Spectators can use the third-person camera',
      },
      gameTimeLimit: {
        label: 'Game time limit (s)',
        hint: 'Maximum length of a game; -1 = off',
      },
      overTime: {
        label: 'Overtime (s)',
        hint: 'When an objective is contested at the end',
      },
      autoAssignTeams: {
        label: 'Assign teams on connect',
        hint: 'Players get a team when they join',
      },
      teamSwitchTime: {
        label: 'Time between team switches (s)',
        hint: 'Minimum time before switching again',
      },
      switchTeamsEvery: {
        label: 'Swap teams every N rounds',
        hint: '0 = never, 1 = every round, 2 = every other',
      },
      supplyInstant: {
        label: 'Award supply at once',
        hint: 'Earned points come right away',
      },
      supplyGainFrequency: {
        label: 'Score per supply point',
        hint: 'Score needed to earn one point',
      },
      soloWaves: {
        label: 'Player reinforcement waves',
        hint: 'Dead players come back in waves, without waiting for a capture',
      },
      soloWaveCount: {
        label: 'Player starting waves',
        hint: 'Waves at the start; needs player reinforcement waves on',
      },
      soloWaveIncrement: {
        label: 'Waves per objective',
        hint: 'Waves added for each objective taken',
      },
      soloReinforcementTime: {
        label: 'Reinforcement wait (s)',
        hint: 'Time before a wave brings the dead back',
      },
      voteTargetEnemies: {
        label: 'Vote can target enemies',
        hint: 'Allow a vote to kick an enemy player',
      },
      voteRequiresMinimum: {
        label: 'Minimum players to start a vote',
        hint: 'A minimum must take part before it starts',
      },
      voteIdleBan: {
        label: 'Ban for idle players (s)',
        hint: '-1 = kick only',
      },
      voteMinRatio: {
        label: 'Minimum team share to start',
        hint: 'Part of the team needed to start a vote',
      },
      voteYesMargin: {
        label: 'Yes votes over no',
        hint: 'How many more yes than no to pass',
      },
      voteTimeout: {
        label: 'Time between votes (s)',
        hint: 'Before the vote can be called again',
      },
      pushRoundExtension: {
        label: 'Extra time per capture (s)',
        hint: 'Round time added on each capture',
      },
      pushAttackerWaves: {
        label: 'Attacker waves per objective',
        hint: 'Reinforcement waves for attackers',
      },
      pushAttackerDpr: {
        label: 'Attacker wave: share dead',
        hint: 'Share of attackers dead to call a wave',
      },
      pushAttackerTimer: {
        label: 'Attacker wave timer (s)',
        hint: 'Time for the attacker wave',
      },
      pushDefenderWaves: {
        label: 'Defender waves per objective',
        hint: 'Reinforcement waves for defenders',
      },
      pushDefenderDpr: {
        label: 'Defender wave: share dead',
        hint: 'Share of defenders dead to call a wave',
      },
      pushDefenderTimer: {
        label: 'Defender wave timer (s)',
        hint: 'Time for the defender wave',
      },
      pushLastStand: {
        label: 'Last stand delay (s)',
        hint: 'Before the last defender spawn closes',
      },
      pushAdvanceSpawns: {
        label: 'Attacker spawn advance (s)',
        hint: 'Delay to move the attacker spawns',
      },
      frontlineWaves: {
        label: 'Starting waves',
        hint: 'Waves each team starts with',
      },
      frontlineBonusWaves: {
        label: 'Waves per capture',
        hint: 'Waves a team gains for capturing',
      },
      frontlineRegress: {
        label: 'Fallback time (s)',
        hint: 'Time to fall back after losing a point',
      },
      skirmishWaves: {
        label: 'Starting waves',
        hint: 'Reinforcement waves for each team',
      },
      skirmishBonusWaves: {
        label: 'Bonus waves per capture',
        hint: 'While the team cache is intact',
      },
      survivalRoundExtension: {
        label: 'Extra time per capture (s)',
        hint: 'Round time added after each capture',
      },
      survivalNumWaves: {
        label: 'Captures to win',
        hint: 'Including extraction; some values break maps',
      },
      survivalExtraction: {
        label: 'Extraction at the end',
        hint: 'Extraction with the final counterattack',
      },
      survivalExtractionHold: {
        label: 'Extraction hold time (s)',
        hint: 'How long to hold the extraction',
      },
      survivalExtractionSpawnStop: {
        label: 'Stop enemies before the end (s)',
        hint: 'Time left when enemies stop spawning',
      },
      survivalBotDprFirst: {
        label: 'Bot respawn, first objective',
        hint: 'Share of bots dead before they return',
      },
      survivalBotDprFinal: {
        label: 'Bot respawn, final objective',
        hint: 'Share of bots dead before they return',
      },
      survivalBotsMin: {
        label: 'Bots per objective, few players',
        hint: 'Bots added per completed objective',
      },
      survivalBotsMax: {
        label: 'Bots per objective, full server',
        hint: 'Bots added per completed objective',
      },
      survivalResetLoadout: {
        label: 'Reset loadout on failure',
        hint: 'Loadout and supply reset when the team fails',
      },
      survivalDefendDistance: {
        label: 'Bot defend distance',
        hint: 'How close bots get before defending',
      },
      survivalBotMinSpawn: {
        label: 'Bot spawn, minimum distance',
        hint: 'From every player',
      },
      survivalBotMaxSpawn: {
        label: 'Bot spawn, maximum distance',
        hint: 'From the nearest player',
      },
      survivalBotRespawnDistance: {
        label: 'Bot reposition distance',
        hint: 'Bots farther than this move closer',
      },
      survivalBotSpawnDelay: {
        label: 'First bots after (s)',
        hint: 'After the game begins',
      },
      survivalBotRespawnDelay: {
        label: 'Bot respawn interval (s)',
        hint: 'Between respawns of dead bots',
      },
      survivalBotReposition: {
        label: 'Lost bot move interval (s)',
        hint: 'Between moves of lost bots',
      },
      survivalSpecialWaves: {
        label: 'Special waves',
        hint: 'Waves with special enemies',
      },
      survivalSpecialFrequency: {
        label: 'Special wave every N waves',
        hint: 'How often special waves come',
      },
      survivalWaves: {
        label: 'Starting waves',
        hint: 'Reinforcement waves for each team',
      },
      survivalBonusWaves: {
        label: 'Bonus waves per capture',
        hint: 'While the team cache is intact',
      },
      outpostInitialPrepare: {
        label: 'Preparation at the start (s)',
        hint: 'Before the first wave',
      },
      outpostPrepare: {
        label: 'Preparation between waves (s)',
        hint: 'Time to get ready',
      },
      outpostWaveSupply: {
        label: 'Supply per wave survived',
        hint: 'Given to every player',
      },
      outpostNumWaves: {
        label: 'Waves to survive',
        hint: 'Waves the players must survive',
      },
      outpostDeductWave: {
        label: 'Lose a wave on retreat',
        hint: 'A wave is deducted after falling back',
      },
      outpostResetWaves: {
        label: 'Reset waves on retreat',
        hint: 'The wave count restarts after falling back',
      },
      outpostForceRespawn: {
        label: 'Respawn everyone on retreat',
        hint: 'Including the players still alive',
      },
      outpostRetreatOnElimination: {
        label: 'Retreat when eliminated',
        hint: 'Fall back instead of ending the round',
      },
      outpostEliminationDelay: {
        label: 'Delay after elimination (s)',
        hint: 'Before the team respawns further back',
      },
      outpostRetreatFinal: {
        label: 'Retreat on the final wave',
        hint: 'Fall back instead of losing the game',
      },
      outpostDefendTimer: {
        label: 'Attack wave time (s)',
        hint: 'Length of each attack wave',
      },
      outpostFinalDefendTimer: {
        label: 'Final wave time (s)',
        hint: 'Length of the last wave',
      },
      outpostRetreatTimer: {
        label: 'Time to retreat (s)',
        hint: 'When the bots capture a point',
      },
      outpostBotsMinObjective: {
        label: 'Bots per extra objective, few players',
        hint: 'Per additional active objective',
      },
      outpostBotsMaxObjective: {
        label: 'Bots per extra objective, full server',
        hint: 'Per additional active objective',
      },
      outpostBotsMinWave: {
        label: 'Bots per wave, few players',
        hint: 'Added per completed wave',
      },
      outpostBotsMaxWave: {
        label: 'Bots per wave, full server',
        hint: 'Added per completed wave',
      },
      outpostBotDprFirst: {
        label: 'Bot respawn, first objective',
        hint: 'Share of bots dead before they return',
      },
      outpostBotDprFinal: {
        label: 'Bot respawn, final objective',
        hint: 'Share of bots dead before they return',
      },
      outpostBotDprMinTime: {
        label: 'Bot respawn: minimum time left (s)',
        hint: 'Round time needed to keep respawning',
      },
      outpostSpecialWaves: {
        label: 'Special waves',
        hint: 'Waves with special enemies',
      },
      outpostSpecialFrequency: {
        label: 'Special wave every N waves',
        hint: 'How often special waves come',
      },
      outpostResetLoadout: {
        label: 'Reset loadout on failure',
        hint: 'Loadout and supply reset when the team fails',
      },
      ambushVipRespawn: {
        label: 'VIP respawn window (s)',
        hint: 'If the VIP leaves after the round starts',
      },
      defusalResetTimer: {
        label: 'Reset timer on capture',
        hint: 'When an objective is captured',
      },
      defusalRoundExtension: {
        label: 'Round time extension (s)',
        hint: 'Added to the round timer',
      },
      defusalDetonationTime: {
        label: 'Time to detonation (s)',
        hint: '-1 = game default',
      },
      defusalAttackersRespawn: {
        label: 'Attacker respawn delay (s)',
        hint: 'Before attackers return',
      },
      defusalDefendersRespawn: {
        label: 'Defender respawn delay (s)',
        hint: 'Before defenders return',
      },
      defusalRigging: {
        label: 'Time to rig (s)',
        hint: 'To plant at an objective',
      },
      defusalDefusing: {
        label: 'Time to defuse (s)',
        hint: 'To defuse an objective',
      },
      headshotMelee: {
        label: 'Headshots Only: melee too',
        hint: 'Melee must also hit the head',
      },
      hotPotatoHeadshots: {
        label: 'Hot Potato: not on headshots',
        hint: 'No grenade when killed by a headshot',
      },
      hotPotatoBotsOnly: {
        label: 'Hot Potato: bots only',
        hint: 'Only bots drop grenades',
      },
      vampirismFriendlyFire: {
        label: 'Vampirism: count friendly fire',
        hint: 'Damage to teammates also heals',
      },
      vampirismMaxHealth: {
        label: 'Vampirism: maximum health',
        hint: 'Most health that can be gained',
      },
    },
  },
  servers: {
    label: 'Server',
    all: 'All servers',
    title: 'Servers',
    subtitle:
      'Every server on this PC. They can run at the same time; the one shown is the one the other screens edit.',
    start: 'Start',
    stop: 'Stop',
    show: 'Show',
    shown: 'Shown',
    add: 'New server',
    port: 'Port {port}',
    external: 'started outside the app',
    conflict: 'Port {port} is also used by {server}: they cannot run at the same time.',
    conflictsText:
      'Some ports of this server are already in use: by another server of the app or by another program on this PC. The server cannot run while a port is taken.',
    conflictLine: '{field} {port}: also used by {server}',
    conflictOther: '{field} {port}: used by another program on this PC',
    freePorts: 'Use free ports',
    freePortsHint:
      'Fills in game, query and RCON ports that no other server uses. Save, and give the players the new port.',
    pick: 'Select {name}',
    selectAll: 'Select all',
    pickHint: 'Tick servers to start or stop them together with the main button below.',
  },
  profiles: {
    label: 'Server',
    saveFirst: 'Save or undo the changes before choosing another server.',
    new: 'New server',
    rename: 'Rename',
    switchHint:
      'Each server has its own settings, passwords and ports, and can run at the same time as the others. The mod.io account and the mods are shared.',
    namePlaceholder: 'Example: Coop, Versus',
    copyCurrent: 'Copy the current server',
    newHint:
      'The new server gets free ports and its own files in the server folder. A copy does not take the GSLT and GameStats tokens: each server needs its own.',
    create: 'Create',
    delete: 'Delete server',
    deleteRunning: 'Stop the server before deleting it.',
    deleteYes: 'Delete',
  },
  players: {
    title: 'Players',
    load: 'Show players',
    reload: 'Refresh',
    empty: 'Nobody on the server.',
    name: 'Name',
    score: 'Score',
    actions: 'Actions',
    bot: 'bot',
    showBots: 'Show the {n} bots',
    hideBots: 'Hide the {n} bots',
    noHumans: 'No players, only bots.',
    kick: 'Kick',
    ban: 'Ban',
    confirmKick: 'Kick {name}?',
    confirmBan: 'Ban {name}?',
    duration: 'Duration',
    reason: 'Reason (optional)',
    confirmYes: 'Confirm',
    kicked: '{name} was kicked.',
    banned: '{name} was banned.',
    unbanned: 'Ban removed.',
    bans: 'Banned',
    noBans: 'No bans.',
    unban: 'Remove ban',
    permanent: 'Permanent',
    days: '{n} day(s)',
    minutes: '{n} minutes',
    sayPlaceholder: 'Message to everyone on the server',
    say: 'Send',
    said: 'Message sent.',
  },
  automation: {
    restartTitle: 'Automatic restart',
    daily: 'Restart every day at',
    dailyHint: 'Empty = no daily restart. Computer time.',
    next: 'Next restart: {when}',
    update: 'Update the server with SteamCMD in the daily restart',
    updateHint: 'Updates come out with game patches; the restart takes a few minutes longer.',
    updateNoSteamCmd: 'Set the SteamCMD folder in Installation first.',
    warn: 'Warning in the chat before the restart',
    warnHint: 'Sent 5 and 1 minute before. {minutes} becomes the number.',
    warnExample: 'The server restarts in {minutes} min',
    onCrash: 'Start the server again if it closes by itself',
    onCrashHint: 'Waits 10 seconds. Pauses after 3 times in 30 minutes.',
    appOpen: 'The automation only works with the app open (it can stay minimized).',
    discordTitle: 'Discord notices',
    discordText:
      'The app posts in a Discord channel when the server goes up, stops, closes by itself, or when someone joins or leaves. Empty = that notice is off.',
    webhook: 'Webhook address',
    webhookHint: 'In Discord: channel settings › Integrations › Webhooks › New webhook › Copy URL.',
    discord: {
      ready: 'Server online',
      stopped: 'Server stopped',
      crashed: 'Server closed by itself',
      join: 'Player joined',
      leave: 'Player left',
    },
    discordExample: {
      ready: '🟢 {server} is online on {map}',
      stopped: '⚪ {server} stopped',
      crashed: '🔴 {server} closed by itself',
      join: '➡️ {name} joined {server}',
      leave: '⬅️ {name} left {server}',
    },
    fillExamples: 'Fill with examples',
    test: 'Test',
    testSent: 'Sent. Check the channel.',
    tags: '{server} = server name, {map} = map, {name} = player. The test uses the saved texts.',
  },
  firewall: {
    title: 'Windows Firewall',
    notInstalled: 'Install the server first.',
    ok: 'Rules for the server found in the Windows Firewall.',
    text: 'Without a rule, Windows may block players, mostly on networks marked as "Public" (common with VPN programs).',
    create: 'Create the firewall rule',
    uac: 'Windows asks for administrator confirmation.',
  },
  validation: {
    reportTitle: 'Write a title.',
    markupPlain:
      'The game does not show formatting and would show {tag} as written. Remove the tags.',
    rule: 'The value of {rule} must be between {min} and {max}.',
    ruleBool: 'Choose on or off for {rule}.',
    ruleMinMax: 'The minimum number of enemies cannot be greater than the maximum.',
    lighting: 'Choose day, night or the scenario default.',
    lightingNoMap:
      'This map does not allow choosing day or night from the app. Leave it on the default.',
    bindIp: 'Choose a valid IPv4 address of this computer.',
    modIdsMax: 'Up to {max} mods.',
    modListEmpty: 'Type at least one mod id, or turn off the mod list.',
    webhook:
      'Paste the webhook address copied from Discord (it starts with https://discord.com/api/webhooks/).',
    announcementsMax: 'Up to {max} scheduled messages.',
    announceEvery: 'Choose between {min} and {max} minutes.',
    clock: 'Use the HH:MM format, for example 05:00.',
    discordText: 'Up to {max} characters, on one line.',
    reason: 'The reason can have up to {max} characters, on one line and without quotes.',
    netId: 'This player is not in the list. Refresh the list and try again.',
    banMinutes: 'Choose a duration of up to {max} minutes.',
    profileName: 'Type a name with 1 to 40 characters.',
    profilesMax: 'Up to {max} servers.',
    motd: 'The message of the day has up to {max} characters and no special characters.',
    chatMessage: 'The message has up to {max} characters, in one line.',
    chatNeedsRcon: 'Turn on RCON in Passwords & tokens: the app sends this message through RCON.',
    scenarioUnknown: 'This map is not in the list. Ask the server for the list again.',
    scenarioNotLoaded: 'The mod of this map is not loaded on the server.',
    logKeep: 'Runs to keep must be between {min} and {max}.',
    unknownField: 'Unknown field.',
    password: 'Use 4 to 64 characters: letters, numbers and ! @ # $ % * . _ + - (no spaces).',
    token: 'The token has only letters and numbers (no spaces). Copy it again from the site.',
    apiKey: 'The API key has 32 letters and numbers.',
    email: 'This e-mail does not look valid.',
    emailTypo: 'Did you mean {suggestion}?',
    absolutePath: 'The folder must be a full path.',
    hostnameLength: 'The server name needs 1 to 64 characters.',
    hostnameQuotes: 'The server name cannot contain quotes (").',
    port: 'Ports go from 1024 to 65535.',
    portsDistinct: 'Game, query and RCON ports must be different.',
    maxPlayers: 'Players must be between 1 and 64.',
    map: 'Invalid map name (letters, numbers and _ only).',
    scenario:
      'The scenario starts with Scenario_ (example: Scenario_Farmhouse_Checkpoint_Security).',
    travelNeedsMods: 'The mod map only works with mods turned on.',
    mutator: 'Invalid mutator: {value}.',
    mutatorConflict:
      '{a} and {b} change the same game setting, so one would cancel the other. Keep only one of them.',
    ip: 'Type only the IP, for example 203.0.113.10.',
    steamId: 'Invalid SteamID64: {value}. It has 17 digits and starts with 7656119.',
    steamIdNotFound:
      'No SteamID64 found. Paste the 17-digit number or a steamcommunity.com/profiles/… link.',
    adminName: 'Administrator name: up to 40 characters, one line.',
    mapCycleLine: 'Each map rotation line has up to 200 characters.',
    mapCycleTooLong: 'The map rotation has up to 500 lines.',
    modId: 'Invalid mod ID: {value}.',
    code: 'The code has 5 letters or numbers.',
    backupPassword: 'The backup password needs at least {min} characters.',
  },
  problems: {
    unknown: {
      title: 'Something went wrong',
      what: 'The app hit an error it does not know.',
      cause: 'It may be something new, after a game or Windows update.',
      solution: [
        'Open the logs and look at the last red lines.',
        'Try again. If it repeats, restart the app.',
      ],
    },
    'server-not-installed': {
      title: 'Server not installed',
      what: 'InsurgencyServer.exe was not found in the server folder.',
      cause: 'The installation was not done yet, or the chosen folder is not the server folder.',
      solution: [
        'Open Installation and click Install server.',
        'If the server is installed elsewhere, choose that folder in Installation.',
      ],
    },
    'server-dir-invalid': {
      title: 'Invalid folder',
      what: 'The chosen folder cannot be used.',
      cause: 'It is not a full path, it is a drive root, or it is inside a system folder.',
      solution: [
        'Choose a folder on a drive with space (about 25 GB plus mods), for example D:\\Servers\\Sandstorm.',
        'Avoid C:\\Windows, C:\\Program Files and drive roots like D:\\.',
      ],
    },
    'server-already-running': {
      title: 'The server is already running',
      what: 'An InsurgencyServer.exe from this folder is already open.',
      cause: 'It was started before, by the app or by a .bat file.',
      solution: [
        'Use Stop server and then Start, or Restart.',
        'Do not run two copies: they fight for the same port.',
      ],
    },
    'server-not-running': {
      title: 'The server is not running',
      what: 'This action needs the server running.',
      cause: 'The server is stopped.',
      solution: ['Start the server and try again.'],
    },
    'server-start-failed': {
      title: 'The server did not open',
      what: 'Windows could not start InsurgencyServer.exe.',
      cause: 'The file may be missing, damaged or blocked by the antivirus.',
      solution: [
        'In Installation, click Verify files so SteamCMD repairs the installation.',
        'Check that the antivirus did not quarantine InsurgencyServer.exe.',
      ],
    },
    'server-crashed': {
      title: 'The server closed by itself',
      what: 'The server process ended without the app asking.',
      cause: 'Usually a fatal game error: mods that conflict, a damaged file or not enough memory.',
      solution: [
        'Open the logs and find the latest "Fatal error" line.',
        'If the error names a mod file, two mods may ship the same file (conflict).',
        'In Installation, use Verify files.',
      ],
    },
    'server-stop-failed': {
      title: 'Could not stop the server',
      what: 'Windows refused to end the server process.',
      cause: 'The server may have been started as administrator, or it was already closing.',
      solution: [
        'Wait a few seconds and try again.',
        'If it continues, close InsurgencyServer.exe in Task Manager.',
      ],
    },
    'ports-shared': {
      title: 'Port used by another server',
      what: 'This server\'s {portName} ({port}) is also used by the server "{server}", which is running.',
      cause: 'Two servers on the same PC cannot use the same game, query or RCON port.',
      solution: [
        'Stop "{server}" first.',
        'Or, in Server › General, click "Use free ports", save, and give the players the new port.',
      ],
    },
    'gslt-shared': {
      title: 'GSLT token in use',
      what: 'The server "{server}" is running with the same GSLT token.',
      cause: 'Steam accepts each GSLT token on one server at a time.',
      solution: [
        'Create another token on the Steam page (Server › Passwords & tokens › How to get it?) and save it in this server.',
        'Or stop "{server}" first.',
      ],
    },
    'others-running': {
      title: 'Other servers are running',
      what: 'This needs the other servers stopped: {servers}.',
      cause:
        'The servers share the install folder and the mod.io account and mods. Changing them while another server runs could break it.',
      solution: ['Stop those servers (Dashboard › Servers) and try again.'],
    },
    'port-taken': {
      title: 'Port used by another program',
      what: 'The {portName} ({port}) of this server is already used by another program on this PC.',
      cause: 'Only one program can use a port. A database or another game server may be using it.',
      solution: [
        'In Server, change the {portName} to a port no program uses (Use free ports in Server › General), save and start again.',
        'Or close the other program.',
      ],
    },
    'port-in-use': {
      title: 'Port in use',
      what: 'The server could not open its game or query port.',
      cause: 'Another program, or another copy of the server, is using the port.',
      solution: [
        'Stop the other copy of the server, if there is one.',
        'Or change the port in Server › General (for example 27103) and tell the players.',
      ],
    },
    'mod-conflict': {
      title: 'Mods in conflict',
      what: 'The server closed with "Serial size mismatch" or "Corrupt data found" while loading the map.',
      cause:
        'Two mods ship the same game file in different versions, and one overwrites the other. Seen before: Containment with Old World or Containment Storm.',
      solution: [
        'Look above for the file named in the error and the mod that has it, or use Mods › Mods with problems.',
        'Unsubscribe that mod on mod.io (server account) and start again.',
      ],
    },
    'modio-code-invalid': {
      title: 'Invalid mod.io code',
      what: 'mod.io answered 401 "Invalid security code".',
      cause:
        'The 5-character code works only once, for a short time, and only with the same mod.io API key that requested it. This one was used, expired, or was requested with another key (versions before 0.2.5 used the key typed in Mods).',
      solution: ['In Mods, request a new code by e-mail and authorize right after.'],
    },
    'modio-not-authorized': {
      title: 'Server not authorized on mod.io',
      what: 'The server has no valid mod.io session.',
      cause: 'It was never authorized on this PC, or the authorization expired.',
      solution: [
        'In Mods, type the server account e-mail and send the code.',
        'Type the code you received and click Authorize.',
      ],
    },
    'modio-request-failed': {
      title: 'mod.io did not answer as expected',
      what: 'The request to the mod.io API failed.',
      cause: 'No internet, mod.io is down, or too many requests.',
      solution: [
        'Check the internet and try again in a few minutes.',
        'Check the mod.io status page.',
      ],
    },
    'modio-email-invalid': {
      title: 'Invalid e-mail',
      what: 'The e-mail does not look valid.',
      cause: 'A typo (for example "gamil.com" instead of "gmail.com").',
      solution: ['Check the server mod.io account e-mail and try again.'],
    },
    'modio-no-api-key': {
      title: 'mod.io API key missing',
      what: 'Requesting the code needs a mod.io API key.',
      cause: 'No key in the vault yet.',
      solution: [
        'In Mods, click "Find in server logs".',
        'Or create a key on mod.io (API access) and paste it.',
      ],
    },
    'steamcmd-download': {
      title: 'Could not download SteamCMD',
      what: 'The SteamCMD download did not finish.',
      cause: 'No internet, Valve servers unstable, or the antivirus blocked the file.',
      solution: [
        'Check the internet and try again.',
        'If you already have SteamCMD in another folder, choose it in Installation.',
      ],
    },
    'steamcmd-signature': {
      title: 'SteamCMD signature not valid',
      what: 'steamcmd.exe does not have the expected Valve digital signature, so it was not run.',
      cause: 'The file may have been changed on the way or is damaged.',
      solution: [
        'Click Download SteamCMD to download it again.',
        'If it repeats, scan the PC with the antivirus.',
      ],
    },
    'steamcmd-failed': {
      title: 'SteamCMD could not install',
      what: 'SteamCMD finished with an error.',
      cause:
        'Common: "Missing configuration" (temporary), "Disk write failure" (folder without permission or antivirus), "No subscription" (wrong app).',
      solution: [
        'Try again: "Missing configuration" usually passes the second time.',
        'Check free disk space and that the folder is not protected.',
      ],
    },
    'folders-nested': {
      title: 'SteamCMD folder inside the server folder',
      what: 'SteamCMD does not install the server into a folder that contains SteamCMD itself. It installs it in its own folder (steamapps\\common) instead, so the app does not find the server.',
      cause:
        'The SteamCMD folder is inside the server folder, or the server folder is inside the SteamCMD folder.',
      solution: [
        'Keep the two folders side by side, for example D:\\Servers\\Sandstorm for the server and D:\\Servers\\steamcmd for SteamCMD.',
        'In Installation, choose the folders again and click Install server.',
        'If SteamCMD already downloaded the server into its own folder (steamcmd\\steamapps\\common\\sandstorm_server), you can delete that folder to free about 5 GB.',
      ],
    },
    'disk-full': {
      title: 'Disk full',
      what: 'There is not enough free space on the disk.',
      cause: 'The server needs about 25 GB, and map mods can be more than 5 GB each.',
      solution: ['Free some space or choose a folder on another disk.'],
    },
    'no-internet': {
      title: 'No connection',
      what: 'The app could not reach the internet.',
      cause: 'Network disconnected, firewall blocking the app, or the site is down.',
      solution: ['Check the connection and try again.'],
    },
    'invalid-field': {
      title: 'Invalid information',
      what: 'A field has a value the server does not accept.',
      cause: 'See the message next to the field.',
      solution: ['Fix the field and save again.'],
    },
    'vault-unavailable': {
      title: 'Password vault unavailable',
      what: 'The app could not open the vault where it keeps passwords and tokens.',
      cause:
        'The vault was created by another Windows user or on another PC (Windows encryption only opens for who created it).',
      solution: [
        'On a new PC, use Backup › Restore with the backup file and its password.',
        'Or type the passwords and tokens again in Server › Passwords & tokens.',
      ],
    },
    'backup-password': {
      title: 'Wrong backup password',
      what: 'The backup did not open with this password.',
      cause: 'The password is wrong. Without the right one the backup cannot be opened.',
      solution: ['Check upper and lower case and Caps Lock, then try again.'],
    },
    'backup-corrupt': {
      title: 'Invalid backup file',
      what: 'The file is not a backup from this app, or it is damaged.',
      cause: 'The file was changed, cut while copying, or belongs to another program.',
      solution: ['Copy the file again from the source and try again.'],
    },
    'backup-write': {
      title: 'Could not save the backup',
      what: 'The backup file could not be written.',
      cause: 'Folder without permission, disk full, or the USB drive was removed.',
      solution: ['Choose another folder and try again.'],
    },
    'config-write': {
      title: 'Could not save the configuration',
      what: 'A server configuration file could not be written.',
      cause: 'The server may have the file open, or the folder is protected.',
      solution: ['Stop the server and save again.', 'Check the server folder permissions.'],
    },
    busy: {
      title: 'Wait for the current task',
      what: 'Another task is still running.',
      cause: 'Installation, backup and starting the server cannot run at the same time.',
      solution: ['Wait for it to finish or cancel it.'],
    },
    canceled: {
      title: 'Canceled',
      what: 'The task was canceled.',
      cause: 'You clicked Cancel.',
      solution: ['Start it again when you want.'],
    },
    'update-failed': {
      title: 'Update could not be installed',
      what: 'The new version of the app could not be started.',
      cause:
        'The downloaded installer was removed (for example by the antivirus) or Windows blocked it.',
      solution: [
        'Close and open the app: it downloads the new version again.',
        'Or download the installer from the download page and run it.',
      ],
    },
    'mods-not-mounted': {
      title: 'Some mods were not loaded',
      what: 'The server downloaded new mods and did not load the ones already installed, so the mod map and the mutators may be missing.',
      cause:
        'When there are new subscriptions, the server loads only what it has just downloaded. On the next start it loads everything.',
      solution: ['Click Restart. The app does this by itself when it started the server.'],
    },
    'mod-delete': {
      title: 'Could not delete the mod',
      what: 'The app could not delete the files of the mod.',
      cause:
        'A file of the mod is in use (by the server or another program) or Windows blocked the folder.',
      solution: [
        'Close programs that may be using the mod folder and try again.',
        'If it keeps failing, open Logs to see which file was blocked.',
      ],
    },
    'log-delete': {
      title: 'Some logs could not be deleted',
      what: 'The app deleted what it could, but some old log files stayed.',
      cause:
        'The file is open in another program (for example a text editor) or Windows blocked it.',
      solution: [
        'Close programs that may have the log open and try again.',
        'Or open the log folder and delete it by hand.',
      ],
    },
    'rcon-off': {
      title: 'RCON is off',
      what: 'The app changes the map through RCON, and it is not turned on.',
      cause: 'RCON is off or has no password in the app.',
      solution: [
        'Turn on RCON and set a password in Server › Passwords & tokens.',
        'Restart the server so it opens RCON.',
      ],
    },
    'rcon-failed': {
      title: 'Could not talk to the server',
      what: 'The app could not connect to the server through RCON.',
      cause:
        'The server was started before RCON was turned on, it is still loading, or another program is using the RCON port.',
      solution: [
        'Wait until the server is ready and try again.',
        'If RCON was turned on now, restart the server.',
        'Check the RCON port in Server › Passwords & tokens.',
      ],
    },
    'rcon-auth': {
      title: 'RCON password refused',
      what: 'The server did not accept the RCON password saved in the app.',
      cause:
        'The server is using another password (for example the one in Game.ini, or one changed after it started).',
      solution: [
        'Restart the server from the app so it uses the saved password.',
        'Or set the same password in Server › Passwords & tokens.',
      ],
    },
    'map-change-failed': {
      title: 'The server did not change the map',
      what: 'The server refused the map change.',
      cause:
        'The map is not loaded on the server (for example a mod map whose mod was not loaded).',
      solution: [
        'Ask the server for the list again and choose a map from it.',
        'For a mod map, check on the Mods page that the mod is active.',
      ],
    },
    'discord-failed': {
      title: 'The Discord message was not sent',
      what: 'Discord did not accept the message from the webhook.',
      cause: 'The webhook was deleted, the address is wrong or there is no internet.',
      solution: [
        'In Discord, open the channel settings › Integrations › Webhooks and copy the address again.',
        'Paste it in Server › Automation and click Test.',
      ],
    },
    'firewall-failed': {
      title: 'The firewall rule was not created',
      what: 'Windows did not create the rule for the server.',
      cause:
        'The administrator confirmation failed or another security program blocked the change.',
      solution: [
        'Click the button again and confirm the Windows window.',
        'Or create the rule by hand in Windows Defender Firewall › Advanced settings › Inbound rules.',
      ],
    },
    'autostart-failed': {
      title: 'Could not change the Windows startup',
      what: 'The app could not add or remove itself from the programs that open with Windows.',
      cause: 'A security program or a Windows policy blocked the change.',
      solution: ['Try again.', 'Or use Windows Settings › Apps › Startup.'],
    },
    'server-update-failed': {
      title: 'The server was not updated',
      what: 'The daily restart could not update the server with SteamCMD.',
      cause: 'The SteamCMD folder is not set, another installation was running or SteamCMD failed.',
      solution: [
        'Check Installation: the SteamCMD folder must be set.',
        'Update once by hand in Installation to see the error.',
      ],
    },
    'report-failed': {
      title: 'Could not prepare the report',
      what: 'The app could not save the report file on this PC.',
      cause: 'The disk is full or the app folder cannot be written.',
      solution: ['Free some disk space and try again.'],
    },
    'report-image': {
      title: 'This image cannot be used',
      what: 'The chosen file was not added to the report.',
      cause: 'It is larger than 5 MB, or it is not a PNG, JPG, GIF or WebP image.',
      solution: ['Choose a smaller image, or save the screenshot as PNG or JPG.'],
    },
  },
};

export type Messages = typeof enUS;
