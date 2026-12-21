/* ============================================================================
   Scenes 07–13: the investigation → the ambush → the stash → the confession →
   the first mission (market at dawn) → "be patient… now!" → the haul
   Times written as numbers come from the voice envelope where speech-to-text
   squeezed several words together (noted next to each one).
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];
const WAEL_HEAD = [C.skinW, '#1E1612'], DRV_HEAD = [C.skinD, '#57524D'];
const flipX = m => `<g transform="scale(-1,1)">${m}</g>`;   // mirror a drawing that faces right
/* three wooden huts at dawn in the fog — the market before it opens (s12, s13) */
function marketDawn(g, seed = 1) {
  sky(g, 'dawn'); G(g, skyline(21 + seed, 760, '#8090A8', '#FFE9B0', .55));
  fogLayer(g, 700, .9);
  ground(g, 870, '#6E7686', '#8A93A4');
  G(g, `${hut(520, 870, .95)}${hut(960, 860, 1.08, '#6E4B2E')}${hut(1400, 870, .95)}
    ${crates(230, 900, '#A0773F', '#C95A3A')}${crates(1690, 905, '#8E6A38', '#E09A3A')}${crates(1180, 925, '#9A7240', '#7DA34A')}`);
  const f1 = N(G(g, `<rect x="-400" y="560" width="${W + 800}" height="380" fill="url(#FOG)" opacity=".85" filter="url(#SOFT)"/>`)); f1.on((t, v) => { v.x = Math.sin(t * .12) * 140; });
  const f2 = N(G(g, `<rect x="-400" y="760" width="${W + 800}" height="300" fill="url(#FOG)" opacity=".7" filter="url(#SOFT)"/>`)); f2.on((t, v) => { v.x = -Math.sin(t * .09 + 1) * 180; });
  return { f1, f2 };
}

/* -------------------------------------------------------------- S07 · THE POOR MAN WITH NO RECORD */
BUILDERS.push(function s07() {
  const q = (k, n = 1, f) => cue('s07', k, n, f), t0 = seg('s07').start - .2, END = seg('s08').start + .2;
  const sc = scene('s07', t0, END), H7 = hud(sc), tRide = q('يبقى') - .25, tBoard = q('خدوا') - .3, top = sc.topLayer();
  // --- A: the idea
  const A = lay(sc, t0, tRide, 0, .3);
  officeSet(sc, A.g);
  const wa = actor(A.g, CAST.wael(), 960, 1010, .95); deskFront(A.g, 960, 800);
  const tIdea = q('لقاها');
  const halo = N(S(A.g, 'circle', { cx: 960, cy: 330, r: 230, fill: 'url(#GLOW)' })); halo.k(0, { o: 0 }).k(tIdea, { o: 0 }).k(tIdea + .3, { o: 1 }, 'o').pulse(tIdea + .3, tRide, .06, 1.1);
  Icon(A.g, 'bulb', 960, 330, 130, C.sodium, { fill: '#2A2410', stroke: C.gold, r: 72 }, 8).pop(tIdea - .1, .5);
  sfx('ding', tIdea, .7);
  mouthCtl(wa, [[0, 'N'], [tIdea, 'S']]); wa.P('brows').k(tIdea, { y: 0 }).k(tIdea + .2, { y: -8 }, 'back'); wa.P('eyes').blinks([], 3.8, .4);
  T('فرصته!', { x: 960, y: 175, size: 66, w: 900, c: C.amber, parent: A.d }).up(q('فرصته'), .45, 14);
  const bs = pill(`${ic('money', C.night, 40, 9)} بيع وشرا`, C.cream, { x: 1440, y: 500, size: 44, parent: A.d }); bs.pop(q('بيع') - .25, .4);
  const bx = crossAt(top, 1440, 500, 150, q('وشراء') + .1, C.red, 16); bx.k(tRide, { o: 1 }).k(tRide + .3, { o: 0 });
  // --- B: ride along with the driver; the taxi slows down in front of the house
  const B = lay(sc, tRide, tBoard, .3, .35);
  sky(B.g, 'night'); G(B.g, skyline(31, 760, '#111930', C.sodium, .75));
  const tStop = q('عين') + .3, dec = 1.0, V = 900;
  const dist = t => { const a = Math.min(t, tStop - dec) - t0; let d = V * a; if (t > tStop - dec) { const u = Math.min(t - (tStop - dec), dec); d += V * (u - u * u / (2 * dec)); } return d; };
  const D0 = dist(tStop);
  const bld = place(B.g, apartmentM(0, 0, .7), 1500, 760, .62); bld.on((t, v) => { v.x = (D0 - dist(t)) * .55 / .62; });
  G(B.g, `<rect x="-200" y="760" width="${W + 400}" height="500" fill="#141A2C"/><rect x="-200" y="760" width="${W + 400}" height="10" fill="#232B45"/>`);
  const lanes = G(B.g, Array.from({ length: 16 }, (_, i) => `<rect x="${i * 200 - 200}" y="1000" width="110" height="14" rx="6" fill="#E8E2D2" opacity=".6"/>`).join(''));
  N(lanes).on((t, v) => { v.x = -(dist(t) % 200); });
  const cab = actor(B.g, taxi({ drv: DRV_HEAD, pas: WAEL_HEAD }), 880, 980, 1.15);
  cab.on((t, v) => { v.y += Math.sin(t * 9) * 2 * clamp((tStop - t) / dec); });
  for (const k of ['wheelB', 'wheelF']) cab.P(k).on((t, v) => { v.r = dist(t) / (2 * Math.PI * 40) * 360; });
  sfx('engine', tRide - .2, .45);
  const look = pill(`${ic('eye', C.night, 42, 10)} يعاين`, C.amber, { x: 1500, y: 240, size: 50, parent: B.d }); look.pop(q('عين') - .1, .45); sfx('pop', q('عين'), .5);
  // --- C: the case board
  const Cb = lay(sc, tBoard, null, .35);
  corkBoard(Cb.g, 960, 540, 2700, 1500);
  const hz = q('التحريات');
  const hdr = pill(`${ic('search', C.night, 38, 11)} التحريات`, C.amber, { x: 960, y: 84, parent: H7 }); hdr.pop(hz, .45); sfx('pop', hz, .5);
  const house = place(Cb.g, polaroid(`<rect x="-150" y="-130" width="300" height="260" fill="#2C3E66"/><g transform="translate(-170,-120) scale(.36)">${apartmentM(470, 700, .5)}</g>`, 300, 260), 540, 420, 1);
  house.k(0, { r: -4 }).pop(q('عنوان') - .1, .5, .5); sfx('click', q('عنوان'), .6);
  N(G(Cb.g, `<circle cx="540" cy="282" r="13" fill="${C.red}"/>`)).fadeIn(q('عنوان') + .3, .12);
  note(`${ic('house', C.night, 36, 10)} العنوان`, 540, 650, { size: 38, rot: 2, parent: Cb.d }).up(q('البيت') - .05, .4, 10);
  const lens = Icon(Cb.g, 'search', 0, 0, 170, C.cream, null, 9);
  lens.k(0, { o: 0 }).k(hz - .1, { o: 0, x: 380, y: 300 }).k(hz + .2, { o: 1 }).k(hz + 1.3, { x: 1500, y: 520 }, 'sine').k(hz + 1.6, { o: 0 });
  sfx('whoosh', hz + .2, .35);
  const tSur = q('المفاجأة'), sur = T('المفاجأة التانية…', { x: 960, y: 970, size: 56, w: 900, c: C.cream, bg: 'rgba(11,16,32,.85)', pad: '8px 34px', rad: 16, parent: H7 });
  sur.up(tSur - .1, .45, 14).k(q('صاحب') - .1, { o: 1 }).k(q('صاحب') + .2, { o: 0 }); sfx('riser', tSur - 1.0, .45); sfx('hit', q('التانية'), .5);
  const man = place(Cb.g, polaroid(`<circle cx="0" cy="-30" r="190" fill="url(#GLOW)" opacity=".6"/><g transform="translate(0,285) scale(.74)">${CAST.poor()}</g>`, 300, 300), 1340, 410, 1);
  man.k(0, { r: 3 }).pop(q('صاحب'), .5, .5); sfx('click', q('صاحب'), .6);
  N(G(Cb.g, `<circle cx="1340" cy="252" r="13" fill="${C.red}"/>`)).fadeIn(q('صاحب') + .3, .12);
  yarn(Cb.g, 540, 282, 1340, 252, q('البيت', 2), .7);
  note('صاحب البيت', 1340, 625, { size: 36, rot: -2, parent: Cb.d }).up(q('البيت', 2), .4, 10);
  const tags = [['راجل غلبان', 'غلبان', 920, 760, -3], ['في حاله', 'حاله', 1560, 760, 3]];
  tags.forEach(([txt, key, x, y, r]) => { note(txt, x, y, { size: 42, rot: r, bgc: '#FFE58A', pin: C.green, parent: Cb.d }).pop(q(key) - .15, .45, .6); sfx('pop', q(key), .5); });
  const kidsSvg = `<svg width="190" height="96" viewBox="-170 -250 340 260" style="display:block;margin:4px auto 0">${[-110, 0, 110].map((x, i) => `<g transform="translate(${x},0) scale(${[.85, 1, .75][i]})">${kid(['#3A4A68', '#6E4A6E', '#4E7A5A'][i])}</g>`).join('')}</svg>`;
  note(`بيربّي عياله${kidsSvg}`, 1240, 920, { size: 40, rot: 2, bgc: '#FFE58A', pin: C.green, parent: Cb.d }).pop(q('بيربي') - .15, .45, .6); sfx('pop', q('بيربي'), .5);
  const tNo = q('سوابق');
  stamp('بلا سوابق', 760, 900, tNo - .15, C.green, -9, 76);
  sc.camera.k(t0, focus(1.04, 960, 560)).k(tIdea, focus(1.1, 960, 480), 'io').k(tRide - .1, focus(1.0, 960, 540), 'io')
    .k(tBoard, focus(1.0, 960, 540)).k(tBoard + 1.2, focus(1.1, 700, 470), 'io').k(q('صاحب') - .3, focus(1.1, 700, 470), 'sine')
    .k(q('صاحب') + .3, focus(1.1, 1200, 520), 'io').k(tNo - .4, focus(1.04, 1060, 620), 'io').k(END, focus(1.0, 960, 560), 'sine');
});

/* -------------------------------------------------------------- S08 · THE AMBUSH AT DAWN */
BUILDERS.push(function s08() {
  const q = (k, n = 1, f) => cue('s08', k, n, f), t0 = seg('s08').start - .2, END = seg('s09').start + .2;
  const sc = scene('s08', t0, END), H8 = hud(sc), tDawn = q('وفعلا') - .3;
  // --- A: the decision — a prosecutor's warrant
  const A = lay(sc, t0, tDawn, 0, .35);
  G(A.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#4A321F"/>
    ${Array.from({ length: 18 }, (_, i) => `<path d="M -200 ${i * 70 - 40} Q 900 ${i * 70 + (i % 3) * 12 - 30} 2120 ${i * 70 - 50}" stroke="#3E2918" stroke-width="5" fill="none" opacity=".7"/>`).join('')}
    <circle cx="700" cy="300" r="760" fill="url(#GLOW)" opacity=".55"/>`);
  const ch = pill(`${ic('group', C.night, 40, 9)} القيادات قررت`, C.amber, { x: 960, y: 96, parent: H8 }); ch.pop(q('القيادات'), .45); sfx('pop', q('القيادات'), .5);
  ch.k(tDawn - .3, { o: 1 }).k(tDawn, { o: 0 });
  const chiefs = [WAEL_O, { skin: C.skinD, hair: 'short', hairCol: '#1E1A17', stub: true, brow: 'hard', thickBrow: true },
    { skin: C.skinM, hair: 'thin', hairCol: '#77716B', must: true, mustCol: '#77716B', jaw: true }];
  chiefs.forEach((f, i) => { const tk = place(A.g, token(f, C.amber, 62), 760 + i * 200, 236 - (i === 1 ? 16 : 0), 1); tk.pop(q('القيادات') + .1 + i * .12, .45); });
  const wr = place(A.g, warrant(), 700, 610, 1.5); wr.k(0, { r: -3 }).slide(q('نطلع') - .35, .6, 0, 700); sfx('page', q('نطلع') - .3, .6);
  T('إذن نيابة', { x: 700, y: 442, size: 54, w: 900, c: '#3A2E20', shadow: false, parent: A.d }).fadeIn(q('اذن'), .4);
  A.d.appendChild(stamp('مُعتمد', 820, 740, q('نيابة') + .1, C.red, -12, 64).el);
  const plan = T(`<div style="display:flex;flex-direction:column;gap:22px;text-align:right">
      <div style="display:flex;align-items:center;gap:18px">${svgI('house', C.amber, 64, 9)}<span>نستنّى الراجل…</span></div>
      <div class="r2" style="display:flex;align-items:center;gap:18px">${svgI('cuffs', C.amber, 64, 9)}<span>وهو نازل بالشنط</span></div></div>`,
    { x: 1440, y: 610, size: 50, w: 800, c: C.cream, bg: 'rgba(11,16,32,.82)', pad: '30px 44px', rad: 24, parent: A.d });
  plan.up(q('ونستنى') - .1, .5, 20); N(plan.inner.querySelector('.r2')).fadeIn(q('نازل') - .1, .4); sfx('pop', q('ونستنى'), .45);
  // --- B: dawn in front of the house
  const B = lay(sc, tDawn, null, .4);
  sky(B.g, 'dawn'); G(B.g, `<circle cx="1500" cy="760" r="420" fill="url(#GLOW)" opacity=".8"/>`); G(B.g, skyline(41, 790, '#6E7F9A', '#FFE9B0', .7));
  apartment(B.g, 760, 880, .1); ground(B.g, 880, '#5E6A80', '#76829A');
  place(B.g, lampPost(560), 1560, 880, 1);
  const hide = [[230, 905, .95, 0], [1700, 902, .9, 1], [1850, 906, 1, 1]].map(([x, y, s, f]) => place(B.g, f ? flipX(crouch('#2A3348')) : crouch('#2A3348'), x, y, s));
  place(B.g, sedan('#4A5468'), 330, 905, .78);
  G(B.g, `<rect x="1630" y="800" width="320" height="105" fill="#4A4458"/><rect x="1622" y="790" width="336" height="16" fill="#5A5468"/>
    ${[1700, 1780, 1860].map(x => `<path d="M ${x} 806 V 905" stroke="#3E3A4C" stroke-width="5"/>`).join('')}`);
  const early = pill(`${ic('clock', C.night, 38, 10)} الصبح بدري`, C.cream, { x: 960, y: 96, parent: H8 }); early.pop(q('بدري'), .45);
  early.k(q('التاكسي') + .4, { o: 1 }).k(q('التاكسي') + .7, { o: 0 });
  const tx = actor(B.g, taxi({ drv: DRV_HEAD }), 1330, 905, .9);
  tx.k(0, { x: 1000 }).k(q('التاكسي') - .6, { x: 1000 }).k(q('وقف') + .25, { x: 0 }, 'o5'); wheels(tx); sfx('engine', q('التاكسي') - .6, .6);
  const man = actor(B.g, CAST.poor(), 760, 905, .86);
  const tOut = q('والراجل'), tSurr = q('الضباط');
  man.k(0, { o: 0 }).k(tOut - .2, { o: 0 }).k(tOut + .2, { o: 1 }, 'o');
  man.k(q('نزل'), { x: 0 }).k(q('شنطة') + .5, { x: 200 / .86 }, 'io'); walk(man, q('نزل'), q('شنطة') + .5, 2, 13);
  mouthCtl(man, [[0, 'N'], [tSurr + .2, 'O']]); man.P('eyes').blinks([], 3.6, .3);
  man.P('armL').k(tSurr, { r: 0 }).k(tSurr + .3, { r: 150 }, 'back'); man.P('armR').k(tSurr, { r: 0 }).k(tSurr + .3, { r: -150 }, 'back');
  // the bag hangs from his right hand; it drops when he raises his hands
  const bagN = place(B.g, bag(), 760 + 70 * .86, 905 - 150 * .86, .65);
  bagN.on((t, v) => { v.x = man.val('x', Math.min(t, tSurr)) * .86 / .65; v.o = man.val('o', t); const u = clamp((t - tSurr - .1) / .35); v.y = 103 / .65 * u * u; v.r = 28 * u; });
  sfx('thud', tSurr + .45, .5);
  const cops = [[-680, 600, .95], [-560, 770, .9], [640, 1150, .92], [700, 1320, .97]];
  cops.forEach(([dx, x, s], i) => { const c = actor(B.g, CAST.officer({ top: ['#2E3A4E', '#3A3F4A', '#2A3550', '#33303A'][i],
      skin: [C.skinD, C.skinM, C.skinW, C.skinD][i], must: i % 2 === 1, hairCol: ['#1E1A17', '#2A221D', '#3A2E25', '#151110'][i] }), x, 910, s);
    const tc = tSurr + i * .12; c.k(0, { o: 0, x: dx }).k(tc, { o: 0, x: dx }).k(tc + .1, { o: 1 }).k(tc + .45, { x: 0 }, 'o5');
    const arm = i < 2 ? c.P('armR') : c.P('armL'); arm.k(tc + .3, { r: 0 }).k(tc + .6, { r: i < 2 ? -72 : 72 }, 'back');
    c.P('eyes').blinks([], 3.9, i * .3); mouthCtl(c, [[0, 'N']]); sfx('swipe', tc + .05, .5); });
  hide.forEach(h => h.k(tSurr - .1, { o: 1 }).k(tSurr + .1, { o: 0 }));
  const tFz = q('لحظة');
  flash(sc, tFz + .05, '#FFFFFF', .55, .35); sfx('hit', tFz + .05, .6);
  const ring = N(G(B.g, `<ellipse cx="960" cy="905" rx="420" ry="60" fill="none" stroke="${C.red}" stroke-width="7" stroke-dasharray="20 14"/>`));
  ring.k(0, { o: 0 }).k(q('حواليه'), { o: 0, s: 1.5 }).k(q('حواليه') + .4, { o: 1, s: 1 }, 'o').on((t, v) => { v.r = t * 10; });
  const all = T('من كل ناحية!', { x: 960, y: 200, size: 84, w: 900, c: C.red, stroke: '2px #2A0508', parent: H8 }); all.pop(q('كل') - .1, .45, 1.6); sfx('hit', q('كل'), .7);
  sc.camera.k(t0, focus(1.05, 900, 560)).k(tDawn - .1, focus(1.0, 960, 540), 'sine').k(tDawn, focus(1.0, 960, 540)).k(tOut - .3, focus(1.08, 1000, 600), 'sine')
    .k(tFz, focus(1.12, 960, 640), 'io').k(tFz + .15, focus(1.3, 960, 640), 'o5').k(tSurr + .2, focus(1.05, 960, 600), 'io').k(END, focus(1.1, 960, 620), 'sine');
});

/* -------------------------------------------------------------- S09 · THE STASH */
BUILDERS.push(function s09() {
  const q = (k, n = 1, f) => cue('s09', k, n, f), t0 = seg('s09').start - .2, END = seg('s10').start + .2;
  const sc = scene('s09', t0, END), H9 = hud(sc), tIn = q('فتشوا'), tLit = q('الشقة') - .1, tSt = q('مخزن'), tCash = q('مليانة');
  // the flat: wallpaper, floor, the front door on the left, a ceiling bulb
  G(sc.svg, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#4B4560"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 160 - 100}" y="-200" width="70" height="1060" fill="#534C6A"/>`).join('')}
    <rect x="-200" y="860" width="${W + 400}" height="400" fill="#2B2635"/><path d="M -200 860 H 2120" stroke="#5E5672" stroke-width="10"/>
    <rect x="80" y="330" width="260" height="540" fill="#16131C"/><rect x="92" y="342" width="236" height="518" fill="#F2D9A6" opacity=".85"/>
    <path d="M 960 -200 V 120" stroke="#1E1A26" stroke-width="6"/><path d="M 930 120 h 60 l 14 26 h -88 z" fill="#2A2533"/>`);
  const bulb = N(G(sc.svg, `<circle cx="960" cy="170" r="520" fill="url(#GLOW)"/><circle cx="960" cy="158" r="16" fill="#FFF1C4"/>`));
  bulb.k(0, { o: 0 }).k(tLit, { o: 0 }).k(tLit + .08, { o: 1 }).k(tLit + .14, { o: .3 }).k(tLit + .22, { o: 1 });
  sfx('click', tLit, .6);
  const door = N(G(sc.svg, `<rect x="92" y="342" width="236" height="518" fill="#5A3D25"/><rect x="112" y="366" width="196" height="200" fill="#4A321F"/>
    <rect x="112" y="600" width="196" height="230" fill="#4A321F"/><circle cx="300" cy="610" r="10" fill="${C.gold}"/>`), { anchor: 'left center' });
  door.k(tIn - .1, { sx: 1 }).k(tIn + .25, { sx: .1 }, 'o'); sfx('door', tIn - .15, .8); sfx('hit', tIn + .1, .4);
  // the stash: a pile of bags between two sacks, a box, a suitcase
  let pile = '';
  [[740, 860], [880, 860], [1020, 860], [810, 770], [950, 770], [880, 680]].forEach(([x, y]) => { pile += `<g transform="translate(${x},${y - 60}) scale(1.6)">${bag('#2C3038')}</g>`; });
  [[600, 820], [1150, 815]].forEach(([x, y]) => { pile += `<g transform="translate(${x},${y}) scale(1.3)">${sack()}</g>`; });
  const stash = N(G(sc.svg, pile)); stash.k(0, { o: 0 }).k(tSt - .2, { o: 0, y: 30 }).k(tSt + .3, { o: 1, y: 0 }, 'o');
  const boxN = place(sc.svg, box('#8A5A32'), 1330, 800, 1.25);
  boxN.k(0, { o: 0 }).k(q('وصندوق') - .2, { o: 0, y: -30 }).k(q('وصندوق') + .2, { o: 1, y: 0 }, 'bounce'); sfx('thud', q('وصندوق') + .15, .6);
  const inside = `<rect x="-104" y="-70" width="208" height="44" rx="6" fill="#2E5E42"/>${[-84, -44, -4, 36, 72].map(x => `<rect x="${x}" y="-66" width="32" height="36" rx="3" fill="#5FA77A"/><rect x="${x + 11}" y="-66" width="10" height="36" fill="#E8D9A8"/>`).join('')}`;
  const lidM = `<rect x="-110" y="-74" width="220" height="50" rx="14" fill="#6B4632"/><rect x="-80" y="-74" width="14" height="50" fill="#432A1D"/><rect x="66" y="-74" width="14" height="50" fill="#432A1D"/>
    <rect x="-30" y="-92" width="60" height="22" rx="10" fill="none" stroke="#2A2420" stroke-width="10"/>`;
  const suit = place(sc.svg, `${suitcase()}${inside}<g data-k="lid">${lidM}</g>`, 1660, 790, 1.1);
  suit.k(0, { o: 0 }).k(q('وشنطة') - .2, { o: 0, y: -30 }).k(q('وشنطة') + .2, { o: 1, y: 0 }, 'bounce'); sfx('thud', q('وشنطة') + .15, .6);
  NP(suit.g, 'lid', { origin: [-110, -24] }).k(tCash - .1, { r: 0 }).k(tCash + .25, { r: -108 }, 'back'); sfx('unlock', tCash - .1, .5);
  for (let i = 0; i < 7; i++) { const c = place(sc.svg, cash(2), 0, 0, 1, { origin: [0, 0] });
    const ti = tCash + .2 + i * .08, dx = (i - 3) * 72, h = 220 + (i % 3) * 70;
    c.on((t, v) => { const u = clamp((t - ti) / .9); v.o = t < ti ? 0 : 1; v.x = 1660 + dx * u; v.y = 730 - Math.sin(u * Math.PI) * h + u * 125; v.r = (i - 3) * 16 * u; v.s = .72; }); }
  sfx('rustle', tCash + .15, .7); sfx('chime', q('فلوس'), .35);
  // dark until the lights go on; torches sweep from the door
  const dark = N(S(sc.svg, 'rect', { x: -200, y: -200, width: W + 400, height: H + 400, fill: '#05060C' }));
  dark.k(0, { o: .8 }).k(tLit, { o: .8 }).k(tLit + .25, { o: .1 }, 'o');
  const beams = N(G(sc.svg, `<path d="M 210 500 L 1500 300 L 1500 760 Z" fill="#FFF6D8" opacity=".14"/><path d="M 210 520 L 1800 640 L 1700 980 Z" fill="#FFF6D8" opacity=".1"/>`));
  beams.k(0, { o: 0 }).k(tIn + .1, { o: 0 }).k(tIn + .4, { o: 1 }).k(tLit + .2, { o: 1 }).k(tLit + .6, { o: 0 }).on((t, v) => { v.r = Math.sin(t * 1.4) * 4; });
  // evidence tags + counters
  const tag = (n, x, y, t) => { const e = T(toAr(n), { x, y, size: 40, w: 900, c: C.night, bg: C.sodium, pad: '0', rad: 8,
      css: { width: '62px', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: '1' } }); e.pop(t, .45); sfx('pop', t, .5); return e; };
  tag(1, 880, 560, q('ربع')); tag(2, 1330, 690, q('وصندوق') + .2); tag(3, 1660, 640, q('وشنطة') + .2);
  T('ربع طن بانجو', { x: 880, y: 360, size: 46, w: 800, c: C.cream, font: 'taj' }).up(q('طن') - .1, .4, 10);
  const c1 = T(`<span class="num">٠</span> كجم`, { x: 880, y: 440, size: 72, w: 900, c: C.sodium });
  c1.up(q('ربع') - .05, .4, 12).k(q('ربع'), { num: 0 }).k(q('بانجو') + .5, { num: 250 }, 'o');
  T('حشيش مغربي', { x: 1330, y: 540, size: 42, w: 800, c: C.cream, font: 'taj' }).up(q('حشيش') - .1, .4, 10);
  const c2 = T(`≈ <span class="num">٠</span> كجم`, { x: 1330, y: 610, size: 54, w: 900, c: C.sodium });
  c2.up(q('حوالي'), .4, 10).k(q('حوالي'), { num: 0 }).k(q('كيلو') + .2, { num: 25 }, 'o');
  T('شنطة سفر مليانة فلوس', { x: 1660, y: 965, size: 44, w: 800, c: C.cream, font: 'taj' }).up(q('سفر') - .1, .4, 10);
  const st = T(`${ic('search', C.night, 40, 11)} مخزن كامل`, { x: 960, y: 96, size: 44, w: 800, c: C.night, bg: C.amber, pad: '8px 30px', rad: 40, parent: H9 });
  st.pop(tSt, .45); sfx('hit', tSt, .45);
  sc.camera.k(t0, focus(1.25, 300, 600)).k(tIn + .2, focus(1.15, 420, 600), 'sine').k(tSt, focus(1.0, 960, 560), 'io')
    .k(q('ربع'), focus(1.12, 900, 600), 'io').k(q('وصندوق') - .1, focus(1.12, 900, 600)).k(q('وصندوق') + .3, focus(1.15, 1150, 640), 'io')
    .k(q('وشنطة') - .2, focus(1.15, 1150, 640)).k(q('وشنطة') + .3, focus(1.15, 1380, 640), 'io').k(END, focus(1.12, 1360, 620), 'sine');
});

/* -------------------------------------------------------------- S10 · THE CONFESSION — TWO LEADS */
BUILDERS.push(function s10() {
  const q = (k, n = 1, f) => cue('s10', k, n, f), t0 = seg('s10').start - .2, END = seg('s11').start + .2;
  const sc = scene('s10', t0, END), H10 = hud(sc), tBoard = q('بجيب') - .3;
  // --- A: interrogation room
  const A = lay(sc, t0, tBoard, 0, .35);
  G(A.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#121626"/><rect x="-200" y="820" width="${W + 400}" height="400" fill="#0B0E18"/>
    <path d="M 860 0 L 1060 0 L 1520 1080 L 400 1080 Z" fill="url(#CONE)" opacity=".75"/>`);
  const wa = actor(A.g, CAST.wael(), 1480, 1000, .9), of = actor(A.g, CAST.officer(), 440, 1000, .9);
  const man = actor(A.g, CAST.poor(), 960, 1060, .95);
  G(A.g, `<path d="M -200 -200 H 2120 V 1280 H -200 Z M 860 0 L 1060 0 L 1520 1080 L 400 1080 Z" fill="#04050A" opacity=".5" fill-rule="evenodd"/>
    <rect x="560" y="800" width="800" height="36" rx="6" fill="#3A3F52"/><rect x="600" y="836" width="720" height="260" fill="#262A38"/>
    <path d="M 900 0 V 60" stroke="#2A3048" stroke-width="8"/><path d="M 880 60 h 80 l 30 50 h -140 z" fill="#2A3048"/><ellipse cx="920" cy="112" rx="56" ry="10" fill="${C.sodium}"/>`);
  mouthCtl(man, [[0, 'F']], [[q('اعترف'), q('بكل', 1, 't1') + .3], [q('قال'), q('سنة', 1, 't1')], [q('وما'), q('حاجة', 2, 't1')]]);
  man.P('eyes').blinks([], 3.1, .2); man.P('head').k(t0, { r: 6, y: 6 }).k(q('اعترف'), { r: 0, y: 0 }, 'io');
  wa.P('eyes').blinks([], 4.3, .6); of.P('eyes').blinks([], 3.7, 1.1); mouthCtl(wa, [[0, 'N']]); mouthCtl(of, [[0, 'N']]);
  const conf = pill(`${ic('chat', C.night, 40, 10)} اعترف بكل حاجة`, C.amber, { x: 960, y: 200, size: 48, parent: A.d }); conf.pop(q('اعترف'), .45); sfx('pop', q('اعترف'), .5);
  conf.k(q('شغال') - .2, { o: 1 }).k(q('شغال') + .1, { o: 0 });
  const yr = pill(`${ic('calendar', C.night, 40, 10)} شغال بقالي سنة`, C.cream, { x: 960, y: 200, size: 46, parent: A.d }); yr.pop(q('شغال'), .45);
  yr.k(q('وما') - .2, { o: 1 }).k(q('وما') + .1, { o: 0 });
  const nb = pill(`${ic('lock', C.night, 40, 10)} ومحدش يعرف عني حاجة`, C.cream, { x: 960, y: 200, size: 46, parent: A.d }); nb.pop(q('وما'), .45);
  // --- B: the board — two different sources
  const B = lay(sc, tBoard, null, .35);
  corkBoard(B.g, 960, 540, 2700, 1500);
  const mp = place(B.g, polaroid(`<circle cx="0" cy="-20" r="180" fill="url(#GLOW)" opacity=".6"/><g transform="translate(0,252) scale(.66)">${CAST.poor()}</g>`, 240, 220), 960, 230, 1);
  mp.pop(tBoard + .1, .45, .6); G(B.g, `<circle cx="960" cy="110" r="12" fill="${C.red}"/>`);
  const L = 480, R = 1440;
  yarn(B.g, 960, 360, L, 410, q('البانجو') - .1, .5); yarn(B.g, 960, 360, R, 410, q('والحشيش') - .1, .5);
  note(`البانجو`, L, 430, { size: 56, bgc: '#C8E6C9', parent: B.d, rot: -2 }).pop(q('البانجو'), .45, .6); sfx('pop', q('البانجو'), .5);
  note(`الحشيش`, R, 430, { size: 56, bgc: '#E8D2B0', parent: B.d, rot: 2 }).pop(q('والحشيش'), .45, .6); sfx('pop', q('والحشيش'), .5);
  const hutsSvg = `<svg width="300" height="120" viewBox="-480 -330 960 340" style="display:block;margin:6px auto 0">${hut(-300, 0, .95)}${hut(0, 0, 1.05, '#6E4B2E')}${hut(300, 0, .95)}</svg>`;
  [['سوق شعبي', 'سوق', 590], [`${ic('pin', C.red, 40, 11)} مدينة السلام`, 'مدينة', 720], [`٣ عِشَش خشب${hutsSvg}`, 'تلات', 900]].forEach(([txt, key, y], i) => {
    note(txt, L, y, { size: 42, rot: [2, -2, 1][i], parent: B.d }).pop(q(key) - .1, .45, .6); sfx('pop', q(key), .5); });
  const whaleP = place(B.g, polaroid(`<rect x="-110" y="-100" width="220" height="200" fill="#7D8BA6"/><g transform="translate(0,262) scale(.66)">${silhouette('#0B0D16')}</g><text x="0" y="44" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="120" fill="${C.amber}">؟</text>`, 220, 200), R, 620, 1);
  whaleP.k(0, { r: 3 }).pop(q('تاجر') - .1, .45, .6); sfx('click', q('تاجر'), .6);
  N(G(B.g, `<circle cx="${R}" cy="512" r="12" fill="${C.red}"/>`)).fadeIn(q('تاجر') + .2, .2);
  yarn(B.g, R, 470, R, 512, q('تاجر') + .1, .3);
  note(`تاجر تقيل — ${ic('pin', C.red, 36, 11)}إسكندرية`, R, 818, { size: 38, rot: -2, parent: B.d }).up(q('تقيل'), .4, 10);
  const cR = [[1240, 918, 'الخميس', `${ic('calendar', C.night, 36, 10)} ليلة الخميس`, -3], [1660, 918, 'كازينو', `كازينو — شارع الهرم`, 2]];
  cR.forEach(([x, y, key, txt, r]) => { note(txt, x, y, { size: 36, rot: r, parent: B.d }).pop(q(key) - .15, .45, .6); sfx('pop', q(key), .5); });
  const quick = T(`${ic('clock', C.night, 44, 10)} ربع طن… في ربع ساعة!`, { x: 1440, y: 1022, size: 46, w: 900, c: C.night, bg: C.amber, pad: '8px 30px', rad: 40, parent: B.d });
  quick.pop(q('يخلص'), .45); sfx('hit', q('ساعة'), .5);
  const back = T(`ويكمّل سهرته للصبح… ويرجع إسكندرية`, { x: 1440, y: 1022, size: 40, w: 800, c: C.cream, bg: 'rgba(11,16,32,.88)', pad: '8px 30px', rad: 40, parent: B.d });
  quick.k(q('ويكمل') - .2, { o: 1 }).k(q('ويكمل'), { o: 0 }); back.up(q('ويكمل'), .4, 10);
  sc.camera.k(t0, focus(1.28, 960, 500)).k(tBoard - .4, focus(1.18, 960, 520), 'sine').k(tBoard, focus(1.0, 960, 540), 'io').k(q('البانجو', 2) - .2, focus(1.0, 960, 540))
    .k(q('البانجو', 2) + .4, focus(1.22, 600, 660), 'io').k(q('والحشيش', 2) - .2, focus(1.22, 600, 660)).k(q('والحشيش', 2) + .4, focus(1.18, 1400, 720), 'io')
    .k(q('ويكمل'), focus(1.18, 1430, 780), 'sine').k(END, focus(1.05, 1200, 640), 'io');
  sfx('whoosh', q('البانجو', 2) - .1, .35); sfx('whoosh', q('والحشيش', 2) - .1, .35);
});

/* -------------------------------------------------------------- S11 · MISSION ONE: A SECURITY IMPOSSIBILITY */
BUILDERS.push(function s11() {
  const q = (k, n = 1, f) => cue('s11', k, n, f), t0 = seg('s11').start - .2, END = seg('s12').start + .2;
  const sc = scene('s11', t0, END), H11 = hud(sc), tMk = q('ودي') - .25, tAg = q('علشان') - .15,
    tAm = 204.20, tPlan = 204.85 - .1;   // voice envelope: speech-to-text put 'العامة' and 'والخطة' on top of 'والإدارة'
  // --- A: chapter title
  const A = lay(sc, t0, tMk, 0, .3);
  bgGrad(A.g, '#1E2A4A', '#070A14', true); dust(A.g, 20, C.amber, .14, 13);
  const chip = chapter('المأمورية الأولى', q('المأمورية'), tMk - .1, 440);
  Words(`القبض على تاجر جوّه <b style="color:${C.amber}">سوق</b> <b style="color:${C.amber}">شعبي</b>… وهو شغال`, { y: 640, size: 58, w: 800, parent: A.d, maxw: 1500 }, 0,
    [q('القبض') + .25, q('على'), q('تاجر'), q('جوا'), q('سوق'), q('شعبي'), q('وهو'), q('شغال')], 'up');
  // --- B: the crowded market
  const B = lay(sc, tMk, tAg, .3, .35);
  bgGrad(B.g, '#F4D9A8', '#E3A867'); G(B.g, skyline(51, 640, '#C58C5A', '#FFF1D0', .7));
  G(B.g, `<rect x="-200" y="640" width="${W + 400}" height="600" fill="#B98A5A"/>`);
  const stall = (x, c1) => `<g transform="translate(${x},0)"><rect x="-150" y="420" width="12" height="320" fill="#5A3D25"/><rect x="138" y="420" width="12" height="320" fill="#5A3D25"/>
    <path d="M -180 420 L 180 420 L 160 500 L -160 500 Z" fill="${c1}"/>${[-120, -40, 40, 120].map(sx => `<path d="M ${sx - 20} 420 L ${sx + 20} 420 L ${sx + 18} 500 L ${sx - 18} 500 Z" fill="#F6EEDF" opacity=".85"/>`).join('')}</g>`;
  G(B.g, [[300, C.red], [760, '#2E8B57'], [1220, C.amber], [1660, '#3D6FB4']].map(([x, c]) => stall(x, c)).join(''));
  const fish = (x, y) => `<g transform="translate(${x},${y})">${[0, 1, 2].map(i => `<path d="M ${-50 + i * 34} ${-6 - i * 4} q 18 -14 36 0 q -18 14 -36 0 z M ${-14 + i * 34} ${-6 - i * 4} l 12 -9 v 18 z" fill="#B9C6D6"/>`).join('')}</g>`;
  G(B.g, `${crates(300, 760, '#A0773F', '#D9483B')}${crates(760, 760, '#9A7240', '#7DA34A')}${crates(1220, 760, '#A0773F', '#F2A33A')}
    <g transform="translate(1660,760)"><rect x="-80" y="-60" width="160" height="60" fill="#7C8CA6"/>${fish(-10, -66)}${fish(40, -62)}</g>`);
  [[200, '#6E4A6E', '#2C2433'], [880, '#4E6E5A', '#22332A'], [1520, '#7A4A3A', '#3A2420']].forEach(([x, c, s]) => place(B.g, vendorW(c, s), x, 820, 1.3));
  const crowdG = S(B.g, 'g');
  for (let i = 0; i < 22; i++) { const p = place(crowdG, personFlat(['#3A4A68', '#6E4A6E', '#4E6E5A', '#8A5A3A', '#2E3A4E'][i % 5], [C.skinP, C.skinM, C.skinD][i % 3]), 80 + i * 86, 920 + (i % 3) * 40, 1.1 + (i % 3) * .2);
    p.on((t, v) => { v.x += Math.sin(t * .6 + i) * 22; v.y += Math.abs(Math.sin(t * 3 + i)) * -4; }); }
  B.d.appendChild(stamp('استحالة أمنية!', 960, 200, q('استحالة') - .05, C.red, -6, 82).el);
  const busy = pill(`${ic('group', C.night, 40, 9)} السوق مليان ناس`, C.cream, { x: 520, y: 340, size: 42, parent: B.d }); busy.pop(q('مليان') - .1, .45);
  const sell = pill('ستات بتبيع خضار وسمك', C.cream, { x: 1400, y: 340, size: 42, parent: B.d }); sell.pop(q('وستات'), .45);
  sfx('murmur', tMk, .8); sfx('pop', q('مليان'), .45); sfx('pop', q('وستات'), .45);
  const tShot = q('طلقة') - .2;
  const danger = N(S(B.g, 'rect', { x: -200, y: -200, width: W + 400, height: H + 400, fill: '#4A0810' })); danger.k(0, { o: 0 }).k(tShot - .3, { o: 0 }).k(tShot + .2, { o: .55 }, 'o');
  outAll([busy, sell], tShot - .3, .3);
  const al = Icon(B.g, 'alert', 960, 470, 200, C.red, { fill: '#1A0508', stroke: C.red, r: 72 }, 9); al.pop(tShot, .5).pulse(tShot + .5, tAg, .07, .8); sfx('hit', tShot + .05, .7);
  Words(`لو طلعت <b style="color:${C.red}">طلقة</b> <b style="color:${C.red}">واحدة</b>… ممكن <b>بريء</b> يموت`, { y: 760, size: 62, w: 900, parent: B.d, maxw: 1600 }, 0,
    [q('ولو') + .3, q('طلعت'), q('طلقة'), q('واحدة'), q('ممكن'), q('بريئي'), q('يموت') + .25], 'up');
  // --- C: three agencies together
  const Cc = lay(sc, tAg, tPlan, .35, .35);
  bgGrad(Cc.g, '#1E2A4A', '#070A14', true); dust(Cc.g, 16, C.cream, .1, 17);
  T('تلات جهات… مع بعض', { x: 960, y: 170, size: 70, w: 900, c: C.amber, parent: Cc.d }).up(q('تلات'), .5, 16);
  const ag = [['مكافحة مخدرات<br>الجيزة', 'مكافحة', 480], ['مكافحة مخدرات<br>القاهرة', 'ومكافحة', 960], ['الإدارة<br>العامة', 'والإدارة', 1440]];
  const link = N(G(Cc.g, `<path pathLength="1" d="M 480 500 H 1440" stroke="${C.amber}" stroke-width="8" stroke-dasharray="1 0"/>`)); link.draw(tAm + .05, .5, 'io');
  ag.forEach(([txt, key, x], i) => { const t = q(key) - .1;
    Icon(Cc.g, 'shield', x, 500, 190, C.cream, { fill: ['#1E4D3A', '#1E3A6B', '#5A1E2E'][i], stroke: C.gold, r: 76 }, 8).pop(t, .5);
    T(txt, { x, y: 700, size: 42, w: 800, c: C.cream, lh: 1.25, parent: Cc.d }).up(t + .1, .45, 12); sfx('pop', t, .55, { k: i }); });
  sfx('chime', tAm + .45, .45);
  // --- D: the plan — attack at dawn before the market opens
  const D = lay(sc, tPlan, null, .35);
  bgGrad(D.g, '#3A4E72', '#C9A27A'); G(D.g, `<circle cx="1500" cy="860" r="460" fill="url(#GLOW)" opacity=".9"/>`);
  N(G(D.g, `<circle cx="1500" cy="690" r="74" fill="#FFD9A0"/>`)).k(tPlan, { y: 70 }).k(END, { y: -40 }, 'sine'); G(D.g, skyline(53, 800, '#4A5A78', '#FFE9B0', .6));
  G(D.g, `<rect x="-200" y="800" width="${W + 400}" height="500" fill="#3E3A46"/>${[300, 760, 1220].map(x => `<g transform="translate(${x},0)" opacity=".75"><rect x="-150" y="560" width="10" height="260" fill="#2A1E16"/><rect x="140" y="560" width="10" height="260" fill="#2A1E16"/><rect x="-150" y="556" width="300" height="10" fill="#2A1E16"/></g>`).join('')}`);
  const clk = place(D.g, `<circle r="120" fill="#F6EEDF" stroke="#2A3352" stroke-width="12"/>${Array.from({ length: 12 }, (_, i) => `<path d="M 0 -104 v 16" stroke="#5A5F70" stroke-width="6" transform="rotate(${i * 30})"/>`).join('')}
    <path d="M 0 0 L 0 -60" stroke="#1B2033" stroke-width="10" stroke-linecap="round" transform="rotate(135)"/><path d="M 0 0 L 0 -92" stroke="${C.red}" stroke-width="6" stroke-linecap="round" transform="rotate(180)"/><circle r="9" fill="#1B2033"/>`, 1500, 400, 1);
  clk.pop(tPlan + .1, .5); sfx('tick', tPlan + .2, .5); sfx('tick', tPlan + .7, .45);
  T('الخطة:', { x: 700, y: 230, size: 54, w: 800, c: C.fog, font: 'taj', parent: D.d }).up(q('كانت'), .45, 12);
  T('نهجم الفجر…', { x: 700, y: 345, size: 96, w: 900, c: C.cream, parent: D.d }).up(q('نهجم'), .5, 20);
  T('قبل ما السوق يتنصب', { x: 700, y: 465, size: 58, w: 800, c: C.amber, parent: D.d }).up(q('قبل'), .5, 14);
  sfx('hit', q('نهجم'), .45);
  sc.camera.k(t0, { s: 1.04 }).k(tMk, { s: 1 }, 'sine').k(tMk, focus(1.06, 960, 560)).k(tShot, focus(1.0, 960, 540), 'sine').k(tAg, focus(1.08, 960, 520), 'io')
    .k(tPlan, focus(1.0, 960, 540), 'io').k(END, focus(1.06, 960, 520), 'sine');
});

/* -------------------------------------------------------------- S12 · DAWN, FOG — THE TRUCK ARRIVES */
BUILDERS.push(function s12() {
  const q = (k, n = 1, f) => cue('s12', k, n, f), t0 = seg('s12').start - .2, END = seg('s13').start + .2;
  const sc = scene('s12', t0, END), H12 = hud(sc);
  const set = marketDawn(sc.svg, 1);
  const fogT = T('الدنيا شبّورة…', { x: 960, y: 150, size: 64, w: 800, c: C.night, font: 'taj', shadow: '0 0 30px rgba(255,255,255,.8)', parent: H12 });
  fogT.up(q('شابورة') - .2, .5, 14).k(q('والظباط') + .6, { o: 1 }).k(q('والظباط') + 1, { o: 0 });
  const cops = [[110, 910, 1], [260, 940, .9], [1620, 950, .95], [1800, 920, 1]];
  cops.forEach(([x, y, s], i) => { const c = place(sc.svg, i < 2 ? crouch('#1A2236') : flipX(crouch('#1A2236')), x, y, s); const tc = q('انتشروا') - .2 + i * .25;
    c.k(0, { o: 0, x: i < 2 ? -260 : 260 }).k(tc, { o: 0, x: i < 2 ? -260 : 260 }).k(tc + .9, { o: 1, x: 0 }, 'sine'); });
  sfx('step', q('انتشروا'), .25); sfx('step', q('هدوء'), .2);
  [[520, 'العشة ١'], [960, 'العشة ٢'], [1400, 'العشة ٣']].forEach(([x, t], i) => T(t, { x, y: 520, size: 34, w: 800, c: C.night, bg: 'rgba(246,238,223,.85)', pad: '2px 18px', rad: 20 })
    .pop(q('العشش') + i * .2, .4).k(q('مستنيين') + .6, { o: 1 }).k(q('مستنيين') + 1, { o: 0 }));
  const wait = pill(`${ic('mic', C.night, 40, 9)} مستنيين إشارة الاقتحام`, C.cream, { x: 960, y: 96, parent: H12 }); wait.pop(q('مستنيين'), .45);
  wait.k(q('وفجأة') + .2, { o: 1 }).k(q('وفجأة') + .5, { o: 0 });
  // the truck
  const tF = q('وفجأة'), tr = actor(sc.svg, truck(), 640, 905, .85);
  tr.k(0, { x: -1400 }).k(tF + .3, { x: -1400 }).k(q('داخلة') + .3, { x: 0 }, 'o5'); wheels(tr, 38);
  const beamsT = N(G(sc.svg, `<path d="M 960 830 L 1900 700 L 1900 1000 Z" fill="#FFF3C9" opacity=".22"/>`)); beamsT.k(0, { o: 0 }).k(tF, { o: 0 }).k(tF + .5, { o: 1 }).on((t, v) => { v.x = tr.val('x', t) * .85; });
  sfx('engine', tF + .2, .8); flash(sc, tF, '#FFF3C9', .25, .6);
  const ch = pill('عربية ¾ نقل داخلة!', C.amber, { x: 960, y: 96, size: 42, parent: H12 }); ch.pop(q('عربية'), .45).k(q('والعيال') - .2, { o: 1 }).k(q('والعيال'), { o: 0 });
  // kids whistle
  [[1150, .78], [1270, .7]].forEach(([x, s], i) => { const k = place(sc.svg, kid(['#3A4A68', '#6E4A6E'][i]), x, 905, s); k.k(0, { o: 0 }).k(q('والعيال') - .1 + i * .15, { o: 0, y: 30 }).k(q('والعيال') + .3 + i * .15, { o: 1, y: 0 }, 'back');
    const nt = T('♪', { x: x + 30, y: 905 - 250 * s, size: 54, w: 900, c: C.night }); nt.k(0, { o: 0 }).on((t, v) => { const u = t - q('بتصفر') - i * .2; if (u < 0 || u > 2.4) { v.o = 0; return; }
      v.o = Math.sin(Math.min(1, u / 2.4) * Math.PI); v.y = -u * 50; v.x = Math.sin(u * 6) * 10; }); });
  sfx('whistle', q('بتصفر'), .7); sfx('whistle', q('بتصفر') + .55, .55);
  // two men come out of the hut, bags thrown
  const men = [[900, '#5E6A5A'], [1030, '#6A5A4E']].map(([x, c], i) => { const m = actor(sc.svg, guy({ skin: C.skinM, hair: 'short', hairCol: '#1E1A17', gal: c, must: i === 0, build: 'mid' }), x, 905, .78);
    m.k(0, { o: 0 }).k(q('طلعوا') - .2 + i * .2, { o: 0, x: 60 - i * 120 }).k(q('طلعوا') + .3 + i * .2, { o: 1, x: 0 }, 'o'); m.P('eyes').blinks([], 3.3, i); mouthCtl(m, [[0, 'N']]); return m; });
  const tThrow = q('يرموا') - .3;
  for (let i = 0; i < 6; i++) { const ti = tThrow + i * .32, b = place(sc.svg, bag(), 0, 0, 1, { origin: [0, 0] });
    b.on((t, v) => { const u = clamp((t - ti) / .55); v.o = t < ti || t > ti + .62 ? 0 : 1; v.x = lerp(420, 960, u); v.y = lerp(760, 820, u) - Math.sin(u * Math.PI) * 190; v.r = u * 160; v.s = .8; });
    sfx('swipe', ti, .25); sfx('thud', ti + .55, .35); }
  men.forEach((m, i) => m.P('armR').on((t, v) => { if (t > tThrow && t < tThrow + 2) v.r -= Math.max(0, Math.sin((t - tThrow) * 9 + i)) * 50; }));
  // "same as the bags seized in Giza"
  const tSame = q('زي');
  const insetP = place(sc.svg, polaroid(`<rect x="-120" y="-110" width="240" height="220" fill="#24272F"/><g transform="translate(0,10) scale(1.6)">${bag()}</g>`, 240, 220), 1540, 300, 1);
  insetP.k(0, { r: 4 }).pop(tSame - .1, .5, .5); sfx('click', tSame, .6);
  T('الجيزة', { x: 1540, y: 434, size: 30, w: 800, c: C.night, shadow: false }).fadeIn(tSame + .2, .3);
  const eq = T('= نفس الشنط بالظبط!', { x: 1540, y: 560, size: 46, w: 900, c: C.night, bg: C.cream, pad: '6px 26px', rad: 30 }); eq.pop(q('بالظبط'), .45);
  const fresh = T(`${ic('star', C.night, 40, 10)} الشغل لسه جاي طازة!`, { x: 960, y: 96, size: 48, w: 900, c: C.night, bg: C.amber, pad: '8px 32px', rad: 40, parent: H12 });
  fresh.pop(q('الشغل') - .1, .45); sfx('ding', q('طازة'), .5);
  sc.camera.k(t0, focus(1.12, 960, 620)).k(q('التلاتة'), focus(1.0, 960, 560), 'sine').k(tF, focus(1.0, 960, 560)).k(q('داخلة'), focus(1.05, 820, 600), 'io')
    .k(q('بتصفر'), focus(1.12, 1100, 640), 'io').k(tThrow, focus(1.06, 860, 620), 'io').k(tSame, focus(1.0, 1100, 520), 'io').k(END, focus(1.04, 1000, 540), 'sine');
});

/* -------------------------------------------------------------- S13 · "BE PATIENT… NOW!" — THE HAUL */
BUILDERS.push(function s13() {
  const q = (k, n = 1, f) => cue('s13', k, n, f), t0 = seg('s13').start - .2, END = seg('s14').start + .2;
  const sc = scene('s13', t0, END), H13 = hud(sc);
  const tWait = 230.58, tNow = 231.50;   // "اصبروا" / "واضبط" — from the voice envelope (speech-to-text put both ~0.7 s early)
  const tRaid = q('وفي') - .2, tSum = q('والحصيلة') - .25;
  // --- A: the commander on the radio
  const A = lay(sc, t0, tRaid, 0, .3);
  bgGrad(A.g, '#5E7390', '#1E2A4A'); fogLayer(A.g, 820, .7);
  const boss = place(A.g, silhouette('#10141F'), 560, 1320, 2.1);
  G(A.g, `<g transform="translate(760,560) rotate(-12)"><rect x="-34" y="-110" width="68" height="190" rx="14" fill="#1A1F2A"/><rect x="-18" y="-180" width="12" height="80" rx="5" fill="#1A1F2A"/>
    <rect x="-22" y="-80" width="44" height="40" rx="6" fill="#3A4560"/><circle cx="0" cy="20" r="18" fill="#2A3040"/></g>`);
  const waves = N(G(A.g, [1, 2, 3].map(i => `<path d="M ${800 + i * 40} ${470 - i * 30} q ${30 + i * 10} ${30 + i * 30} 0 ${60 + i * 60}" stroke="${C.cream}" stroke-width="7" fill="none" opacity="${1 - i * .25}"/>`).join('')));
  waves.k(0, { o: 0 }).on((t, v) => { const on = (t > tWait - .1 && t < tWait + .5) || (t > tNow - .1 && t < tNow + .6); v.o = on ? .6 + Math.sin(t * 30) * .4 : 0; });
  T('أكبر قيادة في المأمورية:', { x: 1300, y: 250, size: 46, w: 700, c: C.fog, font: 'taj', parent: A.d }).up(q('أكبر'), .5, 12);
  T('اصبروا…', { x: 1300, y: 420, size: 120, w: 900, c: C.cream, parent: A.d }).blurIn(tWait, .5, 14);
  const now = T('واضبط!', { x: 1300, y: 620, size: 170, w: 900, c: C.red, shadow: '0 0 40px rgba(230,57,70,.5), 0 8px 0 #2A0508', parent: A.d });
  now.pop(tNow, .45, 2).shake(tNow + .2, .4, 12);
  sfx('glitch', tWait - .1, .45); sfx('glitch', tNow - .1, .5); sfx('hit', tNow + .05, .9); flash(sc, tNow + .02, '#FFFFFF', .5, .4);
  // --- B: the raid
  const B = lay(sc, tRaid, tSum, .25, .35);
  marketDawn(B.g, 2);
  const tr = actor(B.g, truck(), 640, 905, .85); tr.P('beam').k(0, { o: .5 });
  const crew = [[1000, 'driver'], [1120, 'helper']].map(([x, k], i) => { const g = guy({ skin: [C.skinD, C.skinM][i], hair: 'short', hairCol: '#1E1A17', top: ['#5B5A4E', '#7A3B2E'][i], must: i === 0, build: 'mid' });
    const m = actor(B.g, g, x, 905, .8); m.P('armL').k(q('العربية') + .4, { r: 0 }).k(q('العربية') + .7, { r: 150 }, 'back'); m.P('armR').k(q('العربية') + .4, { r: 0 }).k(q('العربية') + .7, { r: -150 }, 'back');
    mouthCtl(m, [[0, 'O']]); return m; });
  const zz = [[520, 'z'], [1400, 'z']].map(([x], i) => { const z = T('Z z', { x, y: 560, size: 44, w: 800, c: C.night, font: 'taj', parent: B.d }); z.inner.dir = 'ltr';
    z.on((t, v) => { if (t > q('والعيال')) { v.o = 0; return; } v.y = -((t * 30) % 40); v.o = .8; }); return z; });
  [[520, 0], [1400, 1]].forEach(([x, i]) => { const ex = T('!', { x, y: 540, size: 70, w: 900, c: C.red, parent: B.d }); ex.pop(q('والعيال') + i * .2, .4); });
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, c = actor(B.g, CAST.officer({ top: ['#2E3A4E', '#3A3F4A', '#2A3550'][i % 3] }), [300, 1650, 420, 1520, 820, 1260][i], 920, .82);
    const tc = tRaid + .1 + i * .14; c.k(0, { o: 0, x: side * 900 }).k(tc, { o: 0, x: side * 900 }).k(tc + .05, { o: 1 }).k(tc + .5, { x: 0 }, 'o5'); walk(c, tc, tc + .5, 3, 22);
    c.P('eyes').blinks([], 3.6, i * .4); mouthCtl(c, [[0, 'N']]); sfx('swipe', tc, .4); }
  const torches = N(G(B.g, `<path d="M 300 640 L 1100 520 L 1100 820 Z" fill="#FFF6D8" opacity=".18"/><path d="M 1650 640 L 900 560 L 950 860 Z" fill="#FFF6D8" opacity=".16"/>`));
  torches.k(0, { o: 0 }).k(tRaid + .5, { o: 0 }).k(tRaid + .9, { o: 1 }).on((t, v) => { v.r = Math.sin(t * 2) * 3; });
  [[1060, q('بالسواء')], [1180, q('والتباع')], [960, q('العشش') + .1]].forEach(([x, t]) => { const cf = Icon(B.g, 'cuffs', x, 470, 110, C.cream, { fill: C.night, stroke: C.amber, r: 72 }, 9); cf.pop(t, .45); sfx('lock', t + .1, .6); });
  const in1 = pill('اتقبض على العربية… بالسواق والتبّاع', C.amber, { x: 960, y: 96, size: 40, parent: H13 }); in1.pop(q('العربية') - .1, .45).k(q('والعيال') - .2, { o: 1 }).k(q('والعيال'), { o: 0 });
  const in2 = pill('والعيال اللي نايمين جوّه العشش', C.cream, { x: 960, y: 96, size: 40, parent: H13 }); in2.pop(q('والعيال'), .45).k(tSum - .3, { o: 1 }).k(tSum, { o: 0 });
  // --- C: the haul
  const Cs = lay(sc, tSum, null, .35);
  bgGrad(Cs.g, '#1E2A4A', '#070A14', true); dust(Cs.g, 18, C.amber, .14, 23);
  T('الحصيلة', { x: 960, y: 110, size: 70, w: 900, c: C.amber, parent: Cs.d }).blurIn(q('والحصيلة'), .5, 12);
  const t40 = q('40'), t4 = q('واربعة');
  for (let i = 0; i < 40; i++) { const x = 330 + (i % 10) * 92, y = 330 + Math.floor(i / 10) * 112;
    place(Cs.g, bag('#3A3F4B'), x, y, .8).pop(t40 - .2 + i * .022, .3, .2); }
  for (let i = 0; i < 4; i++) place(Cs.g, bag('#6A4A34'), 1400 + (i % 2) * 110, 360 + Math.floor(i / 2) * 120, .9).pop(t4 + i * .12, .35, .2);
  sfx('riser', t40 - .4, .4); for (let i = 0; i < 6; i++) sfx('pop', t40 - .2 + i * .15, .3, { k: i });
  const c40 = T(`<span class="num">٠</span> شنطة من العربية`, { x: 760, y: 820, size: 56, w: 900, c: C.cream, parent: Cs.d });
  c40.up(t40 - .2, .4, 12).k(t40 - .2, { num: 0 }).k(q('العربية', 2) + .3, { num: 40 }, 'o');
  T('+ ٤ جوّه العشش', { x: 1455, y: 620, size: 48, w: 900, c: C.sodium, parent: Cs.d }).up(t4, .45, 12);
  const ton = T('أكتر من طن بانجو!', { x: 960, y: 940, size: 86, w: 900, c: C.night, bg: C.amber, pad: '4px 44px', rad: 24, parent: Cs.d });
  ton.pop(q('أكثر') - .05, .5, .6); sfx('hit', q('أكثر'), .8);
  stamp('في ضربة واحدة', 1560, 790, q('ضربة') - .1, C.red, -8, 56);
  sc.camera.k(t0, focus(1.05, 900, 540)).k(tRaid - .2, focus(1.1, 1200, 520), 'sine').k(tRaid, focus(1.0, 960, 560)).k(tSum - .2, focus(1.08, 960, 600), 'sine')
    .k(tSum, focus(1, 960, 540)).k(END, focus(1.05, 960, 560), 'sine');
  sc.camera.shake(tNow + .05, .45, 14);
});
