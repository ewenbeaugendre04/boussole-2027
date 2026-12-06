const fs=require('fs'),path=require('path');const F=path.join(__dirname,'..','src','data','game_data.js');
const SRC=fs.readFileSync(F,'utf8'),A=SRC.indexOf('{'),B=SRC.lastIndexOf('}')+1;const G=new Function(SRC+';return GAME;')();
const all=G.days.flatMap(d=>d.events),ev=id=>all.find(e=>e.id===id),ch=(id,c)=>ev(id).choices.find(x=>x.id===c);
const LE={'n27_oat_italie/d':"Maintien du budget sans mesure nouvelle",'n27_livret_plafond/c':'Maintien du plafond à 22 950 €','n27_vss/c':'Maintien des crédits et cofinancements européens','n27_abattement/c':"Maintien de l'abattement actuel de 10 %",'n27_collectivites/b':'Maintien de la contribution à 2,5 Md€'};
for(const [k,v] of Object.entries(LE)){const [i,c]=k.split('/');ch(i,c).label_expert=v;}
ev('n27_campagnes').fx[0].label='5 % des voix';
Object.assign(ch('n27_livret_plafond','c'),{budget:0.02,budget_note:"Pas d'intérêts défiscalisés en plus : environ 0,02 Md€ préservés, le déficit baisse très légèrement par rapport à une hausse."});
Object.assign(ch('n27_vss','c'),{label:'Garder 1,5 milliard et chercher des fonds européens',budget:0.05,budget_note:"Fonds européens mobilisés : environ 0,05 Md€ économisés (estimation du jeu), le déficit baisse un peu."});
Object.assign(ch('n27_point_indice','a'),{budget:2,budget_note:"Le gel économise environ 2 Md€ par an (chiffre du gouvernement) : le déficit baisse."});
Object.assign(ch('n27_point_indice','b'),{budget:-0.4,budget_note:"Une hausse de 1 % coûte 2,4 Md€, au lieu des 2 Md€ économisés par le gel : le déficit augmente d'environ 0,4 Md€."});
Object.assign(ch('n27_point_indice','c'),{budget:-2.3,budget_note:"Suivre les prix coûte environ 4,3 Md€ au lieu de 2 Md€ économisés : le déficit augmente d'environ 2,3 Md€."});
Object.assign(ch('n27_recession','c'),{budget:1,budget_note:"Économies maintenues malgré la crise : environ 1 Md€ (estimation du jeu), le déficit baisse."});
all.filter(e=>e.id.startsWith('n27_')).forEach(e=>e.choices.forEach(c=>{
  if(!c.axes||!Object.keys(c.axes).length) c.axes={eco:0};
  if(c.budget>0&&c.budget_note&&!/baisse/.test(c.budget_note)) c.budget_note=c.budget_note.replace(/\.?$/,'')+' : le déficit baisse.';
  if(c.budget<0&&c.budget_note&&!/augmente/.test(c.budget_note)) c.budget_note=c.budget_note.replace(/\.?$/,'')+' : le déficit augmente.';
}));
fs.writeFileSync(F,SRC.slice(0,A)+JSON.stringify(G,null,1)+SRC.slice(B));console.log('ok');
