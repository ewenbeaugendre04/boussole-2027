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
  /* plus d'écran de choix : on arrive directement sur la carte (partie en cours), ou sur le réglage de départ (première fois).
     Une nouvelle partie se lance depuis le menu. */
  if(saved && !saved.finished){ S = saved; showNews(function(){ enterGame(false); }); return; }
  if(!saved){ if(!guideSeen()) openGuide(showLevel); else showLevel(); return; }
  var html = '<div class="logo">' + COMPASS + '<h1>2027<span>jeu politique</span></h1></div>' +
    '<p class="pitch">Aux commandes du pays, semaine après semaine. Des choix concrets, un budget qui tourne, et votre boussole qui se dessine.</p>';
  if(saved && !saved.finished){
    var pc = Math.round(100 * saved.dayIdx / Math.max(1, DAYS.length));
    html += '<div class="lprog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '" aria-label="Avancement de la partie"><div class="lprog-t"><span>Avancement</span><b>' + pc + ' %</b></div><div class="lprog-b"><i style="width:' + pc + '%"></i></div></div>';
    /* une seule touche : on reprend la partie (une nouvelle partie se lance depuis le menu) */
    html += '<button class="btn brass pressable" id="btnContinue" data-autofocus>Jouer<br><small style="font-family:var(--f-body);font-weight:400;font-size:13px">semaine ' + (saved.dayIdx + 1) + ' sur ' + DAYS.length + ', ' + MONTHS[(saved.month - 1) % 12] + ' ' + saved.year + '</small></button>';
  } else {
    html += '<button class="btn brass pressable" id="btnNew" data-autofocus>' + (saved && saved.finished ? 'Rejouer une année' : 'Commencer') + '</button>';
    if(saved && saved.finished) html += '<button class="btn pressable" id="btnContinue">Revoir mon bilan</button>';
  }
  html += '<p class="muted" style="text-align:center;margin:14px 0 0">Sauvegarde sur ce téléphone, rien n\'est envoyé.</p>';
  var s = screen(html, 'title');
  var c = s.querySelector('#btnContinue');
  if(c) c.addEventListener('click', function(){ snd('tap'); S = saved; hideScreen(function(){ if(!saved.finished) showNews(function(){ enterGame(false); }); else enterGame(false); }); });
  var nb = s.querySelector('#btnNew'); if(nb) nb.addEventListener('click', function(){ snd('tap'); hideScreen(function(){ if(!guideSeen()) openGuide(showLevel); else showLevel(); }); });
}
function showLevel(){
  /* Écran de départ : deux choix en une touche chacun, avec un aperçu en direct de la carte de situation */
  var LV = [[1, '🌱', 'Découverte', 'On vous explique chaque mot.'], [2, '🔎', 'Curieux', 'Vous suivez l\'actualité de temps en temps.'], [3, '🎓', 'Expert', 'Les vrais termes, sans rien simplifier.']];
  var MD = [[0, '⚡', 'Flash', '≈ 30 s', 'L\'essentiel en deux lignes, les effets en icônes.'], [1, '📖', 'Normal', '≈ 1 min', 'Un court résumé, les chiffres clés, et ce qui s\'est vraiment passé.'], [2, '🏛️', 'Culture', '≈ 3 min', 'Toute l\'histoire : contexte, décisions réelles et sources.']];
  function tile(cls, k, ic, name, sub){ return '<button class="st ' + cls + ' pressable" data-' + (cls === 'st-lv' ? 'lvl' : 'd') + '="' + k + '" role="radio" aria-checked="false"><span class="st-ic" aria-hidden="true">' + emoH(ic) + '</span><b>' + name + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</button>'; }
  var html = '<div class="setup">' +
    '<div class="su-top">' + capImg('su-cap', 2) + '<div><b>Votre partie, en deux touches</b><p>Vous pourrez tout changer ensuite dans les réglages.</p></div></div>' +
    '<section class="su-sec"><h3>Ce que vous savez déjà</h3><div class="su-row" role="radiogroup" aria-label="Votre niveau">' + LV.map(function(o){ return tile('st-lv', o[0], o[1], o[2]); }).join('') + '</div><p class="su-desc" id="suLv" aria-live="polite"></p></section>' +
    '<section class="su-sec"><h3>Combien voulez-vous lire ?</h3><div class="su-row" role="radiogroup" aria-label="Lecture">' + MD.map(function(o){ return tile('st-md', o[0], o[1], o[2], o[3]); }).join('') + '</div><p class="su-desc" id="suMd" aria-live="polite"></p></section>' +
    '<div class="su-prev" aria-hidden="true"><span class="su-pk">Aperçu d\'une situation</span><div class="su-card"></div></div>' +
    '<button class="btn brass pressable" id="btnGo">Commencer la partie</button></div>';
  var s = screen(html, 'level'); s.classList.add('lvlscr', 'setupscr');
  var lvl = 2, dep = 1, go = s.querySelector('#btnGo');
  var ev = (GAME.days || []).reduce(function(a, d){ return a.concat(d.events); }, []).filter(function(e){ return e.id === 'v22_canicule_2003'; })[0];
  function preview(){
    var c = s.querySelector('.su-card'); if(!ev){ c.parentNode.hidden = true; return; }
    var t = lvl === 3 ? (ev.expert || ev.simple) : (ev.simple || ev.expert); if(dep === 0) t = shortText(t);
    var r = ev.real || {};
    c.className = 'su-card d' + dep;
    c.innerHTML = '<b class="su-t">' + esc(ev.title) + '</b><p>' + boldNums(esc(t)) + '</p>' +
      (dep >= 1 && r.figures ? '<div class="su-kpi"><span>Le chiffre</span><b>' + esc(String(r.figures).replace(/\s*\([^)]*\)/g, '').split(/[.;:]/)[0]) + '</b></div>' : '') +
      (dep === 2 ? (lvl < 3 && ev.expert ? '<div class="su-ctx"><span>Pour comprendre</span>' + esc(shortText(ev.expert)) + '</div>' : '') + '<div class="su-pm"><i class="p">+ Avantages et inconvénients de chaque réponse</i><i class="p">+ Ce que chaque réponse a donné en vrai</i></div>' : '') +
      (dep >= 1 ? '<div class="su-turn">↻ Ce qui s\'est vraiment passé</div>' : '<div class="su-pills"><i>' + emoH('🏥') + ' ▲</i><i>' + emoH('🤝') + ' ▲</i><i class="neg">Déficit +2 Md€</i></div>');
  }
  function pick(sel, val){
    s.querySelectorAll(sel).forEach(function(x){ x.setAttribute('aria-checked', String(+x.getAttribute(sel === '.st-lv' ? 'data-lvl' : 'data-d') === val)); });
  }
  function sync(){ pick('.st-lv', lvl); pick('.st-md', dep);
    s.querySelector('#suLv').textContent = LV[lvl - 1][3]; s.querySelector('#suMd').textContent = MD[dep][4]; preview(); }
  s.querySelectorAll('.st-lv').forEach(function(b){ b.addEventListener('click', function(){ snd('tap'); vibe(6); lvl = +b.getAttribute('data-lvl'); sync(); }); });
  s.querySelectorAll('.st-md').forEach(function(b){ b.addEventListener('click', function(){ snd('tap'); vibe(6); dep = +b.getAttribute('data-d'); sync(); }); });
  sync();
  go.addEventListener('click', function(){
    snd('tap'); vibe(8);
    S = freshState(lvl); S.depth = dep; save();
    cloudReveal(function(){ hideScreen(); }, function(){ showNews(function(){ enterGame(true); }); });
  });
}
/* Le ciel de nuages (fermé) avec le titre au milieu. */
function cloudSky(titre, sous){
  var o = document.createElement('div'); o.id = 'cloudO'; o.setAttribute('aria-hidden', 'true');
  var h = '<i class="sky"></i>', n = 14;
  for(var i = 0; i < n; i++){
    var side = i % 2 ? 'r' : 'l', d = 1 + i % 3;                         /* d = plan : 1 loin, 3 proche */
    var w = 52 + d * 14 + (i * 7) % 16, off = -20 + (i * 5) % 14;
    h += '<i class="cl ' + side + ' d' + d + '" style="top:' + (-8 + i * 7.6) + '%;--w:' + w + '%;--in:' + (i * 38) + 'ms;--out:' + (d === 3 ? 1500 : d === 2 ? 2000 : 2500) + 'ms;--dl:' + (i % 4) * 90 + 'ms;' + (side === 'l' ? 'left:' : 'right:') + off + '%"></i>';
  }
  h += '<div class="cl-title"><span class="cl-compass">' + COMPASS + '</span><b>' + titre + '</b><em>' + sous + '</em></div>';
  o.innerHTML = h; return o;
}
/* Entrée dans le jeu : un ciel se referme (nuages qui arrivent des deux côtés, logo qui apparaît), puis les nuages s'écartent en profondeur
   pendant que la carte « descend » vers sa place ; l'interface arrive ensuite par étapes (haut, bas, le reste). */
function cloudReveal(under, after){
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm){ under(); document.body.classList.remove('prelaunch'); setTimeout(after, 250); return; }
  var o = cloudSky('2027', 'jeu politique');
  document.body.appendChild(o);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ o.classList.add('in'); }); });
  setTimeout(function(){ under(); }, 600);
  setTimeout(function(){ o.classList.add('open'); document.body.classList.add('descend'); }, 2100);
  setTimeout(function(){ document.body.classList.remove('prelaunch'); }, 2700);
  setTimeout(function(){ after(); }, 3500);
  setTimeout(function(){ o.remove(); document.body.classList.remove('descend'); }, 5000);
}
/* service d'actualités retiré : on passe directement au plateau (le guide s'insère ici au premier lancement) */
function showNews(after){ if(after) after(); }


/* Fin de l'écran de lancement : des nuages fermés (avec la seule boussole) attendent sous l'écran blanc,
   puis s'écartent sur le jeu, comme à l'entrée en partie.
   - Appli iPhone : l'écran de lancement est natif ; à sa fin l'appli appelle boussoleOuvrir().
   - Site : l'écran de lancement est #lanceO (index.html, animations CSS) ; on enchaîne quand il est fini
     quand l'animation est finie et que le jeu est complètement lancé. */
(function(){
  var lance = document.getElementById('lanceO');
  if(!window.BOUSSOLE_APP && !lance) return;
  var o = cloudSky('2027', 'Boussole France'), fait = false;
  o.classList.add('app', 'in');
  document.body.appendChild(o);
  window.boussoleOuvrir = function(){
    if(fait) return; fait = true;
    o.classList.add('open');
    setTimeout(function(){ o.remove(); }, 2800);
  };
  if(window.BOUSSOLE_APP){ setTimeout(window.boussoleOuvrir, 9000); return; }   /* secours si l'appli ne l'appelle pas */
  /* l'animation se joue en entier (environ 4 s), puis on attend que le jeu soit complètement lancé
     (page chargée, puis deux images calmes) avant d'ouvrir les nuages */
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var reste = Math.max(0, (rm ? 900 : 4100) - (Date.now() - (window.LANCE_T0 || Date.now())));
  function finir(){
    lance.classList.add('fin');                                   /* le blanc s'efface sur les nuages */
    setTimeout(function(){ lance.remove(); window.boussoleOuvrir(); }, 450);
  }
  function calme(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ setTimeout(finir, 250); }); }); }
  setTimeout(function(){
    if(document.readyState === 'complete') calme(); else window.addEventListener('load', calme, { once:true });
  }, reste);
})();
