'use strict';
/* =========================================================
   Écrans de lancement
   ========================================================= */
function screen(html, id){
  var old = document.querySelector('.screen'); if(old) old.remove();
  var d = document.createElement('section'); d.className = 'screen'; d.id = id; d.innerHTML = html; document.body.appendChild(d); return d;
}
function hideScreen(cb){
  var s = document.querySelector('.screen'); if(!s){ if(cb) cb(); return; }
  s.classList.add('hide'); setTimeout(function(){ s.remove(); if(cb) cb(); }, reduceMotion ? 0 : 420);
}
function showTitle(){
  document.body.classList.add('prelaunch');
  var saved = loadSave();
  RUN.busy = false; RUN.ev = null; $('result').classList.remove('on'); $('fxl').innerHTML = ''; hideCaption(); camHome(0);
  // le plateau tourne en fond
  if(!S){ S = freshState(1); S._preview = true; renderAll(); $('pinl').innerHTML = ''; $('stayl').innerHTML = ''; buildClouds('soleil'); setWeather('soleil'); }
  var html = '<div class="logo">' + COMPASS + '<h1>2027<span>jeu politique</span></h1></div>' +
    '<p class="pitch">Aux commandes du pays, semaine après semaine. Des choix concrets, un budget qui tourne, et votre boussole qui se dessine.</p>';
  if(saved && !saved.finished){
    var pc = Math.round(100 * saved.dayIdx / Math.max(1, DAYS.length));
    html += '<div class="lprog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '" aria-label="Avancement de la partie"><div class="lprog-t"><span>Avancement</span><b>' + pc + ' %</b></div><div class="lprog-b"><i style="width:' + pc + '%"></i></div></div>';
    html += '<button class="btn brass pressable" id="btnContinue" data-autofocus>Continuer la partie<br><small style="font-family:var(--f-body);font-weight:400;font-size:13px">semaine ' + (saved.dayIdx + 1) + ' sur ' + DAYS.length + ', ' + MONTHS[(saved.month - 1) % 12] + ' ' + saved.year + '</small></button><button class="btn pressable" id="btnNew">Nouvelle partie</button>';
  } else {
    html += '<button class="btn brass pressable" id="btnNew" data-autofocus>' + (saved && saved.finished ? 'Rejouer une année' : 'Commencer') + '</button>';
    if(saved && saved.finished) html += '<button class="btn pressable" id="btnContinue">Revoir mon bilan</button>';
  }
  html += '<p class="muted" style="text-align:center;margin:14px 0 0">Sauvegarde sur ce téléphone, rien n\'est envoyé.</p>';
  var s = screen(html, 'title');
  var c = s.querySelector('#btnContinue');
  if(c) c.addEventListener('click', function(){ snd('tap'); S = saved; hideScreen(function(){ if(!saved.finished) showNews(function(){ enterGame(false); }); else enterGame(false); }); });
  s.querySelector('#btnNew').addEventListener('click', function(){ snd('tap'); hideScreen(function(){ if(!guideSeen()) openGuide(showLevel); else showLevel(); }); });
}
function showLevel(){
  var opts = [[1, 'Facile', 'Expliquez-moi simplement.'], [2, 'Normal', 'Je suis l\'actu de temps en temps.'], [3, 'Difficile', 'Les détails et les vrais termes.']];
  var html = '<div class="pic-intro">' + capImg('pic-cap', 2) + '<div class="g-bulle"><b>Quel est votre niveau en politique ?</b><p>On adapte les textes du jeu. Modifiable à tout moment dans les réglages.</p></div></div>' +
    '<div class="lvls">' + opts.map(function(o){ return '<button class="lvl pressable" data-lvl="' + o[0] + '" aria-pressed="false"><span class="dots" aria-hidden="true">' + [1,2,3].map(function(k){ return '<i class="' + (k <= o[0] ? 'f' : '') + '" style="height:' + (8 + k * 6) + 'px"></i>'; }).join('') + '</span><span><b>' + o[1] + '</b><span>' + o[2] + '</span></span></button>'; }).join('') + '</div>' +
    '<div class="depth"><label for="depthR"><b>Envie d\'en savoir plus ?</b></label><input type="range" id="depthR" min="0" max="2" step="1" value="1" aria-describedby="depthT"><div class="depth-l" aria-hidden="true"><span>Partie rapide</span><span>Normal</span><span>Plus de culture</span></div><small id="depthT"></small></div>' +
    '<button class="btn brass pressable" id="btnGo" hidden>Commencer</button>';
  var s = screen(html, 'level'); s.classList.add('lvlscr');
  var DT = ['Textes très courts ; la situation réelle reste dans un menu déroulant.', 'Textes complets avec les informations essentielles.', 'Tout est détaillé : contexte, faits réels, chiffres et sources.'], dr = s.querySelector('#depthR'), dt = s.querySelector('#depthT'), lvl = 0, go = s.querySelector('#btnGo');
  function dUp(){ dt.textContent = DT[+dr.value]; dr.style.setProperty('--p', (dr.value * 50) + '%'); } dr.addEventListener('input', dUp); dUp();
  s.querySelectorAll('.lvl').forEach(function(b){ b.addEventListener('click', function(){
    snd('tap'); vibe(8); lvl = +b.getAttribute('data-lvl');
    s.querySelectorAll('.lvl').forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); });
    if(go.hidden){ go.hidden = false; go.classList.add('pop'); }
  }); });
  go.addEventListener('click', function(){
    if(!lvl) return; snd('tap'); vibe(8);
    S = freshState(lvl); S.depth = +dr.value; save();
    cloudReveal(function(){ hideScreen(); }, function(){ showNews(function(){ enterGame(true); }); });
  });
}
/* les nuages se referment sur l'écran, puis s'écartent sur les côtés pour découvrir la carte */
function cloudReveal(under, after){
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm){ under(); document.body.classList.remove('prelaunch'); setTimeout(after, 250); return; }
  var o = document.createElement('div'); o.id = 'cloudO'; o.setAttribute('aria-hidden', 'true');
  var h = '', n = 9;
  for(var i = 0; i < n; i++){ var side = i % 2 ? 'r' : 'l'; h += '<i class="cl ' + side + '" style="top:' + (-6 + i * 12.5) + '%;--w:' + (74 + (i * 7) % 18) + '%;' + (side === 'l' ? 'left:' + (-14 + (i * 5) % 9) : 'right:' + (-14 + (i * 7) % 9)) + '%"></i>'; }
  o.innerHTML = h; document.body.appendChild(o);
  requestAnimationFrame(function(){ o.classList.add('in'); });
  setTimeout(function(){ under(); }, 420);
  setTimeout(function(){ document.body.classList.remove('prelaunch'); o.classList.add('open'); }, 700);
  setTimeout(function(){ after(); }, 1700);
  setTimeout(function(){ o.remove(); }, 2700);
}
/* service d'actualités retiré : on passe directement au plateau (le guide s'insère ici au premier lancement) */
function showNews(after){ if(after) after(); }

