# Appli iPhone / iPad — « 2027 : jeu politique »

Le jeu (le même que le site) est embarqué dans une petite appli SwiftUI : tout fonctionne hors ligne et la partie est sauvegardée sur l'appareil.

## L'ouvrir sur iPad avec Swift Playgrounds
1. Sur l'iPad, ouvrir https://ewenbeaugendre04.github.io/boussole-2027/app-ios.zip et l'enregistrer dans Fichiers.
2. Toucher le zip dans Fichiers pour le décompresser : un dossier « Boussole2027.swiftpm » apparaît.
3. Le toucher : il s'ouvre dans Swift Playgrounds. Appuyer sur ▶ pour lancer l'appli.
4. Pour la mettre sur l'App Store : dans Swift Playgrounds, « Paramètres de l'app » puis « Publier sur App Store Connect » (compte Apple Developer nécessaire, 99 €/an).

## Les fichiers
- `Package.swift` : nom, icône, identifiant de l'appli, orientation portrait.
- `App.swift` : point d'entrée.
- `JeuView.swift` : affiche le jeu ; les liens vers les sources s'ouvrent dans Safari.
- `FichiersDuJeu.swift` : sert les fichiers du dossier `web` à l'adresse interne `jeu://local/`.
- `web/` : le jeu, rempli automatiquement par `python3 scripts/build_ios.py` (ne pas modifier à la main).
- `Assets.xcassets/AppIcon` : l'icône (1024 × 1024).

Remarque : la carte reste affichée par le moteur web de l'iPhone. Pour une carte vraiment fluide et nette, la prochaine étape est de la redessiner avec un moteur de jeu (PixiJS), sans rien changer à cette appli.

## Natif (12/12/2026)
- `Natif.swift` : le jeu parle à l'appli par `window.webkit.messageHandlers.boussole` (src/engine/natif.js).
  Retour haptique au toucher de chaque bouton (léger), sur une décision (moyen), sur une étoile (succès) ; réglable dans Réglages > Vibrations.
- Musique d'ambiance : déposer `Son/musique.m4a` (boucle, libre de droits pour une appli). Catégorie « ambient » : se mêle à la musique
  du téléphone, se tait en mode silencieux, s'arrête en arrière-plan. Réglages > Musique (affiché seulement dans l'appli).
- Rappels moins fréquents (Rappels.swift) : 19 h aujourd'hui et demain si une flamme d'au moins 2 jours est en jeu, sinon un jour sur trois.
- Widget : `ios/WidgetBoussole/WidgetBoussole.swift` (semaine, flamme, défi du jour). Il demande un vrai projet Xcode (une extension
  ne se fait pas dans un .swiftpm) : File > New > Target > Widget Extension, puis App Groups « group.fr.boussole2027.jeu » dans les deux cibles.
