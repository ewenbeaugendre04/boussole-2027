/* Découverte du plateau au début d'une nouvelle partie. Chaque bulle de Cap montre ce dont elle parle :
   la caméra va sur une vraie pastille de la semaine, fait pousser un exemple de champ et d'école,
   puis un anneau lumineux entoure le budget, les jauges (légèrement agrandies), le planning et le bouton de départ. */
function tourPin(){
  var pins = Array.prototype.slice.call(document.querySelectorAll('#pinl .pin'));
  var cx = innerWidth / 2, cy = innerHeight * .45;
  pins.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return Math.hypot(ra.left + ra.width / 2 - cx, ra.top + ra.height / 2 - cy) - Math.hypot(rb.left + rb.width / 2 - cx, rb.top + rb.height / 2 - cy); });
  return pins[0] || null;
}
function boardTour(done){
  var demo = [], ring = null, raf = 0, target = null, i = 0;
  var steps = [
    { cam:[50, 44, 1.2], t:'Bienvenue sur votre plateau', p:'Voici la France. Chaque semaine, des situations tirées de faits réels apparaissent sur la carte. Vous pouvez la déplacer et zoomer du doigt.' },
    { pin:true, t:'Les pastilles', p:'Cette pastille est une situation de la semaine. En la touchant, vous découvrez ce qui se passe et vous choisissez quoi faire.' },
    { demo:true, t:'Une carte qui vous ressemble', p:'Vos choix restent sur la carte. Par exemple, si vous aidez les agriculteurs, un champ comme celui-ci apparaît ; si vous investissez dans l\'éducation, une école. Centres de santé, usines, logements : pareil.' },
    { hl:'#plate', zoom:1.18, t:'Le budget', p:'Le déficit et la dette de l\'État. Chaque décision coûte ou rapporte : les chiffres bougent aussitôt.' },
    { hl:'#gauges', zoom:1.07, t:'Les six jauges', p:'Pouvoir d\'achat, emploi, climat, cohésion sociale, souveraineté, services publics : vos choix les font monter ou descendre.' },
    { hl:'#dayToken', zoom:1.12, t:'Votre planning', p:'Ce bouton ouvre le planning : une case par semaine jusqu\'au second tour de l\'élection présidentielle. Vous pourrez y revoir vos choix.' },
    { hl:'#mainBtn', zoom:1.04, t:'À vous de jouer', p:'Rien ne démarre sans vous. Explorez la carte si vous voulez, puis touchez « Lancer la semaine » quand vous êtes prêt.' }
  ];
  document.body.classList.add('touring');
  ring = document.createElement('div'); ring.id = 'tourRing'; ring.setAttribute('aria-hidden', 'true'); document.body.appendChild(ring);
  /* l'anneau suit sa cible pendant que la caméra bouge */
  function follow(){
    var els = target ? (target.length != null ? target : [target]) : [];
    var r = null;
    els.forEach(function(el){ var b = el.getBoundingClientRect(); if(!b.width || !b.height){ var k = el.querySelector('img,svg'); if(k) b = k.getBoundingClientRect(); } if(!b.width) return;
      r = r ? { l:Math.min(r.l, b.left), t:Math.min(r.t, b.top), r:Math.max(r.r, b.right), b:Math.max(r.b, b.bottom) } : { l:b.left, t:b.top, r:b.right, b:b.bottom }; });
    if(r){ var pad = 7; ring.style.cssText = 'left:' + (r.l - pad) + 'px;top:' + (r.t - pad) + 'px;width:' + (r.r - r.l + pad * 2) + 'px;height:' + (r.b - r.t + pad * 2) + 'px'; ring.classList.add('on'); }
    else ring.classList.remove('on');
    raf = requestAnimationFrame(follow);
  }
  function unmark(){
    document.querySelectorAll('.tour-zoom').forEach(function(e){ e.classList.remove('tour-zoom'); e.style.removeProperty('--tz'); });
    document.querySelectorAll('.tour-pin').forEach(function(e){ e.classList.remove('tour-pin'); });
    demo.forEach(function(el){ el.classList.add('gone'); setTimeout(function(){ el.remove(); }, 500); }); demo = [];
    target = null; ring.classList.remove('on');
  }
  function end(){
    unmark(); cancelAnimationFrame(raf); var rg = ring; setTimeout(function(){ rg.remove(); }, 300);
    document.body.classList.remove('touring'); S.tourDone = true; save(); camHome(900);
    setTimeout(done, 400);
  }
  function show(s, last){
    var btns = last ? [{ l:'Compris', brass:true, go:end }] : [{ l:'Passer', go:end }, { l:'Suivant', brass:true, go:function(){ i++; step(); } }];
    if(!capSay(s.t, s.p, btns, [1, 2, 0, 3, 1, 2, 2][i])){ i++; step(); }
  }
  function step(){
    unmark();
    if(i >= steps.length) return end();
    var s = steps[i], last = i === steps.length - 1, wait = 300;
    if(s.cam){ camTo(s.cam[0], s.cam[1], s.cam[2], 1400); wait = 900; }
    else if(s.pin){
      var pin = tourPin(), m = pin && EVMAP[pin.getAttribute('data-id')];
      if(!pin || !m){ i++; return step(); }
      camHome(900); wait = 1000;
      setTimeout(function(){ pin = tourPin() || pin; var pe = pin.querySelector('svg') || pin, rc = pe.getBoundingClientRect(); target = { getBoundingClientRect:function(){ return rc; }, querySelector:function(){ return null; } }; pin.classList.add('tour-pin'); }, 900);
    } else if(s.demo){
      var x = 46, y = 38; camTo(x + 1, y - 1, 2.4, 1400); wait = 1500;
      setTimeout(function(){
        [{ obj:'champ', x:x - 1.5, y:y + .5, anim:'grow' }, { obj:'ecole', x:x + 2.5, y:y - 1, anim:'grow', delay:.4 }].forEach(function(fx){
          var r = spawnFx(fx, $('fxl'), {}); demo = demo.concat(r.els);
        });
        target = demo.slice();
      }, 1000);
    } else {
      camHome(900);
      var el = document.querySelector(s.hl);
      if(el){ el.style.setProperty('--tz', s.zoom || 1); el.classList.add('tour-zoom'); target = el; }
    }
    setTimeout(function(){ show(s, last); }, wait);
  }
  raf = requestAnimationFrame(follow);
  setTimeout(step, 400);
}
