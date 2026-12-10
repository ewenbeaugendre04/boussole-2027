/* Netteté au zoom : l'image cuite du décor est parfaite vue de loin, mais floue quand la caméra zoome.
   Dès que la caméra est arrêtée en zoom, on affiche à la place la carte vectorielle et les petits dessins
   (maisons, arbres…) en vraies images pleine résolution, seulement ceux qui sont à l'écran. */
(function(){
  var lay = document.getElementById('sprz'), on = false, last = '';
  if(!lay) return;
  function off(){ if(!on) return; on = false; last = ''; lay.innerHTML = ''; var m = $('map'), d = $('decorImg'); if(d.getAttribute('src')){ d.style.visibility = 'visible'; m.style.visibility = 'hidden'; } }
  function build(){
    if(typeof sprItems !== 'function' || typeof U2P !== 'function' || !SPR_READY) return;
    var r = board.getBoundingClientRect(), z = CAM.z, x0 = -CAM.tx / z, y0 = -CAM.ty / z, x1 = x0 + r.width / z, y1 = y0 + r.height / z, mg = 60;
    var key = [Math.round(z * 20), Math.round(x0 / 30), Math.round(y0 / 30), document.documentElement.getAttribute('data-theme'), $('app').classList.contains('is-night')].join('|');
    if(on && key === last) return; last = key;
    var nuit = typeof sprNuitActive === 'function' && sprNuitActive(), h = [];
    sprItems().forEach(function(it){
      if(BIG_SPR.test(it.id) || it.pied || SPR_MARINE[it.id] || /^(voilier|bateau_peche|fregate|base_navale|phare|phare_mer|port|grue_portuaire|porte_conteneurs|eolienne)$/.test(it.id)) return; /* déjà nets (calque à part) ou en mouvement */
      var w = it.w * VBK, hh = it.h * VBK, q = U2P(it.x, it.y);
      if(q[0] + w < x0 - mg || q[0] - w > x1 + mg || q[1] < y0 - mg || q[1] - hh > y1 + mg) return;
      var tr = (it.r ? 'rotate(' + it.r + 'deg) ' : '') + (it.f ? 'scaleX(-1)' : '');
      h.push('<img src="' + (nuit && SPR_NUIT[it.id] || sprUrl(it.id)) + '" alt="" decoding="async" style="left:' + F(q[0] - (it.f ? w / 2 : w / 2)) + 'px;top:' + F(q[1] - hh * .86) + 'px;width:' + F(w) + 'px;height:' + F(hh) + 'px;z-index:' + Math.round(q[1]) + (tr ? ';transform:' + tr : '') + '">');
    });
    lay.innerHTML = h.join('');
    $('map').style.visibility = 'visible'; $('decorImg').style.visibility = 'hidden'; on = true;
  }
  setInterval(function(){
    var moving = world.style.willChange === 'transform';
    if(CAM.z > 1.15 && !moving) build(); else if(CAM.z <= 1.15) off();
  }, 250);
})();
