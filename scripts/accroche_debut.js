// Début de partie plus accrocheur (5 décembre 2026) : sujets forts et connus dans les premières semaines.
// Échanges d'événements entre semaines, un « majeur » contre un « majeur » et un « banal » contre un « banal »
// (règles de tests/check_data.js : 1 banal par semaine, 2 majeurs dès la semaine 7 ; rappels toujours après leur cible).
// Usage : node scripts/accroche_debut.js
const fs=require('fs'),F=__dirname+'/../src/data/game_data.js',S=fs.readFileSync(F,'utf8'),A=S.indexOf('{'),B=S.lastIndexOf('}')+1,G=JSON.parse(S.slice(A,B));
const wk=n=>G.days[n-1];
const take=(n,id)=>{const i=wk(n).events.findIndex(e=>e.id===id); if(i<0) throw new Error('absent '+id+' en S'+n); return wk(n).events.splice(i,1)[0];};
function swap(n1,id1,n2,id2){ const a=take(n1,id1), b=take(n2,id2); wk(n1).events.push(b); wk(n2).events.push(a); }
swap(2,'v44_budget_sans_vote',22,'v22_gilets_jaunes');  // carburant et gilets jaunes dès la semaine 2 ; le budget passe en hiver (S22)
swap(4,'v32_universite',10,'v26_ukraine');              // accueil des familles ukrainiennes en semaine 4
swap(6,'v44_huit_epr',14,'v41_ia_emploi');              // l'IA et l'emploi en semaine 6
// banals : le Louvre en semaine 1, la baignade en Seine en été (S37), l'alternance en semaine 2
const louvre=take(2,'v22_louvre'), seine=take(1,'v22_seine'), alt=take(37,'v41_alternants');
wk(1).events.push(louvre); wk(37).events.push(seine); wk(2).events.push(alt);
// la semaine 4 doit contenir un rappel : les fauteuils roulants rappellent la décision sur la canicule (même secteur, santé)
{ const t=wk(4).events.find(e=>e.id==='v44_fauteuils_roulants'), p=wk(1).events.find(e=>e.id==='v22_canicule_2003');
  if(!(t.recall&&t.recall.length)) t.recall=p.choices.map(c=>({event:p.id,choice:c.id,text:'Sur un sujet proche (« '+p.title+' »), vous aviez choisi : '+c.label+'.',ind:{},budget:0})); }
const order=(n,ids)=>wk(n).events.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));
order(1,['v22_canicule_2003','v22_louvre','v22_mercosur']);
order(2,['v22_gilets_jaunes','v25_train_nuit','v41_alternants','v27_canicule_2019']);
order(4,['v26_ukraine']);
const SEC=Object.fromEntries(G.sectors.map(s=>[s.id,s.label])), join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1], lc=t=>t.charAt(0).toLowerCase()+t.slice(1);
const intro=evs=>'Au programme : '+join(evs.slice(0,3).map(e=>'« '+e.title.replace(/[ ?!.]+$/,'')+' »'))+'.';
wk(1).intro=intro(wk(1).events);
[2,4,6,10,14,22,37].forEach(n=>{const d=wk(n),evs=d.events;
  const secs=[...new Set(evs.map(e=>SEC[e.sector]||e.sector))].slice(0,3).map((t,j)=>j?lc(t):t);
  d.title=join(secs); d.mood=evs.filter(e=>e.kind==='majeur').length>=2?'tendu':'calme'; d.intro=intro(evs);});
fs.writeFileSync(F,S.slice(0,A)+JSON.stringify(G,null,1)+S.slice(B));
[1,2,4,6].forEach(n=>console.log('S'+n,wk(n).title,'|',wk(n).events.map(e=>e.kind[0]+':'+e.id).join(' ')));
