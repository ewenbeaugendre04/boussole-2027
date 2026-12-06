/* Découverte du plateau au début d'une nouvelle partie : la caméra survole la France,
   Cap présente l'écran en quelques bulles, puis le joueur est invité à commencer la semaine. */
function boardTour(done){
  var steps = [
    { cam:[52, 28, 1.7], t:'Bienvenue sur votre plateau', p:'Voici la France. Chaque semaine, des situations tirées de faits réels apparaissent sur la carte. Vous pouvez la déplacer et zoomer du doigt.' },
    { cam:[30, 45, 1.5], t:'Les pastilles', p:'Une pastille sur la carte, c\'est une situation à trancher. Vos réponses ont des effets tout de suite, et parfois des semaines plus tard.' },
    { cam:[66, 66, 1.5], t:'Des effets partout', p:'Industrie, santé, climat, sécurité : vos décisions se voient sur le plateau, région par région.' },
    { cam:null, hl:'#hud', t:'Le budget et les jauges', p:'En haut : le déficit, la dette et six jauges. Chaque choix coûte ou rapporte, et fait bouger les jauges.' },
    { cam:null, hl:'#dayToken', t:'Votre planning', p:'Ce bouton ouvre le planning : une case par semaine jusqu\'au second tour de l\'élection présidentielle. Vous pourrez y revoir vos choix.' },
    { cam:null, hl:'#mainBtn', t:'À vous de jouer', p:'Rien ne démarre sans vous. Explorez la carte si vous voulez, puis touchez « Lancer la semaine » quand vous êtes prêt.' }
  ];
  var i = 0;
  document.body.classList.add('touring');
  function end(){
    document.querySelectorAll('.tour-hl').forEach(function(e){ e.classList.remove('tour-hl'); });
    document.body.classList.remove('touring'); S.tourDone = true; save(); camHome(900);
    setTimeout(done, 400);
  }
  function step(){
    document.querySelectorAll('.tour-hl').forEach(function(e){ e.classList.remove('tour-hl'); });
    if(i >= steps.length) return end();
    var s = steps[i], last = i === steps.length - 1;
    if(s.cam) camTo(s.cam[0], s.cam[1], s.cam[2], 1600); else camHome(1000);
    if(s.hl){ var el = document.querySelector(s.hl); if(el) el.classList.add('tour-hl'); }
    setTimeout(function(){
      var btns = last ? [{ l:'Compris', brass:true, go:end }] : [{ l:'Passer', go:end }, { l:'Suivant', brass:true, go:function(){ i++; step(); } }];
      if(!capSay(s.t, s.p, btns, [1, 2, 0, 3, 1, 2][i])){ i++; step(); }
    }, s.cam ? 900 : 300);
  }
  setTimeout(step, 400);
}
