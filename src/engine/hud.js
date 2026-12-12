'use strict';
/* =========================================================
   HUD : budget, jauges, ruban, dock
   ========================================================= */
var shown = { def:null, debt:null, solde:null };
function animNum(el, from, to, fmt, dur){
  if(from === null || reduceMotion || from === to){ el.textContent = fmt(to); return; }
  var t0 = performance.now(); dur = dur || 900;
  (function step(t){
    var k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e);
    if(k < 1) requestAnimationFrame(step);
  })(t0);
}
function flashDelta(id, d, fmt){
  var el = $(id); if(!d || Math.abs(d) < .05){ return; }
  el.textContent = (d > 0 ? '↑ ' : '↓ ') + fmt(Math.abs(d));
  el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function(){ el.classList.remove('on'); }, 2600);
}
function renderBudget(){
  var def = curDeficit(), debt = S.dette, solde = S.solde;
  if(shown.def !== null){ flashDelta('dlDef', def - shown.def, f1); flashDelta('dlDebt', debt - shown.debt, f1); flashDelta('dlSolde', solde - shown.solde, f1); }
  animNum($('vDef'), shown.def, def, f1); animNum($('vDebt'), shown.debt, debt, f1, 1200); animNum($('vSolde'), shown.solde, solde, f1);
  shown = { def:def, debt:debt, solde:solde };
  $('uDef').textContent = UNIT + ' par an'; $('uDebt').textContent = UNIT; $('uSolde').textContent = UNIT + ' cumulés';
  $('kSolde').textContent = 'Solde ponctuel';
}
/* le nombre d'une jauge défile de l'ancienne à la nouvelle valeur */
function compteJauge(n, a, b){
  var t0 = performance.now(), d = 650;
  (function pas(t){ var k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); n.textContent = Math.round(a + (b - a) * e); if(k < 1) requestAnimationFrame(pas); })(t0);
}
/* petites étincelles quand une jauge passe les 70 */
function etincelles(el){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for(var k = 0; k < 8; k++){
    var e = document.createElement('i'); e.className = 'etin';
    var a = k / 8 * 6.283, r = 26 + (k % 2) * 12;
    e.style.setProperty('--dx', Math.round(Math.cos(a) * r) + 'px'); e.style.setProperty('--dy', Math.round(Math.sin(a) * r * .7) + 'px');
    e.style.animationDelay = (k % 3) * 40 + 'ms';
    el.appendChild(e); setTimeout(function(x){ return function(){ x.remove(); }; }(e), 1100);
  }
}
/* une jauge passe 70 : étincelles sur la jauge, puis une annonce qui attend que les cartes soient fermées */
function palier70(el, ind){
  var go = function(){ el.classList.remove('sommet'); void el.offsetWidth; el.classList.add('sommet'); etincelles(el); if(typeof vibe === 'function') vibe(25);
    setTimeout(function(){ el.classList.remove('sommet'); }, 1800); };
  var tries = 0, wait = function(){ if(document.querySelector('#layer.on') || document.body.classList.contains('cinema')){ if(++tries < 120) return setTimeout(wait, 500); } go();
    S.bonusRf = S.bonusRf || {}; S.bonusRf[S.dayIdx] = 1; save(); if(typeof renderDock === 'function') renderDock();
    if(typeof announce === 'function') announce('Palier atteint : ' + (ind.label || ind.id) + ' dépasse 70', 'Bonus : une proposition de plus cette semaine', { ind:{} }, 5200); };
  wait();
}
function renderGauges(changed){
  var g = $('gauges');
  g.classList.toggle('many', INDS.length > 5);
  if(!g.children.length || g.children.length !== INDS.length){
    g.innerHTML = INDS.map(function(i){ return '<div class="gauge" data-ind="' + esc(i.id) + '" title="' + esc(i.label || i.id) + '"><div class="gl">' + esc(i.short || i.label || i.id) + '</div><div class="gr"><div class="tr"><div class="fi"></div></div><span class="gv"></span></div><span class="ga"></span></div>'; }).join('');
  }
  INDS.forEach(function(i){
    var el = g.querySelector('[data-ind="' + cssEsc(i.id) + '"]'); if(!el) return;
    var v = S.ind[i.id], avant = el._v;
    el.querySelector('.fi').style.width = v + '%';
    if(changed && changed[i.id] && avant != null) compteJauge(el.querySelector('.gv'), avant, v); else el.querySelector('.gv').textContent = Math.round(v);
    el._v = v;
    /* palier des 70 : suivi dans la sauvegarde (avant, un rafraîchissement sans « changed » le faisait rater) */
    S.p70 = S.p70 || {};
    if(v >= 70 && !S.p70[i.id]){ S.p70[i.id] = S.dayIdx + 1; /* la fête est désormais faite par les étoiles (etoiles.js : 65, 75, 85) */ }
    else if(v < 65 && S.p70[i.id]) delete S.p70[i.id];   /* redescendu nettement : on pourra fêter à nouveau */
    el.setAttribute('aria-label', (i.label || i.id) + ' : ' + Math.round(v) + ' sur 100');
    if(changed && changed[i.id]){
      var a = el.querySelector('.ga'); a.textContent = (changed[i.id] > 0 ? '↑' : '↓') + Math.abs(changed[i.id]);
      a.classList.add('on'); clearTimeout(a._t); a._t = setTimeout(function(){ a.classList.remove('on'); }, 3000);
      el.classList.remove('bounce', 'monte', 'sommet'); void el.offsetWidth; el.classList.add('bounce');
      if(changed[i.id] > 0) el.classList.add('monte');                                 /* reflet qui file sur la barre */
      clearTimeout(el._tm); el._tm = setTimeout(function(){ el.classList.remove('monte', 'sommet'); }, 1800);
    }
  });
}
var SEASON = { hiver:'Hiver', printemps:'Printemps', ete:'Été', automne:'Automne' };
function weekLabel(dIdx){ return 'Semaine ' + ((dIdx == null ? S.dayIdx : dIdx) + 1); }
function monthLabel(dIdx){ return weekLabel(dIdx); }
function monthLabelOld(dIdx){
  var d = DAYS[dIdx];
  var mi = d ? monthIndex(d.month) : 0;
  if(d && d.month && !mi) return String(d.month);
  return MONTHS[(S.month - 1) % 12] + ' ' + S.year;
}
function renderRibbon(){
  var d = today();
  $('dNum').textContent = Math.min(S.dayIdx + 1, Math.max(1, DAYS.length));
  $('dMon').textContent = 'semaine';
  $('dayToken').setAttribute('aria-label', 'Semaine ' + (S.dayIdx + 1) + ' sur ' + DAYS.length);
  if(!d){ $('ribT').textContent = 'Partie terminée'; $('ribS').textContent = DAYS.length + ' semaines jouées'; $('ribW').innerHTML = weatherSvg('soleil'); return; }
  $('ribT').textContent = d.title || ('Jour ' + (S.dayIdx + 1));
  $('ribS').textContent = weekLabel() + (SEASON[d.season] ? ', ' + SEASON[d.season].toLowerCase() : '') + (WEATHER[d.weather] ? ', ' + WEATHER[d.weather].toLowerCase() : '');
  $('ribW').innerHTML = weatherSvg(d.weather);
}
function renderDock(){
  var rem = remaining().length, mb = $('mainBtn');
  if(S.started && S.started[S.dayIdx]) document.body.classList.remove('await-week');
  mb.classList.remove('go');
  if(S.finished || !today()){ $('mainT').textContent = 'Voir le bilan'; $('mainS').textContent = 'fin de la partie'; mb.classList.add('go'); }
  else if(RUN.busy){ var evs = todayEvents(), i = RUN.ev ? evs.indexOf(RUN.ev) + 1 : 0; $('mainT').textContent = 'En cours'; $('mainS').textContent = i ? 'événement ' + i + ' sur ' + evs.length : 'à lire'; }
  else if(rem > 0 && !(S.started && S.started[S.dayIdx])){ $('mainT').textContent = 'Lancer la semaine ' + (S.dayIdx + 1); $('mainS').textContent = rem + (rem > 1 ? ' événements' : ' événement'); mb.classList.add('go'); }
  else if(rem > 0){ var tot = todayEvents().length; $('mainT').textContent = 'Continuer'; $('mainS').textContent = 'événement ' + (tot - rem + 1) + ' sur ' + tot; mb.classList.add('go'); }
  else { $('mainT').textContent = S.dayIdx + 1 >= DAYS.length ? 'Finir la partie' : 'Semaine suivante'; $('mainS').textContent = 'tout est décidé'; mb.classList.add('go'); }
  var avail = reformsLeft();
  $('deckBadge').textContent = avail ? nPossible(avail) : ''; $('deckBadge').style.display = avail ? '' : 'none';
  $('deckBtn').classList.toggle('can', !!avail && !RUN.busy); $('deckBtn').setAttribute('aria-label', 'Propositions' + (avail ? ', ' + nPossible(avail) + ' cette semaine' : ''));
}
function renderLaunch(){
  var l = $('launch'); if(!l) return;
  var show = S && !S._preview && !S.finished && today() && !RUN.busy && !(S.started && S.started[S.dayIdx]) && remaining().length > 0;
  l.classList.toggle('on', !!show);
  if(show) l.innerHTML = '<span class="ln-k">Quand vous êtes prêt</span><b>Commencer la semaine ' + (S.dayIdx + 1) + '</b><small>' + remaining().length + ' situations à découvrir</small>';
}
function unlockDay(){ for(var i = 0; i < DAYS.length; i++){ if(DAYS[i] && DAYS[i].unlock) return i; } return -1; }
function maybeUnlock(){
  var d = today(); if(!d || !d.unlock || S.unlockSeen[S.dayIdx]) return;
  S.unlockSeen[S.dayIdx] = true; save();
  var u = d.unlock;
  setTimeout(function(){
    $('deckBtn').classList.add('hint');
    var ok = capSay(u.title || 'Les réformes sont ouvertes', u.text || '', [{ l:'Plus tard', go:function(){ $('deckBtn').classList.remove('hint'); } }, { l:'Voir les propositions', brass:true, go:function(){ $('deckBtn').classList.remove('hint'); openDeck(); } }], 0);
    if(!ok) $('deckBtn').classList.remove('hint');
  }, 900);
}
function placeOverlays(){ var f0 = FRAME, f1 = measureFrame(); if(f0.W && (Math.abs(f0.t - f1.t) > 4 || Math.abs(f0.b - f1.b) > 4) && !RUN.busy){ clearTimeout(refitT); refitT = setTimeout(refitBoard, 60); } else FRAME = f0.W ? f0 : f1;
  var b = $('hud').getBoundingClientRect().bottom; document.documentElement.style.setProperty('--hudb', b + 'px'); $('dayIntro').style.top = (b + 4) + 'px'; $('toasts').style.top = (b + 52) + 'px'; }
function renderAll(changed){ placeOverlays(); renderBudget(); renderGauges(changed); renderRibbon(); renderDock(); renderQuests(); renderReforms(); }

/* ---------- Pièces qui tombent dans le budget ---------- */
function coins(fromRect, n, target){
  var tgt = (target ? $(target) : $('plate')).getBoundingClientRect();
  var sx = fromRect ? fromRect.left + fromRect.width / 2 : window.innerWidth / 2, sy = fromRect ? fromRect.top + fromRect.height / 2 : window.innerHeight / 2;
  var tx = tgt.left + tgt.width / 2, ty = tgt.top + tgt.height / 2;
  n = clamp(n, 0, 9);
  if(reduceMotion || !n){ $('plate').classList.remove('bump'); void $('plate').offsetWidth; $('plate').classList.add('bump'); return; }
  for(var i = 0; i < n; i++){
    (function(i){
      var c = document.createElement('div'); c.className = 'coin'; document.body.appendChild(c);
      var ox = (Math.random() - .5) * 70, mx = (sx + tx) / 2 + ox, my = Math.min(sy, ty) - 60 - Math.random() * 60;
      var an = c.animate([
        { transform:'translate(' + sx + 'px,' + sy + 'px) scale(.6) rotateY(0deg)', opacity:0 },
        { transform:'translate(' + (sx + ox * .4) + 'px,' + (sy - 30) + 'px) scale(1) rotateY(180deg)', opacity:1, offset:.2 },
        { transform:'translate(' + mx + 'px,' + my + 'px) scale(1) rotateY(540deg)', opacity:1, offset:.55 },
        { transform:'translate(' + tx + 'px,' + ty + 'px) scale(.5) rotateY(900deg)', opacity:.9 }
      ], { duration:900 + i * 70, delay:i * 60, easing:'cubic-bezier(.4,0,.6,1)', fill:'forwards' });
      c.style.left = '0px'; c.style.top = '0px';
      an.onfinish = function(){ c.remove(); if(i === n - 1){ var p = $('plate'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } if(i % 2 === 0) snd('coin'); };
    })(i);
  }
  vibe([8, 30, 8]);
}

/* ---------- Toasts ---------- */
/* notifications : une seule à la fois, dans une boîte, avec un bouton pour passer à la suivante (pas de minuterie) */
var TOASTQ = [];
function toast(html){ TOASTQ.push(html); if(TOASTQ.length === 1) toastShow(); else { var b = document.querySelector('#toasts .tq-b'); if(b) b.textContent = 'Suivant (' + (TOASTQ.length - 1) + ')'; } }
function toastShow(){
  var box = $('toasts'); box.innerHTML = ''; if(!TOASTQ.length) return;
  var rest = TOASTQ.length - 1, t = document.createElement('div'); t.className = 'toast tq'; t.setAttribute('role', 'status');
  t.innerHTML = '<span>' + TOASTQ[0] + '</span><button class="tq-b pressable">' + (rest ? 'Suivant (' + rest + ')' : 'Fermer') + '</button>';
  t.querySelector('button').addEventListener('click', function(){ TOASTQ.shift(); t.classList.add('out'); setTimeout(toastShow, 180); });
  box.appendChild(t);
}

