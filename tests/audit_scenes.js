() => {
  const PEOPLE = /^(personnage|soignants|foule|manifestants|eleves|policiers|commissaire|pompiers|file_attente|personne|ouvriers|agriculteurs|famille|migrants|enseignants|medecins|juges|militaires|soldats|infirmiers)/;
  const BUILD = /^(immeuble|hopital|ecole|mairie|usine|usine_moderne|usine_fermee|supermarche|entrepot|gare|prison|tribunal|hemicycle|commissariat|musee|stade|ehpad|poste_frontiere|centrale_nucleaire|batiment_ue|ferme|boulangerie|pharmacie|bureau|banque|aeroport)/;
  const out = { sizes:{}, over:[], count:0 };
  const keep = PLACE_ON; PLACE_ON = true;
  const decor = sprItems();
  function scene(list, cx, cy, z, tag){
    $('fxl').innerHTML = ''; $('stayl').innerHTML = ''; $('labl').innerHTML = '';
    SCENE = { occ:[], labs:[], live:[] };
    const r = board.getBoundingClientRect(), u = RP(cx, cy), pp = U2P(u[0], u[1]), cyy = (90 + r.height - Math.max(FRAME.b, 90) - 110) / 2;
    const zz = clamp(z, 1, 3); let tx = r.width / 2 - pp[0] * zz, ty = cyy - pp[1] * zz;
    const cb = camBounds(zz); tx = clamp(tx, cb.x0, cb.x1); ty = clamp(ty, cb.y0, cb.y1); CAM = { z:zz, tx:tx, ty:ty };
    const els = [];
    list.forEach(fx => { if(!fx || !fx.obj) return; const res = spawnFx(fx, $('fxl'), {}); (res.els || []).forEach(el => { if(el._pos && el._pw) els.push({ obj:fx.obj, anim:fx.anim, el, l:el._pos[0]-el._pw/2, r:el._pos[0]+el._pw/2, t:el._pos[1]-el._ph, b:el._pos[1], pw:el._pw, ph:el._ph }); }); });
    els.forEach(e => { (out.sizes[e.obj] = out.sizes[e.obj] || []).push([Math.round(e.pw), Math.round(e.ph), Math.round(zz*10)/10]); out.count++; });
    const ov = (a, b) => { const w = Math.min(a.r, b.r) - Math.max(a.l, b.l), h = Math.min(a.b, b.b) - Math.max(a.t, b.t); if(w <= 0 || h <= 0) return 0; return (w * h) / Math.min(a.pw * a.ph, b.pw * b.ph); };
    for(let i = 0; i < els.length; i++){
      for(let j = i + 1; j < els.length; j++){
        const a = els[i], b = els[j]; if(a.obj === b.obj) continue;
        const k = ov(a, b); if(k < .12) continue;
        const pa = PEOPLE.test(a.obj), pb = PEOPLE.test(b.obj);
        if((pa && BUILD.test(b.obj)) || (pb && BUILD.test(a.obj)) || (pa && pb) || (pa || pb)) out.over.push(tag + ' ' + a.obj + '×' + b.obj + ' ' + Math.round(k*100) + '%');
      }
      if(PEOPLE.test(els[i].obj)){
        const a = els[i];
        decor.forEach(d => { if(/^(arbre|pin|sapin|champ|vigne|mt2|chaine|lac|rocher|plage|parasol|haie|foret)/.test(d.id)) return; const db = { l:d.x - d.w/2, r:d.x + d.w/2, t:d.y - d.h*.86, b:d.y + d.h*.14, pw:d.w, ph:d.h }; const k = ov(a, db); if(k > .45 && /^(maison|pavillon|immeuble|mas|chalet|ferme|eglise|cathedrale|tour|monument|hotel|capitole|usine|centrale|pylone|eolienne|chateau|gare|stade|hopital|ecole|mairie)/.test(d.id)) out.over.push(tag + ' ' + a.obj + '×décor:' + d.id + ' ' + Math.round(k*100) + '%'); });
      }
    }
  }
  DAYS.forEach((d, di) => arr(d.events).forEach(ev => { const c = evCamera(ev), z = eventZoom(ev, c.zoom);
    arr(ev.choices).forEach(ch => scene(arr(ev.fx).concat(arr(ch.fx)), c.x, c.y, z, 'S' + (di+1) + ' ' + ev.id.replace(/^v\d+_/,'') + '/' + ch.id)); }));
  PROGS.forEach(p => { const R = p.result; if(!R) return; const rg = REG[p.region] || null, pt = rg ? { x:num(rg.x), y:num(rg.y) } : parisXY();
    arr(R.outcomes).forEach(o => { const l = arr(o.fx).length ? o.fx : arr(R.fx); scene(l, pt.x, pt.y, crowdZoom(l, 2.4), 'prop ' + p.id + '/' + o.id); }); });
  $('fxl').innerHTML = ''; $('labl').innerHTML = ''; SCENE = { occ:[], labs:[], live:[] }; PLACE_ON = keep; camHome(0); restoreStays();
  return out;
}
