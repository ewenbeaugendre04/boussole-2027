/* (12/12/2026) Les outre-mer arrivaient tard (semaines 17 à 50) : 5 situations avancées, échangées avec une situation de la semaine visée.
   Titre, ambiance et « Au programme » des semaines touchées sont recalculés comme dans redistribuer.js. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const MOVES = [['v22_chido', 5], ['v27_guyane', 9], ['v27_chlordecone', 13], ['v27_chlordecone', 31], ['v27_chikungunya', 27], ['v38_caledonie', 33]];
const all = () => G.days.flatMap(d => d.events), refd = new Set(all().flatMap(e => (e.recall || []).map(r => r.event)));
const touched = new Set();
for (const [id, w0] of MOVES) for (let w = w0, done = false; w < w0 + 4 && !done; w++) {
  const from = G.days.findIndex(d => d.events.some(e => e.id === id)), to = w - 1, a = G.days[from].events.find(e => e.id === id);
  if ((a.recall || []).length || from <= to - 1 && false) { console.log('garde sa place (rappel)', id); continue; }
  if (G.days[to].events.some(e => e.region === 'outre_mer')) { console.log('semaine déjà ultramarine', id, w); continue; }
  const ok = e => e.region !== 'outre_mer' && !(e.recall || []).length && !refd.has(e.id) && !/^n27_/.test(e.id) && e.kind === a.kind;
  const b = G.days[to].events.find(ok);
  if (!b) continue; done = true;
  const ia = G.days[from].events.indexOf(a), ib = G.days[to].events.indexOf(b);
  G.days[from].events[ia] = b; G.days[to].events[ib] = a; touched.add(from); touched.add(to);
  console.log(id, from + 1, '→', w, '⇄', b.id);
}
const SEC = Object.fromEntries(G.sectors.map(s => [s.id, s.label]));
const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
touched.forEach(i => { const d = G.days[i], evs = d.events; if (i === 0) return;
  d.title = join([...new Set(evs.map(e => SEC[e.sector] || e.sector))].slice(0, 3).map((t, j) => j ? lc(t) : t));
  d.mood = evs.filter(e => e.kind === 'majeur').length >= 2 ? 'tendu' : 'calme';
  d.intro = 'Au programme : ' + join(evs.slice(0, 3).map(e => '« ' + e.title.replace(/[ ?!.]+$/, '') + ' »')) + '.'; });
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
