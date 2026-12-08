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
function defiQ(key){
  if(!DAILY.length) return null;
  var day = Math.floor(new Date(key + 'T12:00:00').getTime() / 864e5), q = DAILY[((day % DAILY.length) + DAILY.length) % DAILY.length];
  var r = rng(hash(key)), order = q.a.map(function(_, i){ return i; });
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
    cells += '<span class="fc' + (v ? ' on' : '') + (i === 0 ? ' today' : '') + '" title="' + k + '">' + (v ? FLAME : '<i></i>') + '<small>' + d.getDate() + '</small></span>'; }
  return '<div class="fcal" aria-label="Vos ' + days + ' derniers jours">' + cells + '</div>';
}
function openDefi(){
  var tq = document.querySelector('#toasts'); if(tq && /Défi du jour/.test(tq.textContent)){ var tb = tq.querySelector('button'); if(tb) tb.click(); }
  var o = defiData(), key = dKey(), got = o.days[key], dq = defiQ(key); if(!dq) return;
  var q = dq.q, n = defiStreak(o), ev = EVMAP[q.ev] && EVMAP[q.ev].ev;
  var head = '<div class="defi-head"><span class="defi-flame' + (n ? '' : ' out') + '">' + FLAME + '</span><div><b class="defi-n">' + n + ' jour' + (n > 1 ? 's' : '') + '</b><small>' + (got ? 'Revenez demain pour garder la flamme' : n ? 'Répondez aujourd\'hui pour garder la flamme' : 'Répondez pour allumer la flamme') + '</small></div></div>';
  var body = '<h2 class="ctitle defi-q">' + esc(q.q) + '</h2><div class="defi-a">' + dq.order.map(function(i){
    var cls = got ? (i === q.ok ? ' ok' : i === got.pick ? ' ko' : ' off') : '';
    return '<button class="defi-b pressable' + cls + '" data-i="' + i + '"' + (got ? ' disabled' : '') + '>' + esc(q.a[i]) + '</button>'; }).join('') + '</div>' +
    '<div class="defi-ex' + (got ? ' on' : '') + '" id="defiEx">' + (got ? defiExplain(q, ev, got.pick === q.ok) : '') + '</div>';
  var card = openCard('<div class="defi-k">Défi du jour</div>' + head + body + '<div class="defi-cal"><b>Vos flammes</b>' + defiCalendar(o) + '</div>', { label:'Défi du jour', cls:'defi-card' });
  if(got) return;
  card.addEventListener('click', function(e){
    var b = e.target.closest('.defi-b'); if(!b || b.disabled) return;
    var pick = +b.getAttribute('data-i'), win = pick === q.ok;
    o = defiData(); o.days[key] = { pick:pick, ok:win }; store(DEFI_KEY, o);
    card.querySelectorAll('.defi-b').forEach(function(x){ var i = +x.getAttribute('data-i'); x.disabled = true; x.classList.add(i === q.ok ? 'ok' : i === pick ? 'ko' : 'off'); });
    snd(win ? 'win' : 'note'); vibe(win ? 20 : [15, 40, 15]);
    var ex = card.querySelector('#defiEx'); ex.innerHTML = defiExplain(q, ev, win); ex.classList.add('on');
    var nn = defiStreak(o), fl = card.querySelector('.defi-flame'); fl.classList.remove('out'); fl.classList.add('pop');
    card.querySelector('.defi-n').textContent = nn + ' jour' + (nn > 1 ? 's' : '');
    card.querySelector('.defi-head small').textContent = 'Flamme gardée ! Revenez demain';
    card.querySelector('.fcal').outerHTML = defiCalendar(o);
    renderFlame();
  });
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
  };
  setTimeout(function(){
    renderFlame();
    var o = defiData(), k = dKey();
    if(S && !o.days[k] && o.nudged !== k && !document.body.classList.contains('touring')){ o.nudged = k; store(DEFI_KEY, o);
      toast('<b>Défi du jour</b> : une question, dix secondes. Touchez la flamme en haut à gauche.'); }
  }, 6000);
})();
