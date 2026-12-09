/* Règle simple pour les messages : un seul à la fois, et jamais par-dessus une page.
   - Les petits messages (toasts) attendent qu'aucune carte, scène ou titre de semaine ne soit à l'écran, puis se ferment seuls.
   - Les bulles de Cap attendent aussi (sauf pendant la découverte du plateau) et se cachent si une carte s'ouvre. */
function uiBusy(){
  return !!(document.querySelector('#layer.on') || document.body.classList.contains('dt-on') || (typeof RUN !== 'undefined' && RUN.busy) ||
    document.querySelector('section.screen:not(.hide)') || document.getElementById('guideO') || document.getElementById('introO'));
}
(function(){
  var _show = toastShow, timer = 0;
  toastShow = function(){
    clearTimeout(timer);
    if(TOASTQ.length && uiBusy()){ $('toasts').innerHTML = ''; return; } /* reprend quand la voie est libre (voir la boucle plus bas) */
    _show.apply(this, arguments);
    if(TOASTQ.length){ timer = setTimeout(function(){ var b = document.querySelector('#toasts .tq-b'); if(b) b.click(); }, 6500); }
  };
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
