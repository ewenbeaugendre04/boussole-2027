# Architecture du code

## Vue d'ensemble
- `src/` : le jeu (HTML, CSS, JavaScript sans framework). `scripts/build.py` l'assemble dans `dist/` (site web, déployé sur GitHub Pages).
- `src/data/game_data.js` : tout le contenu (50 semaines, situations, choix, sources, propositions, défi du jour). Format : `docs/SCHEMA.md`. Se modifie par petits scripts `node`.
- `assets/` : dessins (`sprites/`, `noel/`), icônes, polices (Nunito pour l'interface, Bricolage Grotesque et Lexend pour lire les situations).
- `ios/Boussole2027.swiftpm` : l'appli iPhone / iPad (Swift Playgrounds ou Xcode) qui embarque `dist/`. Voir son `LISEZMOI.md`.
- `tests/` : contrôles des données, des dessins et chargement du jeu (rejoués par la CI).
- `scripts/` : outils réutilisables (assemblage, dessins, appli iOS). `scripts/historique/` : scripts de contenu déjà appliqués, à ne pas relancer.

## Ordre de chargement (src/index.html)
1. `engine/core.js` (état, utilitaires, textes selon le niveau), données.
2. `art/` : plateau (`board.js`), placement des objets (`placement.js`), dessins de la carte (`sprites.js`), calques (`layers.js`).
3. `engine/` : caméra, cartes et fenêtres (`modal.js`), déroulé (`flow.js`, `loop.js`), puis les modules ajoutés par-dessus, qui enveloppent les fonctions de base :
   `planning.js` (calendrier), `mapgrow.js` (la carte pousse selon les choix), `retours.js` (retours de bâton), `defi.js` (défi du jour), `etoiles.js` (étoiles et badges),
   `flash.js` (mode Flash, proposition du mode Culture), `news.js` (nouveautés), `guide.js` (bulles de Cap), `tour.js` (découverte du plateau), `intro.js` (guide d'accueil),
   `calme.js` (une seule chose à l'écran à la fois), `coach.js` (première situation accompagnée), `recto.js` (carte recto verso), `art/nettete.js` (netteté au zoom).
4. L'ordre compte : un module chargé plus tard enveloppe (« wrap ») les fonctions des précédents (`openEvent`, `decide`, `showDayTitle`…).

## Sauvegarde
Tout reste sur l'appareil (localStorage) : `boussole27_*`. Aucune donnée envoyée.

## Règles
Neutralité absolue, français, vouvoiement, chiffres sourcés (voir README et CLAUDE.md).
