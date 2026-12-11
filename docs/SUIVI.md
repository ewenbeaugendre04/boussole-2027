# Suivi du projet « 2027 : jeu politique » (ex-Boussole 2027) (à lire en début de session)

## Vision (Ewen)
- Appli gratuite, strictement neutre, pour aider les électeurs à se situer avant la présidentielle 2027. Web d'abord (GitHub Pages), puis App Store / Play Store.
- 100 % local : aucune donnée collectée, pas de compte, pas de profil. Sécurité forte. Polices à auto-héberger (pas Google Fonts).
- Infos vérifiées et sourcées ; aucune couleur de parti, aucun nom de candidat/parti dans le jeu.
- Modèle : gratuit, pub avant les résultats ; com Insta/TikTok ; usage régulier (habitude).
- Plus tard : onglet Vérif (fact-check 2×/jour, ingérences étrangères), onglet Candidats (fiches neutres, « vient du parti ou du candidat »).

## Le jeu (état actuel)
- Plateau : la France en île, pays voisins estompés, mer et décor jusqu'en haut/bas d'écran derrière les boutons.
- 16 semaines ; événements inspirés de faits réels (époques variées), décisions à la semaine ; budget réel affiché en déficit (convention : budget > 0 = déficit baisse) ; recettes induites (pouvoir d'achat 0,6 Md€/pt, emploi 0,75 Md€/pt).
- Réformes tirées des programmes, dès la semaine 2, 2 max par semaine parmi 5–6 ; étapes sur plusieurs semaines, blocage à l'Assemblée (abandon, 49.3, compromis), résultats différés (référendum la semaine suivante).
- Réponses multiples (urgence + fond), rappels des décisions passées, annonces de résultats, « Mon orientation » par secteur, actu à chaque lancement, sauvegarde locale, bilan mensuel.
- Mode cinéma : animation d'abord, bouton « Répondre à la situation » ensuite ; en fin de carte « Retour au plateau » ou « Situation suivante ».
- Vocabulaire niveau Sciences Po (termes experts expliqués). Vouvoiement (corriger les « tu » restants).

## Préférences graphiques et de travail
- Pas « IA », pas « site gouvernemental », pas enfantin ; texte petit ; ludique façon jeu mobile.
- DA retenue (21/11/2026) : **isométrique vectoriel vif et ludique** (formes rondes, accents dorés, couleurs saturées contrastées). Le style « maquette miniature » a été écarté (trop lourd).
- Objets indépendants (sans socle ni contour), placés par le moteur ; trains sur leurs rails ; bateaux en mer, voitures/grues sur terre (masque terre/mer, `fxAudit` = 0).
- Montrer des propositions AVANT de lancer une grosse génération.
- Économiser les tokens : peu d'agents, petites modifications faites directement.

## Bibliothèque graphique (Recraft)
- Compte Recraft d'Ewen (plan Basic, connecteur MCP). ~760 crédits restants au 21/11. 1 objet vectoriel = 4 crédits.
- Style Recraft validé : `82b1136e-7699-41bc-8102-0ada146dde45` (« Boussole iso vif »).
- `assets/library/manifest.json` : 51 objets (id, catégorie, URL du SVG, prompt). Aperçus WebP dans `assets/library/preview/`. Planche : `planche_51.png` (non versionnée).
- Le domaine `img.recraft.ai` a été autorisé par Ewen dans claude.ai mais restait bloqué dans l'ancienne session.

## Maquette validée (21/11)
- `docs/maquettes/carte_v2.html` : île épaisse (terre/sable/herbe), massifs enneigés, fleuves, voies ferrées, voisins estompés ; monuments + nombreuses maisons ; TGV sans rails qui suit les voies ; jauges légendées (pouvoir d'achat, emploi, climat, cohésion) + pastille déficit/PIB ; carte d'événement et boutons « 3D ». Police Nunito auto-hébergée (`assets/fonts`).
- Retours d'Ewen : afficher les constantes (jauges légendées), trains sans rails qui suivent la voie, des maisons partout (pas que des monuments). Objets retouchés : versions dans `assets/library/svg_final/`.

## Intégration DA dans le jeu (21/11, en ligne)
- Palette vive (base.css), police Nunito auto-hébergée (Google Fonts supprimé), couche `#sprl` (`src/art/sprites.js`) : ~170 sprites (monuments, maisons par région, énergie aux lieux réels, fermes, ports), TGV sprite qui suit les voies (`layers.js`). `src/assets` = lien vers `assets/` ; le build copie sprites et polices dans `dist/assets`.
- 2e passe (retours d'Ewen) : surcouche `src/styles/da.css` (panneaux crème pleins, jauges colorées, boutons sarcelle, pastille semaine dorée, étiquettes) ; rails épais à traverses ; plages (liseré sable) ; zones de couleur, forêts et champs en sprites ; voisins nets ; objets d'événement remplacés par les sprites via `OBJ_SPR` (`sprites.js`) ; trains retirés ; 2 lignes de rails fines et discrètes ; plus de bande d'eau ni d'écume le long des frontières terrestres ; carte « Lancer la semaine » en double masquée.
- Reste : textes au « tu » à passer au « vous » ; taille du texte des fiches (Ewen veut petit) ; objets OBJ sans sprite (drapeau UE, bâtiment UE, phares…).

## Lot du 21/11 midi
- Dette à jour : 3 595,5 Md€ (Insee, fin T2 2026, publié le 29/09/2026 ; prochain chiffre T3 fin décembre) avec `dette_source`.
- Web app : `src/manifest.webmanifest` + icônes `assets/icons/` (logo du 6/12 : « 2027 » blanc en haut sur ciel bleu, la France en île 3D avec centrale, Assemblée nationale, urne, hôpital, commissariat, supermarché, train, éoliennes en Bretagne, porte-conteneurs ; liseré bleu-blanc-rouge fin en bas ; version maskable à 82 % sur fond prolongé, sans liseré).
- Grande-Bretagne redessinée ; plus de noms de régions françaises (pays voisins seulement).
- Réponses : une seule, sauf événements `multi` = une au court terme + une au long terme (`choice.terme`), validation possible avec une seule des deux.
- FPS : sprites cuits dans l'image du décor (data URI + `<use>`), zoom max 2,6 ; repli sur la couche HTML si le chargement échoue (file://).
- Déploiement Pages en 2 jobs (assemblage puis déploiement) pour éviter l'erreur d'artefact.
- Lot contenu (21/11 soir) : 31 choix ajoutés, tirés de positions réelles des programmes (sans nom), 1 par événement à 4 choix, 2 pour Seine, médicaments, Louvre (160 choix) ; 11 réduisent le déficit, 10 l'augmentent, 10 neutres ; rappels (`recall`) complétés en « vous ».
- `multi` gardé sur 6 événements seulement (canicule, émeutes, Nouvelle-Calédonie, Xynthia, bouclier énergie, Lothar) ; retiré ailleurs avec les `terme`.
- Chiffres sourcés dans `budget_note` : EPR2 ~73 Md€ (EDF), ISF 4,2 Md€ / IFI 2,4 Md€, franchise doublée ~0,75 Md€ (Les Echos) ; les autres petits montants sont des « estimations du jeu » à vérifier.

## Lot du 21/11 après-midi
- 31 choix ajoutés depuis les programmes (sans noms), `multi` gardé sur 6 événements ; 66 objets Recraft ajoutés (120 au total) ; ~384 crédits restants (Ewen veut garder ~50 générations).
- Échelle des objets d'événement alignée sur le décor (`SPR_W`, x2) ; montagnes, collines, phares, voiliers, plages en sprites ; hôpital à croix rouge ; silhouettes d'outre-mer.
- À faire : rappels encore au « tu » ; vérifier les petits montants notés « estimation du jeu » ; objets faibles (montagne seule, métro, marée noire, conteneurs).

## Lot du 21/11 : candidats
- `src/data/candidats.js` (généré par un script, 29 candidats du dossier du 20/11/2026) : tri par baromètre Ifop-Fiducial du 18/11/2026 puis familles d'idées ; positions -2..+2 par axe et par secteur (axe principal du secteur dans `secteur_axe`), `null` si inconnu ; `matrice` choix/propositions → candidats (clé absente = non documenté) ; `programme_origine` parti/candidat.
- `src/engine/candidats.js` + styles `da.css` : icône discrète par secteur dans « Mon orientation », « Dossier candidats » dans le menu, bloc « Où vous vous situez » + lien dans le bilan du mois. Branché par enveloppe des fonctions existantes (aucun changement des événements).
- À vérifier : positions estimées à la main depuis le dossier (relecture humaine conseillée) ; Riner sans position ; matrice partielle (non branchée à l'interface pour l'instant).

## Lot du 21/11 soir (16 semaines)
- 16 semaines : 25 événements ajoutés (semaines 9-16, hiver → été, faits de 1999 à 2023 sourcés, dont 4 outre-mer), `multi` sur Ciarán et Mayotte seulement ; offres des semaines 9-16 = celles des semaines 2-8 (règle : retour possible après 6 semaines, `check_data`) ; choix nouveaux 44 positifs / 46 négatifs.
- Bug corrigé : les convois `move` avec `count` > 3 (tracteurs Mercosur) formaient une longue file poussée vers la côte ; désormais rangées de 3 (`spawnFx`, `placement.js`).
- À vérifier : petits montants « estimation du jeu » des nouveaux choix ; textes `real` à relire par Ewen.

## 22/11
- Montagnes réalistes (sprite `massif`), 3 aéroports et 3 petits ports ; mode nuit : zones de couleur et plages adaptées, panneaux sombres.
- Guide de départ (5 écrans, mascotte « Cap » = boussole, neutralité, données locales) + pages Conditions, Confidentialité, Publicité (pas de pub politique ni ciblée sur les réponses), À propos (`src/engine/guide.js`). À compléter avant les stores : éditeur, contact, hébergeur.

## Prochaines étapes
1. FAIT (21/11) : 51 SVG dans `assets/library/svg/` (9,5 Mo, ~190 Ko chacun, avec métadonnées C2PA de provenance IA à conserver). Trop lourds pour le jeu : produire des sprites WebP (~256 px) via Playwright pour le build.
2. Retoucher les couleurs dans les SVG : TGV, vache, toit haussmannien (trop bleus), fumée de l'incendie en gris, crue en marron. Régénérer : cyclone, nuage_neige, fourviere, arc_triomphe.
3. Générer les sprites WebP depuis les SVG (sans retirer la provenance des sources ; mentionner « illustrations générées avec Recraft » dans les crédits), puis les intégrer à `src/art/objects.js` à la place des dessins actuels.
4. Refaire la carte (relief, côtes, mer) dans la même DA, puis les boutons et les cartes de texte. Montrer une maquette avant d'intégrer.
5. Bugs connus : étiquette « Viande importée » coupée à gauche ; « Lancer la semaine » en double ; vérifier l'affichage des choix `requires` ; trop de choix creusent le déficit (28+ / 66−) ; vérifier les estimations restantes.

## Technique
- Dépôt public : github.com/ewenbeaugendre04/boussole-2027 ; site : ewenbeaugendre04.github.io/boussole-2027 (déploiement auto via Actions si les contrôles passent).
- Voir `CLAUDE.md` (où modifier quoi) et `docs/SCHEMA.md` (format des données).

## Lot du 21/11 nuit (20 semaines)
- 20 semaines : 12 événements récents ajoutés (semaines 17-20, 2024-2025 : sabotage TGV, vie chère Martinique, France Travail, crue de Rennes, ArcelorMittal, loi pesticide, EPR, contrôles allemands, ZFE, A69, narcotrafic, Brandt) ; 4 anciens remplacés (vache folle → dermatose 2025, Lothar → crues Pas-de-Calais, Erika → pêche golfe de Gascogne, chikungunya → Réunion 2025) ; choix nouveaux 32 + / 32 − ; offres 17-20 = semaines 10-13 ; bilan mensuel en semaine 20 (4 bilans + final).

## 26/11/2026 : carte vivante
- Carte allégée : densité des villes et villages réduite (`DENS = .65` dans `src/art/sprites.js`).
- Réformes qui modifient la carte : table `CARTE_REF` (sprites.js). Pendant le chantier, barre d'avancement sur chaque site (centrales à retirer, grues sur les sites à construire) ; une fois adoptée, les bâtiments disparaissent ou apparaissent (décor recuit via `carteSig()`).
  Réformes branchées : sortie_nucleaire, relance_nucleaire, peines_planchers, renovation_massive, vols_courts_train, taxe_kerosene_train.
- Barre de réforme compacte (icône du domaine + jauge), ouvre la fiche au toucher. Plus de drapeaux après les missions, plus de notifications au toucher de la carte.
- Grands reliefs affichés à part (`#sprl`, nets au zoom) avec embase verte ; sapins du pied devant les massifs.

## 26/11/2026 (soir)
- Actualités retirées (G.news supprimé, showNews = passage direct, le guide s'y insère toujours).
- Barre d'avancement de la partie : écran d'accueil (Continuer) et menu Réglages.
- Indicateur CO₂ affiché « Climat » (inversé au chargement dans core.js ; anciennes parties converties via `S.climat`).
- Notifications en file avec bouton Suivant ; flèche retour dans les menus (pile de cartes dans modal.js).
- Fiche « Décision prise » : déficit = coût direct + recettes induites (même calcul que le compteur).
- À faire : 10 semaines de plus (21 à 30), beaucoup de propositions 2027 en plus, dessins manquants (garder 15-20 crédits Recraft).

## 27/11/2026 : semaines 21 à 30
- 30 événements ajoutés par `scripts/semaines_21_30.js` (sources vérifiées par recherche web) : Manche (un pour un, Sandhurst), Groenland, Mercosur, Ukraine (coalition), Wero, frais de carte, université (frais ×5), Mayotte, Parcoursup, squats, Venezuela, titres-restaurant, droits de douane US sur les vins, œufs/canicule, tabac à la plage, drones/mur anti-drones, Palestine, drone d'aéroport, fast fashion, petits colis, impôts via Wero, Sénégal/Afrique, médicaments, Nouvelle-Calédonie, expulsions, sodas, timbre, café.
- 2 grandes décisions + au moins 1 banale par semaine, rappel (recall) automatique d'une décision passée du même secteur, 6 propositions par semaine.
- tests/check_data.js : 30 semaines attendues.
- Reste : dessins dédiés (Recraft, garder 15-20 crédits), propositions 2027 supplémentaires.

### 27/11/2026 (suite)
- 7 situations ajoutées (A13, CSE, activités l'après-midi, incendies volontaires, vidéosurveillance algorithmique, permis de conduire, travail le dimanche) : semaines 21-26 et 30 à 4 situations.
- `scripts/audit_fx.js [--fix]` : écarte les objets qui se chevauchent (distance mini 2,6), rallonge les déplacements trop courts (< 4), recentre la caméra sur les objets. Environ 1 300 chevauchements corrigés.
- smoke.py attend 30 semaines.
- Préférence d'Ewen : les chevauchements qui servent le décor (feu sur forêt, sapin au pied d'une montagne, foule devant un bâtiment, météo sur un lieu) sont voulus et ne doivent pas être écartés. `audit_fx.js` les ignore (liste DECOR) ; `restaure_decor.js` a rendu 632 positions d'origine.
- Décor : une maison qui touche un arbre est toujours placée derrière lui (sprites.js, 3 passes) ; contrôle en jeu : 0 maison devant un arbre.
- 30 propositions 2027 ajoutées (6 par famille, `scripts/propositions_30.js`, familles dans `tests/familles_30.json`) : 78 au total, 5 nouvelles avec blocage (Sécu à 100 %, fin des 35 h, AME, retraite par points, plan de 200 Md€). Sources : comparateurs iFRAP, République 2027, Qui propose quoi, Programmes 2027, presse.
- `scripts/offres.js` : redistribue les offres des semaines 2 à 30 (une par famille + une liée aux situations, 6 semaines d'écart). Les 78 propositions sont offertes au moins une fois, 15-16 par famille.
- Recraft (27/11) : 17 dessins générés (~68 crédits, il en reste ~44) : policiers, écoliers (+ 4 enfants découpés), bâtiment UE, commerce, cabinet médical, file d'attente, drapeau UE, maisons alsacienne / provençale / chalet / basque, usine moderne, palais du Parlement, caserne, char, missile, chien, chat. Branchés sur les objets animés et sur la carte (Strasbourg, Marseille, Nice, Provence, Nord, Champagne, Bourgogne). Chalets et maisons basques encore rejetés par l'anti-chevauchement (à replacer).
- Préférence d'Ewen : générer les personnes une par une (pas de groupes en « brochette »), pour pouvoir les réutiliser. La file d'attente n'a pas pu être découpée proprement (peau = couleur du socle).
- Nouveaux objets : char, missile, chien, chat (objects.js + check_data).
- 3 situations : dissuasion nucléaire avancée (S27), réarmement / LPM +36 Md€ (S28), animaux abandonnés (S29). Toutes les semaines 21-30 ont 4 situations ; les semaines 1 et 9-20 en ont encore 3.
- Semaines : 5 situations déplacées des semaines 21-30 vers 10-18 (alternance 3/4 situations). Vérification en images : carte jour/nuit, 6 cartes de situation, aucune erreur JS ni dessin manquant.
- Robustesse : un dessin qui ne se charge pas est ignoré (le reste du décor s'affiche) ; `tests/check_assets.js` vérifie fichiers, ratios, largeurs et objets ; toutes les propositions ont des sources (contrôle ajouté).
- Villes : cœur en îlots d'immeubles rangés en grille décalée (sans chevauchement, un immeuble peut en masquer un autre derrière lui), puis une couronne de maisons, puis des champs pour les grandes villes. Éoliennes d'Île-de-France déplacées en Beauce.
- Niveau avancé : vocabulaire politique et économique gardé ; sigles et termes très spécialisés expliqués entre parenthèses à la 1re occurrence (`scripts/glossaire.js`, idempotent, à relancer après ajout de contenu).
- 2 situations internationales : nucléaire iranien et sanctions (S19), Gaza après le cessez-le-feu (S21). Ukraine (S8, S22) et Palestine (S27) déjà couvertes.
- Ambiance (27/11 soir) : vagues qui avancent le long du rivage (2 trains de crêtes), plages claires (Landes, Vendée, Languedoc, Opale, Normandie), falaises de craie (Étretat, Opale, Calanques) et granit rose (Bretagne), grain très léger sur terre et mer (image calculée une fois), fumée vivante sur les centrales et usines du décor, animations plus vivantes (tombe-écrase-rebondit, croissance depuis le sol), sens corrigé pour le train et le porte-conteneurs. Respect de « réduire les animations ».
- Préférence d'Ewen : garder la vue actuelle, légèrement isométrique (ni vue de dessus plate, ni isométrie complète). Tout nouvel élément doit respecter cet angle.
- Netteté : caméra arrêtée → transformation 2D simple (camNet) pour que le navigateur, Safari surtout, redessine au zoom réel ; pendant les mouvements, calque 3D fluide. Résolution du décor cuit portée au maximum iPhone (16 Mpx). Vérifié net sous Chromium ; WebKit non installable ici → à confirmer sur iPhone par Ewen.
- Côte v2 (préférence d'Ewen : pas de « brouillard » ni de tirets qui défilent) : trait d'écume net à la limite eau/terre (falaise comprise, masque `horsTerre`), ondes fines = copie du contour qui grandit depuis le centre du pays puis s'efface (pas de bande de masquage), petites vagues blanches au large (crête qui se dessine, avance, s'efface ; 190 autour du pays), bord de sable plus marqué, rochers sur les côtes rocheuses. Grain retiré de la mer (gardé sur la terre).
- Côte v3 (préférences d'Ewen) : pas de sable sur les côtes nord (invisible en perspective) — liseré de sable = forme de la terre décalée vers le bas, visible seulement sur les bords tournés vers le sud ; plages (Landes, Vendée, Languedoc, Camargue, Côte d'Azur) dessinées côté terre, au-dessus du dessus de la terre ; l'eau (écume, ondes) commence au bord du sable. Éléments marins juste derrière une côte masqués par la terre (`derriereTerre`). Forêt des Landes recentrée (ne déborde plus à Arcachon). Champs jamais sous un bâtiment (Lille). Bandeau : cellules centrées (solde ponctuel). Brume de nuit assombrie. 81 scènes statiques animées (`scripts/animer.js`).

### 28/11/2026 — 40 semaines
- `scripts/semaines_31_40.js` : 29 situations sourcées (IA et emploi, holdings, fuite des cerveaux, exit tax, apprentis, flat tax, bitcoin/or, convention finances publiques, USB-C, Mistral, Rafale, lithium de l'Allier, cyberattaques Auchan, usage légal des armes, refus d'obtempérer, jobbeurs mineurs, protoxyde, prud'hommes, justice des mineurs, bureaux en logements, Takata, charbon, hydroélectricité, fraudes aux aides, IVG, aide à mourir, mobilisation lycéenne, librairies, fin du SCAF).
- `scripts/redistribuer.js` : redistribution de toutes les situations (semaine 1 gardée) — alternance 3/4 par semaine, 2 grandes décisions dès la semaine 7, un rappel par semaine, rappel/condition toujours après l'événement visé, pas deux fois le même thème dans une semaine, thèmes/régions/années variés d'une semaine à l'autre. Titres et intros des semaines régénérés. Puis `glossaire.js` et `offres.js`.
- Doublons retirés : accord Mercosur (déjà en semaine 1), « payer ses impôts avec une appli européenne » (proche du paiement sans entreprises américaines).
- Tests : 40 semaines attendues (check_data, smoke).
- Recraft : plus de crédits (tribunal et mine non générés ; mairie et chantier utilisés à la place).
- Recraft (28/11) : tribunal et mine générés et branchés (objets `tribunal`, `mine`) dans les situations prud'hommes, justice des mineurs et lithium.

## Dessins ajoutés (Recraft, 32 crédits)
- personne_1 à 4 (employée, retraité, ouvrier, agricultrice) : l'objet `personnage` alterne entre 5 dessins (PERS_SPR dans placement.js).
- aeroport, secheresse (terre craquelée), barrage_agricole (tracteurs + bottes de paille), tempete : remplacent les dessins de substitution.
- Écume/ressac masqués au-dessus des côtes nord (masque horsTerre décalé vers le haut) : cachés derrière les falaises.
- Côtes nord : écume masquée au-dessus du rivage + fondu sur tout le nord (au-dessus de 48° N), éoliennes en mer et Mont-Saint-Michel sans écume par-dessus.
- EPR de Flamanville ajouté (sprite `epr`). Strasbourg dégagé (pas d'arbres ni de petites montagnes autour).
- Situation provisoire `v42_fessenheim` (semaine 8) : à retirer si besoin (supprimer l'événement ; script scripts/fessenheim.js).
- V2 montagnes (aperçu ?v2) : sprites mt2_* calés sur le modèle d'Ewen (recalage silhouette + ajustement local près des frontières, pas de déformation, ×0,85 ; Pyrénées ramenées entre les deux mers). Version normale inchangée. Si validé : rendre MT_V2 vrai par défaut.
- V2 : générateur scripts/montagnes_v2.py (massifs + arbres au pied espacés). Pins dans le sud, forêts de sapins dans l'est, Lyon densifié, arbres du pied sans collision avec les bâtiments (tout derrière ?v2).
- V2 : maisons régionales (bretonnes, basques, mas, alsaciennes, chalets) selon la zone ; bâtiments/éoliennes jamais dans les arbres ; forêts dessinées en code supprimées (sprites à la place). Règle d'Ewen : ce qui est devant est vu en entier, ce qui est derrière est caché.

## Nouvelle carte publiée (validée par Ewen le 28/11)
- La V2 est devenue la carte normale (MT_V2 = true en dur) ; le code de l'ancienne carte a été supprimé. Retour possible : commit 7cc618e (dernier état avec les deux versions).
- Générateur des massifs et des arbres du pied : scripts/montagnes_v2.py. Vérification de la carte : skill « verif-carte-boussole ».
- 29/11 : 20 propositions issues des programmes publiés en novembre 2026 (scripts/propositions_nov.js), familles dans tests/familles_30.json, offertes une par semaine à partir de la semaine 8. Total : 98 propositions.
- 29/11 : 10 propositions qui font débat + 4 situations (EPR2 et Bruxelles, voitures de fonction, centres de retour, Livret A et nucléaire) semaines 21, 22, 29, 30 — scripts/debats_nov.js (objets des situations corrigés ensuite à la main dans les données ; ne pas relancer tel quel). Total 108 propositions.
- 29/11 : sources des 10 propositions « débat » remplacées par des sources vérifiées (textes parlementaires, CRE, programmes). Lien iFRAP corrigé (/presidentielles-2027). Majorité pénale reformulée (15 ou 16 ans).

## V2 « Noël » (session du 30/11)
- Page séparée `noel.html` (même jeu, rien d'autre ne change) générée par `scripts/build.py` : `window.SEASON_BUILD="noel"` → drapeau `XMAS` (sprites.js, layers.js) + `<html data-season="noel">`. `index.html` reste intacte.
- Seconde bibliothèque `assets/noel/` : sprites enneigés générés sans crédit par `scripts/neige_sprites.py` (massifs, arbres, maisons) + 5 dessins Recraft (sapin_noel, bonhomme_neige, traineau, patinoire, marche_noel ; ratios dans `SPR_AR_NOEL`). `sprUrl(id)` choisit le dossier. Traîneau = remplace l'avion. Neige légère continue par beau temps. Styles : `src/styles/noel.css` (sol blanc, mer froide, guirlande).
- Les sauvegardes locales sont partagées avec la version normale (même origine).
- PRÉFÉRENCE (30/11) : pas de bleu partout. Les dessins Recraft ont tendance à tout faire en cyan/bleu : écrire dans les prompts « warm natural colors, no blue, no cyan » et recolorer si besoin. Version Noël : sol blanc neutre (pas bleuté), mer grisée.

## Décision monétisation (30/11)
- Ewen veut que l'appli rapporte : publicités dans le jeu, « pas trop, de temps en temps », PAS de bannières (gâchent le visuel). À faire : pubs plein écran espacées, uniquement aux pauses naturelles (fin de semaine), jamais pendant un choix ; option « pub récompensée » facultative.
- Conséquences à traiter AVANT d'intégrer : micro-entreprise (revenus) ; compte régie ; bannière de consentement RGPD ; autorisation de suivi iOS ; fiches de confidentialité des stores ; retirer la promesse « 100 % local, aucune donnée » (README, page de présentation, texte du jeu) ; bloquer la catégorie politique chez la régie (neutralité) ; la version web reste sans pub.
- Rien n'est codé : en attente des comptes.
- Copie non répertoriée du jeu : SUPPRIMÉE le 01/12 à la demande d'Ewen (peut être recréée).

## Lot du 02/12 : nouveaux sujets, début de partie, candidats
- `scripts/sujets_dec.js` (ne pas relancer tel quel) : 4 situations (budget sans vote S2, contribution des détenus S3, fauteuils roulants S4, 6+8 EPR2 S6) et 3 propositions (participation_detenus_frais, fauteuils_libre_choix, huit_epr2, offertes aux semaines 9/15/24/28/33/36). Échanges pour mettre des sujets connus tôt (Notre-Dame S3, Louvre S2, EPR2/Bruxelles S4) + 10 échanges aléatoires de situations banales de même saison (semaines 7 à 40). Intros « Au programme » régénérées. 111 propositions.
- Contrainte découverte : un événement cité par un rappel (recall) ne peut pas passer après le rappel ; les semaines 2 à 6 n'ont que des majeurs à rappel, donc les grands sujets sans rappel (gilets jaunes, retraites, Ukraine) n'ont pas pu être avancés sans ajouter des semaines. Voir « à faire ».
- Candidats : Villepin ajouté (programme du 20/11), Ruffin « retiré » (21/11), Retailleau +13 mesures, matrice : 6 propositions rattachées à des candidats documentés. `node scripts/gen_candidats.js src/data/candidats.js` puis `node scripts/matrice.js`.
- Bug corrigé : un bâtiment restant sur la carte après une situation apparaissait d'un coup derrière la carte de réponse ; il apparaît maintenant en douceur après 0,7 s (camera.js, restoreStays). Non vérifié à l'écran.
- À faire : ajouter 1 ou 2 semaines (41-42) avec un rappel chacune pour avancer les grands sujets ; vérifier le bug ci-dessus sur iPhone ; relire les sources des 20 propositions de novembre.

## Session du 04/12 — premier démarrage
- Nouvel écran d'intro (`showIntro` dans launch.js) : contexte, neutralité, infos vérifiées/à jour, bénéfice (culture G + positionnement). Puis choix du niveau.
- Interrupteur « Jeu rapide » sur l'écran du niveau (`S.fast`, défaut off) ; réglable aussi dans les réglages (« Rythme » Complet/Rapide).
- Mode rapide : texte de la situation = 1re phrase (`shortText`, ≤150 car.), « La situation réelle » dans un menu déroulant replié. Sans l'interrupteur : tout reste comme avant.
- Candidats : une seule liste alphabétique (nom de famille), mêmes rubriques pour tous, plus de tri par sondage ni par proximité.
- À vérifier sur iPhone : interrupteur, écran d'intro. À faire : relire les textes « courts » (coupe automatique à la 1re phrase).
- Équité du calcul « candidats proches » (candProches) : couverture minimale de 60 % des axes comparables, égalités (<0,05) toutes affichées, tri alphabétique, nombre d'axes comparés visible, note explicative. Les sondages n'entrent jamais dans le calcul.
- « Jeu rapide » remplacé par un vrai curseur « Envie d'en savoir plus ? » (S.depth : 0 L'essentiel / 1 Équilibré = comme avant / 2 Plus de culture = tout déplié), aussi dans les réglages (ligne « Culture »). `depthOf()` dans core.js (ancien S.fast toujours lu).
- Mascotte : Cap, coq gaulois façon Duolingo, sérieux mais sympa, boussole au cou (remplace la chouette puis le hérisson Pic ; fichier assets/sprites/mascotte.png (PNG détouré, sans liseré blanc), couleurs chaudes, sans bleu). Elle présente l'intro, le guide (clé `boussole27_guide_vu2` : tout le monde le revoit une fois) et repasse via `picTip()` aux semaines 2, 3, 5, 8, 12, 17, 24, 32 (une fois chacune, `S.pics`). Textes dans `PIC_TIPS` (guide.js).
- Cap : détourage refait (PNG transparent sans liseré), plus gros et « en coin » : il dépasse du bord gauche de l'écran (intro, guide, astuces).
- Cap animé : 4 poses PNG détourées (assets/sprites/mascotte.png, _1, _2, _3, générées avec Recraft/nano_banana depuis la même image) : désormais fixes, une pose par bulle (`CAP_STEP`), aucune animation. Guide de départ refait sans carte blanche : overlay `#guideO`, Cap grand ancré au bord gauche, seule la bulle change (anim « pop »). Même Cap sur l'intro et les astuces (`#pic`).
- Cap sans animation : une pose différente par bulle, il reste en place.
- Lancement : classe `body.prelaunch` (ajoutée dans showTitle, retirée dans enterGame) → seule la carte est visible (titre, intro, niveau, guide) ; HUD, dock, bandeau météo, repères apparaissent en fondu quand la partie démarre.
- Cap réapparaît à chaque nouveauté via `capSay(titre, texte, boutons, pose)` (guide.js) : nouveauté « Les réformes / Propositions » (semaine 2, ex-carte `maybeUnlock` dans hud.js) + astuces `PIC_TIPS` (semaines 3, 4, 5, 12, 17, 24, 32). Pour une future nouveauté : ajouter une entrée dans PIC_TIPS ou appeler `capSay`.
- Détourage de Cap refait plus agressif (érosion + trous blancs retirés, bord recoloré avec la couleur intérieure) : plus de liseré clair.
- Cap : contours lissés (masque flouté puis reseuillé, bande de bord recolorée) : plus aucun bout blanc sur les 4 poses.
- Début de partie refait (05/12) : titre → guide de Cap (1re bulle sans Cap, avec « contre l'ingérence et les fausses informations ») → question « Quel est votre niveau en politique ? » (Facile / Normal / Difficile, Cap en pose yeux fermés) + curseur « Envie d'en savoir plus ? » (Partie rapide / Normal / Plus de culture) + bouton **Commencer** qui apparaît après le choix → nuages qui s'écartent (`cloudReveal`, launch.js) et HUD en fondu. Écran « Avant de commencer » supprimé (doublon avec le guide).
- Taille du texte : réglage « Normal / Grand » (PREF.font, variable `--fs` = 1 ou 1.2). `scripts/build.py` réécrit chaque `font-size:Npx` du CSS en `calc(Npx*var(--fs,1))` ; HUD et dock restent à 1 (serrés). Les `font-size` écrits en dur dans le JS ne suivent pas.
- Détourage de Cap : œil droit protégé (il était rogné), script de référence non versionné (/tmp/cutcap.py) — à recopier dans scripts/ si on régénère des poses.
- Icône de l'app : version finale du 05/12 (coq + urne + enveloppe + carte de France neutre et îles d'outre-mer en perspective isométrique, ciel bleu ; jauges retirées pour ne pas être rognées par les coins arrondis). Fichiers assets/icons (192, 512, maskable 512, apple-touch 180, favicon 64, source 1024 sans coins arrondis pour les magasins).

## Session du 05/12/2026
- Nouveau nom (choisi par Ewen) : **2027 : jeu politique** (titre, manifest `short_name` « Jeu 2027 », écran titre « 2027 » + « jeu politique », guide, README). Dépôt/URL inchangés. À vérifier avant publication : disponibilité du nom sur Google Play et à l'INPI.
- Cap stable pendant le guide : `capStack()` empile les 4 poses dans un cadre fixe (230×197 px), `capPose()` bascule la visibilité ; la ligne légale réserve sa hauteur (plus de saut à la dernière slide). Pixels blancs restants (patte, bords) recolorés dans les 4 PNG.
- Entrée en jeu refaite (`cloudReveal`, launch.js) : ciel + 14 nuages en 3 plans qui arrivent des deux côtés, logo « 2027 / jeu politique » (boussole qui tourne), puis nuages qui s'écartent à des vitesses différentes pendant que la carte « descend » (`body.descend #board`), interface qui arrive par étapes (haut, bas, reste ; délais dans base.css). Total ≈ 3,5 s avant la première semaine ; mouvement réduit = raccourci sans animation.
- Niveau choisi très visible : carte teal avec coche blanche, autres cartes atténuées, bouton « Commencer en niveau X ». Attention : da.css force `background/box-shadow !important` sur `.lvl`, d'où les `!important` dans les règles de sélection.

## Relecture du 05/12/2026 (sources, début de partie, bugs)
- Sources des 20 propositions de novembre relues page par page (scripts/corr_sources_dec.js) : liens retirés quand ils ne contenaient pas la mesure (iFRAP pour 5 propositions, polradar, page LFI pour l'annulation de dette BCE, page « votons » pour la motion constructive) ; sources ajoutées (République 2027, programme officiel, franceinfo, LCP, Assemblée nationale n° 3395) ; montants non sourcés signalés « estimation du jeu » ; formulations corrigées (fonds : « Fonds France », 100 Md€ supplémentaires, pas « climat » ; big bang fiscal : rétablissement de l'ISF, pas « impôt unique » ; annulation BCE sans « conversion »). Le fonds et la motion de censure constructive n'ont pas de programme source trouvé : la motion est présentée comme proposition de loi constitutionnelle.
- Début de partie plus accrocheur (scripts/accroche_debut.js) : S1 canicule, Louvre, Mercosur ; S2 gilets jaunes en premier ; S4 Ukraine ; S6 IA et emploi ; budget sans vote passé en S22, baignade en Seine en S37. Règles à respecter : 1 banal par semaine, 2 majeurs dès la semaine 7, un rappel par semaine (v2.7), rappels après leur cible.
- Bugs : 6 requêtes 404 (ombres mt2_*_pied.png inexistantes) supprimées ; drapeaux qui se chevauchent écartés (`spreadPins`, pins.js, 0 chevauchement sur les 40 semaines à 393 px) ; barre « Valider ma décision » sur 2 lignes (texte « Grand » sur 360 px).
- Début de semaine allégé : carte « Semaine N » sans le paragraphe « Au programme » (titre, météo, nombre d'événements), affichée 2,4 s (loop.js, showDayTitle).
- Ambulance redessinée (carrosserie blanche, vitres bleues, gyrophare bleu : l'ancienne paraissait transparente) ; sprite « personnage » réduit (échelle 0,9 → 0,5, l'ouvrier apparaissait en énorme à la fin de la situation 1). Le flux d'euros (euro_flux) reste une longue barre blanche : à revoir si gênant.
- Audit des scènes (tests/audit_scenes.py + .js) : 3 540 objets animés relus ; contour clair semi-transparent sur personnages et véhicules (da.css, attribut data-cat posé par placement.js) ; animations d'apparition/pulsation plus sobres (moins de « grossissement ») ; étiquettes et personnages décalés dans 7 scènes (scripts/corr_fx_dec.js). Reste ≤ 33 % de recouvrement entre quelques étiquettes et des personnages (boulangerie, permis, Seine).
- Début de semaine en un clic : écran « Semaine N » (titre court + icônes), l'interface est masquée (body.dt-on), « Cliquer pour commencer » en bas, aucune minuterie ni bouton ; le clic lance directement la première situation (loop.js, startDayView/showDayTitle). Exception : semaines avec bulle de Cap (propositions en S2, PIC_TIPS) ou annonce de réforme → retour au plateau.

- Logo (déc.) : nombreuses pistes testées (coq, bocal, jauges, plans pliés façon messagerie) ; retenu pour l'instant la France + enveloppe + boussole en iso, aplats, fond turquoise. Préférences d'Ewen : sobre, lisible en petit, « jeu mais sérieux », pas trop d'éléments, France reconnaissable. Recraft : générer 1 image à la fois (crédits limités) ; le style appli (82b1136e…) impose la vue iso ; retouches via image_edit (modèle externe) ≈ 7 crédits. Sur iPhone, supprimer puis remettre le raccourci pour voir la nouvelle icône.

- Logo définitif (6/12) : inspiré des icônes de jeux de gestion (2027 en titre blanc, scène 3D dessous), généré puis retouché avec Recraft (image_edit). Source : assets/icons/icon-1024-source.png. Idées non faites : urne transparente au lieu de grise, forme de France plus fidèle.

## 6/12/2026 : 50 semaines et budget de l'État
- Le jeu passe de 40 à 50 semaines (≈ une année ; 1 semaine = 1/52 d'an). Les anciennes situations sont étirées dans le même ordre (saisons conservées), les nouvelles comblent les semaines ajoutées ; chaque semaine garde 3 à 5 situations, 2 grandes décisions dès la semaine 7 et un rappel. check_data attend désormais 50 semaines ; l'astuce « Bientôt le bilan » passe à la semaine 44.
- 23 situations ajoutées (préfixe `n27_`, scripts `scripts/data_budget_dec.js` + `ajout_budget_dec.js`, ne pas relancer) : taux de la France plus chers que l'Italie (S1), 43 Md€ du budget 2027 (S3), remboursement des campagnes (S3), intérêts premier poste du budget, plafond et taux du Livret A, niches fiscales, cryptomonnaies (DAC8, 31,4 %), gel des pensions au-dessus de 1 260 €, violences sexuelles (1,5 ou 3 Md€), point d'indice, budget agricole, agences de notation, Sécurité sociale (15 Md€), postes d'enseignants, récession, abattement des retraités, suspension de la réforme des retraites, arrêts maladie, collectivités, effet boule de neige, TVA télé payante, indemnités de rupture.
- Le risque de la dette est expliqué dans les situations (prêteurs qui demandent plus d'intérêts) ; les choix qui creusent le déficit déclenchent une suite « les taux montent » qui coûte des intérêts (followup_budget négatif).
- 3 propositions ajoutées : `pfu_bareme` (fin de la flat tax), `regle_desendettement`, `loi_integrale_vss` (classées dans check_data).
- Sources : chiffres du PLF/PLFSS 2027, Sénat, Assemblée, Cour des comptes, AFT, Insee, agences de notation (octobre-novembre 2026). Les petits montants marqués « estimation du jeu » restent à vérifier.
- À faire : vérifier sur iPhone le rythme des 50 semaines ; éventuels objets Recraft dédiés (Livret A, cryptomonnaie) ; relire les textes des nouvelles situations.

## 6/12/2026 (suite) : planning, estimations, objets
- **Planning de l'année** (`src/engine/planning.js`, `src/styles/planning.css`) : bouton de la semaine (en haut à gauche) ou menu « Planning de l'année ». Une ligne = un mois (4 semaines + ★ bilan). Semaines passées (vert) : on revoit ses situations, son choix, le fait réel et les sources (lecture seule). Semaine en cours (orange). Deux semaines suivantes : seulement les thèmes (icônes), sans spoiler. Au-delà : cadenas. En début de semaine, une frise de 7 cases montre le pion qui avance.
- Estimations n27 précisées (`scripts/fix_estimations_n27.js`) : CSG (1 point ≈ 15 Md€, choix passé à un demi-point net 3,4), carence (0,5), abattement retraités (calculs détaillés), charge de la dette (solde primaire nul en dix ans), récession (règle 0,5 point), taux unique sur le capital (1,3 Md€ à sa création). Incohérence corrigée : la notation (S28) ne parle plus de récession avant l'événement récession (S38).
- Objets Recraft : livret, crypto, notation (assets/sprites, OBJ_SPR, SPR_W, OBJS des tests). Grossis et détourés de blanc (da.css) pour ressortir. 12 crédits.
- Idées : afficher dans le planning l'effet budgétaire cumulé par semaine ; « valider la semaine » avec une petite récompense visuelle.

## 6/12/2026 (soir) : découverte du plateau, calendrier jusqu'au second tour
- Ouverture de l'appli : plus aucune situation ne démarre seule (`startDayView(intro, entry)` dans loop.js). Nouvelle partie : découverte du plateau par Cap (`src/engine/tour.js`, 6 bulles, caméra qui survole, HUD et bouton semaine mis en évidence, « Passer » possible ; `S.tourDone`). Puis le bouton « Lancer la semaine » pulse avec « Quand vous êtes prêt » (`body.await-week`). Reprise de partie : seulement l'invitation.
- Calendrier réel (`scripts/calendrier_presidentielle.js`) : `day.date`, semaine 1 = 1er septembre 2026, semaine 49 = premier tour (18 avril 2027), semaine 50 = second tour (2 mai 2027, source service-public.gouv.fr). Saisons recalculées. Bilan du mois = vraie fin de mois (`weekMonth`, `monthEndAt` dans flow.js). Planning : une ligne par mois réel (7 cases max), dernière ligne « mai » = second tour ; badges « 1er tour / 2d tour » ; titre de semaine adapté en S49 et S50.
- Bouton #launch : textes passés au vouvoiement (il reste masqué).

## 6/12/2026 (soir, suite) : la carte se personnalise
- `src/engine/mapgrow.js` : après une décision, un objet reste sur la carte (S.stays, clé `grow:`) selon le choix : aider les agriculteurs → champs (troupeaux pour l'élevage, ferme pour les poulaillers) ; santé → centre de santé ; école → école ; logement → logements ; sécurité → commissariat ; énergie → centrale, éoliennes, solaire ou ligne selon le texte ; industrie → usine (usine à l'arrêt si on la laisse fermer). Règles : verbe d'action positif en début de libellé (GROW_POS), pas de verbe négatif (GROW_NEG), mots-clés par secteur. ≈ 64 choix concernés. Petit message « Sur votre carte : … ».
- Réforme appliquée → 2 objets du secteur posés dans des régions types (GROW_SPOTS, clé `rf:`). Maximum 60 objets ajoutés (les plus anciens s'effacent). Rien à changer dans les données.

## 6/12/2026 (nuit) : découverte guidée, ambulance, fin des contours blancs
- Découverte (tour.js) : chaque bulle montre ce dont elle parle avec un anneau lumineux qui suit sa cible (#tourRing, léger voile autour) : la vraie pastille la plus centrale (elle sautille), un champ et une école qui poussent en exemple puis disparaissent, le budget (#plate), les jauges (#gauges, agrandies de 7 %), le bouton semaine, le bouton « Lancer la semaine ».
- Ambulance : toit et capot (blancs, effacés au détourage) remis. Contrôle automatique des trous dans les sprites fait : rien d'autre de cassé (enfant_1 et enfant_3 légèrement coupés à droite).
- Plus aucun contour blanc autour des objets (personnes, transports, symboles) : aura très légère + petite ombre + contraste légèrement relevé (da.css). Préférence d'Ewen : jamais de liseré blanc « détouré ».
- Sprites refaits depuis les SVG de la bibliothèque (`assets/library/svg`) en retirant le rectangle de fond dans le SVG au lieu du remplissage par le blanc (`BGRECT` dans scripts/sprites.py) : nuage_neige, drone, voilier, ferry, vache, voiture_police, prison (parties blanches pleines). Ambulance : retouche manuelle gardée (la version bibliothèque est plus ancienne). enfant_1 à 4 supprimés (inutilisés et coupés). **À vérifier régulièrement : trous dans les blancs et objets rognés.**
- Météo : canicule = aura rouge-orangé qui respire sur la carte + objet soleil plus grand et plus haut avec halo brûlant ; pluie = teinte plus sombre et éclairs de temps en temps ; objets orage/tempête = zone sombre, pluie qui tombe, flashs (da.css).
- Outre-mer (board.js, insetSvg V2) : cadre agrandi, grille 3 colonnes avec les 5 DROM + Saint-Pierre-et-Miquelon, Saint-Martin/Saint-Barthélemy, Nouvelle-Calédonie, Wallis-et-Futuna, Polynésie ; noms toujours sur l'eau sous l'île (calcul selon la hauteur de l'île, deux lignes si long) ; cadre déplacé (outre_mer x 12, y 89) : entièrement visible, ne touche plus la France.
- Découverte : pastille qui bouge à peine et cadre fixe ; budget agrandi (×1,18) quand on le présente.
- Situations d'outre-mer recalées sur leur île (`scripts/outremer_iles.js`, relançable seulement si le cadre change) : Mayotte (v32_mayotte, v22_chido, v27_mayotte_eau), Nouvelle-Calédonie (v22_caledonie, v38_caledonie), Guyane (v27_guyane), Martinique (v27_chlordecone, v28_martinique_vie_chere), La Réunion (v27_chikungunya). Avant, les objets étaient masqués (îles hors du masque de la métropole). placement.js : `inInset()` → pas de règle terre/mer, pas de déplacement anti-chevauchement, objets ×0,55 et 2 exemplaires au plus.

## 8/12/2026 : vérification de l'actualité (`scripts/actu_dec2026.js`, ne pas relancer)
- Vérifié, toujours juste : dette fin T2 2026 (3 595,5 Md€, 119,0 %, Insee ; T3 publié le 18/12 → à mettre à jour), notes (S&P A+ négative le 27/11, Fitch A+ négative le 30/10, Moody's Aa3 négative le 23/10), récession (-0,2 % au T3), Livret A 1,7 %, PLF 2027 (déficit visé 5 %).
- Mis à jour : v44_huit_epr (8 EPR2 de plus annoncés le 8/12 à Chinon, Nogent, Le Blayais, Creys-Mépieu ; accord de principe de Bruxelles ≈ 70 Md€) ; carence 3 jours votée au Sénat (n27_arrets_maladie) ; projection Livret A ≈ 2,5 % en février (n27_livret_taux) ; Smic +1,6 % et grèves (n27_point_indice) ; titres-restaurant pérennisés (v33_titres).
- Nouveau : n27_loi_speciale (S25, budget rejeté 458-0, 49.3 / loi spéciale / compromis) ; n27_veto_maires (S29, loi logement, veto des maires sur les HLM).
- À suivre : dette T3 (18/12), vote du budget ou loi spéciale, décision formelle de Bruxelles sur les EPR2, taux du Livret A au 1/2/2027, décision de cassation attendue début janvier sur une candidate (ne pas nommer).

## 8/12/2026 (soir) : retours de bâton, défi du jour, étoiles, scènes plus lisibles
- Retours de bâton (`src/engine/retours.js`, `styles/retours.css`, données `GAME.consequences`, script `scripts/data_consequences.js`) : 12 (7 positifs, 5 négatifs), liés à un choix passé, 2 à 12 semaines après, tirage une fois par choix, au plus un toutes les deux semaines, joué en tête de semaine : flash rouge ou doré, caméra, objets, carte courte (« Il y a N semaines, vous aviez choisi… », effets, fait réel sourcé si dispo).
- Défi du jour, 5 questions par jour (série avec barre de progression, score final ; flamme gardée quand les 5 sont faites ; ajouter des questions : 32 seulement) (`src/engine/defi.js`, `styles/defi.css`, `GAME.daily` 32 questions via `scripts/data_defi.js`) : flamme sur le bouton semaine (série en jours, s'éteint si un jour sans réponse), carte question + explication + source, calendrier des flammes (28 jours) et frise 14 jours dans le planning ; petit message une fois par jour. Clé locale séparée `boussole27_defi`.
- Étoiles/badges (`src/engine/etoiles.js`) : étoile sur une jauge ≥ 75 ; badges « Gardien du budget » (déficit −15 Md€), « Sous les 3 % », « Équilibriste » (toutes ≥ 60). À valider par Ewen.
- Scènes : bandeau avec le titre de la situation pendant la scène ; caméra cadrée sur les objets (zoom 1,7 à 2,9, sauf objets très éloignés) ; objets ×1,12 ; véhicules qui avancent dans le sens où ils regardent (diagonale vers le bas, arrivée conservée) ; un objet hors terrain est rapproché du bon terrain au lieu d'être caché ; 10 situations aux objets éparpillés resserrées (`scripts/fix_fx_etales.js`).

### 9/12/2026 : fait
- Défi du jour : difficulté selon le niveau choisi au départ (1 = 3 réponses, les plus éloignées ; 2 = 3 réponses ; 3 = 4 réponses proches) ; 62 questions (`scripts/data_defi_plus.js`).
- Mode Flash (`src/engine/flash.js`, `styles/flash.css`) : en lecture rapide (curseur au minimum, `isFast()`), même carte avec barre de progression de la semaine, effets de chaque choix visibles sur le bouton (pastilles vertes/rouges), « Le saviez-vous ? » en une ligne.
- Nouveautés (`src/engine/news.js`, données `GAME.updates`) : petite carte à la première ouverture après une mise à jour (jamais au premier lancement). Le message du défi attend que la carte des nouveautés soit passée et ne s'affiche jamais par-dessus une carte. Ajouter une entrée en tête de `GAME.updates` (id = date) à chaque mise à jour.
- Outre-mer : les objets d'une même île se rangent en petite couronne (moins d'empilement).

### Reste à faire
1. Notifications quotidiennes : seulement avec l'appli store (notifications locales) ; rien de possible en web 100 % local.
2. Véhicules sur les maisons (pas de routes dans le décor) ; chevauchements restants surtout en outre-mer (audit : 164, presque tous sur les îles).
3. Partage « Votre France » (idée gardée).
4. Plus de questions pour le défi (62 : elles reviennent en ~12 jours à 5 par jour).
5. Dette T3 (Insee 18/12), budget voté ou loi spéciale, Livret A au 1/2.

## 9/12/2026 (suite) : fluidité, mode Flash présenté, messages rangés
- Accueil allégé : guide de départ 2 bulles (au lieu de 6), découverte du plateau 4 bulles courtes, bulles de Cap en partie réduites à 4 (S3, S6, S17, S44), titre de semaine qui s'efface seul (2,6 s).
- Choix du mode au départ (écran de niveau) : Flash / Normal / Culture en grandes cartes (Flash par défaut) → `S.depth` 0/1/2.
- Toutes les situations : barre de progression de la semaine, effets visibles sur chaque choix (pastilles), « Le saviez-vous ? » en Flash et Normal ; en Normal le fait réel complet passe dans un menu déroulant ; en Flash, « Ce qu'il faut savoir » est retiré.
- La carte de la situation s'ouvre seule après la scène (1,7 s en Flash, 2,8 s sinon, barre de remplissage sur « Répondre ») ; toucher la carte met en pause.
- `src/engine/calme.js` : messages un par un, jamais par-dessus une carte, une scène ou le titre de semaine ; toasts fermés seuls après 6,5 s ; bulle de Cap masquée derrière une carte.
- Inspirations : cartes courtes à choix (façon Reigns), séances courtes et série quotidienne (façon Duolingo), effets visibles avant de choisir (jeux de gestion).

## 9/12/2026 (soir) : guide de jeu, Noël, textes clairs
- **Guide d'accueil plein écran** (`engine/intro.js`, `styles/intro.css`) : 4 écrans façon jeu vidéo (une partie = une année, une semaine = 3 à 5 situations, chaque décision a un prix, neutre et sourcé). Toucher ou glisser pour avancer.
- **Mode Culture proposé une seule fois** après 4 semaines (`offerCulture` dans `flash.js`, `S.cultureAsked`) ; les situations sont identiques d'un mode à l'autre.
- **Bug « ça grandit à l'écran »** : en revenant au plateau, les pastilles réapparaissaient pendant le dézoom (en géant puis en rétrécissant). `camSet` ne retire plus `zoomed` qu'à l'arrivée de la caméra.
- **Textes clairs** (`scripts/textes_clairs_n27.js`) : 12 situations budgétaires réécrites avec des comparaisons (crédit, bulletin de notes…), dont « La France paie plus d'intérêts que l'Italie » ; étiquettes sur sa scène. `shortText` (Flash) garde 2 phrases si la première est courte.
- **Images par thème** : `SECT_EMO` (core.js) remplace les pictogrammes partout (pastilles, calendrier, bilan) : 🏥 💶 🚓 🚜 🚆 💼 🎒 🪖 💻 ⚡ 🛂 🏠 🇪🇺 👵.
- **Noël automatique** du 1er décembre au 6 janvier sur index (script en tête de `index.html`), réglage « Décor de Noël » dans le menu (`boussole27_noel`). Terre légèrement enneigée (plaques de neige `neigePat` dans board.js, palette noel.css moins blanche), marchés, sapins, patinoires, bonshommes et cadeaux (nouveau dessin Recraft `assets/noel/cadeaux.webp`) placés à des endroits libres vérifiés ; deux passages du traîneau lumineux (toutes les 50 s).
- À faire : vérifier sur iPhone l'affichage des emojis ; données à mettre à jour (dette T3 le 18/12, issue du budget, Livret A le 1/2) ; véhicules qui traversent des maisons ; partage plus tard.
- 9/12 (nuit) : auras coupées sur iPhone (Safari coupe l'ombre d'une image animée au bord de sa boîte) → marge transparente autour des images d'objets, des véhicules et du traîneau. Neige : moins au sud (dégradé vert, masque sur les plaques), îles d'outre-mer vertes (`--land-om`), montagnes plus nettes en Noël (classe `mt2`). Traîneau : un passage d'environ 14 s toutes les 2 min 30, deux trajets décalés.
- 9/12 (suite) : sur iPhone, les filtres CSS (ombres, halos) dessinaient des rectangles autour des objets animés. Plus aucun filtre sur les calques d'objets ni sur les véhicules : petite ombre au sol en dégradé (`.fxb.fxspr::before`). Traîneau : partie blanche mal découpée retirée de `assets/noel/traineau.webp`, halo doré dessiné dans l'image `traineau_lum.webp` (fond dégradé jusqu'à disparaître). Bateaux : une route est refusée si elle passe derrière un objet en mer (éolienne, port, phare…) ; devant, c'est autorisé.
- 9/12 (fin) : ambulance redessinée avec son toit entier (le fond blanc retiré avait mangé le toit ; toit reconstruit, blanc légèrement crème pour se détacher de la neige). Ratios des dessins de Noël corrigés (ils étaient inversés : sapins écrasés) et emplacements revérifiés. Voilier de la Manche déplacé à l'ouest (il ne croise plus les éoliennes), petit porte-conteneurs du Havre mis en pleine mer. Une seule chose à la fois (`calme.js`) : pendant la découverte du plateau ou le guide, les touches en dehors ne lancent rien ; à la dernière étape, toucher « Lancer la semaine » termine la découverte puis lance.

## 10/12/2026 : accueil, première situation, scènes, neige
- Nouvelle partie : plus d'annonce de semaine au départ. Découverte du plateau (6 étapes, textes plus grands avec mots clés en gras via `**…**` dans `capSay`, jauges qui brillent et se remplissent), carte bloquée pendant la découverte, puis « Lancer la semaine 1 » qui annonce la semaine (`playFirst`, `S.dt0`).
- `engine/coach.js` : Cap accompagne la première situation (bulle sur la scène, mode d'emploi dans la carte, message après la décision). `S.coachDone`.
- Ouverture automatique de la carte : une seconde de plus (2,7 s en Flash, 3,8 s sinon).
- Flash : `shortText` ne coupe plus au milieu d'une phrase (« … ») ; s'arrête à la fin d'une idée (deux-points, virgule).
- Scènes : `scripts/scenes_compactes.js` regroupe chaque scène autour de son objet principal (9 unités, étiquettes à 6 ; au-delà de 18 unités, autre lieu voulu, on ne touche pas), mer/terre respectées ; les objets qui restent sur la carte n'ont plus d'étiquette ; voile clair `#voile` sur le décor pendant une scène.
- Neige : plaques dessinées une à une (le motif SVG glissait sur iPhone), montagnes de Noël réenneigées (`assets/noel/mt2_*`), images de Noël chargées depuis le bon dossier.
- Premières semaines plus immersives (`scripts/semaines_immersives.js`, échanges de même type, rappels respectés) : S1 canicule, gilets jaunes, Louvre, Mercosur ; S2 Italie, Notre-Dame, alternants, vache folle ; S3 pêcheurs et Brexit.
- Écran de départ plus clair : « 1. Ce que vous savez déjà » (Découverte / Curieux / Expert : mots et quiz) et « 2. Combien voulez-vous lire ? » (Flash / Normal / Culture : longueur). Mêmes noms dans les réglages.
- Carte de situation recto verso (`engine/recto.js`, `styles/recto.css`) : recto = situation (Normal et Culture : chiffre clé, quand, où), bouton « Ce qui s'est vraiment passé » ; verso = frise du fait réel, chiffres, « Et ensuite » (contexte), en Culture ce que chaque réponse a donné en vrai, sources. Police de livre (Iowan/Charter/Georgia) et papier chaud au verso et au recto en Culture. Gestes : glisser sur le côté pour retourner, vers le bas pour fermer.
- Deux décisions : une question à la fois (« Question 1 sur 2 : que faire tout de suite ? » puis « et pour plus tard ? », la 2e est facultative). Les 4 premières semaines : une seule réponse, même pour ces situations.
- Écran de départ refait (`showLevel`) : « Votre partie, en deux touches », 3 tuiles niveau (🌱 Découverte, 🔎 Curieux, 🎓 Expert) et 3 tuiles lecture (⚡ Flash ≈ 30 s, 📖 Normal ≈ 1 min, 🏛️ Culture ≈ 3 min), présélection Curieux + Normal, aperçu en direct de la carte de situation.
- Une seule police partout (Nunito, celle de l'appli) : plus de police de livre. `boldNums()` met les chiffres en gras (texte de situation, frise, contexte), sans toucher aux entités HTML.
- Normal et Culture vraiment différents : Culture ajoute au recto le chiffre complet, un encadré « Pour comprendre » (texte expert, pour les niveaux Découverte et Curieux) et les + / − de chaque réponse visibles sans toucher ; au verso « Et ensuite » et ce que chaque réponse a donné en vrai (Normal : frise, chiffres, sources). L'aperçu de l'écran de départ le montre.


- Polices des situations (choix d'Ewen) : titres Bricolage Grotesque (800), textes Lexend (350, interligne 1,6, chiffres en gras 650) ; le reste de l'appli reste en Nunito. Fichiers dans `assets/fonts`. Chiffres en gras insécables.
- Netteté (10/12) : `art/nettete.js` — quand la caméra est arrêtée en zoom, la carte vectorielle (#map) et les petits dessins visibles (calque #sprz, images pleine résolution, triés par profondeur) remplacent l'image cuite du décor, floue au zoom ; retour à l'image cuite en vue d'ensemble. Grain du sol supprimé. 130 dessins de la bibliothèque refaits en double résolution (tous ceux de moins de 700 px ; frégate, aéroport, tribunal et mine gardés, ils avaient été retouchés) (`SIZE=2048 python3 scripts/sprites.py …`, l'ambulance retouchée à la main n'est pas refaite). Parties automatiques Flash, Normal, Culture (2 semaines) : aucune erreur.
- Ambulance redessinée en vectoriel (`scripts/ambulance_svg.py`, rendu 2x puis 900 px) : toit entier, croix rouge sur le côté et le toit, gyrophare bleu.

## 10/12/2026 (soir) : code rangé, appli iPhone / iPad
- `ios/Boussole2027.swiftpm` : appli SwiftUI (Swift Playgrounds sur iPad, ou Xcode) qui embarque le jeu (`web/`, rempli par `scripts/build_ios.py`), servi par l'adresse interne `jeu://local/` (hors ligne, sauvegarde conservée, liens externes dans Safari, portrait). Icône 1024. Le site publie `app-ios.zip` (étape ajoutée dans pages.yml).
- Rangement : scripts de contenu déjà appliqués dans `scripts/historique/` (ne pas relancer), source du dossier candidats dans `docs/sources/`, images de travail supprimées, `docs/ARCHITECTURE.md`.
- Prochaine grosse étape proposée : redessiner la carte avec PixiJS (moteur de jeu web) pour la netteté et la fluidité ; l'appli iOS n'aura rien à changer.

## 10/12/2026 (nuit) : vérification de l'actualité (`scripts/historique/actu_10dec2026.js`, ne pas relancer)
- Vérifié : budget (compromis députés-sénateurs échoué le 9/12, 49.3 attendu en nouvelle lecture, 49.3 aussi sur le budget de la Sécu avec motion de censure le 11/12, loi spéciale possible avant le 17-19/12) → n27_loi_speciale mis à jour. Les 191 médicaments « déremboursés » le 2/12 sont surtout des boîtes déjà retirées du marché : pas de situation (ce serait trompeur).
- Nouvelles situations : n27_carburant_ormuz (S9 : blocage d'Ormuz depuis fin février, gazole record 2,41 €/L, stocks stratégiques libérés, taxes ≈ 42 %) ; n27_sans_domicile (S22 : Insee 10/12, 343 000 sans domicile, 39 200 sans abri, 110 000 mineurs).
- Programmes : 4 propositions ajoutées (vote à 16 ans, prêts directs de la Banque de France à l'État, moratoire sur l'interdiction de louer les passoires, service public de l'autonomie), classées dans tests/check_data.js (familles internes).
- Neutralité : aucune étiquette de source avec un nom ; une source peu fiable retirée (rsa_suspendu_condamnes).
- À suivre : dette T3 (18/12), issue du 49.3 et des motions de censure, manifestation du 19/12 (mouvement contre la vie chère), Livret A au 1/2.

## 10/12 (fin) — règles des applis, fiabilité, ralentissements
- Textes légaux (guide.js) : âge (majorité numérique à 15 ans), pubs personnalisées seulement avec accord (CMP + ATT Apple), nouvelle page « Fiabilité ». Mentions légales encore « à compléter avant publication » (LCEN : éditeur/hébergeur).
- Petites mentions de fiabilité : au dos de chaque carte, et au recto une situation sur trois.
- Lenteurs : vagues animées par calque (4 calques × ~48 vagues, fondu + glissement, plus de stroke-dashoffset) — 190 vagues conservées ; neige de Noël 55 flocons dessinés en un seul tracé ; filtres saturate retirés (carte et dessins), météo qui ne relit plus la carte à chaque image. Repos 5 s : 2,9 s de blocages → 0,5 s (CPU ×4). À faire : zoom encore lourd (232 images + 916 ellipses), démarrage lourd (cuisson du décor).
- Pubs : AdMob (Google Mobile Ads, paquet Swift) + UMP (accord RGPD) + ATT, bannière autour du WKWebView ; bloquer les catégories politiques (règlement UE 2024/900).
- (10/12 soir) Ewen : « ça bug trop ». Retour à la qualité d'avant : 118 dessins remis en simple résolution (sauf l'ambulance), netteté au zoom (art/nettete.js) désactivée, décor cuit plus léger (×3 max, 12 Mpx au lieu de ×4 / 24 Mpx). Chargement 19 s → 11 s (CPU ×4). Maisons enneigées retirées (Noël : seulement relief, arbres, sapins, objets de Noël). Superpositions corrigées : bonhomme de neige sur les sapins des Vosges, sapins de Noël dans Paris, sur les vignes, à Lyon/Bordeaux/Toulouse, cadeaux.
- (10/12 nuit) Nouvelle situation n27_achats_publics (semaine 12) : prix des achats publics et centrale d'achat (enquête de presse fin 2025, alerte prix, contrat 2026-2028). Nouveau dessin Recraft « achats_publics » (palette de fournitures avec étiquette, assets/library/svg). 107 situations à 3 éléments animés reçoivent un 4e élément lié à leur secteur (scripts/historique/ugap_10dec2026.js).
- (10/12) Pubs prêtes « dans la forme » pour Xcode sur Mac (Playgrounds ne peut pas importer AdMob, paquet binaire) : ios/Boussole2027.swiftpm/Pubs/ (ReglagesPubs, Consentement : âge 15 ans → UMP → ATT, BannierePub sous le jeu, Info-pubs.plist, PUBS.md pas à pas). Éteint par défaut (ReglagesPubs.actives = false) et protégé par #if canImport : l'appli compile toujours sans le paquet. Lien « Mes choix publicitaires » dans le menu du jeu via jeu://action/choix-pub (window.BOUSSOLE_APP injecté par l'appli). Non compilé ici (pas de Swift sur le serveur) : à vérifier dans Xcode.
- (10/12) Logo : char au nord-est (dépasse sur la mer), billets et pièces en euros au sud-est, tentes et sacs de sable pour évoquer les conflits armés ; icônes web, Apple et appli iOS regénérées depuis assets/icons/icon-1024-source.png.
- (10/12) Appli iOS : écran de lancement natif (EcranLancement.swift, ~3,5 s, fond bleu mer, mots « Vraies situations », « Vos décisions », « Sans parti pris », « Chiffres sourcés » qui tombent en grand avec petit retour haptique, avec onde de choc, lettres qui se resserrent et petite secousse, puis boussole (aiguille qui se cale au nord), nom « Boussole France 2027 » et trait tricolore, sortie en zoom à travers la boussole vers le jeu) ; le jeu se charge dessous ; la question d'âge/les accords pubs viennent après.
- (10/12 nuit) Écran de lancement v4 : fond blanc, police Nunito embarquée (ios/…/Polices, instances statiques Black/ExtraBold, OFL), titres au style du titre « nuages » (blanc, contour #17566b, sans ombre ni liseré tricolore). Fin : seulement le logo (boussole, aiguille qui se cale au nord), fondu vers la page qui attend avec les nuages fermés (launch.js : cloudSky(), bloc BOUSSOLE_APP, window.boussoleOuvrir() appelé par Pont.ouvrirNuages(), secours 9 s). Jauges : l'ombre des cartes n'est plus coupée net (#gauges.many overflow visible + marge basse).
- (11/12) Site et appli : écran de lancement juste le temps du chargement (aucune durée minimale ; appli : fin sur didFinish de la page via Pont.jeuCharge) (mots qui tombent chacun à sa place, inclinés, et restent ; logo au milieu ; puis tout s'efface) (#lanceO dans index.html + styles/lancement.css, animations CSS transform/opacity seulement, fluides pendant le chargement), puis nuages fermés avec la boussole qui s'écartent (launch.js). Retiré automatiquement dans l'appli (BOUSSOLE_APP), qui a sa version native.
- (11/12) Défi du jour (flammes) : 12 questions d'actualité (chômage T3 8,2 %, inflation nov. 2,9 % / oct. 3,4 %, PIB T3 −0,2 %, BCE 2,50 %, Livret A 1,7 %, crédit immo 3,49 %, gazole 2,41 €, sans-domicile 343 000 / 110 000 mineurs, achats publics) ; place de la bonne réponse rééquilibrée (données : ok 0/1/2/3 = 17/18/21/18 au lieu de 49 fois en 3e ; defi.js : en niveaux 1-2, nombre de leurres sous la bonne réponse tiré au hasard, elle n'est plus la valeur du milieu). Script : scripts/historique/defi_11dec2026.js.
- (11/12) Noël : traîneau un seul passage toutes les 5 min (~18 s), plus gros (×1,6), dans un calque #ciell au-dessus des balises (#pinl), trajet par le nord. Neige des montagnes refaite (scripts/neige_montagnes.py, depuis les montagnes normales : sommets et faces éclairées blancs, ombres bleutées, roche visible plus bas ; enneigement selon le massif). v2 : limite de neige nette et irrégulière, facettes gardées dans la neige, roche plus sombre dessous, quelques éclats au soleil, léger voile clair tout en bas (7 % inférieurs, 15 % max).
- (11/12) Neige v3 : toute la montagne enneigée jusqu'au pied de la plus au sud, petit dégradé vers la roche tout en bas (10 %), blanc un peu moins intense. Défi : 34 questions précisées avec une date (scripts/historique/defi_dates_11dec2026.js).
- (11/12) Lancer la semaine ne démarre plus de situation : annonce (semaine 1), retour à la carte, filet qui défile une fois sous le bandeau (loop.js filetSemaine, ~150 px/s, 8 s max, touchable pour fermer), le joueur touche une balise. Le bouton principal joue la suite une fois la semaine commencée. Neige : dégradé du pied 14 %.
- (11/12) Variante serif.html (build.py) : 100 % police de livre (Iowan Old Style, Charter, Georgia) dans toute l'appli (html[data-police=serif] dans recto.css). Chaque nouvelle semaine : plus de situation lancée seule après l'annonce (loop.js : awaitWeek), le joueur lance la semaine puis touche une balise.
- (11/12) Le filet disparaît dès qu'une situation ou une conséquence se lance (flow.js : ferFilet dans playNext/playEvent/playNote).
- (11/12) Fermer une carte en glissant : seulement en attrapant la barre du haut (.grab, zone élargie) et en tirant ≥ 160 px ; le glissement vers le bas sur le texte ne ferme plus (recto.js garde le glissement horizontal pour retourner).
- (11/12) Lancement : l'animation se joue en entier (~4 s, mots toutes les 0,6 s puis logo) ET on attend que le jeu soit complètement chargé (site : load + 2 images + 250 ms ; appli : animFinie && Pont.charge).
- (11/12) Plus d'écran titre : partie en cours → directement sur la carte (showNews puis enterGame) ; pas de sauvegarde → réglage de départ (guide la 1re fois) ; partie finie → écran « Rejouer / Revoir mon bilan ». Nouvelle partie : depuis le menu.
- (11/12) Notifications retirées : première décision (coach), défi du jour, « sur votre carte » (mapgrow), « encore N possibles » (réformes). Jauges : nombre qui défile, reflet + halo quand elles montent, étincelles + gros rebond au passage des 70 (hud.js compteJauge/etincelles). Cadre « Prévision » : conflit de classe .fc (défi) → .prev. Choix : cadres mieux délimités, choix ouvert en vert #1FA58F texte blanc, bouton « Choisir ceci » blanc ; réglage de départ : tuiles non choisies blanches et bordées.
- (11/12) Scènes : voile sur la carte .42 → .16, décor estompé .32 → .55, dessins des scènes +20 % (fxK 1,34 → 1,6), étiquettes toujours au-dessus des dessins (#stayl/#fxl z 1, #labl z 3), ouverture auto de la carte après 5,8 s (flash 4,5 s) au lieu de 3,8/2,7. Situation Italie : choix concrets (qui paie). « Ce qui s'est passé » / « En vrai, à l'époque » en serif (Iowan/Charter/Georgia), titres et chiffres restent en sans serif.
- (11/12) « En savoir plus » au dos des cartes, tous modes (recto.js plusHtml, données ev.more = {q, text, sources}, dates permises dans more). 1er lot (scripts/historique/en_savoir_plus_11dec2026.js) : dermatose (pas transmissible à l'homme), nucléaire ×6 situations (CO2 cycle de vie, déchets, uranium, eau, accident), charbon, PFAS, chlordécone, algues vertes, pollution de l'air, proto, chikungunya, acétamipride. À faire : autres situations de santé/environnement/sciences (canicules, covid, Lactalis, lithium, tabac, sodas, médicaments…).
- (11/12) Choix réécrits pour 45 situations (scripts/historique/choix_clairs_11dec2026.js) : libellés concrets et avantages/inconvénients en vraies phrases ; 43 milliards : on explique le plan et chaque choix. Petites sommes affichées en M€ (« Déficit : −10 M€ par an (le déficit baisse un peu) ») au lieu de « Déficit inchangé » qui contredisait la note. Scènes : dessins ×1,5 environ pendant la scène (FX_BIG, placement.js), pièces qui montent puis restent en flottant, carte qui s'ouvre après 8 s (flash 6,5 s).
- (11/12) Nuit : neige bleutée discrète et plus de vert vif au sud ; verso « Ce qui s'est passé » et « En savoir plus » lisibles de nuit. Mode flash : fiche de réforme courte (un avantage, un inconvénient, le reste dans « Voir le détail »). Messages : chacun son tour (l'annonce « Réforme adoptée » puis « Comme prévu… »), et le temps de lecture dépend de la longueur (au moins 9 s).
- (11/12) Scènes plus pleines : +270 objets (personnes et véhicules doublés, passants devant les bâtiments seuls), scripts/historique/scenes_pleines_11dec2026.js ; check_data accepte jusqu'à 8 objets. Flash : pastille « Déficit +20 M€ » chiffrée au lieu de « € déficit ▲ », pouvoir d'achat en 🛒 (le € prêtait à confusion avec le déficit).
- (11/12) Nuit (et thème sombre) : plus aucune plaque de neige ovale ni de vert au sud, une neige unie et douce au nord qui s'efface vers le sud ; le jour, plaques un peu plus discrètes (×0,75).
- (11/12) Ambiance : nouvelle option « Auto » (par défaut) qui suit le mode sombre du téléphone et bascule en direct ; migration unique des anciens réglages « Jour » vers « Auto » (PREF.autoV).
- (11/12) Scènes cohérentes : 34 dessins déjà dessinés mais jamais utilisés deviennent des objets (piscine, pharmacie, plage/parasols, université, EHPAD, crèche, stade, gare, tram, urne, facture, camion-citerne, bombardier d'eau, pompiers, soldats, drone, chalet, vignes, caddie, tour de bureaux…) + 3 nouveaux Recraft (musée, bassine agricole, librairie-cinéma) ; 46 remplacements par sujet (scripts/historique/scenes_coherentes_11dec2026.js). Rien sur le corps d'une montagne sauf neige, forêt, pylône, troupeau, chalet, avions (MT_OK/onMount dans placement.js). Les grands bâtiments ne sont plus plus petits qu'un camion (facteur 1,75). Objets au sol écartés d'au moins 2,6 unités (scenes_espacees_11dec2026.js).
- (11/12) Actualité 7–10/12 intégrée (scripts/historique/actu_8_10dec2026.js) : abattement des retraités plafonné à 1 000 € (annonce du 8/12, plafond actuel 4 439 €), renoncement au gel des pensions, annonces du 7/12 pour lycéens et étudiants (Parcoursup suspendu pour 2028, 60 000 places, bourses indexées, 28 élèves max en seconde), plan agricole de 300 M€, échec de la CMP du 9/12 et nouveau 49.3. À suivre : votes des 49.3 et motions de censure, adoption visée le 19/12.
- (11/12) Deux situations d'actualité : n27_argent_oublie (semaine 8 : prélèvement de 17 % ou 35 % sur l'argent oublié, recette ponctuelle via once) et n27_fisc_pirate (semaine 13 : mise en demeure de la CNIL après le vol de données fiscales). Scène : 1 s de moins avant l'ouverture de la carte (7 s, flash 5,5 s). Piscines : la piscine est devant et visible ; les objets plats (piscine, bassine…) sont 1,35× plus larges. Recraft : plus de crédits.
- (11/12) Aude : scène recentrée sur la terre, étiquette sans poteau (plus de barre noire), 3 arbres plus petits (forêt ×0,7) ; ce qui vole (bombardier d'eau, avion, drone) passe toujours au-dessus des arbres. Train de nuit : la gare remplace l'avion dans la scène.
- (11/12) Propositions : carte recto verso comme les situations (recto.js versoProg) : « Les vrais chiffres et les sources » (mesure exacte, effet dans le jeu, coût, ce que ça rapporte, long terme, sources), en touchant le bouton ou en glissant. Flash : texte du détail qui s'affichait lettre par lettre corrigé (.rf-fl).
- (11/12) Fonds blancs restés dans les trous de 9 dessins (pylône, vélo, caddie, grues, terminal GNL, prison, mine, rails) rendus transparents (scripts/historique/defond_blanc_11dec2026.py). Contrôle visuel de tous les dessins sur fond sombre : les autres sont propres.
- (11/12) Ukraine (v26_ukraine) : scène ramenée en Alsace (gare, train qui arrive, familles, bus) ; avant, la caméra et les bus étaient hors de la carte.
- (11/12) Semaine 6 (astuce « Votre orientation ») : seul le bouton « Mon orientation » bouge (body.focus-orient), les deux autres se calment ; boutons « Plus tard » / « Voir mon orientation ».
- (11/12) Titre de la situation (#caption en mode cinéma) descendu à 16 % de l'écran. 2e passe d'espacement des objets de scène (4,2 unités, hors outre-mer : scenes_espacees2_11dec2026.js). Médicaments recomposé autour de la pharmacie.
- (11/12) Qualité : 81 dessins redessinés en 640 px depuis library/svg_final (scripts/historique/rerendu_svg_11dec2026.py), au lieu de 200-500 px flous sur iPhone. Passants selon le sujet (PERS_BY : agricultrice seulement pour l'agriculture…). Au plus 2 gros objets identiques par ligne fx. Garde-fou capSize : aucun dessin animé > 26 % de la largeur de l'écran ; particules de flux en dessin réduites (×0,45) : c'étaient les piles de pièces énormes après une décision. Covid recomposé (hôpital, ambulance, soignants, commerce fermé, « Restez chez vous »).
- (11/12) 7 caméras recentrées sur leurs objets (cameras_centrees_11dec2026.js) ; objet principal jamais en clignotement (pulse).
- (11/12) Blocage à l'Assemblée : le titre nomme la réforme (« Bloquée à l'Assemblée : … »), le texte rappelle ce qu'elle fait, et une étiquette avec son nom apparaît sur la carte (reforms.js blockEvent).
- (11/12) Réforme aboutie : l'animation ne se joue plus pendant la nuit (invisible) ; le matin, après l'annonce « Réforme adoptée », la caméra va sur place, les nouveaux bâtiments poussent avec le nom de la réforme, puis retour (mapgrow.js showReformGrow, S.rfGrow). Objets qui restent sur la carte : jamais entassés (place libre à côté, sinon pas ajouté), ×0,8 ; nettoyage unique des anciennes parties (S.staysV2).
- (12/12) Conséquences à venir sur la carte : jeton rond avec l'icône du domaine et un petit sablier, à la place des enveloppes vides (pins.js). 43 panneaux remplacés par des étiquettes (le poteau faisait une barre noire la nuit) ; émeutes simplifiées (mairie, étiquette, voiture en feu, police, foule).
- (12/12) Charbon (v41_charbon) : vraie centrale à charbon (nouvel objet centrale_charbon), plus d'éolienne ni d'usine ; émeutes : foule et voiture écartées de la mairie. Skill scenes-boussole mis à jour à chaque retour d'Ewen.
- (12/12) Avion de chasse (avion_chasse → avion_militaire redessiné en 640 px depuis le SVG ; Recraft : 3 crédits, insuffisant) dans les situations militaires ; soldats au lieu de policiers/passants côté défense, élèves à l'école, soignants pour la santé (objets_precis_12dec2026.js, 22 remplacements).
- (12/12) Objets qui restent sur la carte : écart minimal 6 unités entre eux et 3,2 avec les bâtiments du décor (nearDecor), sinon déplacés jusqu'à 14 unités ou pas ajoutés ; taille ×0,65 (×0,5 pour champs, vignes, serres, panneaux solaires) ; nouveau nettoyage unique des parties existantes (S.staysV3).
- (12/12) Rue d'Aubagne recomposée à Marseille (l'espacement avait envoyé immeuble, ambulance et foule vers Montpellier) ; foule d'ArcelorMittal ramenée à Dunkerque. Coordonnées d'une ville : P(lon, lat) dans la page, y divisé par TILT (Marseille 70,6 ; 80,4).
- (12/12) Traîneau du père Noël : un passage toutes les 15 min (avant 5) et jamais pendant une situation, une carte ouverte ou une scène (il grossissait avec le zoom : probablement l'« élément énorme » de la décision 43, Fessenheim).
- (12/12) Palier des 70 : suivi dans la sauvegarde (S.p70), étincelles + annonce « Palier atteint » une fois les cartes fermées, bonus : une proposition de plus cette semaine (rpw()). Point orientation toutes les 8 semaines dès la semaine 10 (Cap, pointOrient). Fiches candidat : votre position (losange orange) sur chaque axe et chaque secteur.
