/* Planning de l'année : un calendrier des 50 semaines, façon jeu mobile.
   - En début de semaine, une petite frise montre le pion qui avance d'une case.
   - Le bouton de la semaine (en haut à gauche) et le menu ouvrent le planning complet :
     semaines passées (revoir ses situations et ses choix), semaine en cours, semaines à venir
     (seulement les thèmes des deux prochaines, sans rien dévoiler). */
var PL_LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var PL_CHECK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function plIsBilan(w){ return monthEndAt(w - 1); }
function plTour(w){ return w === DAYS.length ? 2 : w === DAYS.length - 1 ? 1 : 0; }
var PL_URNE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16v9H4z"/><path d="M9 11V4h6v7M8 15h8"/></svg>';
function plChoiceLabels(ev){
  var v = S.decided[ev.id]; if(!v) return [];
  return String(v).split('+').map(function(id){ var c = (ev.choices || []).find(function(x){ return x.id === id; }); return c ? c.label : ''; }).filter(Boolean);
}
function plSecLabel(id){ return (SECT[id] && SECT[id].label) || id; }
function plState(w){ var cur = S.dayIdx + 1; if(S.finished || w < cur) return 'done'; if(w === cur) return 'cur'; if(w <= cur + 2) return 'next'; return 'lock'; }
function plTile(w){
  var st = plState(w), d = DAYS[w - 1], evs = d.events || [], inner = '';
  if(st === 'done') inner = '<span class="pl-ic ok">' + PL_CHECK + '</span>';
  else if(st === 'cur'){ var n = evs.filter(function(e){ return S.decided[e.id]; }).length; inner = '<span class="pl-now">' + n + '/' + evs.length + '</span>'; }
  else if(st === 'next') inner = '<span class="pl-secs">' + evs.slice(0, 3).map(function(e){ return '<svg viewBox="-2.6 -2.6 5.2 5.2">' + iconSvg(e.sector) + '</svg>'; }).join('') + '</span>';
  else inner = '<span class="pl-ic">' + PL_LOCK + '</span>';
  return '<button class="pl-w pressable ' + st + (plIsBilan(w) ? ' bilan' : '') + (plTour(w) ? ' tour' : '') + '" data-w="' + w + '" aria-label="Semaine ' + w + (st === 'done' ? ', terminée' : st === 'cur' ? ', en cours' : ', à venir') + '"><b>' + w + '</b>' + inner + (plTour(w) ? '<i class="pl-tour">' + PL_URNE + (plTour(w) === 1 ? '1er tour' : '2d tour') + '</i>' : plIsBilan(w) ? '<i class="pl-star" aria-hidden="true">★</i>' : '') + '</button>';
}
function openPlanning(){
  if(!S) return;
  var cur = S.dayIdx + 1, total = DAYS.length, ndec = Object.keys(S.decided).length;
  var pc = Math.round(100 * Math.min(S.dayIdx, total) / total);
  var html = '<h2 class="ctitle" style="margin-top:2px">Votre calendrier</h2>' +
    '<p class="pl-sub">Jusqu\'au second tour de l\'élection présidentielle, le 2 mai 2027.<br>' + (S.finished ? 'Partie terminée' : 'Semaine ' + cur + ' sur ' + total) + ', ' + ndec + ' décision' + (ndec > 1 ? 's' : '') + ' prise' + (ndec > 1 ? 's' : '') + '</p>' +
    '<div class="lprog" style="margin:4px 0 12px;max-width:none"><div class="lprog-b"><i style="width:' + pc + '%"></i></div></div>';
  /* une ligne = un mois du calendrier réel, terminée par son bilan ; la dernière est celle du second tour */
  var rows = '', groups = [];
  DAYS.forEach(function(d, i){ var k = weekMonth(i), g = groups[groups.length - 1]; if(!g || g.k !== k){ g = { k:k, ws:[], i:i }; groups.push(g); } g.ws.push(i + 1); });
  groups.forEach(function(g){
    var d0 = DAYS[g.i], mi = d0 && d0.date ? +String(d0.date).slice(5, 7) - 1 : (START_MONTH - 1 + Math.floor(g.i / 4)) % 12;
    rows += '<div class="pl-row"><span class="pl-mon">' + MONTHS_S[mi] + '</span><div class="pl-grid">' + g.ws.map(plTile).join('') + '</div></div>';
  });
  html += '<div class="pl-rows">' + rows + '</div>';
  html += '<div class="pl-legend"><span><i class="lg done"></i>Revoir</span><span><i class="lg cur"></i>En cours</span><span><i class="lg next"></i>Thèmes à venir</span><span>★ Bilan du mois</span></div>' +
    '<div class="pl-info" id="plInfo" aria-live="polite">Touchez une semaine passée pour revoir vos situations et vos choix.</div>';
  var card = openCard(html, { label:'Planning', cls:'sheet planning' });
  setTimeout(function(){ var c = card.querySelector('.pl-w.cur'); if(c && c.scrollIntoView) c.scrollIntoView({ block:'center' }); }, 60);
  card.addEventListener('click', function(e){
    var b = e.target.closest('.pl-w'); if(!b) return;
    var w = +b.getAttribute('data-w'), st = plState(w), info = card.querySelector('#plInfo'), d = DAYS[w - 1];
    if(st === 'done') return openPlanWeek(w);
    if(st === 'cur'){ closeCard(true); if(!RUN.busy) showDayIntro(0, true); return; }
    if(st === 'next'){ var secs = []; (d.events || []).forEach(function(ev){ var l = plSecLabel(ev.sector); if(secs.indexOf(l) < 0) secs.push(l); });
      info.innerHTML = '<b>Semaine ' + w + '</b> : thèmes ' + esc(secs.join(', ').toLowerCase()) + '. Les situations se découvrent le moment venu.'; return; }
    info.innerHTML = '<b>Semaine ' + w + '</b> : ' + (plTour(w) === 1 ? 'la semaine du premier tour, le 18 avril 2027.' : plTour(w) === 2 ? 'la semaine du second tour, le 2 mai 2027. Fin de la partie et bilan.' : 'à découvrir plus tard.' + (plIsBilan(w) ? ' Un bilan du mois vous attend.' : ''));
  });
}
function openPlanWeek(w){
  var d = DAYS[w - 1], evs = d.events || [];
  var html = '<div class="pl-k">' + (SEASON[d.season] || '') + '</div><h2 class="ctitle" style="margin-top:2px">Semaine ' + w + '</h2>' +
    '<div class="pl-list">' + evs.map(function(ev){
      var ch = plChoiceLabels(ev);
      return '<button class="pl-ev pressable" data-ev="' + ev.id + '"><span class="pl-evi"><svg viewBox="-2.6 -2.6 5.2 5.2">' + iconSvg(ev.sector) + '</svg></span><span class="pl-evt"><b>' + esc(ev.title) + '</b><small>' + (ch.length ? 'Votre choix : ' + esc(ch.join(' + ')) : 'Pas de réponse') + '</small></span></button>';
    }).join('') + '</div>';
  var card = openCard(html, { label:'Planning semaine', cls:'sheet planning' });
  card.addEventListener('click', function(e){ var b = e.target.closest('.pl-ev'); if(b) var m = EVMAP[b.getAttribute('data-ev')]; openPlanEvent(m && m.ev); });
}
function openPlanEvent(ev){
  if(!ev) return;
  var ids = String(S.decided[ev.id] || '').split('+'), r = ev.real || {};
  var chs = (ev.choices || []).map(function(c){
    var mine = ids.indexOf(c.id) >= 0;
    return '<div class="pl-ch' + (mine ? ' mine' : '') + '"><b>' + (mine ? 'Votre choix : ' : '') + esc(c.label) + '</b><small><span class="p">+ ' + esc(c.plus) + '</span> <span class="m">− ' + esc(c.minus) + '</span></small>' + (mine && c.budget_note ? '<small class="bn">' + esc(c.budget_note) + '</small>' : '') + '</div>';
  }).join('');
  var src = (r.sources || []).map(function(s){ return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>'; }).join('');
  var html = '<div class="pl-k">' + (ev.kind === 'majeur' ? 'Événement majeur' : 'Événement') + ', ' + esc(plSecLabel(ev.sector)) + '</div><h2 class="ctitle" style="margin-top:2px">' + esc(ev.title) + '</h2>' +
    '<p>' + esc(ev.simple) + '</p><div class="pl-chs">' + chs + '</div>' +
    (r.fact ? '<div class="pl-real"><b>Fait réel</b> <span>' + esc(r.date || '') + '</span><p>' + esc(r.fact) + '</p>' + (r.figures ? '<p class="fig">' + esc(r.figures) + '</p>' : '') + '<div class="pl-src">' + src + '</div></div>' : '');
  openCard(html, { label:'Planning situation', cls:'sheet planning' });
}
/* Frise de début de semaine : le pion saute de la case précédente à la nouvelle. */
function plStripHtml(){
  var cur = S.dayIdx + 1, a = Math.max(1, Math.min(cur - 3, DAYS.length - 6)), cells = '';
  for(var w = a; w < a + 7 && w <= DAYS.length; w++) cells += '<span class="dc ' + (w < cur ? 'past' : w === cur ? 'now' : '') + (plIsBilan(w) ? ' bil' : '') + (plTour(w) ? ' tr' : '') + '">' + (w === cur ? '<i class="pawn" aria-hidden="true"></i>' : '') + '<b>' + w + '</b></span>';
  return '<div class="dt-cal" aria-hidden="true">' + cells + '</div>';
}
(function(){
  var _dt = showDayTitle;
  showDayTitle = function(n, cb){
    _dt.apply(this, arguments);
    var q = $('dtQ'); if(!q) return;
    var old = document.querySelector('#dayTitle .dt-cal'); if(old) old.remove();
    if(S.dayIdx > 0) q.insertAdjacentHTML('beforebegin', plStripHtml());
    var tr = plTour(S.dayIdx + 1); if(tr) $('dtK').textContent = tr === 1 ? 'Premier tour de la présidentielle dimanche' : 'Dernière semaine : second tour dimanche';
  };
  var _menu = openMenu;
  openMenu = function(){
    _menu.apply(this, arguments);
    var ref = document.getElementById('mBudget'); if(!ref || !S) return;
    var b = document.createElement('button'); b.className = 'btn wide pressable'; b.id = 'mPlan'; b.textContent = 'Planning de l\'année';
    ref.parentNode.insertBefore(b, ref); b.addEventListener('click', function(){ closeCard(true); openPlanning(); });
  };
})();
