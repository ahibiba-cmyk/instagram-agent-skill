/* ============================================================================
   Visual identity: palette, characters (fixed design sheet), icons, sets.
   ========================================================================== */
'use strict';
const C = {
  navy: '#0E1A2B', ink: '#15243A', slate: '#223652', steel: '#34507A', mist: '#93A1B5', fog: '#C9D2DE',
  cream: '#F5EEDF', paper: '#F4EBDD', sand: '#E8DCC6',
  amber: '#F4A836', gold: '#F2C14E', coral: '#E8553E', red: '#D7263D',
  teal: '#2EC4A6', tealD: '#1E9C84', blue: '#2F6FA8', blueD: '#265B8C',
  plum: '#8E5A72', plumD: '#734660', purple: '#4F4466',
  skinA: '#D9A07A', skinAD: '#BF845D', skinM: '#E3B48E', skinMD: '#C99A74', hair: '#2A1E17', dark: '#0A121E',
};
let UID = 0; const uid = p => `${p}${++UID}`;

/* ---------------------------------------------------------------- characters
   ADAM — 14 y/o, fixed design: round face, dark fringe, blue hoodie (#2F6FA8)
   with cream drawstrings, navy trousers, cream sneakers.  Feet at (0,0). */
function adamHead(mood = 'n') {
  const m = { n: 'M -14 -398 Q 0 -393 14 -398', s: 'M -19 -402 Q 0 -384 19 -402', w: 'M -15 -391 Q 0 -401 15 -391', o: '' };
  return `
  <g data-k="head">
    <circle cx="-61" cy="-424" r="14" fill="${C.skinA}"/><circle cx="61" cy="-424" r="14" fill="${C.skinA}"/>
    <circle cx="0" cy="-430" r="61" fill="${C.skinA}"/>
    <path d="M -64 -436 Q -70 -500 -8 -506 Q 52 -510 66 -452 Q 68 -438 61 -430 Q 46 -468 2 -470 Q -28 -470 -44 -455 Q -56 -447 -64 -436 Z" fill="${C.hair}"/>
    <path d="M -40 -470 Q -16 -486 10 -478" stroke="#3B2B21" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g data-k="brows"><rect x="-38" y="-452" width="24" height="7" rx="3.5" fill="${C.hair}"/><rect x="14" y="-452" width="24" height="7" rx="3.5" fill="${C.hair}"/></g>
    <g data-k="eyes"><ellipse cx="-25" cy="-428" rx="7.5" ry="9.5" fill="#1B1715"/><ellipse cx="25" cy="-428" rx="7.5" ry="9.5" fill="#1B1715"/>
      <circle cx="-22.5" cy="-431.5" r="2.6" fill="#fff"/><circle cx="27.5" cy="-431.5" r="2.6" fill="#fff"/></g>
    <path d="M -2 -421 Q -7 -410 3 -408" stroke="${C.skinAD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="-38" cy="-406" r="10" fill="#E5806C" opacity=".32"/><circle cx="38" cy="-406" r="10" fill="#E5806C" opacity=".32"/>
    <path data-k="mouthN" d="${m.n}" stroke="#7A3B2E" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path data-k="mouthS" d="${m.s}" stroke="#7A3B2E" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/>
    <path data-k="mouthW" d="${m.w}" stroke="#7A3B2E" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/>
    <circle data-k="glow" cx="0" cy="-420" r="80" fill="url(#GLOWFACE)" opacity="0"/>
  </g>`;
}
function adamTorso() {
  return `
    <rect x="-14" y="-362" width="28" height="34" fill="${C.skinAD}"/>
    <path d="M -72 -330 Q -80 -250 -67 -160 L 67 -160 Q 80 -250 72 -330 Q 0 -354 -72 -330 Z" fill="${C.blue}"/>
    <path d="M -48 -340 Q 0 -298 48 -340 Q 0 -322 -48 -340 Z" fill="${C.blueD}"/>
    <path d="M -42 -214 L 42 -214 L 50 -176 L -50 -176 Z" fill="${C.blueD}"/>
    <path d="M -14 -330 L -16 -280 M 14 -330 L 16 -282" stroke="${C.cream}" stroke-width="4.5" stroke-linecap="round"/>`;
}
function adam(pose = 'stand') {
  if (pose === 'stand') return `
  <ellipse cx="0" cy="2" rx="78" ry="13" fill="#000" opacity=".22"/>
  <g data-k="body">
    <rect x="-40" y="-172" width="34" height="160" rx="15" fill="#22324A"/><rect x="6" y="-172" width="34" height="160" rx="15" fill="#22324A"/>
    <rect x="-50" y="-24" width="46" height="24" rx="12" fill="${C.cream}"/><rect x="4" y="-24" width="46" height="24" rx="12" fill="${C.cream}"/>
    <g data-k="armL"><rect x="-96" y="-330" width="32" height="152" rx="16" fill="${C.blue}"/><circle cx="-80" cy="-170" r="17" fill="${C.skinA}"/></g>
    <g data-k="armR"><rect x="64" y="-330" width="32" height="152" rx="16" fill="${C.blue}"/><circle cx="80" cy="-170" r="17" fill="${C.skinA}"/></g>
    ${adamTorso()}
  </g>${adamHead()}`;
  // sitting, holding a phone in both hands at chest height (legs hidden by blanket in the set)
  return `
  <g data-k="body">
    ${adamTorso()}
    <path d="M -66 -322 Q -104 -250 -34 -232" stroke="${C.blue}" stroke-width="32" fill="none" stroke-linecap="round"/>
    <path d="M 66 -322 Q 104 -250 34 -232" stroke="${C.blue}" stroke-width="32" fill="none" stroke-linecap="round"/>
    <g data-k="phone"><rect x="-27" y="-306" width="54" height="88" rx="10" fill="#151A22"/>
      <rect x="-22" y="-301" width="44" height="78" rx="7" fill="#2A3140"/>
      <rect data-k="screen" x="-22" y="-301" width="44" height="78" rx="7" fill="${C.gold}" opacity="0"/></g>
    <circle cx="-30" cy="-236" r="16" fill="${C.skinA}"/><circle cx="30" cy="-236" r="16" fill="${C.skinA}"/>
  </g>${adamHead()}`;
}
/* MOTHER — hijab (#8E5A72), plum-grey abaya, warm skin. sitting pose, feet hidden. */
function mother(pose = 'sit') {
  return `
  <g data-k="body">
    <path d="M -88 -300 Q -100 -220 -92 -150 L 92 -150 Q 100 -220 88 -300 Q 0 -330 -88 -300 Z" fill="${C.purple}"/>
    <path d="M -86 -300 Q -98 -220 -90 -150" stroke="#3F3554" stroke-width="10" fill="none"/>
    <g data-k="armR"><path d="M 74 -296 Q 118 -240 96 -186" stroke="${C.purple}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="94" cy="-180" r="16" fill="${C.skinM}"/></g>
    <g data-k="armL"><path d="M -74 -296 Q -118 -240 -96 -186" stroke="${C.purple}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="-94" cy="-180" r="16" fill="${C.skinM}"/></g>
  </g>
  <g data-k="head">
    <path d="M -76 -430 Q -86 -330 -70 -292 L 70 -292 Q 86 -330 76 -430 A 76 76 0 0 0 -76 -430 Z" fill="${C.plum}"/>
    <path d="M -70 -292 Q 0 -270 70 -292 L 64 -306 Q 0 -288 -64 -306 Z" fill="${C.plumD}"/>
    <ellipse cx="0" cy="-424" rx="50" ry="57" fill="${C.skinM}"/>
    <path d="M -54 -452 Q -50 -488 0 -490 Q 50 -488 54 -452 Q 30 -476 0 -476 Q -30 -476 -54 -452 Z" fill="${C.plum}"/>
    <g data-k="brows"><path d="M -36 -446 Q -24 -452 -12 -446" stroke="#3B2A22" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M 12 -446 Q 24 -452 36 -446" stroke="#3B2A22" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g data-k="eyes"><ellipse cx="-22" cy="-426" rx="6.5" ry="8.5" fill="#1B1715"/><ellipse cx="22" cy="-426" rx="6.5" ry="8.5" fill="#1B1715"/>
      <circle cx="-20" cy="-429" r="2.2" fill="#fff"/><circle cx="24" cy="-429" r="2.2" fill="#fff"/></g>
    <path d="M -2 -418 Q -6 -408 3 -406" stroke="${C.skinMD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="-34" cy="-404" r="9" fill="#E5806C" opacity=".3"/><circle cx="34" cy="-404" r="9" fill="#E5806C" opacity=".3"/>
    <path data-k="mouthN" d="M -13 -393 Q 0 -389 13 -393" stroke="#7A3B2E" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path data-k="mouthS" d="M -17 -396 Q 0 -381 17 -396" stroke="#7A3B2E" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/>
  </g>`;
}
/* FATHER — only seen asleep / as silhouette: short grey-black hair, moustache */
function fatherSleeping() {
  return `<circle cx="0" cy="0" r="52" fill="${C.skinAD}"/>
  <path d="M -54 -6 Q -50 -58 4 -58 Q 50 -56 54 -10 Q 30 -40 0 -40 Q -34 -38 -54 -6 Z" fill="#2B2522"/>
  <path d="M -26 2 Q -18 8 -10 2 M 10 2 Q 18 8 26 2" stroke="#2B1F1A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M -15 18 Q 0 13 15 18" stroke="#2B2522" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M -8 28 Q 0 32 8 28" stroke="#7A3B2E" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
}
function motherSleeping() {
  return `<path d="M -62 6 Q -66 -62 0 -64 Q 66 -62 62 6 Q 64 46 40 56 L -40 56 Q -64 46 -62 6 Z" fill="${C.plumD}"/>
  <ellipse cx="0" cy="4" rx="40" ry="46" fill="${C.skinMD}"/>
  <path d="M -22 2 Q -14 8 -6 2 M 6 2 Q 14 8 22 2" stroke="#2B1F1A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
}
/* the classmate: deliberately faceless hooded silhouette (anonymity) */
function hooded(col = '#3B3047') {
  return `<path d="M -84 0 Q -96 -170 -70 -300 Q -56 -410 0 -416 Q 56 -410 70 -300 Q 96 -170 84 0 Z" fill="${col}"/>
  <path d="M -58 -300 Q -56 -390 0 -392 Q 56 -390 58 -300 Q 30 -272 0 -270 Q -30 -272 -58 -300 Z" fill="#1A1422"/>`;
}
/* simple flat person used in infographics */
function personFlat(col = C.steel, head = C.fog) {
  return `<circle cx="0" cy="-92" r="30" fill="${head}"/><path d="M -52 0 Q -54 -58 0 -58 Q 54 -58 52 0 Z" fill="${col}"/>`;
}

/* ---------------------------------------------------------------- icons
   unified line-icon set: 120×120 box, 7px rounded strokes (pathLength=1 so
   every icon can be "drawn on"). */
const ICON = {
  phone: 'M42 12 h36 a10 10 0 0 1 10 10 v76 a10 10 0 0 1 -10 10 h-36 a10 10 0 0 1 -10 -10 v-76 a10 10 0 0 1 10 -10 z M52 94 h16',
  chat: 'M26 26 h68 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-38 l-20 18 v-18 h-10 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12 z',
  person: 'M60 24 a17 17 0 1 1 -0.1 0 z M26 102 q0 -36 34 -36 q34 0 34 36',
  pill: 'M30 78 l40 -40 a17 17 0 0 1 24 24 l-40 40 a17 17 0 0 1 -24 -24 z M50 58 l24 24',
  party: 'M24 102 l22 -62 l40 40 z M64 22 v10 M88 30 l-7 7 M98 54 h-10 M80 16 l3 4 M104 40 l-4 3',
  door: 'M32 108 V18 a6 6 0 0 1 6 -6 h44 a6 6 0 0 1 6 6 v90 M20 108 h80 M74 62 h2',
  lock: 'M30 56 h60 a8 8 0 0 1 8 8 v36 a8 8 0 0 1 -8 8 h-60 a8 8 0 0 1 -8 -8 v-36 a8 8 0 0 1 8 -8 z M40 56 v-14 a20 20 0 0 1 40 0 v14 M60 76 v12',
  coins: 'M24 44 a26 10 0 1 0 52 0 a26 10 0 1 0 -52 0 M24 44 v16 a26 10 0 0 0 52 0 v-16 M44 76 a26 10 0 1 0 52 0 a26 10 0 1 0 -52 0 M44 76 v16 a26 10 0 0 0 52 0 v-16',
  star: 'M60 14 l13 28 l30 3 l-23 20 l7 30 l-27 -16 l-27 16 l7 -30 l-23 -20 l30 -3 z',
  shield: 'M60 12 l40 15 v30 c0 27 -17 46 -40 54 c-23 -8 -40 -27 -40 -54 v-30 z',
  check: 'M28 62 l22 22 l44 -48',
  cross: 'M34 34 L86 86 M86 34 L34 86',
  search: 'M50 22 a28 28 0 1 1 -0.1 0 z M71 71 l28 28',
  clock: 'M60 16 a44 44 0 1 1 -0.1 0 z M60 60 V34 M60 60 l20 12',
  moon: 'M80 20 a42 42 0 1 0 22 62 a34 34 0 1 1 -22 -62 z',
  plate: 'M60 28 a36 36 0 1 1 -0.1 0 z M60 44 a20 20 0 1 1 -0.1 0 z M14 24 v28 M14 52 v46 M106 24 c-10 10 -10 30 0 36 v38',
  wallet: 'M22 36 h70 a10 10 0 0 1 10 10 v46 a10 10 0 0 1 -10 10 h-70 a10 10 0 0 1 -10 -10 v-46 a10 10 0 0 1 10 -10 z M102 56 h-22 a10 10 0 0 0 0 20 h22 M22 36 l50 -18 l8 18',
  ear: 'M42 96 c-12 -8 -20 -22 -20 -42 a36 36 0 0 1 72 0 c0 22 -20 26 -20 42 a14 14 0 0 1 -28 0 M46 54 a14 14 0 0 1 28 0 c0 10 -10 12 -10 20',
  house: 'M14 60 L60 20 L106 60 M28 50 v54 h64 v-54 M52 104 v-26 h16 v26',
  school: 'M10 52 L60 24 L110 52 M22 52 v52 h76 v-52 M52 104 v-26 h16 v26 M60 24 v-14 l16 6 l-16 6 M36 68 h8 M76 68 h8',
  mega: 'M22 50 v22 l14 2 l50 26 v-78 l-50 26 z M36 76 l8 26 M96 44 q10 17 0 34',
  point: 'M16 56 h56 a9 9 0 0 1 0 18 h-16 M56 74 a8 8 0 0 1 0 16 h-8 M48 90 a8 8 0 0 1 0 16 h-14 a18 18 0 0 1 -18 -18 v-32 q0 -8 8 -12 l18 -10',
  broadcast: 'M60 52 a8 8 0 1 1 -0.1 0 z M60 68 v40 M36 36 a34 34 0 0 0 0 48 M84 36 a34 34 0 0 1 0 48 M20 20 a56 56 0 0 0 0 80 M100 20 a56 56 0 0 1 0 80',
  doctor: 'M34 16 v34 a26 26 0 0 0 52 0 v-34 M60 76 v10 a16 16 0 0 0 32 0 v-6 M92 72 a8 8 0 1 1 -0.1 0 z M28 16 h12 M80 16 h12',
  counselor: 'M60 18 a36 36 0 1 1 -0.1 0 z M60 74 c-14 -10 -20 -16 -20 -24 a9 9 0 0 1 20 -4 a9 9 0 0 1 20 4 c0 8 -6 14 -20 24 z M44 106 h32',
  org: 'M16 104 h88 M26 104 V50 M94 104 V50 M14 50 L60 18 L106 50 Z M44 104 V64 M60 104 V64 M76 104 V64',
  buoy: 'M60 16 a44 44 0 1 1 -0.1 0 z M60 40 a20 20 0 1 1 -0.1 0 z M30 30 l16 16 M90 30 l-16 16 M30 90 l16 -16 M90 90 l-16 -16',
  gavel: 'M59 20 L76 37 L37 76 L20 59 Z M52 27 L69 44 M27 52 L44 69 M57 57 L98 98 M16 108 h52',
  gift: 'M20 52 h80 v52 h-80 z M14 36 h92 v16 h-92 z M60 36 v68 M60 36 c-8 -18 -30 -22 -30 -8 c0 8 16 8 30 8 c14 0 30 0 30 -8 c0 -14 -22 -10 -30 8',
  eye: 'M10 60 Q60 12 110 60 Q60 108 10 60 Z M60 44 a16 16 0 1 1 -0.1 0 z',
  calendar: 'M22 26 h76 a8 8 0 0 1 8 8 v66 a8 8 0 0 1 -8 8 h-76 a8 8 0 0 1 -8 -8 v-66 a8 8 0 0 1 8 -8 z M14 50 h92 M40 14 v24 M80 14 v24',
  heart: 'M60 98 C14 68 16 30 40 28 C52 27 58 36 60 42 C62 36 68 27 80 28 C104 30 106 68 60 98 Z',
  mosque: 'M26 104 V70 a34 34 0 0 1 68 0 V104 Z M60 36 v-16 M54 22 a8 8 0 1 0 10 -8 M14 104 h92 M50 104 v-18 a10 10 0 0 1 20 0 v18',
  bed: 'M14 92 V40 M14 74 H106 V92 M14 62 h34 a10 10 0 0 1 10 10 M60 62 h38 a8 8 0 0 1 8 8 M28 54 a9 9 0 1 1 0.1 0',
  scale: 'M60 18 V100 M38 100 H82 M18 34 H102 M18 34 L6 66 H30 Z M102 34 L90 66 H114 Z',
  question: 'M40 44 a20 20 0 1 1 28 18 c-6 3 -8 7 -8 14 M60 94 v2',
  alert: 'M60 16 L108 100 H12 Z M60 46 v26 M60 86 v2',
  group: 'M42 34 a14 14 0 1 1 -0.1 0 z M80 34 a14 14 0 1 1 -0.1 0 z M14 96 q0 -30 28 -30 q28 0 28 30 M58 70 q8 -4 22 -4 q26 0 26 30',
  road: 'M44 108 L56 12 M76 108 L64 12 M60 92 v-10 M60 66 v-10 M60 40 v-8',
  crown: 'M16 90 L24 36 L46 60 L60 28 L74 60 L96 36 L104 90 Z M16 104 h88',
  bag: 'M30 40 h60 l8 64 h-76 z M44 40 v-8 a16 16 0 0 1 32 0 v8',
  music: 'M46 86 V28 l48 -12 v58 M46 86 a12 10 0 1 1 -0.1 0 M94 74 a12 10 0 1 1 -0.1 0',
  bottle: 'M50 12 h20 v18 l10 14 v58 a6 6 0 0 1 -6 6 h-28 a6 6 0 0 1 -6 -6 v-58 l10 -14 z M40 64 h40',
  pocket: 'M24 20 h72 v48 c0 24 -16 36 -36 40 c-20 -4 -36 -16 -36 -40 z M24 40 h72',
  mask: 'M14 40 q46 -26 92 0 q0 50 -46 62 q-46 -12 -46 -62 z M34 52 q8 -6 16 0 M70 52 q8 -6 16 0 M44 78 q16 10 32 0',
  stamp: 'M40 76 v-26 a20 20 0 1 1 40 0 v26 M24 76 h72 v14 h-72 z M30 104 h60',
  arrowL: 'M100 60 H24 M50 30 L20 60 L50 90',
};
/** icon markup; optional circular badge behind it */
function icon(name, col = C.cream, sw = 7, badge = null) {
  const b = badge ? `<circle cx="60" cy="60" r="${badge.r || 74}" fill="${badge.fill}" ${badge.stroke ? `stroke="${badge.stroke}" stroke-width="5"` : ''}/>` : '';
  return `${b}<path pathLength="1" d="${ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/** icon centred at (x,y) with display size `size` (px) inside the scene svg */
function Icon(parent, name, x, y, size = 120, col = C.cream, badge = null, sw = 7) {
  return place(parent, `<g transform="translate(-60,-60)">${icon(name, col, sw, badge)}</g>`, x, y, size / 120);
}

/* ---------------------------------------------------------------- sets / backgrounds */
function defsGlow(svg) {
  G(svg, `<defs>
    <radialGradient id="GLOWFACE"><stop offset="0" stop-color="${C.gold}" stop-opacity=".55"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
  </defs>`);
}
function bgGrad(svg, top, bot, radial = false) {
  const id = uid('bg');
  const grad = radial
    ? `<radialGradient id="${id}" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></radialGradient>`
    : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>`;
  return G(svg, `<defs>${grad}</defs><rect x="-400" y="-300" width="${W + 800}" height="${H + 600}" fill="url(#${id})"/>`);
}
/** drifting dust motes for depth (parallax layer) */
function dust(svg, n = 26, col = C.cream, op = .18, seed = 1) {
  const g = S(svg, 'g');
  const dots = [];
  for (let i = 0; i < n; i++) {
    const c = S(g, 'circle', { r: (1.5 + rnd(seed * 31 + i) * 3.5).toFixed(1), fill: col, opacity: (op * (.4 + rnd(i * 7 + seed) * .6)).toFixed(3) });
    dots.push({ c, x: rnd(i * 13 + seed) * W, y: rnd(i * 17 + seed * 3) * H, sp: 6 + rnd(i * 3 + seed) * 16, ph: rnd(i * 5) * 6.28 });
  }
  N(g).on(t => { for (const d of dots) { d.c.setAttribute('cx', (d.x + Math.sin(t * .3 + d.ph) * 30).toFixed(1));
    d.c.setAttribute('cy', (((d.y - t * d.sp) % H + H) % H).toFixed(1)); } });
  return g;
}
/** subtle dotted grid used on infographic backgrounds */
function dotGrid(svg, col = '#ffffff', op = .05, step = 60) {
  const id = uid('grid');
  return G(svg, `<defs><pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="${col}" opacity="${op}"/></pattern></defs>
    <rect x="-400" y="-300" width="${W + 800}" height="${H + 600}" fill="url(#${id})"/>`);
}
/* Night bedroom (hook, reveal, ending callback). Bed centred at x≈980. */
function setBedroom(svg, warm = 0) {
  const wall = warm ? '#3A2E2A' : '#16263D', wall2 = warm ? '#2E2422' : '#122036';
  return `
  <rect x="-300" y="-200" width="2520" height="1480" fill="${wall}"/>
  <rect x="-300" y="820" width="2520" height="500" fill="${wall2}"/>
  <rect x="-300" y="812" width="2520" height="10" fill="#0B1424" opacity=".6"/>
  <g data-k="window">
    <rect x="1330" y="150" width="380" height="430" rx="14" fill="#0A1528"/>
    <g data-k="sky"><circle cx="1600" cy="268" r="58" fill="${C.cream}" opacity=".95"/><circle cx="1582" cy="254" r="10" fill="#D9D2C3"/><circle cx="1616" cy="290" r="7" fill="#D9D2C3"/>
      <circle cx="1400" cy="210" r="3" fill="#fff" opacity=".8"/><circle cx="1460" cy="320" r="2.5" fill="#fff" opacity=".6"/><circle cx="1680" cy="420" r="3" fill="#fff" opacity=".7"/><circle cx="1420" cy="470" r="2" fill="#fff" opacity=".6"/></g>
    <path d="M 1330 150 h380 v430 h-380 z M 1520 150 v430 M 1330 365 h380" stroke="#2A3E5E" stroke-width="14" fill="none"/>
    <path d="M 1300 120 Q 1330 360 1290 620 L 1360 620 Q 1390 360 1370 120 Z" fill="#22385A"/>
    <path d="M 1740 120 Q 1700 360 1750 620 L 1680 620 Q 1650 360 1670 120 Z" fill="#22385A"/>
  </g>
  <g data-k="door"><rect x="160" y="250" width="300" height="580" fill="#1D3050"/><rect x="176" y="266" width="268" height="564" fill="#22385A"/>
    <circle cx="410" cy="560" r="10" fill="${C.mist}"/></g>
  <rect data-k="doorlight" x="444" y="266" width="10" height="564" fill="${C.amber}" opacity="0"/>
  <g data-k="frame"><rect x="700" y="230" width="170" height="130" rx="6" fill="#2A3E5E"/><rect x="712" y="242" width="146" height="106" fill="#203250"/>
    <path d="M 720 336 l 40 -46 l 30 30 l 22 -20 l 38 36 z" fill="#34507A"/></g>`;
}
function setBedBack(warm = 0) {
  return `<rect x="600" y="455" width="760" height="330" rx="34" fill="${warm ? '#5A3F33' : '#25324B'}"/>
  <rect x="624" y="479" width="712" height="282" rx="24" fill="none" stroke="${warm ? '#6B4C3E' : '#2E3D5A'}" stroke-width="6"/>
  <rect x="790" y="610" width="380" height="110" rx="46" fill="${warm ? '#E9DFCC' : '#6F7890'}"/>`;
}
function setBedFront(warm = 0) {
  return `
  <rect x="540" y="700" width="900" height="200" rx="26" fill="${warm ? '#E0D0B8' : '#525C75'}"/>
  <path d="M 540 720 Q 980 650 1440 720 L 1440 880 Q 980 905 540 880 Z" fill="${warm ? '#6C8FB8' : '#2B4C7E'}"/>
  <path d="M 600 760 Q 980 712 1380 760" stroke="${warm ? '#8EAED2' : '#3A5E92'}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <rect x="1470" y="640" width="190" height="230" rx="12" fill="${warm ? '#5A3F33' : '#26324A'}"/>
  <rect x="1490" y="690" width="150" height="10" rx="5" fill="${warm ? '#46302A' : '#1C273B'}"/>`;
}
function setSchool() {
  return `
  <rect x="-300" y="860" width="2520" height="400" fill="#1B2B45"/>
  <g data-k="bld">
    <rect x="520" y="360" width="880" height="500" fill="#2A4066"/>
    <path d="M 480 372 L 960 190 L 1440 372 Z" fill="#34507A"/>
    <rect x="500" y="360" width="920" height="26" fill="#3C5B88"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${590 + i * 140}" y="420" width="44" height="380" rx="6" fill="#3C5B88"/>`).join('')}
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${648 + i * 140}" y="450" width="70" height="90" rx="6" fill="#F2C14E" opacity=".75"/><rect x="${648 + i * 140}" y="600" width="70" height="90" rx="6" fill="#F2C14E" opacity=".55"/>`).join('')}
    <circle cx="960" cy="300" r="42" fill="#1B2B45"/><circle cx="960" cy="300" r="30" fill="${C.gold}" opacity=".9"/>
    <rect x="890" y="700" width="140" height="160" rx="70" fill="#162238"/>
  </g>
  <g data-k="gate"><rect x="300" y="700" width="1320" height="16" fill="${C.gold}"/>
    ${Array.from({ length: 34 }, (_, i) => `<rect x="${312 + i * 39}" y="716" width="9" height="150" fill="${C.gold}"/>`).join('')}
    <rect x="300" y="850" width="1320" height="16" fill="${C.gold}"/></g>
  <g data-k="trees"><circle cx="260" cy="700" r="110" fill="#1E3A3A"/><rect x="250" y="760" width="20" height="110" fill="#2A2420"/>
    <circle cx="1680" cy="690" r="120" fill="#1E3A3A"/><rect x="1670" y="760" width="20" height="110" fill="#2A2420"/></g>`;
}
function setHouseCut() {
  return `
  <path d="M 520 400 L 960 130 L 1400 400 Z" fill="#34507A"/>
  <rect x="560" y="400" width="800" height="560" fill="#1E3150"/>
  <rect x="580" y="420" width="760" height="250" fill="#2A3F63"/>
  <rect x="580" y="690" width="760" height="250" fill="#2A3F63"/>
  <rect x="560" y="670" width="800" height="20" fill="#16253D"/>
  <rect x="940" y="420" width="20" height="520" fill="#16253D"/>
  <rect x="-300" y="958" width="2520" height="300" fill="#16253D"/>`;
}
