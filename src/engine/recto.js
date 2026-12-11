/* Carte de situation recto verso (demande d'Ewen) :
   recto = la situation (titre, deux phrases, chiffres clés selon la lecture choisie, réponses) ;
   verso = ce qui s'est vraiment passé (frise, chiffres, ce qui a été décidé, sources).
   Gestes : glisser sur le côté pour retourner la carte ; glisser vers le bas pour la fermer. */
(function(){
  function sentences(t){ return String(t || '').match(/[^.!?]+[.!?]+/g) || (t ? [t] : []); }
  function firstClause(t){ t = String(t || '').replace(/\s*\([^)]*\)/g, ''); var m = t.match(/^[^.;:]+/); return (m ? m[0] : t).trim(); }
  function tiles(ev){
    var r = ev.real || {}, out = [];
    if(r.figures) out.push('<div class="kpi big"><span>Le chiffre</span><b>' + esc(firstClause(r.figures)) + '</b></div>');
    if(r.date) out.push('<div class="kpi"><span>Quand</span><b>' + esc(fmtDate(r.date)) + '</b></div>');
    if(r.place) out.push('<div class="kpi"><span>Où</span><b>' + esc(r.place) + '</b></div>');
    return out.length ? '<div class="kpis">' + out.join('') + '</div>' : '';
  }
  /* « En savoir plus » (tous les modes) : une explication courte et sourcée sur la question de fond
     (ex. : la maladie touche-t-elle l'homme ? le nucléaire pollue-t-il ?). Données : ev.more = { q, text, sources }. */
  function plusHtml(m){
    if(!m || !m.text) return '';
    var ps = String(m.text).split(/\n+/).map(function(t){ return '<p>' + esc(t.trim()) + '</p>'; }).join('');
    var ss = arr(m.sources).filter(function(x){ return x && x.url; }).map(function(x){ return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label || x.url) + '</a>'; }).join('');
    return '<details class="vs-plus"><summary><span>En savoir plus</span>' + (m.q ? '<b>' + esc(m.q) + '</b>' : '') + '</summary>' + ps + (ss ? '<div class="vs-plus-src"><span>Sources</span>' + ss + '</div>' : '') + '</details>';
  }
  function verso(ev){
    var r = ev.real || {}, d = depthOf(), f = sentences(r.fact), src = arr(r.sources).filter(function(x){ return x && (x.url || x.label); });
    var tl = f.map(function(t, i){ return '<li class="' + (i === f.length - 1 && f.length > 1 ? 'apres' : '') + '"><p>' + esc(t.trim()) + '</p></li>'; }).join('');
    var notes = d === 2 ? arr(ev.choices).filter(function(c){ return c.real_note; }).map(function(c){ return '<li><b>' + esc(choiceLabel(c)) + '</b><span>' + esc(c.real_note) + '</span></li>'; }).join('') : '';
    return '<div class="vs-h"><span class="vs-k">En vrai</span><span class="vs-d">' + esc([fmtDate(r.date), r.place].filter(Boolean).join(' · ')) + '</span></div>' +
      '<h3 class="vs-t">Ce qui s\'est passé</h3>' + (tl ? '<ol class="frise">' + tl + '</ol>' : '') +
      (r.figures ? '<div class="vs-fig"><span>En chiffres</span>' + esc(r.figures) + '</div>' : '') +
      plusHtml(ev.more) +
      (d === 2 && ev.context ? '<div class="vs-ctx"><span>Et ensuite</span><p>' + esc(ev.context) + '</p></div>' : '') +
      (notes ? '<div class="vs-notes"><span>Ce que chaque réponse a donné en vrai</span><ul>' + notes + '</ul></div>' : '') +
      (src.length ? '<div class="vs-src"><span>Sources</span>' + src.map(function(x){ return x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label || x.url) + '</a>' : '<em>' + esc(x.label) + '</em>'; }).join('') + '</div>' : '') +
      '<p class="vs-neutre">Il n\'y a pas de « bonne réponse » : comparez simplement avec ce qui a été fait.</p>' +
      '<p class="fiab-note">Informations vérifiées et sourcées régulièrement ; une erreur ou une imprécision de chiffrage reste possible. <a href="#" data-fiab>En savoir plus</a></p>' +
      '<button class="btn wide pressable vs-back" type="button">Revenir à la situation</button>';
  }
  function flip(card, toVerso){
    var w = card.querySelector('.rv'); if(!w || w.classList.contains('turning')) return;
    if(toVerso == null) toVerso = !card.classList.contains('is-verso');
    if(toVerso === card.classList.contains('is-verso')) return;
    snd('tap'); vibe(8);
    if(reduceMotion){ card.classList.toggle('is-verso', toVerso); return; }
    w.classList.add('turning', toVerso ? 'to-v' : 'to-r');
    setTimeout(function(){ card.classList.toggle('is-verso', toVerso); var bd = card.querySelector('.cbody'); if(bd) bd.scrollTop = 0; }, 180);
    setTimeout(function(){ w.classList.remove('turning', 'to-v', 'to-r'); }, 380);
  }
  function gestures(card){
    var bd = card.querySelector('.cbody'), x0 = null, y0 = 0;
    bd.addEventListener('touchstart', function(e){ var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive:true });
    bd.addEventListener('touchend', function(e){ if(x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if(Math.abs(dx) > 60 && Math.abs(dy) < Math.abs(dx) * .6){ flip(card, dx < 0 ? true : false); } }, { passive:true });   /* fermer : seulement par la barre du haut (modal.js swipeToClose) */
  }
  var _open = openEvent;
  openEvent = function(ev){
    var r = _open.apply(this, arguments);
    if(!ev || S.decided[ev.id]) return r;
    var card = document.querySelector('#layer .card.evcard'), bd = card && card.querySelector('.cbody');
    if(!bd || bd.querySelector('.rv')) return r;
    var d = depthOf();
    /* le recto : on retire le fait réel (il passe au verso) et le « Le saviez-vous » (remplacé par les chiffres clés) */
    bd.querySelectorAll('aside.real, details.realdd, .fl-fact').forEach(function(x){ x.remove(); });
    if(d < 2) bd.querySelectorAll('details.ctx').forEach(function(x){ x.remove(); });
    var txt = bd.querySelector('.ctext');
    if(txt && !txt.querySelector('strong')) txt.innerHTML = boldNums(txt.innerHTML); /* chiffres en gras */
    if(txt && d >= 1) txt.insertAdjacentHTML('afterend', tiles(ev));
    if(txt && d === 2){ /* Culture : plus fourni dès le recto */
      bd.querySelectorAll('details.ctx').forEach(function(x){ x.remove(); });
      var k = bd.querySelector('.kpi.big b'); if(k && ev.real && ev.real.figures) k.innerHTML = boldNums(esc(ev.real.figures));
      var cu = levelMode() === 'expert' ? '' : (ev.expert && ev.expert !== evText(ev) ? ev.expert : ''); /* les causes en détail ; « ce qui a suivi » reste au verso */
      if(cu) (bd.querySelector('.kpis') || txt).insertAdjacentHTML('afterend', '<div class="cu-box"><span>Pour comprendre</span><p>' + boldNums(esc(cu)) + '</p></div>');
      bd.querySelectorAll('.choice').forEach(function(c){ var det = c.querySelector('.det'); if(det && !c.querySelector('.cu-pm')){ var pm = det.querySelectorAll('.pm'); if(pm.length) c.insertAdjacentHTML('beforeend', '<span class="cu-pm">' + Array.prototype.map.call(pm, function(x){ var t = x.lastElementChild.textContent.replace(/^Ce que ça peut (apporter|coûter)/, ''); return '<i class="' + (x.querySelector('.sg').textContent === '+' ? 'p' : 'm') + '">' + esc(t.trim()) + '</i>'; }).join('') + '</span>'); } });
    }
    var has = ev.real && (ev.real.fact || ev.real.date);
    if(txt && has) (bd.querySelector('.kpis') || txt).insertAdjacentHTML('afterend', '<button class="rv-turn pressable" type="button"><span class="rv-ic" aria-hidden="true">↻</span><span>Ce qui s\'est vraiment passé</span><small>Touchez ou glissez la carte</small></button>');
    var w = document.createElement('div'); w.className = 'rv';
    var re = document.createElement('div'); re.className = 'rv-recto';
    while(bd.firstChild) re.appendChild(bd.firstChild);
    var ve = document.createElement('div'); ve.className = 'rv-verso'; ve.innerHTML = has ? verso(ev) : '';
    w.appendChild(re); w.appendChild(ve); bd.appendChild(w);
    card.classList.add('rvcard', 'lect-' + d);
    /* petite mention sous les réponses, une situation sur trois environ (pour ne pas lasser) */
    var nFiab = (S.fiabN = (S.fiabN || 0) + 1);
    if(nFiab % 3 === 1){ var ch = re.querySelector('.choices'); if(ch) ch.insertAdjacentHTML('afterend', '<p class="fiab-note">Chiffres sourcés au dos de la carte. Les estimations du jeu sont des ordres de grandeur : une erreur reste possible.</p>'); }
    card.querySelectorAll('[data-fiab]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); if(typeof openLegal === 'function') openLegal('fiab'); }); });
    var bt = card.querySelector('.rv-turn'); if(bt) bt.addEventListener('click', function(){ flip(card, true); });
    var bk = card.querySelector('.vs-back'); if(bk) bk.addEventListener('click', function(){ flip(card, false); });
    if(has) gestures(card);
    return r;
  };
})();
