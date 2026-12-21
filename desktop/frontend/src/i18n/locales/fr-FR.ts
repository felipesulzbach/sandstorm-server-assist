import type { Messages } from './en-US';

export const frFR: Messages = {
  app: {
    name: 'Sandstorm Server Assist',
    beta: 'BÊTA',
    version: 'Version {version}',
    loading: 'Chargement…',
  },
  titlebar: {
    version: 'v{version}',
    versionHint: 'Version {version}, publiée le {date}',
    serverUpdate: 'Mise à jour du serveur disponible',
    serverUpdateHint:
      'Une nouvelle version du serveur dédié est sortie (build installé {installed}, nouveau build {latest}). Cliquez pour ouvrir Installation.',
    help: 'Aide',
    minimize: 'Réduire',
    maximize: 'Agrandir',
    restore: 'Restaurer',
    close: 'Fermer',
  },
  nav: {
    label: 'Sections',
    dashboard: 'Tableau de bord',
    install: 'Installation',
    server: 'Serveur',
    mods: 'Mods',
    backup: 'Sauvegarde',
    settings: 'Paramètres',
    feedback: 'Retours',
    about: 'À propos',
  },
  common: {
    clearSearch: 'Effacer la recherche',
    noResults: 'Aucun résultat pour « {query} ».',
    save: 'Enregistrer',
    saved: 'Enregistré',
    cancel: 'Annuler',
    close: 'Fermer',
    choose: 'Choisir…',
    notChosen: 'Non choisi',
    copy: 'Copier',
    copied: 'Copié !',
    show: 'Afficher',
    hide: 'Masquer',
    change: 'Modifier',
    set: 'Définir',
    remove: 'Retirer',
    add: 'Ajouter',
    open: 'Ouvrir',
    refresh: 'Actualiser',
    optional: 'facultatif',
    yes: 'Oui',
    no: 'Non',
    go: 'Aller',
    howTo: 'Comment l’obtenir ?',
    unsaved: 'Modifications non enregistrées',
    appliesNextStart: 'Les modifications s’appliquent au prochain démarrage du serveur.',
  },
  unsaved: {
    title: 'Modifications non enregistrées',
    text: 'Vous avez modifié des réglages dans la page Serveur sans les enregistrer. Si vous partez maintenant, les modifications sont perdues.',
    stay: 'Continuer à modifier',
    discard: 'Partir sans enregistrer',
    save: 'Enregistrer et partir',
    undo: 'Annuler les modifications',
    barHint: 'Enregistrez avant de quitter cette page. Changer d’onglet garde les modifications.',
  },
  units: {
    b: 'o',
    kb: 'Ko',
    mb: 'Mo',
    gb: 'Go',
    perSecond: '{value}/s',
    seconds: '{n} s',
    minutes: '{n} min',
    hours: '{h} h {m} min',
    left: '{time} restant',
  },
  phase: {
    'not-installed': 'Non installé',
    stopped: 'Arrêté',
    starting: 'Démarrage',
    modio: 'Connexion à mod.io',
    mods: 'Chargement des mods',
    traveling: 'Chargement de la carte',
    ready: 'Prêt à jouer',
    stopping: 'Arrêt en cours',
    waiting: 'En attente de l’autre serveur',
    crashed: 'Arrêté de façon inattendue',
  },
  phaseHint: {
    'not-installed': 'Installez d’abord le serveur dans Installation.',
    stopped: 'Le serveur n’est pas en marche.',
    starting: 'Le serveur s’ouvre. Cela prend quelques secondes.',
    modio: 'Connexion à mod.io avec le compte du serveur.',
    mods: 'Synchronisation des abonnements et montage des mods. Les nouveaux mods sont téléchargés maintenant.',
    traveling: 'Passage à la carte du mod. Les grandes cartes prennent jusqu’à une minute.',
    ready: 'Les joueurs peuvent rejoindre maintenant.',
    stopping: 'Fermeture du serveur.',
    waiting: 'Un autre serveur démarre ou charge des mods. Celui-ci démarre dès qu’il a terminé.',
    crashed: 'Le serveur s’est fermé tout seul. Voir l’erreur ci-dessous et les journaux.',
  },
  dashboard: {
    title: 'Tableau de bord',
    subtitle: 'Démarrez votre serveur et suivez ce qu’il fait.',
    start: 'Démarrer le serveur',
    startMany: 'Démarrer les serveurs ({n})',
    startOne: 'Démarrer {name}',
    stopMany: 'Arrêter les serveurs ({n})',
    stopOne: 'Arrêter {name}',
    restartMany: 'Redémarrer les serveurs ({n})',
    restartOne: 'Redémarrer {name}',
    statusOf: 'Serveur : {name}',
    stop: 'Arrêter le serveur',
    restart: 'Redémarrer',
    timeline: 'Démarrage',
    step: {
      start: 'Processus lancé',
      modio: 'mod.io connecté',
      mods: 'Mods montés',
      map: 'Carte chargée',
      ready: 'Prêt',
    },
    map: 'Carte',
    scenario: 'Scénario',
    port: 'Port',
    since: 'En marche depuis',
    modsActive: '{n} mods actifs',
    external:
      'Ce serveur était déjà en marche quand l’app s’est ouverte, et ce n’est pas l’app qui l’a lancé. L’app le suit et le contrôle comme d’habitude ; elle ne le redémarre simplement pas d’elle-même pour charger de nouveaux mods.',
    mutatorsRefused:
      'Le serveur a refusé ces mutators sur cette carte : {names}. Le jeu ne dit pas pourquoi : un mutator peut ne pas fonctionner dans ce mode de jeu ou avec un autre que vous avez choisi (vu avec Ultralethal en Checkpoint, avec ou sans Bullet Sponge). Retirez-le dans Serveur › Cartes.',
    authorizing:
      'Autorisation sur mod.io avec le code. Le serveur redémarrera tout seul en mode normal.',
    remount:
      'De nouveaux mods ont été téléchargés et le serveur n’a pas chargé ceux déjà installés (mod de carte et mutators). Redémarrage une fois pour tous les charger.',
    gameStatsMissing:
      'Pas de jeton GameStats : le serveur fonctionne normalement, mais les joueurs ne gagnent pas de stats/XP. Vous pouvez en ajouter un dans Serveur › Mots de passe et jetons.',
    cmdLine: 'Ligne de commande (secrets masqués)',
    mapChange: {
      title: 'Changer de carte',
      mapLabel: 'Carte',
      modeLabel: 'Mode',
      text: 'Changez de carte pendant que le serveur tourne. Les joueurs restent connectés et passent sur la nouvelle carte. Les cartes de mods viennent des mods chargés sur le serveur.',
      needsRcon:
        'Pour changer de carte avec le serveur en marche, activez RCON (avec un mot de passe) dans Serveur › Mots de passe et jetons, puis redémarrez le serveur.',
      openServer: 'Ouvrir les réglages du serveur',
      load: 'Afficher les cartes disponibles',
      reload: 'Redemander la liste au serveur',
      empty: 'Le serveur n’a listé aucune carte. Réessayez dans quelques secondes.',
      fromConfig: 'carte de mod',
      fromConfigHint:
        'Les cartes de mods viennent des mods chargés dans cette partie. Un mod auquel vous venez de vous abonner apparaît après le redémarrage du serveur.',
      notLoaded: 'mod non chargé',
      notLoadedHint:
        'Les cartes marquées « mod non chargé » sont dans votre rotation, mais leur mod n’est pas chargé. Retirez-les de la rotation dans Serveur › Cartes, ou redémarrez le serveur si vous venez de vous abonner au mod.',
      current: 'actuelle',
      change: 'Changer de carte',
      confirm:
        'Passer à {map} ? La partie en cours se termine et tout le monde passe sur la nouvelle carte.',
      confirmYes: 'Changer maintenant',
      sent: 'Passage à {map}… L’état ci-dessus indique quand c’est prêt.',
      waitReady: 'Disponible quand le serveur est prêt.',
      restartNote: 'Au redémarrage, le serveur revient à la carte définie dans Serveur › Cartes.',
    },
    connect: {
      title: 'Comment les joueurs rejoignent',
      text: 'Les joueurs rejoignent par internet (avec les ports du routeur ouverts) ou par un programme VPN que vous partagez avec eux.',
      console: 'Dans le jeu, ouvrez la console (touche ~) et tapez :',
      noIp: 'Définissez l’IP utilisée par les joueurs dans Serveur › Réseau.',
    },
    checklist: {
      title: 'Premiers pas',
      allDone: 'Tout est prêt ! Vous pouvez démarrer le serveur.',
      serverDir: 'Choisir le dossier du serveur',
      steamcmd: 'Obtenir SteamCMD',
      serverInstalled: 'Installer le serveur dédié',
      hostname: 'Nommer votre serveur',
      modioAuth: 'Autoriser le serveur sur mod.io',
      admins: 'Ajouter des administrateurs',
      connectIp: 'Définir l’IP utilisée par les joueurs',
      secretsSafe: 'Garder les mots de passe hors des fichiers de configuration',
      gslt: 'Ajouter un jeton de serveur Steam (GSLT)',
    },
  },
  fresh: {
    missing: 'Le dossier du serveur n’existe plus.',
    notInstalled: 'Aucun serveur n’est installé dans ce dossier.',
    text: 'L’app garde encore les réglages du serveur précédent (nom, admins, cartes, règles, messages et, le cas échéant, mots de passe et jetons). Si vous repartez de zéro, vous pouvez les effacer.',
    start: 'Repartir de zéro',
    keep: 'Garder les réglages',
    confirm:
      'Les réglages reviennent aux valeurs par défaut ; les dossiers choisis restent. Impossible d’annuler.',
    clearSecrets: 'Supprimer aussi les mots de passe, jetons et clés enregistrés',
    sharedSecrets:
      'L’e-mail et la clé d’API mod.io servent aussi à vos {n} autre(s) serveur(s) ; ils les perdent aussi. Leurs propres mots de passe restent.',
    clearMods: 'Supprimer aussi les {n} mods téléchargés',
    clearModsHint:
      'Ils sont dans le dossier mod.io de Windows, pas dans le dossier du serveur. Si le jeu est installé sur ce PC, il peut utiliser le même dossier et perdre aussi ses mods. Le serveur retélécharge ses mods abonnés au démarrage.',
    logout: 'Retirer aussi l’autorisation mod.io du serveur',
    logoutHint:
      'Le serveur aura besoin d’un nouveau code mod.io (Mods › Autoriser) avant de pouvoir télécharger des mods.',
    confirmYes: 'Effacer et repartir de zéro',
    done: 'Terminé : les réglages sont revenus aux valeurs par défaut. Installez le serveur et configurez-le à nouveau.',
  },
  install: {
    title: 'Installation',
    subtitle: 'Téléchargez SteamCMD et installez ou mettez à jour le serveur dédié.',
    folders: 'Dossiers',
    serverDir: 'Dossier du serveur',
    serverDirHint:
      'Il faut environ 25 Go libres, plus les mods (les mods de cartes peuvent faire 5 Go chacun). Évitez les dossiers système.',
    steamcmdDir: 'Dossier de SteamCMD',
    steamcmdDirHint: 'Si vide, l’app utilise un dossier « steamcmd » à côté du dossier du serveur.',
    foldersNested:
      'Le dossier de SteamCMD est dans le dossier du serveur (ou l’inverse). SteamCMD ne s’y installe pas : il mettrait le serveur dans son propre dossier. Choisissez un dossier SteamCMD à côté du dossier du serveur, pas dedans.',
    steamcmd: {
      title: 'SteamCMD',
      text: 'L’outil en ligne de commande de Valve qui télécharge le serveur. L’app vérifie la signature numérique de Valve avant de le lancer.',
      fetch: 'Télécharger SteamCMD',
      check: 'Vérifier SteamCMD',
      selfUpdates:
        'SteamCMD se met à jour tout seul chaque fois que l’app l’utilise. Ce bouton vérifie seulement le fichier et le retélécharge s’il est endommagé.',
      ready: 'SteamCMD prêt',
      missing: 'SteamCMD introuvable',
    },
    server: {
      newBuild:
        'Une nouvelle version du serveur dédié est disponible (build installé {installed}, nouveau build {latest}). Arrêtez les serveurs et cliquez sur « Rechercher des mises à jour ».',
      title: 'Serveur dédié',
      installed: 'Installé',
      notInstalled: 'Non installé',
      build: 'Build {id}',
      size: '{size} sur le disque',
      updated: 'Mis à jour le {date}',
      install: 'Installer le serveur',
      update: 'Rechercher des mises à jour',
      validate: 'Vérifier les fichiers',
      validateHint:
        'Vérifie chaque fichier et répare ce qui est cassé. Plus lent ; utilisez-le si le serveur ne s’ouvre plus.',
      runningWarn: 'Arrêtez le serveur avant d’installer ou de mettre à jour.',
    },
    progress: {
      title: 'Progression',
      'self-update': 'Mise à jour de SteamCMD',
      login: 'Connexion à Steam',
      preallocating: 'Réservation de l’espace disque',
      downloading: 'Téléchargement',
      verifying: 'Vérification des fichiers',
      committing: 'Écriture des fichiers',
      reconfiguring: 'Configuration',
      done: 'Terminé',
      failed: 'Échec',
      waiting: 'Démarrage…',
      cancel: 'Annuler',
      finished: {
        steamcmd: 'SteamCMD téléchargé et vérifié.',
        steamcmdPresent:
          'SteamCMD est déjà là et la signature de Valve est valide. Rien à télécharger.',
        server: 'Le serveur est installé et à jour.',
        upToDate: 'Le serveur a déjà la dernière version. Rien à télécharger.',
        validated:
          'Tous les fichiers du serveur ont été vérifiés ; tout ce qui était endommagé a été réparé.',
      },
    },
    import: {
      title: 'Vous avez déjà un serveur dans ce dossier ?',
      text: 'Récupérez les données du serveur déjà configuré ici, en marche ou arrêté : nom, ports, cartes, mods, administrateurs, rotation des cartes et mots de passe. L’app lit le dernier journal du serveur et les fichiers de configuration.',
      button: 'Récupérer les données du serveur',
    },
  },
  server: {
    mutatorsSearch: 'Rechercher dans les mutators',
    mutatorsSearchPlaceholder: 'Rechercher par nom ou description',
    travelNoMods:
      'Aucune carte trouvée dans les mods installés. Abonnez-vous à un mod de carte et démarrez le serveur une fois.',
    travelNotInstalled: '{name} (absent des mods installés)',
    mutatorsHint: 'Les mutators de vos mods installés sont trouvés par l’app et marqués MOD.',
    mutatorsMods: 'De vos mods',
    mutatorsGame: 'Du jeu',
    mutatorsBadge: 'MOD',
    mutatorsRefused:
      'Sur la carte actuelle, le serveur a refusé : {names}. Le jeu ne dit pas pourquoi : il peut ne pas fonctionner dans ce mode de jeu ou avec un autre mutator que vous avez choisi (vu avec Ultralethal en Checkpoint, avec ou sans Bullet Sponge).',
    mutatorsRefusedBadge: 'refusé par le serveur',
    mutatorsConflictHint:
      'Certains mutators du jeu changent le même réglage (points de ravitaillement de départ, classes et armes, vitesse de déplacement, temps de capture). Un seul fonctionne à la fois, donc les autres sont désactivés tant qu’un est coché.',
    mutatorsConflict: 'Change le même réglage que {names}. Décochez-le pour utiliser celui-ci.',
    mutatorsConflictBoth:
      'Change le même réglage que {names} : un seul fonctionne. N’en gardez qu’un.',
    mutatorsConflictBadge: 'conflit',
    mutatorsFromMod: 'Mod : {name}',
    mutatorsMissing: 'Aucun mod installé n’a ce mutator : le serveur ne le chargera pas.',
    mutatorsNoMods:
      'Aucun mutator dans les mods installés. Abonnez-vous à un mod de mutator sur mod.io et démarrez le serveur une fois pour le télécharger.',
    mutatorsPendingTitle: 'Mods de mutators que le serveur ne peut pas encore utiliser :',
    mutatorsPending: {
      otherAccount:
        'Abonné avec un autre compte mod.io (sans doute votre compte de joueur, dans le jeu), pas celui du serveur. Le serveur ne charge que les mods de son propre compte : connectez-vous sur mod.io avec l’e-mail autorisé dans la page Mods et abonnez-vous là.',
      notDownloaded:
        'Abonné par le serveur, mais pas encore téléchargé. Téléchargez-le dans la page Mods (« Télécharger maintenant ») ou démarrez le serveur une fois ; il apparaîtra ensuite ici.',
      noServerAccount:
        'Le serveur n’a pas encore de compte mod.io. Autorisez-le dans la page Mods, puis abonnez-vous à ce mod avec ce compte.',
    },
    mutatorsUndocumented: 'Du jeu, non documentés',
    mutatorsUndocumentedHint:
      'Il est dans les fichiers du jeu mais pas dans le guide officiel, donc l’app ne sait pas ce qu’il fait. Testez-le d’abord.',
    modList: 'Envoyer ma liste de mods au serveur (-CmdModList)',
    modListHint:
      'Avancé. Normalement, le serveur charge les mods auxquels son compte mod.io est abonné. N’activez que si vous voulez définir la liste ici ; les versions récentes du jeu peuvent l’ignorer.',
    modIds: 'Ids des mods',
    modIdsHint: 'Les numéros des mods sur mod.io, séparés par des virgules.',
    title: 'Serveur',
    subtitle:
      'Nom, cartes, administrateurs et mots de passe. Utilisés au prochain démarrage du serveur.',
    tabs: {
      rules: 'Règles du jeu',
      automation: 'Automatisation',
      general: 'Général',
      maps: 'Cartes',
      admins: 'Administrateurs',
      secrets: 'Mots de passe et jetons',
      network: 'Réseau',
      messages: 'Messages',
    },
    reset: 'Rétablir les valeurs par défaut',
    hostname: 'Nom du serveur',
    hostnameHint: 'Affiché dans la liste des serveurs. Jusqu’à 64 caractères, sans guillemets.',
    maxPlayers: 'Joueurs max.',
    port: 'Port du jeu',
    queryPort: 'Port de requête',
    portsHint:
      'Les joueurs se connectent au port du jeu. Le port de requête répond à la liste des serveurs.',
    useMods: 'Utiliser les mods de mod.io',
    useModsHint: 'Le serveur télécharge les mods auxquels son compte mod.io est abonné.',
    startMap: 'Carte de départ',
    startMapHint:
      'Doit être une carte du jeu de base. Les cartes de mods vont dans « Carte du mod » ci-dessous.',
    mode: 'Scénario',
    customScenario: 'Nom du scénario',
    travel: 'Passer à une carte de mod après le chargement des mods',
    travelHint:
      'Utilise -ModDownloadTravelTo. Exemple : carte Containment, scénario Scenario_Containment_Checkpoint_Security.',
    travelMap: 'Nom de la carte du mod',
    travelScenario: 'Scénario de la carte du mod',
    mutators: 'Mutators',
    mapCycle: 'Rotation des cartes (MapCycle.txt)',
    mapCycleHint:
      'Une entrée par ligne. Laissez vide pour garder le fichier que le serveur a déjà.',
    cycleDefault: {
      button: 'Utiliser la rotation par défaut ({n} cartes du jeu)',
      filled:
        'Remplie avec la rotation par défaut : {n} cartes du jeu dans le mode de la carte de départ, chacune de jour et de nuit. Cliquez sur Enregistrer pour l’utiliser, ou modifiez la liste.',
      replace: 'Remplacer la rotation actuelle par celle par défaut ?',
    },
    admins: {
      title: 'Administrateurs',
      text: 'Les administrateurs peuvent expulser, bannir et changer de carte en jeu. Ils sont identifiés par leur SteamID64.',
      steamId: 'SteamID64 ou lien du profil Steam',
      name: 'Nom (facultatif)',
      empty: 'Aucun administrateur pour l’instant.',
      found: 'SteamID64 trouvé : {id}',
    },
    secrets: {
      vaultNote:
        'Stocké chiffré par Windows (DPAPI). Seul votre utilisateur Windows sur ce PC peut l’ouvrir. Les valeurs ne vont jamais dans les fichiers de configuration.',
      set: 'Enregistré dans le coffre',
      notSet: 'Non défini',
      serverPassword: 'Mot de passe pour rejoindre',
      serverPasswordHint:
        'Laissez vide pour un serveur que tout le monde sur le réseau peut rejoindre.',
      rcon: 'Activer RCON (administration à distance)',
      rconPassword: 'Mot de passe RCON',
      rconPort: 'Port RCON',
      gsltToken: 'Jeton de serveur de jeu Steam (GSLT)',
      gsltTokenHint:
        'Facultatif sur un réseau privé (VPN). Nécessaire pour apparaître dans la liste publique des serveurs.',
      gameStatsToken: 'Jeton GameStats',
      gameStatsTokenHint:
        'Facultatif. Permet aux joueurs de gagner des stats et de l’XP sur votre serveur.',
      rconInIni: 'Le mot de passe RCON est enregistré en clair dans Game.ini.',
      moveToVault: 'Déplacer vers le coffre',
      moved: 'Terminé : le mot de passe n’est plus que dans le coffre.',
    },
    network: {
      bindIp: 'Carte réseau du serveur',
      bindIpHint:
        'Laissez sur « Toutes » dans la plupart des cas. Choisissez une seule carte uniquement si le serveur doit répondre sur un seul réseau, comme celui d’un programme VPN (-MultiHome).',
      bindIpMissing:
        'Cette adresse n’est pas sur cet ordinateur pour le moment. Si elle appartient à un programme VPN, connectez le VPN avant de démarrer le serveur.',
      bindIpAll: 'Toutes les cartes réseau',
      connectIp: 'IP utilisée par les joueurs',
      connectIpHint:
        'Par internet, c’est votre IP publique. Par un programme VPN, c’est l’IP que le programme affiche pour ce PC.',
      firewall:
        'Si vos amis ne peuvent pas rejoindre, autorisez InsurgencyServer.exe dans le Pare-feu Windows, sur le type de réseau que vous utilisez (Privé ou Public).',
      ports:
        'Ports à ouvrir sur le routeur (UDP) : {port} (jeu) et {queryPort} (requête). N’ouvrez pas le port RCON ({rconPort}).',
    },
    messages: {
      announcements: 'Messages programmés dans le chat',
      announcementsHint:
        'Un message par ligne, jusqu’à 10. L’app en envoie un à la fois, dans l’ordre, tant que le serveur est prêt.',
      announcementsExample: 'Rejoignez notre Discord : discord.gg/exemple',
      every: 'Toutes les (minutes)',
      motd: 'Message du jour',
      motdHint:
        'Affiché aux joueurs sur l’écran de chargement quand ils rejoignent. Jusqu’à 1000 caractères ; il peut avoir plusieurs lignes. S’applique au prochain démarrage.',
      join: 'Message quand un joueur arrive',
      leave: 'Message quand un joueur part',
      chatHint:
        'Envoyé dans le chat du jeu. {name} devient le nom du joueur. Jusqu’à 150 caractères. Vide = désactivé.',
      joinExample: 'Bienvenue, {name} ! Bon jeu.',
      leaveExample: '{name} a quitté le serveur.',
      howChat:
        'Le jeu n’a pas de réglage pour ces messages : l’app lit dans le journal du serveur qui arrive ou part et envoie le message par RCON, tant que l’app est ouverte.',
      needsRcon:
        'Les messages d’arrivée et de départ sont envoyés par RCON. Activez RCON (avec un mot de passe) dans Mots de passe et jetons pour les utiliser.',
    },
    portCheck: {
      button: 'Diagnostiquer les ports',
      running: 'Vérification… (jusqu’à 15 s)',
      hint: 'Vérifie depuis ce PC : le serveur, le Pare-feu Windows, le routeur (UPnP), votre IP publique et Steam. Seul un test depuis l’extérieur de votre réseau prouve que les ports sont ouverts : voir les étapes ci-dessous.',
      gamePort: 'Port du jeu UDP {port} : redirigez-le dans le routeur avec le port de requête.',
      publicIp: 'Votre IP publique : {ip}',
      useIp: 'Utiliser comme « IP utilisée par les joueurs »',
      verdict: {
        open: 'Les ports semblent ouverts : le serveur a répondu via votre IP publique.',
        likely:
          'Tout ce que ce PC peut vérifier semble correct. Confirmez avec un test depuis l’extérieur de votre réseau.',
        problem:
          'Un problème a été trouvé. Corrigez les éléments en rouge ci-dessous et relancez la vérification.',
        unsure:
          'Impossible de confirmer depuis ce PC. Faites le test depuis l’extérieur de votre réseau (ci-dessous).',
      },
      items: {
        serverOff:
          'Le serveur n’est pas en marche. Démarrez-le pour vérifier le port de requête, la route par l’IP publique et Steam.',
        localOk: 'Le serveur répond sur le port de requête UDP {port} sur ce PC.',
        localNo:
          'Le serveur ne répond pas sur le port de requête UDP {port}, même sur ce PC. Attendez la fin du chargement, ou vérifiez le port de requête.',
        firewallOk: 'Le Pare-feu Windows a les règles du serveur.',
        firewallMissing:
          'Les règles du Pare-feu Windows de l’app sont introuvables. Créez-les dans Serveur › Réseau (ignorez ceci si vous avez créé votre propre règle).',
        routerUnknown:
          'Le routeur n’a pas répondu en UPnP, donc l’app ne peut pas lire ses redirections de ports. Vérifiez-les dans la page du routeur.',
        routerMapped: 'Routeur : le port UDP {port} est redirigé vers ce PC.',
        routerNoMap:
          'Routeur : aucune redirection UPnP pour le port UDP {port}. Les redirections faites à la main dans la page du routeur n’apparaissent souvent pas ici ; vérifiez qu’elles existent.',
        routerOtherPc:
          'Routeur : le port UDP {port} est redirigé vers un autre appareil ({client}), pas vers ce PC.',
        routerWrongPort:
          'Routeur : le port UDP {port} est redirigé vers le port interne {internal}. Les deux numéros doivent être identiques.',
        routerDisabled: 'Routeur : la redirection du port UDP {port} existe mais est désactivée.',
        rconForwarded:
          'Routeur : le port RCON TCP {port} est redirigé vers internet. N’importe qui peut essayer votre mot de passe RCON. Supprimez cette redirection.',
        cgnat:
          'L’adresse internet de votre routeur ({ip}) n’est pas une IP publique : votre fournisseur utilise le CGNAT. La redirection de ports ne fonctionnera pas ; demandez une IP publique à votre fournisseur.',
        ipMismatch:
          'Le routeur dit que son IP internet est {router}, mais internet voit {public}. Votre fournisseur utilise peut-être le CGNAT, ou un programme VPN est actif.',
        publicOk: 'Le routeur a votre IP publique ({ip}), donc pas de CGNAT.',
        publicIp: 'IP publique vue par internet : {ip}.',
        publicUnknown: 'Impossible de trouver votre IP publique (pas d’internet, ou STUN bloqué).',
        loopbackOk:
          'Le serveur a répondu via votre IP publique {ip}:{port} : le routeur redirige le port de requête.',
        loopbackNo:
          'Pas de réponse via votre IP publique depuis ce PC. Beaucoup de routeurs ne le permettent pas, donc cela ne veut pas dire que le port est fermé.',
        steamListed: 'Steam liste votre serveur à votre IP publique.',
        steamNotListed:
          'Steam ne liste pas encore votre serveur à votre IP publique. Juste après le démarrage, cela peut prendre quelques minutes ; si cela reste ainsi, vérifiez le jeton Steam (GSLT).',
      },
      manual: {
        title: 'Test depuis l’extérieur de votre réseau (le seul test sûr)',
        intro:
          'Un PC ne peut pas tester ses propres ports depuis internet. Demandez à un ami sur un autre réseau de faire ceci pendant que votre serveur tourne :',
        yourIp: 'votre IP publique',
        steps: [
          'Ouvrez Steam et allez dans Affichage › Serveurs de jeu.',
          'Ouvrez l’onglet Favoris et cliquez sur « Ajouter un serveur » (le bouton +).',
          'Tapez {ip}:{port} et cliquez sur « Rechercher des parties à cette adresse ».',
          'Si votre serveur apparaît avec son nom et sa carte, les ports sont ouverts. Votre ami peut alors le rejoindre depuis la liste.',
        ],
        tipsTitle: 'Conseils :',
        tips: [
          'Ne testez pas depuis un PC de votre propre réseau : la plupart des routeurs bloquent le retour vers leur propre IP publique.',
          'Les données mobiles (un téléphone en point d’accès) comptent comme un autre réseau.',
          'Les sites qui « vérifient les ports » testent en général seulement le TCP. Le jeu utilise l’UDP, donc ils peuvent dire « fermé » même quand c’est ouvert.',
          'Les joueurs ont besoin du port du jeu et du port de requête redirigés (tous deux en UDP). Ne redirigez jamais le port RCON.',
        ],
      },
    },
  },
  sync: {
    button: 'Récupérer du serveur',
    buttonHint:
      'Remplir les champs avec les données du serveur déjà configuré dans le dossier choisi',
    needDir: 'Choisissez d’abord le dossier du serveur dans Installation',
    title: 'Données du serveur existant',
    source: 'Lu depuis {file}',
    sourceFiles: 'Lu depuis les fichiers de configuration',
    running: 'serveur en marche',
    stopped: 'serveur arrêté',
    conflictsTitle: 'Vous avez modifié {n} champ(s) et le serveur a une autre valeur',
    conflictsText:
      'Choisissez quelle valeur reste : ce que vous avez saisi dans l’app ou ce que le serveur utilise.',
    keepAllMine: 'Tout garder (les miennes)',
    useAllServer: 'Tout prendre du serveur',
    mine: 'Les miennes (app)',
    server: 'Serveur',
    fillTitle: '{n} champ(s) seront remplis avec les données du serveur',
    fillText: 'Ces champs étaient vides ou avaient encore la valeur par défaut dans l’app.',
    sameCount: '{n} champ(s) sont déjà identiques dans l’app et sur le serveur.',
    chooseEach: 'Choisissez une valeur pour chaque champ ci-dessus.',
    apply: 'Appliquer',
    secretMine: 'Enregistré dans l’app',
    secretServer: 'Différent sur le serveur',
    secretFound: 'Trouvé sur le serveur (va dans le coffre)',
    empty: 'vide',
    items: '{n} éléments',
    upToDate: 'L’app a déjà les mêmes données que le serveur. Rien à changer.',
    notFound:
      'Aucune donnée d’un serveur configuré n’a été trouvée dans ce dossier. Le serveur a-t-il été démarré au moins une fois ?',
    done: 'Terminé : {applied} champ(s) mis à jour avec les données du serveur et {kept} gardé(s) comme vous les avez saisis.',
    skipped: 'Non utilisé car la valeur sur le serveur n’est pas valide ici : {fields}.',
    rconInIni:
      'Le mot de passe RCON est encore écrit dans Game.ini. Allez dans Serveur › Mots de passe et jetons et utilisez « Déplacer vers le coffre ».',
    fields: {
      startLighting: 'Éclairage de la carte de départ',
      bindIp: 'Carte réseau du serveur',
      modIds: 'Liste des mods',
      rules: 'Règles du jeu',
      motd: 'Message du jour',
      hostname: 'Nom du serveur',
      port: 'Port du jeu',
      queryPort: 'Port de requête',
      maxPlayers: 'Joueurs max.',
      startMap: 'Carte de départ',
      travelMap: 'Carte du mod après le chargement des mods',
      useMods: 'Utiliser les mods',
      mutators: 'Mutators',
      rcon: 'RCON',
      rconPort: 'Port RCON',
      admins: 'Administrateurs',
      mapCycle: 'Rotation des cartes',
      serverPassword: 'Mot de passe du serveur',
      rconPassword: 'Mot de passe RCON',
      gsltToken: 'Jeton GSLT',
      gameStatsToken: 'Jeton GameStats',
      modioApiKey: 'Clé d’API mod.io',
    },
  },
  maps: {
    mode: {
      Checkpoint_Security: 'Checkpoint (Sécurité)',
      Checkpoint_Insurgents: 'Checkpoint (Insurgés)',
      custom: 'Autre (tapez le nom)',
    },
  },
  mods: {
    check: {
      button: 'Chercher de nouveaux mods',
      wait: 'Chercher à nouveau dans {s} s',
      hint: 'Lit les abonnements du compte du serveur sur mod.io et télécharge les nouveaux mods : le serveur démarre pour les télécharger (ou redémarre, après confirmation).',
      none: 'Pas de nouveaux mods : tous les mods abonnés sont déjà téléchargés.',
    },
    title: 'Mods (mod.io)',
    subtitle: 'Le serveur télécharge les mods auxquels son compte mod.io est abonné.',
    session: {
      title: 'Autorisation du serveur',
      valid: 'Autorisé en tant que {user} jusqu’au {date}.',
      expired: 'L’autorisation a expiré le {date}. Autorisez à nouveau.',
      none: 'Ce PC n’est pas encore autorisé sur mod.io.',
    },
    auth: {
      title: 'Autoriser le serveur',
      text: 'Utilisez un compte mod.io réservé au serveur (pas votre compte personnel). À faire une fois ; cela dure environ un an.',
      email: 'E-mail du compte du serveur',
      apiKey: 'Clé d’API mod.io',
      gameKey:
        'L’app utilise la clé mod.io du jeu lui-même, lue dans les fichiers du serveur. Vous n’avez pas besoin de votre propre clé.',
      detect: 'Chercher dans les journaux du serveur',
      detected: 'Clé trouvée dans les journaux du serveur et enregistrée dans le coffre.',
      notFound:
        'Pas encore de clé dans les journaux. Collez-en une créée sur mod.io (lien dans le guide).',
      requestCode: 'Envoyer le code par e-mail',
      codeSent: 'Code envoyé. Vérifiez la boîte de réception et les spams.',
      code: 'Code à 5 caractères',
      authorize: 'Autoriser',
      authorizeHint:
        'Le serveur démarre une fois avec le code puis redémarre tout seul en mode normal (SecurityCode=none).',
    },
    health: {
      title: 'Mods à problèmes',
      text: 'L’app compare les fichiers de vos mods installés. Deux mods qui contiennent le même fichier du jeu dans des versions différentes peuvent faire planter le jeu ou le serveur avec « Serial size mismatch » au chargement d’une carte.',
      recheck: 'Vérifier à nouveau',
      none: 'Aucun conflit trouvé entre vos {n} mods installés.',
      found:
        '{n} paire(s) de mods contiennent les mêmes fichiers du jeu dans des versions différentes :',
      and: 'et',
      pair: '{n} fichier(s) dans des versions différentes',
      example: 'ex. {file}',
      advice:
        'Si le jeu ou le serveur plante au chargement d’une carte, gardez un seul mod de la paire : désabonnez-vous de l’autre sur mod.io (compte du serveur). Les copies identiques d’un fichier ne sont pas listées : elles ne posent pas de problème.',
      unreadable:
        'Impossible de lire les fichiers de : {names}. Les conflits avec ces mods peuvent ne pas apparaître ici.',
    },
    crash: {
      title: 'Le jeu d’un joueur (ou le serveur) a planté ? Trouvez le mod',
      text: 'Collez le message de plantage (par exemple celui avec « Serial size mismatch »). L’app trouve quel mod installé contient le fichier qui y est nommé. Le texte n’est ni enregistré ni envoyé.',
      placeholder: 'StaticMesh /Game/…: Serial size mismatch: Got …, Expected …',
      find: 'Trouver le mod',
      noObject:
        'Aucun fichier du jeu trouvé dans ce message. Collez la ligne qui nomme le fichier (elle commence par /Game/ ou par le nom du mod).',
      inMods: 'contenu dans {names}',
      inNoMod: 'aucun mod installé n’a ce fichier',
      adviceMismatch:
        '« Serial size mismatch » signifie que ce mod a une copie du fichier faite pour une autre version du jeu. Désabonnez-vous du mod sur mod.io (compte du serveur) jusqu’à ce que son auteur le mette à jour. Si vous pensez que le téléchargement est endommagé, utilisez le bouton de suppression sur la ligne du mod pour le retélécharger.',
      advice:
        'Essayez de retirer ce mod : désabonnez-vous sur mod.io (compte du serveur), ou supprimez-le sur sa ligne pour le retélécharger.',
      adviceNone:
        'Le fichier n’est pas dans les mods du serveur. Il peut venir du jeu lui-même ou d’un mod que le joueur a mais pas le serveur : le joueur peut vérifier les fichiers du jeu dans Steam (Propriétés › Fichiers installés) et supprimer le dossier du mod dans C:\\Users\\Public\\mod.io\\254\\mods pour le retélécharger.',
    },
    list: {
      title: 'Mods',
      refreshed: 'Mis à jour le {date}',
      empty: 'Pas encore de mods. Abonnez-vous à des mods sur mod.io avec le compte du serveur.',
      name: 'Mod',
      size: 'Taille',
      status: 'État',
      openSite: 'Ouvrir mod.io',
      conflict:
        'Les mods de cartes qui contiennent les mêmes fichiers du jeu entrent en conflit (exemple : Containment avec Old World ou Containment Storm). Si le serveur se ferme avec « Serial size mismatch », désabonnez-vous de l’un d’eux.',
    },
    pending: {
      text: 'Pas encore téléchargés : {names}. Le serveur télécharge les mods abonnés à son démarrage.',
      stoppedHint:
        '« Télécharger maintenant » démarre le serveur ; après le téléchargement, il redémarre une fois tout seul pour charger tous les mods.',
      runningHint:
        'Un serveur en marche ne charge pas les nouveaux mods : « Redémarrer et télécharger maintenant » le redémarre.',
      start: 'Télécharger maintenant',
      restart: 'Redémarrer et télécharger maintenant',
      confirm:
        'La partie en cours se termine et les joueurs sortent un instant. Redémarrer maintenant ?',
      confirmYes: 'Redémarrer maintenant',
      started:
        'Le serveur démarre et télécharge les nouveaux mods. Suivez la progression dans la liste ; il redémarre une fois tout seul pour charger tous les mods.',
    },
    delete: {
      column: 'Actions',
      button: 'Supprimer les fichiers téléchargés de {name}',
      confirm:
        'Supprimer les fichiers téléchargés de {name} ? Le serveur retélécharge le mod à son démarrage, s’il est toujours abonné. Utile pour réparer un mod cassé ou forcer un nouveau téléchargement.',
      redownload: 'Supprimer et retélécharger',
      only: 'Supprimer seulement',
      working: 'Suppression…',
      runningHint:
        '« Supprimer et retélécharger » arrête le serveur, supprime le mod et démarre le serveur, qui le retélécharge. Pour supprimer seulement, arrêtez d’abord le serveur.',
      stoppedHint:
        '« Supprimer et retélécharger » démarre le serveur, qui télécharge le mod. « Supprimer seulement » laisse le téléchargement pour le prochain démarrage.',
      doneRedownload:
        '{name} supprimé. Le serveur démarre et le retélécharge ; suivez la progression ici.',
      done: '{name} supprimé. Le serveur le retélécharge à son prochain démarrage, s’il est toujours abonné.',
    },
    state: {
      installed: 'Installé',
      subscribed: 'Sera téléchargé',
      orphan: 'Non abonné (sera retiré)',
      active: 'Actif',
      installing: 'Téléchargement',
      updating: 'Mise à jour',
      uninstalling: 'Retrait',
      removed: 'Retiré',
      pending: 'En attente',
    },
  },
  backup: {
    title: 'Sauvegarde',
    subtitle:
      'Un seul fichier chiffré avec tout ce qu’il faut pour remonter ce serveur sur un autre PC.',
    create: {
      title: 'Créer une sauvegarde',
      contents:
        'Contient : réglages du serveur, mots de passe et jetons, Game.ini, Engine.ini, Admins.txt, MapCycle.txt, Bans.json et Motd.txt.',
      password: 'Mot de passe de la sauvegarde',
      confirm: 'Répétez le mot de passe',
      passwordHint:
        'Au moins 10 caractères. Sans lui, la sauvegarde ne peut pas être ouverte : aucune récupération possible.',
      mismatch: 'Les mots de passe ne correspondent pas.',
      includeModio: 'Inclure la session mod.io (le nouveau PC reste autorisé)',
      includeModioWarn:
        'La session fonctionne comme un mot de passe. Gardez le fichier de sauvegarde en lieu sûr.',
      button: 'Enregistrer la sauvegarde…',
      done: 'Sauvegarde enregistrée : {file}',
    },
    restore: {
      title: 'Restaurer sur ce PC',
      choose: 'Choisir le fichier de sauvegarde…',
      file: 'Fichier : {file}',
      password: 'Mot de passe de la sauvegarde',
      open: 'Ouvrir la sauvegarde',
      createdAt: 'Créée le',
      machine: 'PC',
      hostname: 'Serveur',
      files: 'Fichiers',
      secrets: 'Mots de passe et jetons',
      modio: 'Session mod.io',
      included: 'incluse',
      notIncluded: 'non incluse',
      serverDir: 'Dossier du serveur sur ce PC',
      restoreModio: 'Restaurer la session mod.io',
      button: 'Restaurer',
      done: 'Restauré. Ensuite : installez le serveur dans Installation (si ce PC ne l’a pas) et démarrez-le.',
      runningWarn: 'Arrêtez le serveur avant de restaurer.',
    },
  },
  settings: {
    startWithWindows: 'Ouvrir l’app au démarrage de Windows',
    startWithWindowsHint: 'L’app s’ouvre réduite quand vous vous connectez à Windows.',
    autoStartServer: 'Démarrer le serveur quand l’app s’ouvre avec Windows',
    autoStartServerHint: 'Utile pour un ordinateur qui reste allumé comme serveur.',
    title: 'Paramètres',
    subtitle: 'Langue, apparence et préférences de l’app.',
    language: 'Langue',
    appearance: 'Apparence',
    color: 'Couleur',
    skin: 'Disposition',
    savedHere: 'Enregistré sur cet ordinateur.',
    themes: {
      sand: 'Sable',
      black: 'Noir',
      olive: 'Olive',
      blue: 'Bleu foncé',
      light: 'Clair',
    },
    skins: {
      sidebar: 'Barre latérale',
      sidebarDesc: 'Menu avec les noms à gauche.',
      compact: 'Compacte',
      compactDesc: 'Icônes seules à gauche, plus de place pour le contenu.',
      cards: 'Cartes',
      cardsDesc: 'Panneaux flottants aux coins arrondis.',
      top: 'Barre du haut',
      topDesc: 'Menu dans une barre horizontale en haut.',
    },
    console: 'Afficher la fenêtre de console du serveur',
    consoleHint:
      'Désactivé : la console reste cachée et les journaux apparaissent dans l’app. S’applique au prochain démarrage.',
    logs: {
      title: 'Journaux du serveur',
      text: 'Le serveur garde un fichier de journal par exécution. Il y a {n} exécutions enregistrées.',
      auto: 'Supprimer automatiquement les anciens journaux',
      autoOff: 'Désactivé : l’app ne supprime aucun journal.',
      autoOn:
        'Activé : à chaque démarrage du serveur, les exécutions les plus anciennes sont supprimées et les plus récentes sont gardées.',
      keep: 'Exécutions à garder',
      keepHint:
        'De {min} à {max}. Le minimum est l’exécution en cours et la précédente : l’app les lit pour « Récupérer du serveur » et pour trouver la clé mod.io.',
      cleanNow: 'Supprimer les anciens journaux maintenant',
      confirm: 'Supprimer {n} anciennes exécutions ({size}) ? Les {keep} plus récentes restent.',
      confirmYes: 'Supprimer {n}',
      wouldDelete:
        'En gardant {keep} exécutions, {n} anciennes exécutions seraient supprimées ({size}).',
      nothing: 'Rien à supprimer : il y a {keep} exécutions ou moins.',
      done: '{n} fichiers supprimés ({size} libérés).',
    },
  },
  about: {
    gameLinks: 'Le jeu',
    helpLinks: 'Guides et outils',
    title: 'À propos',
    text: 'Sandstorm Server Assist vous aide à installer, configurer et faire tourner un serveur dédié Insurgency: Sandstorm avec des mods mod.io.',
    license: 'Licence',
    licenseText:
      'Licence Apache 2.0. Libre d’utiliser, de modifier et de partager, fourni « en l’état », sans garantie.',
    disclaimer: 'Avertissement',
    disclaimerText:
      'Projet non officiel, sans lien avec Saber Interactive, New World Interactive, Focus Entertainment, Valve ou mod.io, ni approuvé par eux. Insurgency, Steam et mod.io sont des marques de leurs propriétaires. Vous êtes responsable de l’usage de votre serveur et du respect des conditions du jeu, de Steam et de mod.io ainsi que des lois locales. L’app ne distribue ni le jeu ni SteamCMD : elle les télécharge depuis les sources officielles.',
    links: 'Liens utiles',
    serverGuide: 'Guide communautaire du serveur',
    modioGuide: 'Guide d’administration de serveur mod.io',
    credits: 'Crédits',
    creditsText:
      'Créé par Felipe Sulzbach, avec l’aide de Claude Code (Anthropic). Libre et open source, fait pour la communauté d’Insurgency: Sandstorm.',
  },
  feedback: {
    titleNeeded: 'Écrivez d’abord un titre.',
    title: 'Retours',
    subtitle: 'Signaler un problème ou suggérer une amélioration',
    kindLabel: 'Type',
    kind: {
      bug: 'Signaler un problème',
      idea: 'Suggérer une amélioration',
    },
    intro: {
      bug: 'Dites ce qui s’est mal passé. L’app prépare un fichier avec les détails et ouvre le formulaire GitHub déjà rempli.',
      idea: 'Partagez une idée pour améliorer l’app. L’app ouvre le formulaire GitHub déjà rempli.',
    },
    titleField: 'Titre',
    titleHint: 'Obligatoire. Une ligne qui résume le problème ou l’idée.',
    description: 'Description (facultative)',
    descriptionHint: {
      bug: 'Ce que vous avez fait, ce que vous attendiez et ce qui s’est passé.',
      idea: 'Ce que vous aimeriez que l’app fasse, et en quoi cela aiderait.',
    },
    includeLog: 'Inclure le journal de l’app',
    includeLogHint:
      'Les dernières lignes du panneau Journaux. Les mots de passe, jetons, adresses IP et SteamID sont masqués.',
    image: 'Capture d’écran (facultative)',
    imageHint: 'PNG, JPG, GIF ou WebP, jusqu’à 5 Mo.',
    chooseImage: 'Choisir une image',
    removeImage: 'Retirer',
    create: 'Préparer et ouvrir GitHub',
    privacy:
      'L’app n’envoie rien. Elle enregistre un fichier .zip sur ce PC et ouvre le formulaire dans votre navigateur ; vous décidez de ce que vous publiez. Il vous faut un compte GitHub gratuit.',
    done: '{file} enregistré ({size}).',
    next: [
      'Connectez-vous à GitHub dans la fenêtre du navigateur qui s’est ouverte.',
      'Faites glisser le fichier .zip (affiché dans la fenêtre de l’Explorateur) dans la dernière case du formulaire.',
      'Vérifiez le texte et cliquez sur « Create ».',
    ],
    showFile: 'Afficher le fichier',
  },
  update: {
    title: 'Mises à jour',
    check: 'Rechercher des mises à jour',
    install: 'Mettre à jour',
    installFailed: 'La mise à jour n’a pas démarré',
    readyHint:
      'La version {version} est téléchargée. Cliquez pour redémarrer l’app dessus (sinon elle s’installe quand vous fermez l’app).',
    manualHint:
      'La version {version} est disponible. C’est la version portable : téléchargez-la depuis la page de téléchargement.',
    manualButton: 'Version {version}',
    errorCheck:
      'Impossible de rechercher des mises à jour pour le moment. L’app réessaiera plus tard.',
    errorDownload: 'Impossible de télécharger la mise à jour. L’app réessaiera plus tard.',
    hint: 'L’app recherche les nouvelles versions toute seule et n’installe que les mises à jour signées par le projet. Le serveur de jeu continue de tourner pendant la mise à jour.',
    status: {
      idle: 'L’app recherche les nouvelles versions quelques secondes après son ouverture.',
      checking: 'Recherche d’une nouvelle version…',
      uptodate: 'Vous avez la dernière version.',
      downloading: 'Téléchargement de la version {version}… {percent} %',
      ready:
        'La version {version} est prête. Cliquez sur Mettre à jour (sinon elle s’installe quand vous fermez l’app).',
      manual:
        'La version {version} est disponible. C’est la version portable : téléchargez-la depuis la page de téléchargement.',
      dev: 'Version de développement ou portable sans mises à jour : la mise à jour automatique est désactivée.',
    },
  },
  legal: {
    title: 'Conditions d’utilisation et confidentialité',
    intro:
      'Avant d’utiliser l’app, lisez et acceptez les conditions d’utilisation et l’avis de confidentialité.',
    tabs: {
      terms: 'Conditions d’utilisation',
      privacy: 'Confidentialité et données',
    },
    agree: 'J’ai lu et j’accepte les conditions d’utilisation et l’avis de confidentialité.',
    accept: 'Accepter et continuer',
    exit: 'Quitter',
    version: 'Version des conditions : {version}',
    acceptedOn: 'Version {version} acceptée le {date}.',
    terms: {
      about: {
        title: '1. Ce qu’est cette app',
        text: [
          'Sandstorm Server Assist est un outil gratuit, open source et non officiel pour installer, configurer et faire tourner un serveur dédié Insurgency: Sandstorm.',
          'Il n’est pas affilié à New World Interactive, Focus Entertainment, Valve ou mod.io, ni approuvé ou sponsorisé par eux. Leurs noms et marques ne sont utilisés que pour décrire ce avec quoi l’app fonctionne.',
        ],
      },
      asIs: {
        title: '2. Aucune garantie',
        text: [
          'L’app est fournie « en l’état », sans garantie d’aucune sorte, sous la licence Apache 2.0.',
          'Les auteurs et contributeurs ne sont pas responsables des dommages, pertes de données, actions sur un compte, bannissements, coûts ou conséquences juridiques découlant de son utilisation.',
        ],
      },
      responsibility: {
        title: '3. Votre responsabilité',
        text: [
          'Vous êtes responsable de la façon dont vous utilisez l’app et les serveurs que vous faites tourner avec elle.',
          'Cela comprend le respect de la licence et des conditions du jeu, de l’Accord de souscription Steam et des règles des serveurs de jeu Steam, des conditions de mod.io, et des lois de votre pays et de celui de vos joueurs.',
          'Vous êtes aussi responsable du contenu, des mods, des noms et des messages sur votre serveur, et de qui vous laissez le rejoindre et l’administrer.',
        ],
      },
      prohibited: {
        title: '4. Ce qui n’est pas permis',
        text: [
          'N’utilisez pas l’app à des fins illégales, pour nuire à autrui, pour contourner les protections du jeu, de Steam ou de mod.io, ni pour partager du contenu que vous n’avez pas le droit de partager.',
        ],
      },
      thirdParty: {
        title: '5. Services tiers',
        text: [
          'L’app ne distribue ni le serveur de jeu, ni SteamCMD, ni les mods. Elle les télécharge depuis les sources officielles (Valve et mod.io), selon leurs propres conditions.',
          'Les jetons et comptes Steam, GameStats et mod.io sont à vous et suivent les règles de chaque service.',
        ],
      },
      updates: {
        title: '6. Mises à jour automatiques',
        text: [
          'L’app installée consulte les versions du projet sur GitHub, télécharge les nouvelles en arrière-plan et les installe quand vous cliquez sur Mettre à jour ou fermez l’app.',
          'Seules les mises à jour signées avec la clé du projet sont acceptées. La version portable indique seulement qu’une nouvelle version existe.',
        ],
      },
      changes: {
        title: '7. Modifications de ces conditions',
        text: [
          'Si ces conditions ou l’avis de confidentialité changent, l’app les affiche à nouveau et demande votre acceptation avant de continuer.',
        ],
      },
    },
    privacy: {
      summary: {
        title: '1. En bref',
        text: [
          'L’app n’a ni compte, ni publicité, ni télémétrie. Elle n’envoie pas vos données aux auteurs du projet.',
          'Tout ce que vous saisissez reste sur ce PC, sauf ce qui va aux services que vous choisissez d’utiliser (ci-dessous).',
        ],
      },
      stored: {
        title: '2. Ce qui reste sur ce PC',
        text: [
          'Réglages du serveur et préférences de l’app : dans le dossier %APPDATA%\\sandstorm-server-assist.',
          'Mots de passe, jetons, e-mail et clé d’API mod.io : dans un coffre protégé par Windows (DPAPI), que seul votre utilisateur Windows sur ce PC peut ouvrir.',
          'Sauvegardes : uniquement là où vous les enregistrez, chiffrées avec le mot de passe que vous choisissez.',
          'Journaux du serveur : lus dans le dossier du serveur pour les afficher dans l’app. Les mots de passe et jetons sont masqués avant d’être affichés.',
        ],
      },
      sent: {
        title: '3. Ce qui quitte ce PC, et vers qui',
        text: [
          'Valve (Steam) : téléchargement de SteamCMD et du serveur de jeu.',
          'mod.io : l’e-mail du compte du serveur (pour recevoir le code de connexion), le code lui-même et la clé d’API du serveur, pour autoriser et télécharger les mods.',
          'GitHub (page du projet) : la recherche de mises à jour demande le fichier de la dernière version et télécharge l’installateur depuis là. Comme tout site web, GitHub voit votre adresse IP et l’heure de la demande. Aucun identifiant vous concernant n’est envoyé.',
          'Diagnostic des ports (seulement quand vous cliquez sur « Diagnostiquer les ports ») : des serveurs STUN publics de Cloudflare et Google répondent avec votre adresse IP publique ; on demande à Steam (Valve) s’il liste un serveur à cette adresse ; on demande à votre routeur ses redirections de ports (UPnP, dans votre réseau). Rien d’autre n’est envoyé.',
          'Discord (seulement si vous définissez un webhook dans Serveur › Automatisation) : les textes d’avis que vous avez écrits, avec le nom du serveur, la carte et les noms des joueurs qui arrivent ou partent, vont dans votre salon Discord. Discord reçoit votre IP, comme tout site web.',
          'Retours (signaler un problème ou suggérer une amélioration) : l’app n’envoie rien. Elle enregistre un fichier sur ce PC et ouvre le formulaire GitHub dans votre navigateur ; vous choisissez ce que vous publiez.',
          'Les liens sur lesquels vous cliquez s’ouvrent dans votre navigateur, selon les règles de chaque site.',
        ],
      },
      server: {
        title: '4. Votre serveur de jeu',
        text: [
          'Le serveur de jeu que vous faites tourner se connecte à Steam, GameStats, mod.io et aux joueurs, selon les règles de ces services. Les SteamID des admins que vous ajoutez sont écrits dans les fichiers du serveur (Admins.txt).',
          'Si des joueurs rejoignent votre serveur, c’est vous qui êtes responsable de leurs données sur celui-ci (noms, SteamID, chat, journaux).',
        ],
      },
      control: {
        title: '5. Votre contrôle',
        text: [
          'Vous pouvez tout voir et tout modifier dans l’app. Pour tout supprimer : désinstallez l’app et supprimez le dossier %APPDATA%\\sandstorm-server-assist.',
          'Les jetons et les clés peuvent être révoqués à tout moment sur les sites de Steam et de mod.io.',
        ],
      },
      changes: {
        title: '6. Modifications',
        text: ['Si cet avis change, l’app l’affiche à nouveau et demande votre acceptation.'],
      },
    },
  },
  logs: {
    button: 'Journaux',
    errors: '{n} erreurs',
    oneError: '1 erreur',
    title: 'Journaux',
    filter: {
      all: 'Tout',
      important: 'Important',
      warning: 'Avertissements',
      error: 'Erreurs',
    },
    search: 'Rechercher…',
    follow: 'Suivre',
    copy: 'Copier ce qui est visible',
    openFolder: 'Ouvrir le dossier des journaux',
    clear: 'Effacer',
    empty: 'Pas encore de lignes de journal.',
    source: {
      server: 'serveur',
      steamcmd: 'steamcmd',
      app: 'app',
    },
    run: 'Exécution du serveur',
    runLive: 'Exécution en cours (lancée à {time})',
    runSession: 'Exécution en cours',
    runAt: 'Exécution du {time} ({size})',
    runLast: 'Dernière exécution, {time} ({size})',
    runStarted: 'Serveur démarré à {time}',
    savedRun: 'Exécution enregistrée, lue dans le fichier de journal du serveur. {n} erreurs.',
    savedRunOneError: 'Exécution enregistrée, lue dans le fichier de journal du serveur. 1 erreur.',
    backToLive: 'Revenir à l’exécution en cours',
    loading: 'Chargement…',
    masked: 'Les mots de passe et jetons apparaissent sous la forme •••.',
  },
  error: {
    modFile: 'Fichier nommé dans l’erreur : {object}. Aucun mod installé ne l’a.',
    modOwners: 'Fichier nommé dans l’erreur : {object}. Il est dans : {mods}.',
    screenTitle: 'Cet écran a rencontré une erreur',
    screenText:
      'Le reste de l’app continue de fonctionner. Réessayez ou revenez au Tableau de bord. Le détail est dans Journaux.',
    appTitle: 'L’app a rencontré une erreur',
    appText:
      'Rechargez l’app pour continuer à l’utiliser. Le serveur continue de tourner. Le détail est dans Journaux.',
    reload: 'Recharger l’app',
    retry: 'Réessayer',
    home: 'Revenir au Tableau de bord',
    what: 'Ce qui s’est passé',
    cause: 'Cause possible',
    solution: 'Comment corriger',
    details: 'Détails techniques',
    openLogs: 'Ouvrir les journaux',
    help: 'Aide',
  },
  links: {
    'official-site': 'Page officielle du jeu',
    'steam-store': 'Boutique Steam',
    'epic-store': 'Epic Games Store',
    'steam-gslt': 'Steam : comptes de serveurs de jeu',
    gamestats: 'Sandstorm GameStats',
    'steamid-io': 'steamid.io',
    'steam-profile': 'Votre profil Steam',
    modio: 'mod.io : Insurgency: Sandstorm',
    'modio-subscriptions': 'mod.io : abonnements',
    'modio-api-access': 'mod.io : accès API',
    'modio-status': 'État de mod.io',
    'modio-admin-guide': 'Guide d’administration de serveur mod.io',
    'steamcmd-docs': 'Documentation de SteamCMD',
    'server-guide': 'Guide communautaire du serveur',
    'apache-license': 'Licence Apache 2.0',
    wails: 'Wails',
    'download-page': 'Versions sur GitHub',
    project: 'Projet sur GitHub',
    'user-guide': 'Guide d’utilisation',
    author: 'Felipe Sulzbach sur GitHub',
  },
  guides: {
    steamId: {
      title: 'Trouver un SteamID64',
      steps: [
        'Ouvrez le profil Steam de la personne (dans Steam : cliquez sur le nom › Profil).',
        'Si l’adresse est steamcommunity.com/profiles/7656119…, le nombre à 17 chiffres est le SteamID64. Collez le lien entier ici : l’app le trouve.',
        'Si l’adresse a un nom personnalisé (steamcommunity.com/id/nom), collez-la sur steamid.io et copiez le « steamID64 ».',
        'Dans l’app Steam, activez Paramètres › Interface › « Afficher les barres d’adresse web quand disponibles » pour voir l’adresse.',
      ],
    },
    gslt: {
      title: 'Obtenir un jeton GSLT',
      steps: [
        'Ouvrez la page des comptes de serveurs de jeu Steam et connectez-vous.',
        'Dans « App ID of base game », tapez 581320 (Insurgency: Sandstorm) et donnez-lui une note, par exemple le nom de votre serveur.',
        'Cliquez sur Create et copiez le « Login Token ».',
        'Un jeton par serveur. Votre compte Steam ne doit pas être limité (il faut au moins un achat).',
      ],
    },
    gameStats: {
      title: 'Obtenir un jeton GameStats',
      steps: [
        'Ouvrez la page Sandstorm GameStats et connectez-vous avec Steam.',
        'Créez un jeton pour votre serveur et copiez-le.',
        'Collez-le ici. Sans lui, le serveur fonctionne quand même ; les joueurs ne gagnent simplement pas de stats.',
      ],
    },
    modioAccount: {
      title: 'Compte mod.io pour le serveur',
      steps: [
        'Créez un compte mod.io avec un e-mail réservé au serveur (n’utilisez pas votre compte personnel).',
        'Avec ce compte, ouvrez Insurgency: Sandstorm sur mod.io et abonnez-vous aux mods que le serveur doit faire tourner.',
        'Tapez cet e-mail ici, envoyez le code et autorisez. Le serveur télécharge les mods abonnés à chaque démarrage.',
      ],
    },
    modioApiKey: {
      title: 'Obtenir une clé d’API mod.io',
      steps: [
        'Essayez d’abord « Chercher dans les journaux du serveur » : le serveur écrit sa clé dans le journal après avoir démarré une fois avec des mods.',
        'Si elle est introuvable : connectez-vous sur mod.io et ouvrez « API access ».',
        'Créez une clé d’API en lecture seule et copiez-la (32 lettres et chiffres).',
        'La clé reste dans le coffre. Elle ne fait pas partie du code de l’app car le projet est public.',
      ],
    },
    ports: {
      title: 'Par internet : ouvrir les ports du routeur',
      steps: [
        'Ouvrez la page d’administration du routeur (souvent 192.168.0.1 ou 192.168.1.1) et cherchez « Redirection de ports » (parfois appelée « Serveur virtuel » ou « NAT »).',
        'Redirigez UDP {port} et UDP {queryPort} vers l’IP de ce PC sur votre réseau local (lancez ipconfig et regardez « Adresse IPv4 »).',
        'Autorisez InsurgencyServer.exe dans le Pare-feu Windows.',
        'Les joueurs utilisent votre IP publique (cherchez « quelle est mon IP »). Tapez-la dans « IP utilisée par les joueurs ».',
        'Ne redirigez pas le port RCON ({rconPort}) : il contrôle le serveur.',
        'Si cela ne marche toujours pas, votre fournisseur partage peut-être une IP publique entre plusieurs clients (CGNAT). Demandez une IP publique à votre fournisseur ou utilisez un programme VPN.',
      ],
    },
    vpn: {
      title: 'Par un programme VPN (réseau virtuel)',
      steps: [
        'Installez le même programme de réseau virtuel sur le PC du serveur et sur le PC de chaque joueur.',
        'Créez un réseau sur le PC du serveur et partagez son nom et son mot de passe avec les joueurs.',
        'L’IP du serveur est celle que le programme affiche pour ce PC. Tapez-la dans « IP utilisée par les joueurs ».',
        'Aucune redirection de ports sur le routeur n’est nécessaire.',
      ],
    },
  },
  cycle: {
    expandAll: 'Tout déplier',
    collapseAll: 'Tout replier',
    expand: 'Afficher les modes de jeu de {map}',
    collapse: 'Masquer les modes de jeu de {map}',
    modes: 'Modes : {n}',
    hint: 'La rotation est affichée par carte ici. Le fichier MapCycle.txt reste un scénario par ligne, dans cet ordre.',
    empty:
      'La rotation est vide : le serveur garde le MapCycle.txt qu’il a déjà. Ajoutez des cartes ou utilisez la rotation par défaut.',
    unknownGroup: 'Lignes que l’app ne lit pas',
    fromMod: 'Mod : {name}',
    moveUp: 'Monter {map}',
    moveDown: 'Descendre {map}',
    removeMap: 'Retirer {map} de la rotation',
    removeLine: 'Retirer {scenario}',
    addScenario: '+ Ajouter un scénario de cette carte…',
    addScenarioTo: 'Ajouter un scénario de {map}',
    addMap: 'Ajouter une carte',
    addMapTitle: 'Ajouter une carte à la rotation',
    pickMap: 'Carte',
    pickScenarios: 'Scénarios',
    inCycle: 'déjà dans la rotation',
    mapIn: 'dans la rotation ({n} sur {total} scénarios)',
    lightsHint:
      'Chaque scénario coché entre une fois pour chaque éclairage coché. Cochez les deux pour jouer la carte de jour puis de nuit.',
    addMapHint:
      'Les cartes avec ✓ sont déjà dans la rotation. Pour ajouter d’autres de leurs scénarios, utilisez « Ajouter un scénario de cette carte » dans le bloc de la carte.',
    allMapsIn:
      'Toutes les cartes disponibles sont déjà dans la rotation. Pour ajouter d’autres scénarios, utilisez « Ajouter un scénario de cette carte » dans chaque bloc.',
    addSelected: 'Ajouter à la rotation',
    groupMods: 'De vos mods',
    groupGame: 'Du jeu',
    noMaps:
      'Aucune carte trouvée. Installez le serveur, ou abonnez-vous à des mods de cartes et démarrez le serveur une fois.',
    textEdit: 'Modifier en texte (avancé)',
  },
  lighting: {
    label: 'Éclairage',
    default: 'Par défaut du scénario',
    Day: 'Jour',
    Night: 'Nuit',
    start: 'Éclairage de la carte de départ',
    cycleTitle: 'Jour ou nuit dans la rotation',
    allDay: 'Tout de jour',
    allNight: 'Tout de nuit',
    allDefault: 'Tout par défaut',
    unknownLine: 'ligne que l’app ne lit pas',
    cycleMissing:
      'Certaines cartes de la rotation ne sont ni dans le jeu de base ni dans un mod installé. Quand la rotation les atteint, le serveur n’a nulle part où aller.',
    cycleRemoveMissing: 'Retirer ces cartes',
    notInstalled: 'mod non installé',
    remove: 'Retirer',
  },
  mutators: {
    AllYouCanEat: 'Départ avec 100 points de ravitaillement.',
    AntiMaterielRiflesOnly:
      'Seulement des fusils anti-matériel, plus l’équipement et les explosifs normaux.',
    BoltActionsOnly: 'Seulement des fusils à verrou, plus l’équipement et les explosifs normaux.',
    Broke: 'Départ avec 0 point de ravitaillement.',
    BulletSponge: 'Plus de santé.',
    Competitive: 'Équipement plus cher, manches plus courtes, captures plus rapides.',
    CompetitiveLoadouts: 'Classes remplacées par celles du mode Compétitif.',
    FastMovement: 'Déplacement plus rapide.',
    Frenzy: 'Ennemis IA qui n’attaquent qu’au corps à corps. Attention aux ennemis spéciaux.',
    Guerrillas: 'Départ avec 5 points de ravitaillement.',
    Hardcore: 'Déplacement plus lent et captures plus longues.',
    HeadshotOnly: 'Les joueurs ne subissent des dégâts que par des tirs à la tête.',
    HotPotato: 'Une grenade dégoupillée tombe quand un joueur meurt.',
    LockedAim: 'Les armes visent toujours le centre de l’écran.',
    NoAim: 'Pas de visée avec les organes de visée.',
    PistolsOnly: 'Seulement des pistolets, plus l’équipement et les explosifs normaux.',
    ShotgunsOnly: 'Seulement des fusils à pompe, plus l’équipement et les explosifs normaux.',
    SlowCaptureTimes: 'Les objectifs sont plus longs à capturer.',
    SlowMovement: 'Déplacement plus lent.',
    SoldierOfFortune: 'Gagnez des points de ravitaillement à mesure que votre score monte.',
    SpecialOperations: 'Départ avec 30 points de ravitaillement.',
    Strapped: 'Départ avec 1 point de ravitaillement.',
    Ultralethal: 'Tout le monde meurt en un tir.',
    Vampirism: 'Gagnez autant de santé que les dégâts infligés aux ennemis.',
    Warlords: 'Départ avec 10 points de ravitaillement.',
    ArmsRace:
      'Toutes les deux éliminations, une nouvelle arme. Une élimination avec l’arme finale gagne la manche.',
    BudgetAntiquing:
      'Équipement et explosifs normaux, mais seulement des armes anciennes et bon marché.',
    ChadTeam666Night:
      '100 points de ravitaillement, ennemis au corps à corps et spéciaux, et vampirisme.',
    DesertEaglesOnly:
      'Seulement des pistolets Desert Eagle, plus l’équipement et les explosifs normaux.',
    FullyLoaded:
      'Toutes les armes, tous les équipements et tous les explosifs du jeu sont disponibles dans l’équipement, pour toutes les classes.',
    GrenadeLaunchersOnly: 'Seulement des lance-grenades.',
    Gunslingers: 'Seulement de gros revolvers, plus des explosifs.',
    LMGOnly: 'Seulement des mitrailleuses légères, plus l’équipement et les explosifs normaux.',
    MakarovsOnly: 'Les pistolets Makarov sont la seule option.',
    NoDeathCam: 'La caméra de mort est désactivée pour tous les joueurs.',
    NoDrops: 'Impossible de ramasser des armes au sol.',
    NoThirdPerson: 'Pas de caméra à la troisième personne en mode spectateur.',
    OfficialRules: 'Chaque mode de jeu est forcé à ses règles par défaut.',
    Poor: 'Départ avec peu de points de ravitaillement.',
    SmallFirefight:
      'Firefight pour moins de joueurs : moins de manches, chrono plus court et captures plus rapides.',
    TacticalVoiceChat:
      'Les joueurs morts peuvent parler aux vivants ; l’ennemi n’entend pas le chat de proximité.',
    TieBreaker: 'En Firefight, prolongation et manche rejouée en cas d’égalité.',
    Welrods: 'Chaque joueur doit utiliser le pistolet à verrou Welrod.',
    WelrodsOnly:
      'Seulement des pistolets à verrou Welrod, plus l’équipement et les explosifs normaux.',
  },
  rules: {
    search: 'Rechercher dans les règles du jeu',
    searchPlaceholder: 'Nom ou clé de Game.ini',
    manage: 'Définir les règles du jeu ici',
    manageHint:
      'L’app écrit ces options dans Game.ini et Engine.ini au démarrage du serveur. Les options vides utilisent la valeur par défaut du jeu. Désactivé : l’app ne touche pas à ces fichiers.',
    fromServer:
      'Le Game.ini du serveur définit déjà {n} règles du jeu. L’app ne les gère pas encore, donc elle laisse les fichiers tels quels.',
    useServer: 'Utiliser les règles du serveur',
    default: 'Par défaut : {value}',
    gameDefault: 'Par défaut du jeu',
    on: 'Activé',
    off: 'Désactivé',
    groups: {
      coop: 'Coop : bots',
      checkpoint: 'Checkpoint',
      objectives: 'Objectifs',
      friendlyFire: 'Tir allié et équipes',
      teamKills: 'Tirs sur coéquipiers',
      chat: 'Chat, voix et fil des éliminations',
      match: 'Partie',
      supply: 'Points de ravitaillement',
      votes: 'Vote d’expulsion',
      network: 'Performances (Engine.ini)',
      push: 'Push',
      frontline: 'Frontline',
      skirmish: 'Skirmish',
      survival: 'Survival (coop)',
      outpost: 'Outpost (coop)',
      ambush: 'Ambush',
      defusal: 'Defusal',
      mutators: 'Options des mutators',
    },
    items: {
      aiDifficulty: {
        label: 'Difficulté des bots',
        hint: '0 est le plus facile, 1 le plus difficile',
      },
      minimumEnemies: {
        label: 'Ennemis minimum',
        hint: 'Bots ennemis avec peu de joueurs',
      },
      maximumEnemies: {
        label: 'Ennemis maximum',
        hint: 'Bots ennemis avec le serveur plein',
      },
      friendlyBotQuota: {
        label: 'Bots alliés',
        hint: 'Bots dans l’équipe des joueurs',
      },
      vehicleInsertion: {
        label: 'Les ennemis arrivent en véhicule',
        hint: 'Insertion en camions là où la carte le prévoit',
      },
      defendTimer: {
        label: 'Durée de la contre-attaque (s)',
        hint: 'Temps pour défendre chaque point',
      },
      defendTimerFinal: {
        label: 'Durée de la contre-attaque finale (s)',
        hint: 'Temps pour défendre le dernier point',
      },
      retreatTimer: {
        label: 'Durée du repli des bots (s)',
        hint: 'Après la contre-attaque',
      },
      respawnDpr: {
        label: 'Ratio de réapparition des bots',
        hint: 'Part des bots morts avant leur réapparition',
      },
      respawnDelay: {
        label: 'Délai de réapparition des bots (s)',
        hint: 'Attente avant la réapparition des bots',
      },
      postCaptureRushTimer: {
        label: 'Assaut après la cache (s)',
        hint: 'Les bots chargent après la destruction d’une cache',
      },
      counterAttackRespawnDpr: {
        label: 'Ratio de réapparition en contre-attaque',
        hint: 'Part des bots morts avant leur réapparition',
      },
      counterAttackRespawnDelay: {
        label: 'Délai de réapparition en contre-attaque (s)',
        hint: 'Attente avant la réapparition des bots',
      },
      enemyRespawnMin: {
        label: 'Vagues ennemies avec peu de joueurs',
        hint: 'Multiplicateur',
      },
      enemyRespawnMax: {
        label: 'Vagues ennemies avec le serveur plein',
        hint: 'Multiplicateur',
      },
      finalCacheBots: {
        label: 'Bots à la cache finale',
        hint: 'Multiplicateur',
      },
      captureTime: {
        label: 'Temps de capture (s)',
        hint: 'Temps pour prendre un point',
      },
      resetTime: {
        label: 'Temps de remise à zéro de la capture (s)',
        hint: '-1 garde la progression',
      },
      captureSpeedup: {
        label: 'Accélération par joueur',
        hint: 'Chaque joueur en plus capture plus vite',
      },
      captureSpeedupPlayers: {
        label: 'Joueurs qui accélèrent',
        hint: 'Maximum compté',
      },
      friendlyFire: {
        label: 'Tir allié',
        hint: 'Dégâts aux coéquipiers',
      },
      friendlyFireModifier: {
        label: 'Dégâts du tir allié',
        hint: '0 aucun, 1 dégâts complets',
      },
      friendlyFireReflect: {
        label: 'Dégâts renvoyés à l’attaquant',
        hint: '0 aucun, 1 dégâts complets',
      },
      autoBalance: {
        label: 'Équilibrer les équipes',
        hint: 'Déplace des joueurs quand les équipes sont inégales',
      },
      autoBalanceDelay: {
        label: 'Attente avant équilibrage (s)',
        hint: 'Après que les équipes deviennent inégales',
      },
      teamSelect: {
        label: 'Les joueurs choisissent l’équipe',
        hint: 'Autoriser le changement d’équipe',
      },
      teamKillLimit: {
        label: 'Tirs sur coéquipiers avant expulsion',
        hint: '0 désactive l’expulsion',
      },
      teamKillGrace: {
        label: 'Temps entre tirs sur coéquipiers (s)',
        hint: 'Les éliminations dans cet intervalle comptent une fois',
      },
      teamKillReduceTime: {
        label: 'Pardonner un tir sur coéquipier après (s)',
        hint: 'Le compteur baisse de 1',
      },
      killFeed: {
        label: 'Fil des éliminations',
        hint: 'Montre qui a tué qui',
      },
      killFeedSpectator: {
        label: 'Fil des éliminations pour les spectateurs',
        hint: 'Et dans les replays',
      },
      killerInfo: {
        label: 'Montrer qui vous a tué',
        hint: 'Tueur et arme sur l’écran de mort',
      },
      killDistance: {
        label: 'Montrer la distance de l’élimination',
        hint: 'Sur l’écran de mort',
      },
      deadSay: {
        label: 'Les vivants lisent les morts',
        hint: 'Chat des joueurs morts',
      },
      deadSayTeam: {
        label: 'Lire les coéquipiers morts',
        hint: 'Chat d’équipe des morts',
      },
      deadVoice: {
        label: 'Les vivants entendent les morts',
        hint: 'Voix des joueurs morts',
      },
      enemyHearsLocal: {
        label: 'Les ennemis entendent la voix locale',
        hint: 'Chat vocal de proximité',
      },
      intermissionVoice: {
        label: 'Tout le monde parle entre les manches',
        hint: 'Les deux équipes',
      },
      mapVoting: {
        label: 'Vote de carte',
        hint: 'À la fin de la partie',
      },
      useMapCycle: {
        label: 'Utiliser la rotation des cartes',
        hint: 'Désactivé, la même carte se répète',
      },
      minimumPlayers: {
        label: 'Joueurs pour commencer',
        hint: 'Par équipe',
      },
      roundLimit: {
        label: 'Manches par partie',
        hint: 'Varie selon le mode',
      },
      winLimit: {
        label: 'Manches pour gagner',
        hint: 'Varie selon le mode',
      },
      roundTime: {
        label: 'Durée de la manche (s)',
        hint: 'Varie selon le mode',
      },
      preRoundTime: {
        label: 'Temps de préparation (s)',
        hint: 'Au début de la manche',
      },
      postRoundTime: {
        label: 'Temps entre les manches (s)',
        hint: 'Écran d’intermission',
      },
      idleLimit: {
        label: 'Expulser les joueurs inactifs après (s)',
        hint: '0 n’expulse jamais',
      },
      idleLimitLow: {
        label: 'Limite d’inactivité avec peu de renforts (s)',
        hint: 'Quand l’équipe a peu de vies',
      },
      bots: {
        label: 'Bots en versus',
        hint: 'Compléter les équipes avec des bots',
      },
      botQuota: {
        label: 'Nombre de bots en versus',
        hint: 'Avec les bots activés',
      },
      initialSupply: {
        label: 'Points de ravitaillement de départ',
        hint: 'Pour acheter l’équipement',
      },
      maximumSupply: {
        label: 'Points de ravitaillement maximum',
        hint: 'Limite qui peut être gagnée ; -1 = sans limite',
      },
      supplyGain: {
        label: 'Gagner du ravitaillement pendant la manche',
        hint: 'Selon le score',
      },
      voteKick: {
        label: 'Vote d’expulsion',
        hint: 'Les joueurs lancent le vote avec Échap › Lancer un vote',
      },
      voteMinPlayers: {
        label: 'Joueurs pour lancer un vote',
        hint: 'Minimum sur le serveur',
      },
      votePassRatio: {
        label: 'Votes « oui » pour valider',
        hint: 'Part de l’équipe (0 à 1)',
      },
      voteBanDuration: {
        label: 'Bannissement après le vote (s)',
        hint: '-1 expulse seulement',
      },
      tickRate: {
        label: 'Tick rate',
        hint: 'Mises à jour par seconde ; plus élevé utilise plus de CPU et de bande passante',
      },
      maxClientRate: {
        label: 'Débit client max. (LAN)',
        hint: 'Octets par seconde par joueur',
      },
      maxInternetClientRate: {
        label: 'Débit client max. (internet)',
        hint: 'Octets par seconde par joueur',
      },
      radioLocal: {
        label: 'Radio aussi en voix locale',
        hint: 'Le chat radio s’entend aussi à proximité',
      },
      restrictedAreaBoth: {
        label: 'Zones interdites pour les deux équipes',
        hint: 'Montrer les zones interdites aux deux équipes',
      },
      startIntermission: {
        label: 'Attendre les joueurs au départ (s)',
        hint: 'Temps en plus pour les joueurs avant la partie',
      },
      winTime: {
        label: 'Pause après une manche (s)',
        hint: 'Avant l’écran des résultats de la manche',
      },
      postGameTime: {
        label: 'Temps après la partie (s)',
        hint: 'Entre la dernière manche et la fin de partie',
      },
      idleCheck: {
        label: 'Vérifier l’inactivité toutes les (s)',
        hint: 'Fréquence de vérification des joueurs inactifs',
      },
      thirdPersonSpectate: {
        label: 'Spectateur à la troisième personne',
        hint: 'Les spectateurs peuvent utiliser la caméra à la troisième personne',
      },
      gameTimeLimit: {
        label: 'Limite de durée de partie (s)',
        hint: 'Durée maximale d’une partie ; -1 = désactivé',
      },
      overTime: {
        label: 'Prolongation (s)',
        hint: 'Quand un objectif est disputé à la fin',
      },
      autoAssignTeams: {
        label: 'Attribuer les équipes à la connexion',
        hint: 'Les joueurs reçoivent une équipe en rejoignant',
      },
      teamSwitchTime: {
        label: 'Temps entre changements d’équipe (s)',
        hint: 'Temps minimum avant de changer à nouveau',
      },
      switchTeamsEvery: {
        label: 'Inverser les équipes toutes les N manches',
        hint: '0 = jamais, 1 = chaque manche, 2 = une sur deux',
      },
      supplyInstant: {
        label: 'Attribuer le ravitaillement d’un coup',
        hint: 'Les points gagnés arrivent tout de suite',
      },
      supplyGainFrequency: {
        label: 'Score par point de ravitaillement',
        hint: 'Score nécessaire pour gagner un point',
      },
      soloWaves: {
        label: 'Vagues de renforts des joueurs',
        hint: 'Les morts reviennent par vagues, sans attendre une capture',
      },
      soloWaveCount: {
        label: 'Vagues de départ des joueurs',
        hint: 'Vagues au début ; nécessite les vagues de renforts activées',
      },
      soloWaveIncrement: {
        label: 'Vagues par objectif',
        hint: 'Vagues ajoutées à chaque objectif pris',
      },
      soloReinforcementTime: {
        label: 'Attente du renfort (s)',
        hint: 'Temps avant qu’une vague ramène les morts',
      },
      voteTargetEnemies: {
        label: 'Le vote peut viser les ennemis',
        hint: 'Autoriser un vote pour expulser un joueur ennemi',
      },
      voteRequiresMinimum: {
        label: 'Joueurs minimum pour lancer un vote',
        hint: 'Un minimum doit participer avant qu’il commence',
      },
      voteIdleBan: {
        label: 'Bannissement des joueurs inactifs (s)',
        hint: '-1 = expulsion seulement',
      },
      voteMinRatio: {
        label: 'Part minimale de l’équipe pour lancer',
        hint: 'Part de l’équipe nécessaire pour lancer un vote',
      },
      voteYesMargin: {
        label: 'Votes « oui » de plus que « non »',
        hint: 'Combien de « oui » de plus que de « non » pour valider',
      },
      voteTimeout: {
        label: 'Temps entre les votes (s)',
        hint: 'Avant que le vote puisse être relancé',
      },
      pushRoundExtension: {
        label: 'Temps en plus par capture (s)',
        hint: 'Temps de manche ajouté à chaque capture',
      },
      pushAttackerWaves: {
        label: 'Vagues des attaquants par objectif',
        hint: 'Vagues de renforts pour les attaquants',
      },
      pushAttackerDpr: {
        label: 'Vague des attaquants : part de morts',
        hint: 'Part d’attaquants morts pour appeler une vague',
      },
      pushAttackerTimer: {
        label: 'Minuterie de vague des attaquants (s)',
        hint: 'Temps pour la vague des attaquants',
      },
      pushDefenderWaves: {
        label: 'Vagues des défenseurs par objectif',
        hint: 'Vagues de renforts pour les défenseurs',
      },
      pushDefenderDpr: {
        label: 'Vague des défenseurs : part de morts',
        hint: 'Part de défenseurs morts pour appeler une vague',
      },
      pushDefenderTimer: {
        label: 'Minuterie de vague des défenseurs (s)',
        hint: 'Temps pour la vague des défenseurs',
      },
      pushLastStand: {
        label: 'Délai du dernier carré (s)',
        hint: 'Avant la fermeture du dernier point d’apparition des défenseurs',
      },
      pushAdvanceSpawns: {
        label: 'Avancée des apparitions des attaquants (s)',
        hint: 'Délai pour avancer les points d’apparition des attaquants',
      },
      frontlineWaves: {
        label: 'Vagues de départ',
        hint: 'Vagues avec lesquelles chaque équipe commence',
      },
      frontlineBonusWaves: {
        label: 'Vagues par capture',
        hint: 'Vagues qu’une équipe gagne en capturant',
      },
      frontlineRegress: {
        label: 'Temps de repli (s)',
        hint: 'Temps pour se replier après la perte d’un point',
      },
      skirmishWaves: {
        label: 'Vagues de départ',
        hint: 'Vagues de renforts pour chaque équipe',
      },
      skirmishBonusWaves: {
        label: 'Vagues bonus par capture',
        hint: 'Tant que la cache de l’équipe est intacte',
      },
      survivalRoundExtension: {
        label: 'Temps en plus par capture (s)',
        hint: 'Temps de manche ajouté après chaque capture',
      },
      survivalNumWaves: {
        label: 'Captures pour gagner',
        hint: 'Extraction comprise ; certaines valeurs cassent les cartes',
      },
      survivalExtraction: {
        label: 'Extraction à la fin',
        hint: 'Extraction avec la contre-attaque finale',
      },
      survivalExtractionHold: {
        label: 'Durée de tenue de l’extraction (s)',
        hint: 'Combien de temps tenir l’extraction',
      },
      survivalExtractionSpawnStop: {
        label: 'Arrêter les ennemis avant la fin (s)',
        hint: 'Temps restant quand les ennemis cessent d’apparaître',
      },
      survivalBotDprFirst: {
        label: 'Réapparition des bots, premier objectif',
        hint: 'Part des bots morts avant leur retour',
      },
      survivalBotDprFinal: {
        label: 'Réapparition des bots, objectif final',
        hint: 'Part des bots morts avant leur retour',
      },
      survivalBotsMin: {
        label: 'Bots par objectif, peu de joueurs',
        hint: 'Bots ajoutés par objectif accompli',
      },
      survivalBotsMax: {
        label: 'Bots par objectif, serveur plein',
        hint: 'Bots ajoutés par objectif accompli',
      },
      survivalResetLoadout: {
        label: 'Réinitialiser l’équipement en cas d’échec',
        hint: 'Équipement et ravitaillement remis à zéro quand l’équipe échoue',
      },
      survivalDefendDistance: {
        label: 'Distance de défense des bots',
        hint: 'À quelle distance les bots s’approchent avant de défendre',
      },
      survivalBotMinSpawn: {
        label: 'Apparition des bots, distance minimale',
        hint: 'De chaque joueur',
      },
      survivalBotMaxSpawn: {
        label: 'Apparition des bots, distance maximale',
        hint: 'Du joueur le plus proche',
      },
      survivalBotRespawnDistance: {
        label: 'Distance de repositionnement des bots',
        hint: 'Les bots plus loin que cela se rapprochent',
      },
      survivalBotSpawnDelay: {
        label: 'Premiers bots après (s)',
        hint: 'Après le début de la partie',
      },
      survivalBotRespawnDelay: {
        label: 'Intervalle de réapparition des bots (s)',
        hint: 'Entre les réapparitions des bots morts',
      },
      survivalBotReposition: {
        label: 'Intervalle de déplacement des bots perdus (s)',
        hint: 'Entre les déplacements des bots perdus',
      },
      survivalSpecialWaves: {
        label: 'Vagues spéciales',
        hint: 'Vagues avec des ennemis spéciaux',
      },
      survivalSpecialFrequency: {
        label: 'Vague spéciale toutes les N vagues',
        hint: 'Fréquence des vagues spéciales',
      },
      survivalWaves: {
        label: 'Vagues de départ',
        hint: 'Vagues de renforts pour chaque équipe',
      },
      survivalBonusWaves: {
        label: 'Vagues bonus par capture',
        hint: 'Tant que la cache de l’équipe est intacte',
      },
      outpostInitialPrepare: {
        label: 'Préparation au départ (s)',
        hint: 'Avant la première vague',
      },
      outpostPrepare: {
        label: 'Préparation entre les vagues (s)',
        hint: 'Temps pour se préparer',
      },
      outpostWaveSupply: {
        label: 'Ravitaillement par vague survécue',
        hint: 'Donné à chaque joueur',
      },
      outpostNumWaves: {
        label: 'Vagues à survivre',
        hint: 'Vagues auxquelles les joueurs doivent survivre',
      },
      outpostDeductWave: {
        label: 'Perdre une vague au repli',
        hint: 'Une vague est retirée après le repli',
      },
      outpostResetWaves: {
        label: 'Remettre les vagues à zéro au repli',
        hint: 'Le compte des vagues repart après le repli',
      },
      outpostForceRespawn: {
        label: 'Faire réapparaître tout le monde au repli',
        hint: 'Y compris les joueurs encore en vie',
      },
      outpostRetreatOnElimination: {
        label: 'Se replier en cas d’élimination',
        hint: 'Se replier au lieu de terminer la manche',
      },
      outpostEliminationDelay: {
        label: 'Délai après l’élimination (s)',
        hint: 'Avant que l’équipe réapparaisse plus en arrière',
      },
      outpostRetreatFinal: {
        label: 'Se replier à la dernière vague',
        hint: 'Se replier au lieu de perdre la partie',
      },
      outpostDefendTimer: {
        label: 'Durée d’une vague d’attaque (s)',
        hint: 'Durée de chaque vague d’attaque',
      },
      outpostFinalDefendTimer: {
        label: 'Durée de la vague finale (s)',
        hint: 'Durée de la dernière vague',
      },
      outpostRetreatTimer: {
        label: 'Temps pour se replier (s)',
        hint: 'Quand les bots capturent un point',
      },
      outpostBotsMinObjective: {
        label: 'Bots par objectif en plus, peu de joueurs',
        hint: 'Par objectif actif supplémentaire',
      },
      outpostBotsMaxObjective: {
        label: 'Bots par objectif en plus, serveur plein',
        hint: 'Par objectif actif supplémentaire',
      },
      outpostBotsMinWave: {
        label: 'Bots par vague, peu de joueurs',
        hint: 'Ajoutés par vague accomplie',
      },
      outpostBotsMaxWave: {
        label: 'Bots par vague, serveur plein',
        hint: 'Ajoutés par vague accomplie',
      },
      outpostBotDprFirst: {
        label: 'Réapparition des bots, premier objectif',
        hint: 'Part des bots morts avant leur retour',
      },
      outpostBotDprFinal: {
        label: 'Réapparition des bots, objectif final',
        hint: 'Part des bots morts avant leur retour',
      },
      outpostBotDprMinTime: {
        label: 'Réapparition des bots : temps restant minimum (s)',
        hint: 'Temps de manche nécessaire pour continuer à réapparaître',
      },
      outpostSpecialWaves: {
        label: 'Vagues spéciales',
        hint: 'Vagues avec des ennemis spéciaux',
      },
      outpostSpecialFrequency: {
        label: 'Vague spéciale toutes les N vagues',
        hint: 'Fréquence des vagues spéciales',
      },
      outpostResetLoadout: {
        label: 'Réinitialiser l’équipement en cas d’échec',
        hint: 'Équipement et ravitaillement remis à zéro quand l’équipe échoue',
      },
      ambushVipRespawn: {
        label: 'Fenêtre de réapparition du VIP (s)',
        hint: 'Si le VIP part après le début de la manche',
      },
      defusalResetTimer: {
        label: 'Relancer la minuterie à la capture',
        hint: 'Quand un objectif est capturé',
      },
      defusalRoundExtension: {
        label: 'Prolongation de la manche (s)',
        hint: 'Ajoutée à la minuterie de la manche',
      },
      defusalDetonationTime: {
        label: 'Temps avant détonation (s)',
        hint: '-1 = par défaut du jeu',
      },
      defusalAttackersRespawn: {
        label: 'Délai de réapparition des attaquants (s)',
        hint: 'Avant le retour des attaquants',
      },
      defusalDefendersRespawn: {
        label: 'Délai de réapparition des défenseurs (s)',
        hint: 'Avant le retour des défenseurs',
      },
      defusalRigging: {
        label: 'Temps pour poser (s)',
        hint: 'Pour poser la charge sur un objectif',
      },
      defusalDefusing: {
        label: 'Temps pour désamorcer (s)',
        hint: 'Pour désamorcer un objectif',
      },
      headshotMelee: {
        label: 'Headshots Only : corps à corps aussi',
        hint: 'Le corps à corps doit aussi toucher la tête',
      },
      hotPotatoHeadshots: {
        label: 'Hot Potato : pas sur tir à la tête',
        hint: 'Pas de grenade en cas de mort par tir à la tête',
      },
      hotPotatoBotsOnly: {
        label: 'Hot Potato : bots seulement',
        hint: 'Seuls les bots lâchent des grenades',
      },
      vampirismFriendlyFire: {
        label: 'Vampirism : compter le tir allié',
        hint: 'Les dégâts aux coéquipiers soignent aussi',
      },
      vampirismMaxHealth: {
        label: 'Vampirism : santé maximale',
        hint: 'Santé maximale qui peut être gagnée',
      },
    },
  },
  servers: {
    label: 'Serveur',
    all: 'Tous les serveurs',
    title: 'Serveurs',
    subtitle:
      'Tous les serveurs de ce PC. Ils peuvent tourner en même temps ; celui affiché est celui que les autres écrans modifient.',
    start: 'Démarrer',
    stop: 'Arrêter',
    show: 'Afficher',
    shown: 'Affiché',
    add: 'Nouveau serveur',
    port: 'Port {port}',
    external: 'démarré hors de l’app',
    conflict:
      'Le port {port} est aussi utilisé par {server} : ils ne peuvent pas tourner en même temps.',
    conflictsText:
      'Certains ports de ce serveur sont déjà utilisés : par un autre serveur de l’app ou par un autre programme sur ce PC. Le serveur ne peut pas tourner tant qu’un port est pris.',
    conflictLine: '{field} {port} : aussi utilisé par {server}',
    conflictOther: '{field} {port} : utilisé par un autre programme sur ce PC',
    freePorts: 'Utiliser des ports libres',
    freePortsHint:
      'Remplit des ports de jeu, de requête et RCON qu’aucun autre serveur n’utilise. Enregistrez, et donnez le nouveau port aux joueurs.',
    pick: 'Sélectionner {name}',
    selectAll: 'Tout sélectionner',
    pickHint:
      'Cochez des serveurs pour les démarrer ou les arrêter ensemble avec le bouton principal ci-dessous.',
  },
  profiles: {
    label: 'Serveur',
    saveFirst: 'Enregistrez ou annulez les modifications avant de choisir un autre serveur.',
    new: 'Nouveau serveur',
    rename: 'Renommer',
    switchHint:
      'Chaque serveur a ses propres réglages, mots de passe et ports, et peut tourner en même temps que les autres. Le compte mod.io et les mods sont partagés.',
    namePlaceholder: 'Exemple : Coop, Versus',
    copyCurrent: 'Copier le serveur actuel',
    newHint:
      'Le nouveau serveur reçoit des ports libres et ses propres fichiers dans le dossier du serveur. Une copie ne reprend pas les jetons GSLT et GameStats : chaque serveur a besoin des siens.',
    create: 'Créer',
    delete: 'Supprimer le serveur',
    deleteRunning: 'Arrêtez le serveur avant de le supprimer.',
    deleteYes: 'Supprimer',
  },
  players: {
    title: 'Joueurs',
    load: 'Afficher les joueurs',
    reload: 'Actualiser',
    empty: 'Personne sur le serveur.',
    name: 'Nom',
    score: 'Score',
    actions: 'Actions',
    bot: 'bot',
    showBots: 'Afficher les {n} bots',
    hideBots: 'Masquer les {n} bots',
    noHumans: 'Aucun joueur, seulement des bots.',
    kick: 'Expulser',
    ban: 'Bannir',
    confirmKick: 'Expulser {name} ?',
    confirmBan: 'Bannir {name} ?',
    duration: 'Durée',
    reason: 'Raison (facultative)',
    confirmYes: 'Confirmer',
    kicked: '{name} a été expulsé.',
    banned: '{name} a été banni.',
    unbanned: 'Bannissement retiré.',
    bans: 'Bannis',
    noBans: 'Aucun bannissement.',
    unban: 'Retirer le bannissement',
    permanent: 'Permanent',
    days: '{n} jour(s)',
    minutes: '{n} minutes',
    sayPlaceholder: 'Message à tout le monde sur le serveur',
    say: 'Envoyer',
    said: 'Message envoyé.',
  },
  automation: {
    restartTitle: 'Redémarrage automatique',
    daily: 'Redémarrer chaque jour à',
    dailyHint: 'Vide = pas de redémarrage quotidien. Heure de l’ordinateur.',
    next: 'Prochain redémarrage : {when}',
    update: 'Mettre à jour le serveur avec SteamCMD lors du redémarrage quotidien',
    updateHint:
      'Les mises à jour sortent avec les patchs du jeu ; le redémarrage prend quelques minutes de plus.',
    updateNoSteamCmd: 'Définissez d’abord le dossier de SteamCMD dans Installation.',
    warn: 'Avertissement dans le chat avant le redémarrage',
    warnHint: 'Envoyé 5 minutes et 1 minute avant. {minutes} devient le nombre.',
    warnExample: 'Le serveur redémarre dans {minutes} min',
    onCrash: 'Redémarrer le serveur s’il se ferme tout seul',
    onCrashHint: 'Attend 10 secondes. Se met en pause après 3 fois en 30 minutes.',
    appOpen: 'L’automatisation ne fonctionne qu’avec l’app ouverte (elle peut rester réduite).',
    discordTitle: 'Avis Discord',
    discordText:
      'L’app publie dans un salon Discord quand le serveur démarre, s’arrête, se ferme tout seul, ou quand quelqu’un arrive ou part. Vide = cet avis est désactivé.',
    webhook: 'Adresse du webhook',
    webhookHint:
      'Dans Discord : paramètres du salon › Intégrations › Webhooks › Nouveau webhook › Copier l’URL.',
    discord: {
      ready: 'Serveur en ligne',
      stopped: 'Serveur arrêté',
      crashed: 'Serveur fermé tout seul',
      join: 'Joueur arrivé',
      leave: 'Joueur parti',
    },
    discordExample: {
      ready: '🟢 {server} est en ligne sur {map}',
      stopped: '⚪ {server} s’est arrêté',
      crashed: '🔴 {server} s’est fermé tout seul',
      join: '➡️ {name} a rejoint {server}',
      leave: '⬅️ {name} a quitté {server}',
    },
    fillExamples: 'Remplir avec des exemples',
    test: 'Tester',
    testSent: 'Envoyé. Vérifiez le salon.',
    tags: '{server} = nom du serveur, {map} = carte, {name} = joueur. Le test utilise les textes enregistrés.',
  },
  firewall: {
    title: 'Pare-feu Windows',
    notInstalled: 'Installez d’abord le serveur.',
    ok: 'Règles pour le serveur trouvées dans le Pare-feu Windows.',
    text: 'Sans règle, Windows peut bloquer les joueurs, surtout sur les réseaux marqués « Public » (courant avec les programmes VPN).',
    create: 'Créer la règle de pare-feu',
    uac: 'Windows demande une confirmation d’administrateur.',
  },
  validation: {
    reportTitle: 'Écrivez un titre.',
    markupPlain:
      'Le jeu n’affiche pas la mise en forme et montrerait {tag} tel quel. Retirez les balises.',
    rule: 'La valeur de {rule} doit être entre {min} et {max}.',
    ruleBool: 'Choisissez activé ou désactivé pour {rule}.',
    ruleMinMax: 'Le nombre minimum d’ennemis ne peut pas dépasser le maximum.',
    lighting: 'Choisissez jour, nuit ou la valeur par défaut du scénario.',
    lightingNoMap:
      'Cette carte ne permet pas de choisir jour ou nuit depuis l’app. Laissez la valeur par défaut.',
    bindIp: 'Choisissez une adresse IPv4 valide de cet ordinateur.',
    modIdsMax: 'Jusqu’à {max} mods.',
    modListEmpty: 'Tapez au moins un id de mod, ou désactivez la liste de mods.',
    webhook:
      'Collez l’adresse du webhook copiée depuis Discord (elle commence par https://discord.com/api/webhooks/).',
    announcementsMax: 'Jusqu’à {max} messages programmés.',
    announceEvery: 'Choisissez entre {min} et {max} minutes.',
    clock: 'Utilisez le format HH:MM, par exemple 05:00.',
    discordText: 'Jusqu’à {max} caractères, sur une ligne.',
    reason: 'La raison peut avoir jusqu’à {max} caractères, sur une ligne et sans guillemets.',
    netId: 'Ce joueur n’est pas dans la liste. Actualisez la liste et réessayez.',
    banMinutes: 'Choisissez une durée de {max} minutes au plus.',
    profileName: 'Tapez un nom de 1 à 40 caractères.',
    profilesMax: 'Jusqu’à {max} serveurs.',
    motd: 'Le message du jour a jusqu’à {max} caractères et pas de caractères spéciaux.',
    chatMessage: 'Le message a jusqu’à {max} caractères, sur une ligne.',
    chatNeedsRcon: 'Activez RCON dans Mots de passe et jetons : l’app envoie ce message par RCON.',
    scenarioUnknown: 'Cette carte n’est pas dans la liste. Redemandez la liste au serveur.',
    scenarioNotLoaded: 'Le mod de cette carte n’est pas chargé sur le serveur.',
    logKeep: 'Les exécutions à garder doivent être entre {min} et {max}.',
    unknownField: 'Champ inconnu.',
    password:
      'Utilisez 4 à 64 caractères : lettres, chiffres et ! @ # $ % * . _ + - (sans espaces).',
    token:
      'Le jeton n’a que des lettres et des chiffres (sans espaces). Copiez-le à nouveau depuis le site.',
    apiKey: 'La clé d’API a 32 lettres et chiffres.',
    email: 'Cet e-mail ne semble pas valide.',
    emailTypo: 'Vouliez-vous dire {suggestion} ?',
    absolutePath: 'Le dossier doit être un chemin complet.',
    hostnameLength: 'Le nom du serveur doit avoir de 1 à 64 caractères.',
    hostnameQuotes: 'Le nom du serveur ne peut pas contenir de guillemets (").',
    port: 'Les ports vont de 1024 à 65535.',
    portsDistinct: 'Les ports de jeu, de requête et RCON doivent être différents.',
    maxPlayers: 'Les joueurs doivent être entre 1 et 64.',
    map: 'Nom de carte invalide (lettres, chiffres et _ seulement).',
    scenario:
      'Le scénario commence par Scenario_ (exemple : Scenario_Farmhouse_Checkpoint_Security).',
    travelNeedsMods: 'La carte du mod ne fonctionne qu’avec les mods activés.',
    mutator: 'Mutator invalide : {value}.',
    mutatorConflict:
      '{a} et {b} changent le même réglage du jeu, donc l’un annulerait l’autre. N’en gardez qu’un.',
    ip: 'Tapez seulement l’IP, par exemple 203.0.113.10.',
    steamId: 'SteamID64 invalide : {value}. Il a 17 chiffres et commence par 7656119.',
    steamIdNotFound:
      'Aucun SteamID64 trouvé. Collez le nombre à 17 chiffres ou un lien steamcommunity.com/profiles/….',
    adminName: 'Nom de l’administrateur : jusqu’à 40 caractères, une ligne.',
    mapCycleLine: 'Chaque ligne de la rotation des cartes a jusqu’à 200 caractères.',
    mapCycleTooLong: 'La rotation des cartes a jusqu’à 500 lignes.',
    modId: 'ID de mod invalide : {value}.',
    code: 'Le code a 5 lettres ou chiffres.',
    backupPassword: 'Le mot de passe de la sauvegarde doit avoir au moins {min} caractères.',
  },
  problems: {
    unknown: {
      title: 'Quelque chose s’est mal passé',
      what: 'L’app a rencontré une erreur qu’elle ne connaît pas.',
      cause: 'C’est peut-être nouveau, après une mise à jour du jeu ou de Windows.',
      solution: [
        'Ouvrez les journaux et regardez les dernières lignes en rouge.',
        'Réessayez. Si cela se répète, redémarrez l’app.',
      ],
    },
    'server-not-installed': {
      title: 'Serveur non installé',
      what: 'InsurgencyServer.exe est introuvable dans le dossier du serveur.',
      cause:
        'L’installation n’a pas encore été faite, ou le dossier choisi n’est pas celui du serveur.',
      solution: [
        'Ouvrez Installation et cliquez sur Installer le serveur.',
        'Si le serveur est installé ailleurs, choisissez ce dossier dans Installation.',
      ],
    },
    'server-dir-invalid': {
      title: 'Dossier invalide',
      what: 'Le dossier choisi ne peut pas être utilisé.',
      cause:
        'Ce n’est pas un chemin complet, c’est la racine d’un disque, ou il est dans un dossier système.',
      solution: [
        'Choisissez un dossier sur un disque avec de la place (environ 25 Go plus les mods), par exemple D:\\Servers\\Sandstorm.',
        'Évitez C:\\Windows, C:\\Program Files et les racines de disque comme D:\\.',
      ],
    },
    'server-already-running': {
      title: 'Le serveur est déjà en marche',
      what: 'Un InsurgencyServer.exe de ce dossier est déjà ouvert.',
      cause: 'Il a été lancé avant, par l’app ou par un fichier .bat.',
      solution: [
        'Utilisez Arrêter le serveur puis Démarrer, ou Redémarrer.',
        'Ne lancez pas deux copies : elles se disputent le même port.',
      ],
    },
    'server-not-running': {
      title: 'Le serveur n’est pas en marche',
      what: 'Cette action a besoin du serveur en marche.',
      cause: 'Le serveur est arrêté.',
      solution: ['Démarrez le serveur et réessayez.'],
    },
    'server-start-failed': {
      title: 'Le serveur ne s’est pas ouvert',
      what: 'Windows n’a pas pu lancer InsurgencyServer.exe.',
      cause: 'Le fichier est peut-être absent, endommagé ou bloqué par l’antivirus.',
      solution: [
        'Dans Installation, cliquez sur Vérifier les fichiers pour que SteamCMD répare l’installation.',
        'Vérifiez que l’antivirus n’a pas mis InsurgencyServer.exe en quarantaine.',
      ],
    },
    'server-crashed': {
      title: 'Le serveur s’est fermé tout seul',
      what: 'Le processus du serveur s’est terminé sans que l’app le demande.',
      cause:
        'En général une erreur fatale du jeu : des mods en conflit, un fichier endommagé ou pas assez de mémoire.',
      solution: [
        'Ouvrez les journaux et cherchez la dernière ligne « Fatal error ».',
        'Si l’erreur nomme un fichier de mod, deux mods contiennent peut-être le même fichier (conflit).',
        'Dans Installation, utilisez Vérifier les fichiers.',
      ],
    },
    'server-stop-failed': {
      title: 'Impossible d’arrêter le serveur',
      what: 'Windows a refusé de terminer le processus du serveur.',
      cause:
        'Le serveur a peut-être été lancé en administrateur, ou il était déjà en train de se fermer.',
      solution: [
        'Attendez quelques secondes et réessayez.',
        'Si cela continue, fermez InsurgencyServer.exe dans le Gestionnaire des tâches.',
      ],
    },
    'ports-shared': {
      title: 'Port utilisé par un autre serveur',
      what: 'Le {portName} ({port}) de ce serveur est aussi utilisé par le serveur « {server} », qui est en marche.',
      cause:
        'Deux serveurs sur le même PC ne peuvent pas utiliser le même port de jeu, de requête ou RCON.',
      solution: [
        'Arrêtez d’abord « {server} ».',
        'Ou, dans Serveur › Général, cliquez sur « Utiliser des ports libres », enregistrez, et donnez le nouveau port aux joueurs.',
      ],
    },
    'gslt-shared': {
      title: 'Jeton GSLT déjà utilisé',
      what: 'Le serveur « {server} » tourne avec le même jeton GSLT.',
      cause: 'Steam accepte chaque jeton GSLT sur un seul serveur à la fois.',
      solution: [
        'Créez un autre jeton sur la page Steam (Serveur › Mots de passe et jetons › Comment l’obtenir ?) et enregistrez-le dans ce serveur.',
        'Ou arrêtez d’abord « {server} ».',
      ],
    },
    'others-running': {
      title: 'D’autres serveurs sont en marche',
      what: 'Cela demande que les autres serveurs soient arrêtés : {servers}.',
      cause:
        'Les serveurs partagent le dossier d’installation ainsi que le compte et les mods mod.io. Les changer pendant qu’un autre serveur tourne pourrait le casser.',
      solution: ['Arrêtez ces serveurs (Tableau de bord › Serveurs) et réessayez.'],
    },
    'port-taken': {
      title: 'Port utilisé par un autre programme',
      what: 'Le {portName} ({port}) de ce serveur est déjà utilisé par un autre programme sur ce PC.',
      cause:
        'Un seul programme peut utiliser un port. Une base de données ou un autre serveur de jeu l’utilise peut-être.',
      solution: [
        'Dans Serveur, changez le {portName} pour un port qu’aucun programme n’utilise (Utiliser des ports libres dans Serveur › Général), enregistrez et redémarrez.',
        'Ou fermez l’autre programme.',
      ],
    },
    'port-in-use': {
      title: 'Port utilisé',
      what: 'Le serveur n’a pas pu ouvrir son port de jeu ou de requête.',
      cause: 'Un autre programme, ou une autre copie du serveur, utilise le port.',
      solution: [
        'Arrêtez l’autre copie du serveur, s’il y en a une.',
        'Ou changez le port dans Serveur › Général (par exemple 27103) et prévenez les joueurs.',
      ],
    },
    'mod-conflict': {
      title: 'Mods en conflit',
      what: 'Le serveur s’est fermé avec « Serial size mismatch » ou « Corrupt data found » pendant le chargement de la carte.',
      cause:
        'Deux mods contiennent le même fichier du jeu dans des versions différentes, et l’un écrase l’autre. Déjà vu : Containment avec Old World ou Containment Storm.',
      solution: [
        'Cherchez plus haut le fichier nommé dans l’erreur et le mod qui l’a, ou utilisez Mods › Mods à problèmes.',
        'Désabonnez-vous de ce mod sur mod.io (compte du serveur) et redémarrez.',
      ],
    },
    'modio-code-invalid': {
      title: 'Code mod.io invalide',
      what: 'mod.io a répondu 401 « Invalid security code ».',
      cause:
        'Le code à 5 caractères ne fonctionne qu’une fois, pendant peu de temps, et seulement avec la même clé d’API mod.io qui l’a demandé. Celui-ci a été utilisé, a expiré, ou a été demandé avec une autre clé (les versions avant 0.2.5 utilisaient la clé saisie dans Mods).',
      solution: ['Dans Mods, demandez un nouveau code par e-mail et autorisez juste après.'],
    },
    'modio-not-authorized': {
      title: 'Serveur non autorisé sur mod.io',
      what: 'Le serveur n’a pas de session mod.io valide.',
      cause: 'Il n’a jamais été autorisé sur ce PC, ou l’autorisation a expiré.',
      solution: [
        'Dans Mods, tapez l’e-mail du compte du serveur et envoyez le code.',
        'Tapez le code reçu et cliquez sur Autoriser.',
      ],
    },
    'modio-request-failed': {
      title: 'mod.io n’a pas répondu comme prévu',
      what: 'La requête à l’API mod.io a échoué.',
      cause: 'Pas d’internet, mod.io est en panne, ou trop de requêtes.',
      solution: [
        'Vérifiez internet et réessayez dans quelques minutes.',
        'Consultez la page d’état de mod.io.',
      ],
    },
    'modio-email-invalid': {
      title: 'E-mail invalide',
      what: 'L’e-mail ne semble pas valide.',
      cause: 'Une faute de frappe (par exemple « gamil.com » au lieu de « gmail.com »).',
      solution: ['Vérifiez l’e-mail du compte mod.io du serveur et réessayez.'],
    },
    'modio-no-api-key': {
      title: 'Clé d’API mod.io manquante',
      what: 'Demander le code nécessite une clé d’API mod.io.',
      cause: 'Pas encore de clé dans le coffre.',
      solution: [
        'Dans Mods, cliquez sur « Chercher dans les journaux du serveur ».',
        'Ou créez une clé sur mod.io (API access) et collez-la.',
      ],
    },
    'steamcmd-download': {
      title: 'Impossible de télécharger SteamCMD',
      what: 'Le téléchargement de SteamCMD ne s’est pas terminé.',
      cause: 'Pas d’internet, serveurs de Valve instables, ou l’antivirus a bloqué le fichier.',
      solution: [
        'Vérifiez internet et réessayez.',
        'Si vous avez déjà SteamCMD dans un autre dossier, choisissez-le dans Installation.',
      ],
    },
    'steamcmd-signature': {
      title: 'Signature de SteamCMD non valide',
      what: 'steamcmd.exe n’a pas la signature numérique attendue de Valve, donc il n’a pas été lancé.',
      cause: 'Le fichier a peut-être été modifié en route ou est endommagé.',
      solution: [
        'Cliquez sur Télécharger SteamCMD pour le retélécharger.',
        'Si cela se répète, analysez le PC avec l’antivirus.',
      ],
    },
    'steamcmd-failed': {
      title: 'SteamCMD n’a pas pu installer',
      what: 'SteamCMD s’est terminé avec une erreur.',
      cause:
        'Courant : « Missing configuration » (temporaire), « Disk write failure » (dossier sans permission ou antivirus), « No subscription » (mauvaise app).',
      solution: [
        'Réessayez : « Missing configuration » passe en général la deuxième fois.',
        'Vérifiez l’espace disque libre et que le dossier n’est pas protégé.',
      ],
    },
    'folders-nested': {
      title: 'Dossier de SteamCMD dans le dossier du serveur',
      what: 'SteamCMD n’installe pas le serveur dans un dossier qui contient SteamCMD lui-même. Il l’installe à la place dans son propre dossier (steamapps\\common), donc l’app ne trouve pas le serveur.',
      cause:
        'Le dossier de SteamCMD est dans le dossier du serveur, ou le dossier du serveur est dans celui de SteamCMD.',
      solution: [
        'Gardez les deux dossiers côte à côte, par exemple D:\\Servers\\Sandstorm pour le serveur et D:\\Servers\\steamcmd pour SteamCMD.',
        'Dans Installation, choisissez à nouveau les dossiers et cliquez sur Installer le serveur.',
        'Si SteamCMD a déjà téléchargé le serveur dans son propre dossier (steamcmd\\steamapps\\common\\sandstorm_server), vous pouvez supprimer ce dossier pour libérer environ 5 Go.',
      ],
    },
    'disk-full': {
      title: 'Disque plein',
      what: 'Il n’y a pas assez d’espace libre sur le disque.',
      cause:
        'Le serveur a besoin d’environ 25 Go, et les mods de cartes peuvent dépasser 5 Go chacun.',
      solution: ['Libérez de l’espace ou choisissez un dossier sur un autre disque.'],
    },
    'no-internet': {
      title: 'Pas de connexion',
      what: 'L’app n’a pas pu joindre internet.',
      cause: 'Réseau déconnecté, pare-feu qui bloque l’app, ou le site est en panne.',
      solution: ['Vérifiez la connexion et réessayez.'],
    },
    'invalid-field': {
      title: 'Information invalide',
      what: 'Un champ a une valeur que le serveur n’accepte pas.',
      cause: 'Voir le message à côté du champ.',
      solution: ['Corrigez le champ et enregistrez à nouveau.'],
    },
    'vault-unavailable': {
      title: 'Coffre des mots de passe indisponible',
      what: 'L’app n’a pas pu ouvrir le coffre où elle garde les mots de passe et les jetons.',
      cause:
        'Le coffre a été créé par un autre utilisateur Windows ou sur un autre PC (le chiffrement de Windows ne s’ouvre que pour celui qui l’a créé).',
      solution: [
        'Sur un nouveau PC, utilisez Sauvegarde › Restaurer avec le fichier de sauvegarde et son mot de passe.',
        'Ou saisissez à nouveau les mots de passe et jetons dans Serveur › Mots de passe et jetons.',
      ],
    },
    'backup-password': {
      title: 'Mauvais mot de passe de sauvegarde',
      what: 'La sauvegarde ne s’est pas ouverte avec ce mot de passe.',
      cause: 'Le mot de passe est faux. Sans le bon, la sauvegarde ne peut pas être ouverte.',
      solution: ['Vérifiez les majuscules et minuscules et le Verr. Maj, puis réessayez.'],
    },
    'backup-corrupt': {
      title: 'Fichier de sauvegarde invalide',
      what: 'Le fichier n’est pas une sauvegarde de cette app, ou il est endommagé.',
      cause:
        'Le fichier a été modifié, coupé pendant la copie, ou appartient à un autre programme.',
      solution: ['Copiez à nouveau le fichier depuis la source et réessayez.'],
    },
    'backup-write': {
      title: 'Impossible d’enregistrer la sauvegarde',
      what: 'Le fichier de sauvegarde n’a pas pu être écrit.',
      cause: 'Dossier sans permission, disque plein, ou la clé USB a été retirée.',
      solution: ['Choisissez un autre dossier et réessayez.'],
    },
    'config-write': {
      title: 'Impossible d’enregistrer la configuration',
      what: 'Un fichier de configuration du serveur n’a pas pu être écrit.',
      cause: 'Le serveur a peut-être le fichier ouvert, ou le dossier est protégé.',
      solution: [
        'Arrêtez le serveur et enregistrez à nouveau.',
        'Vérifiez les permissions du dossier du serveur.',
      ],
    },
    busy: {
      title: 'Attendez la tâche en cours',
      what: 'Une autre tâche est encore en cours.',
      cause:
        'L’installation, la sauvegarde et le démarrage du serveur ne peuvent pas se faire en même temps.',
      solution: ['Attendez qu’elle se termine ou annulez-la.'],
    },
    canceled: {
      title: 'Annulé',
      what: 'La tâche a été annulée.',
      cause: 'Vous avez cliqué sur Annuler.',
      solution: ['Relancez-la quand vous voulez.'],
    },
    'update-failed': {
      title: 'La mise à jour n’a pas pu être installée',
      what: 'La nouvelle version de l’app n’a pas pu être lancée.',
      cause:
        'L’installateur téléchargé a été supprimé (par exemple par l’antivirus) ou Windows l’a bloqué.',
      solution: [
        'Fermez et rouvrez l’app : elle retélécharge la nouvelle version.',
        'Ou téléchargez l’installateur depuis la page de téléchargement et lancez-le.',
      ],
    },
    'mods-not-mounted': {
      title: 'Certains mods n’ont pas été chargés',
      what: 'Le serveur a téléchargé de nouveaux mods et n’a pas chargé ceux déjà installés, donc la carte du mod et les mutators peuvent manquer.',
      cause:
        'Quand il y a de nouveaux abonnements, le serveur ne charge que ce qu’il vient de télécharger. Au prochain démarrage, il charge tout.',
      solution: [
        'Cliquez sur Redémarrer. L’app le fait toute seule quand c’est elle qui a lancé le serveur.',
      ],
    },
    'mod-delete': {
      title: 'Impossible de supprimer le mod',
      what: 'L’app n’a pas pu supprimer les fichiers du mod.',
      cause:
        'Un fichier du mod est utilisé (par le serveur ou un autre programme) ou Windows a bloqué le dossier.',
      solution: [
        'Fermez les programmes qui peuvent utiliser le dossier du mod et réessayez.',
        'Si cela échoue encore, ouvrez Journaux pour voir quel fichier a été bloqué.',
      ],
    },
    'log-delete': {
      title: 'Certains journaux n’ont pas pu être supprimés',
      what: 'L’app a supprimé ce qu’elle pouvait, mais certains anciens fichiers de journal sont restés.',
      cause:
        'Le fichier est ouvert dans un autre programme (par exemple un éditeur de texte) ou Windows l’a bloqué.',
      solution: [
        'Fermez les programmes qui peuvent avoir le journal ouvert et réessayez.',
        'Ou ouvrez le dossier des journaux et supprimez-le à la main.',
      ],
    },
    'rcon-off': {
      title: 'RCON est désactivé',
      what: 'L’app change de carte par RCON, et il n’est pas activé.',
      cause: 'RCON est désactivé ou n’a pas de mot de passe dans l’app.',
      solution: [
        'Activez RCON et définissez un mot de passe dans Serveur › Mots de passe et jetons.',
        'Redémarrez le serveur pour qu’il ouvre RCON.',
      ],
    },
    'rcon-failed': {
      title: 'Impossible de communiquer avec le serveur',
      what: 'L’app n’a pas pu se connecter au serveur par RCON.',
      cause:
        'Le serveur a été lancé avant l’activation de RCON, il est encore en chargement, ou un autre programme utilise le port RCON.',
      solution: [
        'Attendez que le serveur soit prêt et réessayez.',
        'Si RCON vient d’être activé, redémarrez le serveur.',
        'Vérifiez le port RCON dans Serveur › Mots de passe et jetons.',
      ],
    },
    'rcon-auth': {
      title: 'Mot de passe RCON refusé',
      what: 'Le serveur n’a pas accepté le mot de passe RCON enregistré dans l’app.',
      cause:
        'Le serveur utilise un autre mot de passe (par exemple celui de Game.ini, ou un mot de passe changé après son démarrage).',
      solution: [
        'Redémarrez le serveur depuis l’app pour qu’il utilise le mot de passe enregistré.',
        'Ou définissez le même mot de passe dans Serveur › Mots de passe et jetons.',
      ],
    },
    'map-change-failed': {
      title: 'Le serveur n’a pas changé de carte',
      what: 'Le serveur a refusé le changement de carte.',
      cause:
        'La carte n’est pas chargée sur le serveur (par exemple une carte de mod dont le mod n’a pas été chargé).',
      solution: [
        'Redemandez la liste au serveur et choisissez une carte dedans.',
        'Pour une carte de mod, vérifiez dans la page Mods que le mod est actif.',
      ],
    },
    'discord-failed': {
      title: 'Le message Discord n’a pas été envoyé',
      what: 'Discord n’a pas accepté le message du webhook.',
      cause: 'Le webhook a été supprimé, l’adresse est fausse ou il n’y a pas d’internet.',
      solution: [
        'Dans Discord, ouvrez les paramètres du salon › Intégrations › Webhooks et copiez à nouveau l’adresse.',
        'Collez-la dans Serveur › Automatisation et cliquez sur Tester.',
      ],
    },
    'firewall-failed': {
      title: 'La règle de pare-feu n’a pas été créée',
      what: 'Windows n’a pas créé la règle pour le serveur.',
      cause:
        'La confirmation d’administrateur a échoué ou un autre programme de sécurité a bloqué le changement.',
      solution: [
        'Cliquez à nouveau sur le bouton et confirmez la fenêtre de Windows.',
        'Ou créez la règle à la main dans Pare-feu Windows Defender › Paramètres avancés › Règles de trafic entrant.',
      ],
    },
    'autostart-failed': {
      title: 'Impossible de modifier le démarrage de Windows',
      what: 'L’app n’a pas pu s’ajouter aux programmes qui s’ouvrent avec Windows, ni s’en retirer.',
      cause: 'Un programme de sécurité ou une stratégie Windows a bloqué le changement.',
      solution: ['Réessayez.', 'Ou utilisez Paramètres Windows › Applications › Démarrage.'],
    },
    'server-update-failed': {
      title: 'Le serveur n’a pas été mis à jour',
      what: 'Le redémarrage quotidien n’a pas pu mettre à jour le serveur avec SteamCMD.',
      cause:
        'Le dossier de SteamCMD n’est pas défini, une autre installation était en cours ou SteamCMD a échoué.',
      solution: [
        'Vérifiez Installation : le dossier de SteamCMD doit être défini.',
        'Mettez à jour une fois à la main dans Installation pour voir l’erreur.',
      ],
    },
    'report-failed': {
      title: 'Impossible de préparer le rapport',
      what: 'L’app n’a pas pu enregistrer le fichier du rapport sur ce PC.',
      cause: 'Le disque est plein ou le dossier de l’app n’est pas accessible en écriture.',
      solution: ['Libérez de l’espace disque et réessayez.'],
    },
    'report-image': {
      title: 'Cette image ne peut pas être utilisée',
      what: 'Le fichier choisi n’a pas été ajouté au rapport.',
      cause: 'Il fait plus de 5 Mo, ou ce n’est pas une image PNG, JPG, GIF ou WebP.',
      solution: ['Choisissez une image plus petite, ou enregistrez la capture en PNG ou JPG.'],
    },
  },
};
