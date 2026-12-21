/* ============================================================================
   Cold open by the fire · title · the fugitives of the mountain · the chase in the fields
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];

/* the night meeting by the fire (s01, s09 end, s10). Returns {fug, blanket, lid, fire} */
function fireSet(g, o = {}) {
  starSky(g, 3, 110, 560); moon(g, 1620, 150, 46);
  cliffs(g, 590, C.cliffN, C.cliffND, 4, .8);
  caneBand(g, 720, { n: 20, h: 240, s: .75, seed: 5, col: '#10241C', colL: '#183427', ground: '#0F1119' });
  G(g, `<rect x="-400" y="716" width="${W + 800}" height="700" fill="#14141C"/><ellipse cx="1080" cy="860" rx="900" ry="200" fill="#2A1E16" opacity=".55"/>`);
  const fire = campfire(g, 1120, 840, 1);
  const bl = place(g, `<g data-k="base">${blanket('#7A3E34')}</g>`, 780, 880, .9);
  const lid = N(G(bl.g, `<path d="M -200 -40 Q -210 -100 -150 -120 Q -60 -150 20 -132 L 30 -40 Z" fill="#8A4A3E"/><path d="M -190 -64 Q -100 -90 24 -86" stroke="#6A3229" stroke-width="7" fill="none"/>`), { anchor: 'right bottom' });
  const fug = actor(g, CAST2.fugitive(), o.fx ?? 1430, 880, .66);
  alive(fug, .3, 5.2);
  G(g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#0A1030" opacity=".18"/>`);
  return { fug, bl, lid, fire };
}
/* a big hand (sleeve from the left), fingers to the right; origin at the wrist */
const handM = (sk = '#C48B62', sl = '#5A4A3A') => `<rect x="-420" y="-46" width="420" height="92" rx="40" fill="${sl}"/>
  <path d="M -10 -54 Q 60 -64 110 -40 L 200 -44 Q 222 -40 218 -24 Q 214 -12 196 -14 L 120 -10 L 210 2 Q 230 8 224 24 Q 218 36 200 34 L 118 26 L 190 46 Q 206 54 198 68 Q 190 78 172 72 L 96 52 Q 40 64 0 50 Z" fill="${sk}"/>
  <path d="M 120 -10 L 196 -14 M 118 26 L 200 34" stroke="${shade(sk, .2)}" stroke-width="3" fill="none"/>`;

/* -------------------------------------------------------------- S01 · cold open: the blanket by the fire */
BUILDERS.push(function s01() {
  const q = (k, n = 1, f) => cue('s01', k, n, f), END = seg('s01').title.start + .3;
  const sc = scene('s01', 0, END, 1.2);
  // A · the Nile from above, at night
  const A = layer(sc, null, q('وسط') + .3, 0, 1.2);
  G(A.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#0C1424"/>`);
  for (let i = 0; i < 9; i++) G(A.g, `<rect x="${-300 + i * 260}" y="-300" width="230" height="1700" fill="${i % 2 ? '#122016' : '#0F1A14'}" transform="rotate(12 960 540)"/>`);
  G(A.g, `<path d="M 760 -300 Q 700 200 900 540 Q 1080 860 980 1400 L 1260 1400 Q 1340 860 1160 540 Q 1000 200 1040 -300 Z" fill="${C.nile}"/>`);
  const shim = S(A.g, 'g'); const SH = [];
  for (let i = 0; i < 30; i++) SH.push(S(shim, 'rect', { x: 860 + rnd(i * 3) * 220, y: -200 + i * 50, width: 30 + rnd(i) * 60, height: 4, rx: 2, fill: C.moon, opacity: (.1 + rnd(i * 5) * .25).toFixed(2) }));
  N(shim).on(t => SH.forEach((e, i) => e.setAttribute('transform', `translate(${(Math.sin(t * 1.1 + i) * 14).toFixed(1)},${((t * 12) % 50).toFixed(1)})`)));
  G(A.g, Array.from({ length: 14 }, (_, i) => palm(560 + (i % 2) * 820 + rnd(i) * 120, 80 + i * 80, .35, '#07100C')).join(''));
  dust(A.g, 30, '#C9D3E0', .1, 2, .3);
  // B · wind in the sugarcane
  const B = layer(sc, q('وسط'), q('راجل') - .2, 1.2, 1.2);
  starSky(B.g, 7, 60, 400); moon(B.g, 300, 160, 40);
  caneBand(B.g, 640, { n: 18, h: 300, s: .8, seed: 11, col: '#10241C', colL: '#1A3A2C', sway: 2.4 });
  caneBand(B.g, 860, { n: 12, h: 520, s: 1.3, seed: 12, col: '#0D1D16', colL: '#173226', sway: 3.2, ground: '#0B0F12' });
  caneBand(B.g, 1180, { n: 8, h: 900, s: 2.2, seed: 13, col: '#08120E', colL: '#0E2018', sway: 3.6, ground: '#06090A' });
  // C · the man by the fire
  const C1 = layer(sc, q('راجل') - .2, END, 1.2, 0);
  const F = fireSet(C1.g);
  const off = actor(C1.g, CAST2.officerNight(), -300, 900, .7); alive(off, .7);
  // D · close on the officer's eyes in the firelight
  const D = layer(sc, q('وفجأة') - .1, q('الراجل', 1) + 1.4, .8, .9);
  G(D.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#120D0B"/><circle cx="1300" cy="700" r="900" fill="url(#GLOW)" opacity=".45"/>`);
  const big = actor(D.g, face2(Object.assign({}, OFFICER_O, { skin: '#C48B62' })), 960, 2350, 4.2);
  big.P('eyes').blinks([], 3.1, .2); big.on((t, v) => { v.y += Math.sin(t * .8) * 6; });
  G(D.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#FF9A3A" opacity=".08"/>`);
  // E · the trembling hand over the blanket
  const E = layer(sc, q('وإيدك') - .2, q('لكن') + .6, .8, 1);
  G(E.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#140F0D"/><circle cx="1400" cy="300" r="900" fill="url(#GLOW)" opacity=".5"/>`);
  place(E.g, blanket('#7A3E34'), 980, 1180, 4.2);
  const hand = place(E.g, handM(), 760, 560, 1.4);
  hand.k(q('وإيدك') - .2, { x: -200, y: 40 }).k(q('بتترعش') + .6, { x: 0, y: 0 }, 'sine').k(q('تفتحها'), { x: 60, y: 90 }, 'sine').k(q('بالراحة') + 1, { x: 90, y: 120 }, 'sine');
  hand.on((t, v) => { v.y += Math.sin(t * 23) * 2.2 + Math.sin(t * 17) * 1.4; v.r += Math.sin(t * 19) * .4; });
  // officer walks in, the fugitive points
  const tPt = q('يشاور');
  off.k(q('راجل') - .2, { x: 0 }).k(q('بتدور') + .4, { x: 520 }, 'sine');
  walk(off, q('راجل') - .2, q('بتدور') + .4, 1.1, 12);
  off.k(q('تقرب'), { x: 520 }).k(q('وإيدك'), { x: 820 }, 'sine'); walk(off, q('تقرب'), q('وإيدك'), 1.1, 10);
  F.fug.P('armR').k(tPt - .3, { r: 0 }).k(tPt + .6, { r: 70 }, 'sine').k(q('باشا') + 1.2, { r: 70 }).k(q('تقرب') + 1, { r: 0 }, 'sine');
  F.fug.P('head').k(tPt, { r: 0 }).k(tPt + .8, { r: 6 }, 'sine');
  mouthCtl(F.fug, [[0, 'N']], [[q('أنت'), q('باشا', 1, 't1')]], 'O', 5);
  F.lid.k(q('تفتحها'), { r: 0 }).k(q('لكن') + 1.5, { r: -14 }, 'sine');
  line('«اللي إنت بتدوّر عليه... موجود هنا يا باشا»', q('أنت') - .3, q('باشا', 1, 't1') + .6);
  // camera
  shots(sc, [[0, 1.06, 960, 520], [q('وسط'), 1.0, 960, 560], [q('المجرمين'), 1.08, 1100, 600],
    [q('راجل'), 1.0, 980, 560], [q('والشرطة'), 1.55, 1380, 560], [q('وفجأة'), 1.0, 960, 540, .6], [q('الراجل', 1), 1.15, 1100, 640],
    [q('بطانية'), 1.6, 820, 760], [q('أنت'), 1.25, 1200, 620], [q('تقرب'), 1.15, 960, 700], [q('وإيدك'), 1.0, 960, 540, .6],
    [q('هتشوفه'), 1.35, 1000, 640, 2.5]]);
  // darkness swallows the frame before the reveal
  const blk = N(S(hudSvg(sc), 'rect', { x: 0, y: 0, width: W, height: H, fill: '#000' }));
  blk.k(0, { o: 0 }).k(q('جواها'), { o: 0 }).k(q('هيخليك') + .6, { o: 1 }, 'sine');
  const memo = T('من ست شهور...', { x: 960, y: 520, size: 64, w: 700, c: C.cap2, font: 'taj', parent: hud(sc) });
  memo.k(0, { o: 0 }).k(q('ست'), { o: 0, blur: 10 }).k(q('شهور') + 1, { o: 1, blur: 0 }, 'o').k(q('للأبد') + .6, { o: 1 }).k(END, { o: 0 }, 'io');
  sfx('step', q('راجل') + .5, .25); sfx('step', q('راجل') + 1.4, .22); sfx('step', q('تقرب') + .4, .22); sfx('rustle', q('وسط') + .3, .3);
  sfx('cloth', q('تفتحها') + .2, .35);
});

/* -------------------------------------------------------------- TITLE */
BUILDERS.push(function title() {
  const s1 = seg('s01'), t0 = s1.title.start, t1 = s1.title.end, END = seg('s02').start + .6;
  const sc = scene('title', t0 - .3, END, 1.0);
  starSky(sc.svg, 21, 80, 700); moon(sc.svg, 960, 330, 60);
  cliffs(sc.svg, 760, '#151C30', '#0F1424', 9, .7);
  caneBand(sc.svg, 980, { n: 22, h: 360, s: 1, seed: 23, col: '#08120E', colL: '#0E1C16', ground: '#050708' });
  const a = T('مطرود الجبل', { y: 560, size: 150, w: 900, c: C.cap2, shadow: '0 10px 60px rgba(0,0,0,.9)' });
  a.k(t0, { o: 0, blur: 14, s: 1.05 }).k(t0 + 1.6, { o: 1, blur: 0, s: 1 }, 'o');
  const b = T('المجرم اللي أنقذ الطفل', { y: 700, size: 54, w: 700, c: C.amber, font: 'taj' });
  b.k(t0 + .8, { o: 0, y: 10 }).k(t0 + 2.2, { o: 1, y: 0 }, 'o');
  sc.camera.k(t0 - .3, focus(1.08, 960, 600)).k(END, focus(1.0, 960, 540), 'sine');
  fadeScene(sc, 0, 0, t1 - .2, 1.1);
  sfx('chimeSoft', t0 + .4, .25);
});

/* -------------------------------------------------------------- S02 · Assiut 1998 and the men of the mountain */
function egyptMap(g) {
  G(g, `<rect x="-600" y="-600" width="${W + 1200}" height="${H + 1200}" fill="#BFD3DA"/>
    <path d="M -600 1700 L -600 150 L 560 170 Q 700 140 860 150 Q 980 170 1080 150 L 1180 160 L 1240 150 L 1330 140 L 1300 260 L 1270 390 L 1225 300 L 1190 210 L 1170 260 L 1230 420 L 1330 620 L 1440 820 L 1520 960 L 1520 1700 Z" fill="#E6D9BB"/>
    <path d="M 1240 150 L 1330 140 L 1300 260 L 1270 390 L 1225 300 L 1190 210 Z" fill="#DDCDA9"/>
    <path d="M 600 170 V 960 H 1520" stroke="#B9A887" stroke-width="5" fill="none" stroke-dasharray="18 12"/>
    <path d="M 880 1100 Q 930 760 900 600 Q 880 460 960 320 Q 1000 230 960 175" stroke="${C.nileDay}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M 960 175 Q 920 150 880 152 M 960 175 Q 1000 150 1040 152" stroke="${C.nileDay}" stroke-width="8" fill="none"/>
    <path d="M 900 600 Q 880 460 960 320" stroke="#8FB56A" stroke-width="40" fill="none" opacity=".35"/>
    <path d="M 600 80 Q 900 60 1200 80" stroke="#9DBCC8" stroke-width="3" fill="none"/>`);
}
BUILDERS.push(function s02() {
  const q = (k, n = 1, f) => cue('s02', k, n, f), t0 = seg('s02').start - .6, END = seg('s03').start + .6;
  const sc = scene('s02', t0, END, 0);
  // A · the map
  const A = layer(sc, t0, q('مناطق') + .2, 1.0, 1.2);
  egyptMap(A.g);
  const pin = place(A.g, `<circle r="26" fill="${C.red}" opacity=".25"/><circle r="12" fill="${C.redD}"/>`, 898, 560, 1);
  pin.fadeIn(q('محافظة'), .8).on((t, v) => { v.s *= 1 + .15 * Math.sin(t * 2); });
  T('أسيوط', { x: 1060, y: 560, size: 56, w: 800, c: '#3A2A1A', shadow: false, parent: A.d }).k(0, { o: 0 }).k(q('أسيوط'), { o: 0 }).k(q('أسيوط') + .8, { o: 1 }, 'o');
  T('١٩٩٨', { x: 960, y: 260, size: 120, w: 900, c: '#5A3D25', shadow: false, parent: A.d }).k(0, { o: 0 }).k(q('1998'), { o: 0, blur: 10 }).k(q('1998') + 1, { o: 1, blur: 0 }, 'o').k(q('محافظة') + .2, { o: 1 }).k(q('أسيوط') + .5, { o: 0 });
  // B · the mountains at dusk, men among the rocks
  const B = layer(sc, q('مناطق'), q('ناس', 2) - .2, 1.2, 1.2);
  bgGrad(B.g, '#3A3050', '#C98E5A');
  G(B.g, `<circle cx="1500" cy="520" r="90" fill="#F6C98A" opacity=".9"/><circle cx="1500" cy="520" r="400" fill="url(#GLOW)" opacity=".5"/>`);
  cliffs(B.g, 640, '#7A5A48', '#5A4034', 6, 1.4); cliffs(B.g, 820, '#5E4436', '#46322A', 8, 1.2);
  G(B.g, `<rect x="-400" y="820" width="${W + 800}" height="600" fill="#3E2C24"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M ${-100 + i * 260} 1080 L ${30 + i * 260} ${880 + (i % 3) * 30} L ${160 + i * 260} 1080 Z" fill="#33241D"/>`).join('')}`);
  const men = [0, 1, 2].map(i => { const m = actor(B.g, silhouette('#1E1512'), 500 + i * 380, 860 - (i % 2) * 40, .42 - i * .03); return m; });
  men.forEach((m, i) => { m.k(q('مناطق'), { x: 0 }).k(q('ناس', 2), { x: 160 + i * 40 }, 'lin'); m.on((t, v) => { v.y -= Math.abs(Math.sin(t * 2.4 + i)) * 6; }); });
  cap('مطاريد الجبل', q('مطاردي'), q('الصخور') + .5, { y: 200, size: 72 });
  // C · alone in the mountains at night; coming down for food
  const Cc = layer(sc, q('ناس', 2) - .2, q('لكن') - .2, 1.2, 1.2);
  starSky(Cc.g, 31, 90, 520); moon(Cc.g, 300, 150, 38);
  cliffs(Cc.g, 560, C.cliffN, C.cliffND, 12, 1.3);
  G(Cc.g, `<path d="M -400 1080 L -400 700 Q 300 620 760 700 Q 1100 760 1400 900 Q 1700 1000 2400 980 L 2400 1500 L -400 1500 Z" fill="#1A2032"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${1480 + i * 70}" y="${930 - (i % 2) * 20}" width="44" height="34" fill="${C.sodium}" opacity=".75"/>`).join('')}
    <circle cx="1650" cy="940" r="260" fill="url(#GLOW)" opacity=".35"/>`);
  campfire(Cc.g, 420, 700, .45);
  const lone = actor(Cc.g, CAST2.fugitive(), 520, 700, .3); alive(lone, 1.1);
  const walker = actor(Cc.g, silhouette('#0D1018'), 760, 720, .26);
  walker.k(0, { o: 0 }).k(q('وبينزلوا'), { o: 0, x: 0, y: 0 }).k(q('وبينزلوا') + .6, { o: 1 }).k(q('أسرهم') + .6, { x: 640, y: 210 }, 'lin');
  walker.on((t, v) => { v.y -= Math.abs(Math.sin(t * 4)) * 5; });
  // D · morning: the police station, an officer heads out
  const D = layer(sc, q('لكن') - .2, END, 1.2, 0);
  bgGrad(D.g, '#9FC3DA', '#F1DDB8');
  cliffs(D.g, 520, '#D9B98E', '#C7A57A', 3, .6);
  G(D.g, `<rect x="-400" y="760" width="${W + 800}" height="600" fill="#C7A87A"/>
    <rect x="300" y="330" width="820" height="440" fill="#EDE2C8"/><rect x="300" y="330" width="820" height="40" fill="#D6C7A6"/>
    ${[380, 560, 900, 1040].map(x => `<rect x="${x}" y="430" width="90" height="120" fill="#5A7080"/><path d="M ${x} 430 v 120 M ${x + 30} 430 v 120 M ${x + 60} 430 v 120" stroke="#2B2B2E" stroke-width="5"/>`).join('')}
    <rect x="690" y="560" width="120" height="210" fill="#5A3D25"/><rect x="560" y="370" width="380" height="54" rx="6" fill="#2E4E7A"/>`);
  T('مركز الشرطة', { x: 750, y: 397, size: 34, w: 800, c: '#F1E6D2', shadow: false, parent: D.d });
  G(D.g, palm(1260, 770, .9, '#3E5A2E') + palm(180, 780, .7, '#3E5A2E'));
  const truckD = actor(D.g, pickup({}), 1500, 860, .62); wheels(truckD, 40);
  const offD = actor(D.g, CAST2.officer(), 750, 780, .5); alive(offD, .4);
  offD.k(q('خرج'), { x: 0, y: 0 }).k(q('مأمورية') + 1.6, { x: 560, y: 70 }, 'sine'); walk(offD, q('خرج'), q('مأمورية') + 1.6, 1.3, 14);
  // camera
  shots(sc, [[t0, 1.0, 960, 540], [q('محافظة'), 2.1, 898, 560, 2.2], [q('مناطق'), 1.08, 900, 560], [q('بيهرب'), 1.2, 820, 700],
    [q('مطاردي'), 1.0, 960, 560], [q('ناس', 2), 1.15, 560, 640], [q('وبينزلوا'), 1.1, 1100, 760], [q('والأبض'), 1.0, 960, 540, 2],
    [q('لكن'), 1.08, 800, 560], [q('خرج'), 1.25, 1000, 640], [q('هيكون'), 1.45, 1080, 560, 2]]);
  sfx('page', q('1998') - .2, .2); sfx('windSoft', q('مناطق'), .35); sfx('step', q('وبينزلوا') + .8, .18); sfx('step', q('وبينزلوا') + 1.6, .16);
  sfx('door', q('خرج') - .2, .25); [0, .8, 1.6, 2.4].forEach(d => sfx('step', q('خرج') + .3 + d, .18));
});

/* -------------------------------------------------------------- S03 · noon in the fields: the horseman */
BUILDERS.push(function s03() {
  const q = (k, n = 1, f) => cue('s03', k, n, f), t0 = seg('s03').start - .6, END = seg('s04').start + .6;
  const sc = scene('s03', t0, END, 0);
  const dayField = (g, seed, scroll = 0) => {
    bgGrad(g, '#8FB9D6', '#EAD9B0'); G(g, `<circle cx="960" cy="60" r="70" fill="#FFF3D0"/><circle cx="960" cy="60" r="500" fill="url(#GLOWW)" opacity=".5"/>`);
    cliffs(g, 470, '#D8BC94', '#C9AB80', seed, .45);
    const back = S(g, 'g'); caneBand(back, 620, { n: 24, h: 200, s: .6, seed, col: C.caneDayD, colL: C.caneDay, ground: '#B79A6A', sway: 1.2 });
    G(g, `<rect x="-400" y="760" width="${W + 800}" height="140" fill="#C9AC7A"/><path d="M -400 790 H ${W + 400} M -400 880 H ${W + 400}" stroke="#B39463" stroke-width="5"/>`);
    const front = S(g, 'g'); caneBand(front, 1180, { n: 10, h: 380, s: 1.4, seed: seed + 3, col: '#4A6A2E', colL: C.caneDay, ground: '#8A6E48', sway: 1.6 });
    if (scroll) { N(back).on((t, v) => { v.x -= ((t * scroll * .3) % 400); }); N(front).on((t, v) => { v.x -= ((t * scroll) % 600); }); }
    return { back, front };
  };
  // A · the pickup on the field road at noon
  const A = layer(sc, t0, q('واثناء') + .2, 1.0, 1.0);
  dayField(A.g, 41, 140);
  const men = [[-260, C.skinD, '#1E1A17'], [-170, '#B07A54', '#2A221D'], [-80, C.skinP, '#1E1A17']];
  const tr = actor(A.g, pickup({ men }), 900, 860, .8); tr.on((t, v) => { v.y += Math.sin(t * 9) * 1.5; });
  wheels(tr, 40); tr.k(t0, { x: -200 }).k(q('واثناء') + .2, { x: 60 }, 'lin');
  const clk = T('١٢ الضهر', { x: 1640, y: 160, size: 56, w: 800, c: '#3A2A1A', shadow: false, parent: A.d });
  clk.k(0, { o: 0 }).k(q('12'), { o: 0 }).k(q('12') + .8, { o: 1 }, 'o').k(q('الضابط') + .6, { o: 0 });
  // B · the horseman appears ahead, a boy behind him
  const B = layer(sc, q('واثناء'), q('اول') + .2, 1.0, 1.0);
  dayField(B.g, 43, 0);
  const rider = actor(B.g, `<g transform="translate(-10,-250)">${CAST2.uncle()}</g><g transform="translate(-30,-300) translate(-40,-260)">${rifle()}</g>
     <g transform="translate(-120,-236)">${CAST2.boy1()}</g>${horse('#5E4030')}`, 1300, 900, .72);
  rider.outer.setAttribute('transform', 'translate(1300,900) scale(-.72,.72)');
  rider.k(q("ظهر"), { x: -300 }).k(q('بندقية') + .5, { x: 0 }, 'sine');
  // C · he senses the police and gallops away; the officers take cover
  const Cc = layer(sc, q('اول'), q('الطفل', 1) - .2, .8, .9);
  dayField(Cc.g, 45, 260);
  const rider2 = actor(Cc.g, `<g transform="translate(-10,-250)">${CAST2.uncle()}</g><g transform="translate(-70,-560)">${rifle()}</g>
     <g transform="translate(-120,-236)">${CAST2.boy1()}</g>${horse('#5E4030')}`, 900, 900, .72);
  const tRun = q('حاول');
  gallop(rider2, tRun, q('الطفل', 1) + 1, 1.7); rider2.k(tRun, { x: -200 }).k(q('الطفل', 1), { x: 700 }, 'io');
  const dust2 = dust(Cc.g, 40, '#D9C29A', .4, 9, .2); N(dust2).k(0, { o: 0 }).k(tRun, { o: 0 }).k(tRun + 1, { o: 1 });
  const cover = place(Cc.g, `<g transform="translate(-260,0)">${CAST2.detective()}</g>`, 300, 1000, .55);
  cover.k(q('القوة'), { y: 0 }).k(q('القوة') + .8, { y: 120 }, 'sine');
  // D · the dilemma: the boy's frightened face / the officer's choice
  const D = layer(sc, q('الطفل', 1) - .2, q('وفجأة') - .2, .9, .9);
  bgGrad(D.g, '#B8C9B0', '#E8D7AE', true);
  caneBand(D.g, 1200, { n: 9, h: 900, s: 2, seed: 51, col: '#5A7A3A', colL: C.caneDay, ground: '#9A7E52', sway: 2 });
  const boyB = actor(D.g, CAST2.boy1({ brow: 'up' }), 620, 1180, 2.2); alive(boyB, .2, 2.6);
  mouthCtl(boyB, [[0, 'F']]); boyB.P('eyes').on((t, v) => { v.x += Math.sin(t * 1.7) * 4; });
  const offB = actor(D.g, CAST2.officer({ brow: 'hard' }), 1420, 1290, 1.6); alive(offB, .5);
  offB.k(0, { o: 0 }).k(q('الضابط', 2) - .3, { o: 0, x: 120 }).k(q('الضابط', 2) + .6, { o: 1, x: 0 }, 'sine');
  offB.P('armR').k(q('محدش') - .2, { r: 0 }).k(q('محدش') + .4, { r: -150 }, 'sine');
  mouthCtl(offB, [[0, 'N']], [[q('محدش'), q('اهم', 1, 't1')]], 'O', 6);
  line('«محدّش يضرب... حياة الولد أهم»', q('محدش'), q('اهم', 1, 't1') + .8);
  // E · he jumps down and vanishes in the cane; the boy stays
  const E = layer(sc, q('وفجأة') - .2, END, .9, 0);
  dayField(E.g, 47, 0);
  const unc = actor(E.g, CAST2.uncle(), 1000, 900, .72);
  const hz = actor(E.g, horse('#5E4030'), 1000, 900, .72);
  const boyOn = actor(E.g, CAST2.boy1(), 914, 730, .72);
  const tJump = q('نط');
  unc.k(tJump - .3, { x: -10, y: -180, o: 1 }).k(tJump + .5, { x: 260, y: 0 }, 'sine').k(q('واختفى') + .6, { x: 760, y: -40, o: 1 }, 'sine').k(q('واختفى') + 1.2, { o: 0 });
  walk(unc, tJump + .5, q('واختفى') + 1.2, 2.2, 18);
  for (const n of [hz, boyOn]) n.k(q('وفجأة'), { x: -100 }).k(tJump + 1, { x: 0 }, 'o');
  const kidAlone = actor(E.g, CAST2.boy1(), 780, 900, .72); alive(kidAlone, .6, 3);
  const tK = q('الطفل', 3);
  boyOn.k(tK - .4, { o: 1 }).k(tK + .5, { o: 0 }, 'sine');
  kidAlone.k(0, { o: 0 }).k(tK - .4, { o: 0 }).k(tK + .5, { o: 1 }, 'sine');
  // camera
  shots(sc, [[t0, 1.0, 960, 560], [q('ومعاه'), 1.35, 620, 640], [q('بلبس'), 1.05, 960, 560],
    [q('واثناء'), 1.0, 960, 560], [q('راجل'), 1.3, 1250, 560], [q('ووراه'), 1.9, 1330, 480, .8], [q('سنين'), 1.1, 1100, 560],
    [q('اول'), 1.0, 960, 560], [q('يضرب'), 1.15, 1200, 560], [q('القوة'), 1.35, 520, 700], [q('مشكلة'), 1.1, 960, 560],
    [q('الطفل', 1), 1.0, 760, 540, .6], [q('طلقة'), 1.15, 640, 460], [q('الضابط', 2), 1.0, 1100, 520, .8], [q('محدش'), 1.12, 1300, 480],
    [q('وفجأة'), 1.0, 960, 560], [q('واختفى'), 1.2, 1500, 620], [q('هرب'), 1.0, 960, 560], [q('بدأت'), 1.35, 860, 640, 2]]);
  for (let t = q('اول') + 1.6; t < q('الطفل', 1); t += .42) sfx('hoof', t, .12);
  sfx('engineLow', t0 + .2, .22); sfx('rustle', q('واختفى') + .2, .35); sfx('rustle', q('واختفى') + 1.0, .25);
  sfx('hoof', q('راجل') + .3, .1); sfx('hoof', q('راجل') + 1.2, .1); sfx('hoof', q('بندقية'), .1);
});
