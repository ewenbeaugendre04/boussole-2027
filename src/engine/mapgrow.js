/* La carte se personnalise selon vos décisions : aider les agriculteurs fait pousser des champs,
   ouvrir des écoles ou des centres de santé ajoute des bâtiments, relancer l'industrie ajoute des usines…
   Les objets ajoutés restent sur la carte (S.stays) et sont rejoués à chaque ouverture. */
var GROW_BUILD = { usine:1, ecole:1, hopital:1, immeuble:1, champ:1, ferme:1, pylone:1, cabinet_medical:1, centrale_nucleaire:1, commissariat:1, entrepot:1, supermarche:1, boulangerie:1, barrage:1, panneaux_solaires:1, eolienne:1, foret:1, troupeau:1, commerce:1, centrale_gaz:1, port:1, maison:1 };
var GROW_POS = /^(Aider|Construire|Lancer|Installer|Créer|Ouvrir|Commander|Recruter|Y installer|Investir|Développer|Financer|Relocaliser|Rénover|Climatiser|Signer|Doubler|Généraliser|Renforcer|Équiper|Payer les|Payer un plan|Nationaliser|Embaucher|Former|Soutenir|Subventionner|Planter|Bâtir|Moderniser|Relancer les|Garantir|Protéger|Plan |Réduire la taille|Obliger les labos|Imposer des stocks|Plus de)/i;
var GROW_NEG = /^(Laisser|Supprimer|Ne rien|Garder|Revenir|Renoncer|Réduire de|Fermer|Interdire|Abandonner|Taxer|Bloquer|Maintenir l'interdiction)/i;
var GROW_SECT = { agriculture:'champ', sante:'cabinet_medical', ecole:'ecole', logement:'immeuble', securite:'commissariat', numerique:'antenne' };
/* lieux où poser les objets des réformes nationales, par secteur (repères des régions) */
var GROW_SPOTS = {
  agriculture:[[46,38],[35,60],[74,24],[30,40],[57,12]], sante:[[52,26],[67,58],[36,62],[50,78]], ecole:[[53,24],[30,40],[66,60],[48,76]],
  logement:[[51,23],[68,60],[78,76],[36,62]], securite:[[52,25],[78,77],[66,59],[56,10]], energie:[[34,24],[60,50],[44,60],[72,30]],
  salaires:[[57,11],[73,23],[66,58],[37,20]], transports:[[52,30],[60,55]], numerique:[[52,24],[50,79]], defense:[[20,32],[78,80]]
};
function growEnergy(txt){ return /nucl|EPR|réacteur/i.test(txt) ? 'centrale_nucleaire' : /solaire/i.test(txt) ? 'panneaux_solaires' : /éolien|renouvel/i.test(txt) ? 'eolienne' : /réseau|ligne|électri/i.test(txt) ? 'pylone' : null; }
function growIndustry(txt){ return /usine|industri|relocal|produire|production|acier|textile|fabriqué/i.test(txt) ? 'usine' : null; }
var GROW_KEYS = { sante:/santé|médecin|soin|hôpita|centre|soignant|infirm|pharmac|vaccin|registre/i, ecole:/école|classe|professeur|enseignant|universit|élève|places/i,
  logement:/logement|HLM|rénov|construi|quartier|loger/i, securite:/police|gendarme|enquêteur|magistrat|commissariat|policier/i, numerique:/cyber|protég|numérique|informatique/i };
var GROW_AGRI = /^Aider|aides|Payer les agriculteurs|Indemniser les producteurs|clause de sauvegarde|Interdire la viande|Interdire les produits importés|Réserver la mention|fourrage|éleveurs/i;
function growAgri(txt){ return /éleveur|bovin|viande|troupeau|fourrage/i.test(txt) ? 'troupeau' : /poulailler/i.test(txt) ? 'ferme' : 'champ'; }
function growObjFor(ev, c){
  var f = arr(c.fx)[0] || {}, lab = String(c.label || ''), txt = lab + ' ' + (c.label_expert || '');
  if(f.stay) return null;
  if(f.obj === 'usine' && f.anim === 'close') return 'usine_fermee';
  if(GROW_NEG.test(lab) && !/^Maintenir l'interdiction et aider/.test(lab)) return null;
  if(ev.sector === 'agriculture') return GROW_AGRI.test(txt) && !/refuge/i.test(txt) && f.anim !== 'fade' ? growAgri(txt) : null;
  if(!GROW_POS.test(lab)) return null;
  if(GROW_BUILD[f.obj] && (f.anim === 'grow' || f.anim === 'appear')) return f.obj;
  if(ev.sector === 'energie') return growEnergy(txt);
  if(ev.sector === 'salaires') return growIndustry(txt);
  return GROW_SECT[ev.sector] && GROW_KEYS[ev.sector] && GROW_KEYS[ev.sector].test(txt) ? GROW_SECT[ev.sector] : null;
}
var GROW_TXT = { champ:'de nouveaux champs', troupeau:'des troupeaux', ferme:'une ferme modernisée', ecole:'une école', cabinet_medical:'un centre de santé', hopital:'un hôpital rénové', commissariat:'un commissariat', immeuble:'des logements', usine:'une usine', usine_fermee:'une usine à l\'arrêt', centrale_nucleaire:'une centrale', eolienne:'des éoliennes', panneaux_solaires:'des panneaux solaires', pylone:'une ligne électrique', barrage:'des digues', antenne:'une antenne', entrepot:'un entrepôt de stocks', maison:'un centre d\'accueil' };
function growToast(o){ /* notification retirée : la carte change d'elle-même, sans message */ }
function growTrim(){ /* pas plus d'une soixantaine d'objets ajoutés : les plus anciens s'effacent */
  var mine = S.stays.filter(function(s){ return /^(grow|rf):/.test(s.key); });
  while(mine.length > 60){ var old = mine.shift(); S.stays.splice(S.stays.indexOf(old), 1); }
}
function growFromChoice(ev, ch){
  var list = [];
  (ch.parts || [ch]).forEach(function(c, j){
    var o = growObjFor(ev, c); if(!o) return;
    var f = arr(c.fx)[0] || arr(ev.fx)[0] || {}, x = num(f.x, 52), y = num(f.y, 45);
    list.push({ obj:o, x:x + (j ? 2.5 : 0), y:y + 1.5, anim:'grow', stay:true, delay:.2 });
  });
  if(!list.length) return;
  growTrim();
  playFxList(list, 'grow:' + ev.id, true, { delayScale:.6 });
  growToast(list[0].obj);
}
function growFromReform(p){
  var o = p.sector === 'energie' ? growEnergy(p.label + ' ' + (p.simple || '')) : p.sector === 'salaires' ? growIndustry(p.label + ' ' + (p.simple || '')) : GROW_SECT[p.sector];
  var spots = GROW_SPOTS[p.sector]; if(!o || !spots) return;
  var n = S.stays.filter(function(s){ return /^rf:/.test(s.key); }).length;
  var list = [0, 1].map(function(i){ var s = spots[(n + i) % spots.length]; return { obj:o, x:s[0] + (i ? 2 : 0), y:s[1] + (i ? 1.5 : 0), anim:'grow', stay:true, delay:.3 * i }; });
  /* la réforme aboutit pendant la nuit : on garde l'animation pour le matin (showReformGrow), sinon personne ne la voit */
  S.rfGrow = arr(S.rfGrow).concat([{ id:p.id, label:p.label, list:list }]);
}
/* le matin : la caméra va sur place, les nouveaux bâtiments poussent avec le nom de la réforme, puis retour au plateau */
function showReformGrow(id){
  var g = arr(S.rfGrow).filter(function(x){ return x.id === id; })[0]; if(!g) return;
  S.rfGrow = S.rfGrow.filter(function(x){ return x !== g; }); growTrim();
  var f = g.list[0];
  try{ camTo(f.x + 1, f.y, 2.2, 1300); }catch(e){}
  setTimeout(function(){
    playFxList(g.list, 'rf:' + g.id, true, { delayScale:.8 });
    var lab = spawnFx({ obj:'etiquette', x:f.x + 1, y:f.y - 4.5, anim:'appear', label:g.label.length > 36 ? g.label.slice(0, 34) + '…' : g.label }, $('fxl'), {});
    setTimeout(function(){ arr(lab && lab.els).forEach(function(el){ el.classList.add('gone'); setTimeout(function(){ el.remove(); }, 500); });
      $('labl').querySelectorAll('.fxlab:not([data-stay])').forEach(function(el){ el.remove(); }); try{ camHome(1200); }catch(e){} }, 3800);
  }, 1300);
}
(function(){
  var _decide = decide;
  decide = function(ev, ch){
    var was = S.decided[ev.id];
    _decide.apply(this, arguments);
    if(!was && S.decided[ev.id] && !ev._block){ try{ growFromChoice(ev, ch); }catch(e){} }
  };
})();
