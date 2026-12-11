/* Règle simple pour les messages : un seul à la fois, et jamais par-dessus une page.
   - Les petits messages (toasts) attendent qu'aucune carte, scène ou titre de semaine ne soit à l'écran, puis se ferment seuls.
   - Les bulles de Cap attendent aussi (sauf pendant la découverte du plateau) et se cachent si une carte s'ouvre. */
function uiBusy(){
  return !!(document.querySelector('#layer.on') || document.body.classList.contains('dt-on') || (typeof RUN !== 'undefined' && RUN.busy) ||
    document.querySelector('section.screen:not(.hide)') || document.getElementById('guideO') || document.getElementById('introO') || document.querySelector('#ann.on'));
}
(function(){
  var _show = toastShow, timer = 0;
  toastShow = function(){
    clearTimeout(timer);
    if(TOASTQ.length && uiBusy()){ $('toasts').innerHTML = ''; return; } /* reprend quand la voie est libre (voir la boucle plus bas) */
    _show.apply(this, arguments);
    /* le temps de lire : environ 1 s pour 3 mots, au moins 9 s */
    if(TOASTQ.length){ var nm = String(TOASTQ[0]).replace(/<[^>]+>/g, ' ').split(/\s+/).length; timer = setTimeout(function(){ var b = document.querySelector('#toasts .tq-b'); if(b) b.click(); }, Math.max(9000, nm * 380)); }
  };
  /* les annonces (réforme adoptée…) attendent que le petit message soit fermé : chacun son tour */
  var _ann = announce, ANNQ = [];
  announce = function(){ if(document.querySelector('#toasts .toast') || document.querySelector('#ann.on')){ ANNQ.push([].slice.call(arguments)); return; } _ann.apply(this, arguments); };
  setInterval(function(){ if(ANNQ.length && !document.querySelector('#toasts .toast') && !document.querySelector('#ann.on') && !document.querySelector('#layer.on')) _ann.apply(null, ANNQ.shift()); }, 400);
  var _say = capSay;
  capSay = function(){
    if(!document.body.classList.contains('touring') && uiBusy()) return false; /* la bulle sera proposée plus tard */
    return _say.apply(this, arguments);
  };
  /* boucle légère : relance la file quand tout est fermé, masque la bulle de Cap derrière une carte */
  setInterval(function(){
    var busy = uiBusy(), box = $('toasts'), pic = document.getElementById('pic');
    if(!busy && TOASTQ.length && box && !box.firstChild) toastShow();
    if(busy && box && box.firstChild && !document.body.classList.contains('touring')) box.innerHTML = '';
    if(pic) pic.classList.toggle('hold', busy && !document.body.classList.contains('touring'));
  }, 500);
})();
/* Une seule chose à la fois : tant qu'une présentation (découverte du plateau, guide, carte) est à l'écran,
   les touches en dehors d'elle ne lancent rien (ni semaine, ni situation, ni menu). */
(function(){
  function garde(e){
    var t = e.target, b = document.body, o;
    if((o = document.getElementById('introO') || document.getElementById('guideO')) && !o.contains(t)){ e.stopPropagation(); e.preventDefault(); return; }
    if(b.classList.contains('touring') && !(t.closest && t.closest('#pic'))){
      e.stopPropagation(); e.preventDefault();
      /* dernière étape (« Touchez Lancer la semaine ») : on termine la découverte, puis on lance */
      var mb = t.closest && t.closest('#mainBtn'), ok = mb && mb.classList.contains('tour-zoom') && document.querySelector('#pic .brass, #pic button:last-child');
      if(ok){ ok.click(); setTimeout(function(){ if(!b.classList.contains('touring') && !uiBusy()) mb.click(); }, 900); }
      return; }
    if(document.querySelector('#layer.on') && t.closest && t.closest('#mainBtn,#launch,#dock,#pinl,#quests,#hud')){ e.stopPropagation(); e.preventDefault(); }
  }
  document.addEventListener('click', garde, true);
})();
