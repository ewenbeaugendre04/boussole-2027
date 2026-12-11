/* « En savoir plus » au dos des cartes (tous les modes) : la question de fond, expliquée vite, avec chiffres et sources.
   Premier lot, 11/12/2026. Déjà appliqué : ne pas relancer. Format : ev.more = { q, text (paragraphes séparés par \n), sources }. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });

const NUCLEAIRE = {
  q:'Le nucléaire est-il bon ou mauvais pour l\'environnement ?',
  text:'Pour le climat, il émet très peu : environ 4 g de CO2 par kWh pour les centrales françaises, en comptant tout le cycle (mine d\'uranium, construction, combustible, déchets), selon l\'analyse de cycle de vie d\'EDF. Le GIEC retient une médiane mondiale de 12 g, à peu près comme l\'éolien (11 à 12 g), contre environ 48 g pour le solaire, 490 g pour une centrale au gaz et 820 g pour le charbon.\n' +
       'Il a en revanche d\'autres impacts. D\'abord les déchets radioactifs : les plus dangereux (haute activité) ne font qu\'environ 0,2 % du volume, mais concentrent près de 95 % de la radioactivité et doivent être isolés pendant des dizaines de milliers d\'années (projet de stockage profond Cigéo). Ensuite l\'uranium, extrait à l\'étranger, l\'eau prélevée pour refroidir les réacteurs, et le risque d\'accident grave, très rare mais aux conséquences lourdes (Tchernobyl, Fukushima).',
  sources:[
    { label:'EDF : analyse du cycle de vie du kWh nucléaire (4 g de CO2)', url:'https://www.edf.fr/groupe-edf/produire-une-energie-respectueuse-du-climat/lenergie-nucleaire/notre-vision/analyse-cycle-de-vie-du-kwh-nucleaire-dedf' },
    { label:'Débat public : intensité carbone de l\'EPR2 et valeurs du GIEC', url:'https://debatpublic.fr/sites/default/files/2024-10/Synthese-Intensite-carbone-de-l-EPR2.pdf' },
    { label:'Connaissance des énergies : le point sur les déchets radioactifs (inventaire Andra)', url:'https://www.connaissancedesenergies.org/le-point-sur-les-dechets-radioactifs-en-france-241104' } ] };

const M = {
  v25_vache_folle:{
    q:'Cette maladie des vaches touche-t-elle l\'homme ?',
    text:'Non. La dermatose nodulaire contagieuse ne se transmet pas à l\'être humain : ni en touchant un animal malade, ni en mangeant sa viande ou en buvant son lait. Elle ne présente aucun danger pour la santé publique (Anses). Elle ne touche que les bovins et les buffles.\n' +
         'Entre animaux, elle passe surtout par des insectes piqueurs (mouches, moustiques, tiques). Dans un troupeau atteint, 10 à 20 % des bêtes tombent malades et 1 à 5 % en meurent (Organisation mondiale de la santé animale). Le coût est surtout économique : chute de la production de lait, abattage des troupeaux touchés, interdiction de déplacer les animaux, vaccination.',
    sources:[
      { label:'Anses : une maladie virale bovine à surveiller de près', url:'https://www.anses.fr/fr/content/dermatose-nodulaire-contagieuse-maladie-virale-bovine-a-surveiller' },
      { label:'Organisation mondiale de la santé animale : dermatose nodulaire contagieuse', url:'https://www.woah.org/fr/maladie/dermatose-nodulaire-contagieuse/' } ] },
  v41_charbon:{
    q:'Pourquoi fermer les centrales à charbon en priorité ?',
    text:'Parce que c\'est la façon de produire de l\'électricité qui émet le plus de CO2 : 740 à 910 g par kWh sur tout le cycle de vie selon le GIEC (médiane vers 820 g), contre 410 à 650 g pour le gaz et une dizaine de grammes pour le nucléaire ou l\'éolien.\n' +
         'Les dernières centrales à charbon françaises produisent très peu d\'électricité, mais beaucoup de CO2 pour ce qu\'elles produisent. Elles servent surtout de secours pendant les pics de consommation de l\'hiver : c\'est pour cela que leur fermeture a été plusieurs fois repoussée.',
    sources:[
      { label:'Débat public : valeurs du GIEC pour le charbon, le gaz et le nucléaire', url:'https://debatpublic.fr/sites/default/files/2024-10/Synthese-Intensite-carbone-de-l-EPR2.pdf' } ] },
  v25_pfas:{
    q:'Que font les PFAS sur la santé ?',
    text:'Les PFAS sont des produits chimiques fabriqués par l\'industrie (antiadhésifs, imperméabilisants, mousses anti-incendie). On les appelle « polluants éternels » car ils se dégradent très peu et s\'accumulent dans le corps.\n' +
         'L\'effet le mieux établi touche les défenses immunitaires : les enfants qui ont le plus de PFAS dans le sang produisent moins d\'anticorps après leurs vaccins. L\'Autorité européenne de sécurité des aliments a donc fixé une dose à ne pas dépasser : 4,4 milliardièmes de gramme par kilo de poids corporel et par semaine, pour les quatre PFAS les plus étudiés. Une partie de la population européenne la dépasse, surtout les jeunes enfants.',
    sources:[
      { label:'EFSA : risques des PFAS dans les aliments (avis scientifique)', url:'https://efsa.europa.eu/en/efsajournal/pub/6223' },
      { label:'BfR : PFAS dans les aliments, une exposition critique', url:'https://mobil.bfr.bund.de:443/cm/349/pfas-in-food-bfr-confirms-critical-exposure-to-industrial-chemicals.pdf' } ] },
  v27_chlordecone:{
    q:'Quels effets le chlordécone a-t-il sur la santé ?',
    text:'Ce pesticide a été utilisé dans les bananeraies des Antilles de 1972 à 1993. Il reste des décennies dans les sols et passe dans l\'eau, les légumes, la viande et le poisson.\n' +
         'D\'après l\'étude Kannari 2 de Santé publique France (publiée en juin 2026), 81,3 % des adultes de Guadeloupe et 85,5 % de ceux de Martinique en ont dans le sang ; 14,3 % et 18,7 % dépassent la valeur de référence pour la santé. Le niveau baisse depuis dix ans. L\'Anses a conclu en 2021 à un lien de cause probable entre le chlordécone et le cancer de la prostate, plus fréquent aux Antilles qu\'en métropole.',
    sources:[
      { label:'Santé publique France : premiers résultats de Kannari 2', url:'https://www.santepubliquefrance.fr/presse/impregnation-de-la-population-antillaise-au-chlordecone-sante-publique-france-publie-les' },
      { label:'Anses : chlordécone aux Antilles, les risques liés à l\'alimentation', url:'https://www.anses.fr/fr/content/chlordecone-aux-antilles-les-risques-lies-a-lexposition-alimentaire' } ] },
  v27_algues_vertes:{
    q:'Pourquoi les algues vertes sont-elles dangereuses ?',
    text:'Fraîches, elles ne sont pas toxiques. Mais en pourrissant en tas sur la plage, elles dégagent un gaz, l\'hydrogène sulfuré, qui peut tuer à forte concentration. Selon l\'Anses, la gravité dépend surtout de la concentration respirée, plus que de la durée. Les ouvriers qui les ramassent portent un détecteur qui sonne dès 5 puis 10 ppm, et les algues doivent être enlevées dans les 24 à 36 heures.\n' +
         'En 2011, 36 sangliers ont été retrouvés morts dans une baie des Côtes-d\'Armor, intoxiqués par ce gaz. Les algues prolifèrent à cause des nitrates qui arrivent dans la mer, venus pour l\'essentiel des engrais et des élevages.',
    sources:[
      { label:'Anses : risques liés aux émissions gazeuses des algues vertes (avis)', url:'https://www.anses.fr/fr/system/files/AIR2010sa0175sign.pdf' },
      { label:'Le Quotidien du médecin : sangliers tués par l\'hydrogène sulfuré', url:'https://www.lequotidiendumedecin.fr/archives/algues-vertes-les-sangliers-tues-par-le-sulfure-dhydrogene' },
      { label:'Dreets Bretagne : fiche de sécurité pour le ramassage', url:'https://bretagne.dreets.gouv.fr/sites/bretagne.dreets.gouv.fr/IMG/pdf/algues_vertes-_fiche_1.pdf' } ] },
  v26_pollution_lyon:{
    q:'Quel est l\'effet de la pollution de l\'air sur la santé ?',
    text:'Les particules fines (PM2,5) entrent profondément dans les poumons et le sang. Santé publique France leur attribue environ 40 000 décès par an en France chez les plus de 30 ans, soit près de 8 mois d\'espérance de vie perdus en moyenne.\n' +
         'Ce n\'est pas surtout les pics qui comptent, mais l\'exposition de tous les jours. La concentration moyenne en France était de 9,6 µg/m³, près du double de la recommandation de l\'OMS (5 µg/m³). Les particules sont aussi liées à environ 40 000 nouveaux cas d\'asthme chez l\'enfant chaque année. Elles viennent du trafic routier, du chauffage au bois, de l\'agriculture et de l\'industrie.',
    sources:[
      { label:'Santé publique France : 40 000 décès par an liés aux particules fines', url:'https://www.santepubliquefrance.fr/presse/pollution-de-l-air-ambiant-nouvelles-estimations-de-son-impact-sur-la-sante-des-francais' },
      { label:'Vie publique : impact de la pollution sur huit maladies chroniques', url:'https://www.vie-publique.fr/en-bref/297069-pollution-de-lair-ambiant-impact-sur-huit-maladies-chroniques' } ] },
  v41_proto:{
    q:'Quels dangers le « proto » fait-il courir ?',
    text:'Le protoxyde d\'azote des cartouches de chantilly, inhalé pour s\'amuser, détruit la vitamine B12 de l\'organisme quand il est pris souvent ou en grande quantité. Il peut alors abîmer les nerfs et la moelle épinière : fourmillements, difficultés à marcher, parfois des séquelles durables.\n' +
         'Les cas graves signalés aux centres d\'addictovigilance ont triplé en un an (82 en 2020, 265 en 2021). Environ deux tiers des symptômes déclarés sont neurologiques. Sa vente aux mineurs est interdite depuis 2021. Il provoque aussi des vertiges et un risque d\'asphyxie, dangereux au volant.',
    sources:[
      { label:'ANSM : aide au diagnostic des intoxications au protoxyde d\'azote', url:'https://ansm.sante.fr/actualites/intoxication-au-protoxyde-dazote-lansm-publie-un-document-daide-au-diagnostic-et-a-la-prise-en-charge-pour-les-professionnels-de-sante' },
      { label:'ANSM : le « proto », des cas d\'intoxication toujours en augmentation', url:'https://ansm.sante.fr/actualites/le-proto-des-cas-dintoxication-toujours-en-augmentation' } ] },
  v27_chikungunya:{
    q:'Le chikungunya est-il une maladie grave ?',
    text:'C\'est un virus transmis par la piqûre du moustique tigre. La plupart du temps, il donne de la fièvre, des boutons et de fortes douleurs dans les articulations, puis guérit. Mais les douleurs peuvent durer des mois, voire des années, surtout chez les personnes âgées.\n' +
         'À La Réunion, l\'épidémie de 2025 a compté plus de 53 000 cas confirmés en laboratoire au début du mois de juin. Santé publique France a recensé 554 personnes hospitalisées plus de 24 heures, dont 138 cas sévères, surtout des nourrissons et des personnes âgées déjà malades.',
    sources:[
      { label:'Santé publique France : cas hospitalisés et décès à La Réunion (décembre 2025)', url:'https://www.santepubliquefrance.fr/regions-et-territoires/ocean-indien/bulletin-regional/cas-hospitalises-et-deces-lies-au-chikungunya-a-la-reunion-bulletin-du-10-decembre-2025' },
      { label:'Santé publique France : bulletin arboviroses La Réunion (juin 2025)', url:'https://www.santepubliquefrance.fr/content/download/728540/4697206?version=4' } ] },
  v28_loi_pesticide:{
    q:'Ce pesticide est-il dangereux ?',
    text:'L\'acétamipride est un insecticide de la famille des néonicotinoïdes, interdit en France depuis 2018 parce que ces produits font courir des risques aux abeilles. Il reste autorisé dans le reste de l\'Union européenne jusqu\'en 2033.\n' +
         'Les experts ne sont pas tous d\'accord. Pour les abeilles, l\'Autorité européenne de sécurité des aliments le juge beaucoup moins toxique que les autres néonicotinoïdes. Pour l\'homme, elle a divisé par cinq en 2024 la dose acceptable (0,005 mg par kilo et par jour), faute de données suffisantes sur le développement du cerveau. D\'autres scientifiques s\'inquiètent de sa présence dans l\'eau et de ses effets sur les insectes et les oiseaux.',
    sources:[
      { label:'Sénat : question écrite sur l\'avis de l\'EFSA (2024)', url:'https://www.senat.fr/questions/base/2024/qSEQ241001098.html' },
      { label:'Futura Sciences : que dit la science sur l\'acétamipride ?', url:'https://www.futura-sciences.com/planete/actualites/environnement-loi-duplomb-faut-il-avoir-peur-acetamipride-science-tranche-124034/' },
      { label:'Assemblée nationale : rapport sur l\'interdiction de l\'acétamipride', url:'https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B3384.html' } ] },
};
['v43_epr2_bruxelles', 'v44_huit_epr', 'v28_epr_flamanville', 'v42_fessenheim', 'v22_fukushima', 'v43_livret_a_nucleaire'].forEach(id => { M[id] = NUCLEAIRE; });

let n = 0;
for (const [id, m] of Object.entries(M)) { if (!E[id]) throw 'situation introuvable : ' + id; E[id].more = m; n++; }
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('« En savoir plus » ajouté à', n, 'situations');
