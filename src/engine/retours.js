/* Retours de bâton : quelques semaines après un choix, il revient sur la carte, en bien ou en mal.
   Au plus un toutes les deux semaines ; tirage fait une fois par choix (S.csqRoll), joué en tête de semaine. */
var CSQ = arr(G.consequences);
function csqPick(){
  if(!CSQ.length || !S) return null;
  S.csq = S.csq || {}; S.csqRoll = S.csqRoll || {};
  if(S.dayIdx - num(S.csqLast, -9) < 2) return null;
  var best = null;
  CSQ.forEach(function(c){
    if(S.csq[c.id] != null) return;
    var ch = S.decided[c.from.event]; if(!ch) return;
    var ids = String(ch).split('+'); if(!c.from.choices.some(function(x){ return ids.indexOf(x) >= 0; })) return;
    var since = S.dayIdx - num(S.decidedDay[c.from.event], S.dayIdx), lo = c.after[0], hi = c.after[1];
    if(since > hi){ S.csq[c.id] = -1; return; } /* trop tard : il ne se passera rien */
    if(since < lo) return;
    if(S.csqRoll[c.id] == null) S.csqRoll[c.id] = Math.random();
    if(S.csqRoll[c.id] > num(c.chance, .5)){ S.csq[c.id] = -1; return; }
    if(!best || num(S.decidedDay[c.from.event]) < num(S.decidedDay[best.from.event])) best = c;
  });
  return best;
}
function csqNote(c){
  var ev = EVMAP[c.from.event] && EVMAP[c.from.event].ev, ids = String(S.decided[c.from.event]).split('+');
  var ch = ev && arr(ev.choices).filter(function(x){ return ids.indexOf(x.id) >= 0; })[0];
  S.csq[c.id] = S.dayIdx; S.csqLast = S.dayIdx;
  return { id:'csq_' + c.id, csq:c.id, due:S.dayIdx, region:c.region, sector:ev ? ev.sector : '', title:c.title, text:c.text, ind:c.ind || {}, budget:0, once:num(c.once),
    from:'csq', src:ch ? choiceLabel(ch) : '', since:S.dayIdx - num(S.decidedDay[c.from.event]), shown:false, read:false };
}
(function(){
  var _reveal = revealNotes;
  revealNotes = function(){
    if(S && !S.finished && S.csqWeek !== S.dayIdx){ S.csqWeek = S.dayIdx; var c = csqPick(); if(c) S.notes.push(csqNote(c)); }
    return _reveal.apply(this, arguments);
  };
  var _play = playNote;
  playNote = function(n){ if(n && n.csq) return playCsq(n); return _play.apply(this, arguments); };
})();
function playCsq(n){
  if(RUN.busy) return;
  var c = CSQ.filter(function(x){ return x.id === n.csq; })[0]; if(!c){ n.read = true; save(); return; }
  setBusy(true, null); beginScene();
  document.body.classList.add('csq-' + c.tone); setTimeout(function(){ document.body.classList.remove('csq-' + c.tone); }, 1900);
  snd(c.tone === 'neg' ? 'alert' : 'win'); vibe(c.tone === 'neg' ? [30, 60, 30] : 15);
  camTo(c.x, c.y, 2.5, 900).then(function(){
    var fxl = $('fxl');
    c.fx.forEach(function(f, i){ spawnFx(Object.assign({ delay:.25 * i }, f), fxl); });
    return wait(1400);
  }).then(function(){ openCsq(c, n); });
}
function openCsq(c, n){
  var neg = c.tone === 'neg', r = c.real;
  var html = '<div class="csq-band ' + c.tone + '"><span class="csq-ico" aria-hidden="true">' + (neg ? emoH('⚡') : '✦') + '</span>' + (neg ? 'Retour de bâton' : 'Bonne nouvelle') + '</div>' +
    '<h2 class="ctitle csq-t">' + esc(c.title) + '</h2><p class="ctext">' + esc(c.text) + '</p>' +
    (n.src ? '<p class="csq-src">Il y a ' + n.since + ' semaine' + (n.since > 1 ? 's' : '') + ', vous aviez choisi : <b>« ' + esc(n.src) + ' »</b></p>' : '') +
    '<div class="chips">' + (num(c.once) ? '<span class="chip money">' + esc(onceText(c.once)) + '</span>' : '') + indChips(c.ind) + '</div>' +
    (r ? '<p class="csq-real"><b>En vrai</b> (' + esc(r.date) + ') : ' + esc(r.fact) + ' <a href="' + esc(r.source.url) + '" target="_blank" rel="noopener">' + esc(r.source.label) + '</a></p>' : '<p class="csq-real">Scénario du jeu, tiré de vos choix.</p>') +
    '<button class="btn wide brass pressable" data-close data-autofocus style="margin-top:12px">Continuer</button>';
  openCard(html, { anim:'flipin', cls:'csq-card ' + c.tone, label:c.title, onClose:function(){ n.read = true; save(); clearFx(); endScene();
    camHome(1000).then(function(){ setBusy(false); renderPins(); if(RUN.auto && nextInQueue()) setTimeout(playNext, 300); else dayDone(); }); } });
}
