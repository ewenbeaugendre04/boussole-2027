# Matrice des poids de Boussole 2027

Fichier généré par `node scripts/matrice.js` à partir de `src/data/game_data.js`. Ne pas modifier à la main : corriger les données puis relancer le script.

## Barème : ce que vaut 1 point

| Indicateur | 1 point ≈ | Base de calcul |
|---|---|---|
| Pouvoir d'achat | +0,1 % du revenu disponible des ménages (≈ 1,6 Md€/an) | Revenu disponible brut des ménages ≈ 1 650 Md€ (Insee, comptes nationaux 2024) |
| Emploi | 50 000 emplois | ≈ 0,16 % des 30,9 millions d'emplois (Insee 2025). Repère : le report de 62 à 64 ans est estimé à environ +300 000 emplois à terme (COR, DG Trésor), soit 6 points |
| Émissions de CO₂ | 1 Mt CO₂e par an | Émissions nationales ≈ 366 Mt CO₂e en 2024 (Citepa, inventaire Secten) |
| Cohésion sociale | 20 000 personnes qui sortent de la pauvreté (ou équivalent en inégalités) | 9,1 millions de personnes sous le seuil de pauvreté (Insee 2022-2023) |
| Souveraineté | 1 Md€ de dépendance aux importations en moins (énergie, santé, défense, alimentation) | Déficit commercial de biens ≈ 80 Md€ en 2024 (Douanes) |
| Services publics | 1 Md€/an de moyens effectifs en plus pour un service public (≈ 15 000 agents) | Coût moyen d’un agent public chargé ≈ 65 000 €/an (DGAFP) |

Le budget est déjà en milliards d’euros par an (`budget`) et en coût ponctuel (`once`). Les indicateurs comptent les effets directs et les effets différés (`later`).

## Propositions de correction (à valider)

Comparaison des réformes entre elles avec le barème ci-dessus. Les ordres de grandeur réels sont des estimations publiques connues, à confirmer avec une source précise avant d’appliquer.

| Réforme | Actuel | Proposé | Pourquoi |
|---|---|---|---|
| `retraite_60` | Emploi −3 | Emploi −8 | Revenir à 60 ans retire plusieurs centaines de milliers d’actifs (le report 62→64 en ajoute ≈ 300 000) : −3 est trop faible face à report_age_65 (+3). |
| `report_age_65` | Cohésion −7 | Cohésion −4 | Effet le plus fort de tout le jeu sur la cohésion, alors que retraite_60 ne fait que +3 : asymétrie à corriger. |
| `baisse_impots_production` | Emploi +3 | Emploi +1 | Les évaluations de la baisse des impôts de production chiffrent quelques dizaines de milliers d’emplois, pas 150 000. |
| `defense_europeenne_emprunt` | Emploi +3 | Emploi +1 | +3 (150 000 emplois) pour 1 Md€/an de charge : disproportionné face aux autres dépenses. |
| `relance_nucleaire` | Emploi +4 | Emploi +2 | Le programme de nouveaux réacteurs est chiffré à quelques dizaines de milliers d’emplois au pic de chantier. |
| `tva_sociale` | Emploi +3 | Emploi +2 | Les simulations de TVA sociale donnent en général 50 000 à 100 000 emplois. |
| `prix_planchers_agricoles` | Emploi +2 | Emploi +1 | Effet emploi incertain : maintien d’exploitations plutôt que créations. |
| `sortie_nucleaire` | CO₂ +2 | CO₂ +5 | Remplacer une partie du nucléaire par du gaz pendant la transition ajoute plusieurs Mt de CO₂ par an. |
| `vols_courts_train` | CO₂ −2 | CO₂ −1 (minimum) | L’interdiction réelle a économisé environ 0,05 Mt de CO₂ par an : effet symbolique. |
| `leasing_electrique` | CO₂ −2 | CO₂ −1 | Quelques dizaines de milliers de voitures par an : moins de 0,5 Mt. |
| `regulation_installation_medecins` | Services +3 sans coût | Services +1 | Mieux répartir les médecins ne crée pas de moyens nouveaux : effet réel mais modeste. |
| `non_remplacement_fonctionnaires` | Services −6 | Services −4 | Pour 2 Md€/an d’économie, −6 dépasse l’effet inverse de revalorisation_enseignants (+4 pour 4 Md€). |

## Contrôles automatiques (2)

| Problème | Élément | Détail |
|---|---|---|
| Services publics en hausse sans dépense | regulation_installation_medecins | services 3, budget 0 |
| Effet isolé très fort | sortie_nucleaire | Souveraineté -8 ≈ -8 (1 Md€ de dépendance aux importations en moins par point) |

## Réformes (111)

| Réforme | Budget Md€/an | Ponctuel Md€ | Pouvoir d'achat | Emploi | Émissions de CO₂ | Cohésion sociale | Souveraineté | Services publics |
|---|---|---|---|---|---|---|---|---|
| Augmenter fortement le SMIC (`smic_hausse`) | -4 | 0 | 4 (+6,4) | -2 (-100 000) |  | 2 (+40 000) |  |  |
| Revenir à la retraite à 60 ans (`retraite_60`) | -15 | 0 | 2 (+3,2) | -3 (-150 000) |  | 3 (+60 000) |  |  |
| Taxer les très hauts patrimoines (`taxe_hauts_patrimoines`) | 12 | 0 |  | -1 (-50 000) |  | 2 (+40 000) |  |  |
| Régulariser les sans-papiers qui travaillent dans les métiers en tension (`regularisation_metiers_tension`) | 0.5 | 0 |  | 3 (+150 000) |  | -3 (-60 000) |  |  |
| Encadrer les loyers dans toutes les villes chères (`encadrement_loyers`) | 0 | 0 | 3 (+4,8) |  |  | -1 (-20 000) |  |  |
| Garder et renforcer la surtaxe sur les bénéfices des très grandes entreprises (`surtaxe_grandes_entreprises`) | 8 | 0 |  | -2 (-100 000) |  |  | -1 (-1) |  |
| Réduire les allègements de cotisations sur les salaires moyens et hauts (`plafonner_allegements`) | 3 | 0 |  | -3 (-150 000) |  |  |  |  |
| Baisser les impôts de production (`baisse_impots_production`) | -8 | 0 |  | 3 (+150 000) |  |  | 2 (+2) |  |
| Reporter l'âge de départ à 65 ans (`report_age_65`) | 6 | 0 | -1 (-1,6) | 3 (+150 000) |  | -7 (-140 000) |  |  |
| Ne pas remplacer un fonctionnaire sur deux partant à la retraite (`non_remplacement_fonctionnaires`) | 2 | 0 |  |  |  |  |  | -6 (-6) |
| Peines minimales et nouvelles places de prison (`peines_planchers`) | -1 | -4 |  | 1 (+50 000) |  | 1 (+20 000) |  | -1 (-1) |
| Baisser les cotisations pour augmenter le salaire net (`baisse_cotisations_net`) | -10 | 0 | 5 (+8) | 1 (+50 000) |  |  |  |  |
| Durcir les règles de l'assurance chômage (`assurance_chomage`) | 3.6 | 0 | -1 (-1,6) | 3 (+150 000) |  | -3 (-60 000) |  |  |
| Vendre une partie des participations de l'État (`cessions_actifs`) | -0.1 | 2 |  | -1 (-50 000) |  |  | -2 (-2) |  |
| Relancer le nucléaire avec de nouveaux réacteurs (`relance_nucleaire`) | -2 | -10 |  | 4 (+200 000) | -1 (-1) |  | 4 (+4) |  |
| Financer la défense par un emprunt européen commun (`defense_europeenne_emprunt`) | -1 | 0 |  | 3 (+150 000) |  |  | 2 (+2) |  |
| Interdire les réseaux sociaux avant 15 ans (`reseaux_sociaux_15`) | 0 | 0 |  |  |  | 2 (+40 000) |  |  |
| Réguler l'installation des médecins (`regulation_installation_medecins`) | 0 | 0 |  |  |  |  |  | 3 (+3) |
| Mieux payer les enseignants, avec de nouvelles missions (`revalorisation_enseignants`) | -4 | 0 |  |  |  |  |  | 4 (+4) |
| Grand plan contre la fraude fiscale et sociale (`lutte_fraude`) | 3 | -0.2 |  |  |  | 1 (+20 000) |  |  |
| Fusionner ou supprimer un tiers des agences de l'État (`fusion_agences`) | 0.8 | -0.2 |  |  |  |  |  | -2 (-2) |
| Sortir progressivement du nucléaire (`sortie_nucleaire`) | -6 | -15 | -5 (-8) | -1 (-50 000) | 2 (+2) |  | -8 (-8) |  |
| Plan massif de rénovation des logements (`renovation_massive`) | -8 | 0 | 2 (+3,2) | 3 (+150 000) | -4 (-4) | -1 (-20 000) |  |  |
| Taxer le kérosène et financer le train (`taxe_kerosene_train`) | 1 | 0 | -1 (-1,6) | -1 (-50 000) | -2 (-2) |  |  |  |
| Sortir progressivement des pesticides de synthèse (`sortie_pesticides`) | -2 | 0 |  | -2 (-100 000) | -1 (-1) | -1 (-20 000) | -2 (-2) |  |
| Voiture électrique à petit prix pour les ménages modestes (`leasing_electrique`) | -0.6 | 0 | 2 (+3,2) |  | -2 (-2) | -1 (-20 000) | -1 (-1) |  |
| Supprimer les avantages fiscaux qui favorisent les énergies fossiles (`niches_brunes`) | 4 | 0 | -2 (-3,2) | -1 (-50 000) | -3 (-3) | -1 (-20 000) |  |  |
| Taxer davantage les jets privés et les billets en classe affaires (`taxe_billets_premium`) | 0.8 | 0 |  |  | -1 (-1) | 1 (+20 000) |  |  |
| Sortir du marché européen de l'électricité (`sortie_marche_electricite`) | 0 | -1 | 5 (+8) |  |  |  | 2 (+2) |  |
| Organiser un référendum sur l'immigration (`referendum_immigration`) | -0.3 | 0 |  |  |  | -3 (-60 000) |  |  |
| Rétablir un service militaire ou national obligatoire (`service_militaire`) | -3 | -2 |  | -1 (-50 000) |  | 3 (+60 000) | 2 (+2) |  |
| Instaurer des prix planchers pour les agriculteurs (`prix_planchers_agricoles`) | 0 | 0 | -3 (-4,8) | 2 (+100 000) |  |  | 2 (+2) |  |
| Baisser la TVA sur l'énergie à 5,5 % (`tva_energie_5_5`) | -14 | 0 | 6 (+9,6) | 1 (+50 000) | 4 (+4) |  |  |  |
| Réduire la contribution de la France au budget européen (`contribution_ue`) | 3 | 0 |  | -1 (-50 000) |  |  | 2 (+2) |  |
| Carte Vitale biométrique et contrôle des prestations versées à l'étranger (`controle_prestations`) | 0.3 | -0.5 |  |  |  | -1 (-20 000) | 1 (+1) |  |
| Ouvrir le RSA aux jeunes de 18 à 25 ans (`rsa_jeunes`) | -3 | 0 | 1 (+1,6) |  |  | 4 (+80 000) |  | 1 (+1) |
| Supprimer deux jours fériés pour réduire le déficit (`jour_ferie_travaille`) | 4.2 | 0 | -1 (-1,6) | 1 (+50 000) |  | -4 (-80 000) |  |  |
| Monter la TVA pour baisser les cotisations sur les salaires (`tva_sociale`) | 0 | 0 | -3 (-4,8) | 3 (+150 000) |  |  | 1 (+1) |  |
| Interdire les vols intérieurs quand le train met moins de 4 heures (`vols_courts_train`) | -0.05 | 0 |  | -1 (-50 000) | -2 (-2) |  |  | -1 (-1) |
| Un impôt sur le revenu à 14 tranches (`ir_14_tranches`) | 3 | 0 | 1 (+1,6) |  |  | 2 (+40 000) |  |  |
| 500 000 recrutements dans les services publics en cinq ans (`recrutements_publics`) | -8 | 0 |  | 2 (+100 000) |  | 1 (+20 000) |  | 6 (+6) |
| Baisser la TVA sur les produits de première nécessité (`tva_premiere_necessite`) | -10 | 0 | 5 (+8) |  |  | 1 (+20 000) |  |  |
| Une réduction d'impôt d'environ 3 000 € pour les familles qui travaillent (`reduction_impot_familles`) | -5 | 0 | 3 (+4,8) | 1 (+50 000) |  |  |  |  |
| Déduire de l'impôt les intérêts d'un prêt immobilier (`interets_emprunt_deductibles`) | -1.5 | 0 | 1 (+1,6) |  |  | -1 (-20 000) |  |  |
| Suspendre le RSA des personnes condamnées pour délinquance (`rsa_suspendu_condamnes`) | 0.05 | 0 |  |  |  | -1 (-20 000) |  |  |
| Sortir de l'OTAN (`sortie_otan`) | 0.2 | 0 |  |  |  | -1 (-20 000) | 1 (+1) |  |
| Recruter 8 500 magistrats et personnels de justice (`recrutement_justice`) | -0.6 | 0 |  |  |  | 1 (+20 000) |  | 1 (+1) |
| Réquisitionner les logements vacants pour loger les sans-abri (`requisition_logements_vacants`) | -0.2 | 0 |  |  |  | 2 (+40 000) |  | 1 (+1) |
| Annuler les dernières réformes de l'assurance chômage (`abroger_reformes_chomage`) | -4 | 0 | 1 (+1,6) | -1 (-50 000) |  | 1 (+20 000) |  |  |
| Grand plan contre le chômage des jeunes (`plan_chomage_jeunes`) | -2 | 0 |  | 1 (+50 000) |  | 1 (+20 000) |  |  |
| Interdire les licenciements dans les entreprises qui font des bénéfices (`interdire_licenciements_boursiers`) | 0 | 0 |  | 1 (+50 000) |  | 1 (+20 000) |  |  |
| Reprendre les autoroutes à l'État (`renationaliser_autoroutes`) | -2 | 0 | 1 (+1,6) |  |  |  | 1 (+1) |  |
| Bloquer les prix des produits de première nécessité (`blocage_prix_essentiels`) | -1 | 0 | 2 (+3,2) | -1 (-50 000) |  |  |  |  |
| Rembourser les soins à 100 % par la Sécurité sociale (`secu_100`) | -20 | 0 | 2 (+3,2) |  |  | 1 (+20 000) |  | 1 (+1) |
| Mettre fin aux 35 heures (`fin_35_heures`) | 3 | 0 | 1 (+1,6) | 1 (+50 000) |  | -1 (-20 000) |  |  |
| Supprimer l'aide médicale d'État (`supprimer_ame`) | 0.8 | 0 |  |  |  | -1 (-20 000) |  |  |
| Alléger les droits de succession (`alleger_succession`) | -3 | 0 | 1 (+1,6) |  |  | -1 (-20 000) |  |  |
| Confier l'accompagnement des chômeurs au privé (`privatiser_france_travail`) | 0.5 | 0 |  | 1 (+50 000) |  |  |  | -1 (-1) |
| Fusionner les aides sociales en une seule allocation (`allocation_sociale_unique`) | 1 | 0 | -1 (-1,6) |  |  |  |  | 1 (+1) |
| Plan de 200 milliards d'économies (`plan_economies_200`) | 15 | 0 |  | -1 (-50 000) |  | -1 (-20 000) |  | -2 (-2) |
| Inscrire une règle d'or budgétaire dans la Constitution (`regle_or`) | 0 | 0 |  |  |  |  | 1 (+1) |  |
| Retraite par points pour tous (`retraite_points`) | 0 | 0 |  |  |  | -1 (-20 000) |  |  |
| Mieux payer le congé des proches aidants (`conge_aidants`) | -0.3 | 0 | 1 (+1,6) |  |  | 1 (+20 000) |  |  |
| Supprimer une norme pour chaque norme créée (`simplification_normes`) | 0.5 | 0 |  | 1 (+50 000) |  |  |  |  |
| Ajouter une part de retraite par capitalisation (`capitalisation_complement`) | -1 | 0 |  |  |  |  | 1 (+1) |  |
| Tenue commune à l'école (`tenue_unique`) | -0.4 | 0 |  |  |  | 1 (+20 000) |  |  |
| Un abonnement unique et bon marché pour le train (`pass_rail`) | -1.5 | 0 | 1 (+1,6) |  | -1 (-1) |  |  |  |
| Taxer les superprofits (`taxe_superprofits`) | 4 | 0 |  | -1 (-50 000) |  | 1 (+20 000) |  |  |
| Interdire les vols en jet privé non essentiels (`interdire_jets_prives`) | 0.05 | 0 |  |  | -1 (-1) | 1 (+20 000) |  |  |
| Interdire la publicité pour les produits très polluants (`pub_polluants`) | 0 | 0 |  | -1 (-50 000) | -1 (-1) |  |  |  |
| Semaine de quatre jours (`semaine_4_jours`) | -1 | 0 |  |  | -1 (-1) | 1 (+20 000) |  |  |
| Cantines 100 % bio et locales (`cantine_bio_locale`) | -1 | 0 |  | 1 (+50 000) | -1 (-1) |  |  |  |
| Remplacer l'impôt sur l'immobilier par un impôt sur la fortune financière (`impot_fortune_financiere`) | 0.5 | 0 |  |  |  | 1 (+20 000) |  |  |
| Quotas d'étudiants étrangers par filière (`quotas_etudiants`) | 0 | 0 |  |  |  |  | 1 (+1) |  |
| Lier l'immigration de travail au chômage (`immigration_selon_chomage`) | 0 | 0 |  |  |  |  | 1 (+1) |  |
| Une part fiscale pleine dès le deuxième enfant (`part_fiscale_2e_enfant`) | -3 | 0 | 1 (+1,6) |  |  |  |  |  |
| Une demi-part fiscale pour les veufs et veuves (`demi_part_veufs`) | -1.5 | 0 | 1 (+1,6) |  |  |  |  |  |
| Allocation adulte handicapé au-dessus du seuil de pauvreté (`aah_seuil_pauvrete`) | -2 | 0 | 1 (+1,6) |  |  | 1 (+20 000) |  |  |
| Plafonner l'héritage à 12 millions d'euros (`plafond_heritage`) | 1 | 0 |  | -1 (-50 000) |  | 1 (+20 000) |  |  |
| Annuler la dette publique détenue par la Banque centrale européenne (`annulation_dette_bce`) | 0 | 0 |  |  |  |  | 1 (+1) |  |
| Rendre la CSG progressive (`csg_progressive`) | 0 | 0 | 1 (+1,6) |  |  | 1 (+20 000) |  |  |
| Une tranche d'impôt à 60 % au-delà de 250 000 € par an (`tranche_60`) | 1 | 0 | 1 (+1,6) |  |  | 1 (+20 000) |  |  |
| Ne plus compter l'investissement écologique dans le déficit (`investissements_verts_hors_deficit`) | 0 | 0 |  |  | -1 (-1) |  |  |  |
| Faire cotiser les dividendes pour la Sécurité sociale (`cotisation_revenus_financiers`) | 6 | 0 |  | -1 (-50 000) |  | 1 (+20 000) |  |  |
| Une filière française de bombardiers d'eau et de drones anti-incendie (`bombardiers_eau`) | -0.5 | 0 |  | 1 (+50 000) |  |  | 1 (+1) |  |
| Privatiser une partie de l'audiovisuel public (`privatiser_audiovisuel`) | 2 | 0 |  |  |  |  |  | -1 (-1) |
| Aligner le temps de travail de toute la fonction publique (`temps_travail_fonction_publique`) | 2 | 0 |  |  |  | -1 (-20 000) |  | 1 (+1) |
| Geler les prestations sociales pendant un an (`gel_prestations`) | 6 | 0 | -1 (-1,6) |  |  | -1 (-20 000) |  |  |
| Supprimer les subventions publiques à la presse et aux syndicats (`fin_subventions_presse_syndicats`) | 1 | 0 |  |  |  | -1 (-20 000) |  |  |
| Un centre de retour pour migrants en Afrique de l'Est (`centre_retour_afrique`) | -0.3 | 0 |  |  |  | -1 (-20 000) | 1 (+1) |  |
| Suspendre le droit du sol et le regroupement familial à Mayotte (`suspension_droit_sol_mayotte`) | 0 | 0 |  |  |  | -1 (-20 000) | 1 (+1) |  |
| Aucun nouvel impôt pendant tout le mandat (`aucun_nouvel_impot`) | 0 | 0 | 1 (+1,6) | 1 (+50 000) |  |  |  |  |
| Redéployer 300 000 postes administratifs vers le terrain (`redeploiement_terrain`) | 3 | 0 |  |  |  | -1 (-20 000) |  | 1 (+1) |
| Remplacer plus de 400 impôts par neuf impôts (`big_bang_fiscal`) | 2 | 0 |  |  |  | 1 (+20 000) |  |  |
| Censurer un gouvernement seulement si on en propose un autre (`motion_defiance_constructive`) | 0 | 0 |  |  |  | 1 (+20 000) |  |  |
| Un fonds souverain de 100 milliards pour l'industrie et le climat (`fonds_souverain`) | -2 | 0 |  | 1 (+50 000) | -1 (-1) |  | 1 (+1) |  |
| Indexer le salaire des fonctionnaires sur les prix (`point_indice_inflation`) | -3 | 0 | 1 (+1,6) |  |  |  |  | 1 (+1) |
| Pas de droits de succession jusqu'à 1 million, plus au-delà de 5 millions (`succession_1m_exoneree`) | 0 | 0 | 1 (+1,6) |  |  | 1 (+20 000) |  |  |
| Vendre l'électricité nucléaire à prix coûtant (`electricite_prix_coutant`) | -1 | 0 | 2 (+3,2) |  |  |  | 1 (+1) |  |
| Faire cotiser pleinement les avantages en nature (`avantages_nature_cotisations`) | 1 | 0 | -1 (-1,6) |  |  | 1 (+20 000) |  |  |
| Élire les députés à la proportionnelle (`proportionnelle_legislatives`) | 0 | 0 |  |  |  | 1 (+20 000) |  |  |
| Rendre le vote obligatoire (`vote_obligatoire`) | 0 | 0 |  |  |  | 1 (+20 000) |  |  |
| Légaliser le cannabis sous contrôle de l'État (`cannabis_legal`) | 1 | 0 |  |  |  |  |  |  |
| Abaisser la majorité pénale à 15 ou 16 ans (`majorite_penale_16`) | -0.3 | 0 |  |  |  | -1 (-20 000) |  |  |
| Permettre aux citoyens de déclencher un vote national par pétition (RIC) (`referendum_initiative_citoyenne`) | 0 | 0 |  |  |  | 1 (+20 000) |  |  |
| Permettre aux commerces d'ouvrir tous les dimanches (`travail_dimanche`) | 0.3 | 0 |  | 1 (+50 000) |  | -1 (-20 000) |  |  |
| Assouplir l'obligation de logements sociaux des communes (`assouplir_sru`) | 0 | 0 |  |  |  | -1 (-20 000) |  |  |
| Limiter la vitesse à 110 km/h sur l'autoroute (`autoroute_110`) | 0 | 0 | 1 (+1,6) |  | -1 (-1) |  |  |  |
| Faire participer les détenus aux frais de leur détention (`participation_detenus_frais`) | 0.1 | 0 |  |  |  | -1 (-20 000) |  |  |
| Rembourser le fauteuil roulant choisi, sans reste à charge (`fauteuils_libre_choix`) | -0.4 | 0 |  |  |  | 2 (+40 000) |  | 1 (+1) |
| Lancer huit réacteurs EPR2 supplémentaires (`huit_epr2`) | -3 | 0 |  | 2 (+100 000) | -1 (-1) |  | 3 (+3) |  |

## Classements par indicateur (réformes)

**Pouvoir d'achat** : tva_energie_5_5 +6, baisse_cotisations_net +5, sortie_marche_electricite +5, tva_premiere_necessite +5, smic_hausse +4, encadrement_loyers +3, reduction_impot_familles +3, retraite_60 +2, renovation_massive +2, leasing_electrique +2, blocage_prix_essentiels +2, secu_100 +2, electricite_prix_coutant +2, rsa_jeunes +1, ir_14_tranches +1, interets_emprunt_deductibles +1, abroger_reformes_chomage +1, renationaliser_autoroutes +1, fin_35_heures +1, alleger_succession +1, conge_aidants +1, pass_rail +1, part_fiscale_2e_enfant +1, demi_part_veufs +1, aah_seuil_pauvrete +1, csg_progressive +1, tranche_60 +1, aucun_nouvel_impot +1, point_indice_inflation +1, succession_1m_exoneree +1, autoroute_110 +1, report_age_65 -1, assurance_chomage -1, taxe_kerosene_train -1, jour_ferie_travaille -1, allocation_sociale_unique -1, gel_prestations -1, avantages_nature_cotisations -1, niches_brunes -2, prix_planchers_agricoles -3, tva_sociale -3, sortie_nucleaire -5.

**Emploi** : relance_nucleaire +4, regularisation_metiers_tension +3, baisse_impots_production +3, report_age_65 +3, assurance_chomage +3, defense_europeenne_emprunt +3, renovation_massive +3, tva_sociale +3, prix_planchers_agricoles +2, recrutements_publics +2, huit_epr2 +2, peines_planchers +1, baisse_cotisations_net +1, tva_energie_5_5 +1, jour_ferie_travaille +1, reduction_impot_familles +1, plan_chomage_jeunes +1, interdire_licenciements_boursiers +1, fin_35_heures +1, privatiser_france_travail +1, simplification_normes +1, cantine_bio_locale +1, bombardiers_eau +1, aucun_nouvel_impot +1, fonds_souverain +1, travail_dimanche +1, taxe_hauts_patrimoines -1, cessions_actifs -1, sortie_nucleaire -1, taxe_kerosene_train -1, niches_brunes -1, service_militaire -1, contribution_ue -1, vols_courts_train -1, abroger_reformes_chomage -1, blocage_prix_essentiels -1, plan_economies_200 -1, taxe_superprofits -1, pub_polluants -1, plafond_heritage -1, cotisation_revenus_financiers -1, smic_hausse -2, surtaxe_grandes_entreprises -2, sortie_pesticides -2, retraite_60 -3, plafonner_allegements -3.

**Émissions de CO₂** : tva_energie_5_5 +4, sortie_nucleaire +2, relance_nucleaire -1, sortie_pesticides -1, taxe_billets_premium -1, pass_rail -1, interdire_jets_prives -1, pub_polluants -1, semaine_4_jours -1, cantine_bio_locale -1, investissements_verts_hors_deficit -1, fonds_souverain -1, autoroute_110 -1, huit_epr2 -1, taxe_kerosene_train -2, leasing_electrique -2, vols_courts_train -2, niches_brunes -3, renovation_massive -4.

**Cohésion sociale** : rsa_jeunes +4, retraite_60 +3, service_militaire +3, smic_hausse +2, taxe_hauts_patrimoines +2, reseaux_sociaux_15 +2, ir_14_tranches +2, requisition_logements_vacants +2, fauteuils_libre_choix +2, peines_planchers +1, lutte_fraude +1, taxe_billets_premium +1, recrutements_publics +1, tva_premiere_necessite +1, recrutement_justice +1, abroger_reformes_chomage +1, plan_chomage_jeunes +1, interdire_licenciements_boursiers +1, secu_100 +1, conge_aidants +1, tenue_unique +1, taxe_superprofits +1, interdire_jets_prives +1, semaine_4_jours +1, impot_fortune_financiere +1, aah_seuil_pauvrete +1, plafond_heritage +1, csg_progressive +1, tranche_60 +1, cotisation_revenus_financiers +1, big_bang_fiscal +1, motion_defiance_constructive +1, succession_1m_exoneree +1, avantages_nature_cotisations +1, proportionnelle_legislatives +1, vote_obligatoire +1, referendum_initiative_citoyenne +1, encadrement_loyers -1, renovation_massive -1, sortie_pesticides -1, leasing_electrique -1, niches_brunes -1, controle_prestations -1, interets_emprunt_deductibles -1, rsa_suspendu_condamnes -1, sortie_otan -1, fin_35_heures -1, supprimer_ame -1, alleger_succession -1, plan_economies_200 -1, retraite_points -1, temps_travail_fonction_publique -1, gel_prestations -1, fin_subventions_presse_syndicats -1, centre_retour_afrique -1, suspension_droit_sol_mayotte -1, redeploiement_terrain -1, majorite_penale_16 -1, travail_dimanche -1, assouplir_sru -1, participation_detenus_frais -1, regularisation_metiers_tension -3, assurance_chomage -3, referendum_immigration -3, jour_ferie_travaille -4, report_age_65 -7.

**Souveraineté** : relance_nucleaire +4, huit_epr2 +3, baisse_impots_production +2, defense_europeenne_emprunt +2, sortie_marche_electricite +2, service_militaire +2, prix_planchers_agricoles +2, contribution_ue +2, controle_prestations +1, tva_sociale +1, sortie_otan +1, renationaliser_autoroutes +1, regle_or +1, capitalisation_complement +1, quotas_etudiants +1, immigration_selon_chomage +1, annulation_dette_bce +1, bombardiers_eau +1, centre_retour_afrique +1, suspension_droit_sol_mayotte +1, fonds_souverain +1, electricite_prix_coutant +1, surtaxe_grandes_entreprises -1, leasing_electrique -1, cessions_actifs -2, sortie_pesticides -2, sortie_nucleaire -8.

**Services publics** : recrutements_publics +6, revalorisation_enseignants +4, regulation_installation_medecins +3, rsa_jeunes +1, recrutement_justice +1, requisition_logements_vacants +1, secu_100 +1, allocation_sociale_unique +1, temps_travail_fonction_publique +1, redeploiement_terrain +1, point_indice_inflation +1, fauteuils_libre_choix +1, peines_planchers -1, vols_courts_train -1, privatiser_france_travail -1, privatiser_audiovisuel -1, fusion_agences -2, plan_economies_200 -2, non_remplacement_fonctionnaires -6.

## Choix des événements (582)

| Semaine | Choix | Budget | Ponctuel | Pouvoir d'achat | Emploi | Émissions de CO₂ | Cohésion sociale | Souveraineté | Services publics |
|---|---|---|---|---|---|---|---|---|---|
| 1 | L'Europe signe l'accord avec l'Amérique du Sud, les tracteurs montent à Paris → Voter contre et saisir la justice européenne | 0 | 0 |  | -1 |  | 1 | 2 |  |
| 1 | L'Europe signe l'accord avec l'Amérique du Sud, les tracteurs montent à Paris → Activer la clause de sauvegarde dès la première hausse | 0 | 0 |  |  |  |  | 1 |  |
| 1 | L'Europe signe l'accord avec l'Amérique du Sud, les tracteurs montent à Paris → Aides d'urgence aux éleveurs les plus exposés | 0 | -0.3 |  | 1 |  | 1 |  |  |
| 1 | L'Europe signe l'accord avec l'Amérique du Sud, les tracteurs montent à Paris → Jouer l'accord : conquérir des marchés pour vins et fromages | 0.2 | 0 |  | 1 |  |  | -1 |  |
| 1 | L'Europe signe l'accord avec l'Amérique du Sud, les tracteurs montent à Paris → Interdire la viande produite avec des produits interdits chez nous | 0 | 0 | -1 |  |  |  | 1 |  |
| 1 | La canicule tue en silence → Plan d'alerte et registre des personnes fragiles | -0.05 | 0 |  |  |  | 2 |  | 2 |
| 1 | La canicule tue en silence → Travailler un jour férié pour financer l'aide aux aînés | 2.4 | 0 | -1 |  |  | -1 |  | 1 |
| 1 | La canicule tue en silence → Climatiser les maisons de retraite et les hôpitaux | 0 | -0.3 |  |  | 1 |  |  | 2 |
| 1 | La canicule tue en silence → Recruter des soignants dans les maisons de retraite | -1 | 0 |  | 1 |  |  |  | 3 |
| 1 | La canicule tue en silence → Planter des arbres dans les villes et les cours d'école | -0.3 | 0 |  | 1 | -1 |  |  | 1 |
| 1 | On se baigne de nouveau dans la Seine → Ouvrir d'autres plages gratuites et surveillées | -0.005 | 0 |  |  |  | 1 |  |  |
| 1 | On se baigne de nouveau dans la Seine → Investir encore contre les débordements d'égouts | -0.05 | 0 |  |  | -1 |  |  | 1 |
| 1 | On se baigne de nouveau dans la Seine → Fermer dès le moindre doute sur l'eau | 0 | 0 |  |  |  | -1 |  |  |
| 1 | On se baigne de nouveau dans la Seine → Arrêter de financer la baignade, garder l'argent | 0.05 | 0 |  |  | 1 |  |  | -1 |
| 1 | On se baigne de nouveau dans la Seine → Rendre baignables les rivières de toutes les grandes villes | -0.2 | 0 |  |  | -1 | 1 |  | 1 |
| 2 | Le train de nuit pour Nice peut-il revenir ? → Subventionner le train de nuit pour le relancer | -0.03 | 0 |  |  |  |  |  | 1 |
| 2 | Le train de nuit pour Nice peut-il revenir ? → Laisser la ligne fermée, elle n'est pas rentable | 0.02 | 0 |  |  |  |  |  | -1 |
| 2 | Le train de nuit pour Nice peut-il revenir ? → Confier la ligne à une compagnie choisie sur appel d'offres | 0.01 | 0 |  |  |  |  |  | 1 |
| 2 | Le train de nuit pour Nice peut-il revenir ? → Financer le train par une petite taxe sur les vols | 0.01 | 0 |  |  |  |  |  | 1 |
| 2 | Le train de nuit pour Nice peut-il revenir ? → Racheter des voitures-lits et rouvrir dix lignes | -0.05 | -0.5 |  |  | -1 |  |  | 2 |
| 2 | Record absolu de chaleur, le brevet est reporté → Rénover et végétaliser toutes les écoles | -0.5 | 0 |  |  |  |  |  | 1 |
| 2 | Record absolu de chaleur, le brevet est reporté → Adapter le calendrier scolaire aux fortes chaleurs | 0 | 0 |  |  |  | -1 |  |  |
| 2 | Record absolu de chaleur, le brevet est reporté → Installer la climatisation dans les écoles | -0.2 | 0 |  |  |  |  |  | 1 |
| 2 | Record absolu de chaleur, le brevet est reporté → Financer l'adaptation par une taxe sur les climatiseurs | 0.05 | 0 | -1 |  |  |  |  |  |
| 2 | Record absolu de chaleur, le brevet est reporté → Reporter les travaux dans les écoles pour tenir le budget | 0.2 | 0 |  |  |  |  |  | -1 |
| 2 | Les bijoux de la Couronne volés au Louvre → Plan d'urgence pour la sécurité des musées | 0 | -0.1 |  |  |  |  |  | 1 |
| 2 | Les bijoux de la Couronne volés au Louvre → Billet plus cher pour les visiteurs hors d'Europe | 0.03 | 0 |  |  |  | -1 |  |  |
| 2 | Les bijoux de la Couronne volés au Louvre → Laisser chaque musée gérer sa sécurité | 0 | 0 |  |  |  |  |  | -1 |
| 2 | Les bijoux de la Couronne volés au Louvre → Confier la surveillance à des sociétés privées | 0.01 | 0 |  | 1 |  |  |  | -1 |
| 2 | Les bijoux de la Couronne volés au Louvre → Recruter des gardiens dans tous les musées publics | -0.05 | 0 |  | 1 |  |  |  | 1 |
| 2 | Le budget sera-t-il adopté sans vote ? → Faire adopter le budget sans vote | 0.3 | 0 |  |  |  | -1 |  | 1 |
| 2 | Le budget sera-t-il adopté sans vote ? → Négocier un accord avec les oppositions | -0.3 | 0 |  |  |  | 1 |  |  |
| 2 | Le budget sera-t-il adopté sans vote ? → Reconduire le budget de l'an dernier | 0 | 0 |  |  |  |  |  |  |
| 3 | Les piscines ferment, faute de maîtres-nageurs → Payer la formation des maîtres-nageurs | -0.02 | 0 |  | 1 |  |  |  |  |
| 3 | Les piscines ferment, faute de maîtres-nageurs → Mieux payer les maîtres-nageurs municipaux | -0.02 | 0 | 1 |  |  |  |  |  |
| 3 | Les piscines ferment, faute de maîtres-nageurs → Confier les piscines à des entreprises privées | 0.02 | 0 | -1 |  |  |  |  |  |
| 3 | Les piscines ferment, faute de maîtres-nageurs → Autoriser des surveillants moins diplômés l'été | 0.01 | 0 |  |  |  |  |  | 1 |
| 3 | Le plus grand incendie depuis plus de 70 ans → Acheter des avions bombardiers d'eau | -0.05 | -0.5 |  |  |  |  | 1 | 1 |
| 3 | Le plus grand incendie depuis plus de 70 ans → Partager les avions avec les pays européens | -0.03 | 0 |  |  |  |  | -1 | 1 |
| 3 | Le plus grand incendie depuis plus de 70 ans → Débroussaillement obligatoire, avec amendes | 0.02 | 0 |  |  | -1 | -1 |  |  |
| 3 | Le plus grand incendie depuis plus de 70 ans → Replanter des vignes et des cultures coupe-feu | -0.05 | 0 |  | 1 | -1 |  |  |  |
| 3 | Le plus grand incendie depuis plus de 70 ans → Recruter des forestiers publics pour entretenir les bois | -0.1 | 0 |  | 1 | -1 |  |  | 1 |
| 3 | L'arme atomique française pour protéger l'Europe ? → Associer davantage les Européens | -0.5 | 0 |  |  |  |  | 1 |  |
| 3 | L'arme atomique française pour protéger l'Europe ? → Garder une dissuasion strictement nationale | 0 | 0 |  |  |  |  | 1 |  |
| 3 | L'arme atomique française pour protéger l'Europe ? → Faire payer les partenaires | 0.5 | 0 |  |  |  |  |  |  |
| 3 | L'arme atomique française pour protéger l'Europe ? → Réduire l'arsenal et relancer le désarmement | 1 | 0 |  |  |  | 1 | -2 |  |
| 3 | Notre-Dame rouvre : faut-il payer pour entrer ? → Garder l'entrée gratuite pour tous | 0 | 0 |  |  |  | 1 |  |  |
| 3 | Notre-Dame rouvre : faut-il payer pour entrer ? → Faire payer 5 € aux touristes pour le patrimoine | 0.05 | 0 |  |  |  | -1 |  | 1 |
| 3 | Notre-Dame rouvre : faut-il payer pour entrer ? → Réduire l'avantage fiscal des très gros dons | 0.05 | 0 |  |  |  | -1 |  |  |
| 3 | Notre-Dame rouvre : faut-il payer pour entrer ? → Utiliser les dons restants pour les abords et l'accueil | 0 | 0 |  |  |  | 1 |  |  |
| 3 | Notre-Dame rouvre : faut-il payer pour entrer ? → Lancer un grand plan pour les églises de village | -0.1 | 0 |  | 1 |  | 1 |  |  |
| 3 | Faire payer une partie de leur détention aux détenus ? → Instaurer une contribution forfaitaire par jour | 0.1 | 0 |  |  |  | -1 |  |  |
| 3 | Faire payer une partie de leur détention aux détenus ? → Prélever seulement sur le travail en prison | 0.03 | 0 |  | 1 |  |  |  |  |
| 3 | Faire payer une partie de leur détention aux détenus ? → Ne rien faire payer, investir dans la réinsertion | -0.2 | 0 |  |  |  | 1 |  |  |
| 4 | Les données de millions de demandeurs d'emploi volées → Créer une agence de cybersécurité pour les services publics | -0.2 | 0 |  |  |  |  | 1 | 1 |
| 4 | Les données de millions de demandeurs d'emploi volées → Obliger la double authentification et limiter les accès | 0 | 0 |  |  |  |  |  | -1 |
| 4 | Les données de millions de demandeurs d'emploi volées → Garder moins de données et effacer les anciennes | 0.01 | 0 |  |  |  |  |  | -1 |
| 4 | Les données de millions de demandeurs d'emploi volées → Sanctionner les prestataires informatiques fautifs | 0.03 | 0 |  | -1 |  |  |  |  |
| 4 | Faut-il faire payer plus cher l'université ? → Hausse forte avec exonération des boursiers | 1.5 | 0 |  |  |  | -2 |  | 2 |
| 4 | Faut-il faire payer plus cher l'université ? → Hausse modérée et progressive | 0.5 | 0 |  |  |  | -1 |  | 1 |
| 4 | Faut-il faire payer plus cher l'université ? → Garder des frais bas, l'État paie | -1.5 | 0 |  |  |  | 1 |  | 2 |
| 4 | Faut-il faire payer plus cher l'université ? → Faire payer surtout les étudiants étrangers | 0.4 | 0 |  |  |  | -1 |  | 1 |
| 4 | Bruxelles et les six nouveaux réacteurs → Accepter les contreparties demandées | 0 | 0 |  |  | -1 |  | -1 |  |
| 4 | Bruxelles et les six nouveaux réacteurs → Refuser et financer seul, quoi qu'il en coûte | -0.5 | 0 |  |  |  |  | 1 |  |
| 4 | Bruxelles et les six nouveaux réacteurs → Négocier un compromis, quitte à attendre | 0.01 | 0 |  |  |  |  |  |  |
| 4 | Fauteuils roulants : le remboursement à 100 % peine à s'appliquer → Garantir le choix du fauteuil sans reste à charge | -0.4 | 0 |  |  |  | 2 |  | 1 |
| 4 | Fauteuils roulants : le remboursement à 100 % peine à s'appliquer → Corriger les délais sans changer les plafonds | -0.1 | 0 |  |  |  |  |  | 1 |
| 4 | Fauteuils roulants : le remboursement à 100 % peine à s'appliquer → Laisser le dispositif se rôder | 0 | 0 |  |  |  |  |  |  |
| 5 | Pas d'antibiotique pour les enfants → Aider à relocaliser la production en France | 0 | -0.1 |  | 1 |  |  | 1 |  |
| 5 | Pas d'antibiotique pour les enfants → Imposer des stocks de quatre mois aux laboratoires | 0 | 0 |  |  |  |  |  | 1 |
| 5 | Pas d'antibiotique pour les enfants → Vendre les antibiotiques à l'unité | 0.01 | 0 |  |  |  |  |  | 1 |
| 5 | Pas d'antibiotique pour les enfants → Créer un fabricant public de médicaments | -0.1 | -0.3 |  | 1 |  |  | 2 |  |
| 5 | Pas d'antibiotique pour les enfants → Doubler la somme payée par le patient sur chaque boîte | 0.75 | 0 | -1 |  |  | -1 |  |  |
| 5 | Une maladie de la peau frappe les vaches des Alpes → Abattre tout le troupeau touché, comme la règle le prévoit | -0.1 | 0 |  | -1 |  | -1 | 1 |  |
| 5 | Une maladie de la peau frappe les vaches des Alpes → Vacciner tous les bovins du pays | -0.3 | 0 |  | -1 |  |  |  | 1 |
| 5 | Une maladie de la peau frappe les vaches des Alpes → N'abattre que les bêtes malades et vacciner autour | 0 | 0 |  |  |  | 1 |  |  |
| 5 | Une maladie de la peau frappe les vaches des Alpes → Faire payer les contrôles par une cotisation des filières | 0.1 | 0 | -1 |  |  |  |  |  |
| 5 | Une maladie de la peau frappe les vaches des Alpes → Déclencher la clause de sauvegarde sur la viande importée | 0 | 0 | -1 | 1 |  |  | 1 |  |
| 5 | Faute de neige, la station de ski ferme pour de bon → Payer des canons à neige pour sauver la saison | -0.01 | 0 |  | 1 |  |  |  |  |
| 5 | Faute de neige, la station de ski ferme pour de bon → Aider le village à vivre du tourisme toute l'année | 0 | 0 |  | -1 |  | 1 |  |  |
| 5 | Faute de neige, la station de ski ferme pour de bon → Laisser fermer, sans argent public | 0.01 | 0 |  | -1 |  | -1 |  |  |
| 5 | Faute de neige, la station de ski ferme pour de bon → Confier la station à un groupe privé du tourisme | 0.01 | 0 | -1 | 1 |  |  |  |  |
| 5 | Une brume de pollution sur Lyon → Circulation alternée : un jour sur deux selon la plaque | 0 | 0 |  |  | -1 | -1 |  |  |
| 5 | Une brume de pollution sur Lyon → Transports en commun gratuits pendant le pic | -0.005 | 0 |  |  | -1 | 1 |  |  |
| 5 | Une brume de pollution sur Lyon → N'autoriser que les voitures les moins polluantes | 0 | 0 |  |  | -2 | -1 |  |  |
| 5 | Une brume de pollution sur Lyon → Simple conseil de limiter ses trajets | 0 | 0 |  |  | 1 | 1 |  |  |
| 5 | Une brume de pollution sur Lyon → Faire payer l'entrée des voitures en ville | 0.01 | 0 |  |  | -1 | -1 |  |  |
| 6 | L'impôt sur l'épargne augmente → Monter la flat tax à 35 % | 1.5 | 0 |  | -1 |  | 1 |  |  |
| 6 | L'impôt sur l'épargne augmente → Revenir à 30 % | -0.8 | 0 | 1 |  |  | -1 |  |  |
| 6 | L'impôt sur l'épargne augmente → Garder 31,4 % | 0 | 0 |  |  |  |  |  |  |
| 6 | Le virus revient : faut-il confiner ? → Confiner et payer les salaires : « quoi qu'il en coûte » | 0 | -70 | 2 | 4 |  | 1 |  | 2 |
| 6 | Le virus revient : faut-il confiner ? → Aider seulement les secteurs fermés | 0 | -30 |  | 2 |  |  |  | 1 |
| 6 | Le virus revient : faut-il confiner ? → Prêts garantis plutôt que subventions | 0 | -0.5 |  | 2 |  |  |  |  |
| 6 | Le virus revient : faut-il confiner ? → Pas de confinement strict, protéger les plus fragiles | 0 | 0 |  | 1 |  | -2 |  | -4 |
| 6 | Le virus revient : faut-il confiner ? → Rétablir l'impôt sur la fortune pour payer la crise | 1.8 | 0 |  | -1 |  | 1 |  |  |
| 6 | Les pêcheurs de Boulogne privés d'eaux britanniques → Indemniser les bateaux bloqués au port | 0 | -0.03 |  |  |  | 1 |  |  |
| 6 | Les pêcheurs de Boulogne privés d'eaux britanniques → Payer la casse des bateaux de ceux qui arrêtent | 0 | -0.02 |  |  |  | -1 | -1 |  |
| 6 | Les pêcheurs de Boulogne privés d'eaux britanniques → Bloquer les arrivages britanniques dans nos ports | -0.005 | 0 |  |  |  |  | 1 | -1 |
| 6 | Les pêcheurs de Boulogne privés d'eaux britanniques → Laisser l'Union européenne négocier les licences | 0 | 0 |  |  |  |  | -1 |  |
| 6 | Les pêcheurs de Boulogne privés d'eaux britanniques → Saisir le tribunal prévu par l'accord avec Londres | 0 | 0 |  |  |  |  | 1 |  |
| 6 | Six réacteurs commandés, huit en option : on continue ? → Lancer les six et décider des huit plus tard | -2 | 0 |  | 1 | -1 |  | 2 |  |
| 6 | Six réacteurs commandés, huit en option : on continue ? → Commander les quatorze maintenant | -4 | 0 |  | 2 | -2 |  | 4 |  |
| 6 | Six réacteurs commandés, huit en option : on continue ? → Geler les EPR2 et miser sur les renouvelables | 1 | 0 |  |  | 1 |  | -1 |  |
| 7 | Nuits d'émeutes après la mort d'un adolescent → Renforts massifs de police et couvre-feux locaux | -0.1 | 0 |  |  |  | -1 |  | 1 |
| 7 | Nuits d'émeutes après la mort d'un adolescent → Plan pour les quartiers : écoles, emploi, transports | -0.5 | 0 |  | 1 |  | 2 |  |  |
| 7 | Nuits d'émeutes après la mort d'un adolescent → Enquête indépendante et dialogue police-population | -0.01 | 0 |  |  |  | 1 |  |  |
| 7 | Nuits d'émeutes après la mort d'un adolescent → Faire payer les dégâts aux auteurs condamnés | 0.02 | 0 |  |  |  | -1 |  |  |
| 7 | Nuits d'émeutes après la mort d'un adolescent → Suspendre les allocations des parents de mineurs condamnés | 0.01 | 0 |  |  |  | -1 |  |  |
| 7 | Les deux dernières centrales à charbon → Convertir les deux au gaz et biogaz | -0.2 | 0 |  | 1 | 1 |  | 1 |  |
| 7 | Les deux dernières centrales à charbon → Fermer et reconvertir les sites | 0.1 | 0 |  | -1 | -1 |  |  |  |
| 7 | Les deux dernières centrales à charbon → Les garder en secours l'hiver | -0.1 | 0 |  |  | 1 |  | 1 |  |
| 7 | Fin de l'avion de combat commun avec l'Allemagne → Construire seuls le successeur | -0.6 | 0 |  | 1 |  |  | 2 |  |
| 7 | Fin de l'avion de combat commun avec l'Allemagne → Chercher d'autres partenaires | -0.2 | 0 |  |  |  |  | 1 |  |
| 7 | Fin de l'avion de combat commun avec l'Allemagne → Moderniser le Rafale | 0 | 0 |  | 1 |  |  |  |  |
| 7 | Les stations-service à sec → Réquisitionner les grévistes | 0 | 0 |  |  |  | -1 |  |  |
| 7 | Les stations-service à sec → Taxer les superprofits pour financer les hausses de salaires | 0.5 | 0 | 1 | -1 |  |  |  |  |
| 7 | Les stations-service à sec → Puiser dans les stocks stratégiques | 0 | 0 |  |  |  |  | -1 |  |
| 7 | Les stations-service à sec → Baisser les taxes sur le carburant pendant la crise | -0.8 | 0 | 2 |  |  |  |  |  |
| 8 | Deux immeubles s'effondrent au cœur de la ville → Lancer un grand plan de rénovation des quartiers anciens | -0.2 | 0 |  |  |  | 1 |  | 1 |
| 8 | Deux immeubles s'effondrent au cœur de la ville → Sanctionner durement les marchands de sommeil | 0.02 | 0 |  |  |  | 1 |  |  |
| 8 | Deux immeubles s'effondrent au cœur de la ville → Obliger un diagnostic de solidité avant chaque location | 0 | 0 | -1 |  |  |  |  | 1 |
| 8 | Deux immeubles s'effondrent au cœur de la ville → Reloger les familles évacuées à l'hôtel aux frais de l'État | 0 | -0.05 |  |  |  | 1 |  |  |
| 8 | Deux immeubles s'effondrent au cœur de la ville → Taxer davantage les logements vides et dégradés | 0.03 | 0 |  |  |  |  |  | 1 |
| 8 | La Grèce au bord de la sortie de l'euro → Prêter vite à la Grèce, avec des conditions allégées | 0 | 0 |  |  |  | 1 | -1 |  |
| 8 | La Grèce au bord de la sortie de l'euro → Laisser la Grèce sortir de l'euro | 0 | -2 | -1 |  |  |  | 1 |  |
| 8 | La Grèce au bord de la sortie de l'euro → Effacer une partie de la dette grecque | -0.2 | 0 |  |  |  | 1 | -1 |  |
| 8 | La Grèce au bord de la sortie de l'euro → Prêter seulement contre des réformes strictes | 0.1 | 0 |  |  |  | -1 | 1 |  |
| 8 | La Grèce au bord de la sortie de l'euro → Emprunter ensemble en Europe pour aider la Grèce | 0 | 0 |  |  |  | 1 | -1 |  |
| 8 | Le pays passe en alerte maximale → Plus de patrouilles dans les gares et autour des écoles | -0.05 | 0 |  |  |  |  |  | 1 |
| 8 | Le pays passe en alerte maximale → Contrôler les sacs à l'entrée des lieux publics | -0.01 | 0 |  |  |  | -1 |  |  |
| 8 | Le pays passe en alerte maximale → Former les habitants aux gestes qui sauvent | -0.01 | 0 |  |  |  | 1 |  | 1 |
| 8 | Le pays passe en alerte maximale → Garder le niveau d'alerte habituel | 0 | 0 |  |  |  | 1 |  |  |
| 8 | Le pays passe en alerte maximale → Expulser les étrangers fichés pour radicalisation | 0 | 0 |  |  |  | -1 | 1 |  |
| 8 | Démanteler pour de bon la centrale de Fessenheim ? → Démanteler et créer une zone d'activités | -0.1 | 0 |  | 1 |  |  |  |  |
| 8 | Démanteler pour de bon la centrale de Fessenheim ? → Garder le site pour de nouveaux réacteurs | -0.3 | 0 |  |  | -1 |  | 1 |  |
| 8 | Démanteler pour de bon la centrale de Fessenheim ? → Y installer un grand parc solaire | -0.05 | 0 |  |  | -1 |  |  |  |
| 9 | Du lait pour bébé contaminé à la salmonelle → Recruter des inspecteurs de l'alimentation | -0.06 | 0 |  |  |  |  |  | 1 |
| 9 | Du lait pour bébé contaminé à la salmonelle → Faire payer les contrôles aux industriels | 0.05 | 0 | -1 |  |  |  |  | 1 |
| 9 | Du lait pour bébé contaminé à la salmonelle → Sanctionner lourdement l'entreprise | 0.02 | 0 |  | -1 |  | 1 |  |  |
| 9 | Du lait pour bébé contaminé à la salmonelle → Obliger les magasins à bloquer en caisse les produits rappelés | 0 | 0 |  |  |  |  |  | 1 |
| 9 | Du lait pour bébé contaminé à la salmonelle → Indemniser les familles, sans changer les règles | -0.01 | 0 |  |  |  | 1 |  |  |
| 9 | La pêche fermée un mois pour sauver les dauphins → Fermer la pêche et indemniser les pêcheurs | -0.08 | 0 |  |  | -1 | 1 |  |  |
| 9 | La pêche fermée un mois pour sauver les dauphins → Équiper les bateaux de répulsifs et de caméras | 0 | 0 |  | 1 |  |  |  |  |
| 9 | La pêche fermée un mois pour sauver les dauphins → Fermer sans indemniser | 0.05 | 0 |  | -2 |  | -1 |  |  |
| 9 | La pêche fermée un mois pour sauver les dauphins → Demander à l'Europe d'assouplir la règle | 0.02 | 0 |  | 1 | 1 |  |  |  |
| 9 | La pêche fermée un mois pour sauver les dauphins → Taxer le poisson vendu pour financer la protection | 0.04 | 0 | -1 |  |  |  |  |  |
| 9 | Cours le matin, sport et ateliers l'après-midi ? → Généraliser avec des activités gratuites | -0.6 | 0 |  | 1 |  | 2 |  | 1 |
| 9 | Cours le matin, sport et ateliers l'après-midi ? → Tester dans quelques villes volontaires | -0.05 | 0 |  |  |  |  |  | 1 |
| 9 | Cours le matin, sport et ateliers l'après-midi ? → Garder les horaires actuels | 0 | 0 |  |  |  | -1 |  |  |
| 9 | Une IA française pour rester indépendants ? → Réserver les marchés publics à l'IA européenne | -0.1 | 0 |  |  |  |  | 2 |  |
| 9 | Une IA française pour rester indépendants ? → Financer de grands centres de calcul | -1 | 0 |  | 1 | 1 |  | 1 |  |
| 9 | Une IA française pour rester indépendants ? → Laisser jouer la concurrence | 0 | 0 |  |  |  |  | -1 |  |
| 10 | Des familles fuient la guerre en Ukraine → Accueillir largement, avec logement et allocation | -0.6 | 0 |  |  |  | 1 |  | -1 |
| 10 | Des familles fuient la guerre en Ukraine → Loger les familles chez des habitants volontaires | -0.2 | 0 |  |  |  | 2 |  |  |
| 10 | Des familles fuient la guerre en Ukraine → Aider surtout les pays voisins de l'Ukraine | -0.1 | 0 |  |  |  | -1 | 1 |  |
| 10 | Des familles fuient la guerre en Ukraine → Accueillir en misant sur le travail plutôt que les allocations | 0.05 | 0 |  | 1 |  | -1 |  |  |
| 10 | Des familles fuient la guerre en Ukraine → Payer l'aide avec les revenus des avoirs russes gelés | 0.1 | 0 |  |  |  | 1 | 1 |  |
| 10 | Les hauts-fourneaux de Florange s'éteignent → Nationaliser l'usine le temps de trouver un repreneur | -0.1 | -1 |  | 1 |  |  | 2 |  |
| 10 | Les hauts-fourneaux de Florange s'éteignent → Accord : pas de licenciement, reclassement sur place | 0 | 0 |  | -1 |  | -1 |  |  |
| 10 | Les hauts-fourneaux de Florange s'éteignent → Taxer l'acier importé selon son carbone | 0.1 | 0 | -1 |  | -1 |  | 1 |  |
| 10 | Les hauts-fourneaux de Florange s'éteignent → Laisser fermer et aider la reconversion | -0.03 | 0 |  | -2 |  | -1 |  |  |
| 10 | Les hauts-fourneaux de Florange s'éteignent → Faire rembourser les aides publiques si l'usine ferme | 0.05 | 0 |  | -1 |  | 1 |  |  |
| 10 | Plus de moutarde dans les rayons → Aider les agriculteurs à cultiver la moutarde en France | -0.01 | 0 |  |  |  |  | 1 |  |
| 10 | Plus de moutarde dans les rayons → Laisser le marché s'ajuster | 0 | 0 | -1 |  |  |  |  |  |
| 10 | Plus de moutarde dans les rayons → Réserver la mention « Dijon » aux graines françaises | 0 | 0 | -1 |  |  |  | 1 |  |
| 10 | Plus de moutarde dans les rayons → Faire financer un stock de sécurité par les industriels | 0.01 | 0 | -1 |  |  |  | 1 |  |
| 11 | Une tempête géante prive la Bretagne d'électricité → Envoyer des électriciens de toute la France | 0 | -0.1 |  |  |  | 1 |  | 1 |
| 11 | Une tempête géante prive la Bretagne d'électricité → Laisser le gestionnaire du réseau payer seul | 0 | 0 |  |  |  | -1 |  |  |
| 11 | Une tempête géante prive la Bretagne d'électricité → Enterrer les lignes électriques des campagnes | -0.3 | 0 | -1 |  |  |  |  | 1 |
| 11 | Une tempête géante prive la Bretagne d'électricité → Obliger les propriétaires à élaguer près des lignes | 0.02 | 0 |  |  |  | -1 |  | 1 |
| 11 | Une tempête géante prive la Bretagne d'électricité → Créer un fonds tempêtes payé par les assurances | 0.2 | 0 | -1 |  |  | 1 |  |  |
| 11 | L'armée française a quitté l'Afrique de l'Ouest → Partenariats d'égal à égal, sans bases | 0.3 | 0 |  |  |  | 1 | -1 |  |
| 11 | L'armée française a quitté l'Afrique de l'Ouest → Recentrer l'armée sur l'Europe | 0.2 | 0 |  |  |  |  | 1 |  |
| 11 | L'armée française a quitté l'Afrique de l'Ouest → Garder une capacité d'intervention rapide | -0.2 | 0 |  |  |  |  | 1 |  |
| 11 | L'armée française a quitté l'Afrique de l'Ouest → Augmenter l'aide au développement | -0.3 | 0 |  |  |  | 1 |  |  |
| 11 | Des bitcoins dans les réserves de l'État ? → Créer une petite réserve de bitcoins | -0.5 | 0 |  |  | 1 |  | 1 |  |
| 11 | Des bitcoins dans les réserves de l'État ? → Garder seulement de l'or | 0 | 0 |  |  |  |  |  |  |
| 11 | Des bitcoins dans les réserves de l'État ? → Encadrer plutôt les cryptomonnaies | 0 | 0 |  |  |  | 1 |  |  |
| 11 | Plus de beurre au supermarché → Rouvrir les négociations entre fabricants et supermarchés | 0 | 0 | -1 | 1 |  |  |  |  |
| 11 | Plus de beurre au supermarché → Laisser les prix s'ajuster tout seuls | 0 | 0 |  |  |  | -1 |  |  |
| 11 | Plus de beurre au supermarché → Limiter le nombre de plaquettes par client | 0 | 0 |  |  |  | 1 |  |  |
| 11 | Plus de beurre au supermarché → Importer du beurre d'autres pays d'Europe | 0 | 0 | 1 |  |  |  | -1 |  |
| 11 | Plus de beurre au supermarché → Plafonner les marges des supermarchés sur le beurre | 0 | 0 | 1 | -1 |  |  |  |  |
| 12 | Bruxelles interdit la fusion de deux géants du train → Accepter la décision et laisser chaque entreprise seule | 0 | 0 |  |  |  |  | -1 |  |
| 12 | Bruxelles interdit la fusion de deux géants du train → Demander de changer les règles européennes de concurrence | 0 | 0 |  |  |  |  | 1 |  |
| 12 | Bruxelles interdit la fusion de deux géants du train → Faire entrer l'État au capital du groupe français | 0 | -0.5 |  |  |  |  | 2 |  |
| 12 | Bruxelles interdit la fusion de deux géants du train → Réserver les commandes publiques aux trains faits en Europe | -0.05 | 0 |  | 1 |  |  | 1 |  |
| 12 | Bruxelles interdit la fusion de deux géants du train → Vendre des parts de l'État pour financer l'innovation | 0 | 0.3 |  |  |  |  | -1 |  |
| 12 | Une tempête submerge la côte vendéenne → Racheter et détruire les maisons les plus exposées | 0 | -0.3 |  |  |  | -1 |  |  |
| 12 | Une tempête submerge la côte vendéenne → Rehausser les digues de tout le littoral | -0.05 | -0.5 |  | 1 |  | 1 |  |  |
| 12 | Une tempête submerge la côte vendéenne → Interdire de construire en zone de submersion | 0.02 | 0 | -1 |  |  |  |  |  |
| 12 | Une tempête submerge la côte vendéenne → Indemniser vite et reconstruire sur place | 0 | -0.4 |  |  |  | 1 |  |  |
| 12 | Une tempête submerge la côte vendéenne → Augmenter la surprime « catastrophes naturelles » des assurances | 0.2 | 0 | -1 |  |  |  |  | 1 |
| 12 | Des feux de forêt allumés volontairement → Peines beaucoup plus lourdes pour les incendiaires | 0 | 0 |  |  |  | 1 |  |  |
| 12 | Des feux de forêt allumés volontairement → Drones et guetteurs dans les massifs | -0.1 | 0 |  |  | -1 |  |  | 1 |
| 12 | Des feux de forêt allumés volontairement → Débroussaillage et prévention auprès des jeunes | -0.05 | 0 |  |  | -1 | 1 |  |  |
| 13 | Des groupes de niveau au collège → Généraliser les groupes de niveau | -0.3 | 0 |  |  |  | -1 |  | 1 |
| 13 | Des groupes de niveau au collège → Laisser chaque collège décider | 0 | 0 |  |  |  | -1 |  |  |
| 13 | Des groupes de niveau au collège → Réduire la taille de toutes les classes | -0.6 | 0 |  |  |  |  |  | 2 |
| 13 | Des groupes de niveau au collège → Remplacer les groupes par du soutien en ligne | 0.1 | 0 |  |  |  |  |  | -1 |
| 13 | Des groupes de niveau au collège → Orienter plus tôt vers des filières professionnelles | 0.05 | 0 |  | 1 |  | -1 |  |  |
| 13 | 151 territoires en manque de médecins → Obliger les médecins à venir deux jours par mois | -0.05 | 0 |  |  |  | -1 |  | 3 |
| 13 | 151 territoires en manque de médecins → Mieux payer les médecins volontaires | -0.3 | 0 |  |  |  |  |  | 2 |
| 13 | 151 territoires en manque de médecins → Confier plus de soins aux pharmaciens et infirmiers | 0.1 | 0 |  |  |  |  |  | 2 |
| 13 | 151 territoires en manque de médecins → Former beaucoup plus de médecins dans les facultés | -0.4 | 0 |  | 1 |  |  |  | 1 |
| 13 | 151 territoires en manque de médecins → Ouvrir des centres de santé avec des médecins salariés | -0.15 | 0 |  | 1 |  |  |  | 2 |
| 13 | Les vélos en libre-service ne marchent plus → Reprendre le service en régie publique | -0.01 | 0 |  |  |  |  |  | 1 |
| 13 | Les vélos en libre-service ne marchent plus → Infliger des pénalités et laisser l'opérateur réparer | 0.01 | 0 |  |  |  |  |  | -1 |
| 13 | Les vélos en libre-service ne marchent plus → Ouvrir la ville aux vélos privés sans station | 0.01 | 0 |  |  |  | -1 |  | 1 |
| 13 | Les vélos en libre-service ne marchent plus → Rembourser les abonnés aux frais de l'opérateur | 0 | 0 |  |  |  | 1 |  |  |
| 13 | Transformer les bureaux vides en logements → Taxer les bureaux vides | 0.2 | 0 |  |  |  | 1 |  |  |
| 13 | Transformer les bureaux vides en logements → Subventionner les transformations | -0.4 | 0 | 1 | 1 |  |  |  |  |
| 13 | Transformer les bureaux vides en logements → Laisser faire la loi actuelle | 0 | 0 |  |  |  |  |  |  |
| 14 | L'IA va-t-elle prendre nos emplois ? → Grand plan de formation aux métiers de l'IA | -1 | 0 |  | 1 |  |  |  | 1 |
| 14 | L'IA va-t-elle prendre nos emplois ? → Taxer les entreprises qui remplacent des salariés par l'IA | 1 | 0 |  |  |  | 1 | -1 |  |
| 14 | L'IA va-t-elle prendre nos emplois ? → Laisser le marché s'adapter | 0 | 0 |  | -1 |  |  | 1 |  |
| 14 | Mayotte : faut-il aller plus loin sur le droit du sol ? → Supprimer le droit du sol à Mayotte | 0.05 | 0 |  |  |  | -2 | 1 |  |
| 14 | Mayotte : faut-il aller plus loin sur le droit du sol ? → Plus de moyens en mer contre les traversées | -0.2 | 0 |  |  |  |  | 1 |  |
| 14 | Mayotte : faut-il aller plus loin sur le droit du sol ? → Investir dans les écoles, l'eau et les hôpitaux | -0.6 | 0 |  |  |  | 1 |  | 2 |
| 14 | Mayotte : faut-il aller plus loin sur le droit du sol ? → Coopérer avec les Comores contre les départs | -0.1 | 0 |  |  |  | 1 |  |  |
| 14 | La maternité de la petite ville ferme → Rouvrir la maternité avec des médecins intérimaires | -0.02 | 0 |  |  |  |  |  | 1 |
| 14 | La maternité de la petite ville ferme → Garder la fermeture, avec un hébergement près du grand hôpital | 0.01 | 0 |  |  |  | -1 |  | -1 |
| 14 | La maternité de la petite ville ferme → Créer un centre de suivi tenu par des sages-femmes | 0 | 0 |  |  |  |  |  | 1 |
| 14 | La maternité de la petite ville ferme → Payer une équipe d'urgence de garde la nuit | -0.01 | 0 |  |  |  |  |  | 1 |
| 15 | Le Nord sous l'eau pendant des semaines → Racheter les maisons les plus exposées | -0.4 | 0 |  |  |  | 1 |  | 1 |
| 15 | Le Nord sous l'eau pendant des semaines → Envoyer l'armée et des pompes en urgence | 0 | 0 |  |  |  | 1 |  |  |
| 15 | Le Nord sous l'eau pendant des semaines → Aider les communes à curer les canaux | -0.1 | 0 |  |  |  |  |  | 1 |
| 15 | Le Nord sous l'eau pendant des semaines → Relever la surprime d'assurance catastrophes naturelles | 0.4 | 0 | -1 |  |  |  |  |  |
| 15 | Le Nord sous l'eau pendant des semaines → Indemniser chaque foyer inondé sans attendre l'assurance | -0.1 | 0 | 1 |  |  | 1 |  |  |
| 15 | Grève record dans les trains et le métro → Retirer la réforme pour apaiser | -0.4 | 0 |  |  |  | 2 |  |  |
| 15 | Grève record dans les trains et le métro → Tenir bon et aller au vote | 0.5 | -0.3 |  | -1 |  | -2 |  |  |
| 15 | Grève record dans les trains et le métro → Garder la réforme pour les seuls nouveaux salariés | 0.1 | 0 |  |  |  | -1 |  |  |
| 15 | Grève record dans les trains et le métro → Instaurer un service minimum garanti | 0 | 0 |  | 1 |  | -1 |  |  |
| 15 | Grève record dans les trains et le métro → Financer les retraites par plus de cotisations | 0.6 | 0 | -1 | -1 |  | 1 |  |  |
| 15 | Des algues vertes toxiques envahissent une plage → Ramasser les algues chaque jour | -0.01 | 0 |  |  |  | 1 |  |  |
| 15 | Des algues vertes toxiques envahissent une plage → Réduire les élevages dans les zones touchées | -0.03 | 0 |  | -1 |  |  |  |  |
| 15 | Des algues vertes toxiques envahissent une plage → Taxer les engrais azotés | 0.05 | 0 |  | -1 |  |  |  |  |
| 15 | Des algues vertes toxiques envahissent une plage → Payer les agriculteurs qui changent de pratiques | -0.02 | 0 |  |  |  | 1 |  |  |
| 15 | Des algues vertes toxiques envahissent une plage → Faire financer le ramassage par les élevages intensifs | 0.01 | 0 |  | -1 |  |  |  |  |
| 15 | Un drone de loisir bloque un aéroport régional → Amendes lourdes et immatriculation des drones | 0.02 | 0 |  |  |  |  |  | 1 |
| 15 | Un drone de loisir bloque un aéroport régional → Brouilleurs autour des aéroports | -0.05 | 0 |  |  |  |  | 1 | 1 |
| 15 | Un drone de loisir bloque un aéroport régional → Former les pilotes plutôt que punir | 0 | 0 |  |  |  | 1 |  |  |
| 16 | La Nouvelle-Calédonie s'embrase → État d'urgence et renforts de gendarmes | 0 | -0.2 |  |  |  | -1 |  | 1 |
| 16 | La Nouvelle-Calédonie s'embrase → Suspendre la réforme et rouvrir le dialogue | 0 | 0 |  |  |  | 2 | -1 |  |
| 16 | La Nouvelle-Calédonie s'embrase → Grand plan de reconstruction de l'économie | 0 | -1 |  | 2 |  | 1 |  |  |
| 16 | La Nouvelle-Calédonie s'embrase → Prêter plutôt que donner, contre des réformes locales | 0.05 | -0.3 |  | 1 |  | -1 |  |  |
| 16 | La Nouvelle-Calédonie s'embrase → Négocier un nouveau statut avec une large autonomie | 0 | 0 |  |  |  | 1 | -1 |  |
| 16 | Un cyclone ravage Mayotte → Voter une loi d'urgence qui accélère les chantiers | 0 | -1 |  |  |  | 1 |  | 2 |
| 16 | Un cyclone ravage Mayotte → Reconstruire en dur et résorber les bidonvilles | -0.05 | -0.5 |  |  |  | -1 |  | 2 |
| 16 | Un cyclone ravage Mayotte → Durcir les règles d'entrée et d'accès à la nationalité sur l'île | -0.05 | 0 |  |  |  | -2 | 2 |  |
| 16 | Un cyclone ravage Mayotte → Demander le fonds de solidarité de l'Union européenne | 0 | 0.1 |  |  |  |  |  | 1 |
| 16 | Un cyclone ravage Mayotte → Réduire les impôts de ceux qui investissent dans la reconstruction | -0.1 | 0 |  | 2 |  | -1 |  |  |
| 16 | 150 citoyens tirés au sort pour réduire le déficit → S'engager à soumettre leurs idées au vote | 0 | 0 |  |  |  | 2 |  |  |
| 16 | 150 citoyens tirés au sort pour réduire le déficit → Les écouter, sans engagement | 0 | 0 |  |  |  |  |  |  |
| 16 | 150 citoyens tirés au sort pour réduire le déficit → Préférer les experts | 0 | 0 |  |  |  | -1 |  |  |
| 17 | Une nouvelle plateforme trie les futurs étudiants → Ouvrir beaucoup plus de places à l'université | -0.4 | 0 |  |  |  | 1 |  | 1 |
| 17 | Une nouvelle plateforme trie les futurs étudiants → Assumer la sélection à l'entrée de la fac | 0.1 | 0 |  |  |  | -1 |  |  |
| 17 | Une nouvelle plateforme trie les futurs étudiants → Développer l'apprentissage après le bac | -0.3 | 0 |  | 1 |  |  |  |  |
| 17 | Une nouvelle plateforme trie les futurs étudiants → Augmenter les frais d'inscription, avec plus de bourses | 0.3 | 0 | -1 |  |  |  |  | 1 |
| 17 | Une nouvelle plateforme trie les futurs étudiants → Revenir au tirage au sort pour les filières pleines | 0 | 0 |  |  |  | -1 |  |  |
| 17 | Des airbags dangereux : 1,7 million de voitures à l'arrêt → Voiture de prêt gratuite pour tous | 0 | 0 | 1 |  |  |  |  | 1 |
| 17 | Des airbags dangereux : 1,7 million de voitures à l'arrêt → Amendes contre les constructeurs en retard | 0.1 | 0 |  |  |  |  |  | 1 |
| 17 | Des airbags dangereux : 1,7 million de voitures à l'arrêt → Vérifier au contrôle technique | 0 | 0 | -1 |  |  |  |  | 1 |
| 17 | Un seul chargeur pour tous les ordinateurs → Étendre aux autres appareils | 0 | 0 | 1 |  | -1 |  |  |  |
| 17 | Un seul chargeur pour tous les ordinateurs → Imposer aussi des batteries remplaçables | 0 | 0 |  |  | -1 |  |  |  |
| 17 | Un seul chargeur pour tous les ordinateurs → S'en tenir à la règle actuelle | 0 | 0 |  |  |  |  |  |  |
| 17 | Le nucléaire iranien : lever ou garder les sanctions ? → Garder toutes les sanctions | 0 | 0 |  |  |  |  | 1 |  |
| 17 | Le nucléaire iranien : lever ou garder les sanctions ? → Les lever pas à pas contre des contrôles | 0.1 | 0 |  |  |  | 1 |  |  |
| 17 | Le nucléaire iranien : lever ou garder les sanctions ? → Laisser les États-Unis négocier seuls | 0 | 0 |  |  |  |  | -1 |  |
| 18 | À Mayotte, l'eau ne coule plus qu'un jour sur trois → Distribuer gratuitement de l'eau en bouteille à tous | 0 | -0.1 |  |  |  | 1 |  | 1 |
| 18 | À Mayotte, l'eau ne coule plus qu'un jour sur trois → Couper l'eau à tour de rôle, sans aide de plus | 0 | 0 |  |  |  | -1 |  | -1 |
| 18 | À Mayotte, l'eau ne coule plus qu'un jour sur trois → Construire une grande usine de dessalement | -0.05 | 0 |  |  |  |  |  | 1 |
| 18 | À Mayotte, l'eau ne coule plus qu'un jour sur trois → Réparer les fuites, payé par le prix de l'eau | 0.02 | 0 | -1 |  |  |  |  | 1 |
| 18 | À Mayotte, l'eau ne coule plus qu'un jour sur trois → Faire payer plus cher les gros consommateurs d'eau | 0.01 | 0 | -1 |  |  | 1 |  |  |
| 18 | L'aciérie du Nord annonce des centaines de suppressions de postes → Nationaliser temporairement les usines | -1 | 0 |  | 2 |  |  | 2 |  |
| 18 | L'aciérie du Nord annonce des centaines de suppressions de postes → Demander à l'Europe des quotas sur l'acier importé | 0.05 | 0 | -1 | 1 |  |  |  |  |
| 18 | L'aciérie du Nord annonce des centaines de suppressions de postes → Aider à investir dans un acier moins polluant | -0.4 | 0 |  | 1 | -2 |  |  |  |
| 18 | L'aciérie du Nord annonce des centaines de suppressions de postes → Laisser l'entreprise décider et financer la reconversion | 0.2 | 0 |  | -2 |  | -1 |  |  |
| 18 | L'aciérie du Nord annonce des centaines de suppressions de postes → Exiger le remboursement des aides publiques reçues | 0.05 | 0 |  | -1 |  |  |  |  |
| 18 | Nos chercheurs et ingénieurs partent à l'étranger → Augmenter les salaires des chercheurs | -0.8 | 0 |  | 1 |  |  | 1 |  |
| 18 | Nos chercheurs et ingénieurs partent à l'étranger → Attirer les chercheurs étrangers | -0.3 | 0 |  |  |  |  | 1 |  |
| 18 | Nos chercheurs et ingénieurs partent à l'étranger → Avantage fiscal pour ceux qui reviennent | -0.1 | 0 |  |  |  | -1 | 1 |  |
| 19 | Les États-Unis capturent le président du Venezuela → Condamner l'intervention au nom du droit | 0 | 0 |  | -1 |  |  | 1 |  |
| 19 | Les États-Unis capturent le président du Venezuela → Saluer la fin d'un régime autoritaire | 0 | 0 |  |  |  |  | -1 |  |
| 19 | Les États-Unis capturent le président du Venezuela → Appeler à des élections sous contrôle de l'ONU | 0.02 | 0 |  |  |  | 1 |  |  |
| 19 | Les États-Unis capturent le président du Venezuela → Rapatrier les Français et aider les réfugiés | -0.1 | 0 |  |  |  | 1 |  |  |
| 19 | Londres paie, Paris surveille : à quel prix ? → Accepter l'accord et ses objectifs | 0.2 | 0 |  |  |  | 1 | -1 |  |
| 19 | Londres paie, Paris surveille : à quel prix ? → Exiger plus d'argent sans condition | 0.3 | 0 |  |  |  |  | 1 |  |
| 19 | Londres paie, Paris surveille : à quel prix ? → Ne plus faire la police pour Londres | -0.1 | 0 |  |  |  | -1 | 1 |  |
| 19 | Londres paie, Paris surveille : à quel prix ? → Une réponse européenne commune | 0 | 0 |  |  |  | 1 |  |  |
| 19 | Record d'animaux abandonnés pendant l'été → Stériliser les chats obligatoirement | -0.05 | 0 |  |  |  | 1 |  |  |
| 19 | Record d'animaux abandonnés pendant l'été → Aider les refuges | -0.1 | 0 |  |  |  | 1 |  | 1 |
| 19 | Record d'animaux abandonnés pendant l'été → Punir plus fort l'abandon | 0.02 | 0 |  |  |  |  |  |  |
| 19 | La dernière usine d'électroménager du pays ferme → Financer la reprise par les salariés en coopérative | -0.05 | 0 |  | 1 |  |  | 1 |  |
| 19 | La dernière usine d'électroménager du pays ferme → Réserver une part des achats publics au « fabriqué en France » | -0.03 | 0 |  | 1 |  |  |  |  |
| 19 | La dernière usine d'électroménager du pays ferme → Accompagner les salariés vers d'autres emplois | 0.02 | 0 |  | -1 |  |  |  |  |
| 19 | La dernière usine d'électroménager du pays ferme → Baisser les impôts de production des usines | -0.2 | 0 |  | 1 |  |  |  |  |
| 19 | La dernière usine d'électroménager du pays ferme → Laisser faire le marché | 0.05 | 0 |  | -2 |  | -1 |  |  |
| 20 | Une ville de l'Ouest les pieds dans l'eau → Laisser des champs en amont servir de zones d'inondation | -0.1 | 0 |  | -1 |  | 1 |  |  |
| 20 | Une ville de l'Ouest les pieds dans l'eau → Construire des digues et des bassins de retenue | -0.3 | 0 |  | 1 |  |  |  | 1 |
| 20 | Une ville de l'Ouest les pieds dans l'eau → Interdire de construire en zone inondable | 0.02 | 0 | -1 |  |  |  |  |  |
| 20 | Une ville de l'Ouest les pieds dans l'eau → Laisser les assureurs indemniser seuls | 0.05 | 0 | -1 |  |  | -1 |  |  |
| 20 | Une ville de l'Ouest les pieds dans l'eau → Relever la taxe locale contre les inondations | 0.05 | 0 | -1 |  |  |  |  | 1 |
| 20 | La Guyane bloquée par un grand mouvement social → Signer un grand plan d'urgence | -0.3 | 0 |  |  |  | 2 |  | 1 |
| 20 | La Guyane bloquée par un grand mouvement social → Envoyer des renforts de police et de gendarmerie | -0.05 | 0 |  |  |  | -1 |  |  |
| 20 | La Guyane bloquée par un grand mouvement social → Refuser de céder sous la pression des barrages | 0 | 0 |  | -1 |  | -2 |  |  |
| 20 | La Guyane bloquée par un grand mouvement social → Donner plus d'autonomie à la collectivité de Guyane | 0.05 | 0 |  |  |  | 1 |  |  |
| 20 | La Guyane bloquée par un grand mouvement social → Conditionner l'aide à une meilleure gestion locale | 0.05 | 0 |  |  |  | -1 |  |  |
| 20 | Gaza : envoyer des soldats, de l'aide ou de l'argent ? → Envoyer des soldats dans la force internationale | -0.3 | 0 |  |  |  | -1 | 1 |  |
| 20 | Gaza : envoyer des soldats, de l'aide ou de l'argent ? → Former la police et financer la reconstruction | -0.5 | 0 |  |  |  | 1 |  |  |
| 20 | Gaza : envoyer des soldats, de l'aide ou de l'argent ? → Seulement de l'aide humanitaire | -0.1 | 0 |  |  |  | 1 |  |  |
| 20 | Gaza : envoyer des soldats, de l'aide ou de l'argent ? → Conditionner l'aide au désarmement du Hamas | 0 | 0 |  |  |  | -1 |  |  |
| 21 | Des soldats français pour garantir la paix en Ukraine ? → Engager des soldats français dans la force | -1 | 0 |  |  |  | -1 | 2 |  |
| 21 | Des soldats français pour garantir la paix en Ukraine ? → Aider seulement en armes et en formation | -0.6 | 0 |  |  |  |  | 1 |  |
| 21 | Des soldats français pour garantir la paix en Ukraine ? → Surveillance du cessez-le-feu uniquement | -0.2 | 0 |  |  |  |  | 1 |  |
| 21 | Des soldats français pour garantir la paix en Ukraine ? → Ne pas s'engager, priorité au budget | 0.05 | 0 |  |  |  |  | -2 |  |
| 21 | Lycéens et étudiants dans la rue contre la vie chère → Plan d'urgence pour l'école | -1.2 | 0 |  |  |  | 2 |  | 2 |
| 21 | Lycéens et étudiants dans la rue contre la vie chère → Négocier mesure par mesure | -0.2 | 0 |  |  |  | 1 |  |  |
| 21 | Lycéens et étudiants dans la rue contre la vie chère → Faire respecter l'ordre dans les lycées | 0.01 | 0 |  |  |  | -2 |  |  |
| 21 | Le gaz hilarant au volant → Créer un délit de conduite sous gaz | 0.01 | 0 |  |  |  |  |  | 1 |
| 21 | Le gaz hilarant au volant → Interdire toute vente aux particuliers | 0 | 0 |  |  |  | 1 |  |  |
| 21 | Le gaz hilarant au volant → Prévention dans les lycées | -0.05 | 0 |  |  |  |  |  | 1 |
| 21 | Encore une enseigne piratée → Amendes beaucoup plus lourdes | 0.05 | 0 |  |  |  | 1 |  |  |
| 21 | Encore une enseigne piratée → Aider les PME à se protéger | -0.2 | 0 |  | 1 |  |  | 1 |  |
| 21 | Encore une enseigne piratée → Indemniser automatiquement les clients | 0 | 0 | 1 |  |  |  |  |  |
| 22 | Une catastrophe nucléaire au Japon relance le débat → Renforcer la sûreté de tous les réacteurs | 0 | -0.5 |  |  |  | 1 | 1 |  |
| 22 | Une catastrophe nucléaire au Japon relance le débat → Fermer tout de suite les plus vieux réacteurs | -0.1 | -0.4 |  | -1 |  |  | -2 |  |
| 22 | Une catastrophe nucléaire au Japon relance le débat → Réduire à la moitié la part du nucléaire | -1 | 0 |  | 1 | 1 |  | -2 |  |
| 22 | Une catastrophe nucléaire au Japon relance le débat → Prolonger les réacteurs actuels après travaux | 0.3 | 0 |  |  |  | -1 | 2 |  |
| 22 | Une catastrophe nucléaire au Japon relance le débat → Construire de nouveaux réacteurs nucléaires | -1 | 0 |  | 1 | -1 | -1 | 3 |  |
| 22 | Les gilets jaunes occupent les ronds-points → Annuler la hausse des taxes sur les carburants | -4 | 0 | 2 |  | 2 | 2 |  |  |
| 22 | Les gilets jaunes occupent les ronds-points → Annoncer des mesures de pouvoir d'achat | -10 | 0 | 3 |  |  | 1 |  |  |
| 22 | Les gilets jaunes occupent les ronds-points → Garder la taxe et la reverser en chèque aux ménages modestes | 0 | 0 | 1 |  | -2 | -1 |  |  |
| 22 | Les gilets jaunes occupent les ronds-points → Maintenir la hausse sans compensation | 4 | 0 | -2 |  | -2 | -4 |  |  |
| 22 | Les gilets jaunes occupent les ronds-points → Organiser un grand débat national | -0.01 | 0 |  |  |  | 1 |  |  |
| 22 | Plus de boulangerie, un distributeur de baguettes → La commune fait construire une boulangerie | 0 | -0.001 |  |  |  | 1 |  |  |
| 22 | Plus de boulangerie, un distributeur de baguettes → Garder le distributeur automatique | 0 | 0 |  |  |  | -1 |  |  |
| 22 | Plus de boulangerie, un distributeur de baguettes → Baisser les impôts des commerces de village | -0.05 | 0 |  | 1 |  |  |  |  |
| 22 | Plus de boulangerie, un distributeur de baguettes → Un camion-boulangerie pour dix villages | -0.01 | 0 |  |  |  | 1 |  |  |
| 22 | Plus de boulangerie, un distributeur de baguettes → Reprendre la boulangerie en coopérative avec les habitants | 0 | 0 |  | 1 |  | 2 |  |  |
| 22 | L'épargne du Livret A pour le nucléaire ? → Financer les réacteurs avec le Livret A | 0 | 0 |  |  | -1 |  | 1 |  |
| 22 | L'épargne du Livret A pour le nucléaire ? → Garder le Livret A pour le logement | 0 | 0 |  |  |  | 1 |  |  |
| 22 | L'épargne du Livret A pour le nucléaire ? → Partager : moitié nucléaire, moitié logement | 0 | 0 |  |  |  |  |  |  |
| 23 | Affrontements autour d'une réserve d'eau agricole → Continuer les réserves, avec des règles de partage | -0.03 | 0 |  | 1 |  | -1 |  |  |
| 23 | Affrontements autour d'une réserve d'eau agricole → Suspendre les chantiers et lancer un débat public | 0.02 | 0 |  | -1 |  | 1 |  |  |
| 23 | Affrontements autour d'une réserve d'eau agricole → Aider les fermes à passer à des cultures moins gourmandes en eau | -0.05 | 0 |  | -1 |  | 1 |  |  |
| 23 | Affrontements autour d'une réserve d'eau agricole → Faire payer l'eau d'irrigation à son vrai prix | 0.04 | 0 | -1 | -1 |  |  |  |  |
| 23 | Affrontements autour d'une réserve d'eau agricole → Interdire la manifestation et dissoudre les groupes violents | -0.01 | 0 |  |  |  | -1 |  |  |
| 23 | Le voisin allemand contrôle toutes ses frontières → Rétablir aussi nos contrôles aux frontières | -0.15 | 0 |  | -1 |  |  | 1 |  |
| 23 | Le voisin allemand contrôle toutes ses frontières → Négocier des patrouilles communes franco-allemandes | 0 | 0 |  |  |  | 1 |  |  |
| 23 | Le voisin allemand contrôle toutes ses frontières → Pousser l'Europe à renforcer ses frontières extérieures | 0 | 0 |  |  |  |  | -1 |  |
| 23 | Le voisin allemand contrôle toutes ses frontières → Accepter les contrôles et aider les frontaliers | -0.02 | 0 | 1 |  |  |  |  |  |
| 23 | Le voisin allemand contrôle toutes ses frontières → Ne rien changer et laisser faire Berlin | 0.02 | 0 |  | -1 |  | -1 |  |  |
| 23 | Plus d'heures pour les élus du personnel ? → Augmenter les heures de délégation | 0 | 0 |  | -1 |  | 1 |  |  |
| 23 | Plus d'heures pour les élus du personnel ? → Ne rien changer | 0 | 0 |  |  |  | -1 |  |  |
| 23 | Plus d'heures pour les élus du personnel ? → Laisser chaque entreprise négocier | 0 | 0 |  | 1 |  |  |  |  |
| 23 | Combien dépenser pour réarmer le pays ? → Aller jusqu'à 50 milliards | -2.8 | 0 |  | 1 |  |  | 2 | -1 |
| 23 | Combien dépenser pour réarmer le pays ? → S'en tenir aux 36 milliards votés | 0 | 0 |  |  |  |  | 1 |  |
| 23 | Combien dépenser pour réarmer le pays ? → Acheter européen en commun | 0.5 | 0 |  | 1 |  |  |  |  |
| 23 | Combien dépenser pour réarmer le pays ? → Ralentir la hausse | 2 | 0 |  |  |  |  | -1 | 1 |
| 24 | De retour de vacances, sa maison est occupée → Expulsion sous 48 heures dans tous les cas | -0.05 | 0 |  |  |  | -1 |  |  |
| 24 | De retour de vacances, sa maison est occupée → Indemniser vite les propriétaires lésés | -0.05 | 0 |  |  |  | 1 |  |  |
| 24 | De retour de vacances, sa maison est occupée → Expulser et proposer un hébergement | -0.15 | 0 |  |  |  | 2 |  |  |
| 24 | De retour de vacances, sa maison est occupée → Taxer les logements vides pour qu'ils soient loués | 0.15 | 0 | 1 |  |  |  |  |  |
| 24 | La France a reconnu l'État de Palestine : et maintenant ? → Ouvrir une ambassade après libération des otages | 0 | 0 |  |  |  | 1 |  |  |
| 24 | La France a reconnu l'État de Palestine : et maintenant ? → Financer la reconstruction de Gaza | -0.2 | 0 |  |  |  | 1 |  |  |
| 24 | La France a reconnu l'État de Palestine : et maintenant ? → Sanctions européennes contre la colonisation | 0 | 0 |  |  |  | -1 |  |  |
| 24 | La France a reconnu l'État de Palestine : et maintenant ? → Geler la démarche et apaiser Israël | 0.02 | 0 |  |  |  | -1 |  |  |
| 24 | Le tunnel de l'A13 fermé neuf mois → Péage gratuit sur le détour pendant les travaux | -0.05 | 0 | 1 |  |  |  |  |  |
| 24 | Le tunnel de l'A13 fermé neuf mois → Plus de trains et de bus pendant le chantier | -0.05 | 0 |  |  | -1 |  |  | 1 |
| 24 | Le tunnel de l'A13 fermé neuf mois → Travailler jour et nuit pour finir plus tôt | -0.03 | 0 |  | 1 |  |  |  |  |
| 25 | Des « polluants éternels » dans les œufs du sud de Lyon → Interdire tout de suite les rejets de l'usine | 0 | 0 |  | -1 |  | 1 |  | 2 |
| 25 | Des « polluants éternels » dans les œufs du sud de Lyon → Faire payer l'industriel pour chaque gramme rejeté | 0.02 | 0 |  |  |  |  |  | 1 |
| 25 | Des « polluants éternels » dans les œufs du sud de Lyon → Financer des filtres dans les usines d'eau potable | 0 | -0.2 |  |  |  | 1 |  | 2 |
| 25 | Des « polluants éternels » dans les œufs du sud de Lyon → Informer et suivre la santé des habitants, sans contrainte | 0 | 0 |  |  |  | -1 |  | -1 |
| 25 | Des « polluants éternels » dans les œufs du sud de Lyon → Interdire ces produits dans les objets du quotidien | 0 | 0 |  | -1 |  |  |  | 1 |
| 25 | Une boulangère refuse la carte sous 5 € → Plafonner les frais bancaires des petits paiements | 0.05 | 0 | 1 |  |  |  |  |  |
| 25 | Une boulangère refuse la carte sous 5 € → Laisser chaque commerçant fixer son minimum | 0 | 0 |  |  |  | -1 |  |  |
| 25 | Une boulangère refuse la carte sous 5 € → Aider les commerces à passer au paiement européen | -0.05 | 0 |  |  |  |  | 1 |  |
| 25 | Ouvrir une mine de lithium en France ? → Accélérer la mine | -0.05 | 0 |  | 1 | -1 |  | 2 |  |
| 25 | Ouvrir une mine de lithium en France ? → Conditionner à des garanties sur l'eau | -0.05 | 0 |  |  |  | 1 | 1 |  |
| 25 | Ouvrir une mine de lithium en France ? → Renoncer et importer | 0 | 0 |  |  |  |  | -2 |  |
| 25 | Des villages ravitaillés en eau par camion → Relier les villages aux réseaux des villes | -0.05 | 0 |  |  |  |  |  | 1 |
| 25 | Des villages ravitaillés en eau par camion → Interdire tous les usages non essentiels | 0.01 | 0 |  | -1 |  |  |  |  |
| 25 | Des villages ravitaillés en eau par camion → Aider les éleveurs à acheter du fourrage | 0 | -0.03 |  | 1 |  |  |  |  |
| 25 | Des villages ravitaillés en eau par camion → Faire payer l'eau plus cher au-delà d'un seuil | 0.02 | 0 | -1 |  |  |  |  |  |
| 26 | Une usine chimique brûle en pleine ville → Doubler le nombre d'inspecteurs des usines dangereuses | -0.05 | 0 |  |  |  |  |  | 1 |
| 26 | Une usine chimique brûle en pleine ville → Indemniser vite les agriculteurs et les commerçants | 0 | -0.05 |  |  |  | 1 |  |  |
| 26 | Une usine chimique brûle en pleine ville → Éloigner les usines dangereuses des villes | -0.2 | 0 |  | -1 |  | 1 |  |  |
| 26 | Une usine chimique brûle en pleine ville → Augmenter les amendes et la taxe des sites à risque | 0.04 | 0 |  | -1 |  |  |  | 1 |
| 26 | Une usine chimique brûle en pleine ville → Laisser l'industriel payer seul les dégâts | 0.02 | 0 |  | 1 |  | -1 |  |  |
| 26 | Le nouveau réacteur normand est enfin raccordé → Lancer six nouveaux réacteurs | -1.5 | 0 |  | 2 | -2 |  | 2 |  |
| 26 | Le nouveau réacteur normand est enfin raccordé → Miser sur l'éolien en mer et le solaire | -0.6 | 0 |  | 1 | -2 |  |  |  |
| 26 | Le nouveau réacteur normand est enfin raccordé → Vendre l'électricité plus cher aux gros consommateurs | 0.4 | 0 |  | -1 |  |  |  |  |
| 26 | Le nouveau réacteur normand est enfin raccordé → Faire une pause et auditer le chantier avant tout | 0.3 | 0 |  | -1 |  |  | -1 |  |
| 26 | Refus d'obtempérer et rodéos filmés pour les réseaux → Confisquer et détruire les véhicules | 0.02 | 0 |  |  |  |  |  |  |
| 26 | Refus d'obtempérer et rodéos filmés pour les réseaux → Surveiller et retirer les vidéos | -0.05 | 0 |  |  |  | 1 |  |  |
| 26 | Refus d'obtempérer et rodéos filmés pour les réseaux → Prévention et terrains de moto encadrés | -0.05 | 0 |  |  |  | 1 |  |  |
| 27 | Des canots surchargés quittent les plages du Nord → Plus de policiers et de drones sur les plages | -0.25 | 0 |  |  |  | 1 |  |  |
| 27 | Des canots surchargés quittent les plages du Nord → Faire payer davantage Londres | 0.1 | 0 |  |  |  |  | 1 |  |
| 27 | Des canots surchargés quittent les plages du Nord → Ouvrir des voies légales et des centres d'accueil | -0.15 | 0 |  |  |  | 1 |  |  |
| 27 | Des canots surchargés quittent les plages du Nord → Frapper les réseaux de passeurs et leur argent | -0.05 | 0 |  |  |  |  |  | 1 |
| 27 | Des drones inconnus survolent une base militaire → Financer un mur anti-drones européen | -0.6 | 0 |  |  |  |  | 2 |  |
| 27 | Des drones inconnus survolent une base militaire → Équiper d'abord nos propres sites sensibles | -0.4 | 0 |  | 1 |  |  | 2 |  |
| 27 | Des drones inconnus survolent une base militaire → Autoriser à abattre tout drone suspect | -0.1 | 0 |  |  |  | -1 | 1 |  |
| 27 | Des drones inconnus survolent une base militaire → Enquêter avant d'accuser et de dépenser | 0.05 | 0 |  |  |  |  | -1 |  |
| 27 | La canicule a tué des centaines de milliers de poules → Aider à climatiser et ventiler les poulaillers | -0.05 | 0 |  | 1 | 1 |  |  |  |
| 27 | La canicule a tué des centaines de milliers de poules → Importer des œufs pour faire baisser les prix | 0 | 0 | 1 |  |  |  | -1 |  |
| 27 | La canicule a tué des centaines de milliers de poules → Laisser le marché s'ajuster | 0 | 0 | -1 |  |  |  |  |  |
| 27 | Sans affectation, une lycéenne attend une place → Garder le pouvoir du recteur | 0 | 0 |  |  |  | 1 |  |  |
| 27 | Sans affectation, une lycéenne attend une place → Laisser les universités choisir | 0 | 0 |  |  |  | -1 |  | 1 |
| 27 | Sans affectation, une lycéenne attend une place → Créer des places en plus dans les filières demandées | -0.15 | 0 |  |  |  | 1 |  | 1 |
| 28 | La Seine sort de son lit → Indemniser vite les sinistrés | 0 | -0.1 |  |  |  | 1 |  |  |
| 28 | La Seine sort de son lit → Adapter les maisons pour qu'elles résistent à l'eau | 0 | -0.2 |  |  |  |  |  | 1 |
| 28 | La Seine sort de son lit → Construire de nouveaux bassins de stockage en amont | -0.02 | -0.5 |  |  |  |  |  | 2 |
| 28 | La Seine sort de son lit → Rembourser moins ceux qui rebâtissent en zone inondable | 0.05 | 0 |  |  |  | -1 |  |  |
| 28 | La Seine sort de son lit → Augmenter la taxe locale pour financer les digues | 0.05 | 0 | -1 |  |  |  |  | 1 |
| 28 | Incendies volontaires sur les lignes à grande vitesse → Surveiller les lignes avec des drones et des agents | -0.3 | 0 |  |  |  | 1 |  | 1 |
| 28 | Incendies volontaires sur les lignes à grande vitesse → Doubler les câbles pour que le réseau tienne seul | -0.5 | 0 |  | 1 |  |  |  | 2 |
| 28 | Incendies volontaires sur les lignes à grande vitesse → Faire payer les réparations par la SNCF, sans aide | 0.1 | 0 |  |  |  |  |  | -1 |
| 28 | Incendies volontaires sur les lignes à grande vitesse → Alourdir les peines pour atteinte aux réseaux | 0.02 | 0 |  |  |  | -1 |  |  |
| 28 | IVG : un droit inscrit dans la Constitution mais difficile d'accès → Un centre dans chaque département | -0.1 | 0 |  |  |  | 1 |  | 2 |
| 28 | IVG : un droit inscrit dans la Constitution mais difficile d'accès → Élargir le rôle des sages-femmes | 0 | 0 |  |  |  |  |  | 1 |
| 28 | IVG : un droit inscrit dans la Constitution mais difficile d'accès → Garder l'organisation actuelle | 0 | 0 |  |  |  |  |  | -1 |
| 29 | Une loi contre la mode à tout petit prix → Malus maximal sur la mode jetable | 0.5 | 0 | -1 | 1 | -1 |  |  |  |
| 29 | Une loi contre la mode à tout petit prix → Malus progressif jusqu'à la fin de la décennie | 0.2 | 0 |  |  | -1 |  |  |  |
| 29 | Une loi contre la mode à tout petit prix → Aider le textile français à produire moins cher | -0.2 | 0 |  | 1 |  |  | 1 |  |
| 29 | Une loi contre la mode à tout petit prix → Ne pas pénaliser, informer les acheteurs | 0 | 0 | 1 |  |  |  |  |  |
| 29 | Ouvrir les boulangeries les jours fériés et le dimanche ? → Autoriser, volontariat et paiement double | 0.03 | 0 | 1 |  |  | -1 |  |  |
| 29 | Ouvrir les boulangeries les jours fériés et le dimanche ? → Laisser chaque branche négocier | 0 | 0 |  |  |  | 1 |  |  |
| 29 | Ouvrir les boulangeries les jours fériés et le dimanche ? → Garder le repos commun | 0 | 0 | -1 |  |  | 1 |  |  |
| 29 | Librairies et cinémas indépendants ferment → Encadrer les loyers commerciaux | 0 | 0 |  | 1 |  | 1 |  |  |
| 29 | Librairies et cinémas indépendants ferment → Aide d'urgence aux lieux culturels | -0.1 | 0 |  |  |  | 1 |  | 1 |
| 29 | Librairies et cinémas indépendants ferment → Laisser le marché décider | 0 | 0 |  |  |  | -1 |  |  |
| 29 | Librairies et cinémas indépendants ferment → Taxer les géants de la vente de livres en ligne | 0.05 | 0 | -1 |  |  | 1 |  |  |
| 29 | Des caméras qui repèrent seules les situations à risque → Rendre le dispositif définitif | -0.05 | 0 |  |  |  |  |  | 1 |
| 29 | Des caméras qui repèrent seules les situations à risque → Prolonger l'essai avec une évaluation indépendante | -0.03 | 0 |  |  |  | 1 |  |  |
| 29 | Des caméras qui repèrent seules les situations à risque → Arrêter l'expérimentation | 0 | 0 |  |  |  |  |  |  |
| 30 | Présumer légal l'usage de l'arme par les policiers ? → Adopter la présomption | 0 | 0 |  |  |  | -1 |  | 1 |
| 30 | Présumer légal l'usage de l'arme par les policiers ? → Mieux former et équiper plutôt | -0.2 | 0 |  |  |  | 1 |  | 1 |
| 30 | Présumer légal l'usage de l'arme par les policiers ? → Garder le droit actuel | 0 | 0 |  |  |  |  |  |  |
| 30 | Présumer légal l'usage de l'arme par les policiers ? → Limiter le vote à un an d'essai | 0.01 | 0 |  |  |  |  |  |  |
| 30 | Taxer les yachts et bijoux rangés dans des holdings → Élargir la taxe aux placements financiers | 1.2 | 0 |  |  |  | 1 | -1 |  |
| 30 | Taxer les yachts et bijoux rangés dans des holdings → Garder la taxe telle qu'elle est | 0.1 | 0 |  |  |  |  |  |  |
| 30 | Taxer les yachts et bijoux rangés dans des holdings → Supprimer la taxe | -0.1 | 0 |  |  |  | -1 |  |  |
| 30 | Relancer les barrages hydroélectriques → Grand plan de stations de pompage | -0.5 | 0 |  | 1 | -1 |  | 2 |  |
| 30 | Relancer les barrages hydroélectriques → Moderniser sans nouveaux ouvrages | -0.1 | 0 |  |  | -1 |  |  |  |
| 30 | Relancer les barrages hydroélectriques → Laisser investir les exploitants | 0 | 0 |  |  |  |  |  |  |
| 30 | Rejoindre les centres de retour hors d'Europe ? → Rejoindre le projet | -0.1 | 0 |  |  |  | -1 | 1 |  |
| 30 | Rejoindre les centres de retour hors d'Europe ? → Refuser d'y participer | 0 | 0 |  |  |  | 1 |  |  |
| 30 | Rejoindre les centres de retour hors d'Europe ? → Attendre le bilan du projet pilote | 0 | 0 |  |  |  |  |  |  |
| 31 | Pas assez d'avions de chasse pour nos armées ? → Commander 30 Rafale de plus | -0.8 | 0 |  | 1 |  |  | 2 |  |
| 31 | Pas assez d'avions de chasse pour nos armées ? → Donner la priorité à l'export | 0.3 | 0 |  | 1 |  |  | -1 |  |
| 31 | Pas assez d'avions de chasse pour nos armées ? → Lancer seul l'avion du futur | -1 | 0 |  |  |  |  | 2 |  |
| 31 | Une taxe de quelques euros sur les petits colis → Taxer chaque petit colis venu de loin | 0.4 | 0 | -1 | 1 |  |  |  |  |
| 31 | Une taxe de quelques euros sur les petits colis → Plus de contrôles douaniers à la place | -0.05 | 0 |  |  |  |  |  | 1 |
| 31 | Une taxe de quelques euros sur les petits colis → Ne rien changer | 0 | 0 | 1 | -1 |  |  |  |  |
| 31 | Rupture de stock à la pharmacie du village → Relocaliser la production en France | -0.15 | 0 |  | 1 |  |  | 2 |  |
| 31 | Rupture de stock à la pharmacie du village → Obliger les labos à garder des stocks | 0 | 0 | -1 |  |  |  |  | 1 |
| 31 | Rupture de stock à la pharmacie du village → Laisser les pharmaciens préparer des substituts | 0 | 0 |  |  |  |  |  | 1 |
| 31 | Payer ses pâtes avec un titre-restaurant → Garder les courses au supermarché pour de bon | 0 | 0 | 1 |  |  |  |  |  |
| 31 | Payer ses pâtes avec un titre-restaurant → Revenir aux seuls repas au restaurant | 0 | 0 | -1 | 1 |  |  |  |  |
| 31 | Payer ses pâtes avec un titre-restaurant → Deux plafonds : un pour les courses, un pour le resto | 0 | 0 |  |  |  | 1 |  |  |
| 32 | Un allié menace d'annexer le Groenland → Front européen uni et ripostes prêtes | 0 | 0 |  | -1 |  |  | 2 |  |
| 32 | Un allié menace d'annexer le Groenland → Envoyer des moyens militaires symboliques | -0.2 | 0 |  |  |  |  | 2 |  |
| 32 | Un allié menace d'annexer le Groenland → Négocier discrètement pour éviter les taxes | 0.1 | 0 |  | 1 |  |  | -1 |  |
| 32 | Un allié menace d'annexer le Groenland → Rester en retrait, ce n'est pas notre affaire | 0 | 0 |  |  |  | -1 |  |  |
| 32 | L'électricité et le gaz flambent → Plafonner les prix pour tout le monde | 0 | -20 | 7 |  | 2 | 2 |  |  |
| 32 | L'électricité et le gaz flambent → Aider seulement les ménages modestes | 0 | -1.8 | 2 |  |  | 1 |  |  |
| 32 | L'électricité et le gaz flambent → Plan de sobriété : baisser le chauffage | 0.2 | 0 | -2 |  | -3 |  |  |  |
| 32 | L'électricité et le gaz flambent → Taxer les profits exceptionnels des producteurs | 1 | 0 |  | -1 |  | 1 |  |  |
| 32 | L'électricité et le gaz flambent → Sortir les prix français du marché européen | 0 | 0 | 3 |  |  |  | 4 |  |
| 32 | Les vieilles voitures bientôt interdites en ville → Maintenir l'interdiction avec une prime à l'achat | -0.2 | 0 |  |  | -1 |  |  | 1 |
| 32 | Les vieilles voitures bientôt interdites en ville → Supprimer l'interdiction | 0.02 | 0 | 1 |  | 1 |  |  |  |
| 32 | Les vieilles voitures bientôt interdites en ville → Reporter de deux ans et développer les transports en commun | -0.1 | 0 |  |  |  |  |  | 1 |
| 32 | Les vieilles voitures bientôt interdites en ville → Remplacer l'interdiction par un péage urbain | 0.05 | 0 | -1 |  | -1 |  |  |  |
| 33 | Les vins de Bordeaux taxés à 15 % aux États-Unis → Riposte européenne sur des produits américains | 0.3 | 0 | -1 |  |  |  | 1 |  |
| 33 | Les vins de Bordeaux taxés à 15 % aux États-Unis → Aides et prêts aux viticulteurs touchés | -0.4 | 0 |  | 1 |  | 1 |  |  |
| 33 | Les vins de Bordeaux taxés à 15 % aux États-Unis → Conquérir l'Asie et l'Amérique du Sud | -0.05 | 0 |  | 1 |  |  | 1 |  |
| 33 | Les vins de Bordeaux taxés à 15 % aux États-Unis → Négocier une exemption pour le vin | 0 | 0 |  | 1 |  |  | -1 |  |
| 33 | Des pirates paralysent un hôpital et demandent une rançon → Payer un plan national de cybersécurité des hôpitaux | -0.25 | 0 |  |  |  |  | 1 | 1 |
| 33 | Des pirates paralysent un hôpital et demandent une rançon → Refuser de payer et faire tourner l'hôpital sur papier | 0 | 0 |  |  |  |  | 1 | -1 |
| 33 | Des pirates paralysent un hôpital et demandent une rançon → Interdire par la loi le paiement des rançons | 0 | 0 |  |  |  |  | 1 | -1 |
| 33 | Des pirates paralysent un hôpital et demandent une rançon → Regrouper l'informatique des hôpitaux d'une région | 0.03 | 0 |  |  |  |  |  | 1 |
| 33 | Des pirates paralysent un hôpital et demandent une rançon → Riposter avec les services de l'État contre les pirates | -0.05 | 0 |  |  |  |  | 1 |  |
| 33 | Des mois d'attente pour passer le permis → Recruter beaucoup plus d'inspecteurs | -0.06 | 0 |  | 1 |  |  |  | 1 |
| 33 | Des mois d'attente pour passer le permis → Laisser des examinateurs privés agréés | 0 | 0 |  |  |  | -1 |  | 1 |
| 33 | Des mois d'attente pour passer le permis → Rappeler des inspecteurs retraités | -0.02 | 0 |  |  |  |  |  | 1 |
| 33 | Les voitures de fonction coûtent plus cher → Maintenir la réforme | 0.3 | 0 | -1 |  | -1 |  |  |  |
| 33 | Les voitures de fonction coûtent plus cher → Revenir à l'ancien calcul | -0.3 | 0 | 1 |  |  |  |  |  |
| 33 | Les voitures de fonction coûtent plus cher → Appliquer la hausse progressivement | 0.1 | 0 |  |  |  |  |  |  |
| 34 | Une famille expulsée pour loyers impayés → Fonds pour payer les impayés avant l'expulsion | -0.1 | 0 |  |  |  | 2 |  |  |
| 34 | Une famille expulsée pour loyers impayés → Garder les règles actuelles | 0.02 | 0 |  |  |  | -1 |  |  |
| 34 | Une famille expulsée pour loyers impayés → Relogement obligatoire avant toute expulsion | -0.15 | 0 |  |  |  | 1 |  | 1 |
| 34 | Fraudes aux aides à la rénovation et à la formation → Contrôles renforcés avant paiement | 0.3 | 0 |  |  |  | 1 |  | -1 |
| 34 | Fraudes aux aides à la rénovation et à la formation → Interdire le démarchage pour ces aides | 0.1 | 0 |  |  |  | 1 |  |  |
| 34 | Fraudes aux aides à la rénovation et à la formation → Supprimer les aides les plus fraudées | 1 | 0 |  | -1 | 1 |  |  |  |
| 34 | L'Espagne et le Portugal plongés dans le noir → Envoyer à chaque foyer un guide pour tenir trois jours | -0.02 | 0 |  |  |  | 1 |  |  |
| 34 | L'Espagne et le Portugal plongés dans le noir → Renforcer les lignes électriques avec l'Espagne | 0 | -0.1 |  |  |  |  | -1 | 1 |
| 34 | L'Espagne et le Portugal plongés dans le noir → Équiper hôpitaux et mairies de groupes électrogènes | -0.05 | 0 |  |  |  |  |  | 1 |
| 34 | L'Espagne et le Portugal plongés dans le noir → Ne rien changer, notre réseau est plus solide | 0 | 0 |  |  |  |  |  | -1 |
| 34 | L'Espagne et le Portugal plongés dans le noir → Obliger les opérateurs à garder leurs antennes allumées | 0 | 0 | -1 |  |  |  |  | 1 |
| 35 | Un pesticide interdit a contaminé les Antilles → Indemniser toutes les personnes malades | -0.15 | 0 |  |  |  | 2 |  |  |
| 35 | Un pesticide interdit a contaminé les Antilles → Tester gratuitement les habitants et chercher à dépolluer | -0.05 | 0 |  |  |  |  |  | 1 |
| 35 | Un pesticide interdit a contaminé les Antilles → Faire payer les fabricants et vendeurs du pesticide | 0.03 | 0 |  |  |  | 1 |  |  |
| 35 | Un pesticide interdit a contaminé les Antilles → Interdire pêche et cultures dans les zones polluées | 0 | 0 |  | -1 |  |  |  | 1 |
| 35 | Un pesticide interdit a contaminé les Antilles → Taxer les bananes importées hors d'Europe pour financer le plan | 0.08 | 0 | -1 |  |  |  | 1 |  |
| 35 | Des barrages contre le prix des courses → Supprimer la TVA sur les produits de base | -0.15 | 0 | 2 |  |  | 1 |  |  |
| 35 | Des barrages contre le prix des courses → Encadrer les marges de la grande distribution | 0 | 0 | 1 | -1 |  |  |  |  |
| 35 | Des barrages contre le prix des courses → Ouvrir le marché à de nouveaux distributeurs | 0.05 | 0 | 1 | -1 |  |  |  |  |
| 35 | Des barrages contre le prix des courses → Aider la production agricole locale | -0.08 | 0 |  | 1 |  |  | 1 |  |
| 35 | Des barrages contre le prix des courses → Rétablir l'ordre et lever les barrages | 0.02 | 0 |  |  |  | -2 |  |  |
| 35 | Des étudiants font la queue pour manger → Repas à 1 € pour tous les étudiants | -0.05 | 0 |  |  |  | 1 |  | 1 |
| 35 | Des étudiants font la queue pour manger → Repas à 1 € seulement pour les boursiers et précaires | -0.015 | 0 |  |  |  | 1 |  |  |
| 35 | Des étudiants font la queue pour manger → Augmenter les bourses plutôt que subventionner les repas | -0.08 | 0 |  |  |  | 1 |  |  |
| 35 | Des étudiants font la queue pour manger → Laisser les associations distribuer l'aide alimentaire | -0.005 | 0 |  |  |  | -1 |  |  |
| 35 | Des étudiants font la queue pour manger → Faire payer plus cher les étudiants venus hors d'Europe | 0.05 | 0 |  |  |  | -1 |  | 1 |
| 35 | Deux ans d'attente pour être jugé aux prud'hommes → Recruter greffiers et juges | -0.3 | 0 |  |  |  |  |  | 2 |
| 35 | Deux ans d'attente pour être jugé aux prud'hommes → Médiation obligatoire avant le procès | 0 | 0 |  |  |  | -1 |  | 1 |
| 35 | Deux ans d'attente pour être jugé aux prud'hommes → Audiences et dossiers numériques | -0.1 | 0 |  |  |  |  |  | 1 |
| 36 | Le grand froid fait exploser la consommation d'électricité → Demander à chacun de baisser le chauffage le soir | 0 | 0 |  |  | -1 | 1 |  |  |
| 36 | Le grand froid fait exploser la consommation d'électricité → Payer les usines qui s'arrêtent aux heures de pointe | -0.05 | 0 |  |  | -1 |  |  | 1 |
| 36 | Le grand froid fait exploser la consommation d'électricité → Garder des centrales au gaz en réserve pour les grands froids | 0 | 0 | -1 |  | 2 |  | 1 |  |
| 36 | Le grand froid fait exploser la consommation d'électricité → Éteindre vitrines, bureaux vides et éclairage public la nuit | 0.03 | 0 |  |  | -1 | -1 |  |  |
| 36 | Le grand froid fait exploser la consommation d'électricité → Importer du courant d'Espagne par les nouvelles lignes | 0 | 0 |  |  | -1 |  | -1 | 1 |
| 36 | Payer sans passer par des entreprises américaines → Rendre Wero obligatoire chez les commerçants | 0.1 | 0 |  | -1 |  |  | 3 |  |
| 36 | Payer sans passer par des entreprises américaines → Payer impôts et aides via la solution européenne | -0.05 | 0 |  |  |  |  | 2 |  |
| 36 | Payer sans passer par des entreprises américaines → Soutenir l'euro numérique de la BCE | 0 | 0 |  |  |  | -1 | 2 |  |
| 36 | Payer sans passer par des entreprises américaines → Laisser le marché choisir | 0 | 0 |  |  |  |  | -1 |  |
| 36 | Les téléphones rangés dans des casiers au collège → Généraliser avec des casiers payés par l'État | -0.05 | 0 |  |  |  | 1 |  | 1 |
| 36 | Les téléphones rangés dans des casiers au collège → Laisser chaque collège décider | 0 | 0 |  |  |  | -1 |  |  |
| 36 | Les téléphones rangés dans des casiers au collège → Interdire aussi le portable au lycée | -0.05 | 0 |  |  |  | -1 |  | 1 |
| 37 | La justice arrête une autoroute à moitié construite → Finir l'autoroute après l'appel | -0.05 | 0 |  | 1 | 1 |  |  |  |
| 37 | La justice arrête une autoroute à moitié construite → Abandonner et renaturer le tracé | -0.4 | 0 |  | -1 | -1 |  |  |  |
| 37 | La justice arrête une autoroute à moitié construite → Transformer le tracé en route nationale sans péage | -0.1 | 0 | 1 |  |  |  |  |  |
| 37 | La justice arrête une autoroute à moitié construite → Simplifier les recours contre les grands chantiers | 0.1 | 0 |  | 1 |  | -1 |  |  |
| 37 | La justice arrête une autoroute à moitié construite → Faire payer le péage plus cher pour rembourser le retard | 0.05 | 0 | -1 |  |  |  |  |  |
| 37 | Le chikungunya revient en force sur l'île de La Réunion → Démoustiquer massivement avec l'armée | 0 | -0.05 |  |  |  |  |  | 1 |
| 37 | Le chikungunya revient en force sur l'île de La Réunion → Mobiliser les habitants pour vider les eaux stagnantes | 0 | 0 |  |  |  | 1 |  |  |
| 37 | Le chikungunya revient en force sur l'île de La Réunion → Vacciner en priorité les personnes fragiles | -0.05 | 0 |  |  |  |  |  | 1 |
| 37 | Le chikungunya revient en force sur l'île de La Réunion → Taxer les séjours touristiques pour financer la lutte | 0.01 | 0 |  | -1 |  |  |  |  |
| 37 | Le chikungunya revient en force sur l'île de La Réunion → Reporter les soins non urgents pour soulager l'hôpital | 0.02 | 0 |  |  |  |  |  | -1 |
| 37 | Le salaire des apprentis baisse → Rétablir l'exonération totale | -0.4 | 0 | 1 | 1 |  |  |  |  |
| 37 | Le salaire des apprentis baisse → Garder les règles actuelles | 0 | 0 | -1 |  |  |  |  |  |
| 37 | Le salaire des apprentis baisse → Aller plus loin et supprimer l'exonération | 0.3 | 0 | -1 | -1 |  |  |  |  |
| 37 | Une loi agricole rouvre la porte à un pesticide interdit → Autoriser le pesticide sous conditions strictes | 0.03 | 0 |  | 1 | 1 |  |  |  |
| 37 | Une loi agricole rouvre la porte à un pesticide interdit → Maintenir l'interdiction et aider à trouver d'autres solutions | -0.1 | 0 |  | -1 | -1 |  |  |  |
| 37 | Une loi agricole rouvre la porte à un pesticide interdit → Interdire les produits importés traités avec ce pesticide | 0.01 | 0 | -1 |  |  |  | 1 |  |
| 37 | Une loi agricole rouvre la porte à un pesticide interdit → Indemniser les producteurs sans changer la loi | -0.15 | 0 | 1 |  |  |  |  |  |
| 38 | Faire payer ceux qui partent pour moins d'impôts → Durcir la taxe de départ (15 ans) | 0.4 | 0 |  |  |  | 1 |  |  |
| 38 | Faire payer ceux qui partent pour moins d'impôts → Négocier un impôt minimum européen | 0.05 | 0 |  |  |  | 1 |  |  |
| 38 | Faire payer ceux qui partent pour moins d'impôts → Ne rien changer | 0 | 0 |  |  |  | -1 |  |  |
| 38 | Plus de cigarette sur la plage → Contrôler et verbaliser vraiment | 0.05 | 0 |  |  |  | 1 |  |  |
| 38 | Plus de cigarette sur la plage → Miser sur la prévention sans amende | -0.05 | 0 |  |  |  |  |  | 1 |
| 38 | Plus de cigarette sur la plage → Créer des coins fumeurs sur les plages | -0.05 | 0 |  |  |  | 1 |  |  |
| 38 | Le timbre vert dépasse 1,50 € → Laisser La Poste fixer ses prix | 0 | 0 | -1 |  |  |  |  |  |
| 38 | Le timbre vert dépasse 1,50 € → Compenser une partie par l'État | -0.1 | 0 | 1 |  |  |  |  | 1 |
| 38 | Le timbre vert dépasse 1,50 € → Moins de tournées, prix gelé | 0.05 | 0 |  |  |  |  |  | -1 |
| 39 | Juger plus vite et plus durement les mineurs ? → Réviser la Constitution pour durcir | 0 | 0 |  |  |  | -1 |  |  |
| 39 | Juger plus vite et plus durement les mineurs ? → Plus de centres éducatifs fermés | -0.3 | 0 |  |  |  | 1 |  |  |
| 39 | Juger plus vite et plus durement les mineurs ? → Miser sur la prévention et les familles | -0.2 | 0 |  |  |  | 1 |  | 1 |
| 39 | Juger plus vite et plus durement les mineurs ? → Juger plus vite sans changer les règles | 0.01 | 0 |  |  |  |  |  | 1 |
| 39 | Des mineurs recrutés sur les messageries par les trafiquants → Obliger les messageries à coopérer | 0 | 0 |  |  |  | 1 | 1 |  |
| 39 | Des mineurs recrutés sur les messageries par les trafiquants → Plus d'éducateurs pour sortir les jeunes | -0.2 | 0 |  |  |  | 1 |  | 1 |
| 39 | Des mineurs recrutés sur les messageries par les trafiquants → Saisir les biens des trafiquants | 0.3 | 0 |  |  |  | 1 |  |  |
| 39 | Le paquet de café a pris un quart en plus → Ne rien faire, c'est le marché mondial | 0 | 0 | -1 |  |  |  |  |  |
| 39 | Le paquet de café a pris un quart en plus → Publier les marges des distributeurs | 0 | 0 |  |  |  | 1 |  |  |
| 39 | Le paquet de café a pris un quart en plus → Baisser la TVA sur le café et le cacao | -0.3 | 0 | 1 |  |  |  |  |  |
| 39 | Les sodas plus chers à cause de la taxe sucre → Augmenter encore la taxe | 0.2 | 0 | -1 |  |  |  |  | 1 |
| 39 | Les sodas plus chers à cause de la taxe sucre → Garder la taxe telle quelle | 0 | 0 |  |  |  |  |  |  |
| 39 | Les sodas plus chers à cause de la taxe sucre → Supprimer la taxe, miser sur l'éducation | -0.3 | 0 | 1 |  |  |  |  |  |
| 40 | Des fusillades liées au trafic de drogue dans une ville du Sud → Recruter des enquêteurs et des magistrats spécialisés | -0.3 | 0 |  |  |  | 1 |  | 1 |
| 40 | Des fusillades liées au trafic de drogue dans une ville du Sud → Saisir et revendre les biens des trafiquants | 0.15 | 0 |  |  |  | 1 |  |  |
| 40 | Des fusillades liées au trafic de drogue dans une ville du Sud → Miser sur la prévention et les soins aux consommateurs | -0.1 | 0 |  |  |  | 1 |  | 1 |
| 40 | Des fusillades liées au trafic de drogue dans une ville du Sud → Légaliser et taxer le cannabis | 0.5 | 0 |  |  |  |  |  | -1 |
| 40 | L'aide à mourir devient légale → Appliquer vite et largement | 0 | 0 |  |  |  | -1 |  |  |
| 40 | L'aide à mourir devient légale → D'abord des soins palliatifs partout | -0.4 | 0 |  |  |  | 1 |  | 2 |
| 40 | L'aide à mourir devient légale → Encadrer très strictement | -0.05 | 0 |  |  |  | 1 |  |  |
| 40 | Un « État de Nouvelle-Calédonie » dans la République ? → Organiser vite le vote sur l'accord | -0.05 | 0 |  |  |  | -1 | 1 |  |
| 40 | Un « État de Nouvelle-Calédonie » dans la République ? → Rouvrir la négociation avec tous | 0.02 | 0 |  |  |  | 1 |  |  |
| 40 | Un « État de Nouvelle-Calédonie » dans la République ? → Plan de relance économique massif | -0.4 | 0 |  | 1 |  | 1 |  |  |
| 40 | Un « État de Nouvelle-Calédonie » dans la République ? → Renforcer l'ordre public d'abord | -0.15 | 0 |  |  |  | -1 |  | 1 |
