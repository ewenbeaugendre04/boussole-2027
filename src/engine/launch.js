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
  var opts = [[1, 'Découverte', 'On explique chaque mot.'], [2, 'Curieux', 'Je suis l\'actualité de temps en temps.'], [3, 'Expert', 'Les vrais termes, sans simplifier.']];
  var html = '<div class="pic-intro">' + capImg('pic-cap', 2) + '<div class="g-bulle"><b>1. Ce que vous savez déjà</b><p>Change les mots employés et la difficulté du quiz du jour.</p></div></div>' +
    '<div class="lvls">' + opts.map(function(o){ return '<button class="lvl pressable" data-lvl="' + o[0] + '" aria-pressed="false"><span class="dots" aria-hidden="true">' + [1,2,3].map(function(k){ return '<i class="' + (k <= o[0] ? 'f' : '') + '" style="height:' + (8 + k * 6) + 'px"></i>'; }).join('') + '</span><span><b>' + o[1] + '</b><span>' + o[2] + '</span></span></button>'; }).join('') + '</div>' +
    '<div class="modes" role="radiogroup" aria-label="Façon de jouer"><b class="modes-h">2. Combien voulez-vous lire ?</b><span class="modes-s">Change la longueur des textes. Les situations sont les mêmes partout.</span>' +
      '<button class="mode pressable" data-d="0" role="radio" aria-checked="true"><span class="mode-i">⚡</span><span><b>Flash</b><span>Deux lignes par situation et les effets en icônes. Une situation se joue en 30 secondes.</span></span></button>' +
      '<button class="mode pressable" data-d="1" role="radio" aria-checked="false"><span class="mode-i">◎</span><span><b>Normal</b><span>Un court résumé et les chiffres clés. Ce qui s\'est vraiment passé, à un toucher.</span></span></button>' +
      '<button class="mode pressable" data-d="2" role="radio" aria-checked="false"><span class="mode-i">▤</span><span><b>Culture</b><span>Toute l\'histoire : le contexte, les chiffres, ce qui a été décidé en vrai et les sources.</span></span></button>' +
    '<input type="hidden" id="depthR" value="0"></div>' +
    '<button class="btn brass pressable" id="btnGo" hidden>Commencer</button>';
  var s = screen(html, 'level'); s.classList.add('lvlscr');
  var dr = s.querySelector('#depthR'), lvl = 0, go = s.querySelector('#btnGo');
  s.querySelectorAll('.mode').forEach(function(m){ m.addEventListener('click', function(){ snd('tap'); vibe(6); dr.value = m.getAttribute('data-d');
    s.querySelectorAll('.mode').forEach(function(x){ x.setAttribute('aria-checked', String(x === m)); }); }); });
  s.querySelectorAll('.lvl').forEach(function(b){ b.addEventListener('click', function(){
    snd('tap'); vibe(8); lvl = +b.getAttribute('data-lvl');
    s.querySelectorAll('.lvl').forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); });
    s.querySelector('.lvls').classList.add('chosen');
    go.textContent = 'Commencer en niveau ' + b.querySelector('b').textContent;
    if(go.hidden){ go.hidden = false; go.classList.add('pop'); } else { go.classList.remove('pop'); void go.offsetWidth; go.classList.add('pop'); }
  }); });
  go.addEventListener('click', function(){
    if(!lvl) return; snd('tap'); vibe(8);
    S = freshState(lvl); S.depth = +dr.value; save();
    cloudReveal(function(){ hideScreen(); }, function(){ showNews(function(){ enterGame(true); }); });
  });
}
/* Entrée dans le jeu : un ciel se referme (nuages qui arrivent des deux côtés, logo qui apparaît), puis les nuages s'écartent en profondeur
   pendant que la carte « descend » vers sa place ; l'interface arrive ensuite par étapes (haut, bas, le reste). */
function cloudReveal(under, after){
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm){ under(); document.body.classList.remove('prelaunch'); setTimeout(after, 250); return; }
  var o = document.createElement('div'); o.id = 'cloudO'; o.setAttribute('aria-hidden', 'true');
  var h = '<i class="sky"></i>', n = 14;
  for(var i = 0; i < n; i++){
    var side = i % 2 ? 'r' : 'l', d = 1 + i % 3;                         /* d = plan : 1 loin, 3 proche */
    var w = 52 + d * 14 + (i * 7) % 16, off = -20 + (i * 5) % 14;
    h += '<i class="cl ' + side + ' d' + d + '" style="top:' + (-8 + i * 7.6) + '%;--w:' + w + '%;--in:' + (i * 38) + 'ms;--out:' + (d === 3 ? 1500 : d === 2 ? 2000 : 2500) + 'ms;--dl:' + (i % 4) * 90 + 'ms;' + (side === 'l' ? 'left:' : 'right:') + off + '%"></i>';
  }
  h += '<div class="cl-title"><span class="cl-compass">' + COMPASS + '</span><b>2027</b><em>jeu politique</em></div>';
  o.innerHTML = h; document.body.appendChild(o);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ o.classList.add('in'); }); });
  setTimeout(function(){ under(); }, 600);
  setTimeout(function(){ o.classList.add('open'); document.body.classList.add('descend'); }, 2100);
  setTimeout(function(){ document.body.classList.remove('prelaunch'); }, 2700);
  setTimeout(function(){ after(); }, 3500);
  setTimeout(function(){ o.remove(); document.body.classList.remove('descend'); }, 5000);
}
/* service d'actualités retiré : on passe directement au plateau (le guide s'insère ici au premier lancement) */
function showNews(after){ if(after) after(); }

