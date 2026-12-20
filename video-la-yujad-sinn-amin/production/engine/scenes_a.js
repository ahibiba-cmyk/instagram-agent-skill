/* ============================================================================
   Scenes 01–04 + title:  hook → the question → title → false assumption → Adam
   ========================================================================== */
'use strict';
window.BUILDERS = window.BUILDERS || [];
const focus = (s, px, py) => ({ s, x: -s * (px - W / 2), y: -s * (py - H / 2) });
function fadeScene(sc, tin, din, tout, dout) {
  if (din) sc.node.k(tin, { o: 0 }).k(tin + din, { o: 1 }, 'o');
  if (dout) sc.node.k(tout, { o: 1 }).k(tout + dout, { o: 0 }, 'io');
}
const momFlat = () => `<path d="M -52 0 Q -56 -60 0 -62 Q 56 -60 52 0 Z" fill="${C.purple}"/>
  <path d="M -36 -84 Q -40 -134 0 -136 Q 40 -134 36 -84 Q 38 -62 24 -54 L -24 -54 Q -38 -62 -36 -84 Z" fill="${C.plum}"/>
  <ellipse cx="0" cy="-92" rx="22" ry="26" fill="${C.skinM}"/>`;
const dadFlat = () => `<path d="M -58 0 Q -60 -64 0 -66 Q 60 -64 58 0 Z" fill="${C.steel}"/>
  <circle cx="0" cy="-100" r="31" fill="${C.skinAD}"/>
  <path d="M -32 -106 Q -31 -137 0 -137 Q 31 -137 32 -106 Q 19 -122 0 -122 Q -19 -122 -32 -106 Z" fill="#2B2522"/>`;
const pill = (txt, col, o = {}) => T(txt, Object.assign({ size: 40, w: 800, c: C.navy, bg: col, pad: '8px 28px', rad: 40, shadow: '0 8px 24px rgba(0,0,0,.35)' }, o));
/* age ruler — right-to-left (0 at the right), used in s02, title, s03 and s14 */
const RUL = { x0: 1620, x1: 300, y: 560 };
const age2x = a => RUL.x0 - a * (RUL.x0 - RUL.x1) / 18;
function ruler(svg, y = RUL.y, col = C.fog) {
  let m = `<path pathLength="1" d="M ${RUL.x0} ${y} H ${RUL.x1}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
  for (let a = 0; a <= 18; a++) { const x = age2x(a), big = a % 3 === 0;
    m += `<path pathLength="1" d="M ${x} ${y - (big ? 26 : 14)} V ${y + (big ? 26 : 14)}" stroke="${col}" stroke-width="${big ? 6 : 4}" stroke-linecap="round"/>`; }
  return G(svg, m);
}
function rulerNums(y, t0, stag = .03, col = C.fog, size = 34) {
  const ns = [];
  for (let a = 0; a <= 18; a += 3) { const n = T(toAr(a), { x: age2x(a), y: y + 62, size, w: 700, c: col, shadow: false }); n.up(t0 + a * stag, .5, 20); ns.push(n); }
  return ns;
}

/* -------------------------------------------------------------- S01 · HOOK */
BUILDERS.push(function s01() {
  const s1 = seg('s01'), END = 17.35;
  const sc = new Scene('s01', 0, END);
  defsGlow(sc.svg);
  const room = G(sc.svg, setBedroom(sc.svg));
  NP(room, 'sky').float(3, 9);
  const lightId = uid('lp');
  G(sc.svg, `<defs><radialGradient id="${lightId}"><stop offset="0" stop-color="${C.gold}" stop-opacity=".42"/><stop offset=".6" stop-color="${C.gold}" stop-opacity=".08"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs>`);
  G(sc.svg, setBedBack());
  const pool = N(S(sc.svg, 'circle', { cx: 980, cy: 600, r: 520, fill: `url(#${lightId})` }));
  const ad = place(sc.svg, adam('sit'), 980, 872, 1);
  G(sc.svg, setBedFront());
  G(sc.svg, `<rect x="1500" y="594" width="130" height="52" rx="10" fill="#070A10"/>`);
  dust(sc.svg, 18, C.cream, .12, 4);
  // digital clock with blinking colon
  const clock = T('02<span class="cl">:</span>00', { x: 1565, y: 621, size: 36, w: 700, c: '#FF7A45', shadow: '0 0 16px rgba(255,90,40,.85)' });
  clock.inner.dir = 'ltr';
  const colon = clock.inner.querySelector('.cl');
  clock.on(t => { colon.style.opacity = (Math.floor(t * 2) % 2) ? .15 : 1; });
  // phone wakes up
  const tPhone = cue('s01', 'يضيء') - .35;
  NP(ad.g, 'screen').k(tPhone, { o: 0 }).k(tPhone + .25, { o: 1 }, 'o');
  NP(ad.g, 'glow').k(tPhone, { o: 0 }).k(tPhone + .6, { o: 1 }, 'o').pulse(tPhone + .6, END, .05, 2.2);
  pool.k(tPhone, { o: 0 }).k(tPhone + .8, { o: 1 }, 'o');
  NP(ad.g, 'phone').shake(tPhone, 1.0, 5, 70);
  sfx('buzz', tPhone, .9); sfx('buzz', tPhone + .45, .7);
  NP(ad.g, 'eyes').blinks([tPhone + .5], 3.9, .4).k(tPhone, { y: 0 }).k(tPhone + .5, { y: 5 }, 'o');
  const brows = NP(ad.g, 'brows'); brows.k(cue('s01', 'جرب') + .3, { y: 0 }).k(cue('s01', 'جرب') + .6, { y: -6 }, 'back');
  NP(ad.g, 'mouthN').k(cue('s01', 'شيء'), { o: 1 }).k(cue('s01', 'شيء') + .3, { o: 0 });
  NP(ad.g, 'mouthW').k(cue('s01', 'شيء'), { o: 0 }).k(cue('s01', 'شيء') + .3, { o: 1 });
  NP(ad.g, 'body').breathe(.01, 3.4);
  // message card
  const tMsg = cue('s01', 'برسالة');
  const card = T(`<div style="display:flex;align-items:center;gap:24px">
      <div style="width:78px;height:78px;border-radius:50%;background:#3B3047;flex:none;box-shadow:inset 0 -18px 0 #2A2133"></div>
      <div style="text-align:right"><div style="font:700 25px Tajawal;color:${C.mist}">رسالة جديدة · الآن</div>
      <div class="msg" style="font:800 46px Cairo;color:${C.cream};margin-top:2px">جرِّبْ… لن يحدثَ شيء</div></div></div>`,
    { x: 1470, y: 380, bg: 'rgba(16,28,46,.94)', pad: '26px 36px', rad: 30, border: `2px solid rgba(244,168,54,.6)`, shadow: false,
      css: { boxShadow: '0 24px 60px rgba(0,0,0,.5), 0 0 40px rgba(244,168,54,.18)' } });
  card.pop(tMsg, .6, .5); sfx('notif', tMsg, .8);
  N(card.inner.querySelector('.msg')).wipe(cue('s01', 'جرب') - .05, 1.5, 'rtl', 'lin');
  card.k(cue('s01', 'ووالداه') - .3, { o: 1, x: 0 }).k(cue('s01', 'ووالداه') + .2, { o: .45 }, 'io');
  // age tag
  const tAge = cue('s01', 'عمره');
  const tag = T(`آدم — <span class="num">٠</span> عامًا`, { x: 980, y: 300, size: 40, w: 800, c: C.navy, bg: C.amber, pad: '8px 30px', rad: 40 });
  tag.pop(tAge, .5).k(tAge + .2, { num: 0 }).k(cue('s01', 'عاما') + .1, { num: 14 }, 'o');
  sfx('pop', tAge, .8);
  const only = T('فقط', { x: 980, y: 236, size: 30, w: 700, c: C.amber, shadow: false }); only.up(cue('s01', 'فقط'), .5, 16);
  tag.k(cue('s01', 'ووالداه') - .2, { o: 1 }).k(cue('s01', 'ووالداه') + .3, { o: 0 }); only.fadeOut(cue('s01', 'ووالداه') - .2, .5);
  // parents' room inset (iris)
  const top = sc.topLayer(); const cid = uid('clip');
  const inset = G(top, `<defs><clipPath id="${cid}"><circle cx="470" cy="330" r="190"/></clipPath></defs>
    <g clip-path="url(#${cid})">
      <rect x="250" y="120" width="460" height="440" fill="#2A2129"/>
      <rect x="250" y="440" width="460" height="140" fill="#211A21"/>
      <circle cx="640" cy="200" r="70" fill="${C.amber}" opacity=".08"/>
      <rect x="300" y="330" width="330" height="40" rx="12" fill="#4A3B34"/>
      <rect x="315" y="340" width="130" height="46" rx="20" fill="#B9AE9C"/><rect x="460" y="340" width="130" height="46" rx="20" fill="#B9AE9C"/>
      <g transform="translate(385,360) scale(.62)">${fatherSleeping()}</g>
      <g transform="translate(528,360) scale(.62)">${motherSleeping()}</g>
      <path d="M 290 400 Q 470 370 660 400 L 660 560 L 290 560 Z" fill="#5A4A63"/>
      <path d="M 300 420 Q 470 395 650 420" stroke="#6E5C78" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>
    <circle cx="470" cy="330" r="190" fill="none" stroke="${C.amber}" stroke-width="5" opacity=".75"/>`);
  const tPar = cue('s01', 'ووالداه');
  N(inset).pop(tPar - .1, .7, .3); sfx('whoosh', tPar - .15, .6);
  ['z', 'z', 'Z'].forEach((z, i) => {
    const zz = T(z, { x: 560 + i * 26, y: 250 - i * 30, size: 30 + i * 8, w: 800, c: C.cream, shadow: false, font: 'taj' });
    zz.inner.dir = 'ltr';
    zz.on((t, v) => { const ph = ((t - tPar) * .5 + i * .33) % 1; if (t < tPar + .4) { v.o = 0; return; }
      v.y = -ph * 60; v.o = Math.sin(ph * Math.PI) * .8; });
  });
  const calm = T('مطمئنَّينِ تمامًا…', { x: 470, y: 565, size: 38, w: 700, c: C.cream, font: 'taj' });
  calm.up(cue('s01', 'مطمئنين') - .1, .7, 20);
  // camera: clock close-up → reveal → slow push-in → dive into the phone
  const cam = sc.camera;
  cam.k(0, focus(2.25, 1565, 621)).k(tPhone - .5, focus(2.1, 1540, 621), 'sine')
     .k(tPhone + 1.0, focus(1.0, 960, 540), 'io').k(tAge, focus(1.1, 1080, 520), 'sine')
     .k(tPar + .2, focus(1.08, 960, 520), 'io').k(15.4, focus(1.13, 900, 520), 'sine')
     .k(END - .05, focus(6.5, 980, 600), 'i');
  sfx('tick', .25, .5); sfx('tick', 1.25, .5); sfx('tick', 2.25, .45);
  sfx('whoosh', tPhone - .4, .7); sfx('riser', 15.2, .7); sfx('whoosh', 16.4, .9);
  const flash = N(S(top, 'rect', { x: -2000, y: -2000, width: 6000, height: 6000, fill: '#FFE6A8' }));
  flash.k(16.5, { o: 0 }).k(END, { o: 1 }, 'i');
});

/* -------------------------------------------------------------- S02 · THE QUESTION */
BUILDERS.push(function s02() {
  const s2 = seg('s02'), t0 = 16.97, END = s2.title.start + .35;
  const sc = new Scene('s02', t0, END);
  bgGrad(sc.svg, '#16273F', '#0A1322', true); dotGrid(sc.svg); dust(sc.svg, 22, C.cream, .14, 7);
  const fl = N(S(sc.topLayer(), 'rect', { x: -100, y: -100, width: 2120, height: 1280, fill: '#FFE6A8' })); fl.k(t0, { o: 1 }).k(t0 + .55, { o: 0 }, 'o');
  // the parents
  const tAsk = cue('s02', 'يسأل');
  const mom = place(sc.svg, momFlat(), 860, 1010, 2.3); const dad = place(sc.svg, dadFlat(), 1070, 1010, 2.5);
  mom.slide(tAsk, .9, 0, 260, 'back'); dad.slide(tAsk + .15, .9, 0, 260, 'back'); mom.breathe(.01, 3); dad.breathe(.01, 3.3, .4);
  const q1 = Icon(sc.svg, 'question', 860, 610, 90, C.amber); const q2 = Icon(sc.svg, 'question', 1070, 590, 100, C.amber);
  q1.pop(cue('s02', 'الآباء'), .5).float(8, 2.4); q2.pop(cue('s02', 'والأمهات'), .5).float(8, 2.6, .3);
  sfx('pop', cue('s02', 'الآباء'), .6); sfx('pop', cue('s02', 'والأمهات'), .6);
  // question lines, word-synced
  const L1 = ['في', 'أي', 'سن', 'أبدأ', 'القلق', 'على', 'ابني'].map((k, i) => cue('s02', k, k === 'في' || k === 'أي' || k === 'سن' || k === 'أبدأ' ? 1 : 1));
  const l1 = Words(`في أيِّ <b style="color:${C.amber}">سِنٍّ</b> أبدأُ <b style="color:${C.amber}">القلقَ</b> على ابني؟`, { y: 200, size: 82, w: 900 }, 0, L1, 'up');
  const L2t = cue('s02', 'وفي'); const L2 = [0, .25, .5, .8, 1.2, 1.6].map(d => L2t + d);
  const l2 = Words(`وفي أيِّ <b style="color:${C.amber}">سِنٍّ</b> أبدأُ الانتباهَ لابنتي؟`, { y: 320, size: 66, w: 800, c: C.fog }, 0, L2, 'up');
  // ruler + searching marker
  const tR = cue('s02', 'والإجابة') + .3;
  [mom, dad, q1, q2].forEach((n, i) => n.k(tR - .5 + i * .05, { y: 0, o: 1 }).k(tR + .3 + i * .05, { y: 420, o: 0 }, 'i'));
  const RY = 640;
  const rg = ruler(sc.svg, RY); const rn = N(rg); rn.k(tR, { o: 0 }).k(tR + .2, { o: 1 });
  rg.querySelectorAll('path').forEach((p, i) => N(p).draw(tR + i * .02, .7));
  const nums = rulerNums(RY, tR + .2);
  const mk = place(sc.svg, `<path d="M -26 -70 L 26 -70 L 0 -34 Z" fill="${C.amber}"/><circle cx="0" cy="-104" r="30" fill="${C.amber}"/>
     <path d="M -9 -112 a 9 9 0 1 1 13 8 c-3 2 -4 4 -4 7 M 0 -90 v 1" stroke="${C.navy}" stroke-width="5" fill="none" stroke-linecap="round"/>`, 0, RY, 1);
  mk.k(tR + .6, { o: 0, x: age2x(9), s: .4 }).k(tR + 1.0, { o: 1, s: 1 }, 'back');
  const tWrong = cue('s02', 'ليست');
  mk.on((t, v) => { if (t > tR + 1 && t < tWrong) v.x = age2x(10.5 + Math.sin((t - tR - 1) * 1.6) * 5.5); else if (t >= tWrong) v.x = age2x(10.5 + Math.sin((tWrong - tR - 1) * 1.6) * 5.5); });
  mk.shake(tWrong, .8, 16, 40);
  const glitchCol = N(mk.g.querySelector('circle')); glitchCol.k(tWrong, { fill: C.amber }).k(tWrong + .15, { fill: C.coral }, 'lin');
  rn.shake(tWrong, .7, 10, 50); sfx('glitch', tWrong, .8);
  nums.forEach((n, i) => n.k(tWrong, { r: 0, y: 0 }).k(tWrong + .5, { r: (i % 2 ? 1 : -1) * (8 + i * 3), y: (i % 2 ? 1 : -1) * 18 }, 'back'));
  const red = N(S(sc.svg, 'rect', { x: -100, y: -100, width: 2120, height: 1280, fill: C.coral })); red.k(tWrong, { o: 0 }).k(tWrong + .08, { o: .22 }, 'lin').k(tWrong + .5, { o: 0 }, 'o');
  const unexpected = T('ليست كما تتوقع', { y: 840, size: 72, w: 900, c: C.coral }); unexpected.pop(tWrong + .1, .5);
  // exit: everything collapses into the title
  const tStay = cue('s02', 'فابق');
  [l1, l2, unexpected].forEach(n => n.k(tStay + .2, { o: 1 }).k(tStay + .8, { o: 0, y: -30 }, 'io'));
  rn.k(tStay + 1.0, { sx: 1, o: 1 }).k(s2.title.start - .1, { sx: 0, o: 0 }, 'i'); nums.forEach(n => n.fadeOut(tStay + .9, .4));
  mk.k(tStay + .6, { o: 1 }).k(tStay + 1.0, { o: 0 });
  sfx('riser', s2.title.start - 1.6, .9);
});

/* -------------------------------------------------------------- TITLE */
BUILDERS.push(function title() {
  const tt = seg('s02').title, t0 = tt.start - .05, END = tt.end + .5;
  const sc = new Scene('title', t0, END);
  bgGrad(sc.svg, '#1B2E4B', '#08101C', true); dust(sc.svg, 30, C.amber, .16, 9);
  const ring = N(S(sc.svg, 'circle', { cx: 960, cy: 500, r: 380, fill: 'none', stroke: C.amber, 'stroke-width': 3, opacity: .35 }));
  ring.k(t0, { s: .3, o: 0 }).k(t0 + 1.4, { s: 1.15, o: 1 }, 'o5').k(END, { s: 1.3, o: 0 }, 'lin');
  const ttl = T(`لا يوجد <span style="color:${C.amber}">سِنٌّ</span> آمن`, { y: 455, size: 150, w: 900, ls: 1, shadow: '0 14px 50px rgba(0,0,0,.6)' });
  ttl.blurIn(tt.start, .9, 24).k(tt.start + .9, { s: 1 }).k(END, { s: 1.06 }, 'lin');
  sfx('hit', tt.start, 1.0);
  const line = G(sc.svg, `<path pathLength="1" d="M 1420 590 H 500" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>`);
  N(line).draw(tt.start + .3, .8, 'o5');
  const sub = T('متى تبدأ القلق على أولادك فعلًا؟', { y: 660, size: 52, w: 700, c: C.fog, font: 'taj' }); sub.up(tt.start + .8, .7, 24);
  sc.camera.k(tt.end - .4, { s: 1, blur: 0 }).k(END, { s: 1.35 }, 'i');
  fadeScene(sc, 0, 0, tt.end - .1, .6); sfx('whoosh', tt.end - .3, .8);
});

/* -------------------------------------------------------------- S03 · FALSE ASSUMPTION */
BUILDERS.push(function s03() {
  const s3 = seg('s03'), t0 = s3.start - .5, END = seg('s04').start - .1;
  const sc = new Scene('s03', t0, END);
  bgGrad(sc.svg, '#14233A', '#0A1322', true); dotGrid(sc.svg); dust(sc.svg, 20, C.cream, .12, 11);
  fadeScene(sc, t0, .6, 0, 0);
  const Y = 560;
  const grp = S(sc.svg, 'g'); const gN = N(grp);
  // assumption bars
  const tDanger = cue('s03', 'للخطر'), tSafe = cue('s03', 'للأمان');
  const safe = N(S(grp, 'rect', { x: age2x(12), y: Y - 34, width: age2x(0) - age2x(12), height: 68, rx: 34, fill: C.teal, opacity: .9 }), { origin: [age2x(0), Y] });
  const danger = N(S(grp, 'rect', { x: age2x(18), y: Y - 34, width: age2x(12) - age2x(18), height: 68, rx: 34, fill: C.coral, opacity: .9 }), { origin: [age2x(12), Y] });
  danger.k(tDanger, { sx: 0, o: 0 }).k(tDanger + .1, { o: 1 }).k(tDanger + .7, { sx: 1 }, 'o5');
  safe.k(tSafe, { sx: 0, o: 0 }).k(tSafe + .1, { o: 1 }).k(tSafe + .7, { sx: 1 }, 'o5');
  const rg = ruler(grp, Y, C.cream); rg.querySelectorAll('path').forEach((p, i) => N(p).draw(s3.start - .35 + i * .02, .8));
  const nums = rulerNums(Y, s3.start - .1, .03, C.fog);
  const hdr = T('الافتراض الشائع', { y: 170, size: 40, w: 700, c: C.mist, font: 'taj' }); hdr.up(cue('s03', 'افتراض'), .6, 16);
  const lD = pill('سِنٌّ للخطر', C.coral, { x: (age2x(12) + age2x(18)) / 2, y: Y - 110 }); lD.pop(tDanger + .2, .5);
  const lS = pill('سِنٌّ للأمان', C.teal, { x: (age2x(0) + age2x(12)) / 2, y: Y - 110 }); lS.pop(tSafe + .2, .5);
  sfx('pop', tDanger + .2, .7); sfx('pop', tSafe + .2, .7);
  const sh = Icon(sc.svg, 'shield', (age2x(0) + age2x(12)) / 2, Y - 230, 104, C.teal, { fill: '#163A3C', stroke: C.teal, r: 82 }); sh.pop(cue('s03', 'حماية') - .2, .6);
  const al = Icon(sc.svg, 'alert', (age2x(12) + age2x(18)) / 2, Y - 230, 104, C.coral, { fill: '#3A1F24', stroke: C.coral, r: 82 }); al.pop(cue('s03', 'الخوف') - .2, .6);
  sfx('pop', cue('s03', 'حماية') - .2, .6); sfx('pop', cue('s03', 'الخوف') - .2, .6);
  lS.k(cue('s03', 'حماية') - .4, { o: 1 }).k(cue('s03', 'حماية') - .1, { o: 0 }); lD.k(cue('s03', 'الخوف') - .4, { o: 1 }).k(cue('s03', 'الخوف') - .1, { o: 0 });
  // the truth: danger floods the whole ruler
  const tTruth = cue('s03', 'والحقيقة');
  const stamp = T('افتراضٌ خاطئ', { y: 165, size: 72, w: 900, c: C.coral, border: `6px solid ${C.coral}`, pad: '4px 36px', rad: 16, bg: 'rgba(14,26,43,.85)' });
  stamp.k(tTruth, { o: 0, s: 2.2, r: -8 }).k(tTruth + .25, { o: 1, s: 1, r: -6 }, 'o5');
  sfx('stamp', tTruth + .22, 1);
  hdr.fadeOut(tTruth, .3);
  const flood = N(S(grp, 'rect', { x: age2x(18), y: Y - 34, width: age2x(0) - age2x(18), height: 68, rx: 34, fill: C.coral }), { origin: [age2x(18), Y] });
  const tWait = cue('s03', 'ينتظر');
  flood.k(tWait - .3, { sx: 0, o: 0 }).k(tWait - .2, { o: 1 }).k(tWait + 1.2, { sx: 1 }, 'io');
  sh.shake(cue('s03', 'سنا', 3), .6, 12).k(cue('s03', 'سنا', 3) + .2, { o: 1 }).k(cue('s03', 'سنا', 3) + .8, { o: 0, y: 60, r: 25 }, 'i');
  sfx('crack', cue('s03', 'سنا', 3) + .1, .8);
  const nw = T('الخطرُ لا ينتظرُ سِنًّا', { y: 800, size: 64, w: 900 }); nw.up(tWait - .1, .7, 30);
  // door that is never knocked on
  const tDoor = cue('s03', 'يطرق');
  [gN, ...nums, stamp, nw, al].forEach(n => n.k(tDoor - .6, { o: 1 }).k(tDoor - .1, { o: 0 }, 'io'));
  const door = Icon(sc.svg, 'door', 960, 470, 300, C.cream); door.draw(tDoor - .1, .8);
  const waves = G(sc.svg, `<path pathLength="1" d="M 1150 400 q 30 70 0 140 M 1190 370 q 45 100 0 200 M 1230 340 q 60 130 0 260" stroke="${C.amber}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  const wN = N(waves); wN.k(cue('s03', 'بصوت'), { o: 0 }).k(cue('s03', 'بصوت') + .3, { o: 1 }).k(cue('s03', 'عال') + .4, { o: .25 }, 'io');
  waves.querySelectorAll('path').forEach(p => N(p).draw(cue('s03', 'بصوت'), .5));
  const mute = Icon(sc.svg, 'cross', 1190, 470, 190, C.coral, null, 10); mute.draw(cue('s03', 'عال') + .1, .4);
  sfx('knock', cue('s03', 'بصوت') - .1, .35);
  const tCalm = cue('s03', 'إنه');
  [door, wN, mute].forEach(n => n.k(tCalm - .1, { o: 1 }).k(tCalm + .4, { o: 0 }, 'io'));
  const quiet = T('إنه يأتي هادئًا…', { y: 250, size: 70, w: 700, font: 'taj', c: C.fog }); quiet.blurIn(tCalm + .1, 1.2, 14);
  // four quiet doors
  const items = [['person', 'صديق', 'صديق'], ['pill', 'دواء', 'دواء'], ['party', 'مزحة في حفلة', 'حفلة'], ['phone', 'رسالة على الهاتف', 'رسالة']];
  const xs = [1500, 1140, 780, 420], icons = [];
  items.forEach(([ic, lab, key], i) => {
    const t = cue('s03', key) - .15;
    const b = Icon(sc.svg, ic, xs[i], 560, 150, C.cream, { fill: '#1E3352', stroke: i === 3 ? C.amber : '#34507A', r: 84 });
    b.pop(t, .55); const l = T(lab, { x: xs[i], y: 735, size: 40, w: 800 }); l.up(t + .15, .5, 16); icons.push([b, l]);
    sfx('pop', t, .7);
  });
  const tNone = cue('s03', 'يراها');
  icons.slice(0, 3).forEach(([b, l]) => { b.k(tNone - .2, { o: 1 }).k(tNone + .3, { o: .22 }); l.k(tNone - .2, { o: 1 }).k(tNone + .3, { o: .22 }); });
  icons[3][0].pulse(tNone, END, .07, .8);
  quiet.k(tNone, { o: 1 }).k(tNone + .5, { o: 0 });
  sc.camera.k(s3.start, focus(1, 960, 540)).k(tDoor - .7, focus(1.04, 960, 540), 'sine').k(tCalm, focus(1, 960, 540), 'io')
     .k(s3.end + .3, focus(1.04, 700, 560), 'sine').k(END, focus(3.2, 420, 560), 'i');
  sfx('whoosh', END - .6, .8);
  fadeScene(sc, 0, 0, END - .35, .35);
});

/* -------------------------------------------------------------- S04 · ADAM (open loop) */
BUILDERS.push(function s04() {
  const s4 = seg('s04'), t0 = s4.start - .15, END = seg('s05').start + .2;
  const sc = new Scene('s04', t0, END);
  bgGrad(sc.svg, '#1A2D48', '#0A1322', true); dust(sc.svg, 22, C.cream, .12, 13);
  fadeScene(sc, t0, .5, 0, 0);
  defsGlow(sc.svg);
  const sp = uid('sp');
  G(sc.svg, `<defs><radialGradient id="${sp}"><stop offset="0" stop-color="${C.teal}" stop-opacity=".28"/><stop offset="1" stop-color="${C.teal}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="1300" cy="940" rx="420" ry="90" fill="url(#${sp})"/>`);
  const tIn = cue('s04', 'آدم');
  const ad = place(sc.svg, adam('stand'), 1300, 945, 1.12);
  ad.slide(tIn - .3, 1.0, 0, 420, 'back'); sfx('whoosh', tIn - .3, .7);
  NP(ad.g, 'eyes').blinks([], 3.6, .2); NP(ad.g, 'body').breathe(.012, 3.4);
  const tSmile = 74.3;
  NP(ad.g, 'mouthN').k(tSmile, { o: 1 }).k(tSmile + .25, { o: 0 }); NP(ad.g, 'mouthS').k(tSmile, { o: 0 }).k(tSmile + .25, { o: 1 });
  NP(ad.g, 'armR').k(tSmile, { r: 0 }).k(tSmile + .5, { r: -14 }, 'back').k(tSmile + 2.2, { r: -14 }).k(tSmile + 2.8, { r: 0 }, 'io');
  // "composite, not a real person"
  const note = T(`<span style="opacity:.75">شخصيّة تخيّليّة</span> · صورة مركّبة`, { x: 1300, y: 250, size: 34, w: 700, c: C.cream, bg: 'rgba(46,196,166,.18)', border: `2px dashed ${C.teal}`, pad: '8px 28px', rad: 40, shadow: false, font: 'taj' });
  note.pop(cue('s04', 'شخصا'), .5); note.fadeOut(cue('s04', 'طالب') - .3, .4); sfx('pop', cue('s04', 'شخصا'), .5);
  // profile card
  const card = T(`<div style="width:560px;text-align:right">
     <div style="font:900 50px Cairo;color:${C.cream}">آدم <span style="font:700 30px Tajawal;color:${C.mist}">— ١٤ عامًا</span></div>
     <div style="height:3px;background:rgba(255,255,255,.12);margin:14px 0 18px"></div>
     <div class="r r1">✓&nbsp; طالبٌ متفوّق</div><div class="r r2">✓&nbsp; هادئ</div><div class="r r3">✓&nbsp; يحبّه معلّموه</div>
     <div class="r r4" style="margin-top:18px;color:${C.mist};font-size:30px">ثقة أهله</div>
     <div style="height:26px;border-radius:13px;background:rgba(255,255,255,.1);margin-top:10px;overflow:hidden;direction:rtl">
       <div class="fill" style="height:100%;width:100%;background:linear-gradient(270deg,${C.teal},${C.gold});transform-origin:right center"></div></div>
     <div class="pct" style="font:800 40px Cairo;color:${C.gold};margin-top:8px"><span class="num">٠</span>٪</div></div>`,
    { x: 620, y: 560, bg: 'rgba(16,28,46,.9)', pad: '34px 44px', rad: 30, border: '2px solid rgba(255,255,255,.08)', shadow: false,
      css: { boxShadow: '0 30px 70px rgba(0,0,0,.45)' } });
  card.inner.querySelectorAll('.r').forEach(r => Object.assign(r.style, { font: '800 40px Cairo', color: C.cream, margin: '6px 0' }));
  card.slide(cue('s04', 'طالب') - .2, .8, -120, 0); sfx('swipe', cue('s04', 'طالب') - .2, .7);
  [74.2, 75.0, 75.9].forEach((t, i) => { N(card.inner.querySelector('.r' + (i + 1))).slide(t, .5, 30, 0); sfx('click', t, .7); });
  N(card.inner.querySelector('.r4')).fadeIn(cue('s04', 'ويثق') - .1, .4);
  const tTrust = cue('s04', 'أهله');
  N(card.inner.querySelector('.fill')).k(tTrust - .5, { sx: 0 }).k(cue('s04', 'كاملة') + .3, { sx: 1 }, 'io');
  const pct = N(card.inner.querySelector('.pct')); pct.k(tTrust - .5, { num: 0 }).k(cue('s04', 'كاملة') + .3, { num: 100 }, 'io');
  sfx('chime', cue('s04', 'كاملة') + .3, .6);
  // the open loop: three months, a locked question
  const tLoop = cue('s04', 'أما');
  card.k(tLoop - .2, { o: 1, x: 0 }).k(tLoop + .4, { o: 0, x: -80 }, 'io');
  ad.k(tLoop, { o: 1 }).k(tLoop + .6, { o: .28 }, 'io');
  const months = ['الشهر ١', 'الشهر ٢', 'الشهر ٣'].map((m, i) => {
    const c = T(`<div style="font:700 26px Tajawal;color:${C.mist}">${m}</div><div style="font:900 90px Cairo;color:${C.cream};line-height:1.1">؟</div>`,
      { x: 760 + i * 0, y: 520, bg: '#F5EEDF', pad: '18px 54px', rad: 18, shadow: false, css: { boxShadow: '0 20px 40px rgba(0,0,0,.4)', background: i === 2 ? C.coral : '#22385A' } });
    const t = cue('s04', 'الأشهر') + i * .45 - .1;
    c.k(t, { o: 0, y: -60, r: 0, s: .8 }).k(t + .4, { o: 1, y: 0, s: 1, r: (i - 1) * 6 }, 'back');
    c.k(t + .02, { x: 0 }).k(t + .45, { x: (1 - i) * 180 }, 'o5'); sfx('page', t, .7); return c;
  });
  const lock = Icon(sc.svg, 'lock', 760, 790, 110, C.gold); lock.pop(cue('s04', 'فسنعرفه') + .1, .5);
  const later = T('سنعرفُ بعد قليل…', { x: 760, y: 900, size: 44, w: 700, font: 'taj', c: C.gold }); later.up(cue('s04', 'فسنعرفه') + .3, .6, 16);
  sfx('lock', cue('s04', 'فسنعرفه') + .15, .8);
  // three illusions to break
  const tBreak = cue('s04', 'لكن') + 2.6;   // "قبل ذلك" (STT word for لكن is early)
  [...months, later].forEach(n => n.k(tBreak, { o: 1 }).k(tBreak + .5, { o: 0 }, 'io')); lock.fadeOut(tBreak, .5); ad.k(tBreak, { o: .28 }).k(tBreak + .5, { o: 0 });
  const tN = cue('s04', 'نهدم');
  const before = T('لكنْ قبلَ ذلك…', { y: 520, size: 62, w: 900, font: 'taj', c: C.cream }); before.up(tBreak + .3, .5, 14); before.fadeOut(tN - .05, .3);
  const panes = [0, 1, 2].map(i => {
    const x = 1360 - i * 400;
    const g = place(sc.svg, `<rect x="-150" y="-190" width="300" height="380" rx="24" fill="rgba(201,210,222,.10)" stroke="${C.fog}" stroke-width="4"/>
      <path d="M -110 -150 l 60 -20 M -120 -110 l 30 -10" stroke="#fff" stroke-width="6" opacity=".25" stroke-linecap="round"/>
      <g class="crack"><path pathLength="1" d="M 10 -40 L -40 -120 M 10 -40 L 70 -150 M 10 -40 L -90 10 M 10 -40 L 100 30 M 10 -40 L -20 160 M -40 -120 L -110 -140 M 100 30 L 140 90" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`, x, 540, 1);
    const t = tN + .15 + i * .3; g.pop(t, .6, .4); sfx('pop', t, .6);
    const lab = T(`الوهم ${toAr(i + 1)}`, { x, y: 540, size: 54, w: 900 }); lab.pop(t + .1, .5);
    g.g.querySelectorAll('.crack path').forEach(p => N(p).draw(cue('s04', 'كثير', 2) + i * .12, .25, 'o'));
    return [g, lab, x];
  });
  sfx('crack', cue('s04', 'كثير', 2), .9);
  panes.forEach(([g, lab], i) => { const t = s4.end + .25 + i * .06;
    g.k(t, { y: 0, r: 0, o: 1 }).k(t + .7, { y: 520, r: (i - 1) * 22, o: 0 }, 'i'); lab.k(t, { y: 0, o: 1 }).k(t + .7, { y: 520, o: 0 }, 'i'); });
  sfx('shatter', s4.end + .25, 1);
  sc.camera.k(t0, focus(1.06, 1100, 560)).k(tLoop, focus(1, 960, 540), 'sine').k(tN, focus(1, 960, 540)).k(END, focus(1.08, 960, 600), 'sine');
  fadeScene(sc, 0, 0, END - .3, .3);
});
