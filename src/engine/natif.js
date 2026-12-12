/* Pont avec l'appli iPhone (rien ne se passe dans un navigateur) :
   - retour haptique : léger à chaque bouton, plus marqué sur une décision, « succès » sur une étoile ;
   - musique d'ambiance jouée par l'appli (elle se mêle à la musique du téléphone et respecte le mode silencieux) ;
   - état pour le widget de l'écran d'accueil (semaine, flamme, défi du jour fait ou non). Tout reste sur le téléphone. */
function natif(type, data){
  try{ var h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.boussole; if(h) h.postMessage({ type:type, data:data }); }catch(e){}
}
var IN_APP = !!window.BOUSSOLE_APP;
if(IN_APP && !PREF.appV){ PREF.appV = 1; PREF.vib = true; PREF.music = true; savePrefs(); }   /* dans l'appli : vibrations et musique activées au départ */
function haptic(k){ if(IN_APP && PREF.vib) natif('haptique', k || 'leger'); }
/* un petit retour à chaque bouton touché, pas plus d'un toutes les 60 ms */
(function(){ var last = 0;
  document.addEventListener('pointerdown', function(e){
    if(!IN_APP || !PREF.vib) return;
    if(!e.target.closest('button, .pressable, [role="button"], a.btn')) return;
    var t = Date.now(); if(t - last < 60) return; last = t; natif('haptique', 'selection');
  }, true);
})();
function musicSync(){ if(IN_APP) natif('musique', !!PREF.music); }
/* état pour le widget, envoyé au plus toutes les 3 s */
var NAT_T = 0;
function widgetSync(){
  if(!IN_APP || !S) return; clearTimeout(NAT_T);
  NAT_T = setTimeout(function(){
    var o = typeof defiData === 'function' ? defiData() : null;
    natif('etat', { semaine:(S.dayIdx || 0) + 1, flamme:o ? defiStreak(o) : 0, defiFait:!!(o && o.days[dKey()]),
      titre:(G.days[S.dayIdx] && G.days[S.dayIdx].title) || '' });
  }, 3000);
}
if(IN_APP){ setTimeout(musicSync, 1500); setTimeout(widgetSync, 2500); }
