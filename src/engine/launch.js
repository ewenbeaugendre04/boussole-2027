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
  var html = '<div class="logo">' + COMPASS + '<h1>Boussole<span>2027</span></h1></div>' +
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
  s.querySelector('#btnNew').addEventListener('click', function(){ snd('tap'); hideScreen(showIntro); });
}
function showIntro(){
  var pts = [['Le contexte', 'Une élection présidentielle approche. Ici, vous gouvernez une année et vous tranchez de vraies questions.'], ['Des infos neutres', 'Aucun parti, aucun candidat dans le jeu. Tous les programmes sont traités de la même façon.'], ['Vérifiées et à jour', 'Chiffres sourcés, relus et mis à jour avec l\'actualité.'], ['Ce que vous y gagnez', 'De la culture générale, et une idée claire de vos priorités.']];
  var html = '<div class="pic-intro">' + capImg('pic-cap', 1) + '<div class="g-bulle"><b>Bonjour, je suis Cap !</b><p>Je vous accompagne, et je repasse de temps en temps vous donner un coup de main.</p></div></div><h2 class="lvq" style="margin-top:10px">Avant de commencer</h2>' + pts.map(function(p){ return '<div class="intro-li"><i aria-hidden="true"></i><div><b>' + p[0] + '</b><span>' + p[1] + '</span></div></div>'; }).join('') + '<button class="btn brass pressable" id="btnIntro" style="margin-top:18px" data-autofocus>C\'est parti</button>';
  var s = screen(html, 'intro'); capAnimate(s);
  s.querySelector('#btnIntro').addEventListener('click', function(){ snd('tap'); hideScreen(showLevel); });
}
function showLevel(){
  var opts = [[1, 'De loin', 'Je découvre, explique-moi simplement.'], [2, 'Un peu', 'Je suis l\'actu de temps en temps.'], [3, 'De près', 'Donne-moi les détails et les vrais termes.']];
  var html = '<h2 class="lvq">La politique, vous suivez ça comment ?</h2><p class="muted" style="margin:0 0 4px;font-size:14px">On adapte les textes du jeu. Vous pourrez changer dans les réglages.</p>' +
    '<div class="depth"><label for="depthR"><b>Envie d\'en savoir plus ?</b></label><input type="range" id="depthR" min="0" max="2" step="1" value="1" aria-describedby="depthT"><div class="depth-l" aria-hidden="true"><span>L\'essentiel</span><span>Équilibré</span><span>Plus de culture</span></div><small id="depthT"></small></div>' +
    opts.map(function(o){ return '<button class="lvl pressable" data-lvl="' + o[0] + '"><span class="dots" aria-hidden="true">' + [1,2,3].map(function(k){ return '<i class="' + (k <= o[0] ? 'f' : '') + '" style="height:' + (8 + k * 6) + 'px"></i>'; }).join('') + '</span><span><b>' + o[1] + '</b><span>' + o[2] + '</span></span></button>'; }).join('');
  var s = screen(html, 'level');
  var DT = ['Textes très courts ; la situation réelle reste dans un menu déroulant.', 'Textes complets avec les informations essentielles.', 'Tout est détaillé : contexte, faits réels, chiffres et sources.'], dr = s.querySelector('#depthR'), dt = s.querySelector('#depthT');
  function dUp(){ dt.textContent = DT[+dr.value]; dr.style.setProperty('--p', (dr.value * 50) + '%'); } dr.addEventListener('input', dUp); dUp();
  s.querySelectorAll('.lvl').forEach(function(b){ b.addEventListener('click', function(){
    snd('tap'); vibe(8);
    S = freshState(+b.getAttribute('data-lvl')); S.depth = +s.querySelector('#depthR').value; save();
    hideScreen(function(){ showNews(function(){ enterGame(true); }); });
  }); });
}
/* service d'actualités retiré : on passe directement au plateau (le guide s'insère ici au premier lancement) */
function showNews(after){ if(after) after(); }

