/* (12/12/2026) D'après un balayage visuel de toutes les scènes (Playwright, objets dont les dessins se recouvrent à plus de 55 %) :
   - outre-mer : 3 dessins au plus par scène (l'encadré est petit) ;
   - ailleurs : l'objet le plus récent s'écarte de 5,5 unités, l'étiquette monte de 3 unités au-dessus du bâtiment.
   Les recouvrements voulus (fumée sur l'usine, feu sur la forêt, icônes cadenas/loupe/bulle) sont ignorés. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const SCAN = fs.readFileSync(process.argv[2] || '/tmp/scan_all.txt', 'utf8').trim().split('\n').map(l => [l.split(' ')[0], JSON.parse(l.slice(l.indexOf(' ') + 1))]);
const OVER = /^(canicule|secheresse|smog|incendie|inondation|tempete|orage|neige|cadenas|bulle|loupe|cyberattaque|fumee)$/;
const E = id => G.days.flatMap(d => d.events).find(e => e.id === id);
let n = 0;
for (const [id, pbs] of SCAN) { const e = E(id); if (!e) continue;
  if (e.region === 'outre_mer') { const keep = [], seen = new Set();
    e.fx.forEach(f => { if (keep.length < (e.fx.length <= 3 ? 2 : 3) && !seen.has(f.obj)) { keep.push(f); seen.add(f.obj); } }); if (keep.length < e.fx.length) { e.fx = keep; n++; } continue; }
  pbs.forEach(pb => { const m = pb.match(/^superposés o-(\w+)\/o-(\w+)$/); if (!m || OVER.test(m[1]) || OVER.test(m[2])) return;
    const ia = e.fx.findIndex(f => f.obj === m[1]); let ib = -1; e.fx.forEach((f, i) => { if (f.obj === m[2] && i !== ia) ib = i; }); if (ia < 0 || ib < 0) return;
    const [A, B] = ia < ib ? [e.fx[ia], e.fx[ib]] : [e.fx[ib], e.fx[ia]], ox = B.x, oy = B.y;
    if (B.obj === 'etiquette' || A.obj === 'etiquette') { const L = B.obj === 'etiquette' ? B : A, O = L === B ? A : B; L.y = +(Math.min(L.y, O.y - 4.5)).toFixed(1); }
    else B.x = +(B.x + (B.x >= A.x ? 5.5 : -5.5)).toFixed(1);
    e.choices.forEach(c => (c.fx || []).forEach(g => { if (g.obj === B.obj && Math.abs(g.x - ox) < .3 && Math.abs(g.y - oy) < .3) { g.x = B.x; g.y = B.y; } }));
    n++; }); }
console.log('corrections', n);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* retouche : la file d'attente de l'IVG reste à terre */
{ const G2 = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), e = G2.days.flatMap(d => d.events).find(x => x.id === 'v41_ivg');
  e.fx = e.fx.filter((f, i) => !((f.obj === 'file_attente' || f.obj === 'ambulance') && e.fx.findIndex(g => g.obj === f.obj) !== i));
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
