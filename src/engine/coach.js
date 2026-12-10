/* Première situation d'une nouvelle partie : Cap accompagne le joueur pas à pas (neutre : pas de bonne ou de mauvaise réponse). */
(function(){
  function on(){ return S && !S._preview && S.dayIdx === 0 && S.tourDone && !S.coachDone && !(S.decided && S.decided.length); }
  var bub = null;
  function say(html){
    hide(); bub = document.createElement('div'); bub.id = 'coach'; bub.setAttribute('role', 'status');
    bub.innerHTML = capImg('coach-cap', 1) + '<p>' + html + '</p>'; document.body.appendChild(bub);
  }
  function hide(){ if(bub){ var b = bub; bub = null; b.classList.add('out'); setTimeout(function(){ b.remove(); }, 250); } }
  /* 1. la scène : pas d'ouverture automatique, on explique quoi regarder puis quoi toucher */
  var _auto = autoOpen;
  autoOpen = function(ev){
    if(on()){ say('Voici votre <strong>première situation</strong>. Regardez ce qui se passe sur la carte, puis touchez <strong>« Répondre à la situation »</strong>.'); return; }
    return _auto.apply(this, arguments);
  };
  /* 2. la carte : un mode d'emploi en tête */
  var _open = openEvent;
  openEvent = function(ev){
    var r = _open.apply(this, arguments);
    if(on()){ hide();
      var ch = document.querySelector('#layer .card .choices');
      if(ch && !document.querySelector('#layer .coach-in')){
        var d = document.createElement('div'); d.className = 'coach-in';
        d.innerHTML = capImg('coach-cap', 2) + '<p><strong>Comment répondre :</strong> lisez la situation, touchez la réponse qui vous convient, puis <strong>validez</strong>. Il n\'y a ni bonne ni mauvaise réponse : seulement des effets.</p>';
        ch.parentNode.insertBefore(d, ch);
      }
    }
    return r;
  };
  /* 3. après la décision : on montre où regarder */
  var _decide = decide;
  decide = function(){
    var first = on(), r = _decide.apply(this, arguments);
    if(first){ S.coachDone = true; save(); hide();
      setTimeout(function(){ toast('<b>Première décision prise !</b>&nbsp;Regardez les jauges en haut : elles ont bougé. La situation suivante arrive.', 5600); }, 1600); }
    return r;
  };
})();
