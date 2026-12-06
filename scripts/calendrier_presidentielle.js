/* Cale les 50 semaines sur le vrai calendrier : semaine 1 = rentrée (1er septembre 2026),
   semaine 49 = premier tour (18 avril 2027), semaine 50 = second tour (2 mai 2027).
   Ajoute day.date (AAAA-MM-JJ) et recalcule la saison. Relançable sans risque. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const a = Date.UTC(2026, 8, 1), b = Date.UTC(2027, 3, 18), last = Date.UTC(2027, 4, 2);
G.days.forEach((d, i) => {
  const t = i < 49 ? a + (b - a) * i / 48 : last, dt = new Date(t), m = dt.getUTCMonth() + 1;
  d.date = dt.toISOString().slice(0, 10);
  d.season = m >= 9 && m <= 11 ? 'automne' : (m === 12 || m <= 2) ? 'hiver' : m <= 5 ? 'printemps' : 'ete';
});
G.days[0].season = 'ete'; /* la rentrée garde son ambiance de fin d'été (canicule) */
G.election = { tour1:'2027-04-18', tour2:'2027-05-02', source:'https://www.service-public.gouv.fr/particuliers/actualites/A15053' };
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(G.days.map((d, i) => (i + 1) + ':' + d.date.slice(5)).join(' '));
