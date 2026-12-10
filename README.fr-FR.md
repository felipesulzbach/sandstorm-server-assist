# Sandstorm Server Assist

[English](README.md) · [Português](README.pt-PT.md) · [Español](README.es-ES.md) · **Français** · [Русский](README.ru.md) · [Українська](README.uk.md)

[![Dernière version](https://img.shields.io/github/v/release/felipesulzbach/sandstorm-server-assist)](https://github.com/felipesulzbach/sandstorm-server-assist/releases/latest)
[![Licence : Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue)](LICENSE)

> Traduction du [README en anglais](README.md). En cas de différence, la version anglaise fait foi.

Une app gratuite pour Windows qui aide à **installer, configurer et faire tourner un serveur dédié
Insurgency: Sandstorm avec des mods mod.io**, sans modifier à la main des fichiers `.bat` et `.ini`.

> Outil communautaire non officiel. Sans lien avec Saber Interactive, New World Interactive, Focus Entertainment, Valve ou mod.io.
> Voir [DISCLAIMER.md](DISCLAIMER.md).

![Tableau de bord avec le serveur en marche](docs/images/dashboard.png)

## Télécharger

Téléchargez la dernière version sur la **[page des versions (Releases)](https://github.com/felipesulzbach/sandstorm-server-assist/releases/latest)** :

- **Installateur** (`…-windows-setup.exe`, recommandé) : s’installe pour votre utilisateur Windows, sans droits
  d’administrateur, et se met à jour tout seul.
- **Portable** (`…-windows-portable.zip`) : décompressez et lancez ; il prévient seulement quand une nouvelle version
  existe.

Windows 10 ou 11 est nécessaire. Windows peut afficher un avertissement SmartScreen car l’app n’a pas de signature de
code : cliquez sur **Informations complémentaires** › **Exécuter quand même**. Chaque version indique le SHA-256 de
ses fichiers.

## Fonctionnalités

- **Configuration pas à pas :** une liste sur le Tableau de bord montre ce qui est prêt et ce qui manque.
- **Installation avec progression :** télécharge SteamCMD (la signature de Valve est vérifiée) et installe ou met à
  jour le serveur, avec la vitesse et le temps restant.
- **Utilisez le serveur que vous avez déjà :** choisissez son dossier et l’app lit ses réglages, en demandant avant
  de changer ce que vous avez saisi.
- **Tous les réglages au même endroit :** nom, ports, joueurs, cartes et rotation, cartes de mods, jour ou nuit,
  mutators (y compris ceux de vos mods), 60 règles du jeu, administrateurs, mots de passe et jetons, avec des guides
  « Comment l’obtenir ? ».
- **Mods mod.io :** autorisez le serveur une fois, suivez le téléchargement de chaque mod, et l’app redémarre une fois
  quand de nouveaux mods l’exigent.
- **Faire tourner :** démarrer et arrêter avec les étapes en direct, changer de carte pendant qu’il tourne, panneau
  des joueurs (expulser, bannir, message), message du jour et messages d’arrivée et de départ.
- **Automatisation :** messages programmés, redémarrage quotidien avec avertissement et mise à jour, redémarrage après
  un plantage, avis Discord, lancement avec Windows.
- **Diagnostic des ports :** vérifie le pare-feu, votre box (UPnP), votre IP publique, le CGNAT et Steam, et explique
  comment confirmer avec un ami.
- **Erreurs expliquées et journaux propres :** chaque erreur connue dit ce qui s’est passé, pourquoi et comment la
  corriger ; les mots de passe et les jetons sont toujours masqués.
- **Secrets protégés et sauvegarde portable :** les secrets sont chiffrés par Windows (DPAPI) ; un seul fichier
  protégé par mot de passe transporte tout vers un autre PC.
- **Retours :** signalez un problème ou proposez une idée depuis l’app, avec le journal et une capture facultative.
- **6 langues et 5 thèmes :** English, Português, Español, Français, Русский, Українська.

## Démarrage rapide

1. Installez l’app et acceptez les conditions d’utilisation.
2. **Installation :** choisissez un dossier pour le serveur (environ 25 Go libres), téléchargez SteamCMD et installez
   le serveur. Si vous avez déjà un serveur, choisissez plutôt son dossier.
3. **Serveur :** définissez le nom, les cartes et les mots de passe. Obtenez un jeton de serveur de jeu Steam (GSLT)
   avec le guide.
4. **Mods :** autorisez le serveur sur mod.io et abonnez-vous à des mods sur le site de mod.io.
5. **Serveur › Réseau :** redirigez les ports de jeu et de requête (UDP) dans votre box, créez la règle du pare-feu et
   lancez **Diagnostiquer les ports**.
6. **Tableau de bord :** cliquez sur **Démarrer le serveur** et partagez la commande pour rejoindre avec vos joueurs.

Le tutoriel complet, avec des images, est dans le **[guide d’utilisation](docs/fr-FR/GUIDE.md)**.

## Captures d’écran

| Installation                                        | Réglages du serveur                                     |
| --------------------------------------------------- | ------------------------------------------------------- |
| ![Installation](docs/images/install.png)            | ![Réglages du serveur](docs/images/server-settings.png) |
| **Diagnostic des ports**                            | **Retours**                                             |
| ![Diagnostic des ports](docs/images/port-check.png) | ![Retours](docs/images/feedback.png)                    |

## Retours et aide

- **Vous avez trouvé un problème ou une idée ?** Dans l’app, ouvrez **Retours** : elle prépare un fichier avec les
  détails et ouvre le formulaire GitHub déjà rempli. Ou
  [ouvrez un ticket (issue)](https://github.com/felipesulzbach/sandstorm-server-assist/issues/new/choose).
- **Problème de sécurité ?** N’ouvrez pas de ticket public : voir [SECURITY.md](SECURITY.md).

## Compiler depuis le code source

Prérequis : Windows 10/11 (WebView2), Go 1.27, Node.js 24 ; NSIS pour l’installateur.

```bash
npm install
npm run dev               # app en mode développement
npm test                  # tests Go, front-end et documentation
npm run build             # desktop/build/bin/sandstorm-server-assist.exe
npm run build:installer   # installateur dans desktop/build/dist
```

Wails 2 (Go, Clean/Hexagonal) + React 19 + Vite. Les règles sont dans le Go (`desktop/internal`) ; les écrans
n’envoient que des ids et des options. La documentation technique est en anglais : [architecture](docs/ARCHITECTURE.md),
[décisions](docs/DECISIONS.md), [publication](docs/RELEASING.md) et [contribuer](CONTRIBUTING.md).

## Traductions

L’app et cette documentation existent en 6 langues. Les textes des écrans sont dans
`desktop/frontend/src/i18n/locales/` (`en-US.ts` est la référence). Les traductions du README et du guide suivent les
fichiers anglais ; en cas de différence, la version anglaise fait foi. L’aide pour les traductions est la bienvenue.

## Crédits

Créé par **Felipe Sulzbach** ([@felipesulzbach](https://github.com/felipesulzbach)), avec l’aide de
[Claude Code](https://claude.com/claude-code) d’Anthropic. Fait pour la communauté d’Insurgency: Sandstorm.

## Licence

[Apache License 2.0](LICENSE). Voir aussi [NOTICE](NOTICE), [DISCLAIMER.md](DISCLAIMER.md), [TERMS.md](TERMS.md) et
[PRIVACY.md](PRIVACY.md).
