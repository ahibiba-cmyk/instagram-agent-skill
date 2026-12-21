/* ============================================================================
   The boy at the station · the first phone call · the report at 2:30 a.m.
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];

/* an old photo on the desk (inner drawing placed with head around y -60) */
function photo(g, inner, x, y, rot = -4, bg = '#B9A98A') {
  const id = uid('ph');
  return place(g, `<g transform="rotate(${rot})"><rect x="-150" y="-180" width="300" height="370" fill="#F4EEDF"/>
    <defs><clipPath id="${id}"><rect x="-130" y="-160" width="260" height="280"/></clipPath></defs>
    <rect x="-130" y="-160" width="260" height="280" fill="${bg}"/><g clip-path="url(#${id})">${inner}</g>
    <rect x="-130" y="-160" width="260" height="280" fill="#7A5A30" opacity=".16"/></g>`, x, y, 1);
}
/* a corridor bench in the station (day) */
function corridor(g) {
  G(g, `<rect x="-400" y="-300" width="${W + 800}" height="${H + 600}" fill="${C.wall}"/>
    <rect x="-400" y="560" width="${W + 800}" height="360" fill="${C.wallD}"/><rect x="-400" y="900" width="${W + 800}" height="500" fill="#7A6A56"/>
    ${[0, 1, 2].map(i => `<rect x="${200 + i * 620}" y="200" width="200" height="380" fill="#5A3D25"/><rect x="${215 + i * 620}" y="215" width="170" height="160" fill="#4A321F"/>`).join('')}
    <rect x="620" y="700" width="680" height="30" rx="6" fill="#6B4A2E"/><rect x="640" y="730" width="20" height="170" fill="#4A321F"/><rect x="1260" y="730" width="20" height="170" fill="#4A321F"/>
    <rect x="620" y="600" width="680" height="22" rx="6" fill="#6B4A2E"/><path d="M 640 622 V 700 M 1280 622 V 700" stroke="#4A321F" stroke-width="16"/>`);
}

/* -------------------------------------------------------------- S04 · the innocent boy */
BUILDERS.push(function s04() {
  const q = (k, n = 1, f) => cue('s04', k, n, f), t0 = seg('s04').start - .6, END = seg('s05').start + .6;
  const sc = scene('s04', t0, END, 0);
  // A · the investigation: two photos on the desk
  const A = layer(sc, t0, q('راجل') - .2, 1.0, 1.0);
  G(A.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#6B4A2E"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M -400 ${i * 110} H ${W + 400}" stroke="#5E4128" stroke-width="3"/>`).join('')}
    <rect x="160" y="160" width="560" height="740" fill="#EFE5CF" transform="rotate(3 440 530)"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M 210 ${240 + i * 44} h ${380 + (i % 3) * 40}" stroke="#B9AC90" stroke-width="5" transform="rotate(3 440 530)"/>`).join('')}
    <circle cx="1500" cy="200" r="600" fill="url(#GLOW)" opacity=".4"/>`);
  const p1 = photo(A.g, `<g transform="translate(0,260) scale(.62)">${CAST2.uncle()}</g>`, 1000, 520, -5);
  p1.k(0, { o: 0 }).k(q('خال') - .4, { o: 0, y: -40 }).k(q('خال') + .5, { o: 1, y: 0 }, 'sine');
  const p2 = photo(A.g, `<rect x="-200" y="-200" width="400" height="400" fill="#8E7A62"/><path d="M -200 40 L -120 -60 L -40 0 L 60 -100 L 200 20 V 200 H -200 Z" fill="#6E5A48"/>
    <g transform="translate(0,260) scale(.62)">${CAST2.fugitive()}</g>`, 1450, 560, 5, '#8E7A62');
  p2.k(0, { o: 0 }).k(q('أبوه') - .4, { o: 0, y: -40 }).k(q('أبوه') + .5, { o: 1, y: 0 }, 'sine');
  T('الخال', { x: 1000, y: 830, size: 40, w: 800, c: '#3A2A1A', shadow: false, font: 'taj', parent: A.d }).k(0, { o: 0 }).k(q('خال') + .4, { o: 0 }).k(q('خال') + 1.2, { o: 1 });
  T('الأب', { x: 1450, y: 870, size: 40, w: 800, c: '#3A2A1A', shadow: false, font: 'taj', parent: A.d }).k(0, { o: 0 }).k(q('أبوه') + .4, { o: 0 }).k(q('أبوه') + 1.2, { o: 1 });
  // B · a feud, the mountain, a family left behind
  const B = layer(sc, q('راجل') - .2, q('أم') - .2, 1.1, 1.1);
  bgGrad(B.g, '#2A2A48', '#B9785A'); G(B.g, `<circle cx="400" cy="560" r="70" fill="#F2B880" opacity=".9"/>`);
  cliffs(B.g, 560, '#5E4A4A', '#4A3A3A', 14, 1.5);
  G(B.g, `<path d="M -400 1500 L -400 760 Q 400 700 900 760 Q 1400 820 2400 700 L 2400 1500 Z" fill="#3A2C2A"/>`);
  G(B.g, house(1300, 860, 300, 220, '#9A7A5A') + house(1620, 880, 220, 170, '#8A6A4A'));
  const climber = actor(B.g, CAST2.fugitive(), 900, 760, .34);
  climber.k(q('راجل') - .2, { x: 0, y: 0 }).k(q('سنين') + 1, { x: -520, y: -150 }, 'lin'); walk(climber, q('راجل'), q('سنين') + 1, 1.2, 12);
  const fam = actor(B.g, girl({ dress: '#2A2430', scarf: '#1A161E', skin: '#A87452' }), 1420, 860, .36);
  const famK = actor(B.g, CAST2.boy1(), 1490, 860, .36); fam.k(0, { o: 0 }).k(q('وساب') - .3, { o: 0 }).k(q('وساب') + .6, { o: 1 }); famK.k(0, { o: 0 }).k(q('وساب') - .3, { o: 0 }).k(q('وساب') + .6, { o: 1 });
  // C · the mother runs away into the night
  const Cc = layer(sc, q('أم') - .2, q('والولد') - .2, 1.0, 1.0);
  starSky(Cc.g, 41, 60, 400);
  G(Cc.g, `<rect x="-400" y="820" width="${W + 800}" height="600" fill="#1A1A24"/>` + house(560, 840, 560, 420, '#2A2D3E', true) +
    `<rect x="890" y="560" width="150" height="280" fill="#FFD27A" opacity=".55"/><circle cx="965" cy="700" r="300" fill="url(#GLOW)" opacity=".35"/>`);
  const mom = actor(Cc.g, girl({ dress: '#141218', scarf: '#0C0A0E', skin: '#9A6A4A' }), 965, 840, .5);
  mom.k(q('خافت') - .2, { x: 0 }).k(q('كمان') + 1, { x: 760, y: 40 }, 'sine'); mom.k(q('كمان') + .6, { o: 1 }).k(q('كمان') + 1.4, { o: 0 });
  // D · the boy alone on the corridor bench
  const D = layer(sc, q('والولد') - .2, q('وبعد') - .2, 1.0, 1.0);
  corridor(D.g);
  const boy = actor(D.g, CAST2.boy1({ brow: 'up' }), 960, 760, .72); alive(boy, .1, 3.2); mouthCtl(boy, [[0, 'F']]);
  boy.P('legL').on((t, v) => { v.r += Math.sin(t * 3.2) * 18; }); boy.P('legR').on((t, v) => { v.r += Math.sin(t * 3.2 + 1.6) * 18; });
  boy.P('eyes').on((t, v) => { v.x += Math.sin(t * .9) * 5; });
  const passers = actor(D.g, CAST2.detective(), -200, 1040, .9); passers.k(q('والولد'), { x: 0 }).k(q('الشرطة') + 1, { x: 2400 }, 'lin'); walk(passers, q('والولد'), q('الشرطة') + 1, 1.3, 14);
  const offD = actor(D.g, CAST2.officer(), 1560, 1000, .9); alive(offD, .5);
  offD.k(0, { o: 0 }).k(q('الضابط') - .3, { o: 0, x: 120 }).k(q('الضابط') + .7, { o: 1, x: 0 }, 'sine');
  offD.P('head').k(q('وفكر'), { r: 0 }).k(q('وفكر') + 1, { r: -6 }, 'sine');
  cap('إيه ذنب طفل عنده سبع سنين؟', q('ذنب') - .2, q('وخاله') + .8);
  // E · the prosecution's leave; the sister comes for him
  const E = layer(sc, q('وبعد') - .2, q('البنت') - .2, 1.0, 1.0);
  corridor(E.g);
  const paper = place(E.g, `<rect x="-200" y="-260" width="400" height="520" fill="#F4EEDF"/><rect x="-200" y="-260" width="400" height="70" fill="#D8CBB0"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M -160 ${-150 + i * 40} h ${300 - (i % 3) * 40}" stroke="#B9AC90" stroke-width="6"/>`).join('')}
    <circle cx="90" cy="170" r="58" fill="none" stroke="#3D5A8A" stroke-width="8" opacity=".7"/>`, 520, 520, 1);
  T('النيابة', { x: 520, y: 293, size: 38, w: 800, c: '#3A2A1A', shadow: false, parent: E.d });
  paper.k(q('وبعد'), { o: 0, y: 30 }).k(q('استئذان') + .6, { o: 1, y: 0 }, 'sine');
  const sis = actor(E.g, CAST2.sister(), 1700, 900, .78); alive(sis, .2);
  const boyE = actor(E.g, CAST2.boy1(), 1180, 900, .78); alive(boyE, .7, 3.3);
  sis.k(q('لأخته') - .6, { x: 300 }).k(q('بإجراءات'), { x: -300 }, 'sine'); walk(sis, q('لأخته') - .6, q('بإجراءات'), 1.2, 12);
  sis.P('armL').k(q('بإجراءات'), { r: 0 }).k(q('بإجراءات') + .8, { r: 40 }, 'sine');
  boyE.P('armR').k(q('بإجراءات'), { r: 0 }).k(q('بإجراءات') + .8, { r: -40 }, 'sine');
  mouthCtl(boyE, [[0, 'F'], [q('بإجراءات') + .5, 'S']]);
  // F · they walk home at sunset; the officer watches
  const Fl = layer(sc, q('البنت') - .2, q('لكن') - .2, 1.1, 1.1);
  bgGrad(Fl.g, '#D88A5A', '#F4D7A6'); G(Fl.g, `<circle cx="1400" cy="520" r="110" fill="#FFE3B0"/><circle cx="1400" cy="520" r="500" fill="url(#GLOW)" opacity=".6"/>`);
  cliffs(Fl.g, 600, '#B9805A', '#A06A4A', 18, .6);
  G(Fl.g, `<rect x="-400" y="740" width="${W + 800}" height="700" fill="#8A6A48"/><path d="M 900 740 L 1500 740 L 2400 1500 L -200 1500 Z" fill="#B99A6E"/>` + palm(300, 760, .9, '#3A2A22') + palm(1700, 760, .8, '#3A2A22'));
  const sisF = actor(Fl.g, CAST2.sister(), 1000, 900, .55), boyF = actor(Fl.g, CAST2.boy1(), 1080, 900, .55);
  for (const n of [sisF, boyF]) { n.k(q('البنت'), { x: 0, y: 0, s: 1 }).k(q('لكن') + 1, { x: 220, y: -150, s: .55 }, 'lin'); walk(n, q('البنت'), q('لكن') + 1, 1.2, 12); }
  sisF.P('armR').k(q('بتشكر') - .2, { r: 0 }).k(q('بتشكر') + .4, { r: -150 }, 'sine').k(q('بتشكر') + 1.6, { r: -150 }).k(q('بتشكر') + 2.2, { r: 0 }, 'sine');
  const offF = actor(Fl.g, CAST2.officer(), 300, 1060, .75); alive(offF, .3);
  mouthCtl(offF, [[0, 'N'], [q('بتشكر'), 'S']]);
  // G · somewhere on the mountain, someone heard
  const Gm = layer(sc, q('لكن') - .2, END, 1.1, 0);
  starSky(Gm.g, 51, 90, 560); moon(Gm.g, 1500, 180, 44);
  G(Gm.g, `<path d="M -400 1500 L -400 640 L 300 600 L 760 660 L 900 820 L 2400 900 L 2400 1500 Z" fill="#151A28"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${1300 + i * 70}" y="${980 - (i % 2) * 18}" width="40" height="30" fill="${C.sodium}" opacity=".7"/>`).join('')}`);
  const watcher = actor(Gm.g, CAST2.fugitive(), 560, 640, .55); alive(watcher, .9, 5);
  G(Gm.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#0A1030" opacity=".25"/>`);
  shots(sc, [[t0, 1.0, 960, 540], [q('خال'), 1.35, 1050, 520], [q('أبوه'), 1.35, 1400, 540],
    [q('راجل'), 1.0, 960, 560], [q('سلسلة'), 1.25, 700, 640], [q('وساب'), 1.3, 1450, 700],
    [q('أم'), 1.0, 960, 560], [q('خافت'), 1.25, 1150, 640],
    [q('والولد'), 1.0, 960, 560], [q('مش'), 1.6, 960, 480], [q('الضابط'), 1.1, 1250, 560], [q('هو', 1), 1.45, 1100, 480, 1.4],
    [q('وبعد'), 1.1, 700, 520], [q('لأخته'), 1.0, 1300, 560], [q('بإجراءات'), 1.45, 1250, 520],
    [q('البنت'), 1.0, 960, 560], [q('بتشكر'), 1.3, 900, 640], [q('بالنسبة'), 1.2, 500, 640],
    [q('لكن'), 1.0, 900, 560], [q('الموضوع', 2), 1.5, 620, 460, 2]]);
  sfx('paper', q('خال') - .3, .25); sfx('paper', q('أبوه') - .3, .25); sfx('windSoft', q('راجل'), .3);
  sfx('door', q('خافت') - .3, .2); [0, .7, 1.4].forEach(d => sfx('step', q('خافت') + d, .15));
  sfx('paper', q('وبعد'), .25); [0, .6, 1.2, 1.8].forEach(d => sfx('step', q('لأخته') - .5 + d, .17));
});

/* -------------------------------------------------------------- S05 · the call from the mountain */
function caveSet(g) {
  G(g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#120E0C"/>
    <path d="M -400 -400 H ${W + 400} V 200 Q 1400 80 960 120 Q 500 80 -400 240 Z" fill="#0A0807"/>
    <path d="M -400 1500 V 820 Q 500 760 960 800 Q 1500 760 ${W + 400} 840 V 1500 Z" fill="#2A1E16"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M ${-100 + i * 320} 820 q 80 -60 160 0" fill="#3A2A1E"/>`).join('')}`);
  place(g, lantern(), 1180, 760, 1.6);
  const f = actor(g, CAST2.fugitive(), 900, 980, .9); alive(f, .4, 5.5);
  G(g, `<path d="M 990 520 q 30 -10 40 30 l -10 60 q -20 10 -30 -10 z" fill="#1A1A1A"/>`);   // the old receiver at his ear
  return f;
}
BUILDERS.push(function s05() {
  const q = (k, n = 1, f) => cue('s05', k, n, f), t0 = seg('s05').start - .6, END = seg('s06').start + .6;
  const sc = scene('s05', t0, END, 0);
  // A · the office by day; the phone rings
  const A = layer(sc, t0, q('ومع') - .2, 1.0, 1.0);
  stationOffice(A.g, {});
  const off = actor(A.g, CAST2.officer(), 780, 1000, .9); alive(off, .3);
  const dk = deskFront2(A.g, 960, 830, {});
  const tRing = q('رن'), tPick = q('رفع');
  dk.phone.on((t, v) => { if (t > tRing - .3 && t < tPick) v.r += Math.sin(t * 40) * 1.2; });
  dk.handset.k(tPick - .1, { x: 0, y: 0, r: 0 }).k(tPick + .6, { x: -260, y: -280, r: -25 }, 'sine').k(q('أفل'), { x: -260, y: -280, r: -25 }).k(q('أفل') + .8, { x: 0, y: 0, r: 0 }, 'sine');
  const rings = place(A.g, `<path d="M -40 -60 q -20 30 0 60 M -70 -80 q -34 50 0 100 M 40 -60 q 20 30 0 60 M 70 -80 q 34 50 0 100" stroke="${C.cap2}" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`, 1220, 700, 1);
  rings.k(0, { o: 0 }).k(tRing - .3, { o: 0 }).k(tRing + .2, { o: 1 }).k(tPick, { o: 0 }).on((t, v) => { v.s *= 1 + .08 * Math.sin(t * 6); });
  off.P('armR').k(tPick - .1, { r: 0 }).k(tPick + .6, { r: -120 }, 'sine').k(q('أفل'), { r: -120 }).k(q('أفل') + .8, { r: 0 }, 'sine');
  mouthCtl(off, [[0, 'N'], [q('اتفاجئ'), 'O'], [q('اتفاجئ') + 1.2, 'N'], [q('ضحك'), 'S'], [q('ورجع'), 'N']], [[q('أنت'), q('ليه', 2, 't1')]]);
  off.P('brows').k(q('اتفاجئ'), { y: 0 }).k(q('اتفاجئ') + .5, { y: -10 }, 'sine').k(q('سأله') + 1, { y: 0 }, 'sine');
  // split: the man in the cave (right half)
  const split = layer(sc, q('وسمع') - .1, q('الضابط', 3) + .4, .9, .9);
  const id = uid('sp'); G(split.g, `<defs><clipPath id="${id}"><rect x="980" y="0" width="940" height="1080"/></clipPath></defs>`);
  const half = S(split.g, 'g', { 'clip-path': `url(#${id})` }); const hc = S(half, 'g', { transform: 'translate(560,0)' });
  const fug = caveSet(hc);
  G(split.g, `<rect x="972" y="0" width="16" height="1080" fill="#0B0B0E"/>`);
  mouthCtl(fug, [[0, 'N']], [[q('أنا'), q('يومين', 1, 't1')], [q('عشان'), q('الجميل', 1, 't1')]], 'O', 5);
  line('«أنا أبو الولد اللي كان عندك من يومين»', q('أنا') - .2, q('يومين', 1, 't1') + .5);
  cap('ده المجرم اللي الشرطة بتدوّر عليه!', q('ده') - .2, q('عليه') + .8, { y: 960, size: 46 });
  line('«إنت بتكلّمني ليه؟»', q('أنت') - .2, q('ليه', 2, 't1') + .5);
  line('«عشان أشكرك على اللي عملته مع ابني... ويمكن ييجي يوم، وأقدر أردّلك الجميل»', q('عشان') - .2, q('الجميل', 1, 't1') + .6, { size: 38 });
  // B · days pass: the calendar, summer to winter
  const B = layer(sc, q('ومع') - .2, END, 1.0, 0);
  bgGrad(B.g, '#9FC3DA', '#E9D9B5');
  const sky2 = N(G(B.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#4A5A70"/>`)); sky2.k(0, { o: 0 }).k(q('لحد'), { o: 0 }).k(q('شهور') + 1, { o: .9 }, 'sine');
  G(B.g, `<rect x="-400" y="820" width="${W + 800}" height="600" fill="#9A8A68"/>`);
  const tree = G(B.g, `<path d="M 1440 820 Q 1430 640 1450 520 M 1450 600 Q 1520 540 1560 500 M 1446 640 Q 1380 580 1340 560" stroke="#4A3A2A" stroke-width="22" fill="none" stroke-linecap="round"/>`);
  const leaves = N(G(B.g, `<circle cx="1450" cy="470" r="150" fill="#6E8F45"/><circle cx="1350" cy="520" r="100" fill="#5E7F3A"/><circle cx="1560" cy="500" r="110" fill="#5E7F3A"/>`));
  leaves.k(q('مرور'), { o: 1 }).k(q('شهور') + .6, { o: .0 }, 'sine');
  const cal = place(B.g, `<rect x="-200" y="-240" width="400" height="460" rx="14" fill="#F4EEDF"/><rect x="-200" y="-240" width="400" height="100" rx="14" fill="#B23A3A"/>`, 640, 520, 1);
  const pages = ['يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const tA = q('مرور'), tB = q('شهور') + .3;
  pages.forEach((m, i) => {
    const ti = tA + (tB - tA) * i / pages.length;
    const pg = T(m, { x: 640, y: 560, size: 70, w: 900, c: '#3A2A1A', shadow: false, parent: B.d });
    pg.k(0, { o: 0 }).k(ti - .05, { o: 0 }).k(ti, { o: 1 });
    if (i < pages.length - 1) pg.k(ti + (tB - tA) / pages.length - .1, { o: 1, y: 0, r: 0 }).k(ti + (tB - tA) / pages.length + .5, { o: 0, y: -260, r: -20 }, 'sine');
    sfx('page', ti, .16);
  });
  cap('بعد ست شهور', q('ستة') - .3, null, { y: 900 });
  shots(sc, [[t0, 1.0, 960, 540], [q('رن'), 1.45, 1180, 720, .9], [q('رفع'), 1.15, 900, 560],
    [q('وسمع'), 1.0, 960, 540], [q('اتفاجئ'), 1.25, 600, 480], [q('سأله'), 1.0, 960, 540], [q('عشان'), 1.25, 1400, 480],
    [q('ضحك'), 1.3, 760, 440], [q('أفل'), 1.05, 960, 560], [q('ومع'), 1.0, 960, 540], [q('لحد'), 1.15, 1100, 520, 2]]);
  for (let t = tRing - .2; t < tPick - .2; t += 1.6) sfx('phoneSoft', t, .16);
  sfx('handset', tPick + .2, .22); sfx('handset', q('أفل') + .6, .22);
});

/* -------------------------------------------------------------- S06 · 2:30 a.m.: "my son was taken" */
BUILDERS.push(function s06() {
  const q = (k, n = 1, f) => cue('s06', k, n, f), t0 = seg('s06').start - .6, END = seg('s07').start + .6;
  const sc = scene('s06', t0, END, 0);
  // A · a freezing night outside the station
  const A = layer(sc, t0, q('الساعة') + .4, 1.0, 1.0);
  starSky(A.g, 61, 70, 500);
  G(A.g, `<rect x="-400" y="780" width="${W + 800}" height="600" fill="#151822"/><rect x="420" y="380" width="900" height="420" fill="#2A2D3E"/>
    ${[500, 700, 1100, 1220].map(x => `<rect x="${x}" y="470" width="80" height="110" fill="${C.sodium}" opacity=".55"/>`).join('')}
    <rect x="860" y="600" width="110" height="200" fill="#3A2A1E"/><circle cx="915" cy="560" r="16" fill="#FFE3A1"/><circle cx="915" cy="560" r="160" fill="url(#GLOW)" opacity=".5"/>` + palm(300, 790, .9, '#0C1210'));
  fogLayer(A.g, 820, .35); dust(A.g, 40, '#DDE6F0', .22, 6, -.4);
  // B · the office at night: the clock, the tea, the officer about to leave
  const B = layer(sc, q('الساعة') + .4, q('الرواية') - .2, 1.0, 1.0);
  const set = stationOffice(B.g, { night: true });
  const tStart = q('الساعة') + .4;
  set.clock.hh.on((t, v) => { v.r = 75 + (t - tStart) * .02; }); set.clock.mh.on((t, v) => { v.r = 180 + (t - tStart) * .25; });
  const off = actor(B.g, CAST2.officerNight(), 760, 1000, .9); alive(off, .2);
  const dk = deskFront2(B.g, 900, 830, {});
  const fa = actor(B.g, CAST2.father(), 1500, 1000, .9); alive(fa, .8, 2.8);
  const tIn = q('دخل');
  fa.k(0, { o: 0 }).k(tIn - .4, { o: 0, x: 360 }).k(tIn + 1.2, { o: 1, x: 0 }, 'sine'); walk(fa, tIn - .4, tIn + 1.2, 1.6, 14);
  mouthCtl(fa, [[0, 'F']], [[q('الحقني'), q('اتخطف', 1, 't1')], [q('معرفش'), q('ومشي', 1, 't1')]], 'O', 6);
  fa.P('brows').on((t, v) => { v.y -= 6; }); fa.P('head').on((t, v) => { v.r += Math.sin(t * 2.4) * 1.5; });
  mouthCtl(off, [[0, 'N']], [[q('مين'), q('خطفه', 1, 't1')]]);
  off.P('head').k(q('الضابط', 1), { r: 0 }).k(q('الضابط', 1) + 1, { r: -4 }, 'sine').k(tIn, { r: 0 }, 'sine').k(tIn + .6, { r: 6 }, 'sine');
  T('٢:٣٠', { x: 860, y: 320, size: 40, w: 900, c: C.cap2, parent: B.d }).k(0, { o: 0 }).k(q('اتنين'), { o: 0 }).k(q('اتنين') + .8, { o: 1 }).k(q('الشغل') + .6, { o: 0 });
  line('«الحقني يا باشا... ابني اتخطف!»', q('الحقني') - .2, q('اتخطف', 1, 't1') + .5);
  line('«مين اللي خطفه؟»', q('مين') - .2, q('خطفه', 1, 't1') + .4);
  line('«معرفش... واحد كان معدّي بفلوكة في النيل، خد ابني ومشي»', q('معرفش') - .2, q('ومشي', 1, 't1') + .6, { size: 40 });
  // an imagined felucca fading into the dark (vignette)
  const vid = uid('vg');
  const vg = N(G(B.g, `<defs><clipPath id="${vid}"><circle cx="1480" cy="300" r="220"/></clipPath></defs><g clip-path="url(#${vid})"><rect x="1200" y="60" width="560" height="500" fill="#0B1226"/>
    <rect x="1200" y="340" width="560" height="220" fill="${C.nile}"/><g transform="translate(1520,380) scale(.35)">${felucca()}</g><rect x="1200" y="260" width="560" height="200" fill="url(#FOG)" opacity=".6"/></g>
    <circle cx="1480" cy="300" r="220" fill="none" stroke="${C.cap2}" stroke-width="4" opacity=".4"/>`));
  vg.k(0, { o: 0 }).k(q('معدي') - .3, { o: 0 }).k(q('معدي') + .6, { o: 1 }, 'sine').k(q('ومشي') + 1.2, { o: 1 }).k(q('ومشي') + 2.2, { o: 0 }, 'sine');
  // C · doubt; the security director's order; writing the report
  const Cc = layer(sc, q('الرواية') - .2, q('ومع') - .2, 1.0, 1.0);
  stationOffice(Cc.g, { night: true });
  const off2 = actor(Cc.g, CAST2.officerNight({ brow: 'hard' }), 900, 1100, 1.2); alive(off2, .4);
  off2.P('head').k(q('الرواية'), { r: 0 }).k(q('الرواية') + 1.2, { r: -7 }, 'sine').k(q('لكن'), { r: 0 }, 'sine');
  cap('تفاصيل ناقصة...', q('تفاصيل') - .2, q('الكلام') + .6, { y: 960, size: 48 });
  const door = place(Cc.g, `<rect x="-130" y="-400" width="260" height="400" fill="#5A3D25"/><rect x="-110" y="-380" width="220" height="170" fill="#4A3220"/><circle cx="95" cy="-190" r="9" fill="#C9A55A"/><rect x="-120" y="-480" width="240" height="60" rx="6" fill="#2E4E7A"/>`, 1810, 900, 1);
  T('مدير الأمن', { x: 1810, y: 450, size: 32, w: 800, c: '#F1E6D2', shadow: false, parent: Cc.d }).k(0, { o: 0 }).k(q('لمدير') - .4, { o: 0 }).k(q('لمدير') + .4, { o: 1 }).k(q('توجيه') + .5, { o: 0 });
  door.k(0, { o: 0 }).k(q('لمدير') - .4, { o: 0 }).k(q('لمدير') + .4, { o: 1 }).k(q('توجيه') + .5, { o: 0 });
  const pen = place(Cc.g, `<rect x="-200" y="-140" width="400" height="280" fill="#F4EEDF"/><g data-k="ink"></g>`, 980, 840, .9);
  pen.k(0, { o: 0 }).k(q('يسجل') - .5, { o: 0 }).k(q('يسجل'), { o: 1 });
  const lines = [0, 1, 2, 3, 4].map(i => { const l = N(S(pen.g, 'path', { d: `M 160 ${-90 + i * 44} H ${-160 + (i % 2) * 40}`, stroke: '#2A3A6A', 'stroke-width': 5, pathLength: 1, fill: 'none' })); l.draw(q('يسجل') + i * .7, .7, 'lin'); return l; });
  // D · the clock races to dawn
  const D = layer(sc, q('ومع') - .2, END, 1.0, 0);
  const set2 = stationOffice(D.g, { night: true });
  const tD = q('ومع');
  set2.clock.hh.on((t, v) => { v.r = 80 + clamp((t - tD) / 3.5) * 100; }); set2.clock.mh.on((t, v) => { v.r = 200 + clamp((t - tD) / 3.5) * 1200; });
  const dawn = N(G(D.g, `<rect x="1240" y="150" width="440" height="340" fill="#E8C9A0"/><circle cx="1460" cy="480" r="300" fill="url(#GLOW)"/>`)); dawn.k(tD, { o: 0 }).k(tD + 3.5, { o: 1 }, 'sine');
  cap('ومع أول ساعات الصبح... ظهرت الحقيقة', q('ظهرت') - .4, null, { y: 900, size: 50 });
  shots(sc, [[t0, 1.0, 960, 560], [q('الساعة'), 1.12, 960, 520], [q('اتنين'), 1.6, 860, 260, .9], [q('الضابط'), 1.15, 760, 560],
    [q('وفجأة'), 1.0, 1100, 560], [q('وقاله'), 1.3, 1450, 520], [q('سأله'), 1.25, 800, 520], [q('معرفش'), 1.2, 1300, 480],
    [q('الرواية'), 1.0, 960, 540], [q('شك'), 1.25, 900, 420], [q('الأب'), 1.15, 1450, 560], [q('يسجل'), 1.35, 980, 760],
    [q('ومع'), 1.4, 860, 220, .9], [q('ظهرت'), 1.05, 1200, 400, 2]]);
  sfx('windSoft', t0 + .2, .4); sfx('door', tIn - .3, .3); [0, .6, 1.2].forEach(d => sfx('step', tIn + d, .2));
  sfx('pen', q('يسجل') + .1, .2); sfx('clockRun', tD, .2); sfx('door', q('لمدير') - .5, .15);
});
