/* Étoiles et badges : une étoile sur une jauge qui monte très haut (75 et plus), un badge si le déficit baisse nettement.
   Gagnés une fois par partie (S.stars, S.badges), affichés sur les jauges et annoncés par un petit message. */
var STAR_AT = 75;   /* ancien seuil unique (sauvegardes d'avant le 12/12/2026) */
/* trois paliers : chaque étoile donne une proposition de plus la semaine où elle est gagnée ; dès 2 étoiles, la jauge résiste aux coups durs */
var STAR_T = [
  { at:65, gain:'Une proposition de plus cette semaine.' },
  { at:75, gain:'Encore une proposition de plus, et chaque baisse de cette jauge perd 1 point de moins.' },
  { at:85, gain:'Encore une proposition de plus, et les baisses de cette jauge sont divisées par deux.' }
];
function starLvOf(id){ return S && S.starLv ? num(S.starLv[id], 0) : 0; }
function starShield(id, d){ var lv = starLvOf(id); if(lv >= 3) return -Math.floor(-d / 2); if(lv >= 2) return Math.min(0, d + 1); return d; }
var BADGES = [
  { id:'def15', label:'Gardien du budget', text:'Le déficit a baissé de 15 milliards par rapport au départ.', test:function(){ var st = S.start || {}; return num(st.def, BASE_DEF) - curDeficit() >= 15; } },
  { id:'def3', label:'Sous les 3 %', text:'Le déficit passe sous 3 % de la richesse produite, la règle européenne.', test:function(){ return curDeficit() <= num(B.pib, 2990) * .03; } },
  { id:'equil', label:'Équilibriste', text:'Toutes les jauges au-dessus de 60.', test:function(){ return INDS.every(function(i){ return S.ind[i.id] >= 60; }); } }
];
function starsCheck(){
  if(!S || S._preview) return;
  S.stars = S.stars || {}; S.badges = S.badges || {}; var won = [];
  if(!S.starLv){ S.starLv = {}; Object.keys(S.stars).forEach(function(k){ S.starLv[k] = 2; }); }   /* migration : l'ancienne étoile (75) vaut 2 étoiles, sans nouvelle fête */
  INDS.forEach(function(i){
    var v = S.ind[i.id], lv = STAR_T.filter(function(t){ return v >= t.at; }).length, old = starLvOf(i.id);
    if(lv > old){ S.starLv[i.id] = lv; S.stars[i.id] = S.dayIdx; S.bonusRf = S.bonusRf || {}; S.bonusRf[S.dayIdx] = num(S.bonusRf[S.dayIdx], 0) + (lv - old); starFete(i, lv, lv - old); }
  });
  BADGES.forEach(function(b){ if(S.badges[b.id] == null && b.test()){ S.badges[b.id] = S.dayIdx; won.push('<b>Badge « ' + esc(b.label) + ' »</b> : ' + esc(b.text)); } });
  if(won.length){ snd('win'); vibe(20); won.forEach(function(w){ toast('<span class="star-t">★</span> ' + w); }); }
  save();
  starsPaint();
}
/* la fête : attend que les cartes et la scène soient fermées, puis une à la fois */
var STARQ = [];
function starFete(ind, lv, n){ STARQ.push([ind, lv, n || 1]); if(STARQ.length === 1) setTimeout(starNext, 400); }
function starNext(){
  if(!STARQ.length) return;
  if(document.querySelector('#layer.on') || document.body.classList.contains('cinema') || document.querySelector('#starF')) return setTimeout(starNext, 600);
  var it = STARQ[0], ind = it[0], lv = it[1], nm = ind.label || ind.short || ind.id;
  var g = document.querySelector('#gauges [data-ind="' + cssEsc(ind.id) + '"]');
  if(g){ g.classList.remove('sommet'); void g.offsetWidth; g.classList.add('sommet'); if(typeof etincelles === 'function') etincelles(g); setTimeout(function(){ g.classList.remove('sommet'); }, 1800); }
  var stars = ''; for(var k = 0; k < 3; k++) stars += '<i class="sf-s' + (k < lv ? ' on' : '') + '" style="--d:' + (k * 260 + 250) + 'ms">★</i>';
  var rows = STAR_T.map(function(t, k){ return '<li class="' + (k < lv ? 'ok' : '') + (k === lv - 1 ? ' now' : '') + '"><span class="sf-n">' + '★★★'.slice(0, k + 1) + '</span><span><b>' + t.at + '</b> · ' + esc(t.gain) + '</span></li>'; }).join('');
  var d = document.createElement('div'); d.id = 'starF'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Étoile gagnée');
  d.innerHTML = '<div class="sf-card"><div class="sf-rays"></div><div class="sf-stars">' + stars + '</div>' +
    '<h3>' + esc(nm) + ' : ' + lv + (lv > 1 ? ' étoiles' : ' étoile') + '</h3><p class="sf-sub">La jauge dépasse ' + STAR_T[lv - 1].at + '. Bonus : ' + (it[2] > 1 ? it[2] + ' propositions' : 'une proposition') + ' de plus cette semaine.</p>' +
    '<ul class="sf-l">' + rows + '</ul><button class="btn brass pressable sf-ok">Continuer</button></div>';
  document.body.appendChild(d);
  snd('win'); vibe(30);
  requestAnimationFrame(function(){ d.classList.add('on'); });
  if(typeof renderDock === 'function') renderDock();
  var close = function(){ d.classList.remove('on'); setTimeout(function(){ d.remove(); STARQ.shift(); if(STARQ.length) setTimeout(starNext, 300); }, 320); };
  d.querySelector('.sf-ok').addEventListener('click', close);
  d.addEventListener('click', function(e){ if(e.target === d) close(); });
}
function starsPaint(){
  var g = $('gauges'); if(!g || !S) return;
  INDS.forEach(function(i){ var el = g.querySelector('[data-ind="' + cssEsc(i.id) + '"] .gl'); if(!el) return;
    var lv = starLvOf(i.id), s = el.querySelector('.gstar'), txt = '★★★'.slice(0, lv);
    if(lv && !s) el.insertAdjacentHTML('beforeend', '<span class="gstar"></span>'), s = el.querySelector('.gstar');
    if(s){ if(!lv) s.remove(); else if(s.textContent !== txt){ s.textContent = txt; s.setAttribute('aria-label', lv + (lv > 1 ? ' étoiles' : ' étoile')); } } });
}
(function(){
  var _ra = renderAll;
  renderAll = function(){ var r = _ra.apply(this, arguments); try{ starsCheck(); }catch(e){} return r; };
})();
