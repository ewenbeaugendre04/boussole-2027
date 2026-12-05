// Décalages d'étiquettes et de personnages détectés par l'audit des scènes (5 décembre 2026). Usage : node scripts/corr_fx_dec.js
const fs=require('fs'),F=__dirname+'/../src/data/game_data.js',S=fs.readFileSync(F,'utf8'),A=S.indexOf('{'),B=S.lastIndexOf('}')+1,G=JSON.parse(S.slice(A,B));
const ev={};G.days.forEach(d=>d.events.forEach(e=>ev[e.id]=e));
const fx=(id,where,obj,props)=>{const e=ev[id]; const lst=where==='ev'?e.fx:e.choices.find(c=>c.id===where).fx; const f=lst.find(x=>x.obj===obj); if(!f) throw new Error('fx absent '+id+' '+where+' '+obj); Object.assign(f,props);};
fx('v27_chlordecone','ev','etiquette',{y:83.5});
fx('v26_crous','ev','etiquette',{y:33});
fx('v37_sandhurst','a'==='a'?'b':'b','bulle',{y:5.8});
fx('v41_lyceens','b','bulle',{y:6.2});
fx('v26_ukraine','b','personnage',{x:77,y:26.6,to:{x:74.5,y:28.4}});
fx('v22_seine','c','panneau',{y:20.2});
fx('v27_rue_aubagne','d','immeuble',{x:67.8,y:79.4});
fx('v27_rue_aubagne','d','bus',{to:{x:65.8,y:79.6}});
fs.writeFileSync(F,S.slice(0,A)+JSON.stringify(G,null,1)+S.slice(B)); console.log('ok');
