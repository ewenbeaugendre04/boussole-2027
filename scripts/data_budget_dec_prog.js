// Trois propositions ajoutées en décembre 2026 (voir scripts/ajout_budget_dec.js).
const { S } = require('./data_budget_dec.js');
const steps3 = blockAt => [
  { label: 'Présentation en Conseil des ministres', weeks: 1 },
  Object.assign({ label: "Débat et vote à l'Assemblée", weeks: 1 }, blockAt ? { block: true } : {}),
  { label: 'Examen au Sénat puis décrets d\'application', weeks: 1 }
];
module.exports = [
  {
    id: 'pfu_bareme', label: "Supprimer la flat tax : revenus de l'épargne au barème de l'impôt", term: "Suppression du prélèvement forfaitaire unique", sector: 'fiscalite',
    origin: 'Proposition présente dans plusieurs programmes',
    simple: "Les dividendes, intérêts et plus-values ne seraient plus taxés à 31,4 % pour tous, mais selon le barème de l'impôt sur le revenu, comme les salaires.",
    expert: "Fin du prélèvement forfaitaire unique de 12,8 % ; imposition des revenus du capital au barème progressif, en plus des prélèvements sociaux de 18,6 %.",
    budget: 2, once: 0, budget_note: "Recette d'environ 2 Md€ par an selon les hypothèses du jeu : les plus gros revenus du capital paieraient jusqu'à 45 % d'impôt.",
    axes: { eco: -2 }, ind: { cohesion: 2, emploi: -1 },
    why_cost: "Les épargnants modestes, souvent taxés à moins de 12,8 %, paieraient parfois moins qu'aujourd'hui.",
    why_gain: "Les gros revenus du capital, aujourd'hui taxés à 31,4 %, le seraient jusqu'à plus de 60 % : la recette augmente.",
    benefits: ["Le travail et le capital sont taxés de la même façon.", "Plus de recettes pour réduire le déficit.", "Les épargnants modestes peuvent y gagner."],
    problems: ["Risque de départ d'épargne et d'entrepreneurs.", "Moins d'investissement dans les entreprises.", "Retour à une fiscalité plus complexe."],
    later: [{ in: 2, text: "Des contribuables aisés déplacent une partie de leur épargne vers l'assurance-vie ou l'étranger.", budget: -0.3, ind: { emploi: -1 } }],
    steps: steps3(true),
    block: {
      title: "Blocage à l'Assemblée", text: "Les députés s'opposent sur le niveau de taxation de l'épargne : aucune majorité ne se dégage.",
      choices: [
        { id: 'abandon', label: 'Abandonner la réforme', label_expert: "Retirer la mesure du projet de loi", outcome: 'abandon', plus: 'Épargnants rassurés, pas de conflit.', minus: 'Aucune recette nouvelle pour le budget.', ind: { cohesion: -1 }, axes: { eco: 1 } },
        { id: 'compromis', label: 'Compromis : flat tax portée à 35 %', label_expert: 'Amendement : relèvement du prélèvement forfaitaire', outcome: 'amend', factor: 0.5, plus: 'Une majorité se forme, la mesure passe.', minus: 'Recette réduite de moitié par rapport au plan.', ind: {}, axes: {} },
        { id: '493', label: 'Passer en force avec le 49.3', label_expert: "Engager la responsabilité du gouvernement (article 49.3)", outcome: 'pass', plus: 'La réforme passe entièrement et vite.', minus: 'Débat écourté, colère et risque de censure.', ind: { cohesion: -3 }, axes: { soc: 1 } }
      ]
    },
    sources: [{ label: 'Service public : le prélèvement forfaitaire unique passe à 31,4 %', url: 'https://entreprendre.service-public.gouv.fr/actualites/A18796' }, S.zuc]
  },
  {
    id: 'regle_desendettement', label: 'Consacrer toute recette imprévue au remboursement de la dette', term: 'Règle d\'affectation des surplus au désendettement', sector: 'fiscalite',
    origin: 'Proposition présente dans plusieurs programmes',
    simple: "Chaque fois que les impôts rapportent plus que prévu, ou que l'État vend une participation, l'argent irait directement à la réduction de la dette, et non à de nouvelles dépenses.",
    expert: "Règle organique d'affectation des plus-values fiscales et des produits de cession au désendettement, sur le modèle de pays d'Europe du Nord.",
    budget: 1, once: 0, budget_note: "Environ 1 Md€ par an de dépenses nouvelles évitées (estimation du jeu).",
    axes: { eco: 2 }, ind: { souverainete: 1, services: -1 },
    why_cost: "Les bonnes surprises ne servent plus à financer des projets ou des baisses d'impôts.",
    why_gain: "La dette baisse plus vite, donc la charge des intérêts aussi : les prêteurs font davantage confiance.",
    benefits: ["La charge des intérêts recule à terme.", "Signal de sérieux envoyé aux prêteurs."],
    problems: ["Moins de souplesse quand l'économie va bien.", "Investissements utiles parfois reportés."],
    later: [{ in: 3, text: "Les prêteurs saluent la règle : l'écart de taux avec l'Allemagne se réduit un peu.", budget: 0.5, ind: { souverainete: 1 } }],
    steps: [{ label: 'Projet de loi organique', weeks: 1 }, { label: 'Vote au Parlement et avis du Conseil constitutionnel', weeks: 2 }],
    sources: [S.ccDette, S.anPlf]
  },
  {
    id: 'loi_integrale_vss', label: 'Financer pleinement la loi contre les violences sexuelles (3 Md€ par an)', term: 'Financement intégral de la loi-cadre contre les violences sexistes et sexuelles', sector: 'securite',
    origin: 'Proposition présente dans plusieurs programmes',
    simple: "Doubler les moyens contre les violences sexistes et sexuelles : enquêteurs spécialisés, places d'hébergement, accompagnement des victimes, prévention à l'école.",
    expert: "Porter les crédits de lutte contre les violences sexistes et sexuelles d'environ 1,5 à 3 Md€ par an, conformément à l'estimation basse des associations.",
    budget: -1.5, once: 0, budget_note: "Environ 1,5 Md€ de dépenses en plus par an.",
    axes: { soc: -1 }, ind: { cohesion: 2, services: 1 },
    why_cost: "Recruter des enquêteurs, ouvrir des places d'hébergement et former des professionnels coûte environ 1,5 milliard de plus par an.",
    why_gain: "Les violences ont un coût élevé (soins, arrêts de travail, justice) : les réduire en évite une partie.",
    benefits: ["Plaintes traitées plus vite.", "Plus de places pour mettre les victimes à l'abri.", "Prévention dès l'école."],
    problems: ["Dépense nouvelle en pleine crise budgétaire.", "Difficile de recruter vite des enquêteurs formés.", "Effets visibles seulement après plusieurs années."],
    later: [{ in: 2, text: "Les premiers enquêteurs spécialisés arrivent : les délais de traitement des plaintes baissent.", ind: { cohesion: 1 } }],
    steps: steps3(false),
    sources: [S.vss, S.vss2]
  }
];
