/* Défi du jour (flammes), 11/12/2026. Déjà appliqué : ne pas relancer.
   1. 12 questions d'actualité (vérifiées, sources dans « ex »).
   2. La bonne réponse n'est plus presque toujours la 3e valeur sur 4 (49 questions sur 62) :
      pour les réponses chiffrées, on remplace des leurres pour que la bonne réponse soit tantôt
      la plus petite, tantôt la 2e, la 3e ou la plus grande. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
if (G.daily.some(q => q.id === 'actu_chomage_t3')) throw 'déjà appliqué';

/* 1. Questions d'actualité (ok = position de la bonne réponse, volontairement variée) */
const NOUV = [
  { id:'actu_chomage_t3', q:'Quel est le taux de chômage en France au 3e trimestre 2026 ?', a:['8,2 %','9,1 %','9,8 %','10,6 %'], ok:0,
    ex:'8,2 % selon l\'Insee, quasi stable sur le trimestre mais en hausse de 0,4 point sur un an.' },
  { id:'actu_inflation_nov', q:'De combien les prix ont-ils augmenté sur un an en novembre 2026 (première estimation) ?', a:['+0,9 %','+1,6 %','+2,9 %','+4,4 %'], ok:2,
    ex:'+2,9 % selon l\'Insee, après +3,4 % en octobre ; les prix de l\'énergie ont reculé sur le mois.', ev:'n27_recession' },
  { id:'actu_inflation_janv', q:'Début 2026, l\'inflation était très basse. Elle a remonté jusqu\'à quel niveau en octobre 2026 ?', a:['+1,2 %','+2,1 %','+2,6 %','+3,4 %'], ok:3,
    ex:'+3,4 % en octobre 2026, contre seulement +0,3 % en janvier (Insee).' },
  { id:'actu_pib_t3', q:'Comment a évolué la richesse produite (PIB) au 3e trimestre 2026 ?', a:['−0,2 %','+0,3 %','+0,6 %','+1,1 %'], ok:0,
    ex:'−0,2 % (chiffre révisé par l\'Insee fin novembre) : deux reculs en trois trimestres.', ev:'n27_recession' },
  { id:'actu_bce', q:'À quel niveau la BCE a-t-elle remonté son taux de dépôt en septembre 2026 ?', a:['1,75 %','2 %','2,50 %','3,25 %'], ok:2,
    ex:'2,50 %, inchangé lors de la réunion d\'octobre ; prochaine décision le 17 décembre.' },
  { id:'actu_livret_a', q:'Quel est le taux du Livret A depuis le 1er août 2026 ?', a:['1,7 %','2,4 %','3 %','3,5 %'], ok:0,
    ex:'1,7 % ; prochaine révision le 1er février 2027.', ev:'n27_livret_taux' },
  { id:'actu_credit_immo', q:'Quel était le taux moyen des nouveaux crédits immobiliers en octobre 2026 ?', a:['2,40 %','2,95 %','3,49 %','4,30 %'], ok:2,
    ex:'3,49 %, contre 3,16 % en décembre 2025 (Observatoire Crédit Logement/CSA).' },
  { id:'actu_gazole', q:'Quel record le prix moyen du gazole a-t-il atteint cet automne ?', a:['1,79 € le litre','1,98 € le litre','2,16 € le litre','2,41 € le litre'], ok:3,
    ex:'2,41 € le litre, avec le blocage du détroit d\'Ormuz ; les taxes pèsent environ 42 % du prix.', ev:'n27_carburant_ormuz' },
  { id:'actu_sdf', q:'Combien de personnes sans domicile l\'Insee a-t-il comptées (publication de décembre 2026) ?', a:['Environ 120 000','Environ 210 000','Environ 343 000','Environ 600 000'], ok:2,
    ex:'Environ 343 000, dont 39 200 dormant dans la rue et environ 110 000 mineurs (Insee).', ev:'n27_sans_domicile' },
  { id:'actu_sdf_mineurs', q:'Parmi les personnes sans domicile, combien sont des mineurs ?', a:['Environ 110 000','Environ 160 000','Environ 220 000','Environ 290 000'], ok:0,
    ex:'Environ 110 000 mineurs sur 343 000 personnes sans domicile (Insee).', ev:'n27_sans_domicile' },
  { id:'actu_cafe_mairie', q:'Une enquête de presse a relevé une machine à café vendue 60 € en magasin. Combien une mairie l\'a-t-elle payée ?', a:['75 €','95 €','120 €','160 €'], ok:3,
    ex:'160 €, via une centrale d\'achat publique ; celle-ci répond qu\'en moyenne ses prix restent inférieurs à ceux du privé.', ev:'n27_achats_publics' },
  { id:'actu_commande_publique', q:'Combien pèsent chaque année les achats publics (État, collectivités, hôpitaux…) ?', a:['Environ 45 Md€','Environ 90 Md€','Environ 233 Md€','Environ 410 Md€'], ok:2,
    ex:'Environ 233 Md€ en 2024 (Observatoire économique de la commande publique), dont 43 % pour les collectivités.', ev:'n27_achats_publics' },
];
G.daily.push(...NOUV);

/* 2. Rééquilibrage de la place de la bonne réponse */
const NB = /^(.*?)(\d{1,3}(?: \d{3})*(?:,\d+)?)(.*)$/;          // préfixe, nombre français, suffixe
const val = s => { const m = s.match(NB); return m ? { pre:m[1], n:parseFloat(m[2].replace(/ /g, '').replace(',', '.')), suf:m[3] } : null; };
const fmt = (n, dec) => {
  const r = dec ? n.toFixed(dec).replace('.', ',') : String(Math.round(n));
  const [e, d] = r.split(','); return e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d : '');
};
const rond = n => { const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; };   // 2 chiffres significatifs
let cible = 0, change = 0;
G.daily.forEach(q => {
  if (NOUV.includes(q) || q.a.length !== 4) return;
  const v = q.a.map(val);
  if (v.some(x => !x)) return;
  const pre = v[0].pre, suf = v[0].suf;
  if (v.some(x => x.pre !== pre || x.suf !== suf)) return;                     // unités différentes (« million » / « 000 ») : on n'y touche pas
  if (v.some((x, i) => i && x.n <= v[i - 1].n)) return;                       // pas rangées dans l'ordre
  const t = cible++ % 4;                                                      // place voulue : 0, 1, 2, 3, 0, …
  if (t === q.ok) return;
  const dec = Math.max(...q.a.map(s => ((s.match(NB)[2].split(',')[1]) || '').length));
  const bon = v[q.ok].n;
  const bas = v.filter((x, i) => i < q.ok).map(x => x.n), haut = v.filter((x, i) => i > q.ok).map(x => x.n);
  // on fabrique des leurres de chaque côté avec des écarts du même ordre que ceux de la question
  const pas = 1.45;                                                          // écart entre deux leurres
  while (bas.length > t) bas.shift();                                         // trop de leurres en dessous : on retire les plus petits
  while (haut.length < 3 - t) haut.push(rond((haut[haut.length - 1] || bon) * pas));
  while (bas.length < t) bas.unshift(rond((bas[0] || bon) / pas));
  while (haut.length > 3 - t) haut.pop();
  const nums = [...bas, bon, ...haut];
  if (new Set(nums).size !== 4 || nums.some(n => n <= 0)) return;
  if (/°C/.test(suf) || (/%/.test(suf) && nums.some(n => n > 100))) return;   // pas de température ni de pourcentage absurdes
  const k = Math.pow(10, dec), orig = new Map(v.map((x, i) => [x.n, q.a[i]]));   // les réponses d'origine gardent leur texte
  q.a = nums.map(n => orig.get(n) || pre + fmt(Math.round(n * k) / k, Number.isInteger(Math.round(n * k) / k) ? 0 : dec) + suf);
  q.ok = t; change++;
});
console.log('questions ajoutées :', NOUV.length, '— questions rééquilibrées :', change);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');

/* 3. Retouches à la main (questions restées avec la bonne réponse en 3e position) */
{ const G2 = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), D = G2.daily;
  const M = {
    2:[['3,6 % du PIB','4,1 % du PIB','4,6 % du PIB','5 % du PIB'],3], 7:[['Environ 110 000','Environ 180 000','Environ 260 000','Environ 390 000'],1],
    11:[['Environ 14 800','Environ 21 300','Environ 32 000','Environ 47 000'],0], 14:[['Environ 55 %','Environ 69 %','Environ 84 %','Environ 95 %'],1],
    16:[['Environ 1,4 Md€','Environ 2,1 Md€','Environ 3,8 Md€','Environ 5,6 Md€'],3], 25:[['Environ 150','Environ 175','Environ 200','Environ 250'],0],
    31:[['Environ 35 %','Environ 60 %','Environ 72 %','Environ 85 %'],3], 56:[['Environ 22 000','Environ 41 000','Environ 90 000','Environ 160 000'],1],
    60:[['Environ 2,4 Md€','Environ 5 Md€','Environ 8 Md€','Environ 12 Md€'],0], 21:[['Environ 330 000','Environ 480 000','Environ 640 000','Environ 810 000'],3],
    26:[['Environ 550 000','Environ 800 000','Environ 1,4 million','Environ 2 millions'],1], 47:[['47','112','180','260'],0] };
  for (const [i, [a, ok]] of Object.entries(M)) { if (D[i].a[D[i].ok] !== a[ok]) throw 'réponse changée ' + i; D[i].a = a; D[i].ok = ok; }
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
