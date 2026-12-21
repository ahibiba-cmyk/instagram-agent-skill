/* ============================================================================
   The blanket · the favour returned · the message · the question · end card
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];

/* a sleeping child's face (eyes closed), big; returns the actor */
function sleeper(g, x, y, s) {
  const a = actor(g, face2({ skin: '#C08E66', hair: 'short', hairCol: '#2A1E18', blush: true }), x, y, s);
  a.P('eyes').k(0, { sy: .12 });
  a.on((t, v) => { v.y += Math.sin(t * 1.6) * 3; });
  return a;
}
/* the officer holding the boy wrapped in a blanket */
function holding(g, x, y, s, o = {}) {
  const a = actor(g, (o.who || CAST2.officerNight)(), x, y, s);
  const kid = place(a.g, `<g transform="rotate(-70)">${CAST2.boy2()}</g>`, 40, -260, .62);
  G(a.g, `<g transform="translate(30,-250)"><path d="M -150 -40 Q -170 40 -40 70 Q 100 90 150 30 Q 170 -40 120 -60 Q 0 -20 -150 -40 Z" fill="#7A3E34"/>
    <path d="M -130 -10 Q 0 30 130 0" stroke="#6A3229" stroke-width="7" fill="none"/></g>`);
  a.P('armL').k(0, { r: -50 }); a.P('armR').k(0, { r: 50 });
  kid.on((t, v) => { v.y += Math.sin(t * 1.6) * 2; });
  return { a, kid };
}

/* -------------------------------------------------------------- S10 · the favour returned */
BUILDERS.push(function s10() {
  const q = (k, n = 1, f) => cue('s10', k, n, f), t0 = seg('s10').start - .6, END = seg('s11').start + .6;
  const sc = scene('s10', t0, END, 0);
  // A · back to the first scene: he points, the officer kneels, the blanket opens
  const A = layer(sc, t0, q('لكن') - .2, 1.0, .9);
  const F = fireSet(A.g);
  const off = actor(A.g, CAST2.officerNight(), -300, 900, .7); alive(off, .7);
  off.k(t0, { x: 300 }).k(q('الراجل') + .4, { x: 520 }, 'sine'); walk(off, t0, q('الراجل') + .4, 1.0, 10);
  off.k(q('قرب') - .2, { x: 520 }).k(q('منها') + .6, { x: 860 }, 'sine'); walk(off, q('قرب') - .2, q('منها') + .6, 1.1, 10);
  off.k(q('وبدأ') - .2, { y: 0 }).k(q('وبدأ') + .6, { y: 60 }, 'sine');                 // he bends down
  off.P('armR').k(q('يفتحها') - .3, { r: 0 }).k(q('يفتحها') + .5, { r: -60 }, 'sine');
  F.fug.P('armR').k(q('شاور') - .3, { r: 0 }).k(q('شاور') + .6, { r: 70 }, 'sine').k(q('الضابط') + .6, { r: 70 }).k(q('قرب') + .8, { r: 0 }, 'sine');
  F.lid.k(q('يفتحها'), { r: 0 }).k(q('احتمال') + 1, { r: -40 }, 'sine');
  cap('ونرجع... لأول مشهد', q('نرجع') - .3, q('الراجل') + .4, { y: 960, size: 46 });
  // B · inside: the boy, asleep, alive
  const B = layer(sc, q('لكن') - .2, q('الضابط', 2) - .2, .8, .9);
  G(B.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#1A120E"/><circle cx="1200" cy="500" r="900" fill="url(#GLOW)" opacity=".55"/>
    <path d="M -100 1300 Q -200 500 400 420 Q 960 330 1500 420 Q 2100 520 2000 1300 Z" fill="#7A3E34"/><path d="M 0 700 Q 960 520 1900 700" stroke="#6A3229" stroke-width="16" fill="none"/>`);
  const kidB = sleeper(B.g, 960, 1660, 3.1);
  G(B.g, `<path d="M -100 1300 Q 300 880 960 900 Q 1600 880 2000 1300 Z" fill="#8A4A3E"/><path d="M 200 1080 Q 960 940 1720 1080" stroke="#6A3229" stroke-width="14" fill="none"/>
    <path d="M 640 920 Q 960 860 1280 920 L 1300 990 Q 960 930 620 990 Z" fill="#8A3B3B"/>`);
  const reveal = N(S(B.g, 'rect', { x: -400, y: -400, width: W + 800, height: H + 800, fill: '#120C0A' }));
  reveal.k(0, { o: 1 }).k(q('لكن') - .1, { o: 1 }).k(q('لقى') + .4, { o: 0 }, 'sine');
  cap('عايش... وسليم', q('عايش') - .2, q('وسليم') + 1.2, { y: 980, size: 54 });
  // C · he lifts him and holds him close
  const Cc = layer(sc, q('الضابط', 2) - .2, q('وبص') - .2, .9, .9);
  fireSet(Cc.g);
  const H1 = holding(Cc.g, 960, 1150, 1.3); alive(H1.a, .2);
  H1.a.k(q('شاله') - .2, { y: 60 }).k(q('شاله') + .8, { y: 0 }, 'sine');
  H1.a.P('head').k(q('وحضنه'), { r: 0 }).k(q('وحضنه') + .8, { r: -8 }, 'sine');
  H1.a.P('eyes').k(q('وحضنه'), { sy: 1 }).k(q('وحضنه') + .6, { sy: .25 }, 'sine').k(q('يدفيه') + .8, { sy: 1 }, 'sine');
  breath(Cc.g, 1000, 640, 3.0, .1);
  // D · the question
  const D = layer(sc, q('وبص') - .2, q('اتضح') - .2, .9, .9);
  const FD = fireSet(D.g, { fx: 1450 });
  const H2 = holding(D.g, 700, 900, .7); alive(H2.a, .5);
  H2.a.P('eyes').k(q('وبص'), { x: 0 }).k(q('وبص') + .5, { x: 12 }, 'sine');
  mouthCtl(H2.a, [[0, 'N']], [[q('أنت'), q('إزاي', 1, 't1')]]);
  FD.fug.P('head').k(q('أنت'), { r: 0 }).k(q('إزاي') + .4, { r: 5 }, 'sine');
  line('«إنت عملتها إزاي؟»', q('أنت') - .2, q('إزاي', 1, 't1') + .7);
  // E · what he did: three quiet vignettes
  const mt = memoryTint(hudSvg(sc)); mt.k(0, { o: 0 }).k(q('اتضح') - .3, { o: 0 }).k(q('اتضح') + .6, { o: 1 }).k(q('وكل') - .6, { o: 1 }).k(q('وكل') + .3, { o: 0 });
  const E1 = layer(sc, q('اتضح') - .2, q('وبعدها') - .2, .9, .9);
  starSky(E1.g, 121, 70, 480);
  G(E1.g, `<rect x="-400" y="800" width="${W + 800}" height="600" fill="#1C1A20"/>` + house(1100, 820, 520, 330, '#2A2D3E', true));
  const fg1 = actor(E1.g, CAST2.fugitive(), 400, 940, .62); fg1.k(q('نزل') - .2, { x: -500 }).k(q('لأخوال') + .4, { x: 400 }, 'sine'); walk(fg1, q('نزل') - .2, q('لأخوال') + .4, 1.0, 10);
  const ua = actor(E1.g, uncleA(), 1260, 940, .6), ub = actor(E1.g, uncleB(), 1420, 940, .6);
  for (const u of [ua, ub]) { alive(u, .4, 3.2); u.k(0, { o: 0 }).k(q('لأخوال') - .3, { o: 0 }).k(q('لأخوال') + .5, { o: 1 }); u.P('head').k(q('ورجع'), { r: 0 }).k(q('ورجع') + .8, { r: 8 }, 'sine'); }
  const rg = place(E1.g, `<g transform="rotate(90)">${rifle()}</g>`, 1180, 760, .6);
  rg.k(0, { o: 0 }).k(q('ورجع') - .3, { o: 0, x: 0 }).k(q('ورجع') + .3, { o: 1 }).k(q('البندقية') + .9, { x: -340 }, 'sine');
  const E2 = layer(sc, q('وبعدها') - .2, q('الطرفين') - .2, .9, .9);
  riverNight(E2.g, 131);
  place(E2.g, felucca(), 1600, 770, .5);
  const kn = actor(E2.g, CAST2.kidnapper(), 1300, 920, .62); alive(kn, .3, 4.6); kn.P('head').k(q('وأجبره'), { r: 0 }).k(q('وأجبره') + .8, { r: 8 }, 'sine');
  const fg2 = actor(E2.g, CAST2.fugitive(), 640, 920, .66); alive(fg2, .2, 5);
  fg2.k(q('وبعدها') - .2, { x: -300 }).k(q('للخاطف') + .6, { x: 0 }, 'sine'); walk(fg2, q('وبعدها') - .2, q('للخاطف') + .6, 1.0, 10);
  const lb = actor(E2.g, CAST2.boy2(), 1180, 920, .5); alive(lb, .6, 3);
  lb.k(q('يسلم') - .2, { x: 0 }).k(q('سليم', 2) + .8, { x: -420 }, 'sine'); walk(lb, q('يسلم') - .2, q('سليم', 2) + .8, 1.4, 8);
  fogLayer(E2.g, 760, .5);
  const E3 = layer(sc, q('الطرفين') - .2, q('وكل') - .2, .8, .9);
  starSky(E3.g, 141, 90, 560); moon(E3.g, 960, 300, 90);
  G(E3.g, `<path d="M -400 1500 L -400 820 Q 600 780 960 700 Q 1300 780 ${W + 400} 820 L ${W + 400} 1500 Z" fill="#11141E"/>`);
  actor(E3.g, CAST2.fugitive(), 960, 720, .55).k(0, { o: .95 });
  // F · all of it, to return a favour
  const Fv = layer(sc, q('وكل') - .2, q('الضابط', 4) - .2, .9, .9);
  const FF = fireSet(Fv.g, { fx: 1300 });
  const H3 = holding(Fv.g, 620, 900, .7); alive(H3.a, .3);
  FF.fug.P('head').k(q('وكل'), { r: 0 }).k(q('الجميل'), { r: -6 }, 'sine');
  const vid = uid('vf'); const mem = N(S(Fv.g, 'g'));
  G(mem.el, `<defs><clipPath id="${vid}"><circle cx="1000" cy="300" r="210"/></clipPath></defs>`);
  const mg = S(mem.el, 'g', { 'clip-path': `url(#${vid})` });
  G(mg, `<rect x="760" y="60" width="480" height="480" fill="#E8B07A"/><circle cx="1080" cy="220" r="40" fill="#FFE3B0"/><rect x="760" y="330" width="480" height="240" fill="#B99A6E"/>`);
  place(mg, CAST2.sister(), 960, 470, .3); place(mg, CAST2.boy1(), 1010, 470, .3);
  G(mem.el, `<circle cx="1000" cy="300" r="210" fill="none" stroke="${C.cap2}" stroke-width="4" opacity=".45"/>`);
  mem.k(0, { o: 0 }).k(q('ابنه') - .4, { o: 0 }).k(q('ابنه') + .6, { o: 1 }, 'sine');
  cap('عشان يرد الجميل', q('يرد') - .3, q('شهور') + .8, { y: 980, size: 50 });
  // G · he leaves on the river, into the mist
  const Gl = layer(sc, q('الضابط', 4) - .2, END, .9, 0);
  riverNight(Gl.g, 151);
  const gb = actor(Gl.g, `${felucca()}<g transform="translate(60,-24) scale(.9)">${CAST2.fugitive()}</g>`, 1000, 750, .5);
  gb.on((t, v) => { v.y += Math.sin(t * 1.2) * 4; }); gb.k(q('الضابط', 4) - .2, { x: 0 }).k(END, { x: 700 }, 'lin');
  const H4 = holding(Gl.g, 560, 1040, .72); alive(H4.a, .5);
  fogLayer(Gl.g, 720, .8);
  cap('رجّعله طفل... من موت كان ممكن يكون أكيد', q('رجع', 3) - .3, null, { y: 980, size: 44 });
  shots(sc, [[t0, 1.0, 960, 560], [q('الراجل'), 1.3, 1200, 600], [q('قرب'), 1.1, 900, 640], [q('يفتحها'), 1.5, 820, 760], [q('أسوأ'), 1.7, 800, 800],
    [q('لكن'), 1.0, 960, 540], [q('عايش'), 1.12, 960, 600],
    [q('الضابط', 2), 1.0, 960, 560], [q('وحضنه'), 1.15, 960, 660], [q('يدفيه'), 1.05, 960, 600],
    [q('وبص'), 1.0, 960, 560], [q('أنت'), 1.35, 1100, 560],
    [q('اتضح'), 1.0, 960, 560], [q('لأخوال'), 1.2, 1100, 640], [q('البندقية'), 1.35, 1100, 620],
    [q('وبعدها'), 1.0, 960, 600], [q('يسلم'), 1.25, 1000, 680],
    [q('الطرفين'), 1.0, 960, 560], [q('بيخافوا'), 1.25, 960, 520],
    [q('وكل'), 1.0, 960, 560], [q('الجميل'), 1.2, 1100, 560], [q('ابنه'), 1.15, 960, 480],
    [q('الضابط', 4), 1.0, 960, 580], [q('رجع', 3), 1.15, 1100, 640, 2.5]]);
  sfx('fire', t0 + .3, .2); [0, .7, 1.4].forEach(d => sfx('step', t0 + .4 + d, .16)); sfx('cloth', q('يفتحها') + .1, .25);
  sfx('chimeSoft', q('عايش'), .16); sfx('cloth', q('شاله'), .2);
  sfx('waterSoft', q('وبعدها'), .2); sfx('oar', q('الضابط', 4), .16); sfx('waterSoft', q('الضابط', 4), .22);
});

/* -------------------------------------------------------------- S11 · the message */
BUILDERS.push(function s11() {
  const q = (k, n = 1, f) => cue('s11', k, n, f), t0 = seg('s11').start - .6, END = seg('s12').start + .6;
  const sc = scene('s11', t0, END, 0);
  // A · dawn at the station; the father takes his son
  const A = layer(sc, t0, q('لكن') - .2, 1.0, 1.0);
  bgGrad(A.g, '#5A6A8E', '#F2C08A'); G(A.g, `<circle cx="1500" cy="760" r="90" fill="#FFE2B0"/><circle cx="1500" cy="760" r="600" fill="url(#GLOW)" opacity=".5"/>`);
  G(A.g, `<rect x="-400" y="800" width="${W + 800}" height="600" fill="#6A5A4A"/><rect x="300" y="380" width="1000" height="420" fill="#C9B89A"/><rect x="300" y="380" width="1000" height="20" fill="#A8977A"/>
    ${[380, 560, 1040, 1180].map(x => `<rect x="${x}" y="470" width="80" height="110" fill="#5A4A3A"/>`).join('')}<rect x="760" y="600" width="140" height="200" fill="#5A3D25"/>
    <rect x="700" y="420" width="260" height="56" rx="6" fill="#2E4E7A"/>`);
  T('مركز الشرطة', { x: 830, y: 448, size: 30, w: 800, c: '#F1E6D2', shadow: false, parent: A.d });
  const tSwap = q('وانتهت') + .6;
  const HA = holding(A.g, 560, 960, .62, { who: CAST2.officer }); alive(HA.a, .4);
  HA.a.k(t0, { x: -500 }).k(q('والطفل') + .6, { x: 0 }, 'sine'); walk(HA.a, t0, q('والطفل') + .6, 1.0, 10);
  HA.kid.k(0, { o: 1 }).k(tSwap - .2, { o: 1 }).k(tSwap + .4, { o: 0 });
  const fa = actor(A.g, CAST2.father({ brow: 'n' }), 1250, 960, .62); alive(fa, .2, 3);
  fa.k(0, { o: 0 }).k(q('والطفل') - .2, { o: 0, x: 200 }).k(q('حضنه') + .6, { o: 1, x: 0 }, 'sine').k(q('وانتهت'), { x: -420 }, 'sine');
  walk(fa, q('والطفل') - .2, q('وانتهت'), 1.8, 14);
  const fkid = place(fa.g, `<g transform="rotate(-70)">${CAST2.boy2()}</g>`, 40, -260, .62); fkid.k(0, { o: 0 }).k(tSwap - .2, { o: 0 }).k(tSwap + .4, { o: 1 });
  fa.P('armL').k(tSwap - .5, { r: 0 }).k(tSwap, { r: -50 }, 'sine'); fa.P('armR').k(tSwap - .5, { r: 0 }).k(tSwap, { r: 50 }, 'sine');
  mouthCtl(fa, [[0, 'N'], [tSwap, 'S']]); mouthCtl(HA.a, [[0, 'N'], [tSwap + .5, 'S']]);
  // B · it started six months earlier: the corridor bench (memory)
  const B = layer(sc, q('لكن') - .2, q('قرار') - .2, 1.0, 1.0);
  corridor(B.g);
  const by = actor(B.g, CAST2.boy1(), 960, 760, .72); alive(by, .1, 3.2);
  by.P('legL').on((t, v) => { v.r += Math.sin(t * 3.2) * 18; }); by.P('legR').on((t, v) => { v.r += Math.sin(t * 3.2 + 1.6) * 18; });
  const oB = actor(B.g, CAST2.officer(), 1500, 1000, .9); alive(oB, .5);
  const mt = memoryTint(hudSvg(sc)); mt.k(0, { o: 0 }).k(q('لكن') - .2, { o: 0 }).k(q('لكن') + .7, { o: 1 }).k(q('قرار') - .6, { o: 1 }).k(q('قرار') + .3, { o: 0 });
  cap('بداية الحل... قبل الجريمة بست شهور', q('بداية') - .3, q('كاملة') + .8, { y: 980, size: 46 });
  // C · one small decision, two children
  const Cc = layer(sc, q('قرار') - .2, q('وطبعا') - .2, 1.0, 1.0);
  bgGrad(Cc.g, '#2A3050', '#121626', true); dust(Cc.g, 24, C.amber, .12, 33, .3);
  const p1 = photo(Cc.g, `<g transform="translate(0,140) scale(.62)">${CAST2.boy1()}</g>`, 640, 540, -4, '#C9A27A');
  const p2 = photo(Cc.g, `<g transform="translate(0,140) scale(.62)">${CAST2.boy2()}</g>`, 1280, 540, 4, '#7A8AA8');
  p1.k(0, { o: 0 }).k(q('قرار') - .2, { o: 0, y: 30 }).k(q('قرار') + .8, { o: 1, y: 0 }, 'sine');
  p2.k(0, { o: 0 }).k(q('إنقاذ') - .4, { o: 0, y: 30 }).k(q('إنقاذ') + .6, { o: 1, y: 0 }, 'sine');
  const link = N(S(Cc.g, 'path', { d: 'M 800 520 Q 960 420 1120 520', stroke: C.amber, 'stroke-width': 6, fill: 'none', pathLength: 1, 'stroke-linecap': 'round' }));
  link.draw(q('سبب') - .2, 1.2, 'io');
  word('الرحمة', 640, 880, q('الرحمة') - .2, q('وطبعا') - 1, { size: 64, c: C.amber, font: 'taj' });
  word('والعدل', 1280, 880, q('والعدل') - .2, q('وطبعا') - 1, { size: 64, c: C.amber, font: 'taj' });
  // D · and still: no erasing his crimes
  const D = layer(sc, q('وطبعا') - .2, q('لكن', 2) - .2, 1.0, 1.0);
  starSky(D.g, 161, 80, 520); moon(D.g, 1500, 200, 44);
  cliffs(D.g, 600, C.cliffN, C.cliffND, 17, .9);
  G(D.g, `<path d="M -400 1500 L -400 720 L 500 680 L 900 760 L ${W + 400} 820 L ${W + 400} 1500 Z" fill="#141826"/>`);
  const lone = actor(D.g, CAST2.fugitive(), 600, 700, .5); alive(lone, .8, 5);
  campfire(D.g, 760, 706, .3);
  cap('ده ما يمسحش جرايمه... ولا يعفيه من العقاب', q('يمسحش') - .4, q('العقاب') + 1, { y: 980, size: 46 });
  // E · do good and forget it
  const E = layer(sc, q('لكن', 2) - .2, END, 1.0, 0);
  bgGrad(E.g, '#6A7AA0', '#F4CC96'); G(E.g, `<circle cx="960" cy="640" r="110" fill="#FFE6B8"/><circle cx="960" cy="640" r="700" fill="url(#GLOW)" opacity=".55"/>`);
  cliffs(E.g, 620, '#8A7A8A', '#7A6A7A', 21, .5);
  water(E.g, 660, 860, '#7A8AA8');
  const sb = place(E.g, felucca({ sail: '#F2E6CC' }), 400, 780, .45); sb.k(q('لكن', 2) - .2, { x: 0 }).k(END, { x: 380 }, 'lin'); sb.on((t, v) => { v.y += Math.sin(t * 1.2) * 3; });
  G(E.g, `<rect x="-400" y="860" width="${W + 800}" height="600" fill="#5A6A4A"/>` + palm(200, 880, .9, '#2A3A2A') + palm(1720, 880, .8, '#2A3A2A'));
  cap('اعمل الخير... وانساه', q('خير') - .3, null, { y: 960, size: 58 });
  shots(sc, [[t0, 1.0, 960, 560], [q('والطفل'), 1.2, 900, 640], [q('حضنه'), 1.35, 960, 620], [q('وانتهت'), 1.15, 980, 600],
    [q('لكن'), 1.0, 960, 560], [q('بداية'), 1.3, 1100, 560],
    [q('قرار'), 1.0, 960, 540], [q('الرحمة'), 1.1, 960, 580], [q('إنقاذ'), 1.15, 1100, 540],
    [q('وطبعا'), 1.0, 960, 560], [q('جرائمه'), 1.3, 700, 620],
    [q('لكن', 2), 1.0, 960, 560], [q('وتنساه'), 1.1, 960, 600, 2]]);
  sfx('engineLow', t0 + .2, .16); [0, .4, .8, 1.2].forEach(d => sfx('step', q('والطفل') + d, .15)); sfx('chimeSoft', q('قرار'), .14);
  sfx('waterSoft', q('لكن', 2), .2);
});

/* -------------------------------------------------------------- S12 · the question */
BUILDERS.push(function s12() {
  const q = (k, n = 1, f) => cue('s12', k, n, f), t0 = seg('s12').start - .6, END = TIMELINE.end_card.start + .05;
  const sc = scene('s12', t0, END, 0);
  const A = layer(sc, t0, null, 1.0, 0);
  G(A.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#1A1E22"/>`);
  // a window onto the dark field with a far fire
  const wid = uid('win');
  G(A.g, `<defs><clipPath id="${wid}"><rect x="1100" y="140" width="620" height="460"/></clipPath></defs>`);
  const win = S(A.g, 'g', { 'clip-path': `url(#${wid})` });
  starSky(win, 171, 40, 420); G(win, `<circle cx="1500" cy="470" r="100" fill="url(#GLOW)" opacity=".8"/>`);
  campfire(win, 1500, 480, .12); caneBand(win, 520, { n: 14, h: 120, s: .5, seed: 71, col: '#0E1E18', colL: '#152A22', ground: '#0B0E12' });
  G(A.g, `<rect x="1100" y="140" width="620" height="460" fill="none" stroke="#3A2A1E" stroke-width="24"/><path d="M 1410 140 V 600 M 1100 370 H 1720" stroke="#3A2A1E" stroke-width="12"/>
    <rect x="-400" y="760" width="${W + 800}" height="600" fill="#4A3220"/><rect x="-400" y="760" width="${W + 800}" height="20" fill="#5E4128"/>
    <circle cx="560" cy="520" r="520" fill="url(#GLOW)" opacity=".55"/>`);
  const ph = place(A.g, rotary(), 640, 800, 1.6);
  ph.on((t, v) => { v.s *= 1 + .01 * Math.sin(t * 1.4); });
  place(A.g, teaGlass(), 980, 790, 1.4); breath(A.g, 990, 690, 3.4, .2);
  cap('لو كنت مكان الظابط...', q('لو') - .3, q('الليل') + .6, { y: 900, size: 52 });
  const qq = T('كنت هتثق في مكالمة المجرم؟', { x: 960, y: 900, size: 58, w: 800, c: C.cap2, font: 'taj', bg: 'rgba(6,10,23,.6)', pad: '14px 44px', rad: 18, shadow: false, parent: hud(sc) });
  qq.k(0, { o: 0 }).k(q('ولا') - .3, { o: 0, y: 10 }).k(q('ولا') + .6, { o: 1, y: 0 }, 'o').k(q('اكتب') - .2, { o: 1 }).k(q('اكتب') + .6, { o: 0 });
  const cm = T('اكتب رأيك في التعليقات', { x: 960, y: 900, size: 52, w: 800, c: '#1A1410', bg: C.amber, pad: '14px 44px', rad: 18, shadow: false, parent: hud(sc) });
  cm.k(0, { o: 0 }).k(q('اكتب') + .2, { o: 0, y: 10 }).k(q('اكتب') + 1, { o: 1, y: 0 }, 'o');
  shots(sc, [[t0, 1.0, 960, 540], [q('هتثق'), 1.12, 900, 560], [q('ولا'), 1.2, 1400, 420], [q('اكتب'), 1.05, 960, 540, 2]]);
  sfx('chimeSoft', q('اكتب'), .14);
});

/* -------------------------------------------------------------- END CARD */
BUILDERS.push(function endCard() {
  const ec = TIMELINE.end_card, t0 = ec.start - .45, END = ec.end;
  const sc = scene('end', t0, END, .8);
  starSky(sc.svg, 181, 110, 700); moon(sc.svg, 1560, 200, 50);
  cliffs(sc.svg, 820, '#151C30', '#0F1424', 19, .6);
  caneBand(sc.svg, 1010, { n: 22, h: 260, s: .9, seed: 83, col: '#08120E', colL: '#0E1C16', ground: '#050708' });
  campfire(sc.svg, 960, 1000, .3);
  const a = T('مطرود الجبل', { y: 380, size: 140, w: 900, c: C.cap2, shadow: '0 10px 60px rgba(0,0,0,.9)' });
  a.k(t0, { o: 0, blur: 12 }).k(ec.start + 1.4, { o: 1, blur: 0 }, 'o');
  T('المجرم اللي أنقذ الطفل', { y: 515, size: 50, w: 700, c: C.amber, font: 'taj' }).k(0, { o: 0 }).k(ec.start + .8, { o: 0 }).k(ec.start + 2, { o: 1 }, 'o');
  T('معالجة درامية مستوحاة من رواية اللواء وليد السيسي في برنامج «وقد كان»', { y: 660, size: 38, w: 700, c: C.cap2, font: 'taj' }).fadeIn(ec.start + 2, 1);
  T('الشخصيات مرسومة ولا تمثّل أشخاصًا حقيقيين', { y: 726, size: 30, w: 500, c: '#B9C2D0', font: 'taj' }).fadeIn(ec.start + 2.8, 1);
  sc.camera.k(t0, { s: 1.04 }).k(END, { s: 1 }, 'o');
  sc.node.k(END - 1.4, { o: 1 }).k(END, { o: 0 }, 'io');
});
