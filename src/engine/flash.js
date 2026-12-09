/* Mode Flash (lecture « rapide », curseur au minimum) : mêmes situations, même carte, mais
   - une barre de progression de la semaine en haut ;
   - les effets de chaque choix visibles d'un coup d'œil sur le bouton (flèches vertes/rouges), sans ouvrir ;
   - « Le saviez-vous ? » : un seul chiffre réel en une ligne ;
   - les détails restent à un toucher. */
var FL_ICO = { pouvoir_achat:'€', emploi:'⚒', co2:'🌿', cohesion:'🤝', souverainete:'🛡', services:'🏥' };
function flashEffects(ch){
  var out = [];
  Object.keys(ch.ind || {}).forEach(function(k){ var v = num(ch.ind[k]); if(!v || !INDL[k]) return;
    out.push('<span class="fe ' + (v > 0 ? 'up' : 'down') + '" title="' + esc(INDL[k]) + '">' + (FL_ICO[k] || '•') + (v > 0 ? '▲' : '▼') + '</span>'); });
  var b = num(ch.budget); if(b) out.push('<span class="fe ' + (b > 0 ? 'up' : 'down') + '" title="Déficit">€ ' + (b > 0 ? 'déficit ▼' : 'déficit ▲') + '</span>');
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
