// Rappels plus parlants pour quelques situations budget (après ajout_budget_dec.js).
const fs=require('fs'),path=require('path');const F=path.join(__dirname,'..','src','data','game_data.js');
const SRC=fs.readFileSync(F,'utf8'),A=SRC.indexOf('{'),B=SRC.lastIndexOf('}')+1;const G=new Function(SRC+';return GAME;')();
const all=G.days.flatMap(d=>d.events),ev=id=>all.find(e=>e.id===id);
const mk=(p,t)=>p.choices.map(c=>({event:p.id,choice:c.id,text:t+c.label+'.',ind:{},budget:0}));
const FIX={n27_effort_43:['n27_oat_italie',"Quand la France empruntait plus cher que l'Italie, vous aviez choisi : "],
 n27_niches:['v41_flat_tax',"Sur l'impôt sur l'épargne, vous aviez choisi : "],
 n27_gel_pensions:['n27_effort_43','Pour les 43 milliards du budget, vous aviez choisi : '],
 n27_secu:['n27_gel_pensions','Pour les pensions au-dessus de 1 260 €, vous aviez choisi : ']};
delete ev('n27_campagnes').recall;
for(const [id,[pid,t]] of Object.entries(FIX)) ev(id).recall=mk(ev(pid),t);
fs.writeFileSync(F,SRC.slice(0,A)+JSON.stringify(G,null,1)+SRC.slice(B));console.log('ok');
