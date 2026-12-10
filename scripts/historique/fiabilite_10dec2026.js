/* Retire une mention « à vérifier » restée dans une note réelle (canicule 2003) : chiffre vérifié auprès de la CNSA. Ne pas relancer. */
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
let n=0;G.days.flatMap(d=>d.events).forEach(e=>(e.choices||[]).forEach(c=>{ if(c.real_note&&/ordre de grandeur à vérifier/.test(c.real_note)){ c.real_note=c.real_note.replace(/\(environ 2 à 3 Md€ par an, ordre de grandeur à vérifier\)/,'(3,36 Md€ par an selon la CNSA)'); n++; } }));
const s=G.days.flatMap(d=>d.events).find(e=>e.id==='v22_canicule_2003');
if(s && n){ s.real.sources.push({label:'CNSA : la journée de solidarité en 2026',url:'https://www.cnsa.fr/sites/default/files/2026-05/CP_Journee-de-solidarite-2026.pdf'}); }
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');console.log('corrigé',n);
/* + budget : « Ordres de grandeur, à vérifier » remplacé par « Ordres de grandeur sourcés » (note de l'écran budget). */
