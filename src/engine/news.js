/* Nouveautés : à la première ouverture après une mise à jour du contenu (GAME.updates), une petite carte les présente.
   Rien n'est envoyé : la dernière version vue est gardée sur l'appareil. */
(function(){
  var NEWS = arr(G.updates), KEY = 'boussole27_news'; if(!NEWS.length) return;
  var last = NEWS[0], tries = 0;
  function show(){
    var seen = fetchStore(KEY);
    if(seen && seen.id === last.id) return;
    if(!S || document.querySelector('.card') || RUN.busy || document.body.classList.contains('touring') || document.body.classList.contains('prelaunch')){ if(++tries < 20) setTimeout(show, 7000); return; }
    store(KEY, { id:last.id });
    if(!seen) return; /* premier lancement : pas de « nouveautés », tout est nouveau */
    openCard('<div class="defi-k">Nouveautés</div><h2 class="ctitle">' + esc(last.title) + '</h2><ul class="news-l">' + arr(last.items).map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><button class="btn wide brass pressable" data-close data-autofocus>Jouer</button>', { label:'Nouveautés', cls:'news-card' });
  }
  setTimeout(show, 4000);
})();
