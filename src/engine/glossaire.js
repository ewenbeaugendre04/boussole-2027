/* Les mots à connaître (demande d'Ewen : « tu parles de CSG sans expliquer ce que c'est »).
   Chaque sigle ou mot technique d'une situation ou d'une proposition est expliqué en une phrase, sous le texte. */
var GLOSS = {
  '49.3':'Article de la Constitution qui permet au gouvernement de faire adopter un texte sans vote, sauf si une motion de censure le renverse.',
  'TVA':'Taxe sur la valeur ajoutée : impôt payé sur presque tout ce qu\'on achète (20 % en général), première recette de l\'État.',
  'CSG':'Contribution sociale généralisée : prélèvement sur presque tous les revenus (salaires, retraites, épargne) qui finance la Sécurité sociale.',
  'CRDS':'Contribution au remboursement de la dette sociale : petit prélèvement (0,5 %) sur les revenus pour rembourser la dette de la Sécurité sociale.',
  'EPR2':'Nouveau modèle de réacteur nucléaire français, plus puissant que les anciens ; six sont prévus.',
  'EPR':'Réacteur nucléaire de nouvelle génération (celui de Flamanville en est un).',
  'EDF':'Électricité de France, entreprise publique qui produit la plus grande partie de l\'électricité du pays.',
  'UE':'Union européenne : les 27 pays qui partagent des règles communes (marché unique, euro pour la plupart).',
  'PFAS':'« Polluants éternels » : produits chimiques très résistants (poêles, emballages…) qui s\'accumulent dans l\'eau et le corps.',
  'GIEC':'Groupe d\'experts de l\'ONU qui fait le point sur les connaissances scientifiques sur le climat.',
  'IVG':'Interruption volontaire de grossesse : l\'avortement, autorisé en France et inscrit dans la Constitution depuis 2024.',
  'RSA':'Revenu de solidarité active : aide d\'environ 600 € par mois pour une personne seule sans ressources.',
  'ONU':'Organisation des Nations unies, qui réunit presque tous les pays du monde.',
  'PIB':'Produit intérieur brut : la valeur de tout ce qui est produit en un an dans le pays. On s\'en sert pour comparer la dette ou le déficit.',
  'SMIC':'Salaire minimum : le salaire le plus bas autorisé, environ 1 430 € net par mois à temps plein.',
  'PLFSS':'Projet de loi de financement de la Sécurité sociale : le budget de la santé, des retraites et des allocations familiales, voté chaque année.',
  'PLF':'Projet de loi de finances : le budget de l\'État, voté chaque automne.',
  'CNIL':'Commission nationale de l\'informatique et des libertés : le gendarme des données personnelles.',
  'ZFE':'Zone à faibles émissions : partie d\'une ville où les voitures les plus polluantes sont interdites.',
  'RTE':'Gestionnaire du réseau électrique à haute tension (les grandes lignes et les pylônes).',
  'ANSM':'Agence nationale de sécurité du médicament : elle autorise et surveille les médicaments.',
  'CSE':'Comité social et économique : les représentants des salariés dans une entreprise.',
  'CRE':'Commission de régulation de l\'énergie : elle surveille le marché et propose les tarifs de l\'électricité.',
  'RIC':'Référendum d\'initiative citoyenne : vote organisé à la demande d\'un nombre suffisant de citoyens.',
  'LEP':'Livret d\'épargne populaire : livret mieux rémunéré, réservé aux revenus modestes.',
  'AME':'Aide médicale d\'État : prise en charge des soins des étrangers en situation irrégulière aux revenus faibles.',
  'BCE':'Banque centrale européenne : elle fixe les taux d\'intérêt pour les pays de l\'euro.',
  'SRU':'Loi qui oblige la plupart des communes à avoir au moins 20 à 25 % de logements sociaux.',
  'CDI':'Contrat à durée indéterminée : un emploi sans date de fin.',
  'CESE':'Conseil économique, social et environnemental : assemblée consultative qui représente syndicats, associations et entreprises.',
  'HLM':'Habitation à loyer modéré : logement social, loué moins cher aux ménages modestes.',
  'CFE':'Cotisation foncière des entreprises : impôt local payé par les entreprises.',
  'IFI':'Impôt sur la fortune immobilière : payé sur le patrimoine immobilier au-delà de 1,3 million d\'euros.',
  'ISF':'Impôt de solidarité sur la fortune : ancien impôt sur tout le patrimoine, remplacé par l\'IFI en 2018.',
  'AAH':'Allocation aux adultes handicapés : revenu minimum pour les personnes handicapées.',
  'PAC':'Politique agricole commune : les aides européennes aux agriculteurs.',
  'OQTF':'Obligation de quitter le territoire français : décision demandant à un étranger en situation irrégulière de partir.',
  'ZAN':'« Zéro artificialisation nette » : objectif de ne plus bétonner de terres naturelles d\'ici 2050.',
  'CMP':'Commission mixte paritaire : 7 députés et 7 sénateurs qui cherchent un texte commun quand les deux assemblées ne sont pas d\'accord.',
  'APL':'Aide personnalisée au logement : aide versée par la CAF pour payer le loyer.',
  'CAF':'Caisse d\'allocations familiales : elle verse les aides au logement, les allocations familiales, le RSA.',
  'URSSAF':'Organisme qui collecte les cotisations sociales des entreprises et des indépendants.',
  'OTAN':'Alliance militaire entre les États-Unis, le Canada et la plupart des pays européens.',
  'AFD':'Agence française de développement : elle finance des projets dans les pays pauvres.',
  'DGFiP':'Direction générale des finances publiques : l\'administration des impôts.',
  'flat tax':'Impôt unique de 30 % (31,4 % depuis 2026) sur les revenus de l\'épargne : dividendes, intérêts, plus-values.',
  'niche fiscale':'Réduction d\'impôt accordée pour encourager quelque chose (dons, emploi à domicile…). Elle coûte des recettes à l\'État.',
  'cotisations':'Sommes prélevées sur les salaires pour financer la retraite, la santé et le chômage.',
  'motion de censure':'Vote des députés qui peut renverser le gouvernement s\'il obtient la majorité absolue.',
  'loi spéciale':'Loi de secours qui permet à l\'État de continuer à lever l\'impôt et payer ses dépenses quand le budget n\'est pas voté à temps.',
  'IA':'Intelligence artificielle : programmes capables d\'écrire, de traduire ou de reconnaître des images.',
  'CO2':'Dioxyde de carbone : le principal gaz qui réchauffe le climat, rejeté en brûlant du pétrole, du gaz ou du charbon.',
  'SNCF':'Entreprise publique des chemins de fer.',
  'MW':'Mégawatt : unité de puissance électrique (un réacteur nucléaire fait environ 1 000 MW).',
  'GW':'Gigawatt : 1 000 mégawatts, à peu près la puissance d\'un réacteur nucléaire.',
  'PPE':'Programmation pluriannuelle de l\'énergie : le plan qui fixe combien de nucléaire, d\'éolien et de solaire construire.',
  'CNSA':'Caisse nationale de solidarité pour l\'autonomie : elle finance l\'aide aux personnes âgées et handicapées.',
  'capitalisation':'Retraite financée par une épargne placée, au lieu des cotisations des actifs (la « répartition »).'
};
function glossFor(){
  var t = Array.prototype.join.call(arguments, ' '), out = [];
  Object.keys(GLOSS).forEach(function(k){
    var re = /^[A-Z0-9.]+$/.test(k) ? new RegExp('(^|[^A-Za-z0-9])' + k.replace('.', '\\.') + '(?![A-Za-z0-9])') : new RegExp('\\b' + k, 'i');
    if(re.test(t) && !(k === 'EPR' && /EPR2/.test(t) && !/EPR(?!2)/.test(t))) out.push(k);
  });
  return out;
}
function glossHtml(){
  var ks = glossFor.apply(null, arguments); if(!ks.length) return '';
  return '<details class="gloss"><summary>Les mots à connaître <small>' + ks.slice(0, 4).join(', ') + (ks.length > 4 ? '…' : '') + '</small></summary><dl>' +
    ks.map(function(k){ return '<dt>' + esc(k) + '</dt><dd>' + esc(GLOSS[k]) + '</dd>'; }).join('') + '</dl></details>';
}
