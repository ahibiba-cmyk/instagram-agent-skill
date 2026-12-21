/* ============================================================================
   Scenes 19–22 + end card: three hours of pressing a remote → the chirp →
   the laugh, the dance and the full boot → the verdict and the rule →
   credit and call to action → end card.
   Times written as numbers come from the voice envelope where speech-to-text
   squeezed several words together (noted next to each group).
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];
/* a car seen from above, facing +x, with its headlight beam */
const carTop = (col = '#3A4660') => `<path d="M 40 -16 L 230 -80 L 230 80 L 40 16 Z" fill="#FFE9A8" opacity=".16"/>
  <rect x="-46" y="-24" width="92" height="48" rx="14" fill="${col}"/><rect x="4" y="-18" width="22" height="36" rx="6" fill="#9FB3C8" opacity=".8"/>
  <rect x="-36" y="-17" width="16" height="34" rx="5" fill="#9FB3C8" opacity=".55"/><circle cx="44" cy="-15" r="5" fill="#FFE9A8"/><circle cx="44" cy="15" r="5" fill="#FFE9A8"/>`;
/* the tangle of narrow streets around Pyramids Street (top view). Alleys run along MZ.xs / MZ.ys. */
const MZ = { xs: [-80, 120, 290, 410, 590, 750, 870, 1030, 1200, 1320, 1490, 1650, 1780, 2000], ys: [330, 455, 545, 680, 790, 905, 1040, 1180] };
function maze(g) {
  const { xs, ys } = MZ; let m = `<rect x="-300" y="-300" width="${W + 600}" height="${H + 600}" fill="#0C1224"/>`;
  for (let i = 0; i < xs.length - 1; i++) {
    m += `<rect x="${xs[i] + 10}" y="-300" width="${xs[i + 1] - xs[i] - 20}" height="510" rx="6" fill="#18213D"/>`;
    for (let j = 0; j < ys.length - 1; j++) {
      const x0 = xs[i] + 10, x1 = xs[i + 1] - 10, y0 = ys[j] + 10, y1 = ys[j + 1] - 10, r = rnd(i * 17 + j * 5 + 3), col = r > .86 ? '#1C2C3E' : '#18213D';
      if (r < .32 && x1 - x0 > 110) { const xm = x0 + (x1 - x0) * (.35 + r * .8);
        m += `<rect x="${x0}" y="${y0}" width="${xm - x0 - 5}" height="${y1 - y0}" rx="6" fill="${col}"/><rect x="${xm + 5}" y="${y0}" width="${x1 - xm - 5}" height="${y1 - y0}" rx="6" fill="${col}"/>`; }
      else if (r > .7 && y1 - y0 > 100) { const ym = y0 + (y1 - y0) * (r - .45);
        m += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${ym - y0 - 5}" rx="6" fill="${col}"/><rect x="${x0}" y="${ym + 5}" width="${x1 - x0}" height="${y1 - ym - 5}" rx="6" fill="${col}"/>`; }
      else m += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="6" fill="${col}"/>`;
    }
  }
  m += `<rect x="-300" y="222" width="${W + 600}" height="90" fill="#26304F"/><path d="M -300 267 H ${W + 300}" stroke="#E8D9A8" stroke-width="5" stroke-dasharray="34 26" opacity=".7"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${40 + i * 170}" cy="${i % 2 ? 222 : 312}" r="34" fill="url(#GLOW)"/>`).join('')}
    ${[[410, 545], [870, 905], [1320, 680], [1650, 455]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="url(#GLOW)" opacity=".6"/>`).join('')}
    <path d="M 1860 196 l 34 -52 l 34 52 z M 1920 198 l 22 -34 l 22 34 z" fill="#C99A55" opacity=".85"/>`;
  return G(g, m);
}
/* position and heading at fraction u of a polyline (by length) */
function polyAt(pts, u) {
  const L = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let s = clamp(u) * tot;
  for (let i = 0; i < L.length; i++) {
    if (s <= L[i] || i === L.length - 1) { const f = L[i] ? clamp(s / L[i]) : 0, a = pts[i], b = pts[i + 1];
      return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), ang: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI }; }
    s -= L[i];
  }
}
const polyD = pts => 'M ' + pts.map(p => p.join(' ')).join(' L ');
/** grow a dashed path (pathLength 1) between t and t+d without losing its dashes */
function dashDraw(g, markup, t, d, dash = .03, gap = .02, ease = 'io') {
  const n = N(G(g, markup)), el = n.el.querySelector('path');
  return n.on((tt, v) => { const u = Ease[ease](clamp((tt - t) / d)), m = Math.floor(u / (dash + gap)), arr = [];
    for (let i = 0; i < m; i++) arr.push(dash, gap); arr.push(Math.min(dash, u - m * (dash + gap)), 2);
    el.style.strokeDasharray = arr.map(x => x.toFixed(4)).join(' '); if (u <= 0) v.o = 0; });
}
/** a top-view car that drives along pts between t0 and t1 (heading eased round the corners) */
function driveCar(g, pts, t0, t1, col) {
  const c = place(g, carTop(col), 0, 0, 1, { origin: [0, 0] });
  c.on((t, v) => { const u = clamp((t - t0) / (t1 - t0)), p = polyAt(pts, u), p2 = polyAt(pts, Math.min(1, u + .015)), d = Math.hypot(p2.x - p.x, p2.y - p.y);
    v.x = p.x; v.y = p.y; v.r = d > .5 ? Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI : p.ang; });
  return c;
}
/* the dark side street (street level) */
function sideStreet(g) {
  sky(g, 'night'); G(g, skyline(23, 720, '#0E1530', C.sodium, .5));
  G(g, `<rect x="-200" y="420" width="560" height="520" fill="#151C33"/><rect x="1580" y="380" width="560" height="560" fill="#151C33"/>
    ${[[60, 520], [200, 640], [1700, 480], [1850, 620], [1720, 760]].map(([x, y]) => `<rect x="${x}" y="${y}" width="70" height="90" rx="4" fill="${C.sodium}" opacity=".16"/>`).join('')}`);
  ground(g, 900, '#0F1426', '#1B2340');
  place(g, lampPost(520), 300, 900, 1); G(g, `<circle cx="372" cy="366" r="150" fill="url(#GLOW)" opacity=".5"/><ellipse cx="380" cy="905" rx="220" ry="26" fill="#FFD27A" opacity=".08"/>`);
}
/** world position of a man's hand (guy(): arms hang from (±78,-334), hand 156 below) from the arm's rotation keys */
function handAt(a, side, x0, y0, sc, t, w = 70) {
  const px = side > 0 ? w - 8 + 16 : -w - 24 + 16, r = a.P(side > 0 ? 'armR' : 'armL').val('r', t) * Math.PI / 180;
  return [x0 + (a.val('x', t) + px - 156 * Math.sin(r)) * sc, y0 + (a.val('y', t) - 334 + 156 * Math.cos(r)) * sc];
}
const waves = (col = C.cyan) => [0, 1, 2].map(i => `<path d="M ${20 + i * 26} -${30 + i * 16} Q ${44 + i * 30} 0 ${20 + i * 26} ${30 + i * 16}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
/** radio waves leaving a remote at each press time */
function signal(g, x, y, s, times, rot = 0) {
  const n = place(g, `<g transform="rotate(${rot})">${waves()}</g>`, x, y, s); n.k(0, { o: 0 });
  for (const t of times) n.k(t, { o: 0, s: .6 }).k(t + .08, { o: 1 }).k(t + .55, { o: 0, s: 1.35 }, 'o');
  return n;
}

/* -------------------------------------------------------------- S19 · THREE HOURS IN THE MAZE — THE CHIRP */
BUILDERS.push(function s19() {
  const q = (k, n = 1, f) => cue('s19', k, n, f), t0 = seg('s19').start - .2, END = seg('s20').start + .2;
  const sc = scene('s19', t0, END), H19 = hud(sc);
  // voice envelope (speech-to-text squeezed these): «من اتنين لخمسة» … «يلفّوا» … «ويدوسوا» … «وخلاص» «هيقفلوا المحضر» … «ومعاه» … «وفجأة» «تيت» «تيت»
  const tFrom = 379.78, tTo = 381.1, tRound = 381.68, tPress = 383.5, tDone = 388.16, tClose = 389.0, tMaher = 394.58, tSudden = 398.22, tBeep1 = 399.34, tBeep2 = 400.08, tMerc = 400.84;
  const tA = tPress - .2, tB2 = q('الكل') - .25, tC1 = q('وائل') - .55, tC2 = tMaher - .25;
  // --- A: the narrow streets around Pyramids Street; three hours, from two to five in the morning
  const A = lay(sc, t0, tA, 0, .35);
  maze(A.g);
  const road = pill('شارع الهرم', C.sodium, { x: 560, y: 267, size: 40, parent: A.d }); road.pop(q('الهرم') - .1, .45); sfx('pop', q('الهرم'), .45);
  const tHours = q('وقعدوا') - .05; road.k(tHours - .1, { o: 1 }).k(tHours + .2, { o: 0 });
  const pinC = place(A.g, pinM(C.magenta), 1115, 262, 1.1); pinC.pop(q('الشوارع') + .3, .45);
  T('الكازينو', { x: 1115, y: 140, size: 34, w: 800, c: tint(C.magenta, .5), parent: A.d }).fadeIn(q('الشوارع') + .5, .4);
  const tangle = [[[410, 330], [410, 545], [590, 545], [590, 680], [750, 680], [750, 905]], [[1320, 330], [1320, 455], [1490, 455], [1490, 680], [1650, 680], [1650, 790], [1780, 790]],
    [[120, 790], [290, 790], [290, 905], [590, 905], [590, 1040]]];
  tangle.forEach((pts, i) => N(G(A.g, `<path pathLength="1" d="${polyD(pts)}" stroke="${C.amber}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`))
    .draw(q('ضيقة') + i * .2, .9, 'io').k(q('وكلها'), { o: 1 }).k(q('وكلها') + .5, { o: 0 }));
  T('ضيّقة… ومتلخبطة', { x: 960, y: 1000, size: 52, w: 900, c: C.cream, parent: A.d }).up(q('ضيقة'), .45, 14).k(q('وكلها') - .2, { o: 1 }).k(q('وكلها') + .1, { o: 0 });
  sfx('whoosh', q('ضيقة'), .4);
  const alleys = pill(`حواري وعزب`, C.amber, { x: 960, y: 1000, size: 44, parent: A.d }); alleys.pop(q('حواري') - .1, .45).k(tHours + .3, { o: 1 }).k(tHours + .6, { o: 0 }); sfx('pop', q('حواري'), .45);
  // the car of the officers wanders the dark alleys
  const route = [[1180, 267], [1030, 267], [1030, 545], [750, 545], [750, 790], [1200, 790], [1200, 455], [1490, 455], [1490, 905], [590, 905], [590, 680], [290, 680], [290, 455]];
  dashDraw(A.g, `<path pathLength="1" d="${polyD(route)}" stroke="${C.cyan}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`, tHours, tA + .3 - tHours, .012, .008, 'lin');
  driveCar(A.g, route, tHours, tA + .3, '#3A4660').k(0, { o: 0 }).k(tHours - .05, { o: 0 }).k(tHours + .15, { o: 1 });
  sfx('engine', tHours, .45);
  // the clock (fixed on screen): 2:00 → 5:00 in the morning
  const clk = T(`<div style="display:flex;align-items:center;gap:18px"><svg width="112" height="112" viewBox="0 0 120 120" style="display:block">
      <circle cx="60" cy="60" r="52" fill="#0B1020" stroke="${C.amber}" stroke-width="7"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M 60 13 V 22" stroke="${C.fog}" stroke-width="4" transform="rotate(${i * 30} 60 60)"/>`).join('')}
      <g class="hh"><path d="M 60 60 V 34" stroke="${C.cream}" stroke-width="8" stroke-linecap="round"/></g>
      <g class="mh"><path d="M 60 60 V 20" stroke="${C.amber}" stroke-width="5" stroke-linecap="round"/></g><circle cx="60" cy="60" r="6" fill="${C.cream}"/></svg>
      <div style="text-align:right"><div style="font-size:56px;line-height:1.1"><span class="num">٢</span>:٠٠</div><div style="font-size:30px;color:${C.fog}">الصبح</div></div></div>`,
    { x: 260, y: 150, size: 56, w: 800, c: C.cream, bg: 'rgba(11,16,32,.88)', pad: '14px 28px', rad: 24, parent: H19, css: { border: `3px solid ${C.amber}` } });
  clk.pop(tHours, .45).k(tFrom, { num: 2 }).k(tTo, { num: 5 }, 'lin').k(tA, { o: 1 }).k(tA + .3, { o: 0 });
  N(clk.inner.querySelector('.hh'), { origin: [60, 60] }).k(tFrom, { r: 60 }).k(tTo, { r: 150 }, 'lin');
  N(clk.inner.querySelector('.mh'), { origin: [60, 60] }).k(tFrom, { r: 0 }).k(tTo, { r: 1080 }, 'lin');
  for (let i = 0; i < 6; i++) sfx('tick', tFrom + i * .22, .3);
  const hrs = pill('٣ ساعات كاملة', C.cream, { x: 260, y: 268, size: 38, parent: H19 }); hrs.pop(q('تلات') - .05, .4).k(tA, { o: 1 }).k(tA + .3, { o: 0 });
  const dark = T('يلفّوا في الشوارع الضلمة', { x: 960, y: 1000, size: 50, w: 900, c: C.cream, parent: A.d }); dark.up(tRound, .45, 14);
  // --- B1: pressing the remote… hoping a car would chirp
  const B1 = lay(sc, tA, tB2, .35, .35);
  bgGrad(B1.g, '#141B33', '#05070E', true); dust(B1.g, 16, C.cream, .08, 91);
  ground(B1.g, 930, '#0B1020', '#141B33');
  [1120, 1520, 1920].forEach((x, i) => place(B1.g, darkOf(sedan(), '#1A2036'), x, 1000, .72 + i * .02));
  const fob = place(B1.g, keyFob(), 560, 560, 2.6); fob.k(tA, { r: -10 });
  const pressT = [tPress + .1, tPress + .45, tPress + .8, q('أمل', 2) + .2, q('تصفر') + .1];
  const btn = NP(fob.g, 'btn'); btn.k(0, { fill: '#6D7585' });
  for (const t of pressT) { btn.k(t, { s: 1, fill: '#6D7585' }).k(t + .06, { s: .72, fill: C.amber }).k(t + .22, { s: 1, fill: '#6D7585' }); sfx('click', t, .5); }
  signal(B1.g, 680, 430, 1.4, pressT, -25);
  const pr = pill(`${ic('key', C.night, 40, 10)} ويدوسوا على الريموت…`, C.amber, { x: 960, y: 140, size: 46, parent: B1.d }); pr.pop(tPress - .05, .45);
  T('على أمل إن عربية… تصفّر!', { x: 1400, y: 520, size: 58, w: 900, c: C.cream, parent: B1.d }).up(q('أمل', 2) - .15, .45, 14);
  [1120, 1520, 1860].forEach((x, i) => T('؟', { x, y: 760, size: 100, w: 900, c: C.mist, parent: B1.d }).pop(q('عربية') + i * .15, .4).float(8, 1.8, i * .3));
  sfx('pop', q('عربية'), .4);
  const nothing = T('…ولا حاجة', { x: 1400, y: 640, size: 42, w: 800, c: C.mist, font: 'taj', parent: B1.d }); nothing.fadeIn(q('تصفر') + .5, .5);
  // --- B2: everyone gave up… they were about to close the report
  const B2 = lay(sc, tB2, tC1, .35, .35);
  bgGrad(B2.g, '#1E2A4A', '#070A14', true); dust(B2.g, 14, C.cream, .08, 93);
  const faces = [[300, { skin: C.skinD, hair: 'short', hairCol: '#1E1A17', stub: true }, 1.1], [480, WAEL_O, 1.35], [660, { skin: C.skinW, hair: 'short', hairCol: '#2A221D', must: true }, 1.1]];
  const tGive = q('الكل');
  faces.forEach(([x, o, z], i) => { const f = place(B2.g, token(o, i === 1 ? C.amber : C.mist), x, 470, z); f.pop(tB2 + .1 + i * .1, .4);
    f.k(tGive, { y: 0, r: 0 }).k(tGive + .6, { y: 22, r: (i - 1) * 9 }, 'io'); });
  place(B2.g, sweat(), 548, 400, 1.6).pop(tGive + .4, .4);
  const gave = T('الكل يئس…', { x: 480, y: 660, size: 56, w: 900, c: C.cream, parent: B2.d }); gave.up(tGive + .1, .45, 14); sfx('thud', tGive + .3, .35);
  // the report folder: the cover swings shut around its spine (x = 1250)
  G(B2.g, `<rect x="1250" y="380" width="460" height="360" rx="12" fill="#B9925A"/><rect x="1272" y="398" width="410" height="324" rx="6" fill="${C.paper}"/>
    ${[440, 480, 520, 560, 600, 640, 680].map((y, i) => `<path d="M 1300 ${y} H ${i % 3 === 2 ? 1520 : 1650}" stroke="#B9A98C" stroke-width="8" stroke-linecap="round"/>`).join('')}`);
  T('محضر', { x: 1480, y: 330, size: 44, w: 900, c: C.cream, parent: B2.d }).fadeIn(tB2 + .2, .4);
  const cover = N(G(B2.g, `<rect x="1250" y="372" width="472" height="376" rx="14" fill="#C9A66E"/><rect x="1250" y="372" width="30" height="376" rx="8" fill="#A8854F"/>`), { origin: [1250, 560] });
  cover.k(0, { sx: -1 }).k(tClose, { sx: -1 }).k(tClose + .55, { sx: 1 }, 'io'); sfx('page', tClose, .5); sfx('clack', tClose + .5, .6);
  T('وخلاص…', { x: 960, y: 150, size: 60, w: 900, c: C.mist, parent: B2.d }).up(tDone, .45, 14);
  const closeT = T('هيقفلوا المحضر', { x: 1486, y: 840, size: 52, w: 900, c: C.amber, parent: B2.d }); closeT.up(tClose + .1, .45, 14);
  // --- C1: a side street, about a kilometre from the casino
  const C1 = lay(sc, tC1, tC2, .35, .35);
  maze(C1.g);
  const pinC1 = place(C1.g, pinM(C.magenta), 1115, 262, 1.1); pinC1.fadeIn(tC1 - .3, .3);
  T('الكازينو', { x: 1115, y: 140, size: 34, w: 800, c: tint(C.magenta, .5), parent: C1.d }).fadeIn(tC1 - .3, .3);
  const side = N(G(C1.g, `<path pathLength="1" d="M 1650 330 V 790" stroke="${C.cyan}" stroke-width="40" fill="none" stroke-linecap="round" opacity=".25"/>
    <path pathLength="1" d="M 1650 330 V 790" stroke="${C.cyan}" stroke-width="14" fill="none" stroke-linecap="round"/>`));
  side.draw(q('شارع', 2) - .1, .6, 'o');
  const route2 = [[1240, 267], [1650, 267], [1650, 455], [1650, 640]];
  driveCar(C1.g, route2, q('وائل') - .2, q('جانبي') + .4, '#3A4660');
  const sideL = pill('شارع جانبي', C.cyan, { x: 1810, y: 560, size: 40, parent: C1.d }); sideL.pop(q('جانبي') - .1, .45); sfx('pop', q('جانبي'), .45);
  const tKm = q('كيلو');
  dashDraw(C1.g, `<path pathLength="1" d="M 1115 300 Q 1330 470 1640 640" stroke="${C.cream}" stroke-width="6" fill="none" stroke-linecap="round"/>`, tKm - .55, .7);
  const km = pill('حوالي ١ كم', C.cream, { x: 1330, y: 470, size: 44, parent: C1.d }); km.pop(tKm - .05, .45); sfx('ding', tKm, .45);
  // --- C2: street level — Wael and the informant Maher press the remote… and a car chirps
  const C2 = lay(sc, tC2, null, .35);
  sideStreet(C2.g);
  place(C2.g, darkOf(sedan(), '#0A0D18'), 1960, 975, .8);
  const car = actor(C2.g, sedan('#2C313D'), 1380, 975, .85);
  const fF = car.P('flashF'), fB = car.P('flashB'), lF = car.P('lightF'), lB = car.P('lightB');
  lF.k(0, { fill: '#5A5A4A' }); lB.k(0, { fill: '#5A2A24' });
  for (const t of [tBeep1, tBeep2]) { for (const n of [fF, fB]) n.k(t - .02, { o: 0 }).k(t + .06, { o: 1 }, 'o').k(t + .34, { o: 0 }, 'io');
    lF.k(t - .02, { fill: '#5A5A4A' }).k(t + .06, { fill: '#FFF3C4' }).k(t + .34, { fill: '#5A5A4A' }); lB.k(t - .02, { fill: '#5A2A24' }).k(t + .06, { fill: '#FF5A3C' }).k(t + .34, { fill: '#5A2A24' });
    sfx('chirp', t, .9); }
  lF.k(tMerc, { fill: '#5A5A4A' }).k(tMerc + .2, { fill: '#FFE9A8' }); lB.k(tMerc, { fill: '#5A2A24' }).k(tMerc + .2, { fill: '#FF7A5C' });
  const wa = actor(C2.g, CAST.wael(), 520, 960, 1), mh = actor(C2.g, CAST.maher(), 790, 960, 1);
  wa.P('eyes').blinks([tBeep1 + .05], 4.2, .3); mh.P('eyes').blinks([tBeep1 + .05], 3.8, 1.1);
  mh.k(0, { x: -900 }).k(tMaher - .1, { x: -900 }).k(tMaher + .7, { x: 0 }, 'o5'); walk(mh, tMaher - .1, tMaher + .7, 2.4, 16);
  mouthCtl(wa, [[0, 'N'], [tMerc + .1, 'O']]); mouthCtl(mh, [[0, 'N'], [tMerc + .1, 'S']]);
  const tag = T(`ماهر منّاع <span style="font-size:30px;opacity:.8">· مخبر</span>`, { x: 790, y: 370, size: 44, w: 800, c: C.night, bg: C.cream, pad: '6px 26px', rad: 36, parent: C2.d });
  tag.pop(q('ماهر') - .1, .45).k(tSudden - .3, { o: 1 }).k(tSudden, { o: 0 }); sfx('pop', q('ماهر'), .45);
  const wTag = pill('وائل', C.amber, { x: 520, y: 370, size: 40, parent: C2.d }); wTag.pop(tC2 + .2, .4).k(tSudden - .3, { o: 1 }).k(tSudden, { o: 0 });
  // Maher points the remote at the parked cars
  const tPush = q('داسوا') - .1;
  mh.P('armR').k(tPush, { r: 0 }).k(tPush + .35, { r: -100 }, 'back').k(tMerc, { r: -100 }).k(tMerc + .3, { r: -165 }, 'back');
  mh.P('armL').k(tMerc, { r: 0 }).k(tMerc + .3, { r: 165 }, 'back');
  const fob2 = place(C2.g, keyFob(), 0, 0, 1, { origin: [0, 0] });
  fob2.on((t, v) => { const [hx, hy] = handAt(mh, 1, 790, 960, 1, t); v.x = hx + 10; v.y = hy - 14; v.s = .42; v.r = 70; v.o = t > tPush + .15 && t < tMerc + .1 ? 1 : 0; });
  const p2 = [q('الريموت', 2) + .05, q('الريموت', 2) + .45];
  const btn2 = NP(fob2.g, 'btn'); for (const t of p2) { btn2.k(t, { fill: '#6D7585' }).k(t + .06, { fill: C.amber }).k(t + .22, { fill: '#6D7585' }); sfx('click', t, .45); }
  signal(C2.g, 1090, 590, .9, p2, 0);
  const pressed = pill(`${ic('key', C.night, 38, 10)} داسوا على الريموت`, C.amber, { x: 960, y: 140, size: 44, parent: C2.d }); pressed.pop(tPush, .45).k(tSudden - .3, { o: 1 }).k(tSudden, { o: 0 });
  // «وفجأة…» — a held breath, then the chirp
  const vig = N(G(C2.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#03040A"/>`)); vig.k(0, { o: 0 }).k(tSudden, { o: 0 }).k(tSudden + .4, { o: .45 }).k(tBeep1 - .05, { o: .45 }).k(tBeep1 + .1, { o: .12 });
  const sud = T('وفجأة…', { x: 960, y: 200, size: 72, w: 900, c: C.cream, parent: C2.d }); sud.blurIn(tSudden, .5, 12).k(tBeep1 - .1, { o: 1 }).k(tBeep1 + .1, { o: 0 });
  sfx('riser', tSudden - .2, .35);
  [[1250, 690, tBeep1, -8], [1520, 650, tBeep2, 7]].forEach(([x, y, t, rot]) => {
    const b = T('تيت!', { x, y, size: 96, w: 900, c: '#FFF3C4', parent: C2.d, shadow: `0 0 24px ${C.amber}, 0 6px 0 #4A2A08`, css: { transform: `translate(-50%,-50%) rotate(${rot}deg)` } });
    b.pop(t, .35, .3).k(tMerc - .1, { o: 1 }).k(tMerc + .2, { o: 0 }); });
  const spot = N(G(C2.g, `<ellipse cx="1380" cy="900" rx="420" ry="230" fill="url(#GLOW)"/>`)); spot.k(0, { o: 0 }).k(tMerc, { o: 0 }).k(tMerc + .4, { o: 1 });
  const merc = pill(`${ic('car', C.night, 44, 9)} عربية مرسيدس… صفّرت!`, C.amber, { x: 1380, y: 640, size: 52, parent: C2.d }); merc.pop(tMerc + .05, .5); sfx('hit', tMerc + .05, .6);
  [wa, mh].forEach((a, i) => a.on((t, v) => { const u = (t - tMerc - i * .08) / .5; if (u > 0 && u < 1) v.y -= Math.sin(u * Math.PI) * 60; }));
  sc.camera.k(t0, focus(1.0, 960, 540)).k(q('ضيقة'), focus(1.08, 760, 560), 'io').k(tHours, focus(1.0, 960, 560), 'io').k(tA, focus(1.0, 960, 540), 'sine')
    .k(tC1, focus(1.0, 960, 540)).k(tC1 + 1.2, focus(1.15, 1380, 460), 'io').k(tC2 - .3, focus(1.15, 1380, 460)).k(tC2, focus(1.0, 960, 540), 'io').k(tSudden, focus(1.04, 1000, 580), 'sine')
    .k(tBeep1, focus(1.1, 1200, 640), 'io').k(tMerc, focus(1.06, 1100, 600), 'io').k(END, focus(1.08, 1060, 600), 'sine');
  sc.camera.shake(tBeep1, .3, 6); sc.camera.shake(tBeep2, .3, 6);
});

/* -------------------------------------------------------------- S20 · THE LAUGH, THE DANCE — AND THE FULL BOOT */
BUILDERS.push(function s20() {
  const q = (k, n = 1, f) => cue('s20', k, n, f), t0 = seg('s20').start - .2, END = seg('s21').start + .2;
  const sc = scene('s20', t0, END), H20 = hud(sc);
  // voice envelope: «ماهر منّاع» starts at 407.74, «فتحوا العربية» at 422.44
  const tDance = 407.74, tOpenCar = 422.44, tB = tDance - .3, tC = q('وفعلا') - .2;
  // --- A: Wael, telling it later, dying of laughter
  const A = lay(sc, t0, tB, 0, 0);
  officeSet(sc, A.g);
  const wa = actor(A.g, CAST.wael(), 960, 1010, 1.05); deskFront(A.g, 960, 800);
  const tL0 = q('وائل') + .1, tL1 = tB + .3;
  wa.P('eyes').on((t, v) => { if (t > tL0 && t < tL1) v.sy *= .3; }).blinks([], 4.3, .2);
  wa.P('head').on((t, v) => { if (t > tL0 && t < tL1) { v.r += Math.sin(t * 19) * 3.5; v.y += Math.abs(Math.sin(t * 9.5)) * -6; } });
  wa.P('body').on((t, v) => { if (t > tL0 && t < tL1) v.y += Math.abs(Math.sin(t * 9.5)) * 4; });
  mouthCtl(wa, [[0, 'N'], [tL0, 'S']], [[tL0, tL1]], 'O', 11);
  const back = pill('واللي حصل بعدها…', C.cream, { x: 960, y: 390, size: 40, parent: A.d }); back.pop(q('واللي') - .05, .45).k(q('الضحك') - .3, { o: 1 }).k(q('الضحك'), { o: 0 });
  [[1250, 520, -10], [680, 470, 8], [1280, 680, 6], [650, 640, -7]].forEach(([x, y, rot], i) => {
    const h = T('ههههه', { x, y, size: 58, w: 900, c: C.amber, parent: A.d, css: { transform: `translate(-50%,-50%) rotate(${rot}deg)` } }); const ti = tL0 + .1 + i * .55;
    h.k(0, { o: 0 }).k(ti, { o: 0, s: .5, y: 20 }).k(ti + .2, { o: 1, s: 1 }, 'back').k(ti + 1.1, { o: 0, y: -40 }, 'io'); });
  const dead = pill('ميت من الضحك!', C.amber, { x: 960, y: 390, size: 44, parent: A.d }); dead.pop(q('الضحك'), .45); sfx('pop', q('الضحك'), .45);
  // --- B: the side street — Maher dances before anyone opens the car
  const B = lay(sc, tB, tC, 0, .35);
  sideStreet(B.g); sfx('swipe', tB, .45);
  place(B.g, darkOf(sedan(), '#0A0D18'), 1960, 975, .8);
  const car = actor(B.g, sedan('#2C313D'), 1380, 975, .85);
  const w2 = actor(B.g, CAST.wael(), 520, 960, 1), mh = actor(B.g, CAST.maher(), 820, 960, 1);
  w2.P('eyes').blinks([], 4.1, .4); mh.P('eyes').blinks([], 3.6, .9);
  const tD1 = q('ووائل') - .2;
  const inD = t => t > tDance && t < tD1, ph = t => (t - tDance) * 2.4;
  mh.on((t, v) => { if (inD(t)) { v.y -= Math.abs(Math.sin(ph(t) * Math.PI)) * 70; v.r += Math.sin(ph(t) * Math.PI) * 7; } });
  mh.P('armL').on((t, v) => { if (inD(t)) v.r += 125 + Math.sin(ph(t) * 2 * Math.PI) * 35; });
  mh.P('armR').on((t, v) => { if (inD(t)) v.r -= 125 + Math.cos(ph(t) * 2 * Math.PI) * 35; });
  mh.P('legL').on((t, v) => { if (inD(t)) v.r += Math.sin(ph(t) * 2 * Math.PI) * 18; }); mh.P('legR').on((t, v) => { if (inD(t)) v.r -= Math.sin(ph(t) * 2 * Math.PI) * 18; });
  const tSay1 = q('يا') - .05, tSay1e = 416.2, tSay2 = q('يا', 2) - .05, tSay2e = 421.2;
  mouthCtl(mh, [[0, 'S']], [[tDance, tD1], [tSay2, tSay2e]], 'O', 8);
  mouthCtl(w2, [[0, 'S'], [tSay1, 'N']], [[tSay1, tSay1e]]);
  sfx('whistle', tDance + .2, .5);
  ['♪', '♫', '♪', '♫', '♪', '♫'].forEach((n, i) => { const ti = tDance + .2 + i * .62, x = 820 + (i % 2 ? 150 : -150);
    T(n, { x, y: 470, size: 64, w: 900, c: i % 2 ? C.cyan : C.amber, parent: B.d }).k(0, { o: 0 }).k(ti, { o: 0, y: 30 }).k(ti + .2, { o: 1 }).k(ti + 1.2, { o: 0, y: -110 }, 'lin'); });
  const joy = pill('بيرقص ويتنطط… من الفرحة!', C.amber, { x: 820, y: 190, size: 46, parent: B.d }); joy.pop(q('يرقص') - .1, .45).k(tD1, { o: 1 }).k(tD1 + .3, { o: 0 }); sfx('pop', q('يرقص'), .45);
  const lk = Icon(B.g, 'lock', 1380, 700, 96, C.cream, { fill: C.night, stroke: C.amber, r: 72 }, 9); lk.pop(q('حتى') - .1, .45).k(tC, { o: 1 });
  const notYet = T('قبل حتى ما يفتحوا العربية!', { x: 1380, y: 590, size: 44, w: 900, c: C.cream, parent: B.d }); notYet.up(q('حتى'), .45, 12).k(tD1, { o: 1 }).k(tD1 + .3, { o: 0 });
  // Wael: "easy, son…"; Maher: "the car chirped — God has been generous!"
  w2.P('armR').k(tSay1 - .2, { r: 0 }).k(tSay1 + .1, { r: -70 }, 'back').k(tSay1e, { r: -70 }).k(tSay1e + .3, { r: 0 }, 'io');
  const s1 = say('يا ابني اصبر…<br>لما نشوف فيه حاجة جوّه ولا لأ!', 560, 290, { size: 44, parent: B.d }); s1.pop(tSay1 - .1, .4, .5).k(tSay1e, { o: 1 }).k(tSay1e + .3, { o: 0 }); sfx('pop', tSay1, .45);
  const s2 = say('يا باشا، مدام العربية صفّرت…<br>يبقى ربنا كرمنا!', 840, 290, { size: 44, parent: B.d }); s2.pop(tSay2 - .1, .4, .5); sfx('pop', tSay2, .45);
  const tGod = q('ربنا');
  mh.P('armL').k(tGod - .1, { r: 0 }).k(tGod + .25, { r: 150 }, 'back'); mh.P('armR').k(tGod - .1, { r: 0 }).k(tGod + .25, { r: -150 }, 'back');
  // --- C: they open the boot… full of hashish
  const Cc = lay(sc, tC, null, .35);
  bgGrad(Cc.g, '#161D33', '#05070E', true); ground(Cc.g, 900, '#0F1426', '#1B2340');
  const bricks = Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6;
    return `<g transform="translate(${-225 + c * 90},${-212 + r * 50}) scale(.9)"><g data-k="b${i}">${brick(r % 2 ? '#6E5236' : '#7C5E3E')}</g></g>`; }).join('');
  const rear = place(Cc.g, `<ellipse cx="0" cy="8" rx="430" ry="22" fill="#000" opacity=".45"/>
    <path d="M -280 -270 L -220 -420 L 220 -420 L 280 -270 Z" fill="#3A4660"/><path d="M -250 -284 L -200 -404 L 200 -404 L 250 -284 Z" fill="#1E2638"/>
    <path d="M -400 -40 Q -404 -240 -330 -270 L 330 -270 Q 404 -240 400 -40 L 400 20 L -400 20 Z" fill="#2C313D"/>
    <rect x="-300" y="-252" width="600" height="190" rx="18" fill="#08090D"/>${bricks}
    <rect x="-392" y="-170" width="70" height="44" rx="10" fill="#C0392B"/><rect x="322" y="-170" width="70" height="44" rx="10" fill="#C0392B"/>
    <rect x="-130" y="-40" width="260" height="40" rx="6" fill="#E8E2D2"/><path d="M -400 -16 H 400" stroke="#1A1D24" stroke-width="10"/>
    <g data-k="lid"><path d="M -320 -264 L 320 -264 L 300 -62 L -300 -62 Z" fill="#363C4A"/><path d="M -300 -120 H 300" stroke="#262B36" stroke-width="6"/></g>`, 960, 900, 1.25);
  const tLid = tOpenCar;
  NP(rear.g, 'lid', { origin: [0, -264] }).k(tLid - .05, { sy: 1 }).k(tLid + .45, { sy: -.5 }, 'back'); sfx('unlock', tLid - .1, .6); sfx('door', tLid + .1, .5);
  const tFound = q('لقوها');
  for (let i = 0; i < 18; i++) NP(rear.g, 'b' + i).k(0, { o: .35 }).k(tFound + i * .03, { o: .35, s: 1 }).k(tFound + i * .03 + .12, { o: 1, s: 1.12 }).k(tFound + i * .03 + .3, { s: 1 }, 'o');
  const glow = N(G(Cc.g, `<ellipse cx="960" cy="700" rx="520" ry="240" fill="url(#GLOW)"/>`)); glow.k(0, { o: 0 }).k(tLid + .2, { o: 0 }).k(tLid + .6, { o: 1 });
  const beams = N(G(Cc.g, `<path d="M 120 120 L 760 560 L 600 720 Z" fill="#FFF6D8" opacity=".12"/><path d="M 1800 120 L 1160 560 L 1320 720 Z" fill="#FFF6D8" opacity=".12"/>`));
  beams.k(0, { o: 0 }).k(tLid, { o: 0 }).k(tLid + .4, { o: 1 }).on((t, v) => { v.r = Math.sin(t * 1.3) * 2; });
  const really = pill('وفعلًا…', C.cream, { x: 960, y: 140, size: 48, parent: Cc.d }); really.pop(q('وفعلا') - .05, .45).k(tLid - .2, { o: 1 }).k(tLid + .1, { o: 0 });
  T('فتحوا العربية', { x: 960, y: 230, size: 56, w: 900, c: C.cream, parent: Cc.d }).up(tLid - .1, .45, 14).k(tFound - .2, { o: 1 }).k(tFound, { o: 0 });
  Cc.d.appendChild(stamp('مليانة حشيش!', 960, 300, q('حشيش') - .1, C.red, -6, 88).el);
  sfx('chime', tFound + .2, .45);
  sc.camera.k(t0, focus(1.28, 960, 690)).k(tB - .01, focus(1.34, 960, 680), 'sine').k(tB, focus(1.0, 960, 540)).k(tDance + 1, focus(1.04, 900, 560), 'sine')
    .k(tSay1, focus(1.06, 760, 520), 'io').k(tSay2, focus(1.06, 900, 520), 'io').k(tC, focus(1.0, 960, 540), 'io').k(tFound, focus(1.12, 960, 640), 'io')
    .k(END, focus(1.14, 960, 640), 'sine');
});

/* -------------------------------------------------------------- S21 · THE VERDICT — THE RULE — THE KNOCKOUT */
BUILDERS.push(function s21() {
  const q = (k, n = 1, f) => cue('s21', k, n, f), t0 = seg('s21').start - .2, END = seg('s22').start + .2;
  const sc = scene('s21', t0, END), H21 = hud(sc);
  // voice envelope: «مؤبّد» 433.85, «وفلوسه» 434.75, «مهما» 439.71, «الحق» 441.25, «مفيش» 443.01, «ولا اتنين» 448.71, «بس القانون» 449.59, «بالضربة القاضية» 451.95
  const tLife = 433.85, tMoney = 434.75, tAny = 439.71, tTruth = 441.25, tNone = 443.01, tR2 = 448.95, tLaw = 449.59, tKO = 451.95;
  const tB = q('والحكاية') - .2, tC = tNone - .25, tD = q('ممكن') - .25;
  // --- A: a month of patience; the smartest man in the world falls
  const A = lay(sc, t0, tB, 0, .35);
  bgGrad(A.g, '#1E2A4A', '#070A14', true); dust(A.g, 18, C.cream, .1, 101);
  const cal = T(`<div style="display:flex;align-items:center;gap:22px">${svgI('calendar', C.amber, 110, 8)}<div><span class="num">١</span> <span style="font-size:52px">يوم</span></div></div>`,
    { x: 560, y: 470, size: 110, w: 900, c: C.cream, bg: 'rgba(11,16,32,.86)', pad: '20px 44px', rad: 28, parent: A.d, css: { border: `3px solid ${C.amber}` } });
  cal.pop(q('بعد') - .05, .45).k(q('شهر') - .1, { num: 1 }).k(q('الصبر') + .3, { num: 30 }, 'o').k(q('التاجر') - .3, { o: 1 }).k(q('التاجر'), { o: 0 });
  T('شهر كامل من الصبر', { x: 560, y: 650, size: 50, w: 900, c: C.amber, parent: A.d }).up(q('الصبر') - .1, .45, 14).k(q('التاجر') - .3, { o: 1 }).k(q('التاجر'), { o: 0 });
  const hg = Icon(A.g, 'hourglass', 560, 260, 110, C.amber, null, 8); hg.pop(q('شهر'), .4).on((t, v) => { v.r += clamp((t - q('شهر')) / 1.4) * 180; }).k(q('التاجر') - .3, { o: 1 }).k(q('التاجر'), { o: 0 });
  sfx('tick', q('شهر'), .35); sfx('tick', q('شهر') + .4, .3); sfx('tick', q('شهر') + .8, .3);
  const wh = actor(A.g, CAST.whale(), 1300, 1080, 1.2); wh.k(0, { o: 0, x: 300 }).k(q('التاجر') - .2, { o: 0, x: 300 }).k(q('التاجر') + .3, { o: 1, x: 0 }, 'o5');
  wh.P('eyes').blinks([], 4.2, .4);
  const tFall = q('وقع');
  mouthCtl(wh, [[0, 'N'], [q('فاكر'), 'S'], [tFall, 'F'], [tFall + .3, 'O'], [tFall + .9, 'F']]);
  const crown = Icon(A.g, 'crown', 1300, 400, 130, C.gold, null, 9);
  crown.pop(q('فاكر') - .1, .45).k(tFall, { x: 0, y: 0, r: 0, o: 1 }).k(tFall + .8, { x: 280, y: 380, r: 130, o: 0 }, 'i'); sfx('chime', q('فاكر'), .4); sfx('whoosh', tFall + .1, .5);
  const smart = say('أذكى واحد في الدنيا!', 820, 300, { tail: 'think', size: 50, parent: A.d }); smart.pop(q('أذكى') - .15, .45, .5).k(tFall - .2, { o: 1 }).k(tFall + .1, { o: 0 });
  flash(sc, tFall, '#E63946', .45, .5); sfx('hit', tFall, .6);
  wh.P('armL').k(tFall + .15, { r: 0 }).k(tFall + .45, { r: -29 }, 'o'); wh.P('armR').k(tFall + .15, { r: 0 }).k(tFall + .45, { r: 29 }, 'o');
  N(G(A.g, `<circle cx="1300" cy="842" r="90" fill="url(#GLOWC)" opacity=".55"/>`)).k(0, { o: 0 }).fadeIn(tFall + .4, .4);
  const cuffs = Icon(A.g, 'cuffs', 1300, 836, 150, '#E3E7EE', null, 11); cuffs.pop(tFall + .4, .4); sfx('lock', tFall + .45, .7);
  const caught = pill(`${ic('shield', C.night, 40, 10)} في إيد المكافحة`, C.cyan, { x: 1300, y: 200, size: 48, parent: A.d }); caught.pop(q('المكافحة') - .1, .45); sfx('pop', q('المكافحة'), .45);
  // the gavel: handle pivots at its end (0,0), the head strikes the block at x ≈ -240
  const gv = place(A.g, `<rect x="-330" y="62" width="200" height="54" rx="10" fill="#4A2E1A"/><rect x="-320" y="52" width="180" height="16" rx="6" fill="#6B4226"/>
    <g data-k="g"><rect x="-230" y="-10" width="230" height="20" rx="9" fill="#7A4D2C"/><rect x="-268" y="-46" width="76" height="96" rx="14" fill="#6B4226"/>
    <rect x="-276" y="-40" width="92" height="16" rx="6" fill="#55331C"/><rect x="-276" y="24" width="92" height="16" rx="6" fill="#55331C"/></g>`, 700, 470, 1.3);
  gv.k(0, { o: 0 }).k(tLife - .7, { o: 0 }).k(tLife - .5, { o: 1 }).k(tMoney - .1, { o: 1 }).k(tMoney + .2, { o: 0 });
  NP(gv.g, 'g', { origin: [0, 0] }).k(tLife - .5, { r: 40 }).k(tLife - .2, { r: 46 }, 'o').k(tLife, { r: 0 }, 'i'); sfx('thud', tLife, .9); sfx('hit', tLife + .02, .6);
  const life = stamp('مؤبّد', 520, 800, tLife + .05, C.red, -8, 96); A.d.appendChild(life.el); life.k(tMoney - .1, { o: 1 }).k(tMoney + .2, { o: 0 });
  const bank = Icon(A.g, 'bank', 560, 520, 170, C.cream, { fill: '#123A2A', stroke: C.green, r: 74 }, 8); bank.pop(tMoney, .45);
  T('لصالح الدولة', { x: 560, y: 720, size: 54, w: 900, c: C.green, parent: A.d }).up(tMoney + .3, .45, 14);
  for (let i = 0; i < 5; i++) { const c = place(A.g, cash(2), 0, 0, 1, { origin: [0, 0] }); const ti = tMoney + .2 + i * .14;
    c.on((t, v) => { const u = Ease.io(clamp((t - ti) / .75)); v.o = t < ti ? 0 : u < .95 ? 1 : 0; v.x = lerp(1240, 600, u); v.y = lerp(820, 540, u) - Math.sin(u * Math.PI) * 220; v.r = (i - 2) * 14 * (1 - u); v.s = .8; }); }
  sfx('rustle', tMoney + .2, .6); sfx('ding', tMoney + .95, .45);
  // --- B: the rule that never changes
  const B = lay(sc, tB, tC, .35, .35);
  bgGrad(B.g, '#2A2216', '#0A0806', true); dust(B.g, 22, C.amber, .14, 103);
  G(B.g, `<rect x="360" y="250" width="1200" height="620" rx="30" fill="#14110C" stroke="${C.gold}" stroke-width="5"/><rect x="384" y="274" width="1152" height="572" rx="22" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".5"/>`);
  Icon(B.g, 'scale', 960, 250, 120, C.gold, { fill: '#14110C', stroke: C.gold, r: 70 }, 8).pop(q('والحكاية'), .45);
  T('قاعدة عمرها ما بتتغير', { x: 960, y: 400, size: 54, w: 900, c: C.fog, parent: B.d }).up(q('قاعدة') - .15, .45, 12); sfx('page', q('قاعدة'), .4);
  Words('مهما كانت حيلتك…', { y: 540, size: 66, w: 800, c: C.cream, parent: B.d }, 0, [tAny, tAny + .25, tAny + .55], 'up');
  Words(`<b style="color:${C.gold}">الحق</b> <b style="color:${C.gold}">أذكى</b> <b style="color:${C.gold}">وأقوى</b>`, { y: 690, size: 104, w: 900, parent: B.d, shadow: '0 0 30px rgba(242,193,78,.45)' }, 0,
    [tTruth, tTruth + .37, tTruth + .75], 'pop');
  sfx('hit', tTruth, .5); sfx('chime', tTruth + .75, .5);
  // --- C: no dealer ever lived in safety, or enjoyed his money for ever
  const Cc = lay(sc, tC, tD, .35, .35);
  bgGrad(Cc.g, '#1E2A4A', '#070A14', true); dust(Cc.g, 14, C.cream, .08, 105);
  T('مفيش تاجر مخدرات…', { x: 960, y: 220, size: 66, w: 900, c: C.cream, parent: Cc.d }).up(tNone, .45, 14);
  const BIG = { is: 150, t: { size: 52, pad: '30px 54px' } };
  const k1 = card(Cc.d, 'shield', C.cyan, 'عاش في أمان', 1300, 590, BIG), k2 = card(Cc.d, 'money', C.green, 'اتهنّى بفلوسه للأبد', 620, 590, BIG);
  k1.pop(q('تاجر', 2) + .2, .45); k2.pop(q('أو') - .05, .45); sfx('pop', q('تاجر', 2) + .2, .4); sfx('pop', q('أو'), .4);
  [[1300, q('أمان')], [620, q('للأبد')]].forEach(([x, t]) => { const xx = T(svgI('cross', C.red, 200, 14), { x, y: 545, parent: Cc.d, shadow: false });
    xx.k(0, { o: 0 }).k(t, { o: 0, s: 1.6 }).k(t + .18, { o: 1, s: 1 }, 'o'); sfx('swipe', t, .5); sfx('thud', t + .1, .4); });
  // --- D: a few rounds… then the law wins by knockout
  const D = lay(sc, tD, null, .35);
  G(D.g, `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="#0C0F1E"/>
    ${[460, 960, 1460].map(x => `<path d="M ${x} -40 L ${x - 260} 900 L ${x + 260} 900 Z" fill="#FFF6D8" opacity=".05"/>`).join('')}
    <path d="M 140 870 L 1780 870 L 1960 1120 L -40 1120 Z" fill="#26304F"/>
    <rect x="140" y="560" width="26" height="320" rx="6" fill="#8A93A6"/><rect x="1754" y="560" width="26" height="320" rx="6" fill="#8A93A6"/>
    ${[[620, C.red], [700, '#E8E2D2'], [780, C.red]].map(([y, c]) => `<path d="M 153 ${y} H 1767" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`).join('')}`);
  const dealer = place(D.g, token({ skin: C.skinS, hair: 'bald', hairCol: '#2B2320', must: true, glasses: true, brow: 'hard', thickBrow: true }, C.red), 1440, 470, 2.1);
  svgText(dealer.g, 'التاجر', 0, -76, { size: 20, c: C.cream });
  const law = place(D.g, `<circle r="124" fill="#14110C" stroke="${C.gold}" stroke-width="9"/><g transform="translate(-75,-80) scale(1.25)">${icon('scale', C.gold, 7)}</g>`, 480, 470, 1);
  svgText(law.g, 'القانون', 0, -158, { size: 42, c: C.gold });
  dealer.pop(tD + .1, .45); law.pop(tD + .25, .45);
  const rnd1 = T(`الجولة <span class="num">١</span>`, { x: 960, y: 170, size: 54, w: 900, c: C.night, bg: C.cream, pad: '8px 40px', rad: 40, parent: D.d });
  rnd1.pop(q('جولة') - .1, .45).k(q('جولة'), { num: 1 }).k(tR2, { num: 1 }).k(tR2 + .05, { num: 2 }).k(tLaw - .15, { o: 1 }).k(tLaw + .1, { o: 0 }); sfx('ding', q('جولة'), .6); sfx('ding', tR2, .6);
  [[400, q('جولة') + .2], [530, tR2 + .2]].forEach(([y, t]) => Icon(D.g, 'check', 1665, y, 80, C.green, { fill: C.night, stroke: C.green, r: 64 }, 12).pop(t, .4).k(tKO + .2, { o: 1 }).k(tKO + .6, { o: 0 }));
  const fin = pill('الجولة الأخيرة', C.gold, { x: 960, y: 170, size: 54, parent: D.d }); fin.pop(tLaw, .45);
  law.k(tLaw + .2, { s: 1 }).k(tLaw + .6, { s: 1.2 }, 'back').pulse(tLaw + .6, tKO - .35, .05, .6);
  sfx('riser', tKO - 1.4, .5);
  law.k(tKO - .3, { x: 0 }).k(tKO, { x: 700 }, 'i').k(tKO + .5, { x: 480, s: 1.35 }, 'o5');
  dealer.k(tKO, { x: 0, y: 0, r: 0, o: 1 }).k(tKO + .7, { x: 520, y: 260, r: 160, o: 0 }, 'o');
  flash(sc, tKO, '#FFFFFF', .8, .35); sfx('punch', tKO, .9); sfx('hit', tKO + .02, .8); sfx('crack', tKO + .05, .5);
  const ko = T('بالضربة القاضية!', { x: 960, y: 900, size: 104, w: 900, c: '#fff', parent: D.d, shadow: '0 0 34px rgba(242,193,78,.7), 0 8px 0 #4A2A08' });
  ko.k(0, { o: 0 }).k(tKO + .02, { o: 0, s: 1.6 }).k(tKO + .2, { o: 1, s: 1 }, 'o'); ko.shake(tKO + .05, .5, 12);
  place(D.g, sparkle('#FFF0C4'), 1240, 360, 1.2).pop(tKO + .5, .4, .1).on((t, v) => { v.r += t * 80; });
  sc.camera.k(t0, focus(1.04, 960, 560)).k(q('التاجر'), focus(1.0, 960, 540), 'sine').k(tLife, focus(1.06, 860, 600), 'io').k(tB, focus(1.0, 960, 540), 'io')
    .k(tTruth, focus(1.05, 960, 600), 'io').k(tC, focus(1.0, 960, 540), 'io').k(tD, focus(1.0, 960, 540)).k(tKO - .3, focus(1.08, 960, 560), 'io').k(tKO + .4, focus(1.0, 960, 540), 'o')
    .k(END, focus(1.04, 960, 560), 'sine');
  sc.camera.shake(tKO, .5, 16); sc.camera.shake(tFall, .35, 8);
});

/* -------------------------------------------------------------- S22 · CREDIT — CALL TO ACTION */
BUILDERS.push(function s22() {
  const q = (k, n = 1, f) => cue('s22', k, n, f), t0 = seg('s22').start - .2, END = TIMELINE.end_card.start + .05;
  const sc = scene('s22', t0, END), H22 = hud(sc), tB = q('ولو') - .2;
  // --- A: the story as told by Gen. Walid El-Sisi
  const A = lay(sc, t0, tB, 0, .35);
  bgGrad(A.g, '#1B2E4B', '#08101C', true); dust(A.g, 26, C.amber, .12, 111);
  Icon(A.g, 'mic', 960, 280, 150, C.amber, { fill: C.night, stroke: C.amber, r: 72 }, 8).pop(q('القصة') - .05, .45); sfx('pop', q('القصة'), .45);
  T('القصة كما رواها', { x: 960, y: 470, size: 54, w: 800, c: C.fog, parent: A.d }).up(q('حكاها') - .3, .45, 12);
  T('اللواء وليد السيسي', { x: 960, y: 580, size: 96, w: 900, c: C.amber, parent: A.d, shadow: '0 10px 36px rgba(0,0,0,.5)' }).blurIn(q('وليد') - .1, .55, 14);
  T(`في حلقة «<span style="color:${tint(C.magenta, .45)}">الوسيم والكازينو</span>»`, { x: 960, y: 710, size: 56, w: 800, c: C.cream, parent: A.d }).up(q('حلقة') - .05, .45, 12);
  sfx('chime', q('وليد'), .4);
  // --- B: like, subscribe, comment — and the question
  const B = lay(sc, tB, null, .35);
  bgGrad(B.g, '#1E2A4A', '#070A14', true); dust(B.g, 20, C.cream, .1, 113);
  T('لو عجبتك…', { x: 960, y: 190, size: 66, w: 900, c: C.cream, parent: B.d }).up(q('ولو'), .45, 14);
  const btn = (x, name, col, label, t, o = {}) => { const b = Icon(B.g, name, x, 470, 170, col, { fill: C.night, stroke: col, r: 72 }, 8); b.pop(t - .05, .45);
    T(label, { x, y: 640, size: 44, w: 900, c: col, parent: B.d }).up(t + .05, .4, 10); sfx('click', t, .55); sfx('pop', t + .02, .45); return b; };
  const like = btn(1400, 'like', C.cyan, 'لايك', q('لايك'));
  like.k(q('لايك') + .4, { s: 1 }).k(q('لايك') + .55, { s: 1.15 }, 'o').k(q('لايك') + .8, { s: 1 }, 'back');
  const sub = btn(960, 'sub', C.red, 'اشترك', q('وتشترك'));
  const bell = Icon(B.g, 'bell', 1060, 400, 80, C.amber, { fill: C.night, stroke: C.amber, r: 66 }, 9); bell.pop(q('القناة'), .4);
  bell.on((t, v) => { const u = t - q('القناة') - .3; if (u > 0 && u < 1) v.r += Math.sin(u * 30) * 18 * (1 - u); }); sfx('ding', q('القناة') + .3, .45);
  btn(520, 'chat', C.amber, 'اكتبلي في التعليقات', q('واكتبلي'));
  const qq = T('إيه أكتر لحظة شدّتك في المأمورية دي؟', { x: 960, y: 860, size: 60, w: 900, c: C.night, bg: C.amber, pad: '16px 48px', rad: 24, parent: B.d });
  qq.pop(q('ايه') - .1, .5, .6); sfx('whoosh', q('ايه') - .15, .4);
  sc.camera.k(t0, focus(1.05, 960, 560)).k(tB, focus(1.0, 960, 540), 'sine').k(END, focus(1.04, 960, 560), 'sine');
});

/* -------------------------------------------------------------- END CARD · neon title, credit, note */
BUILDERS.push(function endCard() {
  const ec = TIMELINE.end_card, t0 = ec.start - .45, END = ec.end;
  const sc = scene('end', t0, END, .6);
  G(sc.svg, `<rect x="-100" y="-100" width="2120" height="1280" fill="#0E0A18"/>
    ${Array.from({ length: 22 }, (_, r) => Array.from({ length: 16 }, (_, c) => `<rect x="${c * 130 - (r % 2) * 65 - 40}" y="${r * 54 - 40}" width="122" height="46" rx="4" fill="#171126" opacity="${.5 + rnd(r * 16 + c + 7) * .5}"/>`).join('')).join('')}
    <circle cx="960" cy="400" r="700" fill="url(#GLOWM)" opacity=".45"/>`);
  dust(sc.svg, 24, C.magenta, .22, 7, .4);
  N(G(sc.svg, `<rect pathLength="1" x="360" y="230" width="1200" height="420" rx="40" fill="none" stroke="${C.cyan}" stroke-width="8" filter="url(#NEON)"/>`)).draw(ec.start, .9, 'io');
  const neonSh = c => `0 0 6px ${c}, 0 0 18px ${c}, 0 0 42px ${c}, 0 0 80px ${c}`;
  const ttl = T('الوسيم والكازينو', { y: 430, size: 160, w: 900, c: '#FFF0F6', shadow: neonSh(C.magenta) });
  ttl.on((t, v) => { const u = t - (ec.start + .2); if (u < 0) { v.o = 0; return; } if (u < .6) { const i = Math.floor(u / .05); v.o = [1, 0, 1, 1, 0, .4, 1, 0, 1, 1, .5, 1][i % 12]; } });
  sfx('buzz', ec.start + .2, .6); sfx('hit', ec.start + .2, .5);
  const sub = T('أغرب عملية لمكافحة المخدرات', { y: 585, size: 54, w: 800, c: '#E9FDFF', shadow: neonSh(C.cyan) });
  sub.on((t, v) => { const u = t - (ec.start + 1.0); v.o = u < 0 ? 0 : u < .3 ? (Math.floor(u / .06) % 2 ? .3 : 1) : 1; }); sfx('buzz', ec.start + 1.0, .35);
  T(`القصة كما رواها اللواء وليد السيسي — حلقة «الوسيم والكازينو»`, { y: 770, size: 40, w: 700, c: C.cream, font: 'taj' }).fadeIn(ec.start + 1.6, .8);
  T('الشخصيات مرسومة ولا تمثّل ملامح حقيقية', { y: 838, size: 32, w: 500, c: C.mist, font: 'taj' }).fadeIn(ec.start + 2.2, .8);
  sc.camera.k(t0, { s: 1.04 }).k(END, { s: 1 }, 'o');
  sc.node.k(END - .9, { o: 1 }).k(END, { o: 0 }, 'io');
});
