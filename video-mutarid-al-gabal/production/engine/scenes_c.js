/* ============================================================================
   The truth by the river (flashback) · the mediators · the second call · the night walk
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];

/* the Nile bank at night: far cliffs, the river band, the near bank. Returns nothing. */
function riverNight(g, seed = 1, o = {}) {
  starSky(g, seed, 90, 520); moon(g, o.mx ?? 1500, 150, 40);
  cliffs(g, 500, '#1C2230', '#161B27', seed + 2, .6);
  G(g, `<rect x="-400" y="540" width="${W + 800}" height="40" fill="#121722"/>` + palm(220, 560, .45, '#0A100E') + palm(1680, 560, .5, '#0A100E') + palm(1760, 566, .38, '#0A100E'));
  water(g, 570, 780, '#1D3550');
  G(g, `<path d="M -400 1500 L -400 790 Q 300 760 960 778 Q 1600 796 ${W + 400} 770 L ${W + 400} 1500 Z" fill="#231C17"/>
    <path d="M -400 800 Q 300 772 960 790 Q 1600 806 ${W + 400} 782" stroke="#3A2E22" stroke-width="6" fill="none"/>`);
}
/* a log to sit on (hides the legs of the men behind it) */
const logM = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="70" rx="34" fill="#4A3220"/><path d="M ${x + 30} ${y + 24} H ${x + w - 40} M ${x + 60} ${y + 46} H ${x + w - 90}" stroke="#3A2618" stroke-width="5"/>
  <ellipse cx="${x + w - 20}" cy="${y + 35}" rx="20" ry="32" fill="#6A4A30"/><ellipse cx="${x + w - 20}" cy="${y + 35}" rx="10" ry="18" fill="#4A3220"/>`;
/* the soft warm "memory" look: a tint plus darkened edges */
function memoryTint(g, op = 1) {
  const id = uid('vig');
  return N(G(g, `<defs><radialGradient id="${id}" cx="50%" cy="50%" r="70%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".65"/></radialGradient></defs>
    <rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#C99A5A" opacity=".10"/><rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="url(#${id})"/>`)).k(0, { o: op });
}
/* a soft flashlight cone from (0,0) pointing right */
function beamM(len = 900, half = 170) {
  const id = uid('bm');
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF1C8" stop-opacity=".28"/><stop offset="1" stop-color="#FFF1C8" stop-opacity="0"/></linearGradient></defs>
    <path d="M 0 -8 L ${len} ${-half} L ${len} ${half} L 0 8 Z" fill="url(#${id})"/><circle cx="0" cy="0" r="10" fill="#FFF1C8"/>`;
}
/* breath vapour puffs rising from (x,y) */
function breath(g, x, y, every = 3.2, seed = 0) {
  const b = S(g, 'g'); const P = [0, 1, 2].map(i => S(b, 'circle', { cx: x, cy: y, r: 10, fill: '#E6EEF6', opacity: 0 }));
  N(b).on(t => P.forEach((c, i) => { const u = ((t + seed + i * .25) % every) / every; const a = u < .5 ? Math.sin(u / .5 * Math.PI) : 0;
    c.setAttribute('cx', (x + 20 + u * 90 + i * 10).toFixed(1)); c.setAttribute('cy', (y - u * 60 - i * 6).toFixed(1));
    c.setAttribute('r', (8 + u * 40).toFixed(1)); c.setAttribute('opacity', (a * .35).toFixed(3)); }));
}
const uncleA = (x = {}) => man(Object.assign({}, UNCLE_O, { skin: '#9A6644', gal: '#4E5A4A', turban: true, turbanCol: '#CFC6B0', build: 'mid', shoe: '#3A2A1E' }, x));
const uncleB = (x = {}) => man(Object.assign({}, UNCLE_O, { skin: '#A8704C', gal: '#6A5A48', build: 'heavy', must: true, brow: 'hard', shoe: '#3A2A1E' }, x));

/* -------------------------------------------------------------- S07 · the hidden truth (flashback) */
BUILDERS.push(function s07() {
  const q = (k, n = 1, f) => cue('s07', k, n, f), t0 = seg('s07').start - .6, END = seg('s08').start + .6;
  const sc = scene('s07', t0, END, 0);
  // R · the riverbank, one long set; close-ups cut in above it
  const R = layer(sc, t0, q('ودلوقتي') - .2, 1.2, 1.0);
  riverNight(R.g, 71);
  const boy = actor(R.g, CAST2.boy2(), 380, 930, .5); alive(boy, .2, 3.1); mouthCtl(boy, [[0, 'S']]);
  boy.on((t, v) => { v.x += Math.sin(t * .7) * 60; v.y -= Math.abs(Math.sin(t * 2.2)) * 6; });
  boy.k(0, { o: 1 }).k(q('وركب') - .6, { o: 1 }).k(q('وركب'), { o: 0 });
  const fa = actor(R.g, CAST2.father(), 700, 900, .6); alive(fa, .5, 3.6);
  const u1 = actor(R.g, uncleA(), 1220, 900, .6); alive(u1, .1, 4.4);
  const u2 = actor(R.g, uncleB(), 1360, 900, .6); alive(u2, .7, 3.9);
  const kid = actor(R.g, CAST2.kidnapper(), 1530, 900, .6); alive(kid, .3, 5);
  G(R.g, logM(560, 820, 1080));
  const gun = place(R.g, rifle(), 1610, 860, .55);
  campfire(R.g, 960, 990, .8);
  const glass = place(R.g, teaGlass(), 1480, 880, .9);
  // the boat: comes in with the armed man standing; later leaves with him and the boy
  const boat = actor(R.g, `${felucca()}<g data-k="manIn"><g transform="translate(70,-24) scale(.9)">${CAST2.kidnapper()}</g><g transform="translate(150,-260) rotate(30)">${rifle()}</g></g>
    <g data-k="boyIn" opacity="0"><g transform="translate(-80,-24) scale(.9)">${CAST2.boy2()}</g><g transform="translate(70,-24) scale(.9)">${CAST2.kidnapper()}</g></g>`, 560, 748, .5);
  boat.on((t, v) => { v.y += Math.sin(t * 1.3) * 4; v.r += Math.sin(t * 1.1) * 1; });
  boat.P('sail', { origin: [0, -500] }).on((t, v) => { v.sx *= 1 + Math.sin(t * 1.7) * .03; });
  boat.k(t0, { x: -1300 }).k(q('وفي') - .4, { x: -1300 }).k(q('عزموه') + .4, { x: 0 }, 'sine');
  boat.k(q('وركب') + .3, { x: 0 }).k(q('سليم') + 1.5, { x: 1500 }, 'sine');
  boat.P('manIn').k(0, { o: 1 }).k(q('ونزل') - .2, { o: 1 }).k(q('ونزل') + .6, { o: 0 });
  boat.P('boyIn').k(0, { o: 0 }).k(q('وركب'), { o: 0 }).k(q('وركب') + .8, { o: 1 });
  kid.k(0, { o: 0 }).k(q('وقعد') - .4, { o: 0 }).k(q('وقعد') + .4, { o: 1 }).k(q('خطف'), { o: 1 }).k(q('خطف') + .8, { o: 0 });
  glass.k(0, { o: 0 }).k(q('وقعد'), { o: 0 }).k(q('وقعد') + .6, { o: 1 }).k(q('لحظة'), { o: 1 }).k(q('لحظة') + .3, { o: 0 });
  gun.k(0, { o: 0 }).k(q('وقعد'), { o: 0 }).k(q('وقعد') + .6, { o: 1 });
  gun.k(q('خدوا') - .1, { x: 0, y: 0, r: 0 }).k(q('خدوا') + 1.1, { x: -300, y: -30, r: -20 }, 'sine');
  u2.P('armR').k(q('خدوا') - .2, { r: 0 }).k(q('خدوا') + .8, { r: -70 }, 'sine');
  kid.P('armL').k(q('ورفضوا'), { r: 0 }).k(q('ورفضوا') + .6, { r: 60 }, 'sine').k(q('لكنهم') + .4, { r: 0 }, 'sine');
  mouthCtl(kid, [[0, 'N']], [[q('ورفضوا'), q('ورفضوا') + 1.2], [q('وهددهم'), q('سليم', 1, 't1')]]);
  for (const u of [u1, u2]) u.P('head').k(q('ورفضوا'), { r: 0 }).k(q('ورفضوا') + .5, { r: 6 }, 'sine').on((t, v) => { const a = t - q('ورفضوا') - .5; if (a > 0 && a < 1.6) v.r += Math.sin(a * 9) * 5; });
  // the father jumps up and runs along the bank
  fa.k(0, { o: 1 }).k(q('وهددهم') - .5, { o: 1 }).k(q('وهددهم') - .1, { o: 0 });
  const run = actor(R.g, CAST2.father(), 700, 1000, .66); mouthCtl(run, [[0, 'O']]);
  run.k(0, { o: 0 }).k(q('وهددهم') - .5, { o: 0, x: 0 }).k(q('وهددهم') - .1, { o: 1 }).k(q('الاب') - .4, { x: 980, o: 1 }, 'sine').k(q('الاب'), { o: 0 });
  walk(run, q('وهددهم') - .3, q('الاب') - .4, 2.4, 20);
  run.P('armR').k(q('يرجع', 2) - .3, { r: 0 }).k(q('يرجع', 2) + .4, { r: -130 }, 'sine');
  const fog = fogLayer(R.g, 700, 1); N(fog).k(0, { o: 0 }).k(q('وهرب') - .5, { o: 0 }).k(q('سليم') + 1, { o: .95 }, 'sine');
  const mt = memoryTint(hudSvg(sc)); mt.k(0, { o: 0 }).k(t0 + .4, { o: 0 }).k(t0 + 1.6, { o: 1 }).k(q('الاب') - .8, { o: 1 }).k(q('الاب') + .2, { o: 0 });
  cap('قبلها بساعات... على شط النيل', t0 + 1.2, q('يتدفوا') + .4, { y: 960, size: 46 });
  // close · the tea glass is handed over
  const Tc = layer(sc, q('الشاي') - .3, q('وقعد') - .2, .6, .7);
  G(Tc.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#1A120E"/><circle cx="700" cy="900" r="900" fill="url(#GLOW)" opacity=".55"/>`);
  const hand = place(Tc.g, handM('#9A6644', '#4E5A4A'), 620, 640, 1.3);
  const tg = place(Tc.g, teaGlass(), 900, 640, 3.6);
  for (const n of [hand]) n.k(q('الشاي') - .3, { x: -120 }).k(q('الشاي') + .8, { x: 0 }, 'sine');
  tg.k(q('الشاي') - .3, { x: -150 }).k(q('الشاي') + .8, { x: 0 }, 'sine');
  breath(Tc.g, 900, 420, 2.6, .4);
  // close · eyes on the rifle
  const Ec = layer(sc, q('طمعانين') - .3, q('وبعد') - .2, .6, .7);
  G(Ec.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#140E0C"/><circle cx="1300" cy="800" r="900" fill="url(#GLOW)" opacity=".4"/>`);
  const uf = actor(Ec.g, face2(Object.assign({}, UNCLE_O, { skin: '#A8704C', brow: 'hard', must: true })), 700, 2300, 4.0);
  uf.P('eyes').k(q('طمعانين') - .3, { x: 0 }).k(q('طمعانين') + .5, { x: 14 }, 'sine');
  place(Ec.g, `<g transform="rotate(62)">${rifle()}</g>`, 1450, 760, 2.4);
  // close · the cup tips over in the sand
  const Kc = layer(sc, q('لحظة') - .2, q('وركب') - .2, .6, .7);
  G(Kc.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#1E1611"/><rect x="-400" y="760" width="${W + 800}" height="700" fill="#2E2219"/>
    <circle cx="960" cy="760" r="800" fill="url(#GLOW)" opacity=".45"/>`);
  const spill = N(G(Kc.g, `<ellipse cx="1080" cy="790" rx="200" ry="26" fill="#7A3A18" opacity=".7"/>`), { anchor: 'left center' });
  spill.k(0, { sx: .05, o: 0 }).k(q('لحظة') + .5, { sx: .05, o: 0 }).k(q('لحظة') + 2, { sx: 1, o: 1 }, 'o');
  const cup = place(Kc.g, teaGlass(), 960, 780, 4);
  cup.k(q('لحظة') + .2, { r: 0, x: 0 }).k(q('لحظة') + 1.1, { r: 88, x: 60, y: -10 }, 'i');
  // close · the father, hiding the details from the police
  const Fc = layer(sc, q('الاب') - .2, q('ودلوقتي') - .2, .8, .8);
  stationOffice(Fc.g, { night: true });
  const fa2 = actor(Fc.g, CAST2.father(), 960, 1180, 1.25); alive(fa2, .2, 2.6);
  fa2.P('eyes').k(q('الاب'), { x: 0, y: 0 }).k(q('الاب') + .6, { x: -10, y: 6 }, 'sine');
  fa2.P('head').k(q('الاب'), { r: 0 }).k(q('الاب') + .8, { r: -5 }, 'sine');
  // the boy, alone in the mist
  const Z = layer(sc, q('ودلوقتي') - .2, END, 1.0, 0);
  starSky(Z.g, 77, 40, 400); moon(Z.g, 500, 160, 36);
  water(Z.g, 600, 900, '#1B2C40', 500);
  const zb = actor(Z.g, `${felucca()}<g transform="translate(-60,-24) scale(.9)">${CAST2.boy2({ brow: 'up' })}</g><g transform="translate(110,-24) scale(.9)">${CAST2.kidnapper()}</g>`, 1000, 820, .7);
  zb.on((t, v) => { v.y += Math.sin(t * 1.1) * 5; v.r += Math.sin(t * .9) * 1.2; });
  zb.k(q('ودلوقتي') - .2, { x: -80 }).k(END, { x: 80 }, 'lin');
  fogLayer(Z.g, 760, .9); fogLayer(Z.g, 520, .5);
  cap('طفل بريء... في قلب صراع مش بتاعه', q('بريء') - .6, null, { y: 960, size: 46 });
  shots(sc, [[t0, 1.0, 960, 560], [q('شاطئ'), 1.2, 960, 720], [q('مولعين'), 1.5, 980, 860, .9], [q('واخوال'), 1.35, 1290, 640],
    [q('وفي'), 1.0, 700, 600], [q('مسلح'), 1.6, 640, 560], [q('الشاي'), 1.05, 900, 600],
    [q('وقعد'), 1.3, 1250, 640], [q('وهو'), 1.45, 1500, 600], [q('طمعانين'), 1.05, 960, 540],
    [q('وبعد'), 1.3, 1450, 680], [q('خدوا'), 1.5, 1450, 700], [q('لكنهم'), 1.2, 1540, 620], [q('كمان'), 1.6, 1530, 560],
    [q('لحظة'), 1.15, 1000, 640], [q('وركب'), 1.2, 700, 640], [q('وهرب'), 1.0, 960, 600], [q('وهددهم'), 1.3, 1200, 700], [q('مش', 2), 1.1, 1300, 620],
    [q('الاب'), 1.0, 960, 560], [q('التفاصيل'), 1.25, 960, 420],
    [q('ودلوقتي'), 1.0, 960, 600], [q('بريء'), 1.35, 1000, 640, 2.5]]);
  sfx('fire', t0 + .4, .2); sfx('waterSoft', t0 + .4, .25);
  sfx('oar', q('وفي'), .2); sfx('clink', q('الشاي') + .4, .18); sfx('cloth', q('خدوا') + .2, .2);
  sfx('cupFall', q('لحظة') + .9, .2); sfx('oar', q('وهرب'), .2); [0, .4, .8, 1.2, 1.6, 2.0].forEach(d => sfx('step', q('وهددهم') + d, .14));
});

/* -------------------------------------------------------------- S08 · a race against time */
BUILDERS.push(function s08() {
  const q = (k, n = 1, f) => cue('s08', k, n, f), t0 = seg('s08').start - .6, END = seg('s09').start + .6;
  const sc = scene('s08', t0, END, 0);
  // A · the mediators come to the man by his boat, a better rifle in hand
  const A = layer(sc, t0, q('ومهما') - .2, 1.2, 1.0);
  riverNight(A.g, 81, { mx: 700 });
  place(A.g, felucca(), 1500, 770, .55);
  const kd = actor(A.g, CAST2.kidnapper(), 1300, 900, .62); alive(kd, .4, 4.8);
  const meds = [[CAST2.father({ gal: '#6E6A5E', bags: false, brow: 'n' }), 0], [uncleA({ gal: '#5A5248' }), 1], [CAST2.uncle({ gal: '#7E7462', turban: true, turbanCol: '#D8D0BC' }), 2]];
  const M = meds.map(([m, i]) => { const a = actor(A.g, m, 320 + i * 170, 910 + i * 8, .6); alive(a, i * .3, 4 + i * .4); a.k(q('اتدخل') - .3, { x: -700 }).k(q('واتعرض') + .2, { x: 0 }, 'sine'); walk(a, q('اتدخل') - .3, q('واتعرض') + .2, 1.6, 12); return a; });
  const offer = place(A.g, `<circle cx="0" cy="0" r="120" fill="url(#GLOW)" opacity=".5"/><g transform="rotate(90)">${rifle()}</g>`, 800, 720, .6);
  offer.k(0, { o: 0 }).k(q('بندقية') - .4, { o: 0, x: -60 }).k(q('بندقية') + .6, { o: 1, x: 0 }, 'sine');
  M[2].P('armR').k(q('بندقية') - .3, { r: 0 }).k(q('بندقية') + .5, { r: -80 }, 'sine');
  mouthCtl(M[2], [[0, 'N']], [[q('واتعرض'), q('بندقيته', 1, 't1')]]);
  kd.P('head').on((t, v) => { const a = t - q('رافض'); if (a > 0 && a < 1.8) v.r += Math.sin(a * 8) * 6; });
  kd.k(q('رافض'), { sx: 1 }).k(q('رافض') + .2, { sx: -1 });
  // close · he shakes his head, no
  const B = layer(sc, q('ومهما') - .2, q('وفي') - .2, .8, .8);
  G(B.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#0F141E"/><circle cx="600" cy="300" r="900" fill="#2A3A55" opacity=".35"/>`);
  const kf = actor(B.g, face2(Object.assign({}, KIDNAP_O)), 960, 2300, 4.0); kf.P('eyes').blinks([], 3.6, .3);
  kf.on((t, v) => { const a = t - q('مصمم'); if (a > 0 && a < 2) v.r += Math.sin(a * 6) * 2.5; });
  kf.P('brows').k(q('ومهما'), { y: 0 }).k(q('مصمم'), { y: 6 }, 'sine');
  // C · the police hold back: the map, a hand that waits
  const Cc = layer(sc, q('وفي') - .2, q('الساعات') - .2, .9, .9);
  G(Cc.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#5E4128"/><rect x="300" y="120" width="1320" height="860" fill="#E8DCC0"/>
    <path d="M 860 120 Q 820 340 900 520 Q 980 720 920 980 L 1010 980 Q 1070 720 990 520 Q 910 340 950 120 Z" fill="#8EB4C8"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${360 + (i % 5) * 90}" y="${200 + Math.floor(i / 5) * 400 + (i % 2) * 60}" width="70" height="110" fill="#C9D3A0" opacity=".6"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${1080 + (i % 5) * 90}" y="${240 + Math.floor(i / 5) * 380 + (i % 2) * 70}" width="70" height="110" fill="#C9D3A0" opacity=".6"/>`).join('')}
    <circle cx="960" cy="540" r="800" fill="url(#GLOW)" opacity=".25"/>`);
  [[700, 420], [1180, 640], [940, 300], [1300, 360]].forEach(([x, y], i) => place(Cc.g, `<circle r="16" fill="${C.amber}"/><circle r="40" fill="${C.amber}" opacity=".2"/>`, x, y, 1).pop(q('نفس') + i * .5, .6));
  const hd = place(Cc.g, handM('#C48B62', '#5A4A3A'), 520, 600, 1.4);
  hd.k(q('أي') - .2, { x: -300 }).k(q('أي') + .8, { x: 0 }, 'sine').on((t, v) => { v.y += Math.sin(t * 1.4) * 4; });
  cap('أي خطوة غلط... ممكن تعرّض حياة الطفل للخطر', q('أي') - .2, q('للخطر') + .8, { y: 990, size: 42, bg: 'rgba(6,10,23,.62)', pad: '10px 34px', rad: 12 });
  // D · hours pass; the cold; the father waits outside the station
  const D = layer(sc, q('الساعات') - .2, q('ولما') - .2, 1.0, 1.0);
  starSky(D.g, 91, 60, 480);
  G(D.g, `<rect x="-400" y="780" width="${W + 800}" height="600" fill="#151822"/><rect x="420" y="360" width="1100" height="440" fill="#2A2D3E"/>
    ${[520, 720, 1220, 1360].map(x => `<rect x="${x}" y="450" width="80" height="110" fill="${C.sodium}" opacity=".5"/>`).join('')}
    <rect x="930" y="600" width="110" height="200" fill="#3A2A1E"/><circle cx="985" cy="560" r="14" fill="#FFE3A1"/><circle cx="985" cy="560" r="160" fill="url(#GLOW)" opacity=".45"/>`);
  const faW = actor(D.g, CAST2.father({ gal: '#6E6658' }), 760, 900, .62); alive(faW, .4, 3.0);
  G(D.g, `<path d="M -60 -330 Q 0 -350 60 -330 L 74 -120 L -74 -120 Z" fill="#5A4A3E" transform="translate(760,900) scale(.62)"/>`);   // his shawl
  G(D.g, `<rect x="620" y="840" width="300" height="24" rx="6" fill="#5A3D25"/><rect x="640" y="864" width="16" height="40" fill="#3A2818"/><rect x="884" y="864" width="16" height="40" fill="#3A2818"/>`);
  breath(D.g, 790, 610, 3.0, .2);
  fogLayer(D.g, 860, .5); dust(D.g, 50, '#DDE6F0', .25, 9, -.5);
  const ck = place(D.g, `<circle r="120" fill="#F2EAD8" stroke="#3A2A1A" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<rect x="-4" y="-108" width="8" height="18" fill="#3A2A1A" transform="rotate(${i * 30})"/>`).join('')}
    <g data-k="hh"><rect x="-6" y="-66" width="12" height="70" rx="6" fill="#2A1E16"/></g><g data-k="mh"><rect x="-4" y="-100" width="8" height="104" rx="4" fill="#2A1E16"/></g><circle r="10" fill="#2A1E16"/>`, 1380, 280, .8);
  const tS = q('الساعات');
  N(part(ck.g, 'hh')).on((t, v) => { v.r += (t - tS) * 40; }); N(part(ck.g, 'mh')).on((t, v) => { v.r += (t - tS) * 480; });
  cap('والبرد بيزيد...', q('والبرد') - .2, q('فين') + .6, { y: 980, size: 44 });
  // E · the phone rings a second time (softly)
  const E = layer(sc, q('ولما') - .2, q('ولما', 2) - .2, .9, .9);
  stationOffice(E.g, { night: true });
  const oE = actor(E.g, CAST2.officerNight(), 760, 1000, .9); alive(oE, .6);
  const dE = deskFront2(E.g, 900, 830, {});
  const tR = q('رن');
  dE.phone.on((t, v) => { if (t > tR - .3) v.r += Math.sin(t * 40) * 1.1; });
  const rg = place(E.g, `<path d="M -40 -60 q -20 30 0 60 M -70 -80 q -34 50 0 100 M 40 -60 q 20 30 0 60 M 70 -80 q 34 50 0 100" stroke="${C.cap2}" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`, 1160, 700, 1);
  rg.k(0, { o: 0 }).k(tR - .3, { o: 0 }).k(tR + .3, { o: 1 }).on((t, v) => { v.s *= 1 + .08 * Math.sin(t * 6); });
  oE.P('head').k(tR - .2, { r: 0 }).k(tR + .6, { r: 8 }, 'sine');
  T('المرة التانية', { x: 1160, y: 560, size: 36, w: 700, c: C.cap2, font: 'taj', parent: E.d }).k(0, { o: 0 }).k(q('للمرة'), { o: 0 }).k(q('للمرة') + .6, { o: 1 });
  // F · and the voice brings back the first call
  const F = layer(sc, q('ولما', 2) - .2, END, .9, 0);
  stationOffice(F.g, { night: true });
  const oF = actor(F.g, CAST2.officerNight(), 760, 1180, 1.25); alive(oF, .2);
  oF.P('eyes').k(q('افتكر'), { x: 0 }).k(q('افتكر') + .6, { x: 14 }, 'sine');
  const vid = uid('vc');
  const mem = N(S(F.g, 'g'));
  G(mem.el, `<defs><clipPath id="${vid}"><circle cx="1400" cy="420" r="260"/></clipPath></defs>`);
  const mg = S(mem.el, 'g', { 'clip-path': `url(#${vid})` }); const mgi = S(mg, 'g', { transform: 'translate(1400,420) scale(.5) translate(-1000,-640)' });
  caveSet(mgi); memoryTint(mg);
  G(mem.el, `<circle cx="1400" cy="420" r="260" fill="none" stroke="${C.cap2}" stroke-width="4" opacity=".45"/>`);
  mem.k(0, { o: 0 }).k(q('افتكر') - .2, { o: 0 }).k(q('افتكر') + .9, { o: 1 }, 'sine');
  shots(sc, [[t0, 1.0, 960, 580], [q('الوسطاء'), 1.25, 700, 640], [q('بندقية'), 1.45, 900, 640], [q('لكن'), 1.35, 1300, 600],
    [q('ومهما'), 1.0, 960, 540], [q('ينتقم'), 1.12, 960, 520],
    [q('وفي'), 1.0, 960, 540], [q('أي'), 1.25, 760, 620], [q('حياة'), 1.4, 900, 480],
    [q('الساعات'), 1.0, 960, 560], [q('والبرد'), 1.45, 780, 640], [q('ومحدش'), 1.2, 1300, 400], [q('ولا'), 1.3, 900, 620],
    [q('ولما'), 1.0, 960, 560], [q('رن'), 1.5, 1100, 680, .8], [q('للمرة'), 1.2, 900, 560],
    [q('ولما', 2), 1.0, 960, 540], [q('افتكر'), 1.15, 1200, 480, 1.5]]);
  sfx('waterSoft', t0 + .3, .2); [0, .5, 1.0, 1.5].forEach(d => sfx('step', q('اتدخل') + d, .12)); sfx('cloth', q('بندقية'), .18);
  sfx('windSoft', q('الساعات'), .35); sfx('clockRun', q('الساعات') + .3, .18);
  for (let t = tR - .2; t < q('ولما', 2) - .4; t += 1.6) sfx('phoneSoft', t, .15);
  sfx('chimeSoft', q('افتكر'), .14);
});

/* -------------------------------------------------------------- S09 · the fugitive comes back */
BUILDERS.push(function s09() {
  const q = (k, n = 1, f) => cue('s09', k, n, f), t0 = seg('s09').start - .6, END = seg('s10').start + .6;
  const sc = scene('s09', t0, END, 0);
  // A · split call: the office (left), the cave (right)
  const A = layer(sc, t0, q('تخيل') - .2, .9, 1.0);
  stationOffice(A.g, { night: true });
  const off = actor(A.g, CAST2.officerNight(), 620, 1000, .9); alive(off, .3);
  const dk = deskFront2(A.g, 760, 830, {}); dk.handset.k(0, { x: -260, y: -280, r: -25 });
  off.P('armR').k(0, { r: -120 });
  const id = uid('sp'); G(A.g, `<defs><clipPath id="${id}"><rect x="980" y="-200" width="1400" height="1480"/></clipPath></defs>`);
  const half = S(A.g, 'g', { 'clip-path': `url(#${id})` }); const hc = S(half, 'g', { transform: 'translate(560,0)' });
  const fug = caveSet(hc);
  G(A.g, `<rect x="972" y="-200" width="16" height="1480" fill="#0B0B0E"/>`);
  mouthCtl(fug, [[0, 'N']], [[q('قالوا'), q('تجمعنا', 1, 't1')], [q('قالوا', 2), q('تتحل', 1, 't1')]], 'O', 5);
  mouthCtl(off, [[0, 'N']], [[q('وأنت'), q('الموضوع', 1, 't1')]]);
  off.P('brows').k(q('سمعت'), { y: 0 }).k(q('مشكلة'), { y: -8 }, 'sine').k(q('الضابط'), { y: 0 }, 'sine');
  line('«سمعت إن عندك مشكلة كبيرة يا باشا... فاكر لما قلتلك إن الأيام ممكن تجمعنا؟»', q('سمعت') - .2, q('تجمعنا', 1, 't1') + .6, { size: 38 });
  line('«وإنت تعرف إيه عن الموضوع؟»', q('وأنت') - .2, q('الموضوع', 1, 't1') + .5);
  line('«تعالى قابلني الليلة... ويمكن مشكلتك تتحل»', q('تعال') - .2, q('تتحل', 1, 't1') + .6);
  // B · alone with the question; the dark place
  const B = layer(sc, q('تخيل') - .2, q('وسط') - .2, 1.0, 1.0);
  G(B.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#141A1C"/><circle cx="1240" cy="560" r="700" fill="url(#GLOW)" opacity=".4"/>
    <path d="M 1180 470 L 1300 470 L 1340 540 L 1140 540 Z" fill="#3A4A3E"/><rect x="1232" y="540" width="16" height="200" fill="#2A2A2A"/>`);
  const oB = actor(B.g, CAST2.officerNight({ brow: 'hard' }), 860, 1260, 1.5); alive(oB, .1);
  oB.P('head').k(q('تخيل'), { r: 0 }).k(q('مطلوب'), { r: -6 }, 'sine').k(q('المجرمين'), { r: 3 }, 'sine');
  oB.P('eyes').k(q('مطلوب'), { x: 0 }).k(q('مطلوب') + .6, { x: 12 }, 'sine').k(q('المجرمين'), { x: -8 }, 'sine');
  const Bd = layer(sc, q('وسط') - .2, q('قرر') - .2, 1.0, 1.0);
  starSky(Bd.g, 97, 30, 420);
  caneBand(Bd.g, 700, { n: 20, h: 260, s: .8, seed: 31, col: '#0E1E18', colL: '#152A22', ground: '#0B0E12', sway: 2 });
  caneBand(Bd.g, 1140, { n: 9, h: 760, s: 1.9, seed: 33, col: '#08120E', colL: '#0D1C16', ground: '#06090A', sway: 3 });
  G(Bd.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#000" opacity=".25"/>`);
  cap('فخ؟... ولا حل؟', q('فخ') - .3, q('حل', 2) + 1.2, { y: 520, size: 64 });
  // C · the drive in the dark
  const Cd = layer(sc, q('قرر') - .2, q('وساب') - .2, .9, .9);
  starSky(Cd.g, 101, 50, 420);
  const back = S(Cd.g, 'g'); caneBand(back, 640, { n: 26, h: 230, s: .7, seed: 41, col: '#0F2019', colL: '#162C23', ground: '#0D1014', sway: 1.4 });
  G(Cd.g, `<rect x="-400" y="760" width="${W + 800}" height="150" fill="#1E1C1E"/><path d="M -400 836 H ${W + 400}" stroke="#4A4640" stroke-width="5" stroke-dasharray="60 60"/>`);
  const truck = actor(Cd.g, pickup({ men: [] }), 860, 900, .85); truck.P('beam').k(0, { o: .85 });
  G(truck.g, `<path d="M 300 -90 L 1100 -230 L 1100 60 Z" fill="#FFF1C8" opacity=".12"/>`);
  truck.on((t, v) => { v.y += Math.sin(t * 9) * 1.5; }); wheels(truck, 40); truck.k(q('قرر') - .2, { x: -500 }).k(q('وصل') + .6, { x: 200 }, 'o');
  const front = S(Cd.g, 'g'); caneBand(front, 1250, { n: 10, h: 240, s: 1.3, seed: 43, col: '#08130F', colL: '#0E1C16', ground: '#07090B', sway: 1.8 });
  N(back).on((t, v) => { v.x -= (t * 60) % 400; }); N(front).on((t, v) => { v.x -= (t * 240) % 600; });
  // D · on foot through the cane, flashlight in hand
  const D = layer(sc, q('وساب') - .2, q('لحد') - .2, .9, .9);
  starSky(D.g, 107, 40, 380);
  const db = S(D.g, 'g'); caneBand(db, 760, { n: 22, h: 520, s: 1.1, seed: 51, col: '#0D1D16', colL: '#14281F', ground: '#0A0D10', sway: 1.6 });
  const wO = actor(D.g, CAST2.officerNight(), 760, 1000, .9); walk(wO, q('وساب'), q('لحد'), 1.1, 12);
  wO.on((t, v) => { v.x += Math.sin(t * .5) * 10; });
  const beam = place(D.g, beamM(1000, 200), 830, 760, 1); beam.on((t, v) => { v.r += Math.sin(t * 1.3) * 3 + Math.sin(t * 3.1) * 1; v.o = .9; });
  const df = S(D.g, 'g'); caneBand(df, 1250, { n: 9, h: 300, s: 1.6, seed: 53, col: '#060E0B', colL: '#0B1712', ground: '#050708', sway: 2.4 });
  N(db).on((t, v) => { v.x -= (t * 18) % 300; }); N(df).on((t, v) => { v.x -= (t * 70) % 500; });
  G(D.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#020410" opacity=".25"/>`);
  // E · a small fire, far away
  const E = layer(sc, q('لحد') - .2, q('وكان') - .2, 1.0, 1.0);
  starSky(E.g, 111, 90, 520); moon(E.g, 1600, 140, 34);
  caneBand(E.g, 720, { n: 24, h: 200, s: .6, seed: 61, col: '#0E1E18', colL: '#152A22', ground: '#0B0E12', sway: 1.4 });
  G(E.g, `<circle cx="1180" cy="690" r="120" fill="url(#GLOW)" opacity=".8"/>`); campfire(E.g, 1180, 700, .22);
  caneBand(E.g, 1180, { n: 10, h: 640, s: 1.8, seed: 63, col: '#07100C', colL: '#0D1A14', ground: '#06090A', sway: 2.2 });
  const sil = actor(E.g, CAST2.officerNight(), 520, 1180, .8); sil.k(0, { o: .9 });
  G(E.g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="#020410" opacity=".2"/>`);
  // F · and he was waiting there
  const F = layer(sc, q('وكان') - .2, END, 1.0, 0);
  const FS = fireSet(F.g);
  FS.fug.P('head').k(q('وكان'), { r: 0 }).k(q('مستني'), { r: -5 }, 'sine');
  cap('مطرود الجبل', q('مطرو') - .3, null, { y: 980, size: 56 });
  shots(sc, [[t0, 1.0, 960, 540], [q('سمعت'), 1.3, 1460, 520], [q('فاكر'), 1.15, 1300, 560], [q('الضابط'), 1.3, 560, 540],
    [q('قالوا', 2), 1.25, 1460, 520], [q('ويمكن'), 1.05, 960, 540],
    [q('تخيل'), 1.0, 960, 540], [q('مطلوب'), 1.15, 860, 460], [q('المجرمين'), 1.25, 900, 420],
    [q('وسط'), 1.0, 960, 560], [q('فخ'), 1.12, 960, 520], [q('بلغ'), 1.25, 760, 640],
    [q('قرر'), 1.0, 960, 600], [q('وصل'), 1.25, 1200, 700],
    [q('وساب'), 1.0, 960, 560], [q('الزراعات'), 1.3, 900, 520], [q('والهدوء'), 1.15, 1100, 600],
    [q('لحد'), 1.0, 960, 560], [q('نار'), 1.6, 1150, 640, 2],
    [q('وكان'), 1.0, 1000, 640], [q('مطرو'), 1.3, 1380, 620, 1.6]]);
  sfx('handset', t0 + .3, .15); sfx('engineLow', q('قرر'), .22); sfx('door', q('وساب') - .2, .18);
  for (let t = q('وساب') + .3; t < q('لحد') - .4; t += .62) sfx('rustle', t, .1);
  sfx('fire', q('لحد'), .14); sfx('fire', q('وكان'), .2);
});
