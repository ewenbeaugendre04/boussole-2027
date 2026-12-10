# Publicités (AdMob) — à faire sur Mac avec Xcode

Le code est prêt mais **éteint**. Swift Playgrounds ne sait pas importer le paquet de Google (bibliothèque déjà compilée) :
sans lui, l'appli se compile et tourne normalement, sans pub. Tout le code pub est protégé par `#if canImport(GoogleMobileAds)`.

## Ce qui est déjà en place
- `ReglagesPubs.swift` : interrupteur `actives`, mode test, identifiants.
- `Consentement.swift` : question d'âge (15 ans), fenêtre d'accord RGPD de Google (UMP), demande de suivi d'Apple (ATT), puis démarrage des pubs.
  Avant 15 ans : pubs non personnalisées, ni fenêtre d'accord ni demande de suivi. Refuser ne bloque jamais le jeu.
- `BannierePub.swift` : bannière adaptative **sous** le jeu (elle ne recouvre pas le plateau).
- `App.swift` : place la bannière et la question d'âge.
- Menu du jeu : lien « Mes choix publicitaires » (visible seulement dans l'appli quand les pubs sont actives) pour changer d'avis.

## Étapes le jour J (sur Mac)
1. **Compte AdMob** (admob.google.com) : créer l'appli iOS, puis un bloc d'annonces « Bannière ».
   - Noter l'identifiant de l'appli (`ca-app-pub-…~…`) et celui du bloc (`ca-app-pub-…/…`).
   - Dans « Confidentialité et messages » : créer le message RGPD (Europe) et le message IDFA (iOS).
   - Dans « Contrôle des annonces » : **bloquer les catégories sensibles « Politique »** (règlement européen 2024/900 sur la publicité politique, et neutralité du jeu), ainsi que jeux d'argent, rencontres, etc.
2. **Xcode** : ouvrir `Boussole2027.swiftpm`. Si Xcode refuse d'ajouter un paquet ou une clé Info.plist à ce format,
   créer un projet « App » SwiftUI, y glisser `App.swift`, `JeuView.swift`, `FichiersDuJeu.swift`, le dossier `Pubs` (code seulement),
   le dossier `web` (en « Create folder references », dossier bleu) et `Assets.xcassets`.
3. **Paquets** : File › Add Package Dependencies…
   - `https://github.com/googleads/swift-package-manager-google-mobile-ads.git` (Up to Next Major)
   - `https://github.com/googleads/swift-package-manager-google-user-messaging-platform.git`
4. **Info.plist** : recopier les clés de `Pubs/Info-pubs.plist` (garder l'identifiant de test pour les essais) et compléter la liste SKAdNetwork depuis la page de Google.
5. **Essais** : `ReglagesPubs.actives = true`, `modeTest = true`. Vérifier : question d'âge, fenêtre RGPD, fenêtre Apple, bannière « Test Ad ».
   Pour revoir la question d'âge : supprimer l'appli du téléphone.
6. **Publication** : remplacer les identifiants de test par les vrais (Info.plist + `banniereReelle`), `modeTest = false`.
7. **App Store Connect** :
   - « Confidentialité de l'app » : déclarer les données collectées par le SDK Google (identifiants d'appareil, données d'usage, publicité, éventuellement suivi).
   - Lien vers la politique de confidentialité (texte de l'appli à mettre en ligne) et lien de support : obligatoires.
   - Classement par âge : répondre au questionnaire (pubs présentes).
8. **Mentions légales** (loi LCEN) : compléter « À propos » dans `src/engine/guide.js` (éditeur ou hébergeur, contact) avant publication.

Rappel : ne jamais cliquer sur ses propres vraies pubs (suspension du compte AdMob).
