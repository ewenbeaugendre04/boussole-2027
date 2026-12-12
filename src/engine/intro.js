/* Guide de départ, façon jeu vidéo : plein écran, gros titres, une illustration par page, on touche pour avancer.
   Remplace l'ancien guide en bas d'écran. Persuasif mais neutre : ce que l'on fait, comment ça marche, ce que l'on ne fait pas. */
var INTRO = [
  { k:'Bienvenue', t:'Gouvernez la France jusqu\'à la présidentielle', p:'Une partie = une année, de la rentrée au second tour du 2 mai 2027. Elle se joue semaine par semaine.', v:'cal' },
  { k:'Une semaine', t:'Une semaine = 3 à 5 situations', p:'Des faits réels : une tempête, un hôpital débordé, le budget… Vous choisissez, la carte change. Environ 3 minutes par semaine en mode Flash.', v:'pins' },
  { k:'Vos choix', t:'Chaque décision a un prix', p:'Le déficit et six jauges bougent tout de suite. Et certains choix reviennent des semaines plus tard, en bien ou en mal.', v:'gauges' },
  { k:'Confiance', t:'Neutre, sourcé, chez vous', p:'Aucun parti derrière le jeu, chaque chiffre a sa source. Pas de compte : vos réponses ne quittent pas ce téléphone.', v:'trust' }
];
function introVisual(v){
  var I = function(n, c){ return '<img class="iv-' + (c || n) + '" src="' + sprUrl(n) + '" alt="">'; };
  if(v === 'cal') return '<div class="iv iv-cal">' + [1,2,3,4,5,6,7].map(function(w){ return '<span class="' + (w < 4 ? 'past' : w === 4 ? 'now' : '') + '">' + (w === 4 ? '<i class="pawn"></i>' : '') + '<b>' + w + '</b></span>'; }).join('') + '<em>… jusqu\'au 2 mai</em></div>';
  if(v === 'pins') return '<div class="iv iv-pins"><span class="ip" style="--d:0s">' + emoH('🌪️') + '</span><span class="ip" style="--d:.25s">' + emoH('🏥') + '</span><span class="ip" style="--d:.5s">' + emoH('💶') + '</span>' + I('tracteur') + '</div>';
  if(v === 'gauges') return '<div class="iv iv-g">' + [['Pouvoir d\'achat', 64, '#E8A23A'], ['Emploi', 41, '#4C9A3D'], ['Climat', 72, '#3FA5A0']].map(function(g, i){ return '<div class="ig"><span>' + g[0] + '</span><i><b style="--w:' + g[1] + '%;--c:' + g[2] + ';--d:' + (.2 + i * .25) + 's"></b></i></div>'; }).join('') + '<div class="ig-def">Déficit <b>152 Md€</b></div></div>';
  return '<div class="iv iv-trust"><span>' + emoH('⚖️') + '<small>Neutre</small></span><span>' + emoH('🔍') + '<small>Sourcé</small></span><span>' + emoH('🔒') + '<small>Privé</small></span></div>';
}
openGuide = function(after){
  var i = 0, o = document.createElement('div'); o.id = 'introO'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Présentation du jeu');
  document.body.appendChild(o);
  function done(){ try{ localStorage.setItem(GUIDE_KEY, '1'); }catch(e){} o.classList.add('out'); setTimeout(function(){ o.remove(); }, 260); if(after) after(); }
  function go(d){ var n = i + d; if(n < 0) return; if(n >= INTRO.length) return done(); i = n; snd('tap'); vibe(6); draw(); }
  function draw(){
    var s = INTRO[i], last = i === INTRO.length - 1;
    o.innerHTML = '<div class="io-top"><span class="io-k">' + esc(s.k) + '</span><button class="io-skip" id="ioSkip">Passer</button></div>' +
      '<div class="io-card" id="ioCard">' + introVisual(s.v) + '<h1>' + esc(s.t) + '</h1><p>' + esc(s.p) + '</p></div>' +
      '<div class="io-cap">' + capImg('io-capimg', [0, 1, 3, 2][i]) + '</div>' +
      '<div class="io-bot"><div class="io-dots">' + INTRO.map(function(_, k){ return '<i class="' + (k === i ? 'on' : k < i ? 'done' : '') + '"></i>'; }).join('') + '</div>' +
      '<button class="btn brass pressable io-next" id="ioNext">' + (last ? 'C\'est parti !' : 'Suivant') + '</button>' +
      (last ? '<p class="io-legal">En continuant, vous acceptez les <a href="#" id="ioCgu">conditions d\'utilisation</a>.</p>' : '<p class="io-legal">Touchez l\'écran ou glissez pour avancer</p>') + '</div>';
    o.querySelector('#ioNext').onclick = function(e){ e.stopPropagation(); go(1); };
    o.querySelector('#ioSkip').onclick = function(e){ e.stopPropagation(); done(); };
    var l = o.querySelector('#ioCgu'); if(l) l.onclick = function(e){ e.preventDefault(); e.stopPropagation(); o.style.display = 'none'; openLegal('cgu', function(){ o.style.display = ''; }); };
  }
  o.addEventListener('click', function(e){ if(!e.target.closest('button,a')) go(1); });
  var x0 = null; o.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, { passive:true });
  o.addEventListener('touchend', function(e){ if(x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if(dx < -40) go(1); else if(dx > 40) go(-1); }, { passive:true });
  draw();
};
