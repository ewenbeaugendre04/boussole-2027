'use strict';
/* =========================================================
   Candidats : proximité indicative, fiches neutres
   (données : data/candidats.js ; tout est local)
   ========================================================= */
var CAND = (typeof CANDIDATS !== 'undefined' && CANDIDATS) ? CANDIDATS : null;
var CAND_ICO = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 21c1-4.5 4.4-6.5 8-6.5s7 2 8 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function candById(id){ return CAND ? CAND.liste.filter(function(c){ return c.id === id; })[0] : null; }
function candNote(){ return '<p class="cd-note">' + esc(CAND.avertissement) + ' Mise à jour : ' + esc(candDate(CAND.maj)) + '.</p>'; }
function candDate(d){ var p = String(d || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : d; }
/* Position du candidat sur un axe, pour un secteur donné (le secteur prime sur l'axe général). */
function candVal(c, sector, k){
  if(sector && CAND.secteur_axe[sector] === k && c.secteurs[sector]) return c.secteurs[sector].v;
  return c.axes[k] ? c.axes[k].v : null;
}
/* Écart entre vos choix et un candidat (0 = identique, 4 = opposé). Même calcul pour tous (12/12/2026) :
   - chaque secteur compte autant que les autres, quel que soit le nombre de situations jouées dedans ;
   - dans un secteur, chaque décision compte autant (moyenne de vos choix, chacun ramené entre -2 et +2) ;
   - un secteur où vous n'avez fait qu'un choix pèse moins qu'un secteur bien renseigné (poids n / (n + 2)) : un seul choix ne bouleverse plus tout ;
   - les mesures que le candidat défend aussi rapprochent d'au plus 20 %, et de moins en moins vite. */
function candDist(c, ax, sector){
  var s = 0, w = 0, n = 0;
  var term = function(a, v){ if(!a || !a.n || v == null) return; var q = a.n / (a.n + 2); s += q * Math.abs(a.s / a.n - v); w += q; n++; };
  if(!sector && ax && ax.__per){
    Object.keys(ax.__per).forEach(function(sec){ var k = CAND.secteur_axe[sec]; if(!k) return; term(ax.__per[sec].ax[k], candVal(c, sec, k)); });
  } else {
    AXK.forEach(function(k){ var a = ax[k]; if(!a || !a.n) return; if(sector && CAND.secteur_axe[sector] === k && !c.secteurs[sector]) return; term(a, candVal(c, sector, k)); });
  }
  if(!w) return null;
  /* accord sur les mesures DÉJÀ PRÉSENTÉES au joueur (situations jouées, propositions déjà offertes) que le candidat défend :
     même réponse ou proposition adoptée = accord ; autre réponse = désaccord ; proposition offerte mais non adoptée = demi-désaccord
     (on ne peut pas tout adopter). Rapproche ou éloigne d'au plus 20 %, d'autant moins qu'il y a peu de mesures. */
  var mm = candMesures(c), k = mm.k, ok = mm.ok;
  var d = s / w; if(k) d = clamp(d * (1 - .4 * (mm.score - .5) * k / (k + 2)), 0, 4);
  return { d:d, n:n, ok:ok, k:k };
}
/* proximité affichée sur 5 (5 = mêmes positions que vous) */
function candNote10(d){ return (Math.round((5 - d * 1.25) * 10) / 10).toString().replace('.', ','); }   /* note sur 5 */
function candMesures(c){
  var off = {}; arr(G.days).slice(0, (S.dayIdx || 0) + 1).forEach(function(d){ arr(d.offer).forEach(function(id){ off[id] = 1; }); });
  var k = 0, ok = 0, pts = 0;
  Object.keys(CAND.matrice).forEach(function(key){
    if(CAND.matrice[key].indexOf(c.id) < 0) return;
    if(key.indexOf('prog:') === 0){ var id = key.slice(5), on = S.applied && S.applied[id] && (typeof progStatus !== 'function' || progStatus(id) !== 'abandon');
      if(on){ k++; ok++; pts += 1; } else if(off[id]){ k++; pts += .25; } return; }
    var ev = key.split('.')[0], ch = key.split('.')[1], mine = S.decided && S.decided[ev];
    if(!mine) return; k++; if(String(mine).split('+').indexOf(ch) >= 0){ ok++; pts += 1; }
  });
  return { k:k, ok:ok, score:k ? pts / k : .5 };
}
function myMeasures(){
  var out = [];
  Object.keys(S.applied || {}).forEach(function(id){ if(typeof progStatus !== 'function' || progStatus(id) !== 'abandon') out.push('prog:' + id); });
  Object.keys(S.decided || {}).forEach(function(id){ String(S.decided[id] || '').split('+').forEach(function(ch){ if(ch) out.push(id + '.' + ch); }); });
  return out;
}
function candProches(ax, sector, max){
  /* Équité : (1) même base de comparaison : on écarte les candidats dont les positions connues couvrent moins de 60 % des axes comparables ;
     (2) aucun départage arbitraire : tous les candidats à égalité (écart < 0,05) avec le dernier de la liste y figurent ; (3) ordre alphabétique en cas d'égalité. */
  var all = CAND.liste.map(function(c){ var r = candDist(c, ax, sector); return r ? { c:c, d:r.d, n:r.n, ok:r.ok, k:r.k } : null; }).filter(Boolean);
  if(!all.length) return [];
  var top = Math.max.apply(null, all.map(function(r){ return r.n; })), min = Math.max(1, Math.ceil(top * .6));
  var l = all.filter(function(r){ return r.n >= min; }).sort(function(a, b){ return a.d - b.d || a.c.nom.localeCompare(b.c.nom, 'fr'); });
  max = max || 5; if(l.length <= max) return l;
  var lim = l[max - 1].d + .05;
  return l.filter(function(r, i){ return i < max || r.d <= lim; });
}
function candProxText(d){ var n = 5 - d * 1.25; return n >= 4.25 ? 'très proche' : n >= 3.5 ? 'proche' : n >= 2.5 ? 'assez éloigné' : 'éloigné'; }
function candListHtml(list){
  if(!list.length) return '<p class="muted">Pas encore assez de choix, ou pas de position connue des candidats ici.</p>';
  return '<ul class="cd-list">' + list.map(function(r){
    return '<li><button class="cd-row pressable" data-cand="' + esc(r.c.id) + '"><b>' + esc(r.c.nom) + '</b><small>' + esc(candProxText(r.d)) + ' · <b class="cd-n10">' + candNote10(r.d) + ' / 5</b> · ' + r.n + ' point' + (r.n > 1 ? 's' : '') + ' comparé' + (r.n > 1 ? 's' : '') + (r.k ? ' · ' + r.ok + ' mesure' + (r.ok > 1 ? 's' : '') + ' en commun sur ' + r.k + ' déjà présentée' + (r.k > 1 ? 's' : '') : '') + '</small></button></li>';
  }).join('') + '</ul>';
}
function candBindRows(card){
  card.addEventListener('click', function(e){
    var b = e.target.closest('[data-cand]'); if(b){ closeCard(true); openCandFiche(b.getAttribute('data-cand')); }
    if(e.target.closest('[data-cand-all]')){ closeCard(true); openCandidats(); }
  });
}
function openCandSecteur(sector){
  var o = orientation(), d = o.per[sector];
  var html = '<h2 class="ctitle" style="margin-top:2px">' + esc(sectorLabel(sector)) + ' : candidats proches</h2>' +
    '<p class="muted" style="margin:0 0 8px">Comparaison entre vos choix sur ce secteur et les positions publiées des candidats.</p>' +
    candListHtml(d ? candProches(d.ax, sector, 5) : []) + candNote() +
    '<button class="btn wide pressable" data-cand-all>Voir toutes les fiches candidats</button>';
  candBindRows(openCard(html, { label:'Candidats proches' }));
}
function openCandGlobal(){
  var o = orientation();
  var html = '<h2 class="ctitle" style="margin-top:2px">Candidats proches de vos choix</h2>' +
    '<p class="muted" style="margin:0 0 8px">Tous les candidats comparables, du plus proche au plus éloigné, note sur 5 (5 = mêmes positions que vous).</p>' + ((o.count.choices + o.count.progs) < 10 ? '<p class="cd-note"><b>Classement provisoire</b> : moins de 10 décisions, il bougera encore beaucoup.</p>' : '') +
    (function(){ var L = candProches(Object.assign({ __per:o.per }, o.glob), null, 99), ids = L.map(function(r){ return r.c.id; }), rest = CAND.liste.filter(function(c){ return ids.indexOf(c.id) < 0; }).map(function(c){ return c.nom; }).sort(function(a, b){ return a.localeCompare(b, 'fr'); });
      return candListHtml(L) + (L.length && rest.length ? '<p class="cd-note">Pas encore comparables (trop peu de positions connues sur les secteurs où vous avez joué) : ' + esc(rest.join(', ')) + '.</p>' : ''); })() + '<p class="cd-note">Calcul identique pour tous : chaque secteur compte autant, chaque décision compte autant dans son secteur, et un secteur où vous n\'avez fait qu\'un choix pèse moins (un seul choix ne bouleverse pas tout). Seules comptent les situations déjà jouées et les propositions déjà présentées : celles que le candidat défend et que vous avez choisies rapprochent, les autres éloignent, d\'au plus 20 %. Ni sondages ni notoriété. Les égalités sont toutes affichées, par ordre alphabétique.</p>' + candNote() +
    '<button class="btn wide pressable" data-cand-all>Voir toutes les fiches candidats</button>';
  candBindRows(openCard(html, { label:'Candidats proches' }));
}
/* votre position (moyenne de vos choix) sur le même axe, à côté de celle du candidat */
function myLean(a){ return a && a.n ? a.s / a.n : null; }
function candTrack(label, ax, p, me){
  var v = p ? p.v : null, pct = v == null ? 50 : 50 + v / 2 * 50;
  var meK = me == null ? '' : '<span class="knob me" title="Vous" style="left:' + F(50 + clamp(me, -2, 2) / 2 * 50) + '%"></span>';
  return '<div class="axis"><div class="an">' + esc(label) + (p ? '<small>' + esc(p.note) + (p.url ? ' <a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">source</a>' : '') + '</small>' : '<small>position non connue</small>') + '</div>' +
    '<div class="track sm cd-track" role="img" aria-label="' + esc(label + ' : ' + (v == null ? 'non connue' : v)) + '"><span class="knob' + (v == null ? ' none' : '') + '" style="left:' + F(pct) + '%"></span>' + meK + '</div>' +
    '<div class="ends"><span>' + esc(ax.neg || '') + '</span><span>' + esc(ax.pos || '') + '</span></div></div>';
}
function openCandFiche(id){
  var c = candById(id); if(!c) return;
  var src = CAND.sources;
  var sects = arr(G.sectors).filter(function(s){ return c.secteurs[s.id]; });
  var OR = typeof orientation === 'function' && S ? orientation() : { glob:{}, per:{} };
  var html = '<h2 class="ctitle" style="margin-top:2px">' + esc(c.nom) + '</h2>' +
    '<div class="meta">' + esc(c.parti) + ' · ' + (c.statut === 'declare' ? 'candidature déclarée' : c.statut === 'retire' ? 'a renoncé à se présenter' : 'candidature pressentie') + '</div>' +
    '<p class="cd-orig">Contenu tiré du ' + esc(CAND.origine[c.programme_origine] || '') + '.' +
    (c.sondage ? ' Baromètre du 18/11/2026 : ' + esc(c.sondage[0] === c.sondage[1] ? c.sondage[0] + ' %' : c.sondage[0] + ' à ' + c.sondage[1] + ' %') + '.' : '') + '</p>' +
    (function(){ var r = OR.per && Object.keys(OR.per).length ? candDist(c, Object.assign({ __per:OR.per }, OR.glob), null) : null; return r ? '<p class="cd-score">Proximité avec vos choix : <b>' + candNote10(r.d) + ' / 5</b> <small>(' + r.n + ' secteur' + (r.n > 1 ? 's' : '') + ' comparé' + (r.n > 1 ? 's' : '') + ')</small></p>' : ''; })() + '<div class="sec-h">Idées clés</div><ul class="cd-idees">' + c.idees.map(function(i){ return '<li>' + esc(i.texte) + ' <small>(' + esc(i.secteur_dossier) + ')</small></li>'; }).join('') + '</ul>' +
    '<div class="sec-h">Sur les axes du jeu</div><p class="cd-leg"><i class="knob"></i> ' + esc(c.nom) + ' <i class="knob me"></i> Vous (vos choix)</p>' + AXK.map(function(k){ return candTrack(axName(k), AXES[k] || {}, c.axes[k], myLean(OR.glob[k])); }).join('') +
    (sects.length ? '<div class="sec-h">Par secteur</div>' + sects.map(function(s){ var k = CAND.secteur_axe[s.id]; return candTrack(s.label + ' · ' + axName(k), AXES[k] || {}, c.secteurs[s.id], myLean(OR.per[s.id] && OR.per[s.id].ax[k])); }).join('') : '') +
    '<div class="sec-h">Sources</div><p class="cd-src">' + esc(src.dossier) + (c.sondage ? '<br>' + esc(src.ifop) : '') + '</p>' + candNote() +
    '<button class="btn wide pressable" data-cand-all>Toutes les fiches</button>';
  candBindRows(openCard(html, { label:'Fiche candidat' }));
}
function openCandidats(){
  function row(c){ return '<li><button class="cd-row pressable" data-cand="' + esc(c.id) + '"><b>' + esc(c.nom) + '</b><small>' + esc(c.parti) + (c.statut === 'declare' ? '' : c.statut === 'retire' ? ' · retiré' : ' · pressenti') + '</small></button></li>'; }
  var html = '<h2 class="ctitle" style="margin-top:2px">Candidats</h2>' +
    '<p class="muted" style="margin:0 0 8px;font-size:13.5px">Tous les candidats sont présentés de la même façon : même ordre alphabétique, mêmes rubriques, mêmes sources.</p>' +
    '<ul class="cd-list">' + CAND.liste.slice().sort(function(a, b){ var n = function(c){ return c.nom.split(' ').pop().toLowerCase(); }; return n(a).localeCompare(n(b), 'fr'); }).map(row).join('') + '</ul>' +
    candNote();
  candBindRows(openCard(html, { label:'Candidats' }));
}
/* ---------- Branchements discrets ---------- */
function candHook(){
  if(!CAND || typeof openMenu !== 'function') return;
  var _candOrient = openOrientation;
  openOrientation = function(){
    _candOrient.apply(this, arguments);
    document.querySelectorAll('.sect[data-sec]').forEach(function(el){
      var h = el.querySelector('h4'); if(!h) return;
      var b = document.createElement('button');
      b.className = 'cd-ico pressable'; b.setAttribute('aria-label', 'Candidats proches sur ce secteur'); b.title = 'Candidats proches';
      b.innerHTML = CAND_ICO; b.setAttribute('data-csec', el.getAttribute('data-sec'));
      h.appendChild(b);
    });
    var cb0 = document.querySelector('.card .cbody');
    if(cb0 && !cb0.querySelector('#oCand')){ var ob = document.createElement('button'); ob.id = 'oCand'; ob.className = 'cd-link pressable'; ob.innerHTML = CAND_ICO + '<span>Candidats : proches de vos choix et dossier complet</span>'; cb0.insertBefore(ob, cb0.children[1] || null); ob.addEventListener('click', function(e){ e.stopPropagation(); closeCard(true); var o = orientation(); if(AXK.some(function(k){ return o.glob[k].n; })) openCandGlobal(); else openCandidats(); }); }
    var body = document.querySelector('.card .cbody');
    if(body) body.addEventListener('click', function(e){ var b = e.target.closest('[data-csec]'); if(b){ e.stopPropagation(); var s = b.getAttribute('data-csec'); closeCard(true); openCandSecteur(s); } });
  };
  var _candMenu = openMenu;
  openMenu = function(){
    _candMenu.apply(this, arguments);
    var ref = document.getElementById('mBudget'); if(!ref) return;
    var b = document.createElement('button');
    b.className = 'btn wide pressable'; b.id = 'mCand'; b.textContent = 'Dossier candidats';
    ref.parentNode.insertBefore(b, ref.nextSibling);
    b.addEventListener('click', function(){ closeCard(true); openCandidats(); });
  };
  var _candRecap = showRecap;
  showRecap = function(){
    _candRecap.apply(this, arguments);
    var body = document.querySelector('.card.recap .cbody'); if(!body) return;
    var o = orientation(), any = AXK.some(function(k){ return o.glob[k].n; });
    var box = document.createElement('div'); box.className = 'cd-recap';
    box.innerHTML = '<div class="rc-sec">Où vous vous situez depuis le début</div>' + AXK.map(function(k){ return axisRow(k, o.glob[k]); }).join('') +
      (any ? '<button class="cd-link pressable" data-cglob>' + CAND_ICO + '<span>Voir les candidats proches de vos choix</span></button>' : '');
    var last = body.lastElementChild; body.insertBefore(box, last);
    box.addEventListener('click', function(e){ if(e.target.closest('[data-cglob]')){ closeCard(true); openCandGlobal(); } });
  };
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', candHook); else setTimeout(candHook, 0);
