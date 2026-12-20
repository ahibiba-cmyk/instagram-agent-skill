/* ============================================================================
   Scenes 05–09: illusion 1 (the expensive school) → illusion 2 (appearances)
   → Adam's changes → illusion 3 (closeness) → the domino chain.
   Phrase times written as numbers come from the voice-over pause map (the
   word-level STT timestamps drift inside long sentences).
   ========================================================================== */
'use strict';
/* ---------- helpers shared with scenes_c.js ---------- */
const svgI = (name, col = C.cream, size = 48, sw = 8) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 120 120" style="flex:none;display:block"><path d="${ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function chipHdr(txt, t, o = {}) {
  const n = T(txt, Object.assign({ y: 92, size: 32, w: 800, c: C.navy, bg: C.amber, pad: '6px 28px', rad: 40, shadow: '0 8px 24px rgba(0,0,0,.35)' }, o));
  n.pop(t, .5); sfx('pop', t, .55); return n;
}
/** big chapter title in the centre that flies up into the header chip */
function chapter(txt, t, tChip, y = 470) {
  const big = T(txt, { y, size: 124, w: 900, c: C.amber, shadow: '0 14px 44px rgba(0,0,0,.5)' });
  big.blurIn(t, .55, 16).k(tChip - .05, { o: 1, y: 0, s: 1 }).k(tChip + .4, { o: 0, y: 92 - y, s: .26 }, 'io');
  const chip = T(txt, { y: 92, size: 32, w: 800, c: C.navy, bg: C.amber, pad: '6px 28px', rad: 40, shadow: '0 8px 24px rgba(0,0,0,.35)' });
  chip.k(0, { o: 0 }).k(tChip + .2, { o: 0, s: .7 }).k(tChip + .5, { o: 1, s: 1 }, 'back');
  sfx('hit', t, .5); sfx('whoosh', tChip, .45); return chip;
}
function crossAt(parent, x, y, size, t, col = C.coral, sw = 10) {
  const n = Icon(parent, 'cross', x, y, size, col, null, sw); n.draw(t, .3, 'o'); sfx('swipe', t, .4); return n;
}
/** speech bubble (HTML). tail: 'c' | 'r' | 'l' | 'think' | 'none' */
function bubble(html, x, y, o = {}) {
  const bg = o.bg || C.cream, side = o.tail || 'c';
  const pos = side === 'r' ? 'right:52px' : side === 'l' ? 'left:52px' : 'left:50%;margin-left:-20px';
  const tail = side === 'none' ? '' : side === 'think'
    ? `<div style="position:absolute;bottom:-34px;right:70px;width:26px;height:26px;border-radius:50%;background:${bg}"></div><div style="position:absolute;bottom:-62px;right:46px;width:15px;height:15px;border-radius:50%;background:${bg}"></div>`
    : `<div style="position:absolute;bottom:-30px;${pos};width:0;height:0;border-left:20px solid transparent;border-right:20px solid transparent;border-top:32px solid ${bg}"></div>`;
  const opt = Object.assign({ x, y, size: 42, w: 800, c: C.navy, bg, pad: '14px 34px', rad: 34, shadow: false,
    css: { boxShadow: '0 18px 44px rgba(0,0,0,.38)' } }, o); delete opt.tail;
  return T(html + tail, opt);
}
/** icon-in-badge + label row (HTML, right-to-left) */
const rowH = (ic, label, o = {}) => { const b = o.b || 84;
  return `<div style="display:flex;align-items:center;gap:22px;direction:rtl">
  <div style="width:${b}px;height:${b}px;border-radius:50%;background:${o.bg || '#1E3352'};border:3px solid ${o.bc || '#34507A'};display:flex;align-items:center;justify-content:center;flex:none">${svgI(ic, o.ic || C.cream, b * .6, 9)}</div>
  <div style="font:800 ${o.fs || 44}px Cairo;color:${o.c || C.cream};white-space:nowrap">${label}</div></div>`; };
/** a second HTML text layer above the scene's top SVG layer */
function textTop(sc) { const d = document.createElement('div'); d.className = 'textlayer'; sc.cam.appendChild(d); return d; }
function blurDef(svg, sd) { const id = uid('bl'); G(svg, `<defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter></defs>`); return id; }

/* -------------------------------------------------------------- S05 · ILLUSION 1: THE EXPENSIVE SCHOOL */
BUILDERS.push(function s05() {
  const t0 = seg('s05').start - .35, END = seg('s06').start + .15;
  const sc = new Scene('s05', t0, END);
  bgGrad(sc.svg, '#1A3152', '#0A1322', true); dust(sc.svg, 18, C.gold, .1, 21);
  fadeScene(sc, t0, .4, 0, 0);
  // A · the claim
  chapter('الوهم الأول', 92.55, 93.75);
  const claim = T(`«المدرسةُ <span style="color:${C.gold}">الغاليةُ</span> تحمي»`, { y: 300, size: 88, w: 900 });
  claim.blurIn(94.05, .7, 16).k(96.2, { y: 0, s: 1 }).k(96.9, { y: -105, s: .64 }, 'io');
  // B · a prestigious school (everything of this beat lives in `world`)
  const world = S(sc.svg, 'g'); const wN = N(world);
  const sch = S(world, 'g', { transform: 'translate(192,250) scale(.8)' });
  const school = G(sch, setSchool()); part(school, 'gate').remove();
  NP(school, 'bld').k(t0, { o: 0, y: 380 }).k(95.0, { o: 0, y: 380 }).k(95.35, { o: 1 }, 'o').k(96.0, { y: 0 }, 'o5');
  NP(school, 'trees').pop(95.6, .6, .5); sfx('whoosh', 95.0, .5);
  const pick = (x0, x1) => { let m = `<rect x="${x0}" y="700" width="${x1 - x0}" height="16" rx="4" fill="${C.gold}"/><rect x="${x0}" y="846" width="${x1 - x0}" height="16" rx="4" fill="${C.gold}"/>`;
    for (let x = x0 + 14; x < x1 - 6; x += 39) m += `<rect x="${x}" y="716" width="9" height="130" fill="${C.gold}"/>`; return m; };
  const fence = N(G(sch, pick(300, 860) + pick(1060, 1620) +
    `<rect x="850" y="636" width="20" height="230" rx="4" fill="${C.gold}"/><rect x="1050" y="636" width="20" height="230" rx="4" fill="${C.gold}"/>
     <circle cx="860" cy="630" r="15" fill="${C.gold}"/><circle cx="1060" cy="630" r="15" fill="${C.gold}"/>`));
  fence.k(t0, { o: 0, y: 40 }).k(96.9, { o: 0, y: 40 }).k(97.3, { o: 1 }, 'o').k(97.6, { y: 0 }, 'o5');
  const lL = N(G(sch, pick(870, 960)), { anchor: 'left center' }), lR = N(G(sch, pick(960, 1050)), { anchor: 'right center' });
  [lL, lR].forEach(n => n.k(t0, { o: 0, sx: .06 }).k(97.0, { o: 0 }).k(97.4, { o: 1 }).k(106.95, { sx: .06 }).k(107.45, { sx: 1 }, 'o5'));
  sfx('gate', 106.95, .9);
  const lock = Icon(world, 'lock', 960, 872, 76, C.gold, { fill: '#1A1608', stroke: C.gold, r: 70 }); lock.pop(107.5, .45); sfx('lock', 107.55, .8);
  // fees · fame · well-known families
  const coins = Icon(world, 'coins', 1640, 540, 120, C.gold, { fill: '#2A2410', stroke: C.gold, r: 80 }); coins.pop(99.2, .5); sfx('clink', 99.25, .7);
  const lc = T('مصروفاتٌ مرتفعة', { x: 1640, y: 670, size: 32, w: 800, c: C.gold, font: 'taj' }); lc.up(99.5, .5, 14);
  const drops = [0, 1, 2, 3, 4].map(i => {
    const c = N(S(world, 'ellipse', { cx: 1575 + i * 33, cy: 926 - (i === 2 ? 18 : 0), rx: 26, ry: 9, fill: C.gold, stroke: '#B8902C', 'stroke-width': 3 }));
    const t = 99.45 + i * .16; c.k(t, { y: -1000 }).k(t + .55, { y: 0 }, 'bounce'); sfx('clink', t + .42, .3); return c; });
  const stars = [-120, 0, 120].map((dx, i) => {
    const st = place(world, `<path d="${ICON.star}" transform="translate(-60,-60)"/>`, 960 + dx, 332 - (i === 1 ? 20 : 0), .62);
    const t = 101.75 + i * .12; st.k(t0, { fill: C.gold }).pop(t, .5, .3); sfx('ding', t, .35);
    st.on((tt, v) => { v.s *= 1 + Math.sin(tt * 3 + i) * .03; });
    st.k(111.9, { fill: C.gold, y: 0 }).k(112.4, { fill: '#4B5568', y: 10 }, 'io'); return st; });
  const crown = Icon(world, 'crown', 290, 540, 120, C.gold, { fill: '#2A2410', stroke: C.gold, r: 80 }); crown.pop(104.9, .5); sfx('pop', 104.9, .6);
  const lcr = T('عائلاتٌ معروفة', { x: 290, y: 670, size: 32, w: 800, c: C.gold, font: 'taj' }); lcr.up(105.1, .5, 14);
  // the danger knocks on a closed gate…
  const K = 120 / 84;
  const dz = Icon(sc.svg, 'alert', 330, 872, 84, C.cream, { fill: C.coral, r: 74 }, 10);
  dz.k(t0, { o: 0 }).k(107.7, { o: 0, x: -420 * K }).k(107.75, { o: 1 }).k(108.25, { x: 40 * K }, 'i').k(108.65, { x: -30 * K }, 'o5');
  dz.shake(108.25, .4, 6); sfx('thud', 108.25, .8);
  // C · money doesn't buy safety
  claim.k(108.9, { o: 1 }).k(109.3, { o: 0 }, 'io');
  const L1 = Words(`المالُ لا <b style="color:${C.coral}">يشتري</b> الأمان`, { y: 172, size: 68, w: 900 }, 0, [109.65, 110.0, 110.2, 110.6], 'up');
  const L2 = Words(`والسمعةُ لا <b style="color:${C.coral}">تمنعُ</b> الخطأ`, { y: 262, size: 58, w: 800, c: C.fog }, 0, [111.35, 111.85, 111.95, 112.35], 'up');
  coins.k(110.2, { y: 0, r: 0, o: 1 }).k(110.9, { y: 420, r: 40, o: 0 }, 'i'); lc.fadeOut(110.2, .4); sfx('clink', 110.3, .6);
  drops.forEach((c, i) => c.k(110.3 + i * .04, { o: 1 }).k(110.7 + i * .04, { o: 0 }));
  crown.k(111.9, { o: 1 }).k(112.4, { o: .25 }); lcr.k(111.9, { o: 1 }).k(112.4, { o: .25 });
  // …but slips through it
  dz.k(112.3, { x: -30 * K, y: 0, s: 1 }).k(113.1, { x: 630 * K, y: 28 * K, s: .3 }, 'io');
  // D · zoom through the door into the closed building
  const tP = 114.05;
  sc.camera.k(t0, focus(1, 960, 540)).k(108.0, focus(1.04, 960, 580), 'sine').k(113.4, focus(1.05, 960, 600), 'sine')
    .k(tP - .02, focus(5.0, 960, 880), 'i').k(tP, focus(1.6, 960, 600), 'lin').k(tP + .9, focus(1, 960, 560), 'o5').k(END, focus(1.04, 960, 560), 'sine');
  sfx('whoosh', 113.5, .9);
  [wN, dz, L1, L2, lc, lcr].forEach(n => n.k(tP - .03, { o: 1 }).k(tP, { o: 0 }, 'lin'));
  const plan = S(sc.svg, 'g'); N(plan).k(t0, { o: 0 }).k(tP - .03, { o: 0 }).k(tP, { o: 1 }, 'lin');
  G(plan, `<rect x="380" y="300" width="1160" height="600" rx="26" fill="#13233B" stroke="${C.fog}" stroke-width="7"/>
    <path d="M 380 560 H 920 M 1000 560 H 1540 M 380 640 H 920 M 1000 640 H 1540 M 920 300 V 560 M 1000 300 V 560 M 920 640 V 900 M 1000 640 V 900 M 650 300 V 560 M 1270 300 V 560 M 650 640 V 900 M 1270 640 V 900" stroke="${C.mist}" stroke-width="5" opacity=".6" fill="none"/>
    ${[[515, 430], [785, 430], [1135, 430], [1405, 430], [515, 770], [785, 770], [1135, 770], [1405, 770]].map(([x, y]) => `<rect x="${x - 50}" y="${y - 22}" width="100" height="44" rx="8" fill="#1E3352"/>`).join('')}
    <rect x="928" y="890" width="64" height="22" fill="#13233B"/>`);
  const inf = S(plan, 'g');
  [['M 960 905 V 600', 114.9, .9], ['M 960 600 H 420', 115.8, 1.6], ['M 960 600 H 1500', 116.0, 1.6], ['M 960 600 V 330', 116.4, 1.0],
   ['M 515 600 V 470', 117.6, .6], ['M 785 600 V 730', 117.8, .6], ['M 1135 600 V 470', 118.0, .6], ['M 1405 600 V 730', 118.2, .6],
   ['M 515 600 V 730', 118.4, .6], ['M 1405 600 V 470', 118.6, .6]].forEach(([d, t, dur]) => {
    N(S(inf, 'path', { d, pathLength: 1, stroke: C.coral, 'stroke-width': 26, opacity: .22, fill: 'none', 'stroke-linecap': 'round' })).draw(t, dur, 'lin');
    N(S(inf, 'path', { d, pathLength: 1, stroke: C.coral, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' })).draw(t, dur, 'lin');
  });
  [[515, 470], [785, 730], [1135, 470], [1405, 730], [515, 730], [1405, 470]].forEach(([x, y], i) => {
    const t = 118.2 + i * .2; N(S(inf, 'circle', { cx: x, cy: y, r: 16, fill: C.coral })).pop(t, .4, .2).pulse(t + .4, END, .18, 1.2 + i * .1);
  });
  const closed = T('أماكنُ مغلقة', { y: 212, size: 56, w: 800 }); closed.blurIn(tP + .2, .6, 12);
  Icon(sc.svg, 'question', 215, 600, 120, C.fog, { fill: '#1E3352', stroke: '#34507A', r: 70 }).pop(116.0, .45); crossAt(sc.svg, 215, 600, 140, 116.5);
  Icon(sc.svg, 'eye', 1705, 600, 120, C.fog, { fill: '#1E3352', stroke: '#34507A', r: 70 }).pop(117.2, .45); crossAt(sc.svg, 1705, 600, 140, 117.6);
  sfx('pop', 116.0, .5); sfx('pop', 117.2, .5);
  Words(`بيئةٌ أسهلُ لانتشارِ الخطأ… <i style="color:${C.mist};font-style:normal">في</i> <i style="color:${C.mist};font-style:normal">صمت</i>`,
    { y: 985, size: 50, w: 800, font: 'taj' }, 0, [118.5, 119.35, 119.6, 120.65, 121.0, 121.2], 'up');
  // E · "everyone assumes all is fine"
  closed.k(121.9, { o: 1 }).k(122.2, { o: 0 });
  [660, 860, 1060, 1260].forEach((x, i) => {
    const t = 122.15 + i * .15; place(sc.svg, personFlat(C.steel, C.fog), x, 250, .62).pop(t, .4);
    Icon(sc.svg, 'check', x + 34, 168, 44, C.teal, { fill: '#123B36', r: 70 }, 14).pop(t + .3, .35); sfx('click', t + .3, .35);
  });
  const ok = T(`${svgI('check', C.teal, 66, 14)}<span>على ما يُرام</span>`, { y: 590, size: 78, w: 900, c: C.teal, border: `6px solid ${C.teal}`,
    pad: '4px 40px', rad: 18, bg: 'rgba(10,30,32,.9)', css: { display: 'flex', alignItems: 'center', gap: '18px' } });
  ok.k(t0, { o: 0 }).k(124.25, { o: 0, s: 2.2, r: -10 }).k(124.5, { o: 1, s: 1, r: -6 }, 'o5'); sfx('stamp', 124.48, .9);
  ok.shake(125.25, .5, 7, 50); sfx('glitch', 125.25, .35);
  fadeScene(sc, 0, 0, END - .3, .3);
});

/* -------------------------------------------------------------- S06 · ILLUSION 2: APPEARANCES */
BUILDERS.push(function s06() {
  const t0 = seg('s06').start - .35, END = seg('s07').start + .15;
  const sc = new Scene('s06', t0, END);
  bgGrad(sc.svg, '#1B2D49', '#0A1322', true); dust(sc.svg, 18, C.cream, .1, 31);
  fadeScene(sc, t0, .4, 0, 0);
  const top = sc.topLayer();
  chapter('الوهم الثاني', 126.95, 127.85);
  const worse = T('أخطرُ من الأول!', { y: 165, size: 40, w: 800, c: C.coral, font: 'taj' });
  worse.k(127.95, { o: 0, y: 330, s: 2.1 }).k(128.3, { o: 1 }, 'o').k(129.1, { y: 300, s: 2.1 }).k(129.55, { y: 0, s: 1 }, 'io'); worse.fadeOut(131.3, .4);
  // the house (right), rooms light up with each reassuring sign
  const hx = 1340, gy = 940, hw = 560, hh = 400, x0 = hx - hw / 2, y0 = gy - hh;
  const hg = S(sc.svg, 'g'); const hgN = N(hg);
  G(hg, `<rect x="-100" y="${gy}" width="2120" height="200" fill="#16253D"/>`);
  const rooms = [[x0 + hw / 4, y0 + hh / 4], [x0 + 3 * hw / 4, y0 + hh / 4], [x0 + hw / 4, y0 + 3 * hh / 4], [x0 + 3 * hw / 4, y0 + 3 * hh / 4]];
  const house = place(hg, `<path d="M ${x0 - 46} ${y0 + 6} L ${hx} ${y0 - 170} L ${x0 + hw + 46} ${y0 + 6} Z" fill="#34507A"/>
     <rect x="${hx + 90}" y="${y0 - 150}" width="44" height="90" fill="#2A4066"/>
     <rect x="${x0}" y="${y0}" width="${hw}" height="${hh}" fill="#1E3150"/>
     ${rooms.map(([x, y]) => `<rect x="${x - hw / 4 + 16}" y="${y - hh / 4 + 16}" width="${hw / 2 - 32}" height="${hh / 2 - 32}" rx="6" fill="#2A3F63"/>`).join('')}`, 0, 0, 1);
  house.up(129.3, .9, 140); sfx('whoosh', 129.3, .5);
  const claim = T('«المظاهرُ الحسنةُ تطمئن»', { y: 196, size: 70, w: 900 }); claim.blurIn(131.7, .7, 14);
  const items = [['mosque', 'يصلّي في وقتها', 134.1, 1], ['moon', 'ينامُ مبكرًا', 135.9, 0], ['group', 'أصدقاؤه قليلون', 137.6, 3], ['heart', 'أخلاقُه طيبة', 139.4, 2]];
  items.forEach(([ic, , t, ri]) => { const [x, y] = rooms[ri];
    N(S(hg, 'rect', { x: x - hw / 4 + 16, y: y - hh / 4 + 16, width: hw / 2 - 32, height: hh / 2 - 32, rx: 6, fill: '#EDBE5C' })).k(t0, { o: 0 }).k(t, { o: 0 }).k(t + .4, { o: .92 });
    Icon(hg, ic, x, y, 92, C.navy).pop(t + .05, .5); });
  // checklist card (left)
  const card = T(`<div style="width:560px;text-align:right">
      <div style="font:700 30px Tajawal;color:${C.mist};margin-bottom:6px">علاماتٌ تُطمئن</div>
      ${items.map(([, lab], i) => `<div class="r r${i}" style="display:flex;align-items:center;gap:18px;margin:16px 0">
         <div class="ck" style="width:58px;height:58px;border-radius:50%;background:#123B36;display:flex;align-items:center;justify-content:center;flex:none">${svgI('check', C.teal, 40, 14)}</div>
         <div style="font:800 46px Cairo;color:${C.cream}">${lab}</div></div>`).join('')}</div>`,
    { x: 600, y: 600, bg: 'rgba(16,28,46,.92)', pad: '30px 40px', rad: 30, border: '2px solid rgba(255,255,255,.08)', shadow: false, css: { boxShadow: '0 30px 70px rgba(0,0,0,.45)' } });
  card.slide(133.7, .7, -100, 0);
  items.forEach(([, , t], i) => { N(card.inner.querySelector('.r' + i)).slide(t, .5, 40, 0);
    N(card.inner.querySelector('.r' + i + ' .ck')).pop(t + .2, .4); sfx('click', t + .2, .6); });
  card.k(140.6, { o: 1, x: 0 }).k(141.0, { o: 0, x: -60 }, 'io');
  // reassurance gauge: fills… and stalls
  const gx = 600, gyy = 690, R = 210, arcD = `M ${gx + R} ${gyy} A ${R} ${R} 0 0 0 ${gx - R} ${gyy}`;
  const gG = S(sc.svg, 'g'); const gN = N(gG);
  G(gG, `<path d="${arcD}" stroke="#22385A" stroke-width="38" fill="none" stroke-linecap="round"/>`);
  const fillA = N(S(gG, 'path', { d: arcD, pathLength: 1, stroke: 'currentColor', 'stroke-width': 38, fill: 'none', 'stroke-linecap': 'round' }));
  const needle = N(G(gG, `<path d="M ${gx} ${gyy} L ${gx + R - 62} ${gyy}" stroke="${C.cream}" stroke-width="12" stroke-linecap="round"/><circle cx="${gx}" cy="${gyy}" r="22" fill="${C.cream}"/>`), { origin: [gx, gyy] });
  gN.k(t0, { o: 0 }).pop(140.9, .55, .5); sfx('pop', 140.9, .5);
  fillA.k(t0, { draw: 0, col: C.teal }).k(141.5, { draw: 0 }).k(144.0, { draw: .6 }, 'io').k(145.6, { col: C.teal }).k(146.0, { col: C.amber });
  needle.k(141.5, { r: 0 }).k(144.0, { r: -108 }, 'io').shake(145.6, .7, 7, 30);
  const pct = T(`<span class="num">٠</span>٪`, { x: gx, y: gyy - 90, size: 66, w: 900, c: C.teal });
  pct.k(t0, { o: 0 }).k(141.2, { o: 0 }).k(141.5, { o: 1, num: 0 }).k(144.0, { num: 60 }, 'io');
  const gl = T('اطمئنان', { x: gx, y: gyy + 62, size: 40, w: 700, c: C.mist, font: 'taj' }); gl.up(141.2, .5, 12);
  const notE = T('لكنها وحدَها لا تكفي', { x: gx, y: gyy + 150, size: 52, w: 800, c: C.coral }); notE.up(144.6, .6, 16); sfx('glitch', 145.6, .3);
  [gN, pct, gl, notE].forEach(n => n.k(146.2, { o: 1 }).k(146.6, { o: 0 }, 'io'));
  // the portrait — and the other life behind it
  const cid = uid('pf');
  const shadow = place(sc.svg, `<g transform="translate(0,330) scale(.82)">
      <circle cx="0" cy="-430" r="64" fill="#060A11"/><path d="M -76 -330 Q -84 -250 -71 -160 L 71 -160 Q 84 -250 76 -330 Q 0 -356 -76 -330 Z" fill="#060A11"/>
      <circle cx="55" cy="-274" r="64" fill="${C.coral}" opacity=".2"/><rect x="40" y="-300" width="30" height="52" rx="6" fill="${C.coral}"/></g>`, 600, 560, 1);
  const frame = place(sc.svg, `<defs><clipPath id="${cid}"><rect x="-160" y="-200" width="320" height="400" rx="12"/></clipPath></defs>
      <rect x="-174" y="-214" width="348" height="428" rx="20" fill="${C.gold}"/>
      <g clip-path="url(#${cid})"><rect x="-160" y="-200" width="320" height="400" fill="#2C4A72"/>
        <g transform="translate(0,330) scale(.82)">${adamTorso()}${adamHead()}</g></g>`, 600, 560, 1);
  frame.pop(146.6, .6, .5); sfx('pop', 146.6, .6);
  NP(frame.g, 'mouthN').k(149.8, { o: 1 }).k(150.1, { o: 0 }); NP(frame.g, 'mouthS').k(149.8, { o: 0 }).k(150.1, { o: 1 });
  NP(frame.g, 'eyes').blinks([], 3.7, .3);
  shadow.k(t0, { o: 0 }).k(151.1, { o: 0, x: 0, y: 0, s: 1 }).k(151.3, { o: 1 }).k(152.3, { x: -330, y: 40, s: 1.18 }, 'o5'); sfx('whoosh', 151.2, .6);
  const other = T(`حياةٌ أخرى… <span style="color:${C.fog}">لا يعرفُها أحد</span>`, { x: 600, y: 905, size: 46, w: 800, c: C.coral, font: 'taj' }); other.up(151.9, .6, 16);
  // look at the change
  [frame, shadow, other, hgN].forEach(n => n.k(153.9, { o: 1 }).k(154.4, { o: 0 }, 'io'));
  N(G(top, `<path pathLength="1" d="M 1300 200 H 620" stroke="${C.coral}" stroke-width="9" stroke-linecap="round"/>`)).draw(154.4, .45, 'o');
  claim.k(154.4, { o: 1 }).k(154.9, { o: .45 }); sfx('swipe', 154.4, .5);
  const ax = G(sc.svg, `<path pathLength="1" d="M 1580 800 H 330" stroke="${C.mist}" stroke-width="5" stroke-linecap="round"/><path pathLength="1" d="M 350 785 L 330 800 L 350 815" stroke="${C.mist}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  N(ax).draw(154.5, .6, 'o');
  const tl = T('الزمن', { x: 330, y: 840, size: 28, w: 700, c: C.mist, font: 'taj' }); tl.fadeIn(154.9, .4);
  let d = ''; for (let i = 0; i <= 48; i++) { const x = 1560 - i * 25, y = x > 735 ? 712 + Math.sin(i * 1.7) * 9 + (rnd(i) - .5) * 14 : 470 + Math.sin(i * 1.3) * 9;
    d += (i ? ' L ' : 'M ') + x + ' ' + y.toFixed(1); }
  N(S(sc.svg, 'path', { d, pathLength: 1, stroke: C.cream, 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })).draw(154.6, 1.7, 'lin');
  const spk = N(G(sc.svg, `<circle cx="722" cy="592" r="70" fill="${C.amber}" opacity=".18"/><circle cx="722" cy="592" r="15" fill="${C.amber}"/>`));
  spk.k(t0, { o: 0 }).pop(157.15, .45).pulse(157.6, END, .12, .9);
  const KM = 120 / 190;
  const mag = Icon(sc.svg, 'search', 1300, 560, 190, C.amber, null, 8);
  mag.k(t0, { o: 0 }).k(156.2, { o: 0, x: 0, y: 0 }).k(156.5, { o: 1 }).k(157.2, { x: (740 - 1300) * KM, y: (610 - 560) * KM }, 'io'); sfx('swipe', 156.4, .5);
  Words(`<b style="color:${C.amber}">التغيُّرُ</b> هو العلامةُ الحقيقية`, { y: 945, size: 64, w: 900 }, 0, [157.9, 158.55, 158.85, 159.3], 'up');
  sfx('ding', 157.2, .6);
  sc.camera.k(t0, focus(1, 960, 540)).k(140.7, focus(1.03, 900, 560), 'sine').k(153.9, focus(1.05, 700, 560), 'sine')
    .k(154.4, focus(1, 960, 560), 'io').k(END, focus(1.05, 820, 600), 'sine');
  fadeScene(sc, 0, 0, END - .3, .3);
});

/* -------------------------------------------------------------- S07 · ADAM CHANGES */
BUILDERS.push(function s07() {
  const t0 = seg('s07').start - .35, END = seg('s08').start + .15;
  const sc = new Scene('s07', t0, END);
  bgGrad(sc.svg, '#172A44', '#0A1322', true); dust(sc.svg, 14, C.cream, .1, 41);
  fadeScene(sc, t0, .4, 0, 0);
  const top = sc.topLayer(), tt = textTop(sc);
  // Adam's room (right)
  const room = G(sc.svg, `<rect x="1040" y="140" width="760" height="780" rx="30" fill="#1A2B45"/>
     <rect x="1040" y="770" width="760" height="150" fill="#14233A"/>
     <rect x="1110" y="220" width="180" height="220" rx="10" fill="#0A1528"/><circle cx="1236" cy="286" r="28" fill="${C.cream}" opacity=".85"/>
     <path d="M 1110 220 h180 v220 h-180 z M 1200 220 v220 M 1110 330 h180" stroke="#2A3E5E" stroke-width="10" fill="none"/>
     <rect x="1040" y="140" width="760" height="780" rx="30" fill="none" stroke="#2A3F63" stroke-width="6"/>`);
  N(room).k(t0, { o: 0, x: 80 }).k(161.5, { o: 0, x: 80 }).k(162.2, { o: 1, x: 0 }, 'o5');
  const ad = place(sc.svg, adam('stand'), 1450, 862, .95); ad.slide(161.7, .9, 160, 0, 'o5');
  NP(ad.g, 'eyes').blinks([], 3.4, .2); NP(ad.g, 'body').breathe(.012, 3.4);
  const bags = S(part(ad.g, 'head'), 'path', { d: 'M -35 -414 Q -25 -407 -15 -414 M 15 -414 Q 25 -407 35 -414', stroke: '#6E4E66', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' });
  N(bags).k(t0, { o: 0 }).k(165.0, { o: 0 }).k(165.8, { o: .95 });
  NP(ad.g, 'mouthN').k(167.2, { o: 1 }).k(167.5, { o: 0 }); NP(ad.g, 'mouthW').k(167.2, { o: 0 }).k(167.5, { o: 1 });
  NP(ad.g, 'head').k(168.0, { r: 0, y: 0 }).k(169.0, { r: -4, y: 6 }, 'io');
  // the list of changes (left)
  const hdr = T('ما الذي تغيَّر؟', { x: 930, y: 190, size: 52, w: 800, c: C.amber, anchor: 'r' }); hdr.up(162.4, .6, 16);
  const rows = [['clock', 'يسهرُ أكثر من المعتاد', 164.6], ['plate', 'فقدَ شهيّتَه', 167.0], ['wallet', 'ينفقُ مالًا أكثر', 168.6],
    ['door', 'يُغلقُ بابَه طويلًا', 171.9], ['phone', 'مكالماتٌ بصوتٍ منخفض', 173.9]]
    .map(([ic, lab, t], i) => { const r = T(rowH(ic, lab), { x: 930, y: 318 + i * 116, anchor: 'r' }); r.slide(t, .55, 60, 0); sfx('pop', t, .55); return r; });
  [0, 1, 2].forEach(i => { const c = N(S(top, 'circle', { cx: 888, cy: 550, r: 11, fill: C.gold, stroke: '#B8902C', 'stroke-width': 3 }));
    const t = 169.5 + i * .14; c.k(t0, { o: 0 }).k(t, { o: 0, x: 0, y: 0 }).k(t + .05, { o: 1 }).k(t + .7, { x: -40 + i * 40, y: -130 - i * 20, o: 0 }, 'o'); sfx('clink', t, .3); });
  // the door closes on him
  const door = G(sc.svg, `<rect x="1170" y="300" width="500" height="570" rx="8" fill="#22385A" stroke="#16253D" stroke-width="8"/>
     <rect x="1210" y="340" width="420" height="220" rx="8" fill="none" stroke="#2E4A72" stroke-width="7"/><rect x="1210" y="600" width="420" height="230" rx="8" fill="none" stroke="#2E4A72" stroke-width="7"/>
     <circle cx="1222" cy="600" r="14" fill="${C.mist}"/>`);
  N(door, { anchor: 'right center' }).k(t0, { sx: .02, o: 0 }).k(171.75, { sx: .02, o: 0 }).k(171.8, { o: 1 }).k(172.35, { sx: 1 }, 'o5');
  sfx('door', 172.3, .9);
  N(S(sc.svg, 'rect', { x: 1180, y: 868, width: 480, height: 8, fill: C.amber })).k(t0, { o: 0 }).k(172.4, { o: 0 }).k(172.8, { o: .85 }).k(178.3, { o: .85 }).k(178.45, { o: 0 });
  const waves = N(G(sc.svg, `<path d="M 1140 400 q -22 36 0 72 M 1112 382 q -34 54 0 108 M 1084 366 q -46 70 0 140" stroke="${C.amber}" stroke-width="6" fill="none" stroke-linecap="round"/>`));
  waves.on((t, v) => { v.o = (t > 174.1 && t < 178.35) ? .25 + .35 * Math.abs(Math.sin(t * 7)) : 0; });
  sfx('murmur', 174.0, .55); sfx('click', 178.35, .8);
  const mom = place(sc.svg, momFlat(), 1110, 905, 2.1); mom.slide(178.6, .7, -80, 0); mom.breathe(.01, 3.2);
  const eye = Icon(sc.svg, 'eye', 1110, 545, 110, C.amber, { fill: '#2A2410', stroke: C.amber, r: 70 }); eye.pop(180.2, .5); sfx('pop', 180.2, .6);
  rows.forEach((r, i) => r.pulse(180.3 + i * .06, 181.1, .04, .35));
  [...rows, hdr].forEach(r => r.k(181.4, { o: 1 }).k(181.9, { o: .2 }).k(187.3, { o: .2 }).k(187.8, { o: 0 }));
  // "it's just adolescence" — the excuse cracks
  const thought = bubble(`هذه مراهقة… <span class="b2" style="display:inline-block">وستمرّ</span>`, 640, 560, { size: 58, tail: 'think', pad: '20px 44px', rad: 60 });
  thought.pop(183.65, .6, .4); sfx('pop', 183.65, .6);
  N(thought.inner.querySelector('.b2')).k(t0, { o: 0 }).k(185.15, { o: 0 }).k(185.5, { o: 1 });
  const crk = G(top, `<g transform="translate(640,560)"><path pathLength="1" d="M 20 -70 L -10 -20 L 30 10 L -20 70 M -10 -20 L -90 -40 M 30 10 L 120 20 M -20 70 L -70 60" stroke="${C.navy}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`);
  const crN = N(crk); crk.querySelectorAll('path').forEach(p => N(p).draw(186.55, .3, 'o')); sfx('crack', 186.55, .9);
  [thought, crN].forEach(n => n.k(187.2, { y: 0, r: 0, o: 1 }).k(187.9, { y: 280, r: 10, o: 0 }, 'i'));
  // the change grows in silence
  const fid = blurDef(top, 16), cloud = S(top, 'g', { filter: `url(#${fid})` });
  [[0, 0, 170], [150, -60, 130], [-160, -40, 140], [90, 110, 150], [-120, 120, 140], [230, 60, 110], [-250, 80, 100]]
    .forEach(([dx, dy, r]) => S(cloud, 'circle', { cx: 1420 + dx, cy: 600 + dy, r, fill: '#04070C' }));
  N(cloud, { origin: [1420, 600] }).k(t0, { s: .02, o: 0 }).k(187.6, { s: .02, o: 0 }).k(187.8, { o: .94 }).k(190.6, { s: .95 }, 'io').k(191.7, { s: 1.4 }, 'sine').k(END, { s: 7.5 }, 'i');
  sfx('riser', 189.8, .6);
  const ln1 = T('لا يختفي…', { x: 560, y: 470, size: 66, w: 800, c: C.fog, parent: tt }); ln1.up(189.55, .6, 20);
  const ln2 = T(`بل <span style="color:${C.coral}">يكبرُ</span> في صمت`, { x: 560, y: 600, size: 76, w: 900, parent: tt }); ln2.blurIn(190.6, .7, 14);
  [ln1, ln2].forEach(n => n.k(192.3, { o: 1 }).k(192.9, { o: 0 }));
  eye.k(187.4, { o: 1 }).k(187.9, { o: 0 });
  sc.camera.k(t0, focus(1, 960, 540)).k(171.5, focus(1.03, 1000, 560), 'sine').k(180.0, focus(1.05, 1160, 580), 'sine').k(182.5, focus(1, 900, 560), 'io').k(END, focus(1.06, 1200, 600), 'sine');
});

/* -------------------------------------------------------------- S08 · ILLUSION 3: CLOSENESS */
BUILDERS.push(function s08() {
  const t0 = seg('s08').start - .35, END = seg('s09').start + .15;
  const sc = new Scene('s08', t0, END);
  bgGrad(sc.svg, '#101C2E', '#04080E', false);
  fadeScene(sc, t0, .5, 0, 0);
  chapter('الوهم الثالث', 193.6, 195.2);
  // the street at night
  const st = S(sc.svg, 'g'); const stN = N(st); const lampId = uid('lamp');
  G(st, `<defs><radialGradient id="${lampId}" cx=".5" cy="0" r="1"><stop offset="0" stop-color="${C.amber}" stop-opacity=".34"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient></defs>
    ${[[60, 360, 230], [300, 300, 180], [520, 410, 160], [1290, 430, 150], [1460, 320, 210], [1690, 280, 260]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${640 - y}" fill="#0F1A2B"/>`).join('')}
    ${Array.from({ length: 26 }, (_, i) => { const b = [[60, 360, 230], [300, 300, 180], [520, 410, 160], [1290, 430, 150], [1460, 320, 210], [1690, 280, 260]][i % 6];
      return `<rect x="${(b[0] + 16 + rnd(i * 3) * (b[2] - 40)).toFixed(0)}" y="${(b[1] + 20 + rnd(i * 7) * (600 - b[1] - 40)).toFixed(0)}" width="16" height="22" fill="${C.amber}" opacity="${(.1 + rnd(i) * .3).toFixed(2)}"/>`; }).join('')}
    <path d="M -100 1080 L 800 640 L 1120 640 L 2020 1080 Z" fill="#0B1420"/><rect x="-100" y="636" width="2120" height="8" fill="#18263A"/>
    ${[0, 1, 2, 3].map(i => { const yy = 676 + i * i * 34 + i * 40, h = 14 + i * 9, w = 8 + i * 5; return `<rect x="${960 - w / 2}" y="${yy}" width="${w}" height="${h}" fill="#2E3D52"/>`; }).join('')}
    ${[[430, 1], [1490, -1]].map(([x, s]) => `<path d="M ${x + s * 50 - 30} 400 L ${x + s * 50 - 210} 1080 L ${x + s * 50 + 210} 1080 L ${x + s * 50 + 30} 400 Z" fill="url(#${lampId})"/>
       <path d="M ${x} 1080 V 430 q 0 -40 ${s * 50} -40" stroke="#26344A" stroke-width="14" fill="none" stroke-linecap="round"/>
       <rect x="${x + s * 50 - 32}" y="382" width="64" height="18" rx="9" fill="#26344A"/><circle cx="${x + s * 50}" cy="402" r="10" fill="${C.gold}"/>`).join('')}`);
  [[700, 940, .52], [1270, 915, .46], [1010, 760, .3]].forEach(([x, y, s], i) => {
    const h = place(st, `<g stroke="#56466A" stroke-width="${(4 / s).toFixed(1)}">${hooded('#221A2E')}</g>`, x, y, s);
    h.k(t0, { o: 0, y: 30 }).k(197.9 + i * .2, { o: 0, y: 30 }).k(198.5 + i * .2, { o: 1, y: 0 }, 'o'); h.float(4, 3 + i * .4, i * .3, .6); });
  sfx('whoosh', 198.0, .4);
  const c1 = Words('«الخطرُ يأتي دائمًا من الشارع', { y: 190, size: 60, w: 900 }, 0, [195.6, 196.3, 196.55, 196.9, 197.1], 'up');
  const c2 = Words(`ومن <b style="color:${C.coral}">وجوهٍ</b> <b style="color:${C.coral}">غريبة</b>»`, { y: 272, size: 56, w: 800, c: C.fog }, 0, [198.0, 198.4, 198.8], 'up');
  const bigX = crossAt(sc.svg, 960, 780, 430, 200.3, C.coral, 12); sfx('hit', 200.3, .5);
  [c1, c2].forEach(n => n.k(201.3, { o: 1 }).k(201.8, { o: 0 }));
  [stN, bigX].forEach(n => n.k(201.5, { o: 1 }).k(202.1, { o: 0 }, 'io'));
  // the network of closeness
  const AX = 960, AY = 560;
  const netL = S(sc.svg, 'g');
  const avId = uid('av');
  const av = place(sc.svg, `<defs><clipPath id="${avId}"><circle cx="0" cy="0" r="104"/></clipPath></defs>
      <circle cx="0" cy="0" r="112" fill="#1E3352"/>
      <g clip-path="url(#${avId})"><g transform="translate(0,410) scale(.95)">${adamTorso()}${adamHead()}</g></g>
      <circle class="ring" cx="0" cy="0" r="112" fill="none" stroke="currentColor" stroke-width="8"/>`, AX, AY, 1);
  av.pop(201.95, .6, .4); sfx('pop', 201.95, .6);
  N(av.g.querySelector('.ring')).k(t0, { col: C.amber }).k(216.0, { col: C.amber }).k(216.4, { col: C.coral }).pulse(216.4, END, .03, .7);
  NP(av.g, 'eyes').blinks([], 3.3, .5);
  NP(av.g, 'mouthN').k(218.3, { o: 1 }).k(218.6, { o: 0 }); NP(av.g, 'mouthW').k(218.3, { o: 0 }).k(218.6, { o: 1 });
  const near = Words(`الخطرُ يصلُ عن طريقِ <b style="color:${C.amber}">القُرب</b>`, { y: 905, size: 62, w: 900 }, 0, [201.95, 202.4, 202.85, 203.0, 203.25], 'up');
  near.k(204.0, { o: 1 }).k(204.3, { o: 0 });
  const strg = place(sc.svg, `<g stroke="#56466A" stroke-width="8">${hooded('#2B2238')}</g>`, 560, 740, .52);
  strg.k(t0, { o: 0 }).k(204.2, { o: 0, x: -150 }).k(204.6, { o: 1, x: 0 }, 'o');
  const x1 = crossAt(sc.svg, 560, 600, 230, 204.95);
  const ntS = T('لا يحتاجُ إلى غريب…', { y: 905, size: 58, w: 800, c: C.fog }); ntS.up(204.3, .5, 16);
  [strg, x1, ntS].forEach(n => n.k(205.6, { o: 1 }).k(205.95, { o: 0 }));
  const fr = Icon(sc.svg, 'person', 730, 560, 120, C.amber, { fill: '#2A2410', stroke: C.amber, r: 74 }); fr.pop(205.8, .5); sfx('pop', 205.8, .6);
  const frT = T(`بل إلى <span style="color:${C.amber}">صديق</span>`, { y: 905, size: 66, w: 900 }); frT.up(205.85, .5, 16);
  [fr, frT].forEach(n => n.k(206.75, { o: 1 }).k(207.05, { o: 0 }));
  const nodes = [['school', 'زميلٌ في الفصل', 1380, 330, 207.0], ['person', 'صديقٌ في النادي', 1420, 790, 208.5],
                 ['party', 'شخصٌ في حفلة', 500, 790, 209.8], ['group', 'مجموعةٌ على الهاتف', 540, 330, 211.3]];
  nodes.forEach(([ic, lab, x, y, t], i) => {
    N(S(netL, 'path', { d: `M ${AX} ${AY} L ${x} ${y}`, pathLength: 1, stroke: 'currentColor', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: .75 }))
      .k(t0, { col: C.amber }).draw(t - .12, .45, 'o').k(213.5 + i * .1, { col: C.amber }).k(214.0 + i * .1, { col: C.coral });
    Icon(sc.svg, ic, x, y, 130, C.cream, { fill: '#1E3352', stroke: '#34507A', r: 70 }).pop(t, .5);
    T(lab, { x, y: y + 106, size: 36, w: 800 }).up(t + .1, .5, 14); sfx('pop', t, .6);
    const p = S(netL, 'circle', { r: 9, fill: C.coral });
    N(p).on((tt, v) => { if (tt < 213.7 || tt > END) { v.o = 0; return; } const u = ((tt - 213.7) * .75 + i * .27) % 1;
      p.setAttribute('cx', (x + (AX - x) * u).toFixed(1)); p.setAttribute('cy', (y + (AY - y) * u).toFixed(1)); v.o = Math.sin(u * Math.PI); });
  });
  bubble('جرِّبْ، لن يحدثَ شيء', 1380, 168).pop(216.2, .5); sfx('notif', 216.2, .7);
  bubble('خُذْ هذا، ستشعرُ بتحسُّن', 500, 628).pop(218.2, .5); sfx('notif', 218.2, .7);
  bubble('هذا مجرّدُ دواء', 1420, 628).pop(220.7, .5); sfx('notif', 220.7, .7);
  sc.camera.k(t0, focus(1.08, 960, 600)).k(199.6, focus(1, 960, 560), 'sine').k(201.6, focus(1, 960, 560)).k(202.4, focus(1.05, 960, 560), 'o')
    .k(206.8, focus(1.05, 960, 560)).k(207.6, focus(1, 960, 560), 'io').k(END - .45, focus(1.03, 960, 560), 'sine').k(END, focus(1.25, 700, 560), 'i');
  sfx('whoosh', END - .45, .8);
  fadeScene(sc, 0, 0, END - .3, .3);
});

/* -------------------------------------------------------------- S09 · THE DOMINO CHAIN */
BUILDERS.push(function s09() {
  const t0 = seg('s09').start - .3, END = 247.0;
  const sc = new Scene('s09', t0, END);
  bgGrad(sc.svg, '#18293F', '#0A1322', true); dotGrid(sc.svg); dust(sc.svg, 16, C.cream, .1, 51);
  fadeScene(sc, t0, .4, 0, 0);
  const BY = 760, XS = [1460, 1140, 820, 500], LAB = ['الفضول', 'تجربة', 'عادة', 'اعتماد'];
  const dom = S(sc.svg, 'g'); const domN = N(dom);
  G(dom, `<rect x="-100" y="${BY}" width="2120" height="8" fill="#2A3F63"/>`);
  const clipId = uid('cl'); G(dom, `<defs><clipPath id="${clipId}"><rect x="-200" y="-400" width="2400" height="${BY + 404}"/></clipPath></defs>`);
  const tg = S(dom, 'g', { 'clip-path': `url(#${clipId})` });
  const tiles = XS.map((x, i) => {
    const g = S(tg, 'g');
    const face = S(g, 'rect', { x: x - 60, y: BY - 330, width: 120, height: 330, rx: 16, fill: C.cream, stroke: '#0A1322', 'stroke-width': 5 });
    G(g, `<rect x="${x - 42}" y="${BY - 168}" width="84" height="6" rx="3" fill="#BDB29C"/><circle cx="${x}" cy="${BY - 250}" r="11" fill="${C.navy}"/><circle cx="${x}" cy="${BY - 86}" r="11" fill="${C.navy}"/>
      ${i % 2 ? `<circle cx="${x - 28}" cy="${BY - 112}" r="10" fill="${C.navy}"/><circle cx="${x + 28}" cy="${BY - 60}" r="10" fill="${C.navy}"/>` : `<circle cx="${x - 28}" cy="${BY - 278}" r="10" fill="${C.navy}"/><circle cx="${x + 28}" cy="${BY - 222}" r="10" fill="${C.navy}"/>`}`);
    const n = N(g, { origin: [x - 60, BY] }); const tr = 223.1 + i * .28;
    n.k(t0, { o: 0, y: 340 }).k(tr, { o: 0, y: 340 }).k(tr + .1, { o: 1 }).k(tr + .55, { y: 0 }, 'back'); sfx('click', tr + .3, .4);
    return { n, tf: N(face) };
  });
  const labs = LAB.map((l, i) => { const n = T(l, { x: XS[i], y: BY + 86, size: 56, w: 900, c: 'inherit' }); n.k(t0, { col: C.mist }); n.up(223.3 + i * .28, .5, 16); return n; });
  const arrows = [1300, 980, 660].map((x, i) => { const a = Icon(sc.svg, 'arrowL', x, BY + 86, 54, C.mist, null, 10); a.draw([228.75, 230.55, 232.4][i], .3, 'o'); return a; });
  const ball = place(dom, `<circle cx="0" cy="0" r="26" fill="${C.amber}"/><path d="M -26 0 H 26" stroke="${C.navy}" stroke-width="5"/>`, 1546, BY - 26, 1);
  ball.k(t0, { o: 0 }).k(226.5, { o: 0, x: 440, r: 0 }).k(226.6, { o: 1 }).k(227.95, { x: 0, r: -400 }, 'o'); sfx('swipe', 226.6, .4); sfx('click', 227.95, .6);
  const act = [228.0, 229.05, 230.9, 232.75], tips = [228.7, 230.5, 232.35, 232.75];
  act.forEach((t, i) => { const last = i === 3;
    labs[i].k(t - .05, { col: C.mist, s: 1 }).k(t + .15, { col: last ? C.coral : C.amber, s: 1.18 }, 'o').k(t + .5, { s: 1 }, 'o');
    tiles[i].tf.k(t0, { fill: C.cream }).k(t - .05, { fill: C.cream }).k(t + .15, { fill: last ? C.coral : C.amber }); });
  tiles.forEach((tl, i) => { const t = tips[i];
    if (i < 3) tl.n.k(t, { r: 0 }).k(t + .35, { r: -37 }, 'i').k(tips[i + 1], { r: -37 }).k(tips[i + 1] + .45, { r: -80 }, 'i');
    else tl.n.k(t, { r: 0 }).k(t + .5, { r: -88 }, 'bounce'); });
  [229.05, 230.85, 232.7].forEach(t => sfx('clack', t, .9)); sfx('thud', 233.15, 1); sc.camera.shake(233.15, .45, 9, 40);
  const heavy = N(S(sc.svg, 'rect', { x: -100, y: -100, width: 2120, height: 1280, fill: C.coral })); heavy.k(t0, { o: 0 }).k(233.15, { o: 0 }).k(233.2, { o: .16 }, 'lin').k(233.7, { o: 0 }, 'o');
  [domN, ...labs, ...arrows].forEach(n => n.k(233.8, { o: 1 }).k(234.3, { o: 0 }, 'io'));
  // it doesn't look scary
  const al = Icon(sc.svg, 'alert', 960, 450, 250, C.cream, { fill: C.coral, r: 70 }, 8); al.pop(234.4, .6); sfx('hit', 234.4, .5);
  al.k(235.55, { s: 1, r: 0 }).k(236.05, { s: 0, r: 25 }, 'i'); sfx('swipe', 235.6, .4);
  const nf = Words(`لا تبدو <b style="color:${C.amber}">مخيفةً</b> أبدًا`, { y: 740, size: 68, w: 900 }, 0, [235.6, 236.0, 236.4, 237.0], 'up');
  nf.k(237.6, { o: 1 }).k(238.0, { o: 0 });
  const objs = [['pill', 'دواء', 1400, 239.0, '#F3C6D3'], ['bottle', 'شراب', 960, 239.7, '#BFE3D9'], ['pocket', 'شيءٌ صغيرٌ في الجيب', 520, 240.8, '#F6DDB0']]
    .map(([ic, lab, x, t, bg], i) => { const o = Icon(sc.svg, ic, x, 470, 170, C.navy, { fill: bg, r: 72 }, 8); o.pop(t, .55); o.float(6, 2.6, i * .3);
      const l = T(lab, { x, y: 650, size: 46, w: 800 }); l.up(t + .1, .5, 14); sfx('pop', t, .6); return [o, l]; });
  const eye = Icon(sc.svg, 'eye', 1750, 250, 150, C.fog, null, 7);
  eye.k(t0, { o: 0 }).k(242.1, { o: 0, x: 0 }).k(242.3, { o: .9 }).k(243.5, { x: -1580 / 1.25 }, 'sine').k(243.7, { o: 0 }); sfx('swipe', 242.2, .35);
  objs.forEach(([o, l]) => [o, l].forEach(n => n.k(242.5, { o: 1 }).k(243.0, { o: .35 }).k(243.6, { o: .35 }).k(244.0, { o: 0 })));
  // the danger whispers
  N(S(sc.svg, 'rect', { x: -100, y: -100, width: 2120, height: 1280, fill: '#05080D' })).k(t0, { o: 0 }).k(243.6, { o: 0 }).k(244.2, { o: .78 });
  const wave = S(sc.svg, 'path', { fill: 'none', stroke: C.amber, 'stroke-width': 4, 'stroke-linecap': 'round' });
  N(wave, { origin: [960, 540] }).k(t0, { o: 0 }).k(243.9, { o: 0 }).k(244.3, { o: 1 }).k(246.3, { r: 0 }).k(246.95, { r: 90 }, 'io')
    .on(t => { const amp = t < 246.2 ? 14 + 10 * Math.sin(t * 5) : Math.max(0, 14 * (1 - (t - 246.2) / .4)); let d = '';
      for (let x = 260; x <= 1660; x += 10) { const u = (x - 260) / 1400, env = Math.sin(u * Math.PI);
        d += (x === 260 ? 'M ' : ' L ') + x + ' ' + (540 + Math.sin(x * .045 + t * 9) * amp * env * (.6 + .4 * Math.sin(x * .013 + t * 3))).toFixed(1); }
      wave.setAttribute('d', d); });
  const w1 = T('الخطرُ لا يصرخ…', { y: 390, size: 60, w: 700, c: C.fog, font: 'taj' }); w1.fadeIn(244.1, .8);
  const w2 = T('بل يهمس', { y: 690, size: 64, w: 700, c: C.amber, font: 'taj', ls: 8 }); w2.blurIn(245.7, .9, 10); sfx('shh', 245.65, .45);
  [w1, w2].forEach(n => n.k(246.3, { o: 1 }).k(246.8, { o: 0 }));
  sc.camera.k(t0, focus(1, 960, 560)).k(227.9, focus(1.06, 1250, 560), 'sine').k(233.3, focus(1.06, 700, 560), 'io').k(234.2, focus(1, 960, 540), 'io')
    .k(243.8, focus(1.04, 960, 540), 'sine').k(END, focus(1, 960, 540), 'io');
});
