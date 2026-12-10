# Guide d’utilisation

[English](../GUIDE.md) · [Português](../pt-PT/GUIDE.md) · [Español](../es-ES/GUIDE.md) · **Français** · [Русский](../ru/GUIDE.md) · [Українська](../uk/GUIDE.md)

> Traduction du [guide en anglais](../GUIDE.md). En cas de différence, la version anglaise fait foi.

Ce guide vous mène de zéro à un serveur Insurgency: Sandstorm en marche avec des mods. Chaque écran de l’app a aussi
de courtes astuces et des guides « Comment l’obtenir ? ».

## 1. Installer l’app

1. Téléchargez l’installateur (`…-windows-setup.exe`) sur la
   [page des versions](https://github.com/felipesulzbach/sandstorm-server-assist/releases/latest).
2. Lancez-le. Il s’installe pour votre utilisateur Windows et ne demande pas de droits d’administrateur. Si
   SmartScreen vous avertit, cliquez sur **Informations complémentaires** › **Exécuter quand même**.
3. Ouvrez l’app, choisissez votre langue et acceptez les conditions d’utilisation et l’avis de confidentialité.

L’app cherche toute seule les nouvelles versions et n’installe que des mises à jour signées par le projet.

La barre en haut de la fenêtre affiche toujours la version de l’app et sa date de sortie ; cliquez dessus pour ouvrir
**À propos**, où **Liens utiles** contient aussi la page officielle du jeu, les boutiques Steam et Epic et mod.io.

## 2. Installer le serveur

![Écran d’installation](../images/install.png)

1. Ouvrez **Installation** et choisissez le **Dossier du serveur**. Il faut environ 25 Go libres, plus les mods.
   Évitez les dossiers système comme `C:\Program Files`.
2. Cliquez sur **Télécharger SteamCMD**. L’app vérifie la signature numérique de Valve avant de le lancer. Une fois
   téléchargé, le bouton devient **Vérifier SteamCMD** : SteamCMD se met à jour tout seul chaque fois que l’app
   l’utilise.
3. Cliquez sur **Installer le serveur** et suivez la progression. Plus tard, **Rechercher des mises à jour** le met
   à jour, et **Vérifier les fichiers** répare une installation abîmée.

**Vous avez déjà un serveur ?** Choisissez plutôt son dossier. L’app lit les réglages qu’il a utilisés la dernière
fois (dans son journal et ses fichiers de configuration) et remplit les champs. Quand une valeur de l’app diffère de
celle du serveur, elle demande laquelle garder.

**Vous recommencez ?** Si vous avez déplacé ou supprimé le dossier du serveur, ou en avez choisi un nouveau, l’app
propose **Repartir de zéro** pour effacer les réglages de l’ancien serveur (vous choisissez si les mots de passe
partent aussi).

Quand une nouvelle version du serveur dédié sort, un avis apparaît en haut de la fenêtre, à côté de **?**.
Cliquez dessus pour ouvrir **Installation**, arrêtez les serveurs et cliquez sur **Rechercher des mises à jour**.
L’app interroge Steam à son ouverture puis toutes les 6 heures.

## 3. Configurer le serveur

![Réglages du serveur](../images/server-settings.png)

Ouvrez **Serveur**. Les onglets sont :

- **Général :** nom du serveur, nombre maximum de joueurs et ports.
- **Cartes :** carte de départ, carte du mod (la carte que le serveur ouvre après avoir chargé les mods), rotation
  des cartes, jour ou nuit, et mutators (l’app trouve les mutators de vos mods installés).
  Si le serveur refuse un mutator, le Tableau de bord et cette liste disent lequel.
  Un mod de mutator que le serveur ne peut pas encore utiliser est listé sous les mutators des mods, avec la raison :
  abonné avec votre compte de joueur (le serveur ne charge que les mods de son propre compte mod.io) ou pas encore
  téléchargé.
  Les mutators du jeu qui changent le même réglage (comme All You Can Eat et Strapped, qui touchent tous deux aux
  points de ravitaillement de départ) s’annulent entre eux, donc quand l’un est activé les autres sont désactivés.
  La rotation est affichée par carte : **Ajouter une carte** choisit une carte du jeu ou d’un mod et ses scénarios,
  chaque carte a des boutons pour ajouter un scénario, le monter, le descendre ou le retirer, et chaque scénario se
  joue de jour ou de nuit (cochez les deux pour jouer une carte de jour puis à nouveau de nuit). Le fichier
  MapCycle.txt garde un scénario par ligne ; **Modifier en texte** reste là pour tout le reste.
  Un nouveau serveur commence avec la rotation par défaut des cartes du jeu, dans le mode de la carte de départ ;
  **Utiliser la rotation par défaut** la remplit à nouveau à tout moment. Seuls les mods du compte mod.io du serveur
  sont listés.
- **Règles du jeu :** bots et difficulté, minuteries, tir allié, chat et voix, votes, chaque mode de jeu et les
  options de certains mutators. Laissez désactivé pour garder les fichiers tels quels.
  Si le serveur définit déjà des règles, l’onglet propose **Utiliser les règles du serveur**.
- **Administrateurs :** le SteamID64 de chaque administrateur (le guide montre comment le trouver).
- **Mots de passe et jetons :** mot de passe pour rejoindre, mot de passe RCON, jeton de serveur de jeu Steam (GSLT)
  et jeton GameStats. Ils sont gardés dans un coffre chiffré par Windows, jamais dans les fichiers du serveur.
- **Réseau :** ports, IP utilisée par les joueurs, règle du pare-feu et diagnostic des ports (section 5).
- **Messages :** message du jour (écran de chargement) et messages dans le chat quand un joueur arrive ou part.
- **Automatisation :** messages programmés, redémarrage quotidien, redémarrage après un plantage et avis Discord.

Dans **Règles du jeu**, chaque règle affiche son nom et, entre parenthèses, sa clé dans Game.ini ou Engine.ini (par
exemple `AIDifficulty`) ; la recherche trouve une règle par l’un ou l’autre. La liste des mutators a aussi une
recherche. Dans la rotation, chaque carte est repliée au départ : cliquez sur son nom pour voir ses modes de jeu, ou
sur **Tout déplier**.

Cliquez sur **Enregistrer** après avoir modifié un onglet. Changer d’onglet garde les modifications. Tant que
quelque chose n’est pas enregistré, une barre en bas de la page garde **Enregistrer** et **Annuler les
modifications** à portée de main, et quitter la page, choisir un autre serveur ou fermer l’app demande d’abord :
**Continuer à modifier**, **Partir sans enregistrer** ou **Enregistrer et partir**.

## 4. Ajouter des mods

![Écran des mods](../images/mods.png)

Le serveur télécharge les mods auxquels son compte mod.io est abonné.

1. Ouvrez **Mods**. Utilisez un compte mod.io réservé au serveur, pas votre compte personnel. Tapez son e-mail et
   cliquez sur **Envoyer le code par e-mail**. L’app utilise la clé mod.io du jeu lui-même, lue dans le serveur
   installé ; vous n’avez pas besoin de votre propre clé.
2. Tapez le code à 5 caractères et cliquez sur **Autoriser**. Le serveur est autorisé une seule fois ; l’app revient
   d’elle-même au mode normal.
3. Abonnez-vous à des mods sur le [site de mod.io](https://mod.io/g/insurgencysandstorm) avec ce compte. La liste
   montre chaque mod et son téléchargement quand le serveur démarre.
   Les mods pas encore téléchargés apparaissent au-dessus de la liste : **Télécharger maintenant** démarre le serveur
   (ou le redémarre, après confirmation) pour qu’il les télécharge.
   Abonné à d’autres mods plus tard ? Cliquez sur **Chercher de nouveaux mods** : l’app relit les abonnements et
   les nouveaux mods se téléchargent tout de suite (le serveur démarre, ou redémarre après confirmation). La
   recherche est possible une fois toutes les 30 secondes.

Pour démarrer sur une carte de mod, choisissez-la dans **Serveur › Cartes** (**Nom de la carte du mod** et
**Scénario de la carte du mod**).

Un mod semble cassé ou vous voulez une copie neuve ? Cliquez sur la corbeille à côté. **Supprimer et retélécharger**
arrête et redémarre le serveur pour vous ; **Supprimer seulement** (serveur arrêté) laisse le téléchargement pour le
prochain démarrage.

## 5. Ouvrir les ports

Les joueurs sur internet atteignent votre serveur par deux ports **UDP** : le **port de jeu** et le **port de
requête** (affichés dans **Serveur › Réseau**).

1. Dans la page de votre box, redirigez les deux ports (UDP) vers ce PC. Si vous jouez plutôt via un programme VPN,
   sautez cette étape et partagez l’adresse VPN.
2. Dans **Serveur › Réseau**, cliquez sur **Créer la règle de pare-feu**. Windows demande une confirmation
   d’administrateur.
3. **Ne redirigez jamais le port RCON.** Il doit rester fermé à internet.

![Diagnostic des ports](../images/port-check.png)

Cliquez ensuite sur **Diagnostiquer les ports**, de préférence avec le serveur en marche. L’app vérifie depuis ce
PC :

- si le serveur répond sur le port de requête ;
- les règles du Pare-feu Windows ;
- les redirections de ports de votre box (si elle autorise l’UPnP) ;
- votre IP publique, et si votre fournisseur utilise le CGNAT (dans ce cas la redirection de ports ne peut pas
  fonctionner) ;
- si le serveur répond via votre IP publique, et si Steam le liste.

### Tester avec un ami

Un PC ne peut pas prouver que ses propres ports sont ouverts depuis internet. Avec le serveur en marche, demandez à
un ami sur un autre réseau de :

1. Ouvrir Steam › **Affichage** › **Serveurs de jeu** › **Favoris**.
2. Cliquer sur **Ajouter un serveur** (+), taper `votre-IP-publique:port-de-requête` et cliquer sur **Trouver des
   jeux à cette adresse**.
3. Si votre serveur apparaît avec son nom et sa carte, les ports sont ouverts.

Astuces : ne testez pas depuis un PC de votre propre réseau (la plupart des box le bloquent) ; les données mobiles
comptent comme un autre réseau ; les sites qui « vérifient les ports » testent en général seulement le TCP, et le jeu
utilise l’UDP.

## 6. Démarrer le serveur

![Tableau de bord](../images/dashboard.png)

1. Ouvrez le **Tableau de bord** et cliquez sur **Démarrer le serveur**.
2. Suivez les étapes : processus lancé, mod.io connecté, mods activés, carte chargée, prêt à jouer.
3. Partagez avec vos joueurs la commande pour rejoindre affichée sur le Tableau de bord.

Le serveur de jeu continue de tourner si vous fermez l’app. Quand vous rouvrez l’app, elle retrouve le serveur et le
suit.

Pendant qu’il tourne, vous pouvez **changer de carte**, ouvrir le **panneau des joueurs** (expulser, bannir, envoyer
un message à tous) et lire les **Journaux** (le tiroir en bas ; les mots de passe et les jetons sont masqués).

### Plusieurs serveurs

Vous pouvez faire tourner plus d’un serveur sur le même PC, à partir de la même installation du serveur.

1. Dans **Serveur**, cliquez sur **Nouveau serveur** (cochez **Copier le serveur actuel** pour partir de ses
   réglages). Le nouveau serveur reçoit des ports libres et ses propres fichiers de configuration et journaux.
2. Le sélecteur en haut choisit quel serveur le Tableau de bord, Serveur, Mods et Journaux affichent. Vous pouvez
   changer pendant que des serveurs tournent.
3. La liste **Serveurs** du Tableau de bord démarre et arrête chacun d’eux. Cochez-en plusieurs (ou **Tout
   sélectionner**) et cliquez sur **Démarrer les serveurs**, **Arrêter les serveurs** ou **Redémarrer les serveurs**
   pour agir sur tous à la fois.

Chaque serveur a ses propres mots de passe, son jeton GSLT (Steam n’accepte un jeton que sur un serveur à la fois) et
son webhook Discord. Le compte mod.io et les mods téléchargés sont partagés : un serveur qui utilise des mods attend
pendant qu’un autre démarre ou charge des mods. Ouvrez aussi les nouveaux ports sur la box (section 5).

## 7. Sauvegarde

Ouvrez **Sauvegarde** pour créer un seul fichier, protégé par un mot de passe, avec vos réglages, vos secrets et les
fichiers de configuration du serveur. Utilisez-le pour déplacer le serveur vers un autre PC : là-bas, **Ouvrir la
sauvegarde**, tapez le mot de passe et choisissez le dossier du serveur. Sans le mot de passe, la sauvegarde ne peut
pas être ouverte.

## 8. Problèmes et retours

- Chaque erreur connue montre **ce qui s’est passé**, la **cause possible** et **comment la corriger**.
- Ouvrez le tiroir **Journaux** pour voir ce que fait le serveur.
- **Mods › Mods à problèmes** liste les mods qui contiennent les mêmes fichiers du jeu dans des versions
  différentes, et trouve le mod d’un message de plantage : collez l’erreur qu’un joueur a reçue (par exemple
  « Serial size mismatch ») et l’app nomme le mod.

![Retours](../images/feedback.png)

Pour signaler un problème ou suggérer une amélioration, ouvrez **Retours** :

1. Choisissez **Signaler un problème** ou **Suggérer une amélioration**.
2. Tapez un titre (obligatoire). La description est facultative ; gardez **Inclure le journal de l’app** coché et
   ajoutez une capture d’écran si vous voulez (jusqu’à 5 Mo).
3. Cliquez sur **Préparer et ouvrir GitHub**. L’app enregistre un `.zip` sur votre PC et ouvre le formulaire GitHub
   déjà rempli.
4. Faites glisser le `.zip` dans le formulaire et cliquez sur **Create**. Il vous faut un compte GitHub gratuit.

L’app n’envoie rien d’elle-même. Dans le journal, les mots de passe, les jetons, les adresses IP et les SteamID sont
masqués.
