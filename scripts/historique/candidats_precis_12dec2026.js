/* Candidats : positions plus précises (demi-points) et secteurs manquants comblés pour les 7 premiers des sondages,
   avec une source par position (12/12/2026, demande d'Ewen). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/candidats.js';
const txt = fs.readFileSync(P, 'utf8');
const C = new Function(txt + ';return CANDIDATS')();
const S = {
  lp_ret:'https://www.barometre-2027.fr/programmes/marine-le-pen', lp_sec:'https://programme-candidat.fr/personnalites/marine-le-pen', lp_def:'https://candidats-presidentielle-2027.fr/candidat/marine-le-pen', lp_sante:'https://votons-2027.fr/candidats/le-pen/programme',
  jlm_ret:'https://lessentieldeleco.fr/9345-ce-que-contient-vraiment-le-programme-de-melenchon-pour-2027/', jlm_sec:'https://quivoter2027.com/candidats/melenchon',
  ep:'https://www.cnews.fr/france/2026-11-15/presidentielle-2027-que-contient-le-programme-dedouard-philippe-1954137', ep_sal:'https://presidentielle2027-france.fr/programmes-en-detail/philippe',
  rg_ret:'https://presitracker2027.fr/candidats/glucksmann', rg_log:'https://voteren2027.fr/candidats/glucksmann/', rg_sec:'https://quivoter2027.com/candidats/glucksmann',
  ga_ret:'https://2027.help/candidates/gabriel-attal/programme', ga_sec:'https://www.france-vote.fr/candidats/gabriel-attal',
  br_ret:'https://lhemicycle.com/candidat/bruno-retailleau/', br_sec:'https://duelpolitique.fr/candidats/bruno-retailleau',
  dl_ret:'https://repere2027.fr/programmes/david-lisnard/'
};
const set = (id, sec, v, note, url) => { const c = C.liste.find(c => c.id === id); c.secteurs[sec] = { v, source:'dec2026', note, url }; };
/* retraites (axe économie : − État protecteur, + marché libre) */
set('le_pen','retraites',-1,'Abroger la réforme de 2023, départ entre 60 et 62 ans, pilier de capitalisation obligatoire',S.lp_ret);
set('melenchon','retraites',-2,'Abroger les 64 ans, retraite à 60 ans à taux plein après 40 annuités',S.jlm_ret);
set('philippe','retraites',1.5,'Départ à 65 ans, 45 annuités, part de capitalisation',S.ep);
set('lisnard','retraites',2,'Âge légal à 65 ans, étage de capitalisation obligatoire',S.dl_ret);
set('glucksmann','retraites',-1,'Abroger la réforme de 2023, retour à 62 ans, départs modulés selon la pénibilité',S.rg_ret);
set('attal','retraites',1,'Plus d\'âge légal : durée de cotisation et dose de capitalisation',S.ga_ret);
set('retailleau','retraites',1.5,'Âge minimal 63 ans, taux plein à 65 ans, capitalisation pour les jeunes',S.br_ret);
/* sécurité (axe société : − ouverture, libertés ; + ordre, autorité) */
set('le_pen','securite',2,'Peines planchers, présomption de légitime défense pour les forces de l\'ordre',S.lp_sec);
set('melenchon','securite',-1.5,'Police de proximité, démantèlement des BAC et BRAV-M, interdiction des LBD',S.jlm_sec);
set('philippe','securite',1.5,'Peines courtes dès le premier délit, peines minimales, pouvoir de sanction des maires',S.ep);
set('glucksmann','securite',-0.5,'Police de proximité et autorité républicaine, sans renoncer à l\'État de droit',S.rg_sec);
set('attal','securite',1.5,'Fin de l\'excuse de minorité pour les récidivistes, comparutions immédiates élargies',S.ga_sec);
set('retailleau','securite',2,'Tolérance zéro, peines planchers, 7 000 policiers de plus sur le terrain',S.br_sec);
/* autres secteurs manquants */
set('le_pen','defense',2,'Sortie du commandement intégré de l\'OTAN, défense portée à 3 % du PIB',S.lp_def);
set('le_pen','ecole',1.5,'Portable interdit, vouvoiement des enseignants, uniforme',S.lp_sec);
set('le_pen','sante',-1.5,'Plan d\'urgence de 20 Md€, arrêt des fermetures de lits',S.lp_sante);
set('glucksmann','logement',-1.5,'Plus de logements sociaux, encadrement des loyers en zones tendues',S.rg_log);
set('attal','logement',0.5,'400 000 constructions par an, loi de programmation, ZAN simplifié',S.ga_ret);
set('philippe','salaires',1.5,'Salaire net augmenté en baissant la dépense sociale, temps de travail libre',S.ep_sal);
C.sources.dec2026 = 'Programmes et déclarations relevés au 12/12/2026 (une source par position, lien sur chaque ligne de la fiche)';
C.maj = '2026-12-12';
const head = txt.slice(0, txt.indexOf('const CANDIDATS'));
fs.writeFileSync(P, head + 'const CANDIDATS = ' + JSON.stringify(C, null, 1) + ';\n');
console.log('positions ajoutées : 19');
