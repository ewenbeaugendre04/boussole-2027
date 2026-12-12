/* Mode Flash (lecture « rapide », curseur au minimum) : mêmes situations, même carte, mais
   - une barre de progression de la semaine en haut ;
   - les effets de chaque choix visibles d'un coup d'œil sur le bouton (flèches vertes/rouges), sans ouvrir ;
   - « Le saviez-vous ? » : un seul chiffre réel en une ligne ;
   - les détails restent à un toucher. */
var FL_ICO = { pouvoir_achat:'🛒', emploi:'⚒', co2:'🌿', cohesion:'🤝', souverainete:'🛡', services:'🏥' };
function flashEffects(ch){
  var out = [];
  Object.keys(ch.ind || {}).forEach(function(k){ var v = num(ch.ind[k]); if(!v || !INDL[k]) return;
    out.push('<span class="fe ' + (v > 0 ? 'up' : 'down') + '" title="' + esc(INDL[k]) + '">' + (FL_ICO[k] ? emoH(FL_ICO[k]) : '•') + (v > 0 ? '▲' : '▼') + '</span>'); });
  var b = num(ch.budget); if(b) out.push('<span class="fe ' + (b > 0 ? 'up' : 'down') + '" title="Déficit">Déficit ' + (b > 0 ? '−' : '+') + esc(montant(b)) + '</span>');
  return out.length ? '<span class="fes">' + out.join('') + '</span>' : '';
}
function flashFact(ev){
  var r = ev.real || {}, f = String(r.figures || r.fact || ''); if(!f) return '';
  var m = f.match(/^[^.;]+[.;]?/); f = (m ? m[0] : f).replace(/[;.]$/, '');
  if(f.length > 110) f = f.slice(0, 107).replace(/\s+\S*$/, '') + '…';
  return '<div class="fl-fact"><b>Le saviez-vous ?</b> ' + esc(f) + '</div>';
}
(function(){
  var _open = openEvent;
  openEvent = function(ev){
    _open.apply(this, arguments);
    if(S.decided[ev.id]) return;
    var card = document.querySelector('.card.evcard'); if(!card) return;
    var d = depthOf(), fast = d === 0;
    card.classList.add(fast ? 'flash' : 'lite');
    /* mode normal : le fait réel complet passe dans un menu déroulant, un chiffre clé reste visible */
    if(d === 1){ var rl = card.querySelector('aside.real'); if(rl){ var dd = document.createElement('details'); dd.className = 'ctx realdd'; dd.innerHTML = '<summary>La situation réelle et les sources</summary>'; rl.parentNode.insertBefore(dd, rl); dd.appendChild(rl); } }
    if(fast){ var cx = card.querySelectorAll('details.ctx:not(.realdd)'); cx.forEach(function(x){ x.remove(); }); }
    var evs = DAYS[S.dayIdx] ? DAYS[S.dayIdx].events : [], done = evs.filter(function(e){ return S.decided[e.id]; }).length, i = Math.min(done + 1, evs.length);
    var head = card.querySelector('.chead');
    if(head) head.insertAdjacentHTML('beforebegin', '<div class="fl-prog" aria-label="Situation ' + i + ' sur ' + evs.length + '">' + evs.map(function(e, k){ return '<i class="' + (S.decided[e.id] ? 'ok' : e.id === ev.id ? 'cur' : '') + '"></i>'; }).join('') + '<span>' + i + '/' + evs.length + '</span></div>');
    var tx = card.querySelector('.ctext'); if(tx && d < 2) tx.insertAdjacentHTML('afterend', flashFact(ev));
    var vis = visibleChoices(ev);
    card.querySelectorAll('.choice').forEach(function(btn){
      var ch = vis.filter(function(c){ return c.id === btn.getAttribute('data-cid'); })[0]; if(!ch) return;
      var cl = btn.querySelector('.cl'); if(cl) cl.insertAdjacentHTML('afterend', flashEffects(ch));
    });
  };
})();
/* Au début de la semaine 5, une seule fois : proposer plus de culture (Normal ou Culture) à qui joue en Flash ou en Normal */
function offerCulture(){
  if(!S || S.cultureAsked || S.dayIdx < 4 || depthOf() >= 2 || S.finished) return;
  if(uiBusy()){ setTimeout(offerCulture, 1500); return; }
  S.cultureAsked = true; save();
  var d = depthOf(), opts = (d === 0 ? [[1, 'Passer en Normal', 'Les faits essentiels, le détail à un toucher.']] : []).concat([[2, 'Passer en Culture', 'Tout le contexte, les chiffres et les sources.']]);
  var html = '<div class="defi-k">Quatre semaines déjà</div><h2 class="ctitle">Envie d\'en savoir un peu plus ?</h2><p class="ctext">Les situations restent les mêmes : seules les explications changent. Vous pourrez revenir en arrière dans les réglages.</p><div class="modes">' +
    opts.map(function(o){ return '<button class="mode pressable" data-d="' + o[0] + '"><span class="mode-i">' + (o[0] === 2 ? '▤' : '◎') + '</span><span><b>' + o[1] + '</b><span>' + o[2] + '</span></span></button>'; }).join('') +
    '<button class="btn wide pressable" data-close>Rester en ' + (d === 0 ? 'Flash' : 'Normal') + '</button></div>';
  var card = openCard(html, { label:'Plus de culture' });
  card.querySelectorAll('.mode').forEach(function(b){ b.addEventListener('click', function(){ S.depth = +b.getAttribute('data-d'); save(); snd('tap'); closeCard(); toast('Mode ' + (S.depth === 2 ? 'Culture' : 'Normal') + ' activé.'); }); });
}
(function(){ var _dt = showDayTitle; showDayTitle = function(){ _dt.apply(this, arguments); if(S && S.dayIdx >= 4 && !S.cultureAsked) setTimeout(offerCulture, 3500); }; })();
