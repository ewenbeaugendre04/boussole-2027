'use strict';
/* =========================================================
   Guide de départ (présenté par « Cap », un coq mascotte (pas de personnage humain))
   + pages légales : conditions d'utilisation, confidentialité, publicité, mentions.
   Affiché une fois au premier lancement, puis accessible depuis le menu.
   ========================================================= */
var GUIDE_KEY = 'boussole27_guide_vu2';
var GUIDE = [
  ['Bienvenue dans 2027 : jeu politique', 'Gouvernez une année, tranchez de vraies questions. Ici, tout est neutre, sourcé et mis à jour avec l\'actualité. Résultat : de la culture générale, et une idée claire de vos priorités.'],
  ['Bonjour, je suis Cap !', 'Chaque semaine, des situations inspirées de faits réels arrivent sur la carte. À vous de décider : je vous guide, et je repasse de temps en temps.'],
  ['Vos décisions ont des effets', 'Budget, dette, emploi, pouvoir d\'achat, climat… Chaque choix fait bouger les jauges. Les vrais résultats arrivent parfois quelques semaines plus tard, comme dans la réalité.'],
  ['Découvrir vos orientations', 'Au fil des semaines, « Mon orientation » montre vos tendances, secteur par secteur. Le but : mieux comprendre les enjeux, pas vous dire pour qui voter.'],
  ['Contre l\'ingérence et les fausses informations', 'Aucun parti, aucun candidat, aucune publicité politique ne peut influencer le contenu. Chaque chiffre est sourcé, vérifié, et corrigé s\'il est faux. Toutes les propositions sont traitées de la même façon.'],
  ['Vos données restent chez vous', 'Pas de compte, pas de profil. Vos réponses ne quittent jamais votre appareil : elles ne sont ni envoyées, ni vendues, ni utilisées pour cibler qui que ce soit.']
];
var GUIDE_POSE = [null, 0, 3, 2, 1, 0];
function guideSeen(){ try{ return localStorage.getItem(GUIDE_KEY) === '1'; }catch(e){ return true; } }
/* Cap : 4 poses (sourire/salut, parle, yeux fermés, aile basse) enchaînées en douceur ; reste en place, seule la bulle change */
/* Cap : 4 poses fixes (0 salut, 1 parle, 2 yeux fermés, 3 aile basse) ; une pose par bulle, aucune animation */
var CAP_STEP = [1, 0, 3, 2, 1];
function capSrc(k){ return SPR_DIR + 'mascotte' + (k ? '_' + k : '') + '.png'; }
function capImg(cls, k){ return '<img class="' + cls + '" data-cap="1" width="640" height="547" src="' + capSrc(k || 0) + '" alt="Cap, le coq">'; }
/* guide : les 4 poses sont empilées dans un cadre de taille fixe ; seule la pose visible change (aucun saut de taille ni de position) */
function capStack(cls){ return '<div class="' + cls + ' capw" data-cap="1" role="img" aria-label="Cap, le coq">' + [0, 1, 2, 3].map(function(k){ return '<img width="640" height="547" alt="" src="' + capSrc(k) + '" data-pose="' + k + '">'; }).join('') + '</div>'; }
function capPose(root, k){ var im = root.querySelectorAll('[data-pose]'); for(var j = 0; j < im.length; j++) im[j].style.visibility = (+im[j].getAttribute('data-pose') === k) ? 'visible' : 'hidden'; }
function capAnimate(root){ [0, 1, 2, 3].forEach(function(k){ var p = new Image(); p.src = capSrc(k); }); }
function openGuide(after){
  var i = 0, o = document.createElement('div'); o.id = 'guideO'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Guide');
  o.innerHTML = '<div class="go-row">' + capStack('go-cap') + '<div class="g-bulle go-bulle" id="goB"></div></div>' +
    '<p class="g-legal" id="goL"></p><div class="g-dots" id="goD"></div><div class="g-btns" id="goBt"></div>';
  document.body.appendChild(o); capAnimate(o);
  function done(){ try{ localStorage.setItem(GUIDE_KEY, '1'); }catch(e){} o.classList.add('out'); setTimeout(function(){ o.remove(); }, 220); if(after) after(); }
  function draw(){
    var g = GUIDE[i], last = i === GUIDE.length - 1, b = o.querySelector('#goB');
    var cp = o.querySelector('[data-cap]'), ps = GUIDE_POSE[i]; cp.style.visibility = ps == null ? 'hidden' : 'visible'; if(ps != null) capPose(cp, ps);
    o.classList.toggle('nocap', ps == null);
    b.innerHTML = '<b>' + esc(g[0]) + '</b><p>' + esc(g[1]) + '</p>'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    o.querySelector('#goD').innerHTML = GUIDE.map(function(_, k){ return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('');
    o.querySelector('#goBt').innerHTML = (i ? '<button class="btn pressable" id="gPrev">Retour</button>' : '<button class="btn pressable" id="gSkip">Passer</button>') +
      '<button class="btn brass pressable" id="gNext">' + (last ? 'C\'est parti' : 'Suivant') + '</button>';
    o.querySelector('#goL').innerHTML = last ? 'En continuant, vous acceptez les <a href="#" id="gCgu">conditions d\'utilisation</a>.' : '';
    o.querySelector('#gNext').onclick = function(){ if(last) done(); else { i++; draw(); } };
    var p = o.querySelector('#gPrev'); if(p) p.onclick = function(){ i--; draw(); };
    var s = o.querySelector('#gSkip'); if(s) s.onclick = done;
    var l = o.querySelector('#gCgu'); if(l) l.onclick = function(e){ e.preventDefault(); o.style.display = 'none'; openLegal('cgu', function(){ o.style.display = ''; }); };
  }
  o.querySelector('.go-row').onclick = function(){ if(i < GUIDE.length - 1){ i++; draw(); } };
  var x0 = null; o.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, { passive:true });
  o.addEventListener('touchend', function(e){ if(x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if(dx < -40 && i < GUIDE.length - 1){ i++; draw(); } else if(dx > 40 && i){ i--; draw(); } }, { passive:true });
  draw();
}
var LEGAL = {
  cgu:['Conditions d\'utilisation', [
    '« 2027 : jeu politique » est un jeu pédagogique gratuit. Il simule des décisions publiques à partir de faits réels simplifiés ; ses résultats sont indicatifs et ne constituent ni un sondage, ni une consigne de vote, ni un conseil.',
    'Les chiffres (budget, dette, effets des mesures) sont des ordres de grandeur sourcés ou des estimations signalées comme telles. Ils peuvent comporter des erreurs : signalez-les, nous les corrigerons.',
    'Le dossier des candidats résume des positions publiques à une date donnée, sans jugement. Il ne remplace pas la lecture des programmes officiels.',
    'L\'application est fournie « en l\'état », sans garantie. Vous vous engagez à ne pas l\'utiliser pour diffuser de fausses informations ou détourner son contenu.',
    'L\'application peut afficher des publicités non politiques (voir « Publicité »). Ces conditions peuvent évoluer ; la date de mise à jour figure ci-dessous.']],
  conf:['Confidentialité', [
    'Aucune donnée personnelle n\'est collectée. Pas de compte, pas de profil, pas de traceur de mesure d\'audience.',
    'Votre partie (décisions, jauges, réglages) est enregistrée uniquement dans le stockage local de votre appareil. Elle n\'est jamais envoyée sur un serveur. Vous pouvez l\'effacer à tout moment depuis le menu ou en effaçant les données du site.',
    'Les polices et images sont hébergées avec l\'application : aucun appel à des services tiers pendant le jeu.',
    'Si des publicités sont ajoutées dans la version application, elles seront non ciblées sur vos réponses : vos choix politiques ne sont jamais transmis à une régie.']],
  pub:['Publicité', [
    'La version finale pourra afficher des publicités pour financer la gratuité, en dehors des écrans de décision.',
    'Aucune publicité politique, militante ou électorale n\'est acceptée. Les publicités ne dépendent jamais de vos réponses dans le jeu.',
    'Selon la réglementation (RGPD, directive ePrivacy), un éventuel ciblage publicitaire nécessiterait votre consentement explicite, que vous pourrez refuser sans perdre l\'accès au jeu.']],
  mentions:['À propos et mentions', [
    '2027 : jeu politique — projet indépendant, sans lien avec un parti, un candidat ou une administration.',
    'Code source public : github.com/ewenbeaugendre04/boussole-2027. Illustrations générées avec Recraft (IA), retouchées pour le jeu.',
    'Sources des chiffres : Insee, Cour des comptes, ministères, presse ; chaque événement cite les siennes.',
    'Éditeur, contact et hébergeur : à compléter avant publication sur les magasins d\'applications.']]
};
function openLegal(k, after){
  var L = LEGAL[k];
  var html = '<h2 class="ctitle">' + esc(L[0]) + '</h2>' + L[1].map(function(t){ return '<p class="legal-p">' + esc(t) + '</p>'; }).join('') +
    '<p class="muted" style="font-size:12px">Mise à jour : novembre 2026.</p><button class="btn wide brass pressable" data-close style="margin-top:10px">Fermer</button>';
  openCard(html, { label:L[0], onClose:function(){ if(after) after(); } });
}
(function(){
  var _menu = openMenu;
  openMenu = function(){
    _menu.apply(this, arguments);
    var ref = document.getElementById('mCand') || document.getElementById('mBudget'); if(!ref) return;
    var box = document.createElement('div'); box.className = 'm-legal';
    box.innerHTML = '<button class="btn wide pressable" id="mGuide">Revoir le guide</button>' +
      '<p class="m-links"><a href="#" data-lg="cgu">Conditions</a> · <a href="#" data-lg="conf">Confidentialité</a> · <a href="#" data-lg="pub">Publicité</a> · <a href="#" data-lg="mentions">À propos</a></p>';
    ref.parentNode.insertBefore(box, ref.nextSibling);
    box.querySelector('#mGuide').onclick = function(){ closeCard(true); openGuide(); };
    box.addEventListener('click', function(e){ var a = e.target.closest('[data-lg]'); if(a){ e.preventDefault(); closeCard(true); openLegal(a.getAttribute('data-lg')); } });
  };
})();

/* ---------- Cap repasse de temps en temps (une astuce par semaine choisie, une seule fois) ---------- */
var PIC_TIPS = {
  3: ['Une ancienne décision revient', 'Certaines situations rappellent un choix passé : ses effets se font sentir avec le temps, comme dans la réalité.'],
  4: ['Touchez les repères', 'Chaque pastille sur la carte est une situation. Touchez-la pour la lire, puis choisissez une réponse.'],
  5: ['Votre orientation', 'Le bouton « Mon orientation » résume vos tendances, secteur par secteur. C\'est un repère, pas une consigne de vote.'],
  12: ['Le budget', 'Chaque décision coûte ou rapporte. Surveillez le déficit et la dette en haut de l\'écran.'],
  17: ['Les candidats', 'Dans « Mon orientation », vous pouvez comparer vos choix aux positions publiées des candidats, avec le même calcul pour tous.'],
  24: ['Plus de culture ?', 'Dans les réglages, le curseur « Culture » règle la quantité d\'explications : partie rapide ou plus de détails.'],
  44: ['Bientôt le bilan', 'La fin de l\'année approche. Votre bilan montrera ce que vos choix ont changé, sans jugement.']
};
/* Cap prend la parole pour une nouveauté : titre, texte, boutons [{l, brass, go}] */
function capSay(title, text, btns, pose){
  if(typeof document === 'undefined' || document.getElementById('pic')) return false;
  var d = document.createElement('div'); d.id = 'pic'; d.setAttribute('role', 'status');
  d.innerHTML = capImg('pic-cap', pose == null ? 1 : pose) + '<div class="g-bulle"><b>' + esc(title) + '</b><p>' + esc(text) + '</p><div class="pic-btns">' +
    btns.map(function(b, i){ return '<button class="btn pressable' + (b.brass ? ' brass' : '') + '" data-i="' + i + '">' + esc(b.l) + '</button>'; }).join('') + '</div></div>';
  document.body.appendChild(d);
  d.querySelectorAll('button').forEach(function(el){ el.onclick = function(){ var b = btns[+el.getAttribute('data-i')]; d.classList.add('out'); setTimeout(function(){ d.remove(); }, 220); if(b.go) b.go(); }; });
  return true;
}
function picTip(){
  if(!S) return;
  var wk = (S.dayIdx || 0) + 1, t = PIC_TIPS[wk]; S.pics = S.pics || [];
  if(!t || S.pics.indexOf(wk) >= 0) return;
  if(capSay(t[0], t[1], [{ l:'Merci Cap' }], [1, 2, 0, 3][S.pics.length % 4])){ S.pics.push(wk); save(); }
}
