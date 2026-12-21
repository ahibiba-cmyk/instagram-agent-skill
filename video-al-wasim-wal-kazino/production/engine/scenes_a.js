/* ============================================================================
   Scenes 01–06 + title: the handsome officer → the strange report → the driver's
   story → the trunk at the gas station → the sleepless night
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];
const WAEL_O = { skin: C.skinW, hair: 'quiff', hairCol: '#1E1612', jaw: true, stub: true, thickBrow: true, brow: 'n' };
const DRIVER_O = { skin: C.skinD, hair: 'short', hairCol: '#57524D', must: true, mustCol: '#2A221D' };
const ic = (name, col, size = 44, sw = 12) => `<span style="display:inline-block;vertical-align:middle;margin:0 6px">${svgI(name, col, size, sw)}</span>`;
const pinM = (col = C.red) => `<path d="M 0 0 C -16 -24 -30 -36 -30 -54 a 30 30 0 0 1 60 0 c 0 18 -14 30 -30 54 z" fill="${col}"/><circle cx="0" cy="-54" r="11" fill="#0B1020"/>`;
/* round avatar token with a face (head centre at 0,0) */
function token(faceO, ring = C.amber, r = 58) {
  const id = uid('tk');
  return `<defs><clipPath id="${id}"><circle r="${r - 4}"/></clipPath></defs><circle r="${r}" fill="#F6EEDF" stroke="${ring}" stroke-width="7"/>
    <g clip-path="url(#${id})"><g transform="translate(0,${430 * .8 + 6}) scale(.8)">${face(faceO)}</g></g>`;
}
/* sweat drops (around a head at 0,0) */
const sweat = () => `<path d="M 0 0 q -12 20 0 26 q 12 -6 0 -26 z" fill="#8FD3F4"/><path d="M 0 0 q -12 20 0 26 q 12 -6 0 -26 z" fill="#fff" opacity=".35" transform="translate(-3,10) scale(.4)"/>`;

/* office at night: window (right), door (left), wall clock. Returns animated parts. */
function officeSet(sc, g, o = {}) {
  const wid = uid('win');
  G(g, `<rect x="-200" y="-200" width="2320" height="1480" fill="#18203A"/>
    ${Array.from({ length: 13 }, (_, i) => `<rect x="${-40 + i * 160}" y="-200" width="80" height="1000" fill="#1B2440" opacity=".55"/>`).join('')}
    <rect x="-200" y="800" width="2320" height="480" fill="#10162A"/><path d="M -200 800 H 2120" stroke="#232C4A" stroke-width="6"/>
    <rect x="1230" y="150" width="480" height="400" rx="8" fill="#0A0F22"/>
    <defs><clipPath id="${wid}"><rect x="1240" y="160" width="460" height="380"/></clipPath></defs>
    <g clip-path="url(#${wid})"><rect x="1240" y="160" width="460" height="380" fill="url(#SKYN)"/>${skyline(9, 520, '#141D3A', C.sodium, .5)}
      <rect x="1240" y="505" width="460" height="40" fill="#0E1426"/><g data-k="wintaxi"></g></g>
    <path d="M 1470 150 V 550 M 1230 350 H 1710" stroke="#2A3352" stroke-width="12"/><rect x="1220" y="540" width="500" height="20" rx="5" fill="#2A3352"/>
    <rect x="150" y="296" width="270" height="508" fill="#0C1122"/><rect data-k="corr" x="164" y="310" width="242" height="490" fill="${C.amber}" opacity=".0"/>
    <rect x="136" y="282" width="298" height="22" fill="#2A3352"/><rect x="136" y="282" width="16" height="520" fill="#2A3352"/><rect x="418" y="282" width="16" height="520" fill="#2A3352"/>
    <g data-k="door"><rect x="164" y="310" width="242" height="490" fill="#5A3D25"/><rect x="186" y="336" width="198" height="190" fill="#4A321F"/><rect x="186" y="560" width="198" height="210" fill="#4A321F"/>
      <circle cx="380" cy="560" r="10" fill="${C.gold}"/></g>
    <circle cx="700" cy="250" r="62" fill="#E8E2D2"/><circle cx="700" cy="250" r="62" fill="none" stroke="#2A3352" stroke-width="8"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M 700 ${196} v 10" stroke="#5A5F70" stroke-width="5" transform="rotate(${i * 30} 700 250)"/>`).join('')}
    <g data-k="hh"><path d="M 700 250 V 214" stroke="#1B2033" stroke-width="7" stroke-linecap="round"/></g>
    <g data-k="mh"><path d="M 700 250 V 200" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/></g><circle cx="700" cy="250" r="6" fill="#1B2033"/>
    <rect x="880" y="190" width="200" height="150" rx="6" fill="#2A3352"/><rect x="896" y="206" width="168" height="118" fill="#D8CFB9"/>
    <path d="M 920 236 h 120 M 920 262 h 90 M 920 288 h 110" stroke="#8A7D62" stroke-width="7"/><circle cx="1010" cy="306" r="12" fill="${C.red}" opacity=".7"/>`);
  const P = k => part(g, k);
  N(P('hh'), { origin: [700, 250] }).on((t, v) => { v.r = 300 + t * .5; });
  N(P('mh'), { origin: [700, 250] }).on((t, v) => { v.r = t * 6; });
  return { door: N(P('door'), { anchor: 'left center' }), corr: N(P('corr')), wintaxi: P('wintaxi') };
}
function deskFront(g, x, y) {
  return G(g, `<g transform="translate(${x},${y})"><rect x="-450" y="-26" width="900" height="42" rx="8" fill="#6B4A2E"/>
    <rect x="-430" y="14" width="860" height="320" fill="#4A321F"/><rect x="-400" y="40" width="800" height="12" fill="#5A3D25"/>
    <rect x="-330" y="-62" width="190" height="38" rx="4" fill="#D8CBB0"/><rect x="-318" y="-78" width="176" height="18" rx="3" fill="#C4B597"/>
    <path d="M 300 -26 L 320 -126 L 380 -148" stroke="#2B2F3A" stroke-width="10" fill="none"/><path d="M 350 -168 l 70 -10 l 14 40 l -66 22 z" fill="#2B2F3A"/>
    <circle cx="390" cy="-120" r="190" fill="url(#GLOW)"/></g>`);
}

/* -------------------------------------------------------------- S01 · HOOK: beauty as a problem */
BUILDERS.push(function s01() {
  const q = (k, n = 1, f) => cue('s01', k, n, f), END = seg('s02').start + .2;
  const sc = scene('s01', 0, END, .5), H1 = hud(sc);
  // --- A: dressing-room mirror
  G(sc.svg, `<rect x="-300" y="-300" width="2520" height="1680" fill="#1A1426"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${-200 + i * 140}" y="-300" width="70" height="1300" fill="#1E182C"/>`).join('')}
    <rect x="-300" y="900" width="2520" height="400" fill="#3A2A1E"/><rect x="-300" y="900" width="2520" height="16" fill="#4F3A28"/>`);
  const mid = uid('mir');
  const mir = G(sc.svg, `<rect x="420" y="120" width="680" height="800" rx="18" fill="#7A5A30"/><rect x="436" y="136" width="648" height="768" rx="12" fill="#5E4424"/>
    <defs><clipPath id="${mid}"><rect x="460" y="160" width="600" height="720" rx="6"/></clipPath>
      <linearGradient id="${mid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34405E"/><stop offset="1" stop-color="#141A2C"/></linearGradient></defs>
    <rect x="460" y="160" width="600" height="720" rx="6" fill="url(#${mid}g)"/>`);
  const glass = S(sc.svg, 'g', { 'clip-path': `url(#${mid})` });
  G(glass, `<circle cx="760" cy="520" r="420" fill="url(#GLOW)" opacity=".7"/>`);
  const wa = actor(glass, CAST.wael(), 760, 1240, 1.6);
  G(glass, `<path d="M 470 420 L 760 160 L 860 160 L 470 520 Z M 980 880 L 1060 760 L 1060 820 L 1020 880 Z" fill="#fff" opacity=".07"/>`);
  const crack = N(G(glass, `<g stroke="#EAF2FF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9">
    ${['M 820 330 L 760 290 L 700 300 L 600 220 L 520 200', 'M 820 330 L 880 270 L 930 260 L 1000 170', 'M 820 330 L 900 380 L 1000 380 L 1060 440',
       'M 820 330 L 790 420 L 700 480 L 560 520 L 470 600', 'M 820 330 L 840 470 L 820 600 L 860 760 L 840 880', 'M 820 330 L 760 360 L 650 380'].map(d => `<path pathLength="1" d="${d}"/>`).join('')}
    <circle pathLength="1" cx="820" cy="330" r="26"/></g>`));
  crack.draw(q('تفشل') + .05, .22, 'o');
  // bulbs around the mirror
  const bulbs = []; const B = (x, y) => bulbs.push([x, y]);
  for (let i = 0; i < 9; i++) B(480 + i * 70, 128); for (let i = 0; i < 9; i++) { B(424, 210 + i * 80); B(1096, 210 + i * 80); }
  bulbs.forEach(([x, y], i) => { const b = N(G(sc.svg, `<circle cx="${x}" cy="${y}" r="42" fill="url(#GLOW)"/><circle cx="${x}" cy="${y}" r="15" fill="#FFE9B0"/>`));
    const off = i % 3 === 1, tf = q('تفشل') + .1 + (i % 5) * .05;
    b.on((t, v) => { if (t > tf) v.o *= off ? (t < tf + .5 ? (Math.floor(t * 18) % 2 ? .2 : 1) : .12) : (t < tf + .4 && Math.floor(t * 22) % 2 ? .5 : 1); }); });
  // Wael's reflection: smile, wink, then the shock
  const tWas = q('وسمتك'), tHelw = q('الحلو'), tFail = q('تفشل');
  mouthCtl(wa, [[0, 'N'], [tWas - .1, 'S'], [tFail + .05, 'O'], [tFail + .6, 'F']]);
  wa.P('eyes').blinks([tHelw + .05], 3.7, .6).k(tFail, { sy: 1 }).k(tFail + .15, { sy: 1.25 }, 'o').k(tFail + .9, { sy: 1 });
  wa.P('brows').k(tFail, { y: 0 }).k(tFail + .2, { y: -10 }, 'back');
  wa.P('head').k(0, { r: -3 }).k(tWas, { r: 4 }, 'sine').k(tFail, { r: 0 }, 'io');
  wa.P('body').breathe(.008, 3.4);
  [[600, 420, tWas], [935, 455, tWas + .25], [905, 660, tHelw], [615, 650, tHelw + .2], [770, 300, tHelw + .35]].forEach(([x, y, t], i) => {
    const sp = place(sc.svg, sparkle(), x, y, .9 + (i % 2) * .4);
    sp.pop(t, .45, .1).on((tt, v) => { v.r += tt * 40; v.s *= 1 + Math.sin(tt * 7 + i) * .18; }).k(tFail - .2, { o: 1 }).k(tFail + .1, { o: 0 });
    sfx('chime', t, .32);
  });
  // words on the right
  T('تخيّل…', { x: 1480, y: 220, size: 46, w: 700, c: C.fog, font: 'taj' }).up(q('تخيل'), .5, 16);
  T('وسامتك', { x: 1480, y: 340, size: 108, w: 900 }).up(tWas, .55, 30);
  T('وشكلك الحلو', { x: 1480, y: 470, size: 78, w: 900, c: C.sodium }).up(q('وشكلك'), .55, 24);
  T('يبقوا هُمّا السبب', { x: 1480, y: 590, size: 54, w: 700, c: C.fog, font: 'taj' }).up(q('السبب') - .2, .5, 16);
  const fail = T('إنك تفشل في شغلك!', { x: 1480, y: 720, size: 76, w: 900, c: C.red, shadow: '0 0 30px rgba(230,57,70,.45)' });
  fail.pop(tFail, .45, .5).shake(tFail + .1, .5, 12);
  sfx('shatter', tFail + .02, .55); sfx('hit', tFail, .45);
  // --- B: the case file (to the right, x + 1920)
  const X = 1920, fg = uid('fl');
  G(sc.svg, `<defs><linearGradient id="${fg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1E16"/><stop offset="1" stop-color="#0F0A07"/></linearGradient></defs>
    <rect x="${X - 40}" y="-300" width="2080" height="1680" fill="url(#${fg})"/><circle cx="${X + 520}" cy="240" r="700" fill="url(#GLOW)" opacity=".55"/>
    <rect x="${X + 350}" y="170" width="230" height="50" rx="10" fill="#B8924F"/>
    <rect x="${X + 330}" y="196" width="1180" height="720" rx="12" fill="#C8A262"/>
    <rect x="${X + 360}" y="226" width="540" height="664" rx="4" fill="#F1E6D2"/><rect x="${X + 940}" y="226" width="540" height="664" rx="4" fill="#F6EEDF"/>
    <path d="M ${X + 920} 210 V 905" stroke="#A8844A" stroke-width="6"/>
    ${[330, 430, 530, 630].map(y => `<path d="M ${X + 990} ${y + 40} H ${X + 1430}" stroke="#E2D6BE" stroke-width="3"/>`).join('')}`);
  const pol = place(sc.svg, polaroid(`<circle cx="0" cy="-40" r="200" fill="url(#GLOW)"/><g transform="translate(0,330) scale(.72)">${CAST.wael()}</g>`, 360, 360), X + 630, 520, 1);
  pol.k(0, { r: -4 });
  G(sc.svg, `<path d="M ${X + 610} 300 v -46 a 14 14 0 0 1 28 0 v 60 a 9 9 0 0 1 -18 0 v -44" stroke="#8C949E" stroke-width="6" fill="none"/>`);
  T('ملف', { x: X + 465, y: 195, size: 30, w: 800, c: '#5A4426', shadow: false });
  const ink = '#2A2420', rows = [['ظابط شاب', 'ظابط', 330], ['مكافحة المخدرات', 'مكافحة', 430], [`${ic('pin', C.red, 46, 11)}الجيزة`, 'الجيزة', 530]];
  rows.forEach(([txt, key, y]) => { const t = q(key); TW(txt, { x: X + 1210, y, size: 54, w: 800, c: ink, shadow: false }, t - .05, .4);
    sfx('clack', t, .55); sfx('clack', t + .12, .4); });
  const now = T('النهارده:', { x: X + 1210, y: 650, size: 34, w: 700, c: C.corkD, font: 'taj', shadow: false }); now.up(q('النهاردة'), .45, 12);
  const plate = T(`${ic('star', C.gold, 40, 9)} اللِّواء وائل مختار ${ic('star', C.gold, 40, 9)}`, { x: X + 920, y: 800, size: 62, w: 900, c: C.cream,
    bg: '#141B33', pad: '10px 40px', rad: 14, border: `3px solid ${C.gold}`, shadow: '0 16px 40px rgba(0,0,0,.5)' });
  plate.pop(q('وائل', 1) - .08, .55, .6); sfx('hit', q('وائل', 1), .55); sfx('chime', q('وائل', 1) + .1, .4);
  // camera: mirror close-up → pull back → shake → whip pan to the file → push in
  const cam = sc.camera, tWhip = q('بالضبط') - .3;
  cam.k(0, focus(1.22, 760, 520)).k(tWas, focus(1.14, 760, 500), 'sine').k(q('السبب'), focus(1, 960, 540), 'io')
     .k(tWhip, focus(1, 960, 540)).k(tWhip + .45, focus(1, X + 960, 540), 'io').k(q('الجيزة'), focus(1.05, X + 940, 520), 'sine')
     .k(END, focus(1.14, X + 920, 640), 'io');
  cam.shake(tFail + .05, .45, 16).k(tWhip, { blur: 0 }).k(tWhip + .2, { blur: 9 }, 'i').k(tWhip + .45, { blur: 0 }, 'o');
  sfx('whoosh', tWhip, .8); sfx('riser', 0.2, .35);
});

/* -------------------------------------------------------------- S02 · TOO HANDSOME TO GO UNDERCOVER */
BUILDERS.push(function s02() {
  const q = (k, n = 1, f) => cue('s02', k, n, f), t0 = seg('s02').start - .2, END = seg('s03').start + .25;
  const sc = scene('s02', t0, END), H2 = hud(sc), tMap = q('يعني') - .15;
  const A = lay(sc, t0, tMap, 0, .4);
  alley(A.g);
  const crowd = [[820, '#1B2238', .95], [1040, '#202840', .85], [1150, '#1B2238', 1]].map(([x, c, s]) => place(A.g, personFlat(c, '#2A3150'), x, 884, s));
  const dl = actor(A.g, CAST.dealer(), 560, 910, .86);
  const wa = actor(A.g, CAST.wael(), 1210, 910, .86);
  part(wa.g, 'armL').insertAdjacentHTML('beforeend', `<g transform="translate(-70,-168) scale(.42)"><g data-k="cashH">${cash(2)}</g></g>`);
  wa.g.insertAdjacentHTML('beforeend', [[-115, -530], [125, -490], [100, -320]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-k="sp${i}">${sparkle()}</g></g>`).join(''));
  const tIn = t0 + .1, tStop = q('وسيم') + .15;
  wa.k(tIn, { x: 560 }).k(tStop, { x: 0 }, 'o'); walk(wa, tIn, tStop - .1, 1.9, 15);
  [0, 1, 2].forEach(i => wa.P('sp' + i).k(0, { o: 0 }).pop(q('وسيم') + i * .15, .4, .1).on((t, v) => { v.r += t * 50; v.s *= 1 + Math.sin(t * 6 + i) * .2; })
    .k(q('التاجر') - .3, { o: 1 }).k(q('التاجر'), { o: 0 }));
  sfx('chime', q('وسيم'), .45);
  crowd.forEach((c, i) => { const ex = T('!', { x: [820, 1040, 1150][i], y: 700 - i * 6, size: 64, w: 900, c: C.amber, parent: A.d });
    ex.pop(q('لدرجة') + i * .12, .4).k(q('بيع') + .4, { o: 1 }).k(q('بيع') + .7, { o: 0 }); });
  mouthCtl(wa, [[0, 'S'], [q('ضابط'), 'O'], [q('ضابط') + .5, 'F']]);
  wa.P('eyes').blinks([], 3.9, .3); wa.P('body').breathe(.01, 3.3);
  wa.P('brows').k(q('ضابط'), { y: 0 }).k(q('ضابط') + .2, { y: -8 }, 'back');
  // the buy: hand out with cash
  const tBuy = q('يشتري');
  wa.P('armL').k(tBuy - .1, { r: 0 }).k(tBuy + .35, { r: 48 }, 'back').k(q('ضابط'), { r: 48 }).k(q('ضابط') + .4, { r: 0 }, 'io');
  wa.P('cashH').k(0, { o: 0 }).k(tBuy + .1, { o: 0 }).k(tBuy + .3, { o: 1 }).k(q('ضابط') + .1, { o: 1 }).k(q('ضابط') + .3, { o: 0 });
  sfx('page', tBuy + .2, .4);
  // the dealer sees through him
  const spot = N(S(A.g, 'path', { d: 'M 470 0 L 300 1000 L 820 1000 L 650 0 Z', fill: 'url(#CONE)' }));
  spot.k(0, { o: 0 }).k(q('التاجر'), { o: 0 }).k(q('التاجر') + .4, { o: .7 }, 'o');
  dl.P('head').k(q('يكشفوا'), { r: 0 }).k(q('يكشفوا') + .3, { r: 7 }, 'io');
  dl.P('eyes').k(q('يكشفوا'), { sy: 1 }).k(q('يكشفوا') + .2, { sy: .45 }, 'o').blinks([], 4.4, .1);
  const eye = Icon(A.g, 'eye', 560, 380, 110, C.amber, { fill: '#1E2A4A', stroke: C.amber, r: 70 }, 9); eye.pop(q('يكشفوا'), .45);
  eye.k(q('ويقولوا') - .2, { o: 1 }).k(q('ويقولوا') + .1, { o: 0 }); sfx('swipe', q('يكشفوا'), .4);
  const cop = pill(`ظابط! ${ic('alert', C.night, 38, 12)}`, C.red, { x: 1210, y: 400, size: 46, c: C.cream, parent: A.d });
  cop.pop(q('ضابط'), .45).shake(q('ضابط') + .1, .4, 8).k(q('اتكلا') - .3, { o: 1 }).k(q('اتكلا'), { o: 0 }); sfx('hit', q('ضابط'), .5);
  const tSay = q('اتكلا') - .15, tEnd = q('هنا', 1, 't1');
  const bub = say('اتكل على الله يا واد من هنا!', 640, 330, { parent: A.d, size: 46 }); bub.pop(tSay, .45, .5); sfx('pop', tSay, .5);
  mouthCtl(dl, [[0, 'N'], [tEnd + .1, 'S']], [[tSay + .1, tEnd]]);
  dl.P('armR').k(tSay, { r: 0 }).k(tSay + .3, { r: -55 }, 'back').k(tEnd + .3, { r: -55 }).k(tEnd + .6, { r: 0 });
  dl.P('body').breathe(.01, 3.6);
  wa.k(tEnd + .1, { x: 0 }).k(tMap + .5, { x: 380 }, 'i'); walk(wa, tEnd + .1, tMap + .5, 2, 13);
  // chips: mission / area
  const ch1 = pill('مأمورية بيع وشرا', C.amber, { x: 960, y: 96, parent: H2 }); ch1.pop(q('مأمورية'), .45); sfx('pop', q('مأمورية'), .5);
  const ch2 = pill(`في منطقة شعبية — ${ic('pin', C.red, 36, 11)}البراجيل`, C.cream, { x: 960, y: 170, size: 36, parent: H2 });
  ch2.up(q('منطقة'), .45, 14);
  outAll([ch1, ch2], q('التاجر') - .1, .4);
  // --- B: the map — upscale yes, popular no
  const Bm = lay(sc, tMap + .4, null, .4);
  mapBase(Bm.g);
  const P = MAP.pts, spots = [['المهندسين', 'كوكايين', P.mohandessin, 'المهندسين', C.green], ['الدقي', 'إكستاسي', P.dokki, 'الدقي', C.green],
    ['البراجيل', 'منطقة شعبية', P.barageel, 'منطقة', C.red]];
  spots.forEach(([nm, sub, [x, y], key, col], i) => {
    const t = i === 2 ? q('منطقة', 2) : q(key, i === 0 ? 1 : 1);
    place(Bm.g, pinM(col), x, y, 1.1).pop(t - .1, .5, .2); sfx('pop', t, .55);
    const lb = T(`${nm}`, { x: x + (i === 2 ? -150 : 150), y: y - 50, size: 44, w: 800, c: C.cream, bg: 'rgba(11,16,32,.82)', pad: '4px 22px', rad: 14, parent: Bm.d });
    lb.up(t, .45, 12);
    T(sub, { x: x + (i === 2 ? -150 : 150), y: y + 6, size: 30, w: 700, c: C.fog, font: 'taj', parent: Bm.d }).up(t + .15, .45, 10);
    if (i < 2) checkAt(Bm.g, x + (i === 0 ? 300 : 280), y - 50, 70, t + .35);
  });
  const tk = place(Bm.g, token(WAEL_O), 0, 0, 1);
  const [m1, m2, m3] = [P.mohandessin, P.dokki, P.barageel];
  tk.k(0, { o: 0, x: m1[0], y: m1[1] - 150, s: .3 }).k(q('وائل', 2) - .1, { o: 0, s: .3 }).k(q('وائل', 2) + .3, { o: 1, s: 1 }, 'back')
    .k(q('الدقي') - .4, { x: m1[0], y: m1[1] - 150 }).k(q('الدقي'), { x: m2[0], y: m2[1] - 150 }, 'io')
    .k(q('لكن'), { x: m2[0], y: m2[1] - 150 }).k(q('منطقة', 2), { x: m3[0], y: m3[1] - 150 }, 'io')
    .k(q('مستحيل') - .1, { x: m3[0], y: m3[1] - 150 }).k(q('مستحيل') + .5, { x: m3[0] + 260, y: m3[1] - 40 }, 'back');
  tk.shake(q('شعبية', 2), .5, 12);
  crossAt(Bm.g, m3[0], m3[1] - 150, 150, q('شعبية', 2) + .1, C.red, 14);
  stamp('مستحيل!', 1300, 640, q('مستحيل'), C.red, -9, 96);
  Bm.n.k(tMap + .4, { s: 1.06 }).k(END, { s: 1 }, 'sine');
  sc.camera.k(t0, focus(1.08, 1000, 560)).k(q('التاجر'), focus(1.02, 900, 560), 'sine').k(tSay, focus(1.1, 760, 520), 'io').k(tMap, focus(1.0, 960, 540), 'io');
  sfx('whoosh', tMap, .55);
});

/* -------------------------------------------------------------- S03 · THE STRANGE REPORT */
BUILDERS.push(function s03() {
  const q = (k, n = 1, f) => cue('s03', k, n, f), t0 = seg('s03').start - .25, tTitle = seg('s03').title.start, END = tTitle + .1;
  const sc = scene('s03', t0, END), H3 = hud(sc);
  const set = officeSet(sc, sc.svg);
  const wa = actor(sc.svg, CAST.wael(), 1000, 1010, .95);
  deskFront(sc.svg, 1000, 800);
  // desk calendar with flipping days
  G(sc.svg, `<rect x="580" y="690" width="140" height="96" rx="6" fill="#F1E6D2"/><rect x="580" y="690" width="140" height="24" rx="6" fill="${C.red}"/>`);
  const day = T('<span class="num">١٢</span>', { x: 650, y: 752, size: 46, w: 900, c: C.night, shadow: false });
  const tF = q('فترة');
  day.k(tF - .2, { num: 12 }).k(q('قضية') + .2, { num: 27 }, 'lin');
  for (let i = 0; i < 4; i++) { const pg = place(sc.svg, `<rect x="-70" y="-48" width="140" height="70" fill="#F1E6D2"/>`, 650, 760, 1);
    pg.k(0, { o: 0 }).k(tF + i * .25, { o: 0, x: 0, y: 0, r: 0 }).k(tF + i * .25 + .02, { o: 1 }).k(tF + i * .25 + .5, { o: 0, x: -60 - i * 20, y: -160, r: -40 }, 'o');
    sfx('page', tF + i * .25, .35); }
  const zero = pill(`قضايا الشهر: صفر`, C.red, { x: 1000, y: 380, c: C.cream, size: 38 });
  zero.pop(q('قضية'), .45).k(q('دخل') - .2, { o: 1 }).k(q('دخل') + .2, { o: 0 }); sfx('buzz', q('قضية') + .05, .35);
  // bored → alert
  const tStr = q('غريب');
  mouthCtl(wa, [[0, 'F'], [tStr, 'O'], [tStr + .5, 'N']]);
  wa.P('head').k(t0, { r: -9, y: 8 }).k(tStr - .1, { r: -9, y: 8 }).k(tStr + .25, { r: 0, y: 0 }, 'back');
  wa.P('eyes').k(t0, { sy: .55 }).k(q('دخل'), { sy: .55 }).k(q('دخل') + .2, { sy: 1 }, 'o').k(tStr, { sy: 1 }).k(tStr + .15, { sy: 1.25 }, 'o').k(tStr + .8, { sy: 1 }).blinks([], 4.6, .2);
  wa.P('brows').k(tStr, { y: 0 }).k(tStr + .2, { y: -9 }, 'back').k(tStr + 1.4, { y: -9 }).k(tStr + 1.9, { y: 0 });
  wa.P('body').breathe(.012, 3.8);
  const sighs = T('…', { x: 1080, y: 470, size: 60, w: 900, c: C.fog }); sighs.fadeIn(q('متضايق'), .4).k(q('دخل') - .2, { o: 1 }).k(q('دخل'), { o: 0 });
  // the informant at the door
  const tDoor = q('دخل');
  set.door.k(tDoor - .1, { sx: 1 }).k(tDoor + .45, { sx: .14 }, 'o'); set.corr.k(tDoor, { o: 0 }).k(tDoor + .4, { o: .45 }, 'o');
  sfx('door', tDoor - .1, .7);
  const inf = actor(sc.svg, CAST.informant(), 300, 1000, .95);
  inf.k(0, { o: 0, x: -60 }).k(tDoor + .2, { o: 0, x: -60 }).k(tDoor + .6, { o: 1, x: 0 }, 'o');
  const b1 = say('يا باشا، فيه سوّاق تاكسي برّه…', 640, 300, { tail: 'l', size: 42 }), b2 = say('عايز يقدّم بلاغ غريب جدًا!', 640, 300, { tail: 'l', size: 42 });
  const tB1 = q('يا') - .1, tB2 = q('عايز') - .1;
  b1.pop(tB1, .45, .5).k(tB2 - .15, { o: 1 }).k(tB2, { o: 0 }); b2.pop(tB2, .4, .7).k(q('ومن') - .1, { o: 1 }).k(q('ومن') + .25, { o: 0 });
  sfx('pop', tB1, .5); sfx('pop', tB2, .45);
  mouthCtl(inf, [[0, 'N']], [[q('وقاله'), q('جدا', 1, 't1')]]); inf.P('eyes').blinks([], 3.4, .7);
  // the taxi outside the window
  const wt = actor(set.wintaxi, taxi(), 1600, 520, .3); wt.k(0, { x: 600 }).k(q('تاكسي') - .4, { x: 600 }).k(q('تاكسي') + .3, { x: 0 }, 'o5');
  wheels(wt); sfx('whoosh', q('تاكسي') - .3, .3);
  // "and from here …"
  const tH = q('ومن');
  const bandSvg = document.createElementNS(NS, 'svg'); bandSvg.setAttribute('viewBox', `0 0 ${W} ${H}`); bandSvg.setAttribute('width', W); bandSvg.setAttribute('height', H);
  bandSvg.classList.add('layer'); sc.root.insertBefore(bandSvg, hud(sc));
  const band = N(G(bandSvg, `<defs><linearGradient id="bandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070A14" stop-opacity=".92"/><stop offset="1" stop-color="#070A14" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="0" width="${W}" height="380" fill="url(#bandG)"/>`)); band.k(0, { o: 0 }).k(tH - .2, { o: 0 }).k(tH + .3, { o: 1 });
  const h3t = document.createElement('div'); h3t.className = 'textlayer'; hud(sc).appendChild(h3t);
  T('ومن هنا…', { x: 960, y: 110, size: 54, w: 700, c: C.fog, font: 'taj', parent: h3t }).up(tH, .5, 16);
  Words(`بتبدأ واحدة من <b style="color:${C.amber}">أغرب</b> قضايا مكافحة المخدرات`, { y: 215, size: 66, w: 900, parent: h3t, maxw: 1600 }, 0,
    [q('بتبدأ'), q('واحدة'), q('من', 2), q('أغرب'), q('أغرب') + .55, q('أغرب') + .85, q('أغرب') + 1.15], 'up');
  sfx('riser', tH, .55);
  sc.camera.k(t0, focus(1.06, 960, 560)).k(tDoor, focus(1.0, 900, 540), 'sine').k(tStr - .3, focus(1.0, 900, 540)).k(tStr + .3, focus(1.08, 1000, 600), 'io')
    .k(tH, focus(1.08, 1000, 600)).k(tTitle - .3, focus(1.6, 1000, 640), 'i');
  sc.node.k(tTitle - .55, { o: 1 }).k(tTitle - .05, { o: 0 }, 'io');
});

/* -------------------------------------------------------------- TITLE · neon sign */
BUILDERS.push(function title() {
  const tt = seg('s03').title, t0 = tt.start - .1, END = tt.end + .35;
  const sc = scene('title', t0, END, .15);
  G(sc.svg, `<rect x="-100" y="-100" width="2120" height="1280" fill="#0E0A18"/>
    ${Array.from({ length: 22 }, (_, r) => Array.from({ length: 16 }, (_, c) => `<rect x="${c * 130 - (r % 2) * 65 - 40}" y="${r * 54 - 40}" width="122" height="46" rx="4" fill="#171126" opacity="${.5 + rnd(r * 16 + c) * .5}"/>`).join('')).join('')}
    <circle cx="960" cy="470" r="700" fill="url(#GLOWM)" opacity=".5"/>`);
  dust(sc.svg, 24, C.magenta, .25, 5, .4);
  const frame = N(G(sc.svg, `<rect pathLength="1" x="360" y="270" width="1200" height="420" rx="40" fill="none" stroke="${C.cyan}" stroke-width="8" filter="url(#NEON)"/>`));
  frame.draw(tt.start + .05, .9, 'io');
  const neon = c => `0 0 6px ${c}, 0 0 18px ${c}, 0 0 42px ${c}, 0 0 80px ${c}`;
  const ttl = T('الوسيم والكازينو', { y: 470, size: 168, w: 900, c: '#FFF0F6', shadow: neon(C.magenta) });
  const fl = [0, .08, .16, .2, .32, .38, .5];
  ttl.on((t, v) => { const u = t - (tt.start + .15); if (u < 0) { v.o = 0; return; } if (u < .6) { const i = Math.floor(u / .05); v.o = [1, 0, 1, 1, 0, .4, 1, 0, 1, 1, .5, 1][i % 12]; } });
  sfx('buzz', tt.start + .15, .7); sfx('click', tt.start + .2, .4); sfx('click', tt.start + .4, .35);
  const sub = T('أغرب عملية لمكافحة المخدرات', { y: 625, size: 56, w: 800, c: '#E9FDFF', shadow: neon(C.cyan) });
  sub.on((t, v) => { const u = t - (tt.start + 1.2); v.o = u < 0 ? 0 : u < .3 ? (Math.floor(u / .06) % 2 ? .3 : 1) : 1; });
  sfx('buzz', tt.start + 1.2, .45);
  place(sc.svg, sparkle('#FFF0F6'), 1330, 360, 1.2).pop(tt.start + 1.6, .4, .1).on((t, v) => { v.r += t * 60; });
  sfx('chime', tt.start + 1.6, .4); sfx('riser', t0, .3); sfx('hit', tt.start + .15, .55);
  sc.camera.k(t0, { s: 1.06 }).k(END, { s: 1 }, 'o');
  sc.node.k(END - .45, { o: 1 }).k(END, { o: 0 });
});

/* -------------------------------------------------------------- S04 · THE "RESPECTABLE" CUSTOMER */
BUILDERS.push(function s04() {
  const q = (k, n = 1, f) => cue('s04', k, n, f), t0 = seg('s03').title.end - .1, END = seg('s05').start + .2;
  const sc = scene('s04', t0, END, .35), H4 = hud(sc), tFb = q('يا') - .25, tMap = q('ويوصله') + .15;
  // --- A: the driver in the office
  const A = lay(sc, t0, tFb, 0, .3);
  officeSet(sc, A.g);
  const wa = actor(A.g, CAST.wael(), 1260, 1010, .95); deskFront(A.g, 1260, 800);
  const dr = actor(A.g, CAST.driver(), 560, 1010, 1);
  mouthCtl(dr, [[0, 'N']], [[q('السواق') + .1, tFb]]);
  dr.P('armR').on((t, v) => { if (t > q('وحكى') && t < tFb) v.r -= 18 + Math.sin(t * 5.5) * 16; });
  dr.P('eyes').blinks([], 3.2, .5); dr.P('body').breathe(.012, 3);
  wa.P('eyes').blinks([], 4.2, .1); wa.P('brows').k(q('تخطرش'), { y: 0 }).k(q('تخطرش') + .25, { y: -8 }, 'back');
  mouthCtl(wa, [[0, 'N'], [q('بال'), 'O'], [q('بال') + .4, 'N']]);
  Words(`حكاية ${['ما', 'تخطرش', 'على', 'بال'].map(w => `<b style="color:${C.amber}">${w}</b>`).join(' ')}`, { y: 120, size: 64, w: 900, parent: A.d }, 0,
    [q('حكاية'), q('تخطرش') - .12, q('تخطرش'), q('على'), q('بال')], 'up');
  // --- B: flashback — the street at night
  const B = lay(sc, tFb, tMap, .3, .4); flash(sc, tFb, '#FFF6E0', .7, .5); sfx('whoosh', tFb - .1, .6);
  sky(B.g, 'night'); G(B.g, skyline(6, 760, '#121A33', C.sodium, .7)); apartment(B.g, 700, 880, .4); ground(B.g, 880, '#131A2E', '#26304e');
  place(B.g, lampPost(560), 1150, 880, 1); G(B.g, `<circle cx="1222" cy="334" r="220" fill="url(#GLOW)" opacity=".8"/>`);
  const tx = actor(B.g, taxi({ drv: [C.skinD, '#57524D'], pas: [C.skinP, '#2A221D'] }), 1420, 905, .95);
  tx.P('pas').k(0, { o: 0 });
  const cu = actor(B.g, CAST.poor(), 700, 900, .86);
  const tCu = q('زبون');
  cu.k(0, { o: 0, y: -10 }).k(tCu - .3, { o: 0 }).k(tCu, { o: 1, y: 0 }, 'o'); mouthCtl(cu, [[0, 'S']]); cu.P('eyes').blinks([], 3.6, .2);
  G(B.g, `<rect x="0" y="0" width="${W}" height="${H}" fill="#C9A26B" opacity=".07"/>`);
  G(B.g, `<rect x="40" y="40" width="1840" height="1000" rx="36" fill="none" stroke="${C.paper}" stroke-width="6" opacity=".55" stroke-dasharray="26 14"/>`);
  const fbl = T(`${ic('chat', C.night, 32, 11)} حكاية السوّاق`, { x: 210, y: 1010, size: 30, w: 800, c: C.night, bg: C.paper, pad: '4px 22px', rad: 30, parent: H4, shadow: false });
  fbl.k(0, { o: 0 }).k(tFb, { o: 0 }).k(tFb + .4, { o: 1 }).k(tMap, { o: 1 }).k(tMap + .3, { o: 0 });
  const resp = pill(`زبون محترم جدًا ${ic('star', C.night, 34, 10)}`, C.cream, { x: 700, y: 330, size: 40, parent: B.d });
  resp.pop(q('محترم'), .45).k(q('اسبوع') + .6, { o: 1 }).k(q('اسبوع') + .9, { o: 0 }); sfx('pop', q('محترم'), .5);
  const wk = pill(`${ic('calendar', C.night, 36, 10)} مرتين تلاتة في الأسبوع`, C.amber, { x: 960, y: 100, parent: H4 });
  wk.pop(q('اسبوع'), .45).k(q('يحط') - .2, { o: 1 }).k(q('يحط') + .1, { o: 0 }); sfx('pop', q('اسبوع'), .5);
  const ph = Icon(B.g, 'phone', 1420, 560, 96, C.cream, { fill: C.green, r: 70 }, 8); ph.pop(q('يطلبني') - .1, .4).shake(q('يطلبني'), .9, 6, 60);
  ph.k(q('يحط') - .1, { o: 1 }).k(q('يحط') + .2, { o: 0 }); sfx('notif', q('يطلبني'), .55);
  const byName = pill('يطلبني بالاسم', C.cream, { x: 1420, y: 440, size: 36, parent: B.d }); byName.up(q('بالاسم') - .1, .4, 12).k(q('يحط'), { o: 1 }).k(q('يحط') + .25, { o: 0 });
  // trunk open, bags fly in
  const trunk = tx.P('trunk', { anchor: 'right top' }), tOpen = q('يحط') - .15;
  trunk.k(tOpen, { r: 0 }).k(tOpen + .35, { r: -78 }, 'back'); sfx('unlock', tOpen, .55);
  const tClose = q('العربية') + .1;
  const tx0 = 1420 - 205 * .95, n = 5;
  for (let i = 0; i < n; i++) {
    const ti = tOpen + .35 + i * .55, b = place(B.g, bag(), 0, 0, 1, { origin: [0, 0] });
    b.on((t, v) => { v.s = .62; const u = clamp((t - ti) / .5); const x0 = 760, y0 = 780, x1 = tx0 + (i % 3) * 26 - 30, y1 = 818 - Math.floor(i / 3) * 34;
      v.x = lerp(x0, x1, u); v.y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 170; v.o = t < ti || t > tClose + .2 ? 0 : 1; v.r = u * 20 * (i % 2 ? 1 : -1) * (1 - u); });
    sfx('thud', ti + .5, .45);
  }
  cu.P('armR').on((t, v) => { if (t > tOpen + .3 && t < tOpen + .35 + n * .55) v.r -= Math.max(0, Math.sin((t - tOpen - .35) / .55 * Math.PI)) * 70; });
  const bags = Words(`${['أربع', 'أو', 'خمس'].map(w => `<b style="color:${C.amber}">${w}</b>`).join(' ')} شنط زبالة سودا`, { y: 100, size: 62, w: 900, parent: H4, maxw: 1500 }, 0,
    [q('اربع'), q('او'), q('خمس'), q('شنط'), q('زبالة'), q('سودا')], 'pop');
  outAll([bags], q('العربية') + .35, .35);
  trunk.k(tClose, { r: -78 }).k(tClose + .25, { r: 0 }, 'i'); sfx('thud', tClose + .25, .7);
  // the customer gets in, the taxi leaves
  cu.k(tClose + .1, { x: 0 }).k(tClose + .7, { x: 420 }, 'io'); walk(cu, tClose + .1, tClose + .7, 2.2, 14); cu.k(tClose + .6, { o: 1 }).k(tClose + .8, { o: 0 });
  tx.P('pas').k(tClose + .7, { o: 0 }).k(tClose + .9, { o: 1 });
  tx.k(tMap - .7, { x: 0 }).k(tMap + .5, { x: 900 }, 'i'); wheels(tx); sfx('engine', tMap - .8, .6);
  // --- C: the route on the map, the fare, the walk-away
  const Cm = lay(sc, tMap, null, .35);
  mapBase(Cm.g);
  const route = 'M 1240 780 C 1120 720 1000 560 860 500 S 640 380 560 320';
  const rp = G(Cm.g, `<path d="${route}" stroke="#0B1020" stroke-width="16" fill="none" opacity=".5"/><path class="r" pathLength="1" d="${route}" stroke="${C.amber}" stroke-width="9" fill="none" stroke-dasharray="1 1" stroke-linecap="round"/>`);
  const rN = N(rp.querySelector('.r')); rN.draw(tMap + .2, 1.6, 'io');
  place(Cm.g, pinM(C.cream), 1240, 780, 1).pop(tMap + .1, .4); place(Cm.g, pinM(C.red), 560, 320, 1).pop(q('منطقة') , .45);
  T('بيته', { x: 1240, y: 830, size: 40, w: 800, parent: Cm.d }).up(q('بيته'), .4, 10);
  T('منطقة شعبية', { x: 560, y: 380, size: 40, w: 800, parent: Cm.d }).up(q('منطقة'), .4, 10);
  const pathEl = rp.querySelector('.r'), mini = actor(Cm.g, taxi(), 0, 0, 1, { origin: [0, 0] });
  mini.on((t, v) => { const u = Ease.io(clamp((t - tMap - .2) / 1.6)); const L = pathEl.getTotalLength(), p = pathEl.getPointAtLength(L * u);
    v.x = p.x; v.y = p.y + 6; v.o *= t < tMap + .1 ? 0 : 1; v.s = .2; v.sx = -1; });
  const tPay = q('يديني');
  const money = place(Cm.g, cash(3), 700, 260, .9); money.pop(tPay, .45, .3); sfx('rustle', tPay, .6);
  T(`يديني حقّي… ${ic('money', C.green, 44, 9)}`, { x: 760, y: 170, size: 50, w: 800, parent: Cm.d }).up(tPay, .45, 12);
  const wkr = place(Cm.g, personFlat('#C9C2B0', C.skinP), 560, 330, 1.1);
  wkr.k(0, { o: 0 }).k(q('يمشي') - .3, { o: 0 }).k(q('يمشي'), { o: 1, x: 0 }).k(END, { o: 0, x: -260 }, 'lin');
  T('…ويمشي', { x: 380, y: 470, size: 44, w: 700, c: C.fog, font: 'taj', parent: Cm.d }).up(q('يمشي'), .45, 10);
  sc.camera.k(t0, focus(1.04, 900, 560)).k(tFb - .1, focus(1.0, 960, 540), 'sine').k(q('يحط'), focus(1.12, 1000, 640), 'io')
    .k(tClose + .3, focus(1.12, 1000, 640)).k(tMap - .2, focus(1.0, 1100, 560), 'io').k(tMap, focus(1, 960, 540)).k(END, focus(1.06, 900, 520), 'sine');
});

/* -------------------------------------------------------------- S05 · THE FOURTH TIME — THE GAS STATION */
BUILDERS.push(function s05() {
  const q = (k, n = 1, f) => cue('s05', k, n, f), t0 = seg('s05').start - .2, END = seg('s06').start + .2;
  const sc = scene('s05', t0, END), H5 = hud(sc), tGas = q('بنزينة') - .5, tShock = q('وهنا') - .1;
  // --- A: weeks flip by, then fate
  const A = lay(sc, t0, tGas, 0, .35);
  bgGrad(A.g, '#1E2A4A', '#070A14', true); dust(A.g, 18, C.cream, .12, 9);
  const card = place(A.g, `<rect x="-260" y="-290" width="520" height="580" rx="26" fill="${C.paper}"/><rect x="-260" y="-290" width="520" height="110" rx="26" fill="${C.red}"/>
    <rect x="-260" y="-210" width="520" height="30" fill="${C.red}"/><circle cx="-150" cy="-290" r="16" fill="#2A3352"/><circle cx="150" cy="-290" r="16" fill="#2A3352"/>`, 960, 540, 1);
  card.pop(t0 + .05, .5, .7);
  T('أسبوع', { x: 960, y: 305, size: 54, w: 900, c: C.cream, shadow: false, parent: A.d }).fadeIn(t0 + .1, .3);
  const tw = [q('أسبوع') - .05, q('واتنين'), q('وتلاتة') - .4, q('المرة') - .15];
  const nums = ['١', '٢', '٣', '٤'].map((d, i) => T(d, { x: 960, y: 590, size: 300, w: 900, c: i === 3 ? C.red : C.night, shadow: false, parent: A.d }));
  nums.forEach((n, i) => { n.k(0, { o: 0 }).k(tw[i], { o: 0, sy: .2 }).k(tw[i] + .16, { o: 1, sy: 1 }, 'back'); if (i < 3) n.k(tw[i + 1] - .02, { o: 1 }).k(tw[i + 1], { o: 0 }); sfx('page', tw[i], .5); });
  card.k(tw[3], { r: 0 }).k(tw[3] + .3, { r: -4 }, 'back');
  const fourth = T('المرة الرابعة', { x: 960, y: 900, size: 60, w: 900, c: C.amber, parent: A.d }); fourth.up(q('الرابعة') - .3, .5, 16);
  const fate = T('…القدر اتدخّل', { x: 960, y: 990, size: 50, w: 700, c: C.red, font: 'taj', parent: A.d }); fate.blurIn(q('القدر'), .6, 12);
  const red = N(S(A.g, 'rect', { x: -200, y: -200, width: W + 400, height: H + 400, fill: '#5A0A14' })); red.k(0, { o: 0 }).k(q('القدر') - .1, { o: 0 }).k(q('القدر') + .3, { o: .35 }, 'o').k(tGas, { o: .2 });
  sfx('riser', q('الرابعة') - 1.2, .5); sfx('hit', q('القدر') + .1, .75);
  card.shake(q('القدر') + .1, .5, 10);
  // --- B: the gas station
  const B = lay(sc, tGas, tShock, .35, .3);
  gasStation(B.g);
  G(B.g, `<rect x="40" y="520" width="420" height="360" fill="#2A2F45"/><rect x="40" y="500" width="420" height="30" fill="#3A4060"/>
    <rect x="250" y="680" width="110" height="200" fill="#151A2C"/><rect x="80" y="580" width="130" height="90" fill="${C.sodium}" opacity=".35"/>`);
  T('دورة مياه', { x: 305, y: 640, size: 30, w: 800, c: C.cream, bg: '#1E6B52', pad: '2px 16px', rad: 8, parent: B.d, shadow: false });
  const tx = actor(B.g, taxi({ drv: [C.skinD, '#57524D'], pas: [C.skinP, '#2A221D'] }), 1120, 905, .9);
  tx.k(tGas, { x: 900 }).k(q('يامون'), { x: 0 }, 'o5'); wheels(tx); sfx('engine', tGas, .6); sfx('click', q('يامون') + .1, .3);
  G(tx.g, `<ellipse data-k="flat" cx="-150" cy="14" rx="52" ry="12" fill="#15161A"/>`);
  const flat = tx.P('flat'); flat.k(0, { o: 0, sx: .6 }).k(q('العجلة') + .1, { o: 0, sx: .6 }).k(q('العجلة') + .9, { o: 1, sx: 1 }, 'o');
  tx.P('body').k(q('العجلة') + .1, { r: 0 }).k(q('العجلة') + .9, { r: -1.4 }, 'o');
  const tCu = q('والزبون');
  tx.P('pas').k(tCu - .1, { o: 1 }).k(tCu + .1, { o: 0 });
  const cu = actor(B.g, CAST.poor(), 1000, 905, .8); cu.k(0, { o: 0 }).k(tCu, { o: 0 }).k(tCu + .25, { o: 1 });
  cu.k(tCu + .2, { x: 0 }).k(q('العجلة'), { x: -870 }, 'lin'); walk(cu, tCu + .2, q('العجلة'), 2.1, 14); cu.k(q('العجلة') - .2, { o: 1 }).k(q('العجلة'), { o: 0 });
  tx.P('drv').k(q('لاحظ') - .4, { o: 1 }).k(q('لاحظ') - .2, { o: 0 });
  const dr = actor(B.g, CAST.driver(), 760, 905, .85); dr.k(0, { o: 0 }).k(q('لاحظ') - .3, { o: 0 }).k(q('لاحظ'), { o: 1 });
  dr.P('head').k(q('لاحظ'), { r: 0 }).k(q('العجلة'), { r: 10 }, 'io').k(q('نايمة') + .4, { r: 10 }).k(q('نايمة') + .8, { r: 0 });
  mouthCtl(dr, [[0, 'N'], [q('نايمة'), 'F']]); dr.P('eyes').blinks([], 3.5, .2);
  sfx('hiss', q('العجلة') + .1, .7);
  const flatTag = pill('العجلة نايمة!', C.amber, { x: 985, y: 690, size: 40, parent: B.d }); flatTag.pop(q('نايمة') - .2, .45).k(q('ففتح') - .1, { o: 1 }).k(q('ففتح') + .2, { o: 0 });
  const trunk = tx.P('trunk', { anchor: 'right top' }), tOp = q('الشنطة') - .1;
  trunk.k(tOp, { r: 0 }).k(tOp + .35, { r: -78 }, 'back'); sfx('unlock', tOp, .55);
  dr.k(q('ففتح') - .3, { x: 0 }).k(q('ففتح') + .2, { x: 60 }, 'io');
  const sp = pill(`${ic('search', C.night, 34, 11)} الاستبن`, C.cream, { x: 860, y: 600, size: 40, parent: B.d }); sp.pop(q('الاستبن') - .15, .45);
  // --- C: inside the trunk — the shock
  const Cc = lay(sc, tShock, null, .25);
  G(Cc.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#0C0F1C"/><circle cx="960" cy="260" r="760" fill="url(#GLOW)" opacity=".45"/>
    <path d="M 300 330 L 420 70 L 1500 70 L 1620 330 Z" fill="#E2E2DA"/><path d="M 360 300 L 450 110 L 1470 110 L 1560 300 Z" fill="#C9C9C0"/>
    <rect x="860" y="250" width="200" height="22" rx="8" fill="#FFF3C9"/>
    <rect x="300" y="330" width="1320" height="700" rx="40" fill="#1A1C22"/><rect x="340" y="370" width="1240" height="620" rx="30" fill="#24272F"/>`);
  place(Cc.g, tire(), 560, 760, 2.1);
  const bagsC = [[1360, 760, 2.4], [930, 790, 2.3], [1150, 640, 2.0], [1430, 560, 1.7]].map(([x, y, s]) => place(Cc.g, bag(), x, y, s));
  const ob = place(Cc.g, `<ellipse cx="0" cy="0" rx="60" ry="20" fill="#3A3D46"/><ellipse cx="0" cy="4" rx="46" ry="12" fill="#0A0B0E"/>`, 1150, 520, 1.6);
  ob.k(0, { o: 0 }).k(q('مفتوحة') - .1, { o: 0, sx: .3 }).k(q('مفتوحة') + .3, { o: 1, sx: 1 }, 'back'); sfx('rustle', q('مفتوحة'), .5);
  const tB = q('لفات');
  const bricks = [[-80, -30], [20, -60], [110, -20]].map(([dx, dy], i) => { const b = place(Cc.g, brick(), 1150 + dx, 520 + dy, 1.25);
    b.k(0, { o: 0 }).k(tB - .2 + i * .25, { o: 0, y: 60 }).k(tB + .2 + i * .25, { o: 1, y: 0 }, 'back'); sfx('pop', tB + i * .25, .45, { k: i }); return b; });
  const tape = pill(`لفّات ملفوفة بسولوتيب عريض`, C.cream, { x: 960, y: 110, size: 44, parent: H5 }); tape.up(tB, .45, 14).k(q('وشكاير') - .2, { o: 1 }).k(q('وشكاير'), { o: 0 });
  const tS = q('وشكاير');
  [[620, 470, 1.6], [800, 430, 1.4]].forEach(([x, y, s], i) => { const k = place(Cc.g, sack(), x, y, s); k.k(0, { o: 0 }).k(tS + i * .25, { o: 0, y: -40 }).k(tS + .25 + i * .25, { o: 1, y: 0 }, 'bounce'); sfx('thud', tS + .2 + i * .25, .5); });
  const cem = pill('وشكاير أسمنت', C.cream, { x: 960, y: 110, size: 44, parent: H5 }); cem.up(tS, .45, 14).k(q('كيزان') - .25, { o: 1 }).k(q('كيزان'), { o: 0 });
  const tK = q('كيزان');
  const big = T('كيزان بانجو!', { x: 960, y: 560, size: 150, w: 900, c: C.red, stroke: '3px #2A0508', shadow: '0 0 40px rgba(230,57,70,.6), 0 20px 50px rgba(0,0,0,.8)', parent: H5 });
  big.pop(tK - .05, .5, 2.2); big.shake(tK + .3, .5, 10);
  sfx('hit', tK, .9); flash(sc, tK, '#FF3D4E', .35, .5); flash(sc, tShock + .3, '#FFF6E0', .6, .4);
  sfx('hit', q('الصدمة'), .8); sfx('riser', tShock - .9, .45);
  sc.camera.k(t0, focus(1, 960, 540)).k(tGas, focus(1, 960, 540)).k(q('لاحظ'), focus(1, 960, 560), 'sine').k(q('العجلة') + .3, focus(1.75, 985, 840), 'io')
    .k(q('نايمة') + .7, focus(1.75, 985, 840)).k(q('ففتح'), focus(1.25, 940, 700), 'io').k(tShock - .05, focus(1.5, 860, 760), 'i')
    .k(tShock, focus(1.25, 960, 600)).k(q('الصدمة') + .4, focus(1.0, 960, 560), 'o5').k(tB - .3, focus(1.0, 960, 560)).k(tB + .4, focus(1.2, 1150, 560), 'io')
    .k(tK - .2, focus(1.12, 1000, 560), 'sine').k(tK + .1, focus(1.0, 960, 540), 'o5');
  sc.camera.shake(tK + .05, .5, 14).shake(q('الصدمة') + .02, .35, 10);
});

/* -------------------------------------------------------------- S06 · TERROR AND A SLEEPLESS NIGHT */
BUILDERS.push(function s06() {
  const q = (k, n = 1, f) => cue('s06', k, n, f), t0 = seg('s06').start - .2, END = seg('s07').start + .2;
  const sc = scene('s06', t0, END), H6 = hud(sc), tRoad = q('ووصل') - .1, tBed = q('ليلتها') - .05, tRun = q('وتاني') + .1;
  // --- A: slam the trunk, "just pump the tyre"
  const A = lay(sc, t0, tRoad, 0, .3);
  gasStation(A.g);
  const tx = actor(A.g, taxi({ drv: [C.skinD, '#57524D'] }), 1120, 905, .9); tx.P('drv').k(0, { o: 0 });
  const trunk = tx.P('trunk', { anchor: 'right top' }), tSlam = q('بسرعة') - .1;
  trunk.k(t0, { r: -78 }).k(tSlam, { r: -78 }).k(tSlam + .14, { r: 0 }, 'i'); sfx('thud', tSlam + .14, .9); sfx('door', tSlam + .1, .5, { close: true });
  const dr = actor(A.g, CAST.driver(), 820, 905, .85);
  const tFear = q('اترعب');
  mouthCtl(dr, [[0, 'F'], [tFear - .1, 'O'], [q('وقال'), 'F']], [[q('زود') - .05, q('وخلاص', 1, 't1')]]);
  dr.P('eyes').k(tFear - .1, { sy: 1 }).k(tFear + .1, { sy: 1.35 }, 'o').k(q('وقال'), { sy: 1.1 }).blinks([], 2.8, .1);
  dr.P('brows').k(tFear - .1, { y: 0 }).k(tFear + .1, { y: -12 }, 'back');
  dr.P('body').on((t, v) => { if (t > tFear && t < tRoad) v.x += Math.sin(t * 40) * 1.6; });
  [[-80, -520], [90, -500], [70, -560]].forEach(([x, y], i) => { const d = place(dr.g, sweat(), x, y, 1.6);
    d.k(0, { o: 0 }).k(tFear + i * .15, { o: 0, y: -10 }).k(tFear + .2 + i * .15, { o: 1, y: 0 }, 'o').on((t, v) => { if (t > tFear) v.y += ((t - tFear) * 30) % 26; }); });
  sfx('thud', tFear, .5); sfx('thud', tFear + .35, .45);
  const at = actor(A.g, CAST.attendant(), 1400, 905, .85); at.P('eyes').blinks([], 3.7, .3);
  at.k(0, { x: 0 }).k(q('للعامل') - .3, { x: 0 }).k(q('للعامل') + .4, { x: -120 }, 'io'); walk(at, q('للعامل') - .3, q('للعامل') + .4, 2, 12);
  const bub = say('زوّدلي الكاوتش… وخلاص!', 820, 330, { size: 44, parent: A.d }); bub.pop(q('زود') - .15, .4, .5).k(tRoad - .3, { o: 1 }).k(tRoad, { o: 0 });
  sfx('pop', q('زود') - .15, .5); sfx('hiss', q('الكاوتش') + .2, .45);
  // --- B: the drive, scared to death
  const B = lay(sc, tRoad, tBed, .3, .35);
  sky(B.g, 'night'); G(B.g, skyline(12, 760, '#111930', C.sodium, .75));
  G(B.g, `<rect x="-200" y="760" width="${W + 400}" height="500" fill="#141A2C"/><rect x="-200" y="760" width="${W + 400}" height="10" fill="#232B45"/>`);
  const lanes = G(B.g, Array.from({ length: 16 }, (_, i) => `<rect x="${i * 200 - 200}" y="1000" width="110" height="14" rx="6" fill="#E8E2D2" opacity=".6"/>`).join(''));
  N(lanes).on((t, v) => { v.x = -((t * 1100) % 200); });
  const posts = G(B.g, [0, 1, 2, 3].map(i => `<g transform="translate(${i * 700},760)">${lampPost(520)}<circle cx="72" cy="-534" r="160" fill="url(#GLOW)" opacity=".7"/></g>`).join(''));
  N(posts).on((t, v) => { v.x = -((t * 700) % 700); });
  const cab = actor(B.g, taxi({ drv: [C.skinD, '#57524D'], pas: [C.skinP, '#2A221D'] }), 960, 980, 1.15);
  cab.on((t, v) => { v.y += Math.sin(t * 9) * 2; }); for (const k of ['wheelB', 'wheelF']) cab.P(k).on((t, v) => { v.r = t * 500; });
  const mir = G(B.g, `<g transform="translate(960,150)"><rect x="-230" y="-70" width="460" height="140" rx="40" fill="#2A3048"/><rect x="-214" y="-56" width="428" height="112" rx="32" fill="#151B30"/>
    <g data-k="eyesM"><ellipse cx="-60" cy="0" rx="26" ry="16" fill="#E8E2D2"/><ellipse cx="60" cy="0" rx="26" ry="16" fill="#E8E2D2"/>
    <circle data-k="pup" cx="-52" cy="2" r="10" fill="#1B1715"/><circle cx="68" cy="2" r="10" fill="#1B1715"/></g>
    <path d="M -96 -30 L -30 -22 M 96 -30 L 30 -22" stroke="#2A221D" stroke-width="10" stroke-linecap="round"/></g>`);
  N(mir).pop(tRoad + .3, .5, .5); sfx('pop', tRoad + .3, .4);
  T('ميّت من الخوف…', { x: 960, y: 300, size: 52, w: 800, c: C.fog, font: 'taj', parent: B.d }).up(q('ميت'), .45, 12);
  [0, .55, 1.1, 1.65].forEach(d => sfx('thud', tRoad + .4 + d, .5));
  // --- C: the night — no sleep
  const Cn = lay(sc, tBed, tRun, .35, .35);
  G(Cn.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#0D1226"/>
    <rect x="1240" y="130" width="420" height="330" rx="8" fill="#1B2547"/><circle cx="1500" cy="250" r="56" fill="#E8E2D2"/><circle cx="1478" cy="236" r="56" fill="#1B2547"/>
    <path d="M 1450 130 V 460 M 1240 300 H 1660" stroke="#0D1226" stroke-width="12"/><circle cx="1500" cy="260" r="260" fill="url(#GLOWW)" opacity=".18"/>
    <rect x="300" y="520" width="40" height="320" rx="8" fill="#4A321F"/><rect x="340" y="700" width="1100" height="90" rx="20" fill="#2E3A5E"/>
    <rect x="360" y="640" width="250" height="80" rx="36" fill="#D8E1EA"/>
    <rect x="1480" y="640" width="200" height="200" rx="10" fill="#2A2018"/><rect x="1500" y="600" width="160" height="60" rx="8" fill="#111"/>`);
  place(Cn.g, `<g transform="rotate(-90) translate(0,430)">${face(Object.assign({}, DRIVER_O))}</g>`, 520, 610, 1);
  G(Cn.g, `<path d="M 600 700 Q 640 600 900 610 Q 1200 600 1430 660 L 1440 760 L 600 760 Z" fill="#3D4F7A"/><path d="M 700 660 Q 900 630 1100 650" stroke="#4E6292" stroke-width="10" fill="none"/>`);
  const clk = ['٢:٠٠', '٣:٠٠', '٤:٠٠', '٥:٠٠'].map(s => T(s, { x: 1580, y: 630, size: 44, w: 800, c: '#FF5A3C', shadow: '0 0 16px rgba(255,90,60,.8)', parent: Cn.d }));
  const tc = [tBed + .05, tBed + .7, tBed + 1.35, tBed + 2.0];
  clk.forEach((c, i) => { c.k(0, { o: 0 }).k(tc[i], { o: 0 }).k(tc[i] + .05, { o: 1 }); if (i < 3) c.k(tc[i + 1], { o: 1 }).k(tc[i + 1] + .05, { o: 0 }); sfx('tick', tc[i], .55); });
  T('ما جالوش نوم', { x: 900, y: 300, size: 60, w: 800, c: C.cream, parent: Cn.d }).up(q('جالوش') - .1, .45, 14);
  // --- D: morning — running to the anti-narcotics department
  const D = lay(sc, tRun, null, .35);
  sky(D.g, 'dawn'); G(D.g, `<circle cx="300" cy="700" r="380" fill="url(#GLOW)" opacity=".9"/>`); G(D.g, skyline(14, 780, '#7C8CA6', '#FFE9B0', .7));
  G(D.g, `<rect x="1120" y="240" width="760" height="640" fill="#D8CDB6"/><rect x="1100" y="220" width="800" height="30" fill="#B9AD95"/>
    ${[0, 1, 2, 3, 4].map(c => `<rect x="${1160 + c * 140}" y="470" width="90" height="120" fill="#7C8CA6"/><rect x="${1160 + c * 140}" y="640" width="90" height="120" fill="#7C8CA6"/>`).join('')}
    <rect x="1170" y="290" width="660" height="140" rx="10" fill="#1E4D3A"/><rect x="1430" y="760" width="140" height="120" fill="#4A3C2E"/>`);
  ground(D.g, 880, '#8C8576', '#A79F8E');
  const sign = T('إدارة مكافحة المخدرات', { x: 1500, y: 335, size: 50, w: 900, c: C.cream, parent: D.d, shadow: false });
  const giza = T('الجيزة', { x: 1500, y: 398, size: 40, w: 800, c: C.gold, parent: D.d, shadow: false });
  sign.k(q('إدارة'), { s: 1 }).k(q('إدارة') + .2, { s: 1.1 }, 'o').k(q('إدارة') + .5, { s: 1 }); giza.k(q('الجيزة'), { s: 1 }).k(q('الجيزة') + .2, { s: 1.2 }, 'o').k(q('الجيزة') + .5, { s: 1 });
  sfx('ding', q('إدارة'), .45);
  const rn = actor(D.g, CAST.driver(), 0, 905, .82);
  rn.k(tRun, { x: -250, r: 5 }).k(q('الجيزة') + .3, { x: 1830, r: 5 }, 'lin'); walk(rn, tRun, q('الجيزة') + .3, 3.2, 28);
  mouthCtl(rn, [[0, 'O']]); rn.P('eyes').blinks([], 2.5, .1);
  [0, .3, .6, .9, 1.2, 1.5, 1.8, 2.1, 2.4].forEach(d => sfx('step', tRun + d, .4));
  sc.camera.k(t0, focus(1.0, 960, 560)).k(tFear - .25, focus(1.0, 960, 560)).k(tFear + .05, focus(1.9, 820, 520), 'o5').k(tSlam - .2, focus(1.9, 820, 520))
    .k(tSlam + .1, focus(1.05, 960, 600), 'io').k(tRoad - .1, focus(1.1, 900, 560), 'sine').k(tRoad, focus(1, 960, 540))
    .k(tBed, focus(1.0, 960, 540)).k(tRun - .1, focus(1.15, 800, 560), 'sine').k(tRun, focus(1, 960, 540)).k(END, focus(1.06, 1200, 520), 'sine');
  sc.camera.shake(tSlam + .14, .4, 14);
});
