/* Défi du jour : une question par jour (GAME.daily), une flamme qui grandit chaque jour joué.
   Sans réponse pendant une journée entière, la flamme s'éteint. Tout reste sur l'appareil (clé séparée de la partie). */
var DEFI_KEY = 'boussole27_defi', DAILY = arr(G.daily);
var FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.2-.6 5-2 6.6C8.6 10.2 7 12 7 14.6A5 5 0 0 0 12 20a5 5 0 0 0 5-5.4c0-2.2-1-3.6-2-4.8.2 1.6-.4 2.8-1.4 3.4.4-3.8-1-7.6-1.6-11.2z" fill="#FF8A1E"/><path d="M12 11c.5 1.6-.3 2.5-1 3.3-.6.6-1 1.3-1 2.2a2 2 0 0 0 4 .1c0-1-.5-1.7-1-2.3 0 .6-.3 1-.7 1.2.2-1.6-.1-3-.3-4.5z" fill="#FFD23F"/></svg>';
function dKey(d){ d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dShift(n){ var d = new Date(); d.setDate(d.getDate() + n); return d; }
function defiData(){ var o = fetchStore(DEFI_KEY); return o && o.days ? o : { days:{} }; }
function defiStreak(o){
  o = o || defiData(); var n = 0, i = o.days[dKey()] ? 0 : -1;
  while(o.days[dKey(dShift(i))]){ n++; i--; }
  return n;
}
var DEFI_N = 5;
/* dans l'appli iPhone : prévient l'appli si le défi du jour est fait, pour le rappel de 19 h (Rappels.swift) */
function defiPing(fait){ if(!window.BOUSSOLE_APP) return; try{ location.href = 'jeu://action/defi-etat/' + (fait ? '1' : '0'); }catch(e){} if(typeof widgetSync === 'function') widgetSync(); }
function defiSet(key){ /* 5 questions différentes par jour, mêmes pour tout le monde ce jour-là */
  var r = rng(hash('set' + key)), idx = DAILY.map(function(_, i){ return i; });
  for(var i = idx.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  return idx.slice(0, Math.min(DEFI_N, idx.length));
}
/* difficulté selon le niveau choisi au départ : 1 = 3 réponses bien distinctes, 2 = 3 réponses, 3 = 4 réponses proches */
function defiOptions(q, r){
  var lv = S ? num(S.level, 2) : 2, all = q.a.map(function(_, i){ return i; });
  if(lv >= 3 || q.a.length <= 3) return all;
  /* Les réponses chiffrées sont rangées dans l'ordre : on choisit au hasard combien de leurres sont en dessous
     de la bonne réponse (0, 1 ou 2), pour qu'elle ne soit pas toujours la valeur du milieu. */
  var lo = all.filter(function(i){ return i < q.ok; }), hi = all.filter(function(i){ return i > q.ok; });
  var ts = [0, 1, 2].filter(function(t){ return lo.length >= t && hi.length >= 2 - t; });
  var t = ts[Math.floor(r() * ts.length)];
  function au(l, n, loin){ /* n leurres d'un côté : les plus éloignés (facile) ou au hasard (moyen) */
    if(lv <= 1) return loin ? l.slice(0, n) : l.slice(l.length - n);
    var c = l.slice(); for(var i = c.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), x = c[i]; c[i] = c[j]; c[j] = x; }
    return c.slice(0, n);
  }
  return [q.ok].concat(au(lo, t, true), au(hi, 2 - t, false));
}
function defiQ(key, qi){
  var q = DAILY[qi], r = rng(hash(key + ':' + qi)), order = defiOptions(q, r);
  for(var i = order.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
  return { q:q, order:order };
}
function renderFlame(){
  if(!DAILY.length) return;
  var b = $('flameBtn');
  if(!b){ var tok = $('dayToken'); if(!tok) return; b = document.createElement('button'); b.id = 'flameBtn'; b.className = 'pressable'; tok.parentNode.insertBefore(b, tok.nextSibling);
    b.addEventListener('click', function(e){ e.stopPropagation(); snd('tap'); openDefi(); }); }
  var o = defiData(), n = defiStreak(o), done = !!o.days[dKey()];
  b.className = 'pressable ' + (done ? 'done' : 'todo') + (n ? '' : ' out');
  b.innerHTML = FLAME + '<b>' + n + '</b>';
  b.setAttribute('aria-label', 'Défi du jour, série de ' + n + ' jour' + (n > 1 ? 's' : '') + (done ? ', fait aujourd\'hui' : ', à faire aujourd\'hui'));
}
function defiCalendar(o, days){
  days = days || 28; var cells = '';
  for(var i = days - 1; i >= 0; i--){ var d = dShift(-i), k = dKey(d), v = o.days[k];
    cells += '<span class="fc' + (v ? ' on' : '') + (i === 0 ? ' today' : '') + (i > 0 && DAILY.length ? ' rejouer" data-day="' + k : '') + '" title="' + (i > 0 ? 'Rejouer ce défi (sans flamme)' : k) + '">' + (v ? FLAME : '<i></i>') + '<small>' + d.getDate() + '</small></span>'; }
  return '<div class="fcal" aria-label="Vos ' + days + ' derniers jours">' + cells + '</div>';
}
/* les jours passés se rejouent pour s'entraîner : mêmes questions que ce jour-là, sans gagner de flamme */
function bindReplay(root){ arr(root.querySelectorAll('.fc[data-day]')).forEach(function(c){ c.addEventListener('click', function(){ snd('tap'); var k = c.getAttribute('data-day'); closeCard(true); setTimeout(function(){ openDefi(k); }, 260); }); }); }
function openDefi(pastKey){
  var tq = document.querySelector('#toasts'); if(tq && /Défi du jour/.test(tq.textContent)){ var tb = tq.querySelector('button'); if(tb) tb.click(); }
  if(!DAILY.length) return;
  var o = defiData(), today = dKey(), key = pastKey && pastKey !== today ? pastKey : today, past = key !== today, set = defiSet(key);
  if(!past && (!o.cur || o.cur.key !== key)) o.cur = { key:key, picks:[] };
  var cur = past ? { key:key, picks:[] } : o.cur;
  var dLab = past ? new Date(key + 'T12:00:00').toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' }) : '';
  var card = openCard('<div class="defi-k">' + (past ? 'Défi du ' + esc(dLab) + ' · entraînement' : 'Défi du jour') + '</div><div id="defiBody"></div>', { label:'Défi du jour', cls:'defi-card' });
  var body = card.querySelector('#defiBody');
  function head(){ var n = defiStreak(o), got = o.days[key];
    if(past) return '<div class="defi-head"><span class="defi-flame out">' + FLAME + '</span><div><b class="defi-n">Pour s\'entraîner</b><small>Défi d\'un jour passé : il ne fait pas gagner de flamme</small></div></div>';
    return '<div class="defi-head"><span class="defi-flame' + (n ? '' : ' out') + '">' + FLAME + '</span><div><b class="defi-n">' + n + ' jour' + (n > 1 ? 's' : '') + '</b><small>' + (got ? 'Flamme gardée ! Revenez demain' : n ? 'Finissez les ' + set.length + ' questions pour garder la flamme' : 'Finissez les ' + set.length + ' questions pour allumer la flamme') + '</small></div></div>'; }
  function dots(){ return '<div class="defi-dots">' + set.map(function(qi, i){ var p = cur.picks[i]; return '<i class="' + (p == null ? (i === cur.picks.length ? 'cur' : '') : (p === DAILY[qi].ok ? 'ok' : 'ko')) + '"></i>'; }).join('') + '</div>'; }
  function end(){
    var got = o.days[key], sc = past ? cur.picks.filter(function(p, j){ return p === DAILY[set[j]].ok; }).length : got ? got.score : 0;
    body.innerHTML = head() + '<div class="defi-end"><b>' + sc + ' / ' + set.length + '</b><span>' + (sc === set.length ? 'Sans faute !' : sc >= 3 ? 'Bien joué.' : 'Chaque jour, on apprend.') + '</span></div>' + dots() +
      '<div class="defi-cal"><b>Vos flammes</b><small class="defi-rej">Touchez un jour passé pour rejouer son défi (sans flamme)</small>' + defiCalendar(o) + '</div><button class="btn wide brass pressable" data-close style="margin-top:12px">Fermer</button>';
    bindReplay(body);
  }
  function show(){
    var i = cur.picks.length; if(i >= set.length) return end();
    var dq = defiQ(key, set[i]), q = dq.q, ev = EVMAP[q.ev] && EVMAP[q.ev].ev;
    body.innerHTML = head() + dots() + '<div class="defi-step">Question ' + (i + 1) + ' sur ' + set.length + '</div><h2 class="ctitle defi-q">' + esc(q.q) + '</h2><div class="defi-a">' +
      dq.order.map(function(k){ return '<button class="defi-b pressable" data-i="' + k + '">' + esc(q.a[k]) + '</button>'; }).join('') + '</div><div class="defi-ex" id="defiEx"></div>';
    body.querySelector('.defi-a').addEventListener('click', function(e){
      var b = e.target.closest('.defi-b'); if(!b || b.disabled) return;
      var pick = +b.getAttribute('data-i'), win = pick === q.ok;
      body.querySelectorAll('.defi-b').forEach(function(x){ var k = +x.getAttribute('data-i'); x.disabled = true; x.classList.add(k === q.ok ? 'ok' : k === pick ? 'ko' : 'off'); });
      cur.picks.push(pick); snd(win ? 'win' : 'note'); vibe(win ? 20 : [15, 40, 15]);
      var last = cur.picks.length >= set.length;
      if(last && !past){ var sc = cur.picks.filter(function(p, j){ return p === DAILY[set[j]].ok; }).length; o.days[key] = { score:sc, n:set.length }; if(typeof defiPing === 'function') defiPing(true); }
      if(!past){ store(DEFI_KEY, o); renderFlame(); }
      var ex = body.querySelector('#defiEx'); ex.innerHTML = defiExplain(q, ev, win).replace('Raté, mais la flamme est gardée.', 'Raté.') + '<button class="btn wide brass pressable defi-next" style="margin-top:10px">' + (last ? 'Voir mon score' : 'Question suivante') + '</button>'; ex.classList.add('on');
      var dd = body.querySelector('.defi-dots'); if(dd) dd.outerHTML = dots();
      ex.querySelector('.defi-next').addEventListener('click', function(){ snd('tap'); show(); if(last){ var fl = body.querySelector('.defi-flame'); if(fl) fl.classList.add('pop'); } });
    });
  }
  show();
}
function defiExplain(q, ev, win){
  var src = ev && ev.real && arr(ev.real.sources)[0];
  return '<b class="' + (win ? 'yes' : 'no') + '">' + (win ? 'Bonne réponse !' : 'Raté, mais la flamme est gardée.') + '</b> ' + esc(q.ex) +
    (src ? ' <a href="' + esc(src.url) + '" target="_blank" rel="noopener">Source</a>' : '');
}
/* rappel discret une fois par jour, et la frise des flammes dans le planning */
(function(){
  var _dt = showDayTitle;
  showDayTitle = function(){ _dt.apply(this, arguments); renderFlame(); };
  var _pl = openPlanning;
  openPlanning = function(){
    _pl.apply(this, arguments);
    var leg = document.querySelector('.planning .pl-legend'); if(!leg || !DAILY.length) return;
    var o = defiData(), n = defiStreak(o);
    leg.insertAdjacentHTML('beforebegin', '<div class="pl-defi"><div class="pl-defi-h"><span>' + FLAME + '</span><b>Défis du jour : ' + n + ' jour' + (n > 1 ? 's' : '') + ' de suite</b><button class="btn pressable" id="plDefi">' + (o.days[dKey()] ? 'Revoir' : 'Jouer') + '</button></div>' + defiCalendar(o, 14) + '</div>');
    var b = document.getElementById('plDefi'); if(b) b.addEventListener('click', function(){ closeCard(true); openDefi(); });
    var pd = document.querySelector('.planning .pl-defi'); if(pd) bindReplay(pd);
  };
  setTimeout(function(){
    var tries = 0;
  (function nudge(){
    renderFlame();
    var o = defiData(), k = dKey();
    if(typeof defiPing === 'function') defiPing(!!o.days[k]);
    if(!S || o.days[k] || o.nudged === k) return;
    var nw = fetchStore('boussole27_news'), up = arr(G.updates)[0];
    if((up && (!nw || nw.id !== up.id)) || document.querySelector('.card') || document.body.classList.contains('touring') || RUN.busy){ if(++tries < 12) setTimeout(nudge, 8000); return; } /* jamais par-dessus une carte */
    o.nudged = k; store(DEFI_KEY, o);
    /* rappel du jour (demande d'Ewen) : une bulle de Cap, une seule fois par jour, jamais par-dessus une carte */
    var n = defiStreak(o);
    if(typeof capSay === 'function') capSay(n ? 'Gardez votre flamme : ' + n + ' jour' + (n > 1 ? 's' : '') + ' de suite' : 'Le défi du jour',
      n ? 'Faites le défi du jour avant minuit, sinon la flamme s\'éteint. 5 questions sur l\'actualité.' : '5 questions sur l\'actualité : répondez chaque jour pour allumer une flamme.',
      [{ l:'Plus tard' }, { l:'Faire le défi', brass:true, go:function(){ openDefi(); } }], 2);
  }).call(null);
  }, 6000);
})();
