/* ============================================================================
   Visual identity "calm cinematic, Upper Egypt 1998": a quiet night palette, warm firelight,
   semi-realistic characters with soft shading, and the sets of the story (sugarcane, the Nile,
   the mountains of Assiut, a rural police station). Builds on art.js (people, helpers).
   Bedtime rules: no flashes, no shakes, no pops; everything eases in and out slowly.
   ========================================================================== */
'use strict';
Object.assign(C, {
  sky0: '#060A17', sky1: '#132140', moon: '#F3EBD2', fire: '#FFB15C', fireC: '#FFE3A1',
  cane: '#173126', caneL: '#24493A', caneDay: '#6E8F45', caneDayD: '#4F6E33',
  sand: '#C9A877', cliff: '#B89068', cliffD: '#8E6A49', cliffN: '#2A3550', cliffND: '#1C2640',
  nile: '#13294A', nileDay: '#4C7FA0', mud: '#5B4632', mudN: '#1A1A22',
  wall: '#A9BFA4', wallD: '#8EA58A', wallN: '#3D4E49', cap2: '#F3E9D6',
});

/* ------------------------------------------------------------------ faces with turban / beard / scarf */
function inject(faceMarkup, before = '', after = '') {
  const open = '<g data-k="head">'; const i = faceMarkup.indexOf(open) + open.length; const j = faceMarkup.lastIndexOf('</g>');
  return faceMarkup.slice(0, i) + before + faceMarkup.slice(i, j) + after + faceMarkup.slice(j);
}
const turbanM = (c = '#E9E2D0') => `<path d="M -66 -438 Q -72 -516 0 -520 Q 72 -516 66 -438 Q 34 -458 0 -458 Q -34 -458 -66 -438 Z" fill="${c}"/>
  <path d="M -60 -470 Q 0 -500 60 -470 M -64 -452 Q 0 -478 64 -452 M -40 -506 Q 10 -486 52 -496" stroke="${shade(c, .16)}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M 52 -462 Q 84 -440 74 -394 Q 70 -380 62 -392 Q 70 -430 46 -450 Z" fill="${shade(c, .06)}"/>`;
const beardM = (c = '#1C1512', rough = true) => `<path d="M -57 -436 Q -60 -372 -30 -352 Q 0 -336 30 -352 Q 60 -372 57 -436 Q 50 -398 26 -392 Q 0 -384 -26 -392 Q -50 -398 -57 -436 Z" fill="${c}"/>
  ${rough ? Array.from({ length: 10 }, (_, i) => `<circle cx="${-46 + i * 10}" cy="${-350 - (i % 3) * 6}" r="5" fill="${c}"/>`).join('') : ''}
  <path d="M -24 -402 Q 0 -414 24 -402 Q 18 -396 0 -398 Q -18 -396 -24 -402 Z" fill="${c}"/>`;
/* soft semi-realistic shading: the right side of the face falls into shadow */
const faceShade = `<path d="M 6 -494 Q 58 -488 58 -432 Q 58 -372 0 -366 Q 36 -404 6 -494 Z" fill="#000" opacity=".13"/>
  <path d="M -50 -470 Q -40 -488 -18 -492" stroke="#fff" stroke-width="6" opacity=".12" fill="none" stroke-linecap="round"/>`;
function face2(o) {
  let f = face(o);
  const before = o.turban ? '' : '';
  let after = faceShade;
  if (o.beard) after += beardM(o.beardCol || o.hairCol || '#1C1512', o.rough !== false);
  if (o.turban) after += turbanM(o.turbanCol);
  if (o.wrinkle) after += `<path d="M -34 -470 Q -16 -476 0 -472 M 4 -472 Q 20 -476 34 -470" stroke="${shade(o.skin, .25)}" stroke-width="3" fill="none"/>
    <path d="M -36 -414 Q -40 -404 -34 -396 M 36 -414 Q 40 -404 34 -396" stroke="${shade(o.skin, .25)}" stroke-width="3" fill="none"/>`;
  if (o.bags) after += `<path d="M -36 -416 Q -26 -410 -16 -416 M 16 -416 Q 26 -410 36 -416" stroke="${shade(o.skin, .3)}" stroke-width="3" fill="none"/>`;
  return inject(f, before, after);
}
/* body shading for any guy() markup: a soft dark band on the right */
const bodyShade = (w = 70) => `<path d="M ${w * .25} -344 Q ${w + 10} -330 ${w + 8} -200 L ${w + 6} -60 L ${w * .45} -60 Q ${w * .6} -200 ${w * .25} -344 Z" fill="#000" opacity=".12"/>`;
function man(o = {}) {
  const m = guy(Object.assign({}, o, { hair: o.turban ? 'bald' : o.hair }));
  const k = m.indexOf('<g data-k="head">');
  const body = m.slice(0, k).replace(/<\/g>\s*$/, bodyShade({ slim: 62, mid: 70, heavy: 88 }[o.build || 'mid']) + '</g>');
  return body + face2(Object.assign({ skin: o.skin || C.skinD }, o, { hair: o.turban ? 'bald' : o.hair }));
}
/* a child: small body, big head (parts as guy) */
function child(o = {}) {
  const m = guy(Object.assign({ build: 'slim' }, o));
  const k = m.indexOf('<g data-k="head">');
  const body = m.slice(0, k);
  const head = face2(Object.assign({ skin: o.skin || C.skinP, blush: true }, o));
  return `<g transform="scale(.52)">${body}</g><g transform="translate(0,74) scale(.72)">${head}</g>`;
}
/* the sister: long dress, headscarf (parts: body, armL, armR, head) */
function girl(o = {}) {
  const sk = o.skin || C.skinL, dress = o.dress || '#6E5A7E', scarf = o.scarf || '#3D3550';
  const f = face2({ skin: sk, hair: 'hood', lash: true, lips: '#9A4A44', blush: true, brow: 'n' });
  const scarfBack = `<path d="M -74 -428 Q -78 -522 0 -526 Q 78 -522 74 -428 Q 78 -352 46 -326 L 84 -300 L -84 -300 L -46 -326 Q -78 -352 -74 -428 Z" fill="${scarf}"/>`;
  const scarfBand = `<path d="M -62 -440 Q -64 -506 0 -510 Q 64 -506 62 -440 Q 52 -486 0 -490 Q -52 -486 -62 -440 Z" fill="${scarf}"/>
    <path d="M -60 -420 Q -62 -360 -30 -340 M 60 -420 Q 62 -360 30 -340" stroke="${scarf}" stroke-width="10" fill="none"/>`;
  return `<ellipse cx="0" cy="2" rx="70" ry="12" fill="#000" opacity=".25"/>
  <g data-k="body">
    <g data-k="legL"><rect x="-26" y="-40" width="22" height="34" rx="9" fill="${sk}"/><path d="M -36 -8 h 32 v 8 h -36 z" fill="#2A1E18"/></g>
    <g data-k="legR"><rect x="4" y="-40" width="22" height="34" rx="9" fill="${sk}"/><path d="M 4 -8 h 32 l 4 8 h -36 z" fill="#2A1E18"/></g>
    <path d="M -56 -320 Q -70 -170 -72 -34 L 72 -34 Q 70 -170 56 -320 Q 0 -340 -56 -320 Z" fill="${dress}"/>
    <path d="M -64 -120 Q 0 -110 64 -120" stroke="${shade(dress, .2)}" stroke-width="6" fill="none"/>
    <path d="M 16 -320 Q 60 -300 66 -40 L 40 -40 Q 40 -200 16 -320 Z" fill="#000" opacity=".12"/>
    <g data-k="armL"><rect x="-80" y="-322" width="26" height="150" rx="13" fill="${dress}"/><circle cx="-67" cy="-170" r="14" fill="${sk}"/></g>
    <g data-k="armR"><rect x="54" y="-322" width="26" height="150" rx="13" fill="${dress}"/><circle cx="67" cy="-170" r="14" fill="${sk}"/></g>
  </g>${inject(f, scarfBack, scarfBand)}`;
}
/* fixed cast (design sheet in docs/03_style_guide.md) */
const OFFICER_O = { skin: '#C48B62', hair: 'short', hairCol: '#1E1A17', must: true, mustCol: '#2A201B', jaw: true, thickBrow: true };
const FUGI_O = { skin: '#8A5A3C', turban: true, turbanCol: '#DDD3BE', beard: true, beardCol: '#1F1814', hairCol: '#1F1814', brow: 'hard', thickBrow: true, wrinkle: true };
const FATHER_O = { skin: '#A87452', hair: 'short', hairCol: '#2A221D', must: true, bags: true, brow: 'up', wrinkle: true };
const KIDNAP_O = { skin: '#9C6646', turban: true, turbanCol: '#3A3430', stub: true, hairCol: '#14100E', brow: 'hard', thickBrow: true, must: true };
const UNCLE_O = { skin: '#B07A54', hair: 'short', hairCol: '#1C1512', must: true, brow: 'up' };
const CAST2 = {
  officer: (x = {}) => man(Object.assign({}, OFFICER_O, { top: '#D7C7A6', shirt: null, pants: '#4A4E58', build: 'mid' }, x)),
  officerNight: (x = {}) => man(Object.assign({}, OFFICER_O, { top: '#5A4A3A', jacket: true, shirt: '#D7C7A6', pants: '#3A3E48', build: 'mid' }, x)),
  fugitive: (x = {}) => man(Object.assign({}, FUGI_O, { gal: '#5B5348', build: 'heavy', shoe: '#3A2A1E' }, x)),
  uncle: (x = {}) => man(Object.assign({}, UNCLE_O, { gal: '#7D7A6A', stripe: true, build: 'slim', shoe: '#4A3A2A' }, x)),
  father: (x = {}) => man(Object.assign({}, FATHER_O, { gal: '#8E8574', build: 'mid', shoe: '#4A3A2A' }, x)),
  kidnapper: (x = {}) => man(Object.assign({}, KIDNAP_O, { gal: '#2B2B30', build: 'mid', shoe: '#1A1A1E' }, x)),
  detective: (x = {}) => man(Object.assign({ skin: C.skinD, hair: 'short', hairCol: '#1E1A17', must: true, top: '#6A6E5A', pants: '#3A3A40', build: 'mid' }, x)),
  boy1: (x = {}) => child(Object.assign({ skin: '#B98458', hair: 'short', hairCol: '#1C1512', gal: '#6F8FA8', shoe: '#4A3A2A' }, x)),
  boy2: (x = {}) => child(Object.assign({ skin: '#C08E66', hair: 'short', hairCol: '#2A1E18', top: '#8A3B3B', pants: '#3A3F55', shoe: '#2A2A30' }, x)),
  sister: (x = {}) => girl(x),
};

/* ------------------------------------------------------------------ animals, boats, vehicles, props */
/* horse, side view facing right, hooves at y=0. Parts: legFL legFR legBL legBR, neck, tail, body */
function horse(col = '#6B4A33') {
  const d = shade(col, .25), leg = (k, x) => `<g data-k="${k}"><rect x="${x - 11}" y="-170" width="22" height="160" rx="10" fill="${k.endsWith('R') ? d : col}"/><rect x="${x - 13}" y="-16" width="26" height="16" rx="5" fill="#1E1611"/></g>`;
  return `<ellipse cx="0" cy="4" rx="230" ry="14" fill="#000" opacity=".28"/>
  ${leg('legBR', -128)}${leg('legFR', 118)}
  <g data-k="tail"><path d="M -196 -268 Q -262 -250 -258 -150 Q -250 -120 -236 -140 Q -238 -220 -186 -240 Z" fill="#2A1C14"/></g>
  <g data-k="body"><path d="M -200 -280 Q -206 -170 -150 -158 L 140 -160 Q 200 -170 196 -260 Q 180 -312 100 -316 L -120 -312 Q -196 -310 -200 -280 Z" fill="${col}"/>
    <path d="M -180 -200 Q 0 -150 180 -200 Q 190 -170 140 -160 L -150 -158 Q -186 -166 -180 -200 Z" fill="#000" opacity=".14"/></g>
  <g data-k="neck"><path d="M 120 -300 Q 170 -400 220 -440 Q 250 -460 290 -440 L 318 -400 Q 324 -380 300 -376 L 264 -386 Q 230 -360 206 -270 Z" fill="${col}"/>
    <path d="M 120 -300 Q 160 -390 214 -440 L 230 -432 Q 180 -380 150 -290 Z" fill="#2A1C14"/>
    <circle cx="276" cy="-424" r="5" fill="#120C08"/><path d="M 256 -452 l 8 -22 l 10 20 z" fill="${col}"/></g>
  ${leg('legBL', -150)}${leg('legFL', 96)}`;
}
function gallop(a, t0, t1, rate = 1.6) {
  const on = t => t >= t0 && t <= t1, ph = (t, o) => Math.sin(((t - t0) * rate + o) * 2 * Math.PI);
  [['legFL', 0, 28], ['legFR', .25, 26], ['legBL', .5, 24], ['legBR', .75, 26]].forEach(([k, o, amp]) =>
    a.P(k, { anchor: 'center top' }).on((t, v) => { if (on(t)) v.r += ph(t, o) * amp; }));
  a.P('neck', { origin: [140, -300] }).on((t, v) => { if (on(t)) v.r += ph(t, .1) * 4; });
  a.P('tail', { origin: [-196, -268] }).on((t, v) => { v.r += Math.sin(t * 2.2) * 5 + (on(t) ? ph(t, .3) * 8 : 0); });
  a.on((t, v) => { if (on(t)) v.y -= Math.abs(ph(t, 0)) * 14; });
}
/* felucca, facing right; base of the hull at y=0. Parts: sail */
function felucca(o = {}) {
  const hull = o.hull || '#5A3B24';
  return `<path d="M -230 -40 Q -200 10 -40 14 L 120 12 Q 210 6 250 -60 L 220 -52 Q 120 -30 -20 -30 Q -160 -30 -230 -40 Z" fill="${hull}"/>
    <path d="M -226 -38 Q -120 -22 40 -24 Q 160 -26 236 -54" stroke="${tint(hull, .2)}" stroke-width="6" fill="none"/>
    <rect x="-10" y="-520" width="12" height="494" fill="#3A2818"/>
    <g data-k="sail"><path d="M -4 -500 L -220 -110 Q -60 -70 150 -90 Q 60 -290 -4 -500 Z" fill="${o.sail || '#D9CDB4'}"/>
      <path d="M -4 -500 L -220 -110" stroke="#5A4A36" stroke-width="5"/><path d="M -100 -300 Q -20 -200 40 -110" stroke="#000" stroke-width="3" opacity=".1" fill="none"/></g>`;
}
/* the police pickup ("ربع نقل") with an open bed, facing right. Parts: wheelB wheelF, men, beam */
function pickup(o = {}) {
  const col = o.col || '#7C8274';
  const heads = (o.men || []).map(([x, sk, h]) => `<circle cx="${x}" cy="-208" r="22" fill="${sk}"/><path d="M ${x - 22} -212 Q ${x} -238 ${x + 22} -212 Z" fill="${h}"/>`).join('');
  return `<ellipse cx="0" cy="4" rx="300" ry="14" fill="#000" opacity=".3"/>
  <g data-k="men">${heads}</g>
  <g data-k="body">
    <path d="M -300 -150 H 60 V -40 H -300 Z" fill="${shade(col, .1)}"/><path d="M -300 -150 H 60" stroke="${tint(col, .2)}" stroke-width="8"/>
    <path d="M 60 -40 V -176 Q 64 -206 96 -210 L 190 -210 Q 236 -206 256 -146 L 292 -118 Q 304 -100 300 -40 Z" fill="${col}"/>
    <path d="M 100 -194 L 180 -194 Q 214 -192 230 -146 L 100 -146 Z" fill="#26344A"/><path d="M 120 -186 L 150 -152" stroke="#fff" stroke-width="5" opacity=".18"/>
    <rect x="282" y="-100" width="20" height="18" rx="5" fill="${C.sodium}"/><path d="M -300 -70 H 300" stroke="${shade(col, .25)}" stroke-width="4"/>
  </g>
  <g data-k="wheelB"><circle cx="-190" cy="-26" r="40" fill="#15161A"/><circle cx="-190" cy="-26" r="18" fill="#8E949E"/><path d="M -190 -44 V -8" stroke="#5D636D" stroke-width="5"/></g>
  <g data-k="wheelF"><circle cx="196" cy="-26" r="40" fill="#15161A"/><circle cx="196" cy="-26" r="18" fill="#8E949E"/><path d="M 196 -44 V -8" stroke="#5D636D" stroke-width="5"/></g>
  <circle data-k="beam" cx="360" cy="-90" r="160" fill="url(#GLOW)" opacity="0"/>`;
}
const rifle = (c = '#2A1E16') => `<g transform="rotate(-62)"><rect x="-10" y="-150" width="12" height="230" rx="4" fill="#24221F"/><path d="M -12 60 L 6 60 L 14 130 L -14 130 Z" fill="${c}"/></g>`;
/* rotary phone (desk). Parts: handset */
const rotary = (c = '#1E2A26') => `<path d="M -120 30 L -96 -60 Q -90 -80 -60 -82 L 60 -82 Q 90 -80 96 -60 L 120 30 Z" fill="${c}"/>
  <circle cx="0" cy="-20" r="46" fill="${tint(c, .15)}"/><circle cx="0" cy="-20" r="16" fill="#D8CFB9"/>
  ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI - 2.2; return `<circle cx="${(Math.cos(a) * 32).toFixed(1)}" cy="${(-20 + Math.sin(a) * 32).toFixed(1)}" r="6" fill="${shade(c, .3)}"/>`; }).join('')}
  <g data-k="handset"><path d="M -130 -96 Q -128 -128 -96 -128 L 96 -128 Q 128 -128 130 -96 L 104 -86 Q 96 -104 80 -104 L -80 -104 Q -96 -104 -104 -86 Z" fill="${c}"/></g>`;
const teaGlass = () => `<path d="M -16 0 L -20 -56 H 20 L 16 0 Z" fill="#B9461E" opacity=".85"/><path d="M -20 -56 H 20" stroke="#E8E0CC" stroke-width="3"/><rect x="-24" y="0" width="48" height="6" rx="3" fill="#9AA2A8"/>`;
const blanket = (c = '#7A3E34') => `<path d="M -200 0 Q -220 -60 -170 -96 Q -100 -140 0 -130 Q 110 -140 180 -96 Q 226 -60 206 0 Z" fill="${c}"/>
  ${[-130, -60, 10, 80, 150].map(x => `<path d="M ${x} -10 Q ${x + 14} -60 ${x - 6} -118" stroke="${shade(c, .22)}" stroke-width="7" fill="none"/>`).join('')}
  <path d="M -190 -40 H 196" stroke="${tint(c, .18)}" stroke-width="8" stroke-dasharray="20 14"/>`;
const lantern = () => `<circle cx="0" cy="-40" r="90" fill="url(#GLOW)"/><rect x="-16" y="-70" width="32" height="50" rx="6" fill="#FFE3A1" opacity=".9"/><path d="M -20 -70 h 40 M -20 -20 h 40 M 0 -90 v 20" stroke="#3A2C1E" stroke-width="6"/>`;

/* ------------------------------------------------------------------ sets */
function starSky(g, seed = 1, n = 90, h = 640) {
  G(g, `<rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" fill="url(#SKYN)"/>`);
  const st = S(g, 'g');
  for (let i = 0; i < n; i++) {
    const c = S(st, 'circle', { cx: (rnd(i * 3.1 + seed) * (W + 600) - 300).toFixed(0), cy: (rnd(i * 7.7 + seed) * h - 200).toFixed(0), r: (1 + rnd(i * 1.3) * 2.2).toFixed(1), fill: '#F3EBD2' });
    const ph = rnd(i) * 6.28, sp = .6 + rnd(i * 2) * 1.2; N(c).on((t, v) => { v.o = .35 + .5 * (.5 + .5 * Math.sin(t * sp + ph)); });
  }
}
function moon(g, x, y, r = 54) {
  return G(g, `<circle cx="${x}" cy="${y}" r="${r * 5}" fill="url(#GLOWW)" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.moon}"/>
    <circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .18}" fill="#000" opacity=".06"/><circle cx="${x + r * .25}" cy="${y + r * .3}" r="${r * .12}" fill="#000" opacity=".06"/>`);
}
/* the flat-topped limestone cliffs of Assiut */
function cliffs(g, y0 = 640, col = C.cliffN, colD = C.cliffND, seed = 2, amp = 1) {
  let d = `M -400 ${y0 + 200} L -400 ${y0}`; let x = -400;
  while (x < W + 400) { const w = 140 + rnd(x * .01 + seed) * 260, h = (60 + rnd(x * .02 + seed * 3) * 180) * amp;
    d += ` L ${x + 30} ${y0 - h} L ${x + w - 40} ${y0 - h + 10} L ${x + w} ${y0 - 10}`; x += w; }
  d += ` L ${W + 400} ${y0 + 200} Z`;
  return G(g, `<path d="${d}" fill="${col}"/><path d="${d}" fill="${colD}" opacity=".5" transform="translate(0,30)"/>`);
}
/* a band of sugarcane; returns clump nodes that sway (anchor at their roots) */
function caneBand(g, y, o = {}) {
  const n = o.n || 16, h = o.h || 300, col = o.col || C.cane, colL = o.colL || C.caneL, sc = o.s || 1, seed = o.seed || 1, x0 = o.x0 ?? -260, span = o.span || (W + 520);
  const nodes = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + rnd(i + seed) * .6) * span / n, hh = h * (.75 + rnd(i * 3 + seed) * .5);
    const stalks = Array.from({ length: 5 }, (_, j) => { const sx = (j - 2) * 14 * sc, top = -hh * (.85 + rnd(i * 7 + j) * .25), lean = (j - 2) * 8 * sc;
      const leaves = [.32, .5, .66, .82].map((f, k) => { const side = (j + k) % 2 ? 1 : -1, len = (110 + rnd(i * 11 + j * 3 + k) * 60) * sc;
        const bx = sx + lean * f, by = top * f;
        return `<path d="M ${bx} ${by} q ${side * len * .45} ${-len * .5} ${side * len} ${len * .12}" stroke="${k % 2 ? colL : col}" stroke-width="${5 * sc}" fill="none" stroke-linecap="round"/>`; }).join('');
      return `<path d="M ${sx} 0 L ${sx + lean} ${top}" stroke="${j % 2 ? col : colL}" stroke-width="${8 * sc}" fill="none" stroke-linecap="round"/>
        ${[.2, .4, .6].map(f => `<path d="M ${sx + lean * f - 5 * sc} ${top * f} h ${10 * sc}" stroke="${shade(col, .3)}" stroke-width="${3 * sc}"/>`).join('')}${leaves}
        <path d="M ${sx + lean} ${top} l ${-4 * sc} ${-40 * sc}" stroke="${colL}" stroke-width="${4 * sc}" stroke-linecap="round"/>`; }).join('');
    const c = S(g, 'g', { transform: `translate(${x.toFixed(0)},${y})` }); const inner = S(c, 'g'); inner.innerHTML = stalks;
    const nd = N(inner, { anchor: 'center bottom' }); const ph = rnd(i * 5 + seed) * 6.28, amp = o.sway ?? 1.6;
    nd.on((t, v) => { v.r += Math.sin(t * .9 + ph) * amp + Math.sin(t * 2.1 + ph * 2) * amp * .3; }); nodes.push(nd);
  }
  G(g, `<rect x="-400" y="${y - 4}" width="${W + 800}" height="${H}" fill="${o.ground || C.mudN}"/>`);
  return nodes;
}
/* a campfire at (x,y): flames flicker, glow breathes, smoke rises */
function campfire(g, x, y, s = 1) {
  const f = S(g, 'g', { transform: `translate(${x},${y}) scale(${s})` });
  G(f, `<circle cx="0" cy="-40" r="380" fill="url(#GLOW)" opacity=".55"/><ellipse cx="0" cy="6" rx="110" ry="18" fill="#000" opacity=".3"/>
    <path d="M -80 0 L 70 -30 M -70 -24 L 80 4" stroke="#3A2416" stroke-width="20" stroke-linecap="round"/>`);
  const glow = N(G(f, `<circle cx="0" cy="-50" r="200" fill="url(#GLOW)"/>`));
  glow.on((t, v) => { v.o = .7 + .2 * Math.sin(t * 3.1) + .1 * Math.sin(t * 7.3); });
  [[0, 1, C.fire], [-26, .7, '#F28A3A'], [24, .75, '#F28A3A'], [0, .55, C.fireC]].forEach(([dx, k, col], i) => {
    const fl = N(G(f, `<path d="M ${dx - 40 * k} -4 Q ${dx - 50 * k} -70 ${dx} -${150 * k} Q ${dx + 50 * k} -70 ${dx + 40 * k} -4 Z" fill="${col}"/>`), { anchor: 'center bottom' });
    fl.on((t, v) => { v.sy *= 1 + .12 * Math.sin(t * (6 + i) + i) + .06 * Math.sin(t * 13.7 + i); v.r += 3 * Math.sin(t * 4.3 + i * 2); });
  });
  const smoke = S(f, 'g'); const puffs = [];
  for (let i = 0; i < 7; i++) { const c = S(smoke, 'circle', { r: 26, fill: '#9AA3B0', opacity: .12 }); puffs.push({ c, ph: i / 7 }); }
  N(smoke).on(t => { for (const p of puffs) { const u = ((t * .18 + p.ph) % 1); p.c.setAttribute('cx', (Math.sin(u * 5 + p.ph * 9) * 30 + u * 40).toFixed(1));
    p.c.setAttribute('cy', (-160 - u * 520).toFixed(1)); p.c.setAttribute('r', (20 + u * 70).toFixed(1)); p.c.setAttribute('opacity', (.14 * (1 - u)).toFixed(3)); } });
  // sparks
  const sp = S(f, 'g'); const sparks = Array.from({ length: 8 }, (_, i) => ({ c: S(sp, 'circle', { r: 3, fill: C.fireC }), ph: rnd(i * 9), dx: (rnd(i * 4) - .5) * 120 }));
  N(sp).on(t => { for (const s2 of sparks) { const u = (t * .45 + s2.ph) % 1; s2.c.setAttribute('cx', (s2.dx * u + Math.sin(u * 8) * 10).toFixed(1)); s2.c.setAttribute('cy', (-120 - u * 300).toFixed(1)); s2.c.setAttribute('opacity', (1 - u).toFixed(2)); } });
  return f;
}
/* moving water: shimmer lines across a band [y0,y1]; optional moon reflection at mx */
function water(g, y0, y1, col = C.nile, mx = null) {
  G(g, `<rect x="-400" y="${y0}" width="${W + 800}" height="${y1 - y0 + 400}" fill="${col}"/>`);
  const lines = S(g, 'g'); const L = [];
  for (let i = 0; i < 26; i++) { const y = y0 + 10 + rnd(i * 2.3) * (y1 - y0), w = 40 + rnd(i * 5.1) * 160;
    L.push({ e: S(lines, 'rect', { y: y.toFixed(0), width: w.toFixed(0), height: 4, rx: 2, fill: '#fff', opacity: (.05 + rnd(i) * .08).toFixed(3) }), x: rnd(i * 9.9) * (W + 400) - 200, sp: 8 + rnd(i * 3) * 18 }); }
  N(lines).on(t => { for (const l of L) l.e.setAttribute('x', (((l.x + t * l.sp) % (W + 400)) - 200).toFixed(1)); });
  if (mx != null) {
    const r = S(g, 'g'); const R = [];
    for (let i = 0; i < 12; i++) R.push(S(r, 'rect', { x: mx - 60 + rnd(i) * 30, y: y0 + 8 + i * (y1 - y0) / 12, width: 120 - i * 4, height: 6, rx: 3, fill: C.moon, opacity: .35 }));
    N(r).on(t => R.forEach((e, i) => e.setAttribute('transform', `translate(${(Math.sin(t * 1.3 + i) * 12).toFixed(1)},0)`)));
  }
}
function palm(x, y, s = 1, col = '#0E1A1A') {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M -8 0 Q -20 -200 10 -400 L 22 -400 Q -6 -200 8 0 Z" fill="${col}"/>
    ${[-160, -120, -60, 0, 60, 130].map(a => `<path d="M 16 -400 Q ${16 + Math.cos(a * Math.PI / 180) * 120} ${-440 + Math.sin(a * Math.PI / 180) * 40} ${16 + Math.cos(a * Math.PI / 180) * 210} ${-380 + Math.abs(Math.sin(a * Math.PI / 180)) * 60}" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
}
/* a mud-brick village house, flat roof */
function house(x, y, w = 260, h = 200, col = '#B9946A', night = false) {
  const c = night ? '#2A2D3E' : col, win = night ? C.sodium : '#3A2A1E';
  return `<g transform="translate(${x},${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${c}"/><rect x="0" y="${-h}" width="${w}" height="14" fill="${shade(c, .15)}"/>
    <rect x="${w * .2}" y="${-h * .66}" width="${w * .18}" height="${h * .26}" fill="${win}" opacity="${night ? .8 : 1}"/><rect x="${w * .6}" y="${-h * .55}" width="${w * .2}" height="${h * .55}" fill="${shade(c, .35)}"/>
    <path d="M ${w * .05} ${-h} v -20 M ${w * .5} ${-h} v -30 M ${w * .9} ${-h} v -16" stroke="${shade(c, .4)}" stroke-width="6"/></g>`;
}
/* the police station office. night: dim lamp. Returns parts {fan, clock, phone, lamp} */
function stationOffice(g, o = {}) {
  const night = !!o.night, wall = night ? C.wallN : C.wall, wallD = night ? '#2F3D39' : C.wallD;
  G(g, `<rect x="-400" y="-300" width="${W + 800}" height="${H + 600}" fill="${wall}"/>
    <rect x="-400" y="520" width="${W + 800}" height="400" fill="${wallD}"/><path d="M -400 520 H ${W + 400}" stroke="${shade(wallD, .2)}" stroke-width="8"/>
    <rect x="-400" y="880" width="${W + 800}" height="500" fill="${night ? '#2A2622' : '#6B5A48'}"/>
    <rect x="1240" y="150" width="440" height="340" fill="${night ? '#0B1226' : '#BFD6E0'}"/>
    ${night ? `<circle cx="1560" cy="230" r="30" fill="${C.moon}" opacity=".8"/>` : `<rect x="1240" y="380" width="440" height="110" fill="#C9A877"/><rect x="1240" y="350" width="440" height="40" fill="#8E9F6A"/>`}
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${1262 + i * 64}" y="150" width="8" height="340" fill="#2B2B2E"/>`).join('')}
    <rect x="1226" y="136" width="468" height="368" fill="none" stroke="#5A4A3A" stroke-width="16"/>
    <rect x="340" y="140" width="190" height="240" fill="#F1E6D2"/><rect x="340" y="140" width="190" height="56" fill="#B23A3A"/>
    ${Array.from({ length: 20 }, (_, i) => `<rect x="${356 + (i % 5) * 34}" y="${212 + Math.floor(i / 5) * 40}" width="24" height="22" fill="#D8CBB0"/>`).join('')}`);
  const clock = G(g, `<circle cx="860" cy="210" r="58" fill="#EFE7D6"/><circle cx="860" cy="210" r="58" fill="none" stroke="#5A4A3A" stroke-width="8"/>
    <g data-k="hh"><path d="M 860 210 V 176" stroke="#1B2033" stroke-width="7" stroke-linecap="round"/></g><g data-k="mh"><path d="M 860 210 V 162" stroke="#1B2033" stroke-width="4" stroke-linecap="round"/></g>`);
  const hh = N(part(clock, 'hh'), { origin: [860, 210] }), mh = N(part(clock, 'mh'), { origin: [860, 210] });
  const fan = N(G(g, `<g transform="translate(960,-10)"><rect x="-4" y="-60" width="8" height="60" fill="#3A3A3A"/><g data-k="bl"><path d="M 0 0 L -230 -14 L -230 14 Z M 0 0 L 230 -14 L 230 14 Z" fill="#5A5A58"/></g><circle r="18" fill="#3A3A3A"/></g>`));
  N(part(fan.el, 'bl'), { origin: [0, 0] }).on((t, v) => { v.sy = Math.cos(t * 9); });
  let lamp = null;
  if (night) lamp = N(G(g, `<circle cx="960" cy="60" r="520" fill="url(#GLOW)" opacity=".35"/>`)).on((t, v) => { v.o = .9 + .1 * Math.sin(t * 1.7); });
  return { clock: { hh, mh }, fan, lamp };
}
function deskFront2(g, x, y, o = {}) {
  const d = G(g, `<g transform="translate(${x},${y})"><rect x="-460" y="-26" width="920" height="40" rx="6" fill="#7A5534"/>
    <rect x="-440" y="12" width="880" height="320" fill="#5A3D25"/><rect x="-410" y="40" width="380" height="120" rx="4" fill="#4A321F"/><rect x="30" y="40" width="380" height="120" rx="4" fill="#4A321F"/>
    <rect x="-330" y="-58" width="200" height="34" rx="4" fill="#D8CBB0"/><rect x="-316" y="-74" width="186" height="18" rx="3" fill="#C4B597"/>
    <g transform="translate(-40,-26)">${teaGlass()}</g></g>`);
  const steam = N(G(g, `<path d="M ${x - 40} ${y - 90} q -12 -24 0 -48 q 12 -24 0 -48" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>`), { anchor: 'center bottom' });
  steam.on((t, v) => { v.x += Math.sin(t * 1.3) * 6; v.o = .4 + .3 * Math.sin(t * .9); v.sy *= 1 + .1 * Math.sin(t * 2); });
  const ph = place(g, rotary(o.phoneCol), x + 260, y - 26, .9);
  return { desk: d, phone: ph, handset: NP(ph.g, 'handset', { origin: [0, -110] }) };
}

/* ------------------------------------------------------------------ calm camera + captions */
/** camera plan: list of [t, s, px, py] framings; each framing eases in over `ease` s and drifts slowly while held */
function shots(sc, plan, ease = 1.1, drift = .035) {
  plan.forEach(([t, s, px, py, e], i) => {
    if (i > 0) { const p = plan[i - 1]; sc.camera.k(Math.max(p[0] + .05, t - (e ?? ease)), focus(p[1] * (1 + drift), p[2], p[3]), 'sine'); }
    sc.camera.k(t, focus(s, px, py), i ? 'sine' : 'io');
    if (i === plan.length - 1) sc.camera.k(sc.t1 + .5, focus(s * (1 + drift), px, py), 'sine');
  });
}
/** a quiet lower caption: thin amber rule + text, blur-in, slow fade out */
function cap(str, t, tOut, o = {}) {
  const n = T(`<div style="width:120px;height:3px;background:${C.amber};opacity:.8;margin:0 auto 14px;border-radius:2px"></div>${str}`,
    Object.assign({ y: o.y ?? 880, size: 52, w: 700, c: C.cap2, font: 'taj', shadow: '0 4px 30px rgba(0,0,0,.85)', css: { textAlign: 'center' }, parent: hud(CURRENT_SCENE) }, o));
  if (tOut && tOut < t + 1) CUE_LOG.push(`BAD cap span ${str.slice(0, 20)} ${t.toFixed(1)}..${tOut.toFixed(1)}`);
  n.k(t, { o: 0, blur: 8, y: 10 }).k(t + .9, { o: 1, blur: 0, y: 0 }, 'o'); if (tOut) n.k(tOut, { o: 1 }).k(tOut + .9, { o: 0 }, 'io'); return n;
}
/** a soft big word in the frame */
function word(str, x, y, t, tOut, o = {}) {
  const n = T(str, Object.assign({ x, y, size: 84, w: 800, c: C.cap2, shadow: '0 8px 40px rgba(0,0,0,.8)' }, o));
  n.k(t, { o: 0, blur: 10, s: 1.04 }).k(t + 1, { o: 1, blur: 0, s: 1 }, 'o'); if (tOut) n.k(tOut, { o: 1 }).k(tOut + 1, { o: 0 }, 'io'); return n;
}
/** a dialogue line spoken by a character: soft quote band */
function line(html, t, tOut, o = {}) {
  const n = T(html, Object.assign({ y: 960, size: 44, w: 700, c: C.cap2, font: 'taj', bg: 'rgba(6,10,23,.72)', pad: '12px 40px', rad: 14, shadow: false,
    border: '1px solid rgba(243,233,214,.25)', parent: hud(CURRENT_SCENE) }, o));
  if (tOut && tOut < t + 1) CUE_LOG.push(`BAD line span ${html.slice(0, 20)} ${t.toFixed(1)}..${tOut.toFixed(1)}`);
  n.k(t, { o: 0, y: 8 }).k(t + .6, { o: 1, y: 0 }, 'o'); if (tOut) n.k(tOut, { o: 1 }).k(tOut + .6, { o: 0 }); return n;
}
/** cross-dissolving layer (slower than lay) */
const layer = (sc, t0, t1, fin = .9, fout = .9) => lay(sc, t0, t1, fin, fout);
/** idle life for a person: breathing, blinking, tiny head motion */
function alive(a, seed = 0, blinkEvery = 4.3) {
  a.P('body').breathe(.01, 3.8, seed);
  a.P('eyes').blinks([], blinkEvery, seed);
  a.P('head').on((t, v) => { v.r += Math.sin(t * .5 + seed * 3) * 1.6; });
  return a;
}
/** eyes look left/right (dx px) from t */
function look(a, t, dx, d = .6) { a.P('eyes').k(t, { x: a.P('eyes').val('x', t) }).k(t + d, { x: dx }, 'io'); }
