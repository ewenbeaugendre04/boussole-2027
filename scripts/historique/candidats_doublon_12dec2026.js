/* (12/12/2026) Dominique de Villepin apparaissait deux fois (« villepin » pressenti et « de_villepin » déclaré) : on garde la fiche déclarée. Déjà appliqué. */
const fs = require('fs'), P = 'src/data/candidats.js', src = fs.readFileSync(P, 'utf8');
const C = new Function(src + ';return CANDIDATS')();
C.liste = C.liste.filter(c => c.id !== 'villepin');
Object.keys(C.matrice).forEach(k => { C.matrice[k] = C.matrice[k].filter(id => id !== 'villepin'); });
if (Array.isArray(C.tri)) C.tri = C.tri.filter(id => id !== 'villepin');
const head = src.slice(0, src.indexOf('const CANDIDATS'));
fs.writeFileSync(P, head + 'const CANDIDATS = ' + JSON.stringify(C, null, 1) + ';\n');
console.log(C.liste.length);
