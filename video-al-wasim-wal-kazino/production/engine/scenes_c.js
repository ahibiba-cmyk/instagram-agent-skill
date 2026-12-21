/* ============================================================================
   Scenes 14–18: the big fish → the secret source → a month of Thursdays → the
   price lesson → zero hour inside the casino → the taxi and the arrest outside
   Times written as numbers come from the voice envelope where speech-to-text
   squeezed several words together (noted next to each one).
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];
const SRC_O = { skin: C.skinL, hair: 'wavy', hairCol: '#1A1110', lash: true, lips: '#A8323F', earring: true, blush: true, brow: 'n' };
/* dark rounded card: icon on top, label under it (HTML) */
function card(parent, icon, col, label, x, y, o = {}) {
  const html = `<div style="display:flex;flex-direction:column;align-items:center;gap:14px">${svgI(icon, col, o.is || 96, o.sw || 8)}<span>${label}</span></div>`;
  return T(html, Object.assign({ x, y, size: 46, w: 800, c: C.cream, bg: 'rgba(11,16,32,.86)', pad: '26px 40px', rad: 26, parent,
    css: { border: `3px solid ${col}`, boxShadow: '0 18px 44px rgba(0,0,0,.45)' } }, o.t || {}));
}
/* a booth table seen from the front: its cloth hides the legs of whoever sits behind it */
const booth = (x, y, w = 620, col = '#3A2346') => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="0" width="${w}" height="420" fill="${col}"/>
  <ellipse cx="0" cy="0" rx="${w / 2 + 20}" ry="40" fill="${tint(col, .12)}"/><path d="M ${-w / 2} 60 H ${w / 2}" stroke="${shade(col, .2)}" stroke-width="6"/>
  <rect x="-120" y="-70" width="18" height="64" rx="5" fill="#C9C2B0" opacity=".85"/><rect x="90" y="-56" width="16" height="52" rx="5" fill="#E8D9A8" opacity=".8"/>
  <circle cx="0" cy="-26" r="16" fill="${C.amber}" opacity=".85"/><circle cx="0" cy="-40" r="90" fill="url(#GLOW)" opacity=".7"/></g>`;
/* a neon sign: glowing frame (SVG) and its name (HTML) */
function neon(g, d, x, y, w, h, col, label, size = 44) {
  G(g, `<rect x="${x - w / 2 - 14}" y="${y - h / 2 - 14}" width="${w + 28}" height="${h + 28}" rx="20" fill="#0B0A16"/>
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="none" stroke="${col}" stroke-width="7" filter="url(#NEON)"/>`);
  return T(label, { x, y, size, w: 900, c: tint(col, .55), shadow: `0 0 18px ${col}, 0 0 4px ${col}`, parent: d });
}
/* the money briefcase: parts lid (opens around its left hinge) and cash inside */
const briefcase = () => `<rect x="-120" y="-70" width="240" height="140" rx="14" fill="#3A2A20"/><rect x="-120" y="-70" width="240" height="140" rx="14" fill="none" stroke="#24180F" stroke-width="5"/>
  <rect x="-108" y="-66" width="216" height="40" rx="6" fill="#2E5E42"/>${[-96, -54, -12, 30, 70].map(x => `<rect x="${x}" y="-62" width="34" height="32" rx="3" fill="#5FA77A"/><rect x="${x + 12}" y="-62" width="10" height="32" fill="#E8D9A8"/>`).join('')}
  <g data-k="lid"><rect x="-120" y="-70" width="240" height="46" rx="14" fill="#4A3628"/><rect x="-34" y="-92" width="68" height="24" rx="9" fill="none" stroke="#24180F" stroke-width="9"/>
    <rect x="-92" y="-36" width="22" height="14" rx="3" fill="${C.gold}"/><rect x="70" y="-36" width="22" height="14" rx="3" fill="${C.gold}"/></g>`;
/* a figure drawn as one dark shape (same outline as the coloured one) */
const darkOf = (m, col = '#120A1C') => m.replace(/(fill|stroke)="(?!none)[^"]*"/g, `$1="${col}"`);
const qBez = (u, a, b, c) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;
const cBez = (u, a, b, c, d) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d;

/* -------------------------------------------------------------- S14 · THE BIG FISH AND THE SECRET SOURCE */
BUILDERS.push(function s14() {
  const q = (k, n = 1, f) => cue('s14', k, n, f), t0 = seg('s14').start - .2, END = seg('s15').start + .2;
  const sc = scene('s14', t0, END), H14 = hud(sc);
  const tNo = q('ده') - .25, tSol = q('والحل') - .25, tTwo = q('بس') - .15, tInst = q('والتعليمات') - .25;
  const tSit = 268.92, tBusy = 270.08;   // «اقعدي جنبه» / «واشغليه» — speech-to-text put them on top of «واضحة»
  // --- A: done with the bango; the big fish is left
  const A = lay(sc, t0, tNo, 0, .35);
  bgGrad(A.g, '#123A52', '#061320', true); dust(A.g, 30, '#9FE7F0', .22, 41, 2.2);
  G(A.g, Array.from({ length: 6 }, (_, i) => `<path d="M -200 ${720 + i * 66} Q 300 ${696 + i * 66} 960 ${720 + i * 66} T 2120 ${720 + i * 66}" stroke="#1C5470" stroke-width="4" fill="none" opacity="${.5 - i * .06}"/>`).join(''));
  chapter('المأمورية التانية', t0 + .15, q('فاضل') - .1, 430);
  const done = pill(`البانجو ${ic('check', C.night, 40, 12)}`, C.green, { x: 1650, y: 980, size: 40, parent: A.d }); done.pop(q('البانجو') - .1, .45); sfx('ding', q('البانجو'), .45);
  const wh = place(A.g, whaleShape('#4E6A8E'), 960, 640, 2.2);
  wh.k(0, { o: 0, x: 700 }).k(q('الحوت') - .3, { o: 0, x: 700 }).k(q('الحوت'), { o: 1 }).k(q('الحوت') + 1.4, { x: 0 }, 'o5'); wh.float(10, 3.4, 0, 2);
  sfx('whoosh', q('الحوت') - .2, .55); sfx('riser', q('الحوت') - .9, .35);
  T('الحوت الكبير', { x: 960, y: 250, size: 92, w: 900, c: C.cream, parent: A.d }).blurIn(q('الحوت') + .1, .5, 14);
  const who = pill(`${ic('pin', C.red, 40, 11)} التاجر الإسكندراني`, C.amber, { x: 960, y: 880, size: 48, parent: A.d }); who.pop(q('التاجر') - .1, .45); sfx('pop', q('التاجر'), .5);
  // --- B: no raid this time — patience and cunning
  const B = lay(sc, tNo, tSol, .35, .35);
  bgGrad(B.g, '#1E2A4A', '#070A14', true); dust(B.g, 16, C.cream, .1, 43);
  const BIG = { is: 140, t: { size: 60, pad: '32px 56px' } };
  const c1 = card(B.d, 'group', C.red, 'هجوم', 1480, 540, BIG), c2 = card(B.d, 'hourglass', C.amber, 'نفَس طويل', 960, 540, BIG), c3 = card(B.d, 'knight', C.cyan, 'دهاء', 440, 540, BIG);
  c1.pop(q('ماكانش') - .05, .45); c2.pop(q('عايز') - .05, .45); c3.pop(q('خطة') - .1, .45);
  [q('ماكانش'), q('عايز'), q('خطة')].forEach(t => sfx('pop', t, .5));
  const tX = q('جوم') + .05;
  const x1 = T(svgI('cross', C.red, 190, 14), { x: 1480, y: 488, parent: B.d, shadow: false }); x1.k(0, { o: 0 }).k(tX, { o: 0, s: 1.7 }).k(tX + .18, { o: 1, s: 1 }, 'o');
  sfx('swipe', tX, .5); sfx('thud', tX + .1, .4); c1.k(tX + .3, { o: 1 }).k(tX + .7, { o: .5 });
  N(c2.inner.querySelector('svg')).k(q('طويل') - .1, { r: 0 }).k(q('طويل') + .6, { r: 180 }, 'io'); sfx('tick', q('طويل'), .4);
  c3.pulse(q('دهاء'), tSol, .04, .8); sfx('chime', q('دهاء'), .45);
  // --- C: the secret source — a hostess from another casino
  const Cc = lay(sc, tSol, tTwo, .35, .35);
  bgGrad(Cc.g, '#3A1748', '#0B0716', true); dust(Cc.g, 26, C.magenta, .16, 47);
  G(Cc.g, `<circle cx="1180" cy="620" r="440" fill="url(#GLOWM)"/>`);
  const tSec = q('مصدر'), tGirl = q('بنت');
  const src = actor(Cc.g, CAST.source(), 1180, 1010, 1.1); src.k(0, { o: 0 }).k(tGirl - .05, { o: 0 }).k(tGirl, { o: 1 });
  src.P('eyes').blinks([], 3.5, .2); mouthCtl(src, [[0, 'S']]);
  const sil = place(Cc.g, darkOf(CAST.source()), 1180, 1010, 1.1);
  sil.k(0, { o: 0 }).k(tSec - .1, { o: 0, y: 30 }).k(tSec + .3, { o: 1, y: 0 }, 'o').k(tGirl, { o: 1 }).k(tGirl + .6, { o: 0 });
  const sec = pill(`${ic('lock', C.night, 40, 10)} مصدر سرّي`, C.cream, { x: 600, y: 300, size: 52, parent: Cc.d }); sec.pop(tSec - .05, .45); sfx('pop', tSec, .5);
  Cc.d.appendChild(stamp('سرّي', 600, 430, q('سري') + .05, C.red, -10, 72).el);
  [[1030, 470], [1340, 520], [1290, 390], [1000, 640]].forEach(([x, y], i) => { const sp = place(Cc.g, sparkle(), x, y, .9); sp.pop(q('الجمال') - .2 + i * .1, .4); sp.on((t, v) => { v.r += t * 40; }); });
  sfx('chime', q('الجمال'), .5);
  const rk = pill('بتشتغل «ريكلام»', C.magenta, { x: 600, y: 610, size: 48, c: '#fff', parent: Cc.d }); rk.pop(q('ركلام') - .15, .45); sfx('pop', q('ركلام'), .5);
  T('بتقعد مع زباين الكازينو', { x: 600, y: 705, size: 36, w: 700, c: C.fog, font: 'taj', parent: Cc.d }).fadeIn(q('ركلام') + .3, .4);
  // --- C2: brought from another casino, because he knows every girl in his own
  const C2 = lay(sc, tTwo, tInst, .35, .35);
  bgGrad(C2.g, '#24123A', '#08060F', true); dust(C2.g, 20, C.cyan, .12, 49);
  G(C2.g, `<rect x="-200" y="820" width="${W + 400}" height="400" fill="#0E0B18"/>`);
  const front = (x, col) => `<g transform="translate(${x},820)"><rect x="-300" y="-440" width="600" height="440" fill="#1C1730"/><rect x="-320" y="-460" width="640" height="30" fill="#2A2342"/>
    <rect x="-70" y="-200" width="140" height="200" fill="#0C0A14"/><rect x="-56" y="-186" width="112" height="186" fill="${col}" opacity=".18"/>
    ${[-200, 200].map(wx => `<rect x="${wx - 60}" y="-230" width="120" height="140" rx="6" fill="${C.amber}" opacity=".25"/>`).join('')}</g>`;
  G(C2.g, front(520, C.magenta) + front(1400, C.cyan));
  neon(C2.g, C2.d, 520, 470, 460, 110, C.magenta, 'كازينو التاجر', 46);
  neon(C2.g, C2.d, 1400, 470, 460, 110, C.cyan, 'كازينو تاني', 46);
  const tA = q('جابوها');
  N(G(C2.g, `<path pathLength="1" d="M 1360 700 Q 960 400 560 700" stroke="${C.cream}" stroke-width="7" fill="none" stroke-linecap="round"/>`)).draw(tA, .9, 'io');
  N(G(C2.g, `<path d="M 560 700 L 602 683 L 575 655 Z" fill="${C.cream}"/>`)).fadeIn(tA + .85, .15);
  const lt = place(C2.g, token(SRC_O, C.magenta, 54), 0, 0, 1, { origin: [0, 0] });
  lt.on((t, v) => { const u = Ease.io(clamp((t - tA) / .9)); v.x = qBez(u, 1400, 960, 520); v.y = qBez(u, 700, 400, 700) - 70; v.o = clamp((t - tA + .6) / .3); });
  sfx('whoosh', tA, .45);
  const tKnow = q('حافظ');
  const girls = [C.skinL, C.skinM, C.skinP, C.skinL].map((sk, i) => { const x = 310 + i * 140;
    const gt = place(C2.g, token({ skin: sk, hair: 'wavy', hairCol: ['#1A1110', '#5A3A22', '#2A1A12', '#7A4A2A'][i], lash: true, lips: '#A8323F', brow: 'n' }, C.cream, 40), x, 975, 1);
    gt.pop(tKnow + .1 + i * .1, .4); Icon(C2.g, 'check', x, 905, 56, C.green, null, 14).draw(q('البنات') + i * .1, .3, 'o'); return gt; });
  sfx('pop', tKnow + .1, .4); sfx('ding', q('البنات'), .4);
  const knows = pill(`${ic('eye', C.night, 40, 10)} حافظ كل البنات اللي عنده`, C.amber, { x: 520, y: 300, size: 40, parent: C2.d }); knows.pop(tKnow - .1, .45);
  const nw = pill('وش جديد', C.magenta, { x: 520, y: 760, size: 38, c: '#fff', parent: C2.d }); nw.pop(q('الكازينو') - .1, .45); sfx('pop', q('الكازينو'), .45);
  // --- D: the instructions
  const D = lay(sc, tInst, null, .35);
  bgGrad(D.g, '#1E2A4A', '#070A14', true); dust(D.g, 14, C.cream, .1, 53);
  const paper = place(D.g, `<rect x="-330" y="-300" width="660" height="600" rx="14" fill="${C.paper}"/><rect x="-330" y="-300" width="660" height="84" rx="14" fill="#D8CFB9"/>
    <rect x="-90" y="-326" width="180" height="46" rx="10" fill="#6B5B44"/>`, 640, 560, 1);
  paper.slide(tInst + .05, .6, 0, 60); sfx('page', tInst + .1, .6);
  T(`${ic('alert', C.red, 44, 11)} التعليمات`, { x: 640, y: 302, size: 50, w: 900, c: '#3A2E20', shadow: false, parent: D.d }).fadeIn(q('والتعليمات') + .1, .3);
  [['group', 'اقعدي جنبه', tSit], ['chat', 'اشغليه', tBusy], ['lock', 'ممنوع سيرة المخدرات', q('وما')]].forEach(([icn, txt, t], i) => {
    const r = T(`<div style="display:flex;align-items:center;gap:18px">${svgI(icn, i === 2 ? C.red : '#6B5B44', 54, 10)}<span>${txt}</span></div>`,
      { x: 640, y: 430 + i * 120, size: 46, w: 800, c: i === 2 ? '#B3202C' : '#3A2E20', shadow: false, parent: D.d });
    r.k(0, { o: 0 }).k(t - .05, { o: 0, x: 40 }).k(t + .3, { o: 1, x: 0 }, 'o'); sfx('click', t, .5); });
  const tN = q('بعد') - .1;
  for (let i = 0; i < 5; i++) { const x = 1780 - i * 150;
    place(D.g, `<circle r="58" fill="#141C33" stroke="#2A3352" stroke-width="5"/><g transform="translate(-39,-35) scale(.56)"><path d="${ICON.moon}" fill="#F4E9C8"/></g>`, x, 560, 1).pop(tN + i * .12, .4);
    T(toAr(i + 1), { x, y: 660, size: 40, w: 800, c: C.fog, parent: D.d }).fadeIn(tN + i * .12 + .1, .3); }
  T('السهرات', { x: 1480, y: 750, size: 40, w: 800, c: C.fog, font: 'taj', parent: D.d }).fadeIn(tN + .3, .4); sfx('pop', tN, .4);
  [[3, q('رابع')], [4, q('خامس')]].forEach(([i, t]) => { N(G(D.g, `<circle cx="${1780 - i * 150}" cy="560" r="68" fill="none" stroke="${C.amber}" stroke-width="8"/>`)).pop(t, .4); sfx('ding', t, .45); });
  const ok = pill(`${ic('key', C.night, 40, 10)} بعدها بس`, C.amber, { x: 1255, y: 440, size: 40, parent: D.d }); ok.pop(q('سهرة') - .1, .45);
  sc.camera.k(t0, focus(1.06, 960, 560)).k(tNo, focus(1.0, 960, 540), 'sine').k(tSol, focus(1.05, 960, 540), 'sine')
    .k(tTwo, focus(1.08, 1000, 520), 'sine').k(tInst, focus(1.0, 960, 540), 'sine').k(END, focus(1.05, 960, 540), 'sine');
});

/* -------------------------------------------------------------- S15 · A MONTH OF THURSDAYS — THE PRICE LESSON */
BUILDERS.push(function s15() {
  const q = (k, n = 1, f) => cue('s15', k, n, f), t0 = seg('s15').start - .2, END = seg('s16').start + .2;
  const sc = scene('s15', t0, END), H15 = hud(sc), tQ = q('لو') - .3;
  // --- A: at his table, every Thursday for a month
  const A = lay(sc, t0, tQ, 0, .35);
  casinoIn(A.g); dust(A.g, 24, C.magenta, .14, 61);
  const wh = actor(A.g, CAST.whale(), 1180, 1130, 1.25), so = actor(A.g, CAST.source(), 760, 1130, 1.25);
  G(A.g, booth(960, 820, 920));
  wh.P('eyes').blinks([], 4.4, .3); so.P('eyes').blinks([], 3.6, 1.2);
  mouthCtl(wh, [[0, 'N'], [q('وبدأ'), 'S']], [[q('ويحكي'), q('اسكندرية') + .4]]);
  mouthCtl(so, [[0, 'S']], [[q('طلبت'), q('فيهم') + .3]]);
  const thu = T(`${ic('calendar', C.night, 40, 10)} خميس <span class="num">١</span>`, { x: 360, y: 150, size: 44, w: 800, c: C.night, bg: C.amber, pad: '8px 30px', rad: 40, parent: A.d });
  thu.pop(q('خميس') - .25, .4).k(q('خميس'), { num: 1 }).k(q('لحد') - .1, { num: 4 }, 'lin').k(q('وبدأ'), { o: 1 }).k(q('وبدأ') + .3, { o: 0 }); sfx('page', q('خميس'), .4);
  const month = pill('شهر كامل', C.cream, { x: 360, y: 235, size: 38, parent: A.d }); month.pop(q('شهر') - .05, .4).k(q('وبدأ'), { o: 1 }).k(q('وبدأ') + .3, { o: 0 });
  const tTrust = q('آمن');
  const lockM = `<rect x="-40" y="-10" width="80" height="64" rx="12" fill="${C.amber}"/><g data-k="sh"><path d="M -24 -10 V -34 a 24 24 0 0 1 48 0 V -10" stroke="${C.amber}" stroke-width="12" fill="none"/></g><circle cx="0" cy="18" r="8" fill="${C.night}"/>`;
  const lk = place(A.g, lockM, 960, 470, 1.3); lk.pop(tTrust - .45, .4); NP(lk.g, 'sh').k(tTrust - .05, { y: 0 }).k(tTrust + .2, { y: -18 }, 'back');
  lk.k(q('وبدأ'), { o: 1 }).k(q('وبدأ') + .3, { o: 0 }); sfx('unlock', tTrust, .55);
  const tr = T('أمِن لها', { x: 960, y: 585, size: 40, w: 800, c: C.cream, parent: A.d }); tr.up(tTrust, .4, 10).k(q('وبدأ'), { o: 1 }).k(q('وبدأ') + .3, { o: 0 });
  wh.P('armR').k(q('يفرد') - .1, { r: 0 }).k(q('يفرد') + .3, { r: -150 }, 'back').k(q('ويحكي') + .6, { r: -150 }).k(q('ويحكي') + 1.0, { r: -25 }, 'io');
  Icon(A.g, 'crown', 1180, 420, 110, C.gold, null, 9).pop(q('عضلات') - .1, .45); sfx('chime', q('عضلات'), .4);
  const inf = say(`${ic('crown', C.gold, 46, 10)} نفوذ في ${ic('pin', C.red, 42, 11)}إسكندرية`, 1430, 300, { tail: 'l', size: 42, parent: A.d });
  inf.pop(q('نفوذه') - .1, .45, .5).k(q('ساعتها') - .2, { o: 1 }).k(q('ساعتها') + .1, { o: 0 }); sfx('pop', q('نفوذه'), .45);
  const boxS = `<svg width="78" height="60" viewBox="-74 -54 148 108" style="display:block">${box('#B98A55')}</svg>`;
  const ask = say(`<div style="display:flex;align-items:center;gap:10px">${boxS}${boxS}<span>كرتونتين حشيش</span></div>`, 560, 300, { tail: 'r', size: 42, parent: A.d });
  ask.pop(q('كرتونتين') - .15, .45, .5).k(q('بجملة') - .3, { o: 1 }).k(q('بجملة'), { o: 0 }); sfx('pop', q('كرتونتين'), .5);
  const gain = pill(`${ic('money', C.night, 40, 9)} عايزة تكسب فيهم`, C.green, { x: 560, y: 450, size: 40, c: '#fff', parent: A.d });
  gain.pop(q('تكسب') - .1, .45).k(q('بجملة') - .3, { o: 1 }).k(q('بجملة'), { o: 0 }); sfx('chime', q('تكسب'), .35);
  const stone = T('جملة تتحفر في التاريخ', { x: 960, y: 330, size: 66, w: 900, c: '#3A3630', bg: '#9A958A', pad: '26px 60px', rad: 18, parent: A.d,
    shadow: '0 2px 0 rgba(255,255,255,.35), 0 -2px 0 rgba(0,0,0,.35)', css: { border: '6px solid #6E6A60', boxShadow: '0 20px 50px rgba(0,0,0,.55)' } });
  stone.k(0, { o: 0 }).k(q('بجملة') - .05, { o: 0, y: -260 }).k(q('بجملة') + .3, { o: 1, y: 0 }, 'bounce'); sfx('thud', q('بجملة') + .25, .8); sfx('crack', q('تتحفر'), .4);
  // --- B: the quote, on the road from Alexandria to Cairo
  const B = lay(sc, tQ, null, .35);
  bgGrad(B.g, '#E3C894', '#B98E58');
  G(B.g, `<path d="M -200 -200 H 980 Q 760 120 470 240 Q 220 330 -200 300 Z" fill="#3E7CB1"/>
    ${[0, 1, 2].map(i => `<path d="M ${60 + i * 160} ${120 + i * 40} q 30 -14 60 0 q 30 14 60 0" stroke="#7FB2DA" stroke-width="5" fill="none"/>`).join('')}
    ${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${rnd(i * 7 + 5) * 1900}" cy="${420 + rnd(i * 3 + 2) * 600}" rx="${40 + rnd(i) * 60}" ry="10" fill="#C9A66E" opacity=".5"/>`).join('')}`);
  const RD = [380, 400, 780, 400, 1080, 730, 1520, 720];
  G(B.g, `<path d="M ${RD[0]} ${RD[1]} C ${RD[2]} ${RD[3]} ${RD[4]} ${RD[5]} ${RD[6]} ${RD[7]}" stroke="#4A4640" stroke-width="48" fill="none" stroke-linecap="round"/>
    <path d="M ${RD[0]} ${RD[1]} C ${RD[2]} ${RD[3]} ${RD[4]} ${RD[5]} ${RD[6]} ${RD[7]}" stroke="#F2E6C8" stroke-width="5" fill="none" stroke-dasharray="24 20"/>`);
  const city = (x, y, n, seed) => Array.from({ length: n }, (_, i) => { const w = 34 + rnd(seed + i) * 30, h = 50 + rnd(seed + i * 3) * 90;
    return `<rect x="${x + (i - n / 2) * 40}" y="${y - h}" width="${w}" height="${h}" fill="${i % 2 ? '#6E7F9A' : '#56667F'}"/>`; }).join('');
  G(B.g, city(380, 380, 7, 81) + city(1520, 690, 8, 91) + `<path d="M 1700 800 L 1770 700 L 1840 800 Z M 1800 810 L 1850 740 L 1900 810 Z" fill="#C99A55"/>`);
  T('إسكندرية', { x: 230, y: 470, size: 44, w: 900, c: '#2A2015', shadow: false, parent: B.d }).fadeIn(tQ, .3);
  T('القاهرة', { x: 1520, y: 790, size: 44, w: 900, c: '#2A2015', shadow: false, parent: B.d }).fadeIn(tQ, .3);
  quote('«لو هييجي ياخدهم من عندي في إسكندرية… <b style="color:#F2A33A">بكذا</b>»', q('لو'), q('ولو') - .3, { size: 44 });
  quote('«ولو هجيبهم له القاهرة… الحتة هتزيد <b style="color:#F2A33A">ألف جنيه</b>!»', q('ولو'), null, { size: 44 });
  const tag1 = T(`${ic('money', C.night, 38, 9)} بكذا`, { x: 380, y: 200, size: 44, w: 900, c: C.night, bg: C.cream, pad: '8px 30px', rad: 14, parent: B.d, css: { border: `4px solid ${C.night}` } });
  tag1.pop(q('بكذا') - .1, .45); sfx('pop', q('بكذا'), .5);
  const tGo = q('هجيبهم');
  const bx = place(B.g, box('#B98A55'), 0, 0, 1, { origin: [0, 0] });
  bx.on((t, v) => { const u = Ease.io(clamp((t - tGo) / 1.7)); v.x = cBez(u, RD[0], RD[2], RD[4], RD[6]); v.y = cBez(u, RD[1], RD[3], RD[5], RD[7]) - 40; v.s = .7; v.o = clamp((t - tGo + .3) / .3); });
  sfx('whoosh', tGo, .4);
  const tUp = q('هتزيد');
  const tag2 = T(`+<span class="num">٠</span> جنيه`, { x: 1520, y: 520, size: 72, w: 900, c: C.night, bg: C.amber, pad: '6px 40px', rad: 16, parent: B.d, css: { border: `5px solid ${C.night}` } });
  tag2.pop(tUp - .15, .5, .4).k(tUp, { num: 0 }).k(q('جنيه') + .2, { num: 1000 }, 'o'); sfx('chime', tUp + .1, .6); sfx('hit', q('ألف'), .5);
  sc.camera.k(t0, focus(1.05, 960, 560)).k(tQ, focus(1.0, 960, 540), 'sine').k(tGo, focus(1.0, 960, 540), 'sine').k(END, focus(1.1, 1300, 640), 'io');
});

/* -------------------------------------------------------------- S16 · "WHY?" — THE NIGHT CHECKPOINTS */
BUILDERS.push(function s16() {
  const q = (k, n = 1, f) => cue('s16', k, n, f), t0 = seg('s16').start - .2, END = seg('s17').start + .2;
  const sc = scene('s16', t0, END), H16 = hud(sc), tCp = q('الضباط') - .3, tTest = q('ودي') - .25;
  // --- A: she asks why; he curses
  const A = lay(sc, t0, tCp, 0, .35);
  casinoIn(A.g); dust(A.g, 20, C.magenta, .12, 63);
  const wh = actor(A.g, CAST.whale(), 1120, 1120, 1.25), so = actor(A.g, CAST.source(), 700, 1120, 1.25);
  G(A.g, booth(910, 900, 900));
  const tCurse = q('شتم');
  mouthCtl(so, [[0, 'N']], [[q('سألته'), q('ليه') + .4]]);
  mouthCtl(wh, [[0, 'N'], [tCurse, 'F']], [[tCurse, tCurse + .8], [q('وقال'), q('وقال') + .6]]);
  wh.P('eyes').blinks([], 4.1, .5); so.P('eyes').blinks([tCurse + .1], 3.8, 1); wh.shake(tCurse, .5, 6);
  const why = say('ليه؟', 640, 330, { tail: 'r', size: 64, parent: A.d }); why.pop(q('ليه') - .1, .4, .5); sfx('pop', q('ليه'), .5);
  const cur = say('<span style="letter-spacing:4px">#@!%$</span>', 1250, 300, { tail: 'l', size: 66, bg: C.red, c: '#fff', parent: A.d });
  cur.pop(tCurse, .35, .4); cur.shake(tCurse + .1, .5, 8); sfx('glitch', tCurse, .5); sfx('buzz', tCurse + .05, .4);
  // --- B: officers at night checkpoints, searching every car
  const B = lay(sc, tCp, tTest, .35, .35);
  sky(B.g, 'night'); G(B.g, skyline(71, 700, '#101830', C.sodium, .5));
  Icon(B.g, 'moon', 1720, 160, 110, '#F4E9C8', null, 8);
  G(B.g, `<rect x="-200" y="700" width="${W + 400}" height="600" fill="#161C30"/><rect x="-200" y="700" width="${W + 400}" height="8" fill="#262E4A"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 160 - 100}" y="1040" width="90" height="10" rx="5" fill="#E8E2D2" opacity=".45"/>`).join('')}`);
  const cars = [['#5A5F6A', -60], ['#3F6B8E', 470], ['#7A1F2B', 1000]].map(([c, x]) => place(B.g, sedan(c), x, 980, .78));
  cars.forEach(c => c.k(tCp, { x: 0 }).k(tTest, { x: 70 }, 'sine'));
  [1330, 1700, 1820].forEach(x => place(B.g, cone(), x, 1000, 1.1));
  const of = actor(B.g, CAST.officer(), 1500, 1000, .95);
  of.P('armL').k(0, { r: 70 }); of.P('eyes').blinks([], 3.7, .4); mouthCtl(of, [[0, 'N']]);
  const torch = N(G(B.g, `<path d="M 1292 731 L 860 780 L 880 940 Z" fill="#FFF6D8" opacity=".22"/>`), { origin: [1292, 731] }); torch.on((t, v) => { v.r = Math.sin(t * 1.3) * 4; });
  const cp = pill(`${ic('moon', C.night, 38, 9)} كمين بالليل`, C.cream, { x: 960, y: 130, size: 46, parent: B.d }); cp.pop(q('الأكمنة') - .1, .45); sfx('pop', q('الأكمنة'), .45);
  B.d.appendChild(stamp('تفتيش!', 960, 300, q('تفتيش') - .1, C.red, -7, 80).el);
  // --- C: a big dealer's testimony
  const Cc = lay(sc, tTest, null, .35);
  bgGrad(Cc.g, '#1E2A4A', '#070A14', true); dust(Cc.g, 14, C.cream, .1, 67);
  const cert = T(`<div style="font-size:30px;color:#8A7D62;font-family:Tajawal">شهادة</div><div>من تاجر كبير</div>`,
    { x: 960, y: 210, size: 56, w: 900, c: '#3A2E20', bg: C.paper, pad: '18px 60px', rad: 10, shadow: false, parent: Cc.d, css: { border: `6px double ${C.gold}`, boxShadow: '0 18px 44px rgba(0,0,0,.45)' } });
  cert.pop(q('شهادة') - .1, .5, .5); sfx('page', q('شهادة'), .5);
  const s1 = card(Cc.d, 'shield', C.cream, 'ظابط في كمين بالليل', 1530, 600, { is: 120, t: { size: 46 } });
  s1.pop(q('الضابط') - .1, .45); sfx('pop', q('الضابط'), .45);
  const zero = pill('حتى لو صفر قضايا', C.red, { x: 1530, y: 830, size: 38, c: '#fff', parent: Cc.d }); zero.pop(q('قضية') - .2, .45); sfx('pop', q('قضية'), .45);
  const chart = `<svg width="250" height="150" viewBox="0 0 200 120" style="display:block"><path d="M 10 110 H 190 M 10 110 V 10" stroke="#5A6480" stroke-width="5" fill="none"/>
    <path d="M 16 96 L 60 84 L 100 70 L 140 44 L 178 18" stroke="${C.red}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M 186 12 l -30 4 l 16 22 z" fill="${C.red}"/></svg>`;
  const s2 = T(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px">${chart}<span>بيرفع سعر المخدرات</span></div>`,
    { x: 985, y: 600, size: 46, w: 800, c: C.cream, bg: 'rgba(11,16,32,.86)', pad: '24px 36px', rad: 26, parent: Cc.d, css: { border: `3px solid ${C.red}` } });
  s2.pop(q('بيرفع') - .1, .45); sfx('riser', q('بيرفع') - .3, .3); sfx('hit', q('سعر'), .45);
  const s3x = 420, s3y = 640;
  const dealers = G(Cc.g, [[-80, 0], [0, -10], [80, 0]].map(([dx, dy]) => `<g transform="translate(${s3x + dx},${s3y + 90 + dy}) scale(1.05)">${personFlat('#2A2236', '#3A3046')}</g>`).join(''));
  N(dealers).fadeIn(q('وبيضيق') - .2, .3);
  const ring = N(G(Cc.g, `<circle cx="${s3x}" cy="${s3y}" r="200" fill="none" stroke="${C.red}" stroke-width="10" stroke-dasharray="26 16"/>`));
  ring.k(0, { o: 0 }).k(q('وبيضيق') - .2, { o: 0, s: 1.3 }).k(q('وبيضيق'), { o: 1 }).k(q('الخناق') + .6, { s: .72 }, 'io'); ring.on((t, v) => { v.r = t * 14; });
  T('بيضيّق الخناق على التجار', { x: s3x, y: 880, size: 40, w: 800, c: C.cream, parent: Cc.d }).up(q('الخناق') - .1, .45, 12); sfx('lock', q('الخناق') + .4, .5);
  const arr = (x1, x2) => `<path d="M ${x1} 600 H ${x2}" stroke="${C.fog}" stroke-width="8" stroke-linecap="round"/><path d="M ${x2 - 4} 600 l 26 -18 v 36 z" fill="${C.fog}"/>`;
  N(G(Cc.g, arr(1272, 1230))).fadeIn(q('بيرفع') - .2, .3); N(G(Cc.g, arr(735, 668))).fadeIn(q('وبيضيق') - .3, .3);
  sc.camera.k(t0, focus(1.04, 960, 560)).k(tCp, focus(1.0, 960, 540), 'sine').k(tTest, focus(1.05, 1000, 560), 'sine').k(tTest + .4, focus(1.0, 960, 540), 'sine')
    .k(END, focus(1.04, 960, 560), 'sine');
});

/* -------------------------------------------------------------- S17 · ZERO HOUR INSIDE THE CASINO */
BUILDERS.push(function s17() {
  const q = (k, n = 1, f) => cue('s17', k, n, f), t0 = seg('s17').start - .2, END = seg('s18').start + .2;
  const sc = scene('s17', t0, END), H17 = hud(sc);
  const tProb = q('بس') - .2, tIn = q('اتنين') + .15, tBag = q('والبنت') - .25, tOpen = q('فتح') - .1;
  // --- A: the promised Thursday
  const A = lay(sc, t0, tProb, 0, .35);
  bgGrad(A.g, '#2A1424', '#0B0716', true); dust(A.g, 18, C.amber, .14, 71);
  chapter('ساعة الصفر', t0 + .15, q('الضباط') - .1, 380, C.red);
  const cal = T(`<div style="background:${C.red};color:#fff;font-size:36px;padding:6px 0">الخميس</div><div style="padding:14px 46px 10px">${svgI('moon', C.night, 96, 9)}</div>`,
    { x: 720, y: 700, size: 40, w: 900, c: C.night, bg: C.paper, pad: '0', rad: 12, shadow: false, parent: A.d, css: { boxShadow: '0 18px 44px rgba(0,0,0,.45)', overflow: 'hidden' } });
  cal.pop(q('الخميس') - .1, .45, .5); sfx('page', q('الخميس'), .5);
  const wr = place(A.g, warrant(), 1220, 700, 1.0); wr.slide(q('النيابة') - .5, .5, 0, 300); sfx('page', q('النيابة') - .45, .5);
  checkAt(A.g, 1300, 770, 130, q('النيابة') + .1);
  T('إذن النيابة', { x: 1220, y: 900, size: 40, w: 800, c: C.cream, parent: A.d }).up(q('النيابة'), .4, 10);
  // --- B: nobody knows where his car is parked, or even what kind it is
  const B = lay(sc, tProb, tIn, .35, .35);
  sky(B.g, 'night'); G(B.g, skyline(73, 760, '#0F1630', C.sodium, .6)); ground(B.g, 900, '#141A2C', '#232B45');
  place(B.g, lampPost(560), 500, 900, 1); place(B.g, lampPost(560), 1450, 900, 1);
  const cols = ['#5A5F6A', '#7A1F2B', '#1A1D24', '#3F6B8E'];
  const tKind = q('نوعها');
  cols.forEach((c, i) => { const p = place(B.g, sedan(c), 260 + i * 470, 965, .7); const body = part(p.g, 'body').querySelector('path');
    p.on(t => { body.setAttribute('fill', t > tKind - .1 ? cols[(i + Math.floor((t - tKind) * 3) + 4) % 4] : c); });
    T('؟', { x: 260 + i * 470, y: 740, size: 110, w: 900, c: C.amber, parent: B.d }).pop(q('فين') - .3 + i * .12, .4).float(8, 1.6, i * .25); });
  sfx('pop', q('فين') - .3, .4);
  const prob = pill(`${ic('alert', C.night, 40, 10)} مشكلة واحدة!`, C.red, { x: 960, y: 175, size: 50, c: '#fff', parent: B.d }); prob.pop(q('مشكلة') - .1, .45); sfx('hit', q('مشكلة'), .5);
  T('عربيته مركونة فين؟', { x: 960, y: 285, size: 64, w: 900, c: C.cream, parent: B.d }).up(q('يعرف'), .45, 14);
  T('ولا حتى نوعها إيه!', { x: 960, y: 380, size: 54, w: 800, c: C.amber, parent: B.d }).up(tKind - .1, .45, 14); sfx('glitch', tKind, .35);
  // --- C: two officers at a back table, like customers
  const Cc = lay(sc, tIn, tBag, .35, .35);
  casinoIn(Cc.g); dust(Cc.g, 20, C.magenta, .12, 75);
  const tWalk = q('دخلوا') - .2, tSat = q('وقعدوا') + .2;
  const offs = [[330, '#3A4A3A', C.skinD, false], [560, '#4A3A4A', C.skinM, true]].map(([x, top, sk, must], i) => {
    const o = actor(Cc.g, CAST.officer({ top, skin: sk, must, jacket: false, shirt: null }), x, 900, .7);
    o.k(0, { x: -900 }).k(tWalk + i * .15, { x: -900 }).k(tSat + i * .15, { x: 0 }, 'o'); walk(o, tWalk + i * .15, tSat + i * .15, 2.2, 16);
    o.P('eyes').blinks([], 3.6, i); mouthCtl(o, [[0, 'N']]); return o; });
  G(Cc.g, booth(445, 780, 420, '#2A1F36'));
  offs.forEach((o, i) => Icon(Cc.g, 'shield', [330, 560][i], 470, 60, C.cyan, { fill: C.night, stroke: C.cyan, r: 70 }, 9).pop(q('ضباط', 2) + i * .1, .4));
  const wh = actor(Cc.g, CAST.whale(), 1380, 1040, .95), so = actor(Cc.g, CAST.source(), 1020, 1040, .95);
  G(Cc.g, booth(1200, 820, 700));
  wh.P('eyes').blinks([], 4.2, .7); so.P('eyes').blinks([], 3.5, .2); mouthCtl(wh, [[0, 'S']]); mouthCtl(so, [[0, 'S']]);
  const cust = pill(`${ic('group', C.night, 40, 9)} كأنهم زباين`, C.cyan, { x: 445, y: 360, size: 42, parent: Cc.d }); cust.pop(q('كأنهم') - .1, .45); sfx('pop', q('كأنهم'), .45);
  // --- D: outside, she takes the money bag from a third officer
  const D = lay(sc, tBag, tOpen, .35, .35);
  casinoFront(D.g);
  T('كازينو', { x: 960, y: 385, size: 84, w: 900, c: tint(C.magenta, .55), shadow: `0 0 18px ${C.magenta}, 0 0 4px ${C.magenta}`, parent: D.d });
  const o3 = actor(D.g, CAST.officer({ skin: C.skinW, top: '#2A3550' }), 1700, 900, .9); o3.P('eyes').blinks([], 3.9, .2); mouthCtl(o3, [[0, 'N']]);
  const tTake = q('خدت'), tGoIn = q('ودخلت');
  const so2 = actor(D.g, CAST.source(), 1380, 900, .9);
  so2.k(tGoIn, { x: 0, o: 1 }).k(tGoIn + .7, { x: -470 }, 'io').k(tGoIn + .75, { o: 1 }).k(tGoIn + 1.0, { o: 0 }); walk(so2, tGoIn, tGoIn + .7, 2.4, 14);
  so2.P('eyes').blinks([], 3.4, .6); mouthCtl(so2, [[0, 'S']]);
  const bc = place(D.g, briefcase(), 0, 0, 1, { origin: [0, 0] });
  bc.on((t, v) => { const u = Ease.io(clamp((t - tTake) / .4)); const sx = so2.val('x', t) * .9; v.x = lerp(1630, 1440, u) + (t > tTake + .4 ? sx : 0); v.y = 790; v.s = .5; v.o = so2.val('o', t); });
  sfx('swipe', tTake, .4);
  const lbl = pill('شنطة الفلوس', C.amber, { x: 1560, y: 690, size: 38, parent: D.d }); lbl.pop(q('شنطة') - .1, .4).k(tGoIn - .2, { o: 1 }).k(tGoIn + .1, { o: 0 });
  const third = pill('ظابط تالت برّه', C.cream, { x: 1700, y: 380, size: 38, parent: D.d }); third.pop(q('تالت') - .15, .4);
  // --- E: he opens it, looks at the money: "fine… I'll put the money in the car and bring the stuff"
  const E = lay(sc, tOpen, null, .35);
  casinoIn(E.g); dust(E.g, 20, C.magenta, .12, 77);
  const wh2 = actor(E.g, CAST.whale(), 1080, 1180, 1.35);
  G(E.g, booth(960, 900, 1100));
  const bc2 = place(E.g, briefcase(), 720, 830, 1.5); bc2.k(tOpen - .35, { x: -220, o: 0 }).k(tOpen - .1, { o: 1 }, 'o').k(tOpen + .25, { x: 0 }, 'o5'); sfx('swipe', tOpen - .2, .4);
  const tOp = q('فتح');
  NP(bc2.g, 'lid', { origin: [-120, -24] }).k(tOp - .05, { r: 0 }).k(tOp + .3, { r: -110 }, 'back'); sfx('unlock', tOp, .55);
  N(G(E.g, `<circle cx="720" cy="760" r="260" fill="url(#GLOW)"/>`)).fadeIn(tOp + .2, .4);
  const tLook = q('وبص');
  wh2.P('head').k(tLook - .1, { r: 0, x: 0 }).k(tLook + .3, { r: -7, x: -6 }, 'io'); wh2.P('eyes').blinks([], 4.6, .4);
  [[1040, 597], [1120, 597]].forEach(([x, y], i) => { const sp = place(E.g, sparkle('#FFF6D8'), x, y, .55); sp.pop(tLook + .35 + i * .08, .35); sp.on((t, v) => { v.r += t * 60; }); });
  sfx('chime', tLook + .35, .45);
  mouthCtl(wh2, [[0, 'N'], [tLook + .3, 'S']], [[q('تمام') - .05, q('تمام') + .45], [q('هقوم') - .05, q('الحاجة') + .5]]);
  const b1 = say('تمام…', 1200, 330, { tail: 'l', size: 66, parent: E.d }); b1.pop(q('تمام') - .1, .4, .5).k(q('هقوم') - .2, { o: 1 }).k(q('هقوم'), { o: 0 }); sfx('pop', q('تمام'), .45);
  const b2 = say('هقوم أحط الفلوس في العربية…<br>وأجيب الحاجة', 1330, 320, { tail: 'l', size: 46, parent: E.d }); b2.pop(q('هقوم') - .05, .4, .5); sfx('pop', q('هقوم'), .45);
  sc.camera.k(t0, focus(1.05, 960, 560)).k(tProb, focus(1.0, 960, 540), 'sine').k(tIn, focus(1.04, 960, 540), 'sine').k(tBag, focus(1.0, 960, 540), 'sine')
    .k(tOpen, focus(1.05, 960, 560), 'sine').k(tOpen + .6, focus(1.0, 960, 540), 'sine').k(END, focus(1.08, 900, 560), 'sine');
});

/* -------------------------------------------------------------- S18 · THE TAXI — THE ARREST — THE KEY */
BUILDERS.push(function s18() {
  const q = (k, n = 1, f) => cue('s18', k, n, f), t0 = seg('s18').start - .2, END = seg('s19').start + .2;
  const sc = scene('s18', t0, END), H18 = hud(sc);
  // voice envelope — speech-to-text squeezed these words together
  const tSudden = 351.04, tWave = 352.22, tIf = 353.82, tRuin = 355.52, tFlash = 357.48, tJump = 358.28, tGrab = 359.8, tMoney = 360.76, tTaxi = 362.0;
  const tBut = 363.06, tCool = 363.7, tSay1 = 365.76, tSay2 = 366.42, tPocket = 367.48, tKey = 369.36, tRemote = 369.62;
  // --- A: he walks out, sees the officers getting up, waves at a taxi… and the pounce
  const A = lay(sc, t0, tBut - .1, 0, .3);
  casinoFront(A.g);
  T('كازينو', { x: 960, y: 385, size: 84, w: 900, c: tint(C.magenta, .55), shadow: `0 0 18px ${C.magenta}, 0 0 4px ${C.magenta}`, parent: A.d });
  // two officers getting up behind the glass door (they come out of it at the pounce)
  [910, 1010].forEach((x, i) => place(A.g, silhouette('#2A2040'), x, 880, .42)
    .k(0, { o: 0 }).k(q('وهم') - .1 + i * .1, { o: 0, y: 40 }).k(q('وهم') + .4 + i * .1, { o: 1, y: 0 }, 'o').k(tJump, { o: 1 }).k(tJump + .15, { o: 0 }));
  // the taxi faces left and is drawn first, so it passes behind the people
  const tx = actor(A.g, flipX(taxi({ drv: [C.skinD, '#2A221D'] })), 1720, 905, .9);
  tx.k(0, { x: 1300 }).k(tWave + .1, { x: 1300 }).k(tIf - .3, { x: 0 }, 'o5').k(tTaxi + .2, { x: 0 }).k(tTaxi + 1.6, { x: -2300 }, 'i');
  for (const k of ['wheelB', 'wheelF']) tx.P(k).on((t, v) => { v.r -= (tx.val('x', t) / (2 * Math.PI * 40)) * 360; });   // mirrored drawing: spin the other way
  // what if he gets in with the money? a ghost of the taxi drives off with the briefcase on its roof
  const ghost = place(A.g, flipX(taxi()) + `<g transform="translate(0,-250) scale(.8)">${briefcase()}</g>`, 1720, 905, .9);
  ghost.k(0, { o: 0 }).k(tIf + .2, { o: 0, x: 0 }).k(tIf + .5, { o: .55 }).k(tRuin + .6, { o: .55, x: -2300 }, 'i').k(tRuin + .7, { o: 0 });
  const tOut = q('وهو') - .1, tStop = q('وقف');
  const wh = actor(A.g, CAST.whale(), 960, 900, .9);
  wh.k(0, { o: 0 }).k(tOut, { o: 0, x: 0 }).k(tOut + .3, { o: 1 }).k(tStop, { x: 330 / .9 }, 'io'); walk(wh, tOut + .1, tStop, 2, 12);
  wh.P('eyes').blinks([], 4.0, .3); mouthCtl(wh, [[0, 'N'], [tGrab, 'O'], [tTaxi, 'F']]);
  wh.P('head').k(q('لمح') - .1, { x: 0, r: 0 }).k(q('لمح') + .2, { x: -10, r: -6 }, 'back').k(tStop - .2, { x: -10, r: -6 }).k(tStop + .2, { x: 0, r: 0 }, 'io');
  const ex = T('!', { x: 1030, y: 400, size: 110, w: 900, c: C.red, parent: A.d }); ex.on((t, v) => { v.x += wh.val('x', t) * .9; });
  ex.pop(q('لمح'), .35, .3).k(tStop, { o: 1 }).k(tStop + .3, { o: 0 }); sfx('hit', q('لمح'), .45);
  // the wave: right arm (towards the taxi); the briefcase is in the left hand
  wh.P('armR').k(tWave - .1, { r: 0 }).k(tWave + .25, { r: -150 }, 'back').k(tJump, { r: -150 }).k(tJump + .3, { r: -10 }, 'io')
    .on((t, v) => { if (t > tWave + .25 && t < tJump) v.r += Math.sin((t - tWave) * 12) * 12; });
  const wave = pill('بيشاور لتاكسي!', C.amber, { x: 960, y: 140, size: 46, parent: A.d }); wave.pop(tWave + .1, .45).k(tIf - .2, { o: 1 }).k(tIf, { o: 0 });
  sfx('whoosh', tSudden, .35); sfx('engine', tWave + .1, .6); sfx('horn', tIf - .5, .45);
  // the pounce: two officers out of the door, the third from outside (right)
  flash(sc, tFlash, '#FFFFFF', .6, .3); sfx('hit', tFlash + .02, .7);
  const cops = [[1000, -45, C.skinD, '#2E3A4E'], [1160, -227, C.skinM, '#3A3F4A'], [1440, 700, C.skinW, '#2A3550']].map(([x, dx, sk, top], i) => {
    const c = actor(A.g, CAST.officer({ skin: sk, top, jacket: false, shirt: null }), x, 905, .88); const tj = tJump + i * .12;
    c.k(0, { o: 0, x: dx }).k(tj, { o: 0, x: dx }).k(tj + .1, { o: 1 }).k(tj + .45, { x: 0 }, 'o5');
    c.on((t, v) => { const u = (t - tj) / .45; if (u > 0 && u < 1) v.y -= Math.sin(u * Math.PI) * 90; });
    c.P('armR').k(tj + .3, { r: 0 }).k(tj + .5, { r: i === 2 ? 0 : -80 }, 'back'); c.P('armL').k(tj + .3, { r: 0 }).k(tj + .5, { r: i === 2 ? 80 : 0 }, 'back');
    c.P('eyes').blinks([], 3.7, i * .4); mouthCtl(c, [[0, 'N']]); sfx('swipe', tj, .5); return c; });
  sfx('punch', tJump + .45, .7); sfx('thud', tJump + .55, .5);
  cops[0].P('armR').k(tMoney, { r: -80 }).k(tMoney + .4, { r: 0 }, 'io');   // takes the briefcase down to his side
  cops[2].P('armR').k(tTaxi - .1, { r: 0 }).k(tTaxi + .2, { r: -120 }, 'back').on((t, v) => { if (t > tTaxi + .2 && t < tTaxi + 1.2) v.r += Math.sin((t - tTaxi) * 14) * 14; });
  sfx('engine', tTaxi + .2, .7);
  // the briefcase: in his left hand, then in the first officer's hand (drawn above everyone)
  const bc = place(A.g, briefcase(), 0, 0, 1, { origin: [0, 0] });
  bc.on((t, v) => { const hx = 960 + wh.val('x', t) * .9 - 86, u = Ease.io(clamp((t - tMoney) / .45));
    v.x = lerp(hx, 1069, u); v.y = lerp(790, 800, u); v.s = .45; v.o = wh.val('o', t); });
  const red = N(S(A.g, 'rect', { x: -200, y: -200, width: W + 400, height: H + 400, fill: '#5A0A14' }));
  red.k(0, { o: 0 }).k(tIf - .1, { o: 0 }).k(tIf + .3, { o: .45 }, 'o').k(tFlash - .1, { o: .45 }).k(tFlash + .1, { o: 0 });
  const wif = pill(`${ic('money', '#fff', 38, 9)} لو ركب التاكسي بالفلوس…`, C.red, { x: 960, y: 140, size: 44, c: '#fff', parent: A.d });
  wif.pop(tIf + .05, .4).k(tFlash - .15, { o: 1 }).k(tFlash, { o: 0 });
  const ruin = T('المأمورية كلها… هتبوظ!', { x: 960, y: 250, size: 84, w: 900, c: '#fff', parent: A.d, shadow: '0 0 30px rgba(230,57,70,.8), 0 8px 0 #2A0508' });
  ruin.k(0, { o: 0 }).k(tRuin - .05, { o: 0, s: 1.2 }).k(tRuin + .2, { o: 1, s: 1 }, 'o').k(tFlash - .15, { o: 1 }).k(tFlash, { o: 0 }); ruin.shake(q('هتبوز') - .1, .5, 10);
  sfx('riser', tIf, .45); sfx('crack', q('هتبوز') - .05, .7);
  const cuffs = Icon(A.g, 'cuffs', 1290, 360, 120, C.cream, { fill: C.night, stroke: C.amber, r: 72 }, 9); cuffs.pop(tGrab, .45); sfx('lock', tGrab + .1, .7);
  const took = pill(`${ic('money', C.night, 38, 9)} خدوا الفلوس`, C.green, { x: 1000, y: 1000, size: 38, c: '#fff', parent: A.d }); took.pop(tMoney + .2, .4);
  const away = pill('ومشّوا التاكسي', C.cream, { x: 1700, y: 1000, size: 38, parent: A.d }); away.pop(tTaxi + .1, .4);
  // --- C: cold as ice — "what hash? I know nothing" — a key and a remote
  const Cc = lay(sc, tBut - .1, null, .3);
  bgGrad(Cc.g, '#1A2B44', '#060A14', true); G(Cc.g, `<circle cx="960" cy="420" r="560" fill="url(#GLOWW)" opacity=".25"/>`);
  const w2 = actor(Cc.g, CAST.whale(), 1000, 1260, 1.5);
  w2.P('head').k(tBut, { r: 0, y: 0 }).k(tCool + .4, { r: -5, y: -6 }, 'io'); w2.P('eyes').blinks([], 4.4, .5);
  mouthCtl(w2, [[0, 'N'], [tCool, 'S']], [[tSay1 - .05, tSay1 + .55], [tSay2 - .05, tSay2 + .7]]);
  const cool = pill('جامد جدًا', C.cyan, { x: 520, y: 260, size: 52, parent: Cc.d }); cool.pop(tCool, .45); sfx('pop', tCool, .45);
  const said = say('حشيش إيه؟! <span class="l2">أنا ما أعرفش حاجة.</span>', 1300, 320, { tail: 'l', size: 50, parent: Cc.d });
  const l2 = said.inner.querySelector('.l2'); l2.style.display = 'block'; N(l2).fadeIn(tSay2 - .05, .3);
  said.pop(tSay1 - .1, .4, .5).k(tPocket - .2, { o: 1 }).k(tPocket + .1, { o: 0 }); sfx('pop', tSay1, .45);
  const pk = N(G(Cc.g, `<rect x="862" y="850" width="96" height="70" rx="10" fill="none" stroke="${C.amber}" stroke-width="6" stroke-dasharray="14 10"/>`));
  pk.k(0, { o: 0 }).k(tPocket, { o: 0 }).k(tPocket + .3, { o: 1 }).pulse(tPocket + .3, tKey, .08, .5).k(tKey, { o: 1 }).k(tKey + .3, { o: 0 });
  sfx('rustle', tPocket + .2, .5);
  const pocket = pill('في جيبه…', C.amber, { x: 910, y: 980, size: 38, parent: Cc.d }); pocket.pop(tPocket + .2, .4).k(tKey, { o: 1 }).k(tKey + .3, { o: 0 });
  const spot = N(G(Cc.g, `<circle cx="560" cy="560" r="300" fill="url(#GLOW)"/>`)); spot.fadeIn(tKey - .1, .4);
  const fob = place(Cc.g, keyFob(), 0, 0, 1, { origin: [0, 0] });
  fob.on((t, v) => { const u = Ease.back(clamp((t - tKey) / .6)); v.o = t < tKey ? 0 : 1; v.x = lerp(910, 560, u); v.y = lerp(885, 500, u); v.s = lerp(.4, 2.1, u); v.r = lerp(-30, 8, u); });
  sfx('whoosh', tKey, .45); sfx('ding', tKey + .4, .5);
  T('مفتاح', { x: 560, y: 830, size: 54, w: 900, c: C.cream, parent: Cc.d }).up(tKey + .1, .4, 12);
  const merc = pill(`${ic('car', C.night, 42, 9)} ريموت عربية مرسيدس`, C.amber, { x: 560, y: 930, size: 46, parent: Cc.d }); merc.pop(tRemote, .45); sfx('pop', tRemote, .45);
  sc.camera.k(t0, focus(1.06, 960, 600)).k(tStop, focus(1.08, 1180, 600), 'io').k(tIf, focus(1.1, 1250, 580), 'io').k(tFlash, focus(1.0, 1100, 560), 'io')
    .k(tBut - .5, focus(1.04, 1150, 560), 'sine').k(tBut + .1, focus(1.0, 960, 540), 'io').k(tPocket, focus(1.04, 960, 560), 'sine').k(tKey, focus(1.12, 760, 600), 'io')
    .k(END, focus(1.15, 700, 620), 'sine');
  sc.camera.shake(tJump + .45, .4, 12);
});
