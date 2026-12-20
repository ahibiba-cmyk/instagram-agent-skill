/* ============================================================================
   Scenes 10–14 + end card: two worlds → the reveal → five practical steps → ending
   Phrase times written as numbers come from the voice-over pause map.
   ========================================================================== */
'use strict';
const TN = (s, o = {}) => T(s, Object.assign({ c: C.navy, shadow: false }, o));      // text on the cream palette
const BADGE = {
  pos: { fill: '#D9F3EC', stroke: C.teal, r: 74 }, neg: { fill: '#FBE1DB', stroke: C.coral, r: 74 },
  neu: { fill: '#FFFFFF', stroke: '#C9BFA9', r: 74 }, gold: { fill: '#2A2410', stroke: C.gold, r: 74 },
  dark: { fill: '#1E3352', stroke: '#34507A', r: 72 } };
/* the mother standing: her design sheet + a long abaya skirt */
function motherStand() { return `<ellipse cx="0" cy="2" rx="84" ry="13" fill="#000" opacity=".2"/><path d="M -92 -170 L -106 -8 Q 0 8 106 -8 L 92 -170 Z" fill="${C.purple}"/>${mother()}`; }
/* back views (walking away from the camera) — same proportions and colours as the front sheets */
function adamBack() {
  return `<ellipse cx="0" cy="2" rx="78" ry="13" fill="#000" opacity=".22"/>
  <rect x="-40" y="-172" width="34" height="160" rx="15" fill="#22324A"/><rect x="6" y="-172" width="34" height="160" rx="15" fill="#22324A"/>
  <rect x="-50" y="-24" width="46" height="24" rx="12" fill="${C.cream}"/><rect x="4" y="-24" width="46" height="24" rx="12" fill="${C.cream}"/>
  <rect x="-96" y="-330" width="32" height="152" rx="16" fill="${C.blue}"/><rect x="64" y="-330" width="32" height="152" rx="16" fill="${C.blue}"/>
  <circle cx="-80" cy="-170" r="17" fill="${C.skinA}"/><circle cx="80" cy="-170" r="17" fill="${C.skinA}"/>
  <path d="M -72 -330 Q -80 -250 -67 -160 L 67 -160 Q 80 -250 72 -330 Q 0 -354 -72 -330 Z" fill="${C.blue}"/>
  <rect x="-14" y="-372" width="28" height="30" fill="${C.skinAD}"/>
  <path d="M -50 -342 Q 0 -360 50 -342 Q 46 -286 0 -276 Q -46 -286 -50 -342 Z" fill="${C.blueD}"/>
  <circle cx="-61" cy="-424" r="14" fill="${C.skinA}"/><circle cx="61" cy="-424" r="14" fill="${C.skinA}"/>
  <circle cx="0" cy="-430" r="61" fill="${C.hair}"/><path d="M -40 -470 Q 0 -488 40 -470" stroke="#3B2B21" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function motherBack() {
  return `<ellipse cx="0" cy="2" rx="84" ry="13" fill="#000" opacity=".2"/>
  <path d="M -92 -170 L -106 -8 Q 0 8 106 -8 L 92 -170 Z" fill="${C.purple}"/>
  <path d="M 74 -296 Q 112 -240 96 -186" stroke="${C.purple}" stroke-width="34" fill="none" stroke-linecap="round"/>
  <path d="M -74 -296 Q -112 -240 -96 -186" stroke="${C.purple}" stroke-width="34" fill="none" stroke-linecap="round"/>
  <path d="M -88 -300 Q -100 -220 -92 -150 L 92 -150 Q 100 -220 88 -300 Q 0 -330 -88 -300 Z" fill="${C.purple}"/>
  <path d="M -76 -430 Q -88 -320 -86 -262 Q 0 -232 86 -262 Q 88 -320 76 -430 A 76 76 0 0 0 -76 -430 Z" fill="${C.plum}"/>
  <path d="M -60 -300 Q 0 -280 60 -300" stroke="${C.plumD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function svgText(parent, str, x, y, o = {}) {
  const e = S(parent, 'text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', direction: o.dir || 'rtl',
    'font-family': o.font === 'taj' ? 'Tajawal' : 'Cairo', 'font-weight': o.w || 800, 'font-size': o.size || 40, fill: o.c || C.cream });
  e.textContent = str; return e;
}
/** numbered step header (top right) */
function stepHdr(n, title, t, tOut) {
  const num = T(toAr(n), { x: 1712, y: 176, size: 70, w: 900, c: C.navy, bg: C.amber, pad: '0', rad: 70, shadow: '0 10px 26px rgba(0,0,0,.16)',
    css: { width: '124px', height: '124px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: '1' } });
  const ttl = TN(title, { x: 1612, y: 176, size: 60, w: 900, anchor: 'r' });
  num.pop(t, .55); ttl.slide(t + .12, .6, 70, 0); sfx('pop', t, .7);
  if (tOut) [num, ttl].forEach(e => e.k(tOut, { o: 1, x: 0 }).k(tOut + .45, { o: 0, x: 140 }, 'io'));
  return [num, ttl];
}
/** fade nodes out from whatever opacity they have at t */
const outAll = (arr, t, d = .4) => arr.forEach(n => n.k(t, { o: n.val('o', t) }).k(t + d, { o: 0 }, 'io'));
/** talking mouth: alternate two mouth parts between t0 and t1 (keepB: stay on mouth b afterwards) */
function talk(g, t0, t1, rate = 7, a = 'mouthN', b = 'mouthW', keepB = false) {
  const on = t => t >= t0 && t < t1 && Math.floor((t - t0) * rate) % 2 === 0;
  N(part(g, b)).on((t, v) => { v.o = on(t) || (keepB && t >= t1) ? 1 : 0; });
  N(part(g, a)).on((t, v) => { v.o = on(t) || (keepB && t >= t1) ? 0 : 1; });
}

/* -------------------------------------------------------------- S10 · TWO WORLDS */
BUILDERS.push(function s10() {
  const t0 = 246.97, END = seg('s11').start + .05;
  const sc = new Scene('s10', t0, END);
  G(sc.svg, `<rect x="-100" y="-100" width="2120" height="1280" fill="#06090F"/>`);
  const lit = N(S(sc.svg, 'rect', { x: 960, y: -100, width: 1060, height: 1280, fill: '#1F3556' })); lit.k(t0, { o: 0 }).k(251.0, { o: 0 }).k(251.9, { o: 1 }, 'io');
  dust(sc.svg, 16, C.cream, .1, 81);
  const divider = N(S(sc.svg, 'path', { d: 'M 960 -160 V 1240', stroke: C.amber, 'stroke-width': 4 }));
  divider.k(t0, { o: 1 }).k(247.6, { o: .18 }).k(251.0, { o: .18 }).k(251.4, { o: 1 });
  // why is it hard to notice early?
  const q = Words(`فلماذا يصعبُ <b style="color:${C.amber}">اكتشافُ</b> الأمرِ مبكرًا؟`, { y: 210, size: 66, w: 900 }, 0, [248.1, 248.8, 249.1, 249.7, 250.0], 'up');
  q.k(250.55, { o: 1 }).k(250.95, { o: 0 });
  // Adam stands on the line between two worlds (a silhouette until the light comes on)
  const ad = place(sc.svg, adam('stand'), 960, 935, .85);
  ad.k(t0, { o: 0 }).k(248.2, { o: 0 }).k(248.9, { o: .3 }).k(251.1, { o: .3 }).k(251.6, { o: 1 }, 'o');
  NP(ad.g, 'eyes').blinks([], 3.8, .1); NP(ad.g, 'body').breathe(.01, 3.4); sfx('whoosh', 251.1, .6);
  const shade = N(S(sc.svg, 'rect', { x: 862, y: 470, width: 98, height: 480, fill: '#06090F' })); shade.k(t0, { o: 0 }).k(251.4, { o: 0 }).k(251.9, { o: .5 });
  const mag = Icon(sc.svg, 'search', 300, 560, 150, C.fog, null, 7);
  mag.k(t0, { o: 0 }).k(248.5, { o: 0, x: 0 }).k(248.8, { o: .85 }).k(250.4, { x: 1320 / 1.25 }, 'sine').k(250.7, { o: 0 }); sfx('swipe', 248.7, .4);
  const hR = T('عالَمٌ نراه', { x: 1440, y: 190, size: 58, w: 900 }); hR.up(254.8, .6, 16);
  const hL = T('عالَمٌ لا نراه', { x: 480, y: 190, size: 58, w: 900, c: C.mist }); hL.up(257.8, .6, 16);
  const vis = [['house', 'البيت', 1300, 410, 256.3], ['school', 'المدرسة', 1610, 410, 256.65]];
  const inv = [['phone', 'الهاتف', 650, 410, 259.65], ['group', 'المجموعات', 320, 410, 260.25], ['chat', 'الرسائل', 485, 635, 261.05]];
  const items = [...vis, ...inv].map(([ic, l, x, y, t], i) => {
    const dark = i >= 2;
    const n = Icon(sc.svg, ic, x, y, 130, dark ? C.fog : C.cream, dark ? { fill: '#121C2C', stroke: '#34507A', r: 72 } : { fill: '#2A4A75', stroke: C.fog, r: 72 });
    n.pop(t, .5); const lb = T(l, { x, y: y + 112, size: 38, w: 800, c: dark ? C.mist : C.cream }); lb.up(t + .1, .5, 12); sfx('pop', t, .55); return [n, lb]; });
  // its own language: words that mean something else
  const card = S(sc.svg, 'g'); const cardN = N(card);
  G(card, `<rect x="270" y="815" width="430" height="110" rx="24" fill="#111A28" stroke="#34507A" stroke-width="4"/>`);
  [`<circle cx="330" cy="870" r="18"/>`, `<path d="M 385 888 L 405 852 L 425 888 Z"/>`, `<path d="M 485 850 l 6 13 l 14 2 l -10 10 l 3 14 l -13 -7 l -13 7 l 3 -14 l -10 -10 l 14 -2 z"/>`,
    `<path d="M 560 850 L 580 870 L 560 890 L 540 870 Z"/>`, `<rect x="612" y="854" width="34" height="32" rx="8"/>`].forEach((m, i) => {
    const n = N(G(card, m)), tf = 264.45 + i * .06;
    n.k(t0, { fill: C.fog }).k(tf, { sy: 1, fill: C.fog }).k(tf + .15, { sy: 0 }).k(tf + .17, { fill: C.coral }).k(tf + .33, { sy: 1 }); });
  cardN.k(t0, { o: 0 }).pop(262.2, .5); sfx('pop', 262.2, .5); sfx('swipe', 264.45, .5);
  const lang = T('لغةٌ خاصّة', { x: 485, y: 975, size: 36, w: 700, c: C.mist, font: 'taj' }); lang.up(262.4, .5, 12); lang.k(264.3, { o: 1 }).k(264.5, { o: 0 });
  const mean = T(`كلماتٌ… <span style="color:${C.coral}">بمعانٍ أخرى</span>`, { x: 485, y: 975, size: 36, w: 700, c: C.mist, font: 'taj' }); mean.up(264.5, .5, 12);
  outAll([cardN, mean], 266.35, .35);
  const unk = [330, 485, 640].map((x, i) => { const g = place(sc.svg, `<circle cx="0" cy="0" r="46" fill="#121C2C" stroke="${C.mist}" stroke-width="4" stroke-dasharray="8 7"/>
      <path d="M -12 -10 a 12 12 0 1 1 17 11 c-4 2 -5 4 -5 8 M 0 18 v 1" stroke="${C.mist}" stroke-width="6" fill="none" stroke-linecap="round"/>`, x, 868, 1);
    g.pop(266.7 + i * .18, .45); sfx('pop', 266.7 + i * .18, .4); return g; });
  const unkL = T('أصدقاءُ لا نعرفُهم', { x: 485, y: 975, size: 36, w: 700, c: C.mist, font: 'taj' }); unkL.up(266.9, .5, 12);
  // fear of punishment outweighs fear of the mistake
  const tS = 268.75;
  outAll([lit, divider, ad, shade, hR, hL, ...items.flat(), ...unk, unkL], tS, .4);
  const sG = S(sc.svg, 'g'), sN = N(sG); sN.k(t0, { o: 0, y: 40 }).k(tS + .2, { o: 0, y: 40 }).k(tS + .7, { o: 1, y: 0 }, 'o');
  const SX = 960, SY = 400, HALF = 340;
  G(sG, `<path d="M ${SX} ${SY} V 860 M ${SX - 130} 868 H ${SX + 130}" stroke="${C.fog}" stroke-width="14" stroke-linecap="round"/>`);
  const beam = S(sG, 'path', { d: `M ${SX - HALF} ${SY} H ${SX + HALF}`, stroke: C.fog, 'stroke-width': 12, 'stroke-linecap': 'round' });
  const pan = (inner, lab, col) => { const g = S(sG, 'g');
    G(g, `<path d="M -120 0 L 0 -190 L 120 0" stroke="${C.mist}" stroke-width="4" fill="none"/><path d="M -140 0 H 140 Q 118 64 0 64 Q -118 64 -140 0 Z" fill="${C.steel}"/>${inner}`);
    svgText(g, lab, 0, 118, { size: 40, c: col }); return g; };
  const panR = pan(`<g transform="translate(-62,-132)">${icon('gavel', C.coral, 9)}</g>`, 'الخوفُ من العقاب', C.coral);
  const panL = pan(`<g transform="translate(-36,-84) scale(.6)">${icon('alert', C.amber, 11)}</g>`, 'الخوفُ من الخطأ', C.fog);
  S(sG, 'circle', { cx: SX, cy: SY, r: 17, fill: C.amber });
  const tilt = t => Ease.back(clamp((t - 270.55) / .8)) * 13 + (t > 271.4 ? Math.sin((t - 271.4) * 3) * .6 : 0);
  N(beam, { origin: [SX, SY] }).on((t, v) => { const deg = tilt(t), th = deg * Math.PI / 180; v.r = deg;
    const cx = Math.cos(th) * HALF, cy = Math.sin(th) * HALF;
    panR.setAttribute('transform', `translate(${(SX + cx).toFixed(1)},${(SY + cy + 190).toFixed(1)})`);
    panL.setAttribute('transform', `translate(${(SX - cx).toFixed(1)},${(SY - cy + 190).toFixed(1)})`); });
  sfx('thud', 270.7, .7);
  // hides → denies → drifts away (parents in the foreground, the son receding)
  sN.k(272.45, { o: 1 }).k(272.85, { o: 0 }, 'io');
  const pm = place(sc.svg, momFlat(), 1560, 1100, 2.3), pd = place(sc.svg, dadFlat(), 1775, 1100, 2.5);
  pm.slide(272.6, .8, 0, 90, 'back'); pd.slide(272.75, .8, 0, 90, 'back'); pm.breathe(.01, 3); pd.breathe(.01, 3.3, .4);
  const kid = place(sc.svg, adam('stand'), 1290, 930, .68, { anchor: 'center bottom' }), KK = 1 / .68;
  const fallH = T('حين يقعُ في الخطأ…', { y: 205, size: 56, w: 800, c: C.fog, font: 'taj' }); fallH.up(272.85, .6, 16);
  kid.k(t0, { o: 0 }).k(272.7, { o: 0 }).k(273.1, { o: 1 });
  kid.k(275.7, { x: 0, y: 0, s: 1 }).k(276.5, { x: (990 - 1290) * KK, y: -18 * KK, s: .84 }, 'io')
     .k(278.1, { x: (990 - 1290) * KK, y: -18 * KK, s: .84, o: 1 }).k(279.0, { x: (590 - 1290) * KK, y: -34 * KK, s: .68, o: .55 }, 'io');
  kid.on((t, v) => { if ((t > 275.7 && t < 276.5) || (t > 278.1 && t < 279.0)) v.y += -Math.abs(Math.sin(t * 14)) * 10; });
  NP(kid.g, 'eyes').blinks([], 3.5, .7);
  NP(kid.g, 'mouthN').k(274.0, { o: 1 }).k(274.2, { o: 0 }); NP(kid.g, 'mouthW').k(274.0, { o: 0 }).k(274.2, { o: 1 });
  const gap = S(sc.svg, 'path', { stroke: C.mist, 'stroke-width': 4, 'stroke-dasharray': '12 10', fill: 'none', 'stroke-linecap': 'round' });
  const gapN = N(gap); gapN.k(t0, { o: 0 }).k(273.2, { o: 0 }).k(273.6, { o: .8 });
  gapN.on(t => { const x = 1290 + kid.val('x', t) * .68, y = 930 + kid.val('y', t) * .68;
    gap.setAttribute('d', `M 1440 945 L ${(x + 70).toFixed(1)} ${(y - 8).toFixed(1)}`); });
  const steps = [['lock', 'يُخفي', 1290, 273.95], ['cross', 'يُنكر', 990, 275.85], ['road', 'يبتعد', 590, 278.3]].map(([ic, l, x, t]) => {
    const c = T(`<div style="display:flex;align-items:center;gap:14px">${svgI(ic, C.navy, 42, 11)}<span>${l}</span></div>`, { x, y: 400, size: 50, w: 900, c: C.navy, bg: C.amber, pad: '8px 28px', rad: 40 });
    c.pop(t, .5); sfx('pop', t, .7); return c; });
  steps[0].k(275.85, { o: 1 }).k(276.25, { o: .45 }); steps[1].k(278.3, { o: 1 }).k(278.7, { o: .45 });
  // home was meant to be a refuge
  const tH = 279.5;
  outAll([pm, pd, kid, gapN, fallH, ...steps], tH, .45);
  const gid = uid('hg');
  G(sc.svg, `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="${C.amber}" stop-opacity=".55"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient></defs>`);
  const glow = N(S(sc.svg, 'circle', { cx: 960, cy: 520, r: 330, fill: `url(#${gid})` })); glow.k(t0, { o: 0 }).k(282.7, { o: 0 }).k(283.4, { o: 1 }, 'o').k(284.3, { o: 1 }).k(285.2, { o: 0 }, 'io');
  const house = Icon(sc.svg, 'house', 960, 500, 420, C.fog, null, 6); house.draw(tH + .2, 1.1);
  const hT = Words(`وهكذا يتحوّلُ <b style="color:${C.amber}">البيت</b>…`, { y: 170, size: 58, w: 800, c: C.fog }, 0, [279.6, 280.15, 280.7], 'up');
  hT.k(284.0, { o: 1 }).k(284.4, { o: .4 });
  const refuge = T('ملجأ', { y: 845, size: 78, w: 900, c: C.amber }); refuge.blurIn(283.0, .6, 12); sfx('chime', 283.1, .5);
  refuge.k(284.2, { o: 1 }).k(284.55, { o: 0 });
  const silence = place(sc.svg, `<rect x="-70" y="-44" width="140" height="88" rx="30" fill="#1E3352" stroke="${C.mist}" stroke-width="4"/>
     <circle cx="-34" cy="0" r="9" fill="${C.mist}"/><circle cx="0" cy="0" r="9" fill="${C.mist}"/><circle cx="34" cy="0" r="9" fill="${C.mist}"/>`, 960, 575, 1);
  silence.pop(285.9, .5);
  Words('مكانٌ يخافُ فيه أن يتكلّم', { y: 845, size: 64, w: 800, c: C.fog }, 0, [284.5, 285.0, 285.3, 286.1, 286.3], 'blur');
  sc.camera.k(t0, focus(1, 960, 540)).k(268.6, focus(1.03, 960, 560), 'sine').k(tS + .3, focus(1, 960, 540), 'io')
    .k(tH, focus(1, 960, 540)).k(END, focus(1.12, 960, 520), 'sine');
  fadeScene(sc, 0, 0, END - 1.1, 1.0);
});

/* -------------------------------------------------------------- S11 · THE REVEAL */
BUILDERS.push(function s11() {
  const t0 = seg('s11').start - .25, END = seg('s12').start + .1;
  const sc = new Scene('s11', t0, END);
  const room = G(sc.svg, setBedroom(sc.svg, 1));
  const dw = S(room, 'rect', { x: 176, y: 266, width: 268, height: 564, fill: '#F2C98A' }); room.insertBefore(dw, part(room, 'door'));
  N(part(room, 'door'), { anchor: 'left center' }).k(t0, { sx: 1 }).k(290.75, { sx: 1 }).k(291.35, { sx: .16 }, 'io'); sfx('door', 290.8, .6);
  N(part(room, 'doorlight')).k(t0, { o: 0 }).k(290.75, { o: 0 }).k(291.0, { o: .9 });
  const lampG = uid('lg'), faceG = uid('fg');
  G(sc.svg, `<defs><radialGradient id="${lampG}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".45"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${faceG}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".5"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="1565" cy="560" r="420" fill="url(#${lampG})"/>`);
  G(sc.svg, setBedBack(1));
  const glow = N(S(sc.svg, 'circle', { cx: 960, cy: 560, r: 330, fill: `url(#${faceG})` })); glow.k(t0, { o: 0 }).k(296.6, { o: 0 }).k(297.6, { o: .85 }, 'o');
  const mom = place(sc.svg, motherStand(), 310, 885, .92, { anchor: 'center bottom' });
  const ad = place(sc.svg, adam('sit'), 1100, 872, 1);
  G(sc.svg, setBedFront(1));
  G(sc.svg, `<path d="M 1520 640 L 1540 560 L 1590 560 L 1610 640 Z" fill="#F2D9A6"/><rect x="1556" y="640" width="18" height="10" fill="#8A6A4A"/>`);
  dust(sc.svg, 14, C.gold, .12, 91);
  NP(ad.g, 'screen').k(t0, { o: .25 });
  const adEyes = NP(ad.g, 'eyes'); adEyes.blinks([], 3.6, .3); NP(ad.g, 'body').breathe(.01, 3.5);
  NP(mom.g, 'eyes').blinks([], 4.2, .8); NP(mom.g, 'body').breathe(.01, 3.8);
  // she comes in — no shouting, no searching the phone — and sits beside him
  const KM = 1 / .92;
  mom.k(t0, { o: 0 }).k(291.0, { o: 0, x: -70 * KM }).k(291.6, { o: 1, x: 0 }, 'o');
  mom.k(295.2, { x: 0, y: 0, s: 1 }).k(296.3, { x: (820 - 310) * KM, y: (800 - 885) * KM, s: 1.06 }, 'io');
  mom.on((t, v) => { if ((t > 291.0 && t < 291.6) || (t > 295.2 && t < 296.2)) v.y += -Math.abs(Math.sin(t * 12)) * 9; });
  const mg = Icon(sc.svg, 'mega', 330, 250, 120, C.coral, BADGE.neg); mg.pop(292.1, .45); sfx('pop', 292.1, .5);
  const mgx = crossAt(sc.svg, 330, 250, 150, 292.5);
  const sr = Icon(sc.svg, 'search', 1100, 235, 120, C.coral, BADGE.neg); sr.pop(293.4, .45); sfx('pop', 293.4, .5);
  const srx = crossAt(sc.svg, 1100, 235, 150, 293.85);
  outAll([mg, mgx, sr, srx], 295.0, .4);
  // one question
  const ask = bubble('ما أكثرُ شيءٍ أتعبك هذا الأسبوع؟', 800, 215, { size: 44, font: 'taj' }); ask.pop(298.85, .55); sfx('pop', 298.85, .6);
  talk(mom.g, 298.9, 301.2, 7, 'mouthN', 'mouthS', true);
  ask.k(301.5, { o: 1 }).k(301.85, { o: 0 });
  // a long silence… then he talks
  const dots = place(sc.svg, `<rect x="-80" y="-46" width="160" height="92" rx="32" fill="${C.cream}"/>
      <circle class="d0" cx="-36" cy="0" r="10" fill="${C.navy}"/><circle class="d1" cx="0" cy="0" r="10" fill="${C.navy}"/><circle class="d2" cx="36" cy="0" r="10" fill="${C.navy}"/>`, 1200, 290, 1);
  dots.pop(301.85, .45); [0, 1, 2].forEach(i => N(dots.g.querySelector('.d' + i)).k(t0, { o: 0 }).k(302.05 + i * .35, { o: 0 }).k(302.2 + i * .35, { o: 1 }));
  sfx('tick', 302.0, .35); sfx('tick', 302.7, .3);
  dots.k(303.0, { o: 1 }).k(303.3, { o: 0 });
  adEyes.k(302.9, { x: 0 }).k(303.2, { x: -5 });
  talk(ad.g, 303.1, 304.3, 6);
  const waves = N(G(sc.svg, `<path d="M 1022 448 q -14 20 0 40 M 1002 436 q -22 32 0 64" stroke="${C.cream}" stroke-width="5" fill="none" stroke-linecap="round"/>`));
  waves.on((t, v) => { v.o = t > 303.1 && t < 304.4 ? .5 + .4 * Math.sin(t * 18) : 0; });
  // flashback: the 2 a.m. message came from a classmate
  const top = sc.topLayer(), tt = textTop(sc), cid = uid('fb');
  const fb = G(top, `<defs><clipPath id="${cid}"><circle cx="470" cy="330" r="205"/></clipPath></defs><g clip-path="url(#${cid})" class="in"></g>
     <circle cx="470" cy="330" r="205" fill="none" stroke="${C.amber}" stroke-width="6"/>`);
  const fbIn = fb.querySelector('.in');
  G(fbIn, `<rect x="250" y="110" width="440" height="440" fill="#14233A"/>`);
  const fA = S(fbIn, 'g');
  G(fA, `<rect x="296" y="236" width="352" height="124" rx="22" fill="#1C2C46" stroke="${C.amber}" stroke-width="3"/>
     <circle cx="612" cy="298" r="24" fill="#3B3047"/><path d="M 594 314 Q 612 292 630 314" fill="#1A1422"/>`);
  svgText(fA, 'جرِّبْ… لن يحدثَ شيء', 445, 298, { size: 28 });
  svgText(fA, '02:00', 470, 440, { size: 56, c: '#FF7A45', dir: 'ltr', w: 700 });
  const fB = S(fbIn, 'g');
  G(fB, `<rect x="250" y="110" width="440" height="440" fill="#1D3050"/>
     <rect x="420" y="150" width="220" height="96" rx="10" fill="#2A3F63"/><path d="M 440 178 h 130 M 440 206 h 96" stroke="${C.mist}" stroke-width="6" stroke-linecap="round"/>
     <g transform="translate(360,470) scale(.42)">${adamTorso()}${adamHead()}</g>
     <g transform="translate(575,470) scale(.36)">${hooded('#3B3047')}</g>
     <rect x="250" y="440" width="440" height="130" fill="#14233A"/>
     <rect x="282" y="430" width="170" height="20" rx="6" fill="#6B5642"/><rect x="492" y="430" width="170" height="20" rx="6" fill="#6B5642"/>`);
  svgText(fB, 'زميلٌ… يجلسُ بجواره', 470, 478, { size: 27 });
  const fbN = N(fb); fbN.k(t0, { o: 0, s: .3 }).k(304.2, { o: 0, s: .3 }).k(304.47, { o: 1 }, 'o').k(304.8, { s: 1.2 }, 'back'); sfx('whoosh', 304.15, .6); sfx('notif', 304.6, .5);
  N(fA).k(t0, { o: 1 }).k(306.7, { o: 1 }).k(307.0, { o: 0 }); N(fB).k(t0, { o: 0 }).k(306.7, { o: 0 }).k(307.0, { o: 1 }); sfx('swipe', 306.75, .4);
  fbN.k(309.35, { o: 1, s: 1.2 }).k(309.75, { o: 0, s: .7 }, 'i');
  // the dominoes start to fall… and her hand stops the third
  const dim = N(S(top, 'rect', { x: -100, y: -100, width: 2120, height: 1280, fill: '#0B1424' }));
  dim.k(t0, { o: 0 }).k(309.5, { o: 0 }).k(310.0, { o: .86 }).k(324.5, { o: .86 }).k(325.0, { o: 0 });
  const DB = 800, DX = [1220, 1000, 780];
  const dTiles = DX.map((x, i) => {
    const g = G(top, `<rect x="${x - 40}" y="${DB - 230}" width="80" height="230" rx="12" fill="${C.cream}" stroke="#0A1322" stroke-width="4"/>
      <rect x="${x - 28}" y="${DB - 118}" width="56" height="5" rx="2" fill="#BDB29C"/><circle cx="${x}" cy="${DB - 172}" r="8" fill="${C.navy}"/><circle cx="${x}" cy="${DB - 58}" r="8" fill="${C.navy}"/>`);
    const n = N(g, { origin: [x - 40, DB] });
    n.k(t0, { o: 0, sy: 0 }).k(309.75 + i * .15, { o: 0, sy: 0 }).k(309.8 + i * .15, { o: 1 }).k(310.15 + i * .15, { sy: 1 }, 'back'); return n; });
  const dFloor = N(S(top, 'rect', { x: 560, y: DB, width: 800, height: 6, rx: 3, fill: '#34507A' })); dFloor.k(t0, { o: 0 }).k(309.7, { o: 0 }).k(310.0, { o: 1 });
  dTiles[0].k(310.55, { r: 0 }).k(310.85, { r: -38 }, 'i').k(311.3, { r: -38 }).k(311.6, { r: -62 }, 'i');
  dTiles[1].k(311.3, { r: 0 }).k(311.6, { r: -38 }, 'i');
  dTiles[2].k(312.55, { r: 0 }).k(313.15, { r: -13 }, 'i').k(313.4, { r: -10 }, 'o').k(313.9, { r: -5 }, 'io');
  sfx('clack', 310.85, .8); sfx('clack', 311.6, .8);
  const hand = place(top, `<path d="M -620 -26 L -46 -30 Q -30 0 -46 34 L -620 30 Z" fill="${C.purple}"/><path d="M -60 -34 Q -40 0 -60 38" stroke="#3F3554" stroke-width="8" fill="none"/>
     <ellipse cx="-4" cy="2" rx="44" ry="36" fill="${C.skinM}"/><path d="M 22 -24 q 22 6 20 22 M 26 0 q 22 4 18 20" stroke="${C.skinMD}" stroke-width="5" fill="none" stroke-linecap="round"/>`, 664, DB - 203, 1);
  hand.k(t0, { o: 0 }).k(312.85, { o: 0, x: -700 }).k(312.9, { o: 1 }).k(313.2, { x: 0 }, 'o5').k(313.4, { x: 4 }, 'o').k(313.9, { x: 16 }, 'io');
  sfx('whoosh', 312.85, .6); sfx('thud', 313.2, .45);
  const dl = [['مرة', 1220, 310.3], ['مرةً أخرى', 1000, 311.0], ['عادة؟', 780, 313.9]].map(([l, x, t], i) => {
    const n = T(l, { x, y: DB + 62, size: 40, w: 800, c: i === 2 ? C.mist : C.amber, parent: tt }); n.up(t, .5, 12); return n; });
  outAll([...dTiles, dFloor, hand, ...dl], 314.85, .4);
  // what did not save him — and what did
  const sch = Icon(top, 'school', 1250, 470, 160, C.gold, BADGE.gold); sch.pop(315.15, .5); sfx('pop', 315.15, .6);
  const schL = T('المدرسةُ الغالية', { x: 1250, y: 620, size: 42, w: 800, c: C.gold, parent: tt }); schL.up(315.3, .5, 12);
  const pf = place(top, `<rect x="-62" y="-78" width="124" height="156" rx="10" fill="#2C4A72" stroke="${C.gold}" stroke-width="8"/>
     <g transform="translate(0,128) scale(.32)">${adamTorso()}${adamHead()}</g>`, 670, 470, 1.2);
  pf.pop(317.25, .5); sfx('pop', 317.25, .6);
  const pfL = T('المظهرُ الحسن', { x: 670, y: 620, size: 42, w: 800, c: C.gold, parent: tt }); pfL.up(317.4, .5, 12);
  const sx1 = crossAt(top, 1250, 470, 210, 316.1), sx2 = crossAt(top, 670, 470, 230, 318.0);
  [sch, schL].forEach(n => n.k(316.1, { o: 1 }).k(316.5, { o: .45 })); [pf, pfL].forEach(n => n.k(318.0, { o: 1 }).k(318.4, { o: .45 }));
  outAll([sch, schL, pf, pfL, sx1, sx2], 318.75, .35);
  const save = bubble(`سؤالٌ واحد… <span style="color:${C.coral}">في الوقتِ المناسب</span>`, 960, 430, { size: 62, pad: '22px 50px', rad: 44, tail: 'none', parent: tt });
  save.pop(319.05, .6, .4); sfx('chime', 319.1, .7);
  const clk = place(top, `<circle cx="0" cy="0" r="74" fill="#2A2410" stroke="${C.gold}" stroke-width="5"/><circle cx="0" cy="0" r="50" fill="none" stroke="${C.amber}" stroke-width="7"/>
     <path d="M 0 0 L 14 8" stroke="${C.amber}" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="0" r="6" fill="${C.amber}"/>`, 960, 650, 1);
  clk.pop(320.85, .5); sfx('tick', 320.9, .4);
  const clkH = N(G(top, `<path d="M 960 650 L 960 612" stroke="${C.amber}" stroke-width="7" stroke-linecap="round"/>`), { origin: [960, 650] });
  clkH.k(t0, { o: 0, r: 0 }).k(320.95, { o: 0 }).k(321.1, { o: 1 }).k(324.4, { r: 300 }, 'io');
  const other = bubble('جرِّبْ…', 390, 790, { size: 40, bg: C.coral, c: C.cream, tail: 'l', parent: tt });
  const hd = place(top, hooded('#3B3047'), 345, 1010, .3);
  other.pop(322.4, .45); hd.k(t0, { o: 0 }).k(322.3, { o: 0 }).k(322.6, { o: .9 });
  [other, hd].forEach(n => n.k(323.3, { o: n === hd ? .9 : 1, y: 0 }).k(324.1, { o: 0, y: -40 }, 'io'));
  other.k(323.3, { blur: 0 }).k(324.1, { blur: 12 }); sfx('swipe', 323.3, .4);
  outAll([save, clk, clkH], 324.5, .45);
  // the right path — calmly, with a specialist
  const pathG = S(top, 'g'); N(pathG).k(t0, { o: 0 }).k(324.6, { o: 0 }).k(325.1, { o: 1 });
  bgGrad(pathG, '#1D3A5C', '#0B1626', false);
  const sun = uid('sun');
  G(pathG, `<defs><radialGradient id="${sun}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".8"/><stop offset=".45" stop-color="${C.amber}" stop-opacity=".25"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs>
     <circle cx="960" cy="560" r="460" fill="url(#${sun})"/><circle cx="960" cy="560" r="70" fill="${C.cream}" opacity=".85"/>
     <rect x="-100" y="560" width="2120" height="620" fill="#132438"/>
     <path d="M 600 1080 L 944 560 L 976 560 L 1320 1080 Z" fill="#1B3048"/>`);
  const edges = G(pathG, `<path pathLength="1" d="M 600 1080 L 944 560" stroke="${C.teal}" stroke-width="7" fill="none"/><path pathLength="1" d="M 1320 1080 L 976 560" stroke="${C.teal}" stroke-width="7" fill="none"/>`);
  N(edges).draw(325.05, 1.3, 'o');
  const walkU = t => clamp((t - 325.4) / (END - 325.4));
  const walker = (mk, x0, s0) => { const n = place(pathG, mk, 0, 0, 1, { anchor: 'center bottom' });
    n.on((t, v) => { const k = 1 - Ease.sine(walkU(t)) * .62;
      v.s = s0 * k; v.x = 960 + (x0 - 960) * k; v.y = 560 + (1060 - 560) * k - Math.abs(Math.sin(t * 6.5)) * 6 * k; v.o *= clamp((t - 325.3) / .4); });
    return n; };
  walker(adamBack(), 880, .5); walker(motherBack(), 1050, .6);
  const doc = Icon(pathG, 'doctor', 1330, 760, 120, C.tealD, BADGE.pos); doc.pop(328.9, .5); sfx('pop', 328.9, .6);
  const docL = T('مختصّ', { x: 1330, y: 870, size: 40, w: 800, c: C.teal, parent: tt }); docL.up(329.05, .5, 12);
  Words(`بدأ الطريقُ <b style="color:${C.teal}">الصحيح</b>`, { y: 190, size: 70, w: 900, parent: tt }, 0, [325.65, 326.05, 326.45], 'up');
  T('بهدوء… وبمساعدةِ مختص', { y: 290, size: 48, w: 700, c: C.fog, font: 'taj', parent: tt }).up(327.25, .6, 14);
  sc.camera.k(t0, focus(1, 960, 540)).k(296.0, focus(1.02, 960, 560), 'sine').k(303.6, focus(1.14, 980, 520), 'sine')
    .k(309.6, focus(1, 960, 540), 'io').k(324.6, focus(1, 960, 540)).k(END, focus(1.05, 960, 600), 'sine');
  fadeScene(sc, t0, .6, 0, 0);
  // opening card: the lock opens
  const op = S(top, 'g'), opN = N(op);
  G(op, `<rect x="-100" y="-100" width="2120" height="1280" fill="#0A121E"/>
     <rect x="865" y="390" width="190" height="160" rx="24" fill="${C.gold}"/><circle cx="960" cy="456" r="17" fill="${C.navy}"/><rect x="954" y="460" width="12" height="40" rx="6" fill="${C.navy}"/>`);
  const shk = N(G(op, `<path d="M 902 390 V 330 a 58 58 0 0 1 116 0 V 390" stroke="${C.gold}" stroke-width="26" fill="none"/>`), { origin: [1018, 390] });
  shk.k(t0, { y: 0, r: 0 }).k(289.55, { y: 0, r: 0 }).k(289.9, { y: -26, r: 28 }, 'back'); sfx('unlock', 289.55, .9);
  const qq = Words(`فماذا حدثَ <b style="color:${C.amber}">لآدم</b>؟`, { y: 700, size: 76, w: 900, parent: tt }, 0, [288.9, 289.35, 289.7], 'up');
  opN.k(t0, { o: 1 }).k(290.35, { o: 1 }).k(290.95, { o: 0 }, 'io'); qq.k(290.25, { o: 1 }).k(290.8, { o: 0 });
});

/* -------------------------------------------------------------- S12 · STEPS 1–2 */
BUILDERS.push(function s12() {
  const t0 = seg('s12').start - .45, END = seg('s13').start + .1;
  const sc = new Scene('s12', t0, END);
  bgGrad(sc.svg, '#F8F2E7', '#E9DECA', true); dotGrid(sc.svg, C.navy, .06);
  sc.node.circAt = '50% 50%'; sc.node.k(t0, { circ: 0 }).k(t0 + .75, { circ: 80 }, 'io'); sfx('whoosh', t0, .8);
  sc.node.k(END - .45, { x: 0, o: 1 }).k(END, { x: 240, o: 0 }, 'i');
  const ttl = Words(`إذن… ماذا تفعلُ <b style="color:${C.coral}">أنتَ</b> عمليًّا؟`, { y: 470, size: 88, w: 900, c: C.navy, shadow: false }, 0, [331.4, 332.3, 332.55, 333.05, 333.25], 'up');
  ttl.k(334.0, { o: 1, y: 0 }).k(334.4, { o: 0, y: -60 }, 'io');
  // 1 · talk, don't interrogate
  stepHdr(1, 'تحدَّثْ… ولا تُحقِّقْ', 334.4, 348.35);
  const talkI = Icon(sc.svg, 'chat', 1240, 470, 150, C.tealD, BADGE.pos); talkI.pop(335.4, .55); sfx('pop', 335.4, .6);
  const tk = Icon(sc.svg, 'check', 1335, 385, 62, '#FFFFFF', { fill: C.teal, r: 70 }, 16); tk.pop(335.8, .4); sfx('ding', 335.8, .5);
  const invI = Icon(sc.svg, 'search', 680, 470, 150, C.coral, BADGE.neg); invI.pop(336.3, .55); const ix = crossAt(sc.svg, 680, 470, 200, 336.7);
  const lt = TN('حوار', { x: 1240, y: 610, size: 46, w: 800, c: C.tealD }); lt.up(335.6, .5, 12);
  const li = TN('تحقيق', { x: 680, y: 610, size: 46, w: 800, c: C.coral }); li.up(336.5, .5, 12);
  const chipO = { size: 40, w: 800, c: C.navy, bg: '#FFFFFF', pad: '10px 32px', rad: 40, border: `3px solid ${C.teal}`, shadow: false, css: { boxShadow: '0 10px 24px rgba(14,26,43,.10)' } };
  const qs = [['كيف كان يومُك؟', 1490, 337.7], ['مَن أصدقاؤك؟', 1090, 339.4], ['ما الذي أتعبك… وما الذي أسعدك؟', 560, 340.7]]
    .map(([s, x, t]) => { const c = T(s, Object.assign({ x, y: 800 }, chipO)); c.pop(t, .5); sfx('pop', t, .5); return c; });
  outAll([talkI, tk, invI, ix, lt, li, ...qs], 343.0, .4);
  const hz = Icon(sc.svg, 'house', 1260, 500, 250, C.tealD, null, 6); hz.draw(343.25, .7);
  const earIn = Icon(sc.svg, 'ear', 1260, 540, 100, C.teal, null, 9); earIn.pop(344.6, .5); sfx('chime', 344.7, .5);
  const l1 = TN('يجدُ مَن يسمعُه في البيت', { x: 1260, y: 740, size: 46, w: 800, c: C.tealD }); l1.up(344.0, .5, 14);
  const rd = Icon(sc.svg, 'road', 660, 500, 230, C.mist, null, 7); rd.draw(346.2, .6);
  const earOut = Icon(sc.svg, 'ear', 660, 500, 100, C.mist, null, 9); earOut.pop(346.6, .5); const ox = crossAt(sc.svg, 660, 500, 230, 347.3);
  const l2 = TN('فلا يبحثُ عنه في الخارج', { x: 660, y: 740, size: 46, w: 800, c: C.coral }); l2.up(346.9, .5, 14);
  outAll([hz, earIn, l1, rd, earOut, ox, l2], 348.3, .4);
  // 2 · notice the pattern, not the details
  stepHdr(2, 'لاحِظِ النمطَ… لا التفاصيل', 348.85);
  const trendD = 'M 1560 720 C 1380 720 1300 680 1160 650 S 900 560 760 480 S 520 390 380 370';
  const trend = G(sc.svg, `<path pathLength="1" d="${trendD}" stroke="${C.tealD}" stroke-width="10" fill="none" stroke-linecap="round"/>`);
  const trN = N(trend); trN.draw(349.9, 1.0, 'io'); sfx('swipe', 349.95, .4);
  const trL = TN('النمط', { x: 380, y: 300, size: 52, w: 900, c: C.tealD }); trL.up(350.4, .5, 12);
  const det = [[1450, 742], [1330, 690], [1205, 684], [1070, 628], [930, 566], [800, 520], [650, 446], [520, 420]].map(([x, y], i) => {
    const n = place(sc.svg, `<circle r="9" fill="${C.coral}"/>`, x + (i % 2 ? 14 : -12), y + (i % 3 ? -16 : 18), 1); n.pop(351.2 + i * .04, .3); return n; });
  const dm = Icon(sc.svg, 'search', 1090, 650, 150, C.coral, BADGE.neg); dm.pop(351.25, .45); sfx('pop', 351.25, .5);
  const dmx = crossAt(sc.svg, 1090, 650, 190, 351.85);
  const dmL = TN('ملاحقةُ التفاصيل', { x: 1090, y: 800, size: 44, w: 800, c: C.coral }); dmL.up(351.4, .45, 12);
  outAll([trN, trL, ...det, dm, dmx, dmL], 352.75, .35);
  const tiles = [['moon', 'النوم', 353.2], ['plate', 'الشهية', 354.4], ['school', 'الدراسة', 355.5], ['wallet', 'الإنفاق', 356.6], ['group', 'الأصدقاء', 357.8], ['mask', 'المزاج', 358.9]]
    .map(([ic, lab, t], i) => { const x = [1440, 960, 480][i % 3], y = i < 3 ? 455 : 725;
      const n = T(`<div style="width:340px;height:210px;border-radius:28px;background:#fff;box-shadow:0 14px 34px rgba(14,26,43,.12);border:5px solid currentColor;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">
          ${svgI(ic, C.navy, 72, 8)}<div style="font:800 42px Cairo;color:${C.navy}">${lab}</div>
          <svg width="200" height="30" viewBox="0 0 200 30"><path d="M 0 24 L 40 22 L 80 25 L 110 23 L 130 7 L 160 9 L 200 5" stroke="${C.mist}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
        { x, y, shadow: false, c: 'inherit' });
      n.k(t0, { col: '#FFFFFF' }).pop(t, .5); sfx('pop', t, .55); return n; });
  const one = TN('علامةٌ واحدة… قد لا تعني شيئًا', { y: 960, size: 46, w: 700, c: C.mist, font: 'taj' }); one.up(360.3, .5, 14);
  tiles.forEach((n, i) => { if (i === 0) n.k(360.1, { col: '#FFFFFF', s: 1 }).k(360.4, { col: C.amber, s: 1.06 }, 'o').k(362.6, { col: C.amber, s: 1.06 }).k(362.9, { s: 1 });
    else n.k(360.1, { o: 1 }).k(360.4, { o: .3 }).k(362.75, { o: .3 }).k(363.0 + i * .15, { o: 1 }); });
  tiles.forEach((n, i) => n.k(362.85 + i * .15, { col: i ? '#FFFFFF' : C.amber }).k(363.05 + i * .15, { col: C.coral }));
  [0, 1, 2, 3, 4, 5].forEach(i => sfx('click', 362.9 + i * .15, .45));
  one.k(362.6, { o: 1 }).k(362.85, { o: 0 });
  const many = TN('عدّةُ علاماتٍ معًا…', { y: 960, size: 46, w: 800, c: C.coral, font: 'taj' }); many.up(362.9, .5, 14);
  const now = bubble('حان وقتُ الحديث', 960, 590, { size: 70, bg: C.coral, c: '#FFFFFF', tail: 'none', pad: '20px 56px', rad: 50 });
  now.pop(365.35, .6, .4); sfx('chime', 365.4, .8);
  sc.camera.k(t0, focus(1, 960, 540)).k(END, focus(1.03, 960, 560), 'sine');
});

/* -------------------------------------------------------------- S13 · STEPS 3–5 */
BUILDERS.push(function s13() {
  const t0 = seg('s13').start - .3, END = seg('s14').start + .1;
  const sc = new Scene('s13', t0, END);
  bgGrad(sc.svg, '#F8F2E7', '#E9DECA', true); dotGrid(sc.svg, C.navy, .06);
  sc.node.k(t0, { o: 0, x: -220 }).k(t0 + .5, { o: 1, x: 0 }, 'o5'); sfx('whoosh', t0, .6);
  // 3 · know the friends
  stepHdr(3, 'اعرِفِ الأصدقاء… لا أسماءَهم فقط', 367.95, 375.3);
  const row = (ic, s) => `<div style="display:flex;align-items:center;gap:20px;margin-top:20px">${svgI(ic, C.tealD, 58, 9)}<span style="font:800 50px Cairo;color:${C.navy}">${s}</span></div>`;
  const card = T(`<div style="width:780px;text-align:right">
      <div style="display:flex;align-items:center;gap:22px"><div style="width:132px;height:132px;border-radius:50%;background:#E6EBF1;display:flex;align-items:center;justify-content:center;flex:none">${svgI('person', C.steel, 88, 8)}</div>
        <div><div style="font:900 62px Cairo;color:${C.navy}">صديقُ ابنك</div>
        <div class="nm" style="position:relative;display:inline-block;font:700 44px Tajawal;color:${C.mist}">الاسمُ فقط؟<div class="st" style="position:absolute;left:-6px;right:-6px;top:50%;height:6px;margin-top:-3px;border-radius:3px;background:${C.coral}"></div></div></div></div>
      <div style="height:3px;background:#EEE6D8;margin:22px 0 6px"></div>
      <div class="m1">${row('house', 'أين يقضي وقتَه؟')}</div><div class="m2">${row('group', 'مَن يجلسُ معه؟')}</div></div>`,
    { x: 960, y: 600, bg: '#FFFFFF', pad: '42px 56px', rad: 40, shadow: false, css: { boxShadow: '0 24px 60px rgba(14,26,43,.14)' } });
  card.pop(369.2, .6, .6); sfx('pop', 369.2, .6);
  N(card.inner.querySelector('.st')).k(t0, { o: 0 }).wipe(370.35, .35, 'rtl', 'o'); sfx('swipe', 370.35, .4);
  N(card.inner.querySelector('.nm')).k(370.35, { o: 1 }).k(370.8, { o: .5 });
  [['.m1', 372.1], ['.m2', 373.9]].forEach(([c, t]) => { N(card.inner.querySelector(c)).slide(t, .45, 40, 0); sfx('click', t, .5); });
  outAll([card], 375.3, .4);
  // 4 · talk about drugs, plainly
  stepHdr(4, 'تحدَّثْ عن المخدِّراتِ بصراحة', 375.65, 389.2);
  const ch = Icon(sc.svg, 'chat', 1280, 480, 150, C.tealD, BADGE.pos); ch.pop(376.75, .55); sfx('pop', 376.75, .6);
  const chL = TN('بوضوحٍ وهدوء', { x: 1280, y: 625, size: 44, w: 800, c: C.tealD }); chL.up(377.0, .5, 12);
  const wt = Icon(sc.svg, 'clock', 660, 480, 150, C.coral, BADGE.neg); wt.pop(379.0, .55); const wx = crossAt(sc.svg, 660, 480, 200, 379.5);
  const wtL = TN('لا تنتظرْ أن يسألَك', { x: 660, y: 625, size: 44, w: 800, c: C.coral }); wtL.up(379.2, .5, 12);
  outAll([ch, chL, wt, wx, wtL], 380.6, .4);
  const gift = Icon(sc.svg, 'gift', 1080, 500, 220, C.navy, BADGE.neu); gift.pop(382.9, .6); sfx('pop', 382.9, .6);
  const tag = place(sc.svg, `<path d="M -20 -60 L 0 0" stroke="${C.mist}" stroke-width="4"/><g transform="translate(0,40)"><g transform="translate(-36,-36) scale(.6)">${icon('alert', C.coral, 10, BADGE.neg)}</g></g>`, 1210, 420, 1);
  tag.pop(383.4, .5); tag.on((t, v) => { v.r += Math.sin(t * 3) * 6; }); sfx('ding', 383.4, .5);
  const frI = Icon(sc.svg, 'person', 1520, 520, 130, C.steel, BADGE.neu); frI.pop(383.8, .5);
  const arr = G(sc.svg, `<path pathLength="1" d="M 1440 520 Q 1320 440 1220 500" stroke="${C.mist}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  const arrN = N(arr); arrN.draw(383.9, .5, 'o');
  const gL = Words(`الخطرُ قد يأتي في صورةِ <b style="color:${C.coral}">هديةٍ</b> من صديق`, { y: 790, size: 54, w: 800, c: C.navy, shadow: false }, 0, [381.6, 381.95, 382.15, 382.45, 382.6, 382.95, 383.55, 383.8], 'up');
  outAll([gift, tag, frI, arrN, gL], 384.6, .4);
  const pid = 'M 1560 930 C 1300 930 1300 760 1040 760 S 760 580 560 560 S 330 420 300 300';
  const longP = G(sc.svg, `<path d="${pid}" stroke="#DCCFB8" stroke-width="34" fill="none" stroke-linecap="round"/><path class="cl" pathLength="1" d="${pid}" stroke="${C.coral}" stroke-width="10" fill="none" stroke-linecap="round"/>`);
  const lpN = N(longP); lpN.k(t0, { o: 0 }).k(384.75, { o: 0 }).k(385.0, { o: 1 });
  N(longP.querySelector('.cl')).draw(385.6, 3.0, 'io');
  const once = place(sc.svg, `<circle cx="0" cy="0" r="30" fill="${C.coral}"/><circle cx="0" cy="0" r="12" fill="#FFFFFF"/>`, 1560, 930, 1); once.pop(385.6, .45); sfx('pop', 385.6, .6);
  const onceL = TN('مرةً واحدة…', { x: 1560, y: 860, size: 46, w: 800, c: C.coral }); onceL.up(385.7, .5, 12);
  const farL = TN('…بدايةُ طريقٍ طويل', { x: 560, y: 250, size: 50, w: 800 }); farL.up(387.5, .6, 14);
  outAll([lpN, once, onceL, farL], 389.15, .4);
  // 5 · if you suspect something
  stepHdr(5, 'إن شككتَ في شيء…', 389.45);
  const qm = Icon(sc.svg, 'question', 960, 600, 190, C.amber, { fill: '#FFF3DC', stroke: C.amber, r: 74 }); qm.pop(390.45, .5); qm.k(391.3, { o: 1 }).k(391.6, { o: 0 });
  const dont = [['mega', 'لا تصرخْ', 1420, 391.7], ['point', 'لا تتّهمْ', 960, 392.8], ['broadcast', 'لا تفضحْ', 500, 393.9]].map(([ic, l, x, t]) => {
    const i = Icon(sc.svg, ic, x, 400, 118, C.coral, BADGE.neg); i.pop(t, .45); const xx = crossAt(sc.svg, x, 400, 150, t + .25);
    const lb = TN(l, { x: x - 95, y: 400, size: 44, w: 900, c: C.coral, anchor: 'r' }); lb.up(t + .05, .45, 10); return [i, xx, lb]; });
  const helpH = TN('اطلبِ المساعدة', { x: 960, y: 560, size: 50, w: 900, c: C.tealD }); helpH.up(395.3, .5, 12);
  const dos = [['doctor', 'طبيب', 1420, 396.4], ['counselor', 'مرشدٌ نفسيّ', 960, 397.4], ['org', 'جهةٌ موثوقة', 500, 398.85]].map(([ic, l, x, t]) => {
    const i = Icon(sc.svg, ic, x, 720, 140, C.tealD, BADGE.pos); i.pop(t, .5); sfx('ding', t, .5);
    const lb = TN(l, { x, y: 850, size: 44, w: 800, c: C.tealD }); lb.up(t + .1, .45, 12); return [i, lb]; });
  outAll([...dont.flat(), helpH, ...dos.flat()], 400.1, .4);
  const gv = Icon(sc.svg, 'gavel', 960, 490, 220, C.coral, BADGE.neg); gv.pop(400.4, .5); sfx('hit', 400.4, .5);
  gv.k(401.7, { s: 1, r: 0, o: 1 }).k(402.1, { s: .2, r: -90, o: 0 }, 'i');
  const buoy = Icon(sc.svg, 'buoy', 960, 490, 240, C.tealD, BADGE.pos); buoy.k(t0, { o: 0 }).k(402.05, { o: 0, s: .2, r: -200 }).k(402.25, { o: 1 }).k(402.75, { s: 1, r: 0 }, 'back');
  sfx('chime', 402.2, .8);
  const g1 = TN('الهدفُ ليس العقاب…', { y: 760, size: 58, w: 800, c: C.mist }); g1.up(400.35, .5, 14);
  const g2 = TN('بل الإنقاذ', { y: 870, size: 86, w: 900, c: C.tealD }); g2.blurIn(402.1, .6, 12);
  sc.camera.k(t0, focus(1, 960, 540)).k(END - .6, focus(1.02, 960, 560), 'sine').k(END, focus(2.6, 960, 490), 'i');
  fadeScene(sc, 0, 0, END - .3, .3);
});

/* -------------------------------------------------------------- S14 · THE ENDING */
BUILDERS.push(function s14() {
  const t0 = seg('s14').start - .3, END = TIMELINE.end_card.start + .05;
  const sc = new Scene('s14', t0, END);
  bgGrad(sc.svg, '#16273F', '#0A1322', true); dust(sc.svg, 22, C.amber, .12, 61);
  fadeScene(sc, t0, .5, 0, 0);
  const tt = textTop(sc);
  // no safe age, no fortified home, no school that guarantees safety
  const RY = 400;
  const rg = ruler(sc.svg, RY), rgN = N(rg); rg.querySelectorAll('path').forEach((p, i) => N(p).draw(405.3 + i * .02, .7));
  const nums = rulerNums(RY, 405.5, .03, C.fog, 30);
  const fl = N(S(sc.svg, 'rect', { x: age2x(18), y: RY - 30, width: age2x(0) - age2x(18), height: 60, rx: 30, fill: C.coral, opacity: .5 }), { origin: [age2x(0), RY] });
  fl.k(t0, { sx: 0, o: 0 }).k(406.3, { sx: 0, o: 0 }).k(406.35, { o: 1 }).k(407.2, { sx: 1 }, 'io'); sfx('riser', 406.2, .4);
  const ttl = T(`لا يوجدُ <span style="color:${C.amber}">سِنٌّ</span> آمن`, { y: 210, size: 92, w: 900 }); ttl.blurIn(405.9, .7, 16); sfx('hit', 405.95, .6);
  const hs = Icon(sc.svg, 'house', 1260, 690, 190, C.fog, BADGE.dark); hs.pop(407.75, .5); sfx('pop', 407.75, .5);
  const shd = Icon(sc.svg, 'shield', 1370, 610, 84, C.teal, { fill: '#123B36', stroke: C.teal, r: 70 }); shd.pop(408.0, .45);
  shd.shake(408.75, .5, 8); shd.k(408.75, { o: 1 }).k(409.2, { o: .35 }); sfx('crack', 408.75, .7);
  const crk = G(sc.svg, `<path pathLength="1" d="M 1372 580 L 1362 606 L 1380 618 L 1368 646" stroke="${C.coral}" stroke-width="5" fill="none"/>`), crkN = N(crk); crkN.draw(408.75, .25, 'o');
  const hsL = T('ولا بيتٌ محصَّنٌ تمامًا', { x: 1260, y: 850, size: 44, w: 800 }); hsL.up(407.85, .5, 14);
  const sc2 = Icon(sc.svg, 'school', 660, 690, 190, C.fog, BADGE.dark); sc2.pop(410.1, .5); sfx('pop', 410.1, .5);
  const ck = Icon(sc.svg, 'check', 770, 610, 84, C.teal, { fill: '#123B36', stroke: C.teal, r: 70 }, 14); ck.pop(410.35, .45);
  const ckx = crossAt(sc.svg, 770, 610, 110, 411.15);
  const scL = T('ولا مدرسةٌ تضمنُ السلامة', { x: 660, y: 850, size: 44, w: 800 }); scL.up(410.2, .5, 14);
  outAll([rgN, ...nums, fl, ttl, hs, shd, crkN, hsL, sc2, ck, ckx, scL], 412.45, .4);
  // only attentive parents — who don't let the distance grow
  const head = Words(`يوجدُ فقط أبٌ وأمٌّ <b style="color:${C.amber}">منتبهان</b>`, { y: 175, size: 64, w: 900 }, 0, [412.85, 413.3, 413.8, 414.2, 414.6], 'up');
  const mm = place(sc.svg, momFlat(), 1390, 1110, 2.4), dd = place(sc.svg, dadFlat(), 1600, 1110, 2.6);
  mm.slide(412.9, .8, 0, 90, 'back'); dd.slide(413.05, .8, 0, 90, 'back'); mm.breathe(.01, 3); dd.breathe(.01, 3.3, .4);
  const kid = place(sc.svg, adam('stand'), 560, 930, .62), KA = 1 / .62, KD = 1 / 2.4;
  kid.slide(413.4, .8, -120, 0); NP(kid.g, 'eyes').blinks([], 3.7, .2); NP(kid.g, 'body').breathe(.01, 3.4);
  const verbs = [['ear', 'يسمعان', 415.6], ['eye', 'يلاحظان', 416.8], ['chat', 'يتحدّثان', 418.2]].map(([ic, l, t], i) => {
    const c = T(`<div style="display:flex;align-items:center;gap:14px">${svgI(ic, C.navy, 44, 10)}<span>${l}</span></div>`, { x: 1490, y: 330 + i * 92, size: 46, w: 900, c: C.navy, bg: C.amber, pad: '6px 28px', rad: 40 });
    c.pop(t, .45); sfx('pop', t, .6); return c; });
  const dist = S(sc.svg, 'path', { stroke: C.fog, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
  const distL = T('المسافة', { x: 960, y: 838, size: 40, w: 800, c: C.fog, font: 'taj' });
  distL.k(t0, { o: 0 }).k(419.85, { o: 0 }).k(420.2, { o: 1 }).k(422.4, { o: 1 }).k(422.8, { o: 0 });
  kid.k(420.6, { x: 0 }).k(422.8, { x: (900 - 560) * KA }, 'io'); mm.k(420.6, { x: 0 }).k(422.8, { x: (1160 - 1390) * KD }, 'io'); dd.k(420.6, { x: 0 }).k(422.8, { x: (1370 - 1600) * KD }, 'io');
  kid.on((t, v) => { if (t > 420.6 && t < 422.8) v.y += -Math.abs(Math.sin(t * 12)) * 8; });
  const distN = N(dist); distN.k(t0, { o: 0 }).k(419.8, { o: 0 }).k(420.1, { o: 1 }).k(422.5, { o: 1 }).k(422.85, { o: 0 });
  distN.on(t => { const a = 560 + kid.val('x', t) / KA + 80, b = 1390 + mm.val('x', t) / KD - 140, y = 880;
    dist.setAttribute('d', `M ${a.toFixed(1)} ${y} H ${b.toFixed(1)} M ${(a + 16).toFixed(1)} ${y - 14} L ${a.toFixed(1)} ${y} L ${(a + 16).toFixed(1)} ${y + 14} M ${(b - 16).toFixed(1)} ${y - 14} L ${b.toFixed(1)} ${y} L ${(b - 16).toFixed(1)} ${y + 14}`);
    distL.el.style.left = ((a + b) / 2).toFixed(1) + 'px'; });
  sfx('swipe', 420.6, .5);
  outAll([head, mm, dd, kid, ...verbs], 423.45, .4);
  // not fear — vigilance
  const inv = Words('القلقُ الذي أدعوك إليه…', { y: 220, size: 54, w: 700, c: C.fog, font: 'taj' }, 0, [423.85, 424.3, 424.6, 425.0], 'up');
  const fear = T('ليس خوفًا', { y: 560, size: 110, w: 900, c: C.coral }); fear.pop(425.4, .5);
  fear.on((t, v) => { if (t > 425.4 && t < 426.7) { v.x += Math.sin(t * 47) * 3; v.y += Math.cos(t * 53) * 2; } });
  fear.k(426.55, { o: 1, blur: 0, s: 1 }).k(426.95, { o: 0, blur: 14, s: .9 }, 'io');
  const vig = T('بل يقظة', { y: 560, size: 120, w: 900, c: C.teal }); vig.blurIn(426.75, .6, 14); sfx('chime', 426.8, .7);
  const eye = Icon(sc.svg, 'eye', 960, 375, 150, C.teal, null, 8); eye.draw(426.8, .6, 'o');
  outAll([inv, vig, eye], 427.85, .4);
  // vigilance from early childhood through the hard years
  const RY2 = 800, tA = 428.4, tB = 435.8;
  const rg2 = ruler(sc.svg, RY2, C.mist), rg2N = N(rg2); rg2.querySelectorAll('path').forEach((p, i) => N(p).draw(428.1 + i * .015, .6));
  const rnums = rulerNums(RY2, 428.4, .02, C.mist, 26);
  const trail = N(S(sc.svg, 'rect', { x: age2x(18), y: RY2 - 9, width: age2x(0) - age2x(18), height: 18, rx: 9, fill: C.amber }), { origin: [age2x(0), RY2] });
  trail.k(t0, { sx: 0, o: 0 }).k(tA, { sx: 0, o: 1 }).k(tB, { sx: 1 }, 'lin');
  const uAt = t => clamp((t - tA) / (tB - tA));
  const grow = place(sc.svg, adam('stand'), age2x(0), RY2 - 10, 1, { anchor: 'center bottom' }); NP(grow.g, 'eyes').blinks([], 3.3, .1);
  grow.on((t, v) => { const u = uAt(t); v.x = age2x(u * 18) - age2x(0); v.s = .28 + u * .5; v.y = -Math.abs(Math.sin(t * 7)) * 6 * (u > 0 && u < 1 ? 1 : 0);
    v.o *= clamp((t - tA + .3) / .3); });
  // a guardian badge follows him: an open eye that becomes a heart
  const fol = place(sc.svg, `<circle r="46" fill="#2A2410" stroke="${C.gold}" stroke-width="4"/>`, 0, 0, 1);
  const folEye = place(fol.g, `<g transform="translate(-30,-30) scale(.5)">${icon('eye', C.amber, 11)}</g>`, 0, 0, 1);
  const folHeart = place(fol.g, `<g transform="translate(-30,-30) scale(.5)">${icon('heart', C.coral, 11)}</g>`, 0, 0, 1);
  folEye.k(434.75, { o: 1, s: 1 }).k(434.95, { o: 0, s: .5 }); folHeart.k(t0, { o: 0 }).pop(434.9, .45); sfx('ding', 434.9, .5);
  fol.on((t, v) => { const u = uAt(t), s = .28 + u * .5; v.x = age2x(u * 18) + 70 + 60 * s; v.y = RY2 - 10 - 506 * s - 40 + Math.sin(t * 2.4) * 6;
    v.o *= clamp((t - tA - .2) / .4); });
  const vy1 = Words(`يقظةٌ تبدأُ من <b style="color:${C.amber}">الطفولةِ</b> <b style="color:${C.amber}">المبكرة</b>`, { y: 170, size: 60, w: 800 }, 0, [428.25, 428.8, 429.15, 429.45, 430.0], 'up');
  const vy2 = T('…وتستمرُّ حتى يعبرَ أبناؤك هذه السنوات', { y: 262, size: 46, w: 700, c: C.fog, font: 'taj' }); vy2.up(431.15, .6, 14);
  const vy3 = T('متمسّكين بقيمِهم… وبأهلِهم', { y: 960, size: 46, w: 700, c: C.amber, font: 'taj' }); vy3.up(434.4, .6, 14);
  outAll([rg2N, trail, grow, fol, vy1, vy2, vy3, ...rnums], 436.75, .45);
  // start today — talk to him tonight
  const cal = Icon(sc.svg, 'calendar', 960, 330, 150, C.amber, BADGE.gold); cal.pop(437.2, .5); sfx('pop', 437.2, .6);
  const today = Words(`فابدأ <b style="color:${C.amber}">اليوم</b>… لا غدًا`, { y: 560, size: 104, w: 900 }, 0, [437.25, 437.6, 438.25, 438.45], 'up');
  outAll([cal, today], 439.0, .35);
  const bed = S(sc.svg, 'g'), bedN = N(bed); bedN.k(t0, { o: 0 }).k(439.05, { o: 0 }).k(439.4, { o: 1 });
  const broom = G(bed, setBedroom(sc.svg, 1));
  const bdw = S(broom, 'rect', { x: 176, y: 266, width: 268, height: 564, fill: '#F2C98A' }); broom.insertBefore(bdw, part(broom, 'door'));
  N(part(broom, 'door'), { anchor: 'left center' }).k(t0, { sx: .16 }); N(part(broom, 'doorlight')).k(t0, { o: .9 });
  const lampG = uid('lg');
  G(bed, `<defs><radialGradient id="${lampG}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".45"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="1565" cy="560" r="420" fill="url(#${lampG})"/><circle cx="960" cy="560" r="330" fill="url(#${lampG})"/>`);
  G(bed, setBedBack(1));
  const mo = place(bed, motherStand(), 820, 800, .975), ak = place(bed, adam('sit'), 1100, 872, 1);
  G(bed, setBedFront(1));
  G(bed, `<path d="M 1520 640 L 1540 560 L 1590 560 L 1610 640 Z" fill="#F2D9A6"/><rect x="1556" y="640" width="18" height="10" fill="#8A6A4A"/>`);
  NP(ak.g, 'phone').k(t0, { o: 0 }); NP(ak.g, 'eyes').blinks([], 3.6, .4); NP(mo.g, 'eyes').blinks([], 4.0, .9);
  NP(ak.g, 'body').breathe(.01, 3.5); NP(mo.g, 'body').breathe(.01, 3.8);
  talk(mo.g, 439.5, 440.9, 7, 'mouthN', 'mouthS', true); talk(ak.g, 441.0, 442.2, 6, 'mouthN', 'mouthS', true);
  const tn = Words(`تحدَّثْ معه <b style="color:${C.amber}">الليلة</b>`, { y: 150, size: 70, w: 900, parent: tt }, 0, [439.4, 439.9, 440.15], 'up');
  const ask = T('واسألْه عن يومِه', { y: 245, size: 52, w: 700, c: C.cream, font: 'taj', parent: tt }); ask.up(441.0, .5, 14);
  outAll([tn, ask], 442.25, .35);
  // two roads that never meet
  const rdG = S(sc.svg, 'g'); N(rdG).k(t0, { o: 0 }).k(442.25, { o: 0 }).k(442.75, { o: 1 });
  bgGrad(rdG, '#14243A', '#060B13', false);
  const dawn = uid('dawn');
  G(rdG, `<defs><radialGradient id="${dawn}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".7"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="1560" cy="470" r="430" fill="url(#${dawn})"/><rect x="-100" y="520" width="2120" height="700" fill="#0D1828"/>`);
  const RL = 'M 960 1090 C 960 880 900 760 760 690 S 480 580 330 530', RR = 'M 960 1090 C 960 880 1020 760 1160 690 S 1440 580 1590 530';
  const roads = G(rdG, `<path d="${RL}" stroke="#18253A" stroke-width="70" fill="none" stroke-linecap="round"/><path class="rb" d="${RR}" stroke="#20344F" stroke-width="70" fill="none" stroke-linecap="round"/>
     <path class="rl" pathLength="1" d="${RL}" stroke="${C.coral}" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>
     <path class="rr" pathLength="1" d="${RR}" stroke="${C.gold}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  N(roads.querySelector('.rl')).draw(442.6, 1.4, 'io'); N(roads.querySelector('.rr')).draw(442.8, 1.4, 'io');
  const pr = roads.querySelector('.rb'), tW0 = 443.2, tW1 = 448.3;
  const walker = place(rdG, adamBack(), 0, 0, 1, { anchor: 'center bottom' });
  walker.on((t, v) => { const u = clamp((t - tW0) / (tW1 - tW0)), p = pr.getPointAtLength(pr.getTotalLength() * Ease.sine(u) * .9);
    v.x = p.x; v.y = p.y - 6 - Math.abs(Math.sin(t * 6)) * 5 * (u > 0 && u < 1 ? 1 : 0); v.s = .34 * (1 - u * .62); v.o *= clamp((t - 442.9) / .4); });
  const r1 = T('فقد تكونُ هذه المحادثةُ البسيطة…', { y: 190, size: 60, w: 800, parent: tt }); r1.up(442.55, .6, 16);
  r1.k(445.3, { o: 1 }).k(445.6, { o: 0 });
  Words(`هي الفرقَ بين <b style="color:${C.gold}">طريقين</b>`, { y: 175, size: 72, w: 900, parent: tt }, 0, [445.6, 445.9, 446.35, 446.7], 'up');
  T('لا يلتقيان أبدًا', { y: 285, size: 58, w: 700, c: C.fog, font: 'taj', parent: tt }).up(447.35, .6, 14);
  sc.camera.k(t0, focus(1, 960, 540)).k(412.3, focus(1.03, 960, 520), 'sine').k(412.6, focus(1, 960, 540), 'io').k(436.7, focus(1.04, 900, 600), 'sine')
    .k(437.0, focus(1, 960, 540), 'io').k(439.0, focus(1, 960, 540)).k(442.2, focus(1.06, 960, 560), 'sine').k(442.6, focus(1, 960, 540), 'io').k(END, focus(1.08, 1200, 560), 'sine');
  fadeScene(sc, 0, 0, END - .6, .6);
});

/* -------------------------------------------------------------- END CARD */
BUILDERS.push(function endCard() {
  const ec = TIMELINE.end_card, t0 = ec.start - .45, END = ec.end;
  const sc = new Scene('end', t0, END);
  bgGrad(sc.svg, '#1B2E4B', '#08101C', true); dust(sc.svg, 30, C.amber, .14, 71);
  fadeScene(sc, t0, .6, END - .9, .9);
  T(`لا يوجد <span style="color:${C.amber}">سِنٌّ</span> آمن`, { y: 380, size: 128, w: 900, shadow: '0 14px 50px rgba(0,0,0,.6)' }).blurIn(ec.start, .9, 22);
  sfx('hit', ec.start, .7);
  N(G(sc.svg, `<path pathLength="1" d="M 1400 500 H 520" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/>`)).draw(ec.start + .3, .8, 'o5');
  T('تحدَّثْ مع ابنك الليلة', { y: 590, size: 64, w: 900, c: C.amber }).up(ec.start + .8, .7, 20);
  T('إن احتجتَ إلى مساعدة، تواصلْ مع طبيبٍ أو مرشدٍ نفسيّ أو جهةٍ موثوقة في بلدك.', { y: 740, size: 34, w: 700, c: C.fog, font: 'taj' }).fadeIn(ec.start + 1.6, .8);
  T('القصةُ تخيّليةٌ لأغراض التوعية', { y: 820, size: 26, w: 500, c: C.mist, font: 'taj' }).fadeIn(ec.start + 2.2, .8);
  sc.camera.k(t0, { s: 1 }).k(END, { s: 1.05 }, 'lin');
});
