// Passage à 50 semaines + situations « budget de l'État » (décembre 2026).
// À lancer une seule fois sur la version à 40 semaines : node scripts/ajout_budget_dec.js
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, '..', 'src', 'data', 'game_data.js');
const SRC = fs.readFileSync(F, 'utf8');
const A = SRC.indexOf('{'), B = SRC.lastIndexOf('}') + 1;
const G = new Function(SRC + '; return GAME;')();
if (G.days.length !== 40) { console.error('Déjà appliqué (' + G.days.length + ' semaines).'); process.exit(1); }
const { E } = require('./data_budget_dec.js');

/* ---------- 1. Construction des nouveaux événements ---------- */
const anim = o => o === 'pieces' ? 'rise' : (o === 'euro_flux' || o === 'fleche') ? 'pulse' : 'appear';
const fxo = (spec, x, y, extra) => { const [obj, label] = Array.isArray(spec) ? spec : [spec]; const f = Object.assign({ obj, x, y, anim: anim(obj) }, extra || {}); if (label) f.label = label; return f; };
const NEW = E.map(e => ({
  id: e.id, kind: e.kind, region: 'national', sector: e.sector, title: e.title, simple: e.simple, expert: e.expert, context: e.context,
  real: { date: e.real.date, place: e.real.place || 'France entière', fact: e.real.fact, figures: e.real.figures, sources: e.real.sources },
  camera: { region: 'national', x: 52, y: 45, zoom: 1.2 },
  fx: [fxo(e.fx[0], 52, 45), fxo(e.fx[1], 58.6, 48.3, { delay: 0.3 }), fxo(e.fx[2], 45.4, 47.2, { delay: 0.6 })],
  choices: e.choices.map((c, i) => {
    const o = { id: 'abcd'[i], label: c.label, label_expert: c.label_expert, plus: c.plus, minus: c.minus, budget: c.budget, axes: c.axes || {}, ind: c.ind || {} };
    if (c.followup) { o.followup = c.followup; o.followup_in = c.followup_in; if (c.followup_ind) o.followup_ind = c.followup_ind; if (c.followup_budget) o.followup_budget = c.followup_budget; }
    o.fx = [fxo(c.o, 50 + 2 * i, 43.5)];
    if (c.budget_note) o.budget_note = c.budget_note;
    else if (c.budget || c.followup_budget) o.budget_note = c.followup_budget ? 'Pas de coût immédiat, mais un risque sur les taux d\'intérêt.' : '';
    return o;
  }),
  _week: e.week
}));

/* ---------- 2. Étirement 40 → 50 semaines ---------- */
const map = ow => Math.round(1 + (ow - 1) * 49 / 39);
const W = {}, srcWeek = {};
for (let w = 1; w <= 50; w++) W[w] = [];
G.days.forEach(d => { const nw = map(d.day); W[nw].push(...d.events); if (!srcWeek[nw]) srcWeek[nw] = d; });
NEW.forEach(e => { const w = e._week; delete e._week; if (w === 1) W[1].splice(1, 0, e); else W[w].push(e); });
// Semaines vides : un événement simple pris à la semaine suivante.
const empties = [3, 8, 13, 18, 23, 28, 33, 38, 43, 48];
empties.forEach(w => {
  const nb = W[w + 1]; const i = nb.map(e => e.kind).lastIndexOf('banal');
  if (i < 0 || nb.length < 4) throw new Error('pas de banal à déplacer vers S' + w);
  W[w].unshift(nb.splice(i, 1)[0]);
});

/* ---------- 3. Reconstruction des semaines ---------- */
const SEC = Object.fromEntries(G.sectors.map(s => [s.id, s.label]));
const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const intro = evs => 'Au programme : ' + join(evs.slice(0, 3).map(e => '« ' + e.title.replace(/[ ?!.]+$/, '') + ' »')) + '.';
const oldDays = G.days; const days = [];
let prevSrc = oldDays[0];
for (let w = 1; w <= 50; w++) {
  const s = srcWeek[w] || prevSrc; prevSrc = s;
  const evs = W[w];
  const d = { day: w, season: s.season, title: '', mood: 'calme', weather: s.weather, intro: '' };
  if (w === 2) d.unlock = oldDays[1].unlock;
  d.offer = []; d.events = evs;
  if (w === 1) d.title = oldDays[0].title;
  else { const secs = [...new Set(evs.map(e => SEC[e.sector] || e.sector))].slice(0, 3).map((t, j) => j ? lc(t) : t); d.title = join(secs); }
  d.mood = evs.filter(e => e.kind === 'majeur').length >= 2 ? 'tendu' : 'calme';
  d.intro = intro(evs);
  days.push(d);
}
// Saison : les semaines ajoutées prennent la saison de leur voisine ; la météo suit la saison.
days.forEach(d => { if (d.season === 'ete' && d.weather === 'neige') d.weather = 'soleil'; if (d.season === 'hiver' && d.weather === 'canicule') d.weather = 'neige'; });

/* ---------- 4. Nouvelles propositions ---------- */
const P = require('./data_budget_dec_prog.js');
P.forEach(p => { if (!G.programs.some(q => q.id === p.id)) G.programs.push(p); });

/* ---------- 5. Propositions offertes chaque semaine (5 ou 6, pas deux fois en moins de 6 semaines) ---------- */
const oldOffer = Object.fromEntries(oldDays.map(d => [d.day, d.offer || []]));
const inv = {}; oldDays.forEach(d => { const nw = map(d.day); if (!inv[nw]) inv[nw] = d.day; });
const last = {}; const prog = G.programs.map(p => p.id);
const extra = { 4: ['regle_desendettement'], 9: ['pfu_bareme'], 19: ['loi_integrale_vss'] };
days.forEach(d => {
  if (d.day === 1) return;
  const want = [...(extra[d.day] || []), ...(oldOffer[inv[d.day]] || [])];
  const ok = id => last[id] === undefined || d.day - last[id] >= 6;
  const pick = [];
  want.forEach(id => { if (pick.length < 6 && ok(id) && !pick.includes(id)) pick.push(id); });
  const rest = prog.filter(id => !pick.includes(id) && ok(id)).sort((a, b) => (last[a] ?? -99) - (last[b] ?? -99));
  while (pick.length < 6 && rest.length) pick.push(rest.shift());
  if (d.day === 50 && !pick.some(id => (G.programs.find(p => p.id === id) || {}).intensity === 'forte')) {
    const f = prog.find(id => ok(id) && !pick.includes(id) && G.programs.find(p => p.id === id).intensity === 'forte'); if (f) pick[5] = f;
  }
  pick.forEach(id => last[id] = d.day); d.offer = pick;
});

/* ---------- 6. Rappels : une situation avec rappel chaque semaine ---------- */
const order = []; days.forEach(d => d.events.forEach(e => order.push({ e, w: d.day })));
const pos = Object.fromEntries(order.map((o, i) => [o.e.id, i]));
const find = id => order[pos[id]];
const mkRecall = (prev, txt) => prev.choices.map(c => ({ event: prev.id, choice: c.id, text: (txt || ('Sur un sujet proche (« ' + prev.title + ' »), vous aviez choisi : ')) + c.label + '.', ind: {}, budget: 0 }));
const SPEC = {
  n27_charge_dette: ['n27_oat_italie', 'Quand la France empruntait plus cher que l\'Italie, vous aviez choisi : '],
  n27_notation: ['n27_effort_43', 'Pour les 43 milliards du budget, vous aviez choisi : '],
  n27_livret_taux: ['n27_livret_plafond', 'Pour le plafond du Livret A, vous aviez choisi : '],
  n27_boule_neige: ['n27_charge_dette', 'Face aux intérêts de la dette, vous aviez choisi : '],
  n27_retraites_suspension: ['n27_gel_pensions', 'Pour les pensions au-dessus de 1 260 €, vous aviez choisi : '],
  n27_arrets_maladie: ['n27_secu', 'Pour le déficit de la Sécurité sociale, vous aviez choisi : '],
  n27_abattement: ['n27_niches', 'Pour les niches fiscales, vous aviez choisi : '],
  n27_crypto: ['v41_or_bitcoin', 'Sur une réserve de bitcoins pour l\'État, vous aviez choisi : ']
};
Object.entries(SPEC).forEach(([id, [pid, txt]]) => {
  const cur = find(id), pr = find(pid); if (!cur || !pr || pos[pid] > pos[id] || pr.w >= cur.w) return;
  if (!cur.e.recall) cur.e.recall = mkRecall(pr.e, txt);
});
days.forEach(d => {
  if (d.day < 2 || d.events.some(e => e.recall)) return;
  const cand = [...d.events].sort((a, b) => (b.id.startsWith('n27_') - a.id.startsWith('n27_')) || ((a.kind === 'banal') - (b.kind === 'banal')) * -1);
  for (const cur of cand) {
    const earlier = order.filter(o => o.w < d.day);
    const pr = earlier.filter(o => o.e.sector === cur.sector).pop() || earlier.pop();
    if (pr) { cur.recall = mkRecall(pr.e); break; }
  }
});

G.days = days;
fs.writeFileSync(F, SRC.slice(0, A) + JSON.stringify(G, null, 1) + SRC.slice(B));
console.log('OK :', days.length, 'semaines,', days.reduce((n, d) => n + d.events.length, 0), 'situations,', G.programs.length, 'propositions');
days.forEach(d => console.log('S' + d.day, d.season, d.events.map(e => e.kind[0] + (e.recall ? '*' : '') + ':' + e.id.replace(/^v\d+_|^n27_/, '')).join(' ')));
