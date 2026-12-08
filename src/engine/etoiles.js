/* Étoiles et badges : une étoile sur une jauge qui monte très haut (75 et plus), un badge si le déficit baisse nettement.
   Gagnés une fois par partie (S.stars, S.badges), affichés sur les jauges et annoncés par un petit message. */
var STAR_AT = 75;
var BADGES = [
  { id:'def15', label:'Gardien du budget', text:'Le déficit a baissé de 15 milliards par rapport au départ.', test:function(){ var st = S.start || {}; return num(st.def, BASE_DEF) - curDeficit() >= 15; } },
  { id:'def3', label:'Sous les 3 %', text:'Le déficit passe sous 3 % de la richesse produite, la règle européenne.', test:function(){ return curDeficit() <= num(B.pib, 2990) * .03; } },
  { id:'equil', label:'Équilibriste', text:'Toutes les jauges au-dessus de 60.', test:function(){ return INDS.every(function(i){ return S.ind[i.id] >= 60; }); } }
];
function starsCheck(){
  if(!S || S._preview) return;
  S.stars = S.stars || {}; S.badges = S.badges || {}; var won = [];
  INDS.forEach(function(i){ if(S.stars[i.id] == null && S.ind[i.id] >= STAR_AT){ S.stars[i.id] = S.dayIdx; won.push('<b>Étoile ' + esc(i.short || i.label) + '</b> : la jauge dépasse ' + STAR_AT + '.'); } });
  BADGES.forEach(function(b){ if(S.badges[b.id] == null && b.test()){ S.badges[b.id] = S.dayIdx; won.push('<b>Badge « ' + esc(b.label) + ' »</b> : ' + esc(b.text)); } });
  if(won.length){ save(); snd('win'); vibe(20); won.forEach(function(w){ toast('<span class="star-t">★</span> ' + w); }); }
  starsPaint();
}
function starsPaint(){
  var g = $('gauges'); if(!g || !S) return;
  INDS.forEach(function(i){ var el = g.querySelector('[data-ind="' + cssEsc(i.id) + '"] .gl'); if(!el) return;
    var on = S.stars && S.stars[i.id] != null, s = el.querySelector('.gstar');
    if(on && !s) el.insertAdjacentHTML('beforeend', '<span class="gstar" aria-label="étoile gagnée">★</span>');
    if(!on && s) s.remove(); });
}
(function(){
  var _ra = renderAll;
  renderAll = function(){ var r = _ra.apply(this, arguments); try{ starsCheck(); }catch(e){} return r; };
})();
