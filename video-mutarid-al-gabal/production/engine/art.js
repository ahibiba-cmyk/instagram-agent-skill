/* ============================================================================
   Visual identity "noir caper": palette, characters (fixed design sheet),
   vehicles, props and sets. Every drawing is plain SVG markup; feet at (0,0).
   ========================================================================== */
'use strict';
const C = {
  night: '#0B1020', navy: '#141B33', slate: '#1E2A4A', steel: '#2C3E66', mist: '#8C9BB5', fog: '#C9D3E0',
  cream: '#F6EEDF', paper: '#F1E6D2', cork: '#B9874F', corkD: '#94683A',
  amber: '#F2A33A', sodium: '#FFD27A', red: '#E63946', redD: '#B02A35', green: '#3FAE6A', greenD: '#2C8450',
  magenta: '#FF3D8B', cyan: '#2BD9E8', gold: '#F2C14E', teal: '#2EC4A6',
  dawn: '#9FB3C8', dawnL: '#D8E1EA', wood: '#7A5534', woodD: '#5A3D25', ink: '#0A0D16',
  skinW: '#D9A27A', skinM: '#B47750', skinD: '#C98B62', skinP: '#B9805A', skinL: '#E0B08A', skinS: '#D49A73',
};
let UID = 0; const uid = p => `${p}${++UID}`;
const shade = (c, f = .18) => mixColor(c, '#000000', f);
const tint = (c, f = .25) => mixColor(c, '#ffffff', f);

/* shared gradients / filters, once per scene svg */
function defsCommon(svg) {
  G(svg, `<defs>
    <radialGradient id="GLOW"><stop offset="0" stop-color="#FFD27A" stop-opacity=".55"/><stop offset=".55" stop-color="#FFD27A" stop-opacity=".12"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
    <radialGradient id="GLOWW"><stop offset="0" stop-color="#ffffff" stop-opacity=".7"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
    <radialGradient id="GLOWM"><stop offset="0" stop-color="#FF3D8B" stop-opacity=".5"/><stop offset="1" stop-color="#FF3D8B" stop-opacity="0"/></radialGradient>
    <radialGradient id="GLOWC"><stop offset="0" stop-color="#2BD9E8" stop-opacity=".45"/><stop offset="1" stop-color="#2BD9E8" stop-opacity="0"/></radialGradient>
    <radialGradient id="GLOWR"><stop offset="0" stop-color="#E63946" stop-opacity=".6"/><stop offset="1" stop-color="#E63946" stop-opacity="0"/></radialGradient>
    <linearGradient id="CONE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD27A" stop-opacity=".5"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></linearGradient>
    <linearGradient id="SKYN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070A16"/><stop offset="1" stop-color="#1A2446"/></linearGradient>
    <linearGradient id="SKYD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E7390"/><stop offset=".7" stop-color="#B7C4D2"/><stop offset="1" stop-color="#E8D6BE"/></linearGradient>
    <linearGradient id="FOG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8E1EA" stop-opacity="0"/><stop offset=".5" stop-color="#D8E1EA" stop-opacity=".55"/><stop offset="1" stop-color="#D8E1EA" stop-opacity=".2"/></linearGradient>
    <filter id="NEON" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="SOFT"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="SOFT4"><feGaussianBlur stdDeviation="4"/></filter>
  </defs>`);
}
/* url(#id) finds the FIRST element with that id in the document. Scene SVGs are display:none while inactive,
   and a gradient or filter inside a display:none subtree paints nothing, so the shared defs also live once in
   an always-rendered 0×0 SVG placed before the stage. */
(function () { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0');
  s.style.position = 'absolute'; document.body.insertBefore(s, document.body.firstChild); defsCommon(s); })();

/* ================================================================ people
   head centre (0,-430). Parts: head, brows, eyes, mouthN (neutral), mouthS (smile),
   mouthO (open), mouthF (worried). Hair styles: quiff, cap, short, bald, thin, wavy. */
function face(o) {
  const sk = o.skin, sd = shade(sk, .16), hc = o.hairCol || '#1C1512';
  const long = o.long ? 6 : 0;
  const hair = {
    quiff: `<path d="M -58 -440 Q -64 -500 -18 -512 Q 30 -528 62 -496 Q 74 -478 60 -446 Q 52 -476 20 -484 Q -14 -470 -40 -474 Q -52 -462 -58 -440 Z" fill="${hc}"/>
      <path d="M -26 -500 Q 10 -520 46 -500" stroke="${tint(hc, .25)}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M -58 -444 Q -62 -420 -56 -404 L -52 -440 Z M 58 -446 Q 62 -420 56 -404 L 52 -440 Z" fill="${hc}"/>`,
    short: `<path d="M -58 -436 Q -60 -494 0 -498 Q 60 -494 58 -436 Q 46 -470 0 -472 Q -46 -470 -58 -436 Z" fill="${hc}"/>`,
    thin: `<path d="M -58 -432 Q -58 -478 -30 -486 L -26 -470 Q -48 -464 -54 -430 Z M 58 -432 Q 58 -478 30 -486 L 26 -470 Q 48 -464 54 -430 Z" fill="${hc}"/>
      <path d="M -30 -486 Q 0 -496 30 -486 Q 0 -482 -30 -486 Z" fill="${hc}" opacity=".6"/>`,
    bald: `<path d="M -59 -416 Q -62 -456 -48 -462 L -46 -420 Z M 59 -416 Q 62 -456 48 -462 L 46 -420 Z" fill="${hc}"/>
      <ellipse cx="-16" cy="-474" rx="18" ry="8" fill="#fff" opacity=".18"/>`,
    cap: `<path d="M -62 -446 Q -60 -506 6 -506 Q 66 -502 64 -452 L 96 -448 Q 100 -436 84 -434 L -62 -436 Z" fill="${o.capCol || '#3C3A33'}"/>
      <path d="M -62 -446 Q 0 -460 64 -452" stroke="${shade(o.capCol || '#3C3A33', .3)}" stroke-width="5" fill="none"/>
      <path d="M -60 -434 Q -64 -416 -58 -404 L -54 -432 Z M 60 -434 Q 64 -416 58 -404 L 54 -432 Z" fill="${hc}"/>`,
    wavy: `<path d="M -66 -430 Q -78 -506 -10 -514 Q 58 -520 70 -452 Q 86 -360 72 -280 Q 62 -250 48 -262 Q 60 -330 54 -400 Q 40 -470 -4 -474 Q -40 -470 -54 -420 Q -58 -330 -48 -262 Q -62 -250 -72 -282 Q -84 -360 -66 -430 Z" fill="${hc}"/>
      <path d="M -40 -488 Q 0 -506 40 -490" stroke="${tint(hc, .2)}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    hood: '',
  }[o.hair || 'short'];
  const brow = { n: ['M -40 -452 Q -26 -458 -12 -452', 'M 12 -452 Q 26 -458 40 -452'],
                 up: ['M -40 -458 Q -26 -466 -12 -458', 'M 12 -458 Q 26 -466 40 -458'],
                 hard: ['M -40 -458 L -12 -450', 'M 12 -450 L 40 -458'] }[o.brow || 'n'];
  const bw = o.thickBrow ? 8 : 5.5;
  const lash = o.lash ? `<path d="M -33 -436 l -6 -5 M 33 -436 l 6 -5" stroke="#1B1715" stroke-width="3" stroke-linecap="round"/>` : '';
  const must = o.must ? `<path d="M -26 -401 Q -14 -412 0 -406 Q 14 -412 26 -401 Q 22 -394 0 -398 Q -22 -394 -26 -401 Z" fill="${o.mustCol || hc}"/>` : '';
  const stub = o.stub ? `<path d="M -50 -416 Q -46 -370 0 -364 Q 46 -370 50 -416 Q 40 -386 0 -382 Q -40 -386 -50 -416 Z" fill="${hc}" opacity=".16"/>` : '';
  const lips = o.lips ? o.lips : '#7A3B2E';
  const glasses = o.glasses ? `<g opacity=".9"><rect x="-48" y="-442" width="36" height="24" rx="8" fill="#151821" opacity=".85"/><rect x="12" y="-442" width="36" height="24" rx="8" fill="#151821" opacity=".85"/>
      <path d="M -12 -432 H 12" stroke="#151821" stroke-width="4"/><path d="M -42 -438 l 10 0" stroke="#fff" stroke-width="3" opacity=".35"/></g>` : '';
  const ear = o.hair === 'wavy' ? '' : `<circle cx="-58" cy="-424" r="12" fill="${sk}"/><circle cx="58" cy="-424" r="12" fill="${sk}"/>`;
  const earring = o.earring ? `<circle cx="-56" cy="-398" r="6" fill="${C.gold}"/><circle cx="56" cy="-398" r="6" fill="${C.gold}"/>` : '';
  const jaw = o.jaw ? `M -56 -440 Q -58 -392 -34 -372 Q -16 -360 0 -360 Q 16 -360 34 -372 Q 58 -392 56 -440 Q 52 -492 0 -494 Q -52 -492 -56 -440 Z`
                    : `M -58 -432 Q -58 -372 0 -366 Q 58 -372 58 -432 Q 56 -492 0 -494 Q -56 -492 -58 -432 Z`;
  return `<g data-k="head">
    ${o.hair === 'wavy' ? hair : ''}${ear}
    <path d="${jaw}" fill="${sk}" transform="translate(0,${-long})"/>
    ${stub}${o.hair !== 'wavy' ? hair : `<path d="M -54 -440 Q -40 -492 6 -490 Q 44 -486 56 -440 Q 30 -470 -8 -466 Q -34 -462 -54 -440 Z" fill="${hc}"/>`}
    <g data-k="brows"><path d="${brow[0]}" stroke="${o.browCol || hc}" stroke-width="${bw}" fill="none" stroke-linecap="round"/><path d="${brow[1]}" stroke="${o.browCol || hc}" stroke-width="${bw}" fill="none" stroke-linecap="round"/></g>
    <g data-k="eyes"><ellipse cx="-26" cy="-428" rx="7" ry="9" fill="#1B1715"/><ellipse cx="26" cy="-428" rx="7" ry="9" fill="#1B1715"/>
      <circle cx="-23.5" cy="-431" r="2.4" fill="#fff"/><circle cx="28.5" cy="-431" r="2.4" fill="#fff"/>${lash}</g>
    <path d="M -2 -420 Q -8 -406 3 -404" stroke="${sd}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${o.blush ? `<circle cx="-36" cy="-402" r="10" fill="#E5806C" opacity=".3"/><circle cx="36" cy="-402" r="10" fill="#E5806C" opacity=".3"/>` : ''}
    ${must}
    <path data-k="mouthN" d="M -13 -388 Q 0 -385 13 -388" stroke="${lips}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path data-k="mouthS" d="M -18 -391 Q 0 -376 18 -391" stroke="${lips}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/>
    <path data-k="mouthO" d="M -10 -392 Q 0 -398 10 -392 Q 12 -378 0 -376 Q -12 -378 -10 -392 Z" fill="#5A2620" opacity="0"/>
    <path data-k="mouthF" d="M -14 -382 Q 0 -392 14 -382" stroke="${lips}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0"/>
    ${glasses}${earring}
  </g>`;
}
/* a man: o.build slim|mid|heavy, o.top (jacket / shirt colour), o.shirt (inner), o.pants, o.gal (galabeya colour),
   o.chain, o.check (checked shirt). Parts: legL, legR, body, armL, armR, head. */
function guy(o = {}) {
  const sk = o.skin || C.skinD, w = { slim: 62, mid: 70, heavy: 88 }[o.build || 'mid'];
  const top = o.top || '#4A5A78', pants = o.pants || '#262B38', shoe = o.shoe || '#17181C';
  const belly = o.build === 'heavy' ? `Q ${-w - 22} -250 ${-w + 4} -170 L ${w - 4} -170 Q ${w + 22} -250 ${w} -330` : `Q ${-w - 8} -250 ${-w + 4} -170 L ${w - 4} -170 Q ${w + 8} -250 ${w} -330`;
  const torso = `M ${-w} -330 ${belly} Q 0 -352 ${-w} -330 Z`;
  const inner = o.shirt ? `<path d="M -22 -344 L 0 -300 L 22 -344 Q 0 -350 -22 -344 Z" fill="${o.shirt}"/>` : '';
  const lapel = o.jacket ? `<path d="M -24 -346 L -6 -250 L -30 -250 Z M 24 -346 L 6 -250 L 30 -250 Z" fill="${shade(top, .22)}"/>
      <path d="M 0 -300 V -176" stroke="${shade(top, .3)}" stroke-width="3"/>` : '';
  const check = o.check ? `<g opacity=".28" stroke="#fff" stroke-width="5">${[-44, -14, 16, 46].map(x => `<path d="M ${x} -326 V -176"/>`).join('')}${[-300, -260, -220].map(y => `<path d="M ${-w + 6} ${y} H ${w - 6}"/>`).join('')}</g>` : '';
  const chain = o.chain ? `<path d="M -22 -342 Q 0 -300 22 -342" stroke="${C.gold}" stroke-width="5" fill="none"/><circle cx="0" cy="-306" r="7" fill="${C.gold}"/>` : '';
  const legs = o.gal ? `<g data-k="legL"><rect x="-36" y="-60" width="26" height="54" rx="10" fill="${sk}"/><rect x="-44" y="-16" width="40" height="16" rx="8" fill="${shoe}"/></g>
      <g data-k="legR"><rect x="10" y="-60" width="26" height="54" rx="10" fill="${sk}"/><rect x="4" y="-16" width="40" height="16" rx="8" fill="${shoe}"/></g>`
    : `<g data-k="legL"><rect x="-40" y="-178" width="34" height="166" rx="14" fill="${pants}"/><rect x="-50" y="-22" width="46" height="22" rx="11" fill="${shoe}"/></g>
      <g data-k="legR"><rect x="6" y="-178" width="34" height="166" rx="14" fill="${pants}"/><rect x="4" y="-22" width="46" height="22" rx="11" fill="${shoe}"/></g>`;
  const robe = o.gal ? `<path d="M ${-w} -330 Q ${-w - 14} -170 ${-w - 6} -52 L ${w + 6} -52 Q ${w + 14} -170 ${w} -330 Q 0 -352 ${-w} -330 Z" fill="${o.gal}"/>
      <path d="M -14 -340 L 0 -290 L 14 -340" stroke="${shade(o.gal, .3)}" stroke-width="4" fill="none"/>
      ${o.stripe ? [-40, -14, 12, 38].map(x => `<path d="M ${x} -326 V -56" stroke="${shade(o.gal, .12)}" stroke-width="6"/>`).join('') : ''}` : '';
  const arm = (side) => { const x = side < 0 ? -w - 24 : w - 8, c = o.gal || top;
    return `<g data-k="${side < 0 ? 'armL' : 'armR'}"><rect x="${x}" y="-334" width="32" height="150" rx="16" fill="${c}"/><circle cx="${x + 16}" cy="-178" r="17" fill="${sk}"/></g>`; };
  return `<ellipse cx="0" cy="2" rx="${w + 14}" ry="13" fill="#000" opacity=".25"/>
  <g data-k="body">${legs}
    <rect x="-14" y="-366" width="28" height="36" fill="${shade(sk, .12)}"/>
    ${o.gal ? robe : `<path d="${torso}" fill="${top}"/>${check}${inner}${lapel}`}${chain}
    ${arm(-1)}${arm(1)}
  </g>${face(Object.assign({ skin: sk }, o))}`;
}
/* the source: long wavy hair, red dress, gold earrings. Parts as guy(). */
function lady(o = {}) {
  const sk = o.skin || C.skinL, dress = o.dress || '#9E1F35';
  return `<ellipse cx="0" cy="2" rx="70" ry="12" fill="#000" opacity=".25"/>
  <g data-k="body">
    <g data-k="legL"><rect x="-30" y="-120" width="24" height="112" rx="11" fill="${sk}"/><path d="M -40 -8 h 34 v 8 h -40 z" fill="#1B1013"/></g>
    <g data-k="legR"><rect x="6" y="-120" width="24" height="112" rx="11" fill="${sk}"/><path d="M 6 -8 h 34 l 4 8 h -38 z" fill="#1B1013"/></g>
    <rect x="-12" y="-366" width="24" height="34" fill="${shade(sk, .1)}"/>
    <path d="M -58 -330 Q -66 -250 -50 -200 Q -86 -150 -76 -110 L 76 -110 Q 86 -150 50 -200 Q 66 -250 58 -330 Q 0 -350 -58 -330 Z" fill="${dress}"/>
    <path d="M -50 -200 Q 0 -186 50 -200" stroke="${shade(dress, .3)}" stroke-width="5" fill="none"/>
    <path d="M -30 -338 Q 0 -310 30 -338" stroke="${shade(dress, .35)}" stroke-width="5" fill="none"/>
    <g data-k="armL"><rect x="-80" y="-334" width="26" height="148" rx="13" fill="${sk}"/><path d="M -80 -334 h 26 v 40 h -26 z" fill="${dress}"/><circle cx="-67" cy="-180" r="14" fill="${sk}"/></g>
    <g data-k="armR"><rect x="54" y="-334" width="26" height="148" rx="13" fill="${sk}"/><path d="M 54 -334 h 26 v 40 h -26 z" fill="${dress}"/><circle cx="67" cy="-180" r="14" fill="${sk}"/></g>
  </g>${face({ skin: sk, hair: 'wavy', hairCol: '#1A1110', lash: true, lips: '#A8323F', earring: true, blush: true, brow: 'n' })}`;
}
/* fixed cast */
const CAST = {
  wael: (x = {}) => guy(Object.assign({ skin: C.skinW, hair: 'quiff', hairCol: '#1E1612', jaw: true, stub: true, thickBrow: true,
    top: '#9C6B43', jacket: true, shirt: '#F3EFE6', pants: '#2A3550', build: 'slim', brow: 'n' }, x)),
  maher: (x = {}) => guy(Object.assign({ skin: C.skinM, hair: 'cap', capCol: '#3C3A33', hairCol: '#5E5A55', must: true, mustCol: '#1C1512',
    top: '#5B5A4E', jacket: true, shirt: '#C9C2B0', pants: '#33302B', build: 'mid', thickBrow: true }, x)),
  driver: (x = {}) => guy(Object.assign({ skin: C.skinD, hair: 'short', hairCol: '#57524D', must: true, mustCol: '#2A221D',
    top: '#4E79A7', check: true, pants: '#3A3A40', build: 'heavy' }, x)),
  poor: (x = {}) => guy(Object.assign({ skin: C.skinP, hair: 'thin', hairCol: '#2A221D', must: true, gal: '#9A9682', stripe: true,
    build: 'slim', shoe: '#5A4632' }, x)),
  whale: (x = {}) => guy(Object.assign({ skin: C.skinS, hair: 'bald', hairCol: '#2B2320', must: true, glasses: true, chain: true,
    top: '#151821', jacket: true, shirt: '#7A2E3B', pants: '#151821', build: 'heavy', brow: 'hard', thickBrow: true }, x)),
  officer: (x = {}) => guy(Object.assign({ skin: C.skinD, hair: 'short', hairCol: '#1E1A17', top: '#2E3A4E', jacket: true, shirt: '#DCD6C8',
    pants: '#20242E', build: 'mid', stub: true }, x)),
  source: (x = {}) => lady(x),
  informant: (x = {}) => guy(Object.assign({ skin: C.skinM, hair: 'short', hairCol: '#2A221D', must: true, top: '#7A6A4F', jacket: true,
    shirt: '#D8D0BC', pants: '#3A342C', build: 'mid' }, x)),
  dealer: (x = {}) => guy(Object.assign({ skin: C.skinP, hair: 'short', hairCol: '#151110', stub: true, top: '#4B3B2E', pants: '#2B2620',
    build: 'mid', brow: 'hard', thickBrow: true }, x)),
  attendant: (x = {}) => guy(Object.assign({ skin: C.skinD, hair: 'cap', capCol: C.red, hairCol: '#2A221D', top: '#2E4E7A', pants: '#2E4E7A',
    build: 'mid' }, x)),
};
/* a woman vendor in the market (flat, anonymous) */
function vendorW(col = '#6E4A6E', scarf = '#2C2433') {
  return `<path d="M -60 0 Q -64 -70 0 -74 Q 64 -70 60 0 Z" fill="${col}"/><path d="M -38 -96 Q -40 -150 0 -152 Q 40 -150 38 -96 Q 40 -74 26 -66 L -26 -66 Q -40 -74 -38 -96 Z" fill="${scarf}"/>
    <ellipse cx="0" cy="-104" rx="22" ry="26" fill="${C.skinM}"/>`;
}
/* crouching officer silhouette (side view, facing right) */
function crouch(col = '#1A2236') {
  return `<path d="M -50 0 L -40 -70 Q -30 -120 10 -126 Q 46 -124 52 -90 L 40 -60 L 56 0 Z" fill="${col}"/><circle cx="26" cy="-150" r="28" fill="${col}"/>
    <path d="M 40 -96 L 96 -88" stroke="${col}" stroke-width="18" stroke-linecap="round"/>`;
}
const sparkle = (c = '#FFF6D8') => `<path d="M 0 -34 Q 5 -5 34 0 Q 5 5 0 34 Q -5 5 -34 0 Q -5 -5 0 -34 Z" fill="${c}"/>`;
const whaleShape = (c = C.steel) => `<path d="M -150 10 Q -140 -80 -10 -84 Q 110 -84 150 -10 L 210 -60 L 200 4 L 216 60 L 150 22 Q 110 80 -10 80 Q -140 80 -150 10 Z" fill="${c}"/>
  <path d="M -120 30 Q 0 70 120 24" stroke="${tint(c, .3)}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-90" cy="-14" r="9" fill="#0B1020"/>
  <path d="M -50 -84 q -10 -40 -30 -50 M -50 -84 q 10 -44 30 -54 M -50 -84 v -50" stroke="${C.cyan}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
/* faceless crowd figure (anonymous) */
function personFlat(col = C.steel, head = C.mist) {
  return `<circle cx="0" cy="-96" r="30" fill="${head}"/><path d="M -52 0 Q -54 -60 0 -62 Q 54 -60 52 0 Z" fill="${col}"/>`;
}
function silhouette(col = '#0E1222') {
  return `<path d="M -70 0 Q -74 -150 -60 -280 Q -54 -330 0 -334 Q 54 -330 60 -280 Q 74 -150 70 0 Z" fill="${col}"/>
    <circle cx="0" cy="-392" r="56" fill="${col}"/><path d="M -60 -404 Q -58 -470 0 -470 Q 58 -470 60 -404 L 82 -400 Q 84 -390 70 -388 L -60 -392 Z" fill="${col}"/>`;
}
function kid(col = '#3A4A68') {
  return `<circle cx="0" cy="-200" r="34" fill="${C.skinP}"/><path d="M -34 -206 Q -32 -240 0 -242 Q 32 -240 34 -206 Q 18 -224 0 -224 Q -18 -224 -34 -206 Z" fill="#221A15"/>
    <path d="M -42 0 L -44 -120 Q -40 -166 0 -166 Q 40 -166 44 -120 L 42 0 Z" fill="${col}"/>`;
}

/* ================================================================ vehicles (side views, facing right) */
function taxi(o = {}) {
  const head = (k, x, skin, hair) => `<g data-k="${k}"><circle cx="${x}" cy="-134" r="21" fill="${skin}"/><path d="M ${x - 22} -138 Q ${x - 20} -160 ${x} -160 Q ${x + 20} -160 ${x + 22} -138 Q ${x + 10} -150 ${x} -150 Q ${x - 10} -150 ${x - 22} -138 Z" fill="${hair}"/></g>`;
  const heads = (o.drv ? head('drv', 92, o.drv[0], o.drv[1]) : '') + (o.pas ? head('pas', -44, o.pas[0], o.pas[1]) : '');
  const chk = Array.from({ length: 20 }, (_, i) => `<rect x="${-238 + i * 24}" y="${i % 2 ? -88 : -100}" width="24" height="12" fill="#111"/>`).join('');
  return `<ellipse cx="0" cy="4" rx="270" ry="14" fill="#000" opacity=".35"/>
  <g data-k="body">
    <path d="M -262 -40 Q -266 -96 -228 -104 L -150 -108 Q -110 -176 -40 -180 L 70 -180 Q 120 -176 160 -112 L 238 -100 Q 268 -92 266 -40 L 266 -22 L -262 -22 Z" fill="#EDEDE6"/>
    <path d="M -124 -112 Q -96 -164 -44 -166 L 20 -166 L 20 -112 Z" fill="#2B3C55"/><path d="M 34 -166 L 66 -166 Q 108 -162 140 -112 L 34 -112 Z" fill="#2B3C55"/>
    ${heads}
    <path d="M -120 -120 L -70 -160" stroke="#fff" stroke-width="5" opacity=".25"/>
    ${chk}
    <rect x="-40" y="-204" width="70" height="26" rx="6" fill="${C.sodium}"/><rect x="-32" y="-198" width="54" height="14" rx="4" fill="#C98A1C"/>
    <rect x="240" y="-82" width="26" height="18" rx="6" fill="${C.sodium}"/><rect x="-266" y="-80" width="16" height="18" rx="5" fill="${C.red}"/>
    <path d="M -262 -40 H 266" stroke="#B9B9B0" stroke-width="5"/>
  </g>
  <path d="M -256 -50 Q -258 -92 -226 -98 L -174 -100 L -174 -50 Z" fill="#1A1C22"/>
  <g data-k="trunk"><path d="M -262 -46 Q -266 -96 -228 -104 L -170 -106 L -170 -46 Z" fill="#E2E2DA"/><path d="M -258 -74 h 70" stroke="#C4C4BA" stroke-width="4"/></g>
  <g data-k="wheelB"><circle cx="-150" cy="-22" r="40" fill="#15161A"/><circle cx="-150" cy="-22" r="20" fill="#8E949E"/><path d="M -150 -42 V -2 M -170 -22 H -130" stroke="#5D636D" stroke-width="5"/></g>
  <g data-k="wheelF"><circle cx="160" cy="-22" r="40" fill="#15161A"/><circle cx="160" cy="-22" r="20" fill="#8E949E"/><path d="M 160 -42 V -2 M 140 -22 H 180" stroke="#5D636D" stroke-width="5"/></g>
  <circle data-k="beam" cx="300" cy="-70" r="110" fill="url(#GLOW)" opacity=".8"/>`;
}
function sedan(col = '#1A1D24') {   /* the dark luxury saloon of the dealer (no brand mark) */
  return `<ellipse cx="0" cy="4" rx="290" ry="14" fill="#000" opacity=".4"/>
  <g data-k="body">
    <path d="M -282 -38 Q -286 -92 -240 -100 L -150 -106 Q -104 -170 -20 -176 L 80 -176 Q 140 -170 180 -108 L 258 -98 Q 290 -90 288 -38 L 288 -22 L -282 -22 Z" fill="${col}"/>
    <path d="M -132 -112 Q -100 -160 -24 -164 L 30 -164 L 30 -112 Z" fill="#3A4660"/><path d="M 44 -164 L 78 -164 Q 130 -160 162 -112 L 44 -112 Z" fill="#3A4660"/>
    <path d="M -282 -56 H 288" stroke="#8A93A6" stroke-width="4"/><path d="M -130 -118 L -84 -156" stroke="#fff" stroke-width="5" opacity=".18"/>
    <rect x="16" y="-86" width="30" height="7" rx="3" fill="#8A93A6"/><rect x="-110" y="-86" width="30" height="7" rx="3" fill="#8A93A6"/>
  </g>
  <path d="M -276 -52 Q -278 -88 -238 -96 L -184 -100 L -184 -52 Z" fill="#0A0B0E"/>
  <g data-k="trunk"><path d="M -282 -48 Q -286 -92 -240 -100 L -180 -104 L -180 -48 Z" fill="${tint(col, .06)}"/></g>
  <rect data-k="lightF" x="262" y="-84" width="26" height="16" rx="6" fill="#FFE9A8"/>
  <rect data-k="lightB" x="-286" y="-84" width="18" height="18" rx="5" fill="#FF7A5C"/>
  <circle data-k="flashF" cx="282" cy="-76" r="120" fill="url(#GLOW)" opacity="0"/><circle data-k="flashB" cx="-284" cy="-76" r="110" fill="url(#GLOWR)" opacity="0"/>
  <g data-k="wheelB"><circle cx="-160" cy="-22" r="42" fill="#0F1014"/><circle cx="-160" cy="-22" r="22" fill="#A7ADB8"/><circle cx="-160" cy="-22" r="8" fill="#5D636D"/></g>
  <g data-k="wheelF"><circle cx="170" cy="-22" r="42" fill="#0F1014"/><circle cx="170" cy="-22" r="22" fill="#A7ADB8"/><circle cx="170" cy="-22" r="8" fill="#5D636D"/></g>`;
}
function truck(col = '#3F6B8E') {   /* small three-quarter-ton lorry */
  return `<ellipse cx="0" cy="4" rx="300" ry="14" fill="#000" opacity=".3"/>
  <g data-k="body">
    <rect x="-300" y="-190" width="380" height="150" rx="8" fill="#6E5A44"/>
    ${[-260, -200, -140, -80, -20, 40].map(x => `<path d="M ${x} -186 V -44" stroke="#5A4836" stroke-width="5"/>`).join('')}
    <path d="M 90 -40 V -170 Q 90 -200 120 -204 L 210 -204 Q 250 -200 268 -140 L 296 -112 Q 304 -96 300 -40 Z" fill="${col}"/>
    <path d="M 120 -186 L 196 -186 Q 226 -184 240 -140 L 120 -140 Z" fill="#2B3C55"/>
    <rect x="280" y="-96" width="20" height="18" rx="5" fill="${C.sodium}"/>
  </g>
  <circle data-k="beam" cx="340" cy="-86" r="140" fill="url(#GLOW)" opacity=".9"/>
  <g data-k="wheelB"><circle cx="-200" cy="-26" r="38" fill="#15161A"/><circle cx="-200" cy="-26" r="17" fill="#8E949E"/></g>
  <g data-k="wheelF"><circle cx="200" cy="-26" r="38" fill="#15161A"/><circle cx="200" cy="-26" r="17" fill="#8E949E"/></g>`;
}

/* ================================================================ props (centred on 0,0 unless noted) */
const bag = (c = '#15171C') => `<path d="M -46 40 Q -58 -6 -30 -34 L -10 -44 L -16 -58 Q 0 -66 16 -58 L 10 -44 L 30 -34 Q 58 -6 46 40 Q 0 52 -46 40 Z" fill="${c}"/>
  <path d="M -28 -20 Q -36 6 -30 30" stroke="#fff" stroke-width="5" opacity=".12" fill="none" stroke-linecap="round"/><path d="M -12 -56 Q 0 -48 12 -56" stroke="#3A3D46" stroke-width="5" fill="none"/>`;
const brick = (c = '#8FA36A') => `<rect x="-46" y="-26" width="92" height="52" rx="10" fill="${c}"/><rect x="-46" y="-26" width="92" height="52" rx="10" fill="#fff" opacity=".18"/>
  <path d="M -46 -6 H 46 M -46 10 H 46 M -14 -26 V 26 M 18 -26 V 26" stroke="#C9C0A2" stroke-width="7" opacity=".85"/><path d="M -36 -18 L 30 -18" stroke="#fff" stroke-width="4" opacity=".45"/>`;
const sack = () => `<path d="M -58 -44 Q 0 -54 58 -44 L 62 44 Q 0 54 -62 44 Z" fill="#CDB48A"/><path d="M -56 -14 H 58 M -58 12 H 60" stroke="#A88E62" stroke-width="6"/>
  <rect x="-24" y="-30" width="48" height="22" rx="4" fill="#A88E62" opacity=".7"/>`;
const box = (c = '#B98A55') => `<rect x="-70" y="-50" width="140" height="100" rx="6" fill="${c}"/><rect x="-70" y="-50" width="140" height="22" fill="${shade(c, .12)}"/>
  <path d="M 0 -50 V 50" stroke="#D9C49A" stroke-width="14" opacity=".8"/>`;
const suitcase = () => `<rect x="-30" y="-92" width="60" height="22" rx="10" fill="none" stroke="#2A2420" stroke-width="10"/>
  <rect x="-110" y="-74" width="220" height="150" rx="16" fill="#5B3A29"/><path d="M -110 -24 H 110" stroke="#432A1D" stroke-width="6"/>
  <rect x="-80" y="-74" width="14" height="150" fill="#432A1D"/><rect x="66" y="-74" width="14" height="150" fill="#432A1D"/>`;
const cash = (n = 3) => Array.from({ length: n }, (_, i) => `<g transform="translate(${(i % 2) * 8 - 4},${-i * 14})"><rect x="-60" y="-14" width="120" height="30" rx="4" fill="#5FA77A"/>
  <rect x="-60" y="-14" width="120" height="30" rx="4" fill="none" stroke="#3C7E56" stroke-width="3"/><rect x="-14" y="-14" width="28" height="30" fill="#E8D9A8"/><circle cx="-38" cy="1" r="8" fill="#3C7E56"/></g>`).join('');
const keyFob = () => `<rect x="-36" y="-60" width="72" height="110" rx="34" fill="#1C1F27"/><rect x="-36" y="-60" width="72" height="110" rx="34" fill="none" stroke="#6D7585" stroke-width="4"/>
  <circle data-k="btn" cx="0" cy="-22" r="14" fill="#6D7585"/><circle cx="0" cy="18" r="11" fill="#4A505D"/>
  <rect x="-8" y="50" width="16" height="70" rx="6" fill="#B9C0CC"/><path d="M -8 80 h -10 M -8 98 h -14" stroke="#B9C0CC" stroke-width="8"/>`;
const warrant = () => `<rect x="-120" y="-150" width="240" height="300" rx="8" fill="${C.paper}"/>
  ${[-96, -70, -44, -18, 8, 34].map((y, i) => `<path d="M -90 ${y} H ${i % 2 ? 60 : 90}" stroke="#B9A98C" stroke-width="7" stroke-linecap="round"/>`).join('')}
  <path d="M -90 -126 H 30" stroke="#6B5B44" stroke-width="10" stroke-linecap="round"/>`;
const polaroid = (inner, w = 220, h = 190) => `<rect x="${-w / 2 - 14}" y="${-h / 2 - 14}" width="${w + 28}" height="${h + 62}" fill="#F7F3EA"/>
  <svg x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}" overflow="hidden"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#26314A"/>${inner}</svg>`;
const pin = (c = C.red) => `<circle cx="0" cy="0" r="12" fill="${c}"/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".5"/>`;
const gavel = () => `<g data-k="head"><rect x="-80" y="-140" width="160" height="60" rx="12" fill="#6B4226"/><rect x="-92" y="-146" width="22" height="72" rx="6" fill="#55331C"/><rect x="70" y="-146" width="22" height="72" rx="6" fill="#55331C"/>
  <rect x="-10" y="-80" width="20" height="170" rx="8" fill="#7A4D2C"/></g>`;
const tire = () => `<circle cx="0" cy="0" r="60" fill="#15161A"/><circle cx="0" cy="0" r="30" fill="#8E949E"/><circle cx="0" cy="0" r="10" fill="#5D636D"/>`;
const cone = () => `<path d="M -26 0 L -8 -96 L 8 -96 L 26 0 Z" fill="#F07B2A"/><path d="M -18 -40 H 18 M -12 -68 H 12" stroke="#fff" stroke-width="10"/><rect x="-34" y="-6" width="68" height="10" rx="3" fill="#C55A14"/>`;
const lampPost = (h = 520) => `<rect x="-8" y="${-h}" width="16" height="${h}" fill="#1B2033"/><path d="M 0 ${-h} Q 0 ${-h - 30} 40 ${-h - 30} L 70 ${-h - 30}" stroke="#1B2033" stroke-width="12" fill="none"/>
  <path d="M 52 ${-h - 34} h 40 l -8 18 h -24 z" fill="#2A3048"/><ellipse cx="72" cy="${-h - 14}" rx="18" ry="6" fill="${C.sodium}"/>`;
const bubble = (w = 520, h = 150, tail = 'bl') => {
  const tx = tail === 'br' ? w / 2 - 70 : -w / 2 + 70;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40" fill="${C.cream}"/><path d="M ${tx - 24} ${h / 2 - 4} L ${tx + (tail === 'br' ? 40 : -40)} ${h / 2 + 50} L ${tx + 24} ${h / 2 - 4} Z" fill="${C.cream}"/>`;
};

/* ================================================================ sets */
function sky(svg, kind = 'night') {
  S(svg, 'rect', { x: -200, y: -200, width: W + 400, height: H + 400, fill: kind === 'dawn' ? 'url(#SKYD)' : 'url(#SKYN)' });
  if (kind === 'night') { let m = ''; for (let i = 0; i < 70; i++) m += `<circle cx="${rnd(i) * W}" cy="${rnd(i + 99) * 520}" r="${1 + rnd(i + 7) * 1.8}" fill="#fff" opacity="${.2 + rnd(i + 3) * .5}"/>`; G(svg, m); }
}
/* city skyline silhouette with lit windows (deterministic) */
function skyline(seed = 1, y0 = 760, col = '#121A33', lit = C.sodium, scale = 1) {
  let m = '', x = -120;
  for (let i = 0; x < W + 140; i++) {
    const w = (90 + rnd(seed * 31 + i) * 140) * scale, h = (180 + rnd(seed * 17 + i * 3) * 300) * scale;
    m += `<rect x="${x}" y="${y0 - h}" width="${w}" height="${h + 400}" fill="${col}"/>`;
    for (let r = 0; r < h / 46 - 1; r++) for (let c = 0; c < w / 40 - 1; c++) {
      if (rnd(seed * 7 + i * 13 + r * 5 + c) > .72) m += `<rect x="${x + 16 + c * 40}" y="${y0 - h + 22 + r * 46}" width="16" height="22" fill="${lit}" opacity="${.35 + rnd(i + r + c) * .5}"/>`;
    }
    x += w + 6;
  }
  return m;
}
function ground(svg, y = 880, col = '#0F1426', line = '#1B2340') {
  G(svg, `<rect x="-200" y="${y}" width="${W + 400}" height="${H - y + 300}" fill="${col}"/><path d="M -200 ${y} H ${W + 200}" stroke="${line}" stroke-width="6"/>`);
}
/* narrow popular street at night: close walls, laundry lines, string bulbs */
function alley(svg) {
  sky(svg, 'night');
  G(svg, skyline(3, 700, '#10172C', C.sodium, .9));
  G(svg, `<path d="M 0 0 L 520 0 L 520 1080 L 0 1080 Z" fill="#1A1F33"/><path d="M 1400 0 L 1920 0 L 1920 1080 L 1400 1080 Z" fill="#1A1F33"/>
    ${[120, 330].map(y => `<rect x="120" y="${y}" width="140" height="120" rx="6" fill="#2A2F45"/><rect x="300" y="${y}" width="140" height="120" rx="6" fill="${C.sodium}" opacity=".35"/>`).join('')}
    ${[160, 380].map(y => `<rect x="1480" y="${y}" width="150" height="120" rx="6" fill="${C.sodium}" opacity=".3"/><rect x="1680" y="${y}" width="150" height="120" rx="6" fill="#2A2F45"/>`).join('')}
    <path d="M 520 300 Q 960 380 1400 300" stroke="#0B0F1D" stroke-width="4" fill="none"/>
    ${[640, 760, 900, 1040, 1180, 1300].map((x, i) => `<rect x="${x}" y="${330 + Math.sin(i) * 12}" width="${50 + (i % 3) * 20}" height="${70 + (i % 2) * 30}" fill="${['#8E5A72', '#4E79A7', '#C9C2B0', '#6E8B5A'][i % 4]}" opacity=".85"/>`).join('')}
    <path d="M 520 520 Q 960 600 1400 520" stroke="#0B0F1D" stroke-width="3" fill="none"/>
    ${[600, 720, 840, 960, 1080, 1200, 1320].map((x, i) => `<circle cx="${x}" cy="${548 + Math.sin(i * 1.3) * 10 + (x - 960) * (x - 960) * -0.00007 + 22}" r="9" fill="${C.sodium}"/><circle cx="${x}" cy="${570 + (x - 960) * (x - 960) * -0.00007}" r="28" fill="url(#GLOW)"/>`).join('')}`);
  ground(svg, 880, '#141A2C', '#232B45');
}
function office(svg, night = true) {
  G(svg, `<rect x="0" y="0" width="${W}" height="${H}" fill="#1B2236"/>
    <rect x="1180" y="150" width="520" height="400" rx="10" fill="#0B1226"/>
    <svg x="1190" y="160" width="500" height="380" viewBox="0 0 500 380"><rect width="500" height="380" fill="url(#SKYN)"/>${skyline(9, 380, '#141D3A', C.sodium, .55)}</svg>
    <path d="M 1440 150 V 550 M 1180 350 H 1700" stroke="#2C3550" stroke-width="12"/>
    <rect x="1170" y="540" width="540" height="22" rx="6" fill="#2C3550"/>
    <rect x="160" y="170" width="300" height="220" rx="8" fill="#26304A"/><rect x="180" y="190" width="260" height="180" fill="#344262"/>
    <path d="M 196 330 L 260 270 L 300 300 L 360 230 L 420 290" stroke="#8C9BB5" stroke-width="6" fill="none"/>
    <rect x="0" y="780" width="${W}" height="300" fill="#141A2B"/>`);
}
function desk(svg, x = 760, y = 790) {
  return G(svg, `<g transform="translate(${x},${y})"><rect x="-430" y="-24" width="860" height="40" rx="8" fill="#5A3D25"/><rect x="-410" y="16" width="40" height="280" fill="#4A321F"/><rect x="370" y="16" width="40" height="280" fill="#4A321F"/>
    <rect x="-300" y="-64" width="180" height="40" rx="4" fill="#D8CBB0"/><rect x="-290" y="-80" width="170" height="18" rx="3" fill="#C4B597"/>
    <path d="M 250 -24 L 268 -130 L 330 -150" stroke="#2B2F3A" stroke-width="10" fill="none"/><path d="M 300 -170 l 70 -10 l 14 40 l -66 22 z" fill="#2B2F3A"/>
    <circle cx="340" cy="-120" r="160" fill="url(#GLOW)"/></g>`);
}
function gasStation(svg) {
  sky(svg, 'night'); G(svg, skyline(5, 760, '#10172C', C.sodium, .7));
  G(svg, `<rect x="180" y="250" width="1560" height="70" rx="8" fill="#E8E4DA"/><rect x="180" y="300" width="1560" height="20" fill="${C.red}"/>
    <rect x="260" y="320" width="40" height="560" fill="#C9C4B8"/><rect x="1620" y="320" width="40" height="560" fill="#C9C4B8"/>
    ${[520, 1000, 1400].map(x => `<ellipse cx="${x}" cy="330" rx="90" ry="12" fill="#FFFDF0"/><path d="M ${x - 90} 332 L ${x - 260} 880 L ${x + 260} 880 L ${x + 90} 332 Z" fill="#FFF6D8" opacity=".07"/>`).join('')}
    <g transform="translate(1460,880)"><rect x="-60" y="-260" width="120" height="260" rx="10" fill="#E8E4DA"/><rect x="-60" y="-260" width="120" height="40" rx="10" fill="${C.red}"/>
      <rect x="-40" y="-200" width="80" height="50" rx="4" fill="#20283A"/><path d="M 60 -150 Q 110 -140 100 -60" stroke="#20283A" stroke-width="10" fill="none"/></g>`);
  ground(svg, 880, '#1C2232', '#2F3852');
}
function apartment(svg, x = 960, y = 880, lit = .35) { return G(svg, apartmentM(x, y, lit)); }
function apartmentM(x = 960, y = 880, lit = .35) {
  let m = `<rect x="${x - 330}" y="${y - 720}" width="660" height="720" fill="#3A3346"/><rect x="${x - 350}" y="${y - 740}" width="700" height="30" fill="#2C2636"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const wx = x - 270 + c * 150, wy = y - 680 + r * 150;
    m += `<rect x="${wx}" y="${wy}" width="90" height="100" rx="4" fill="${(r * 4 + c) % 5 === 1 ? C.sodium : '#1E1A28'}" opacity="${(r * 4 + c) % 5 === 1 ? lit : 1}"/><rect x="${wx - 10}" y="${wy + 100}" width="110" height="12" fill="#2C2636"/>`;
  }
  m += `<rect x="${x - 60}" y="${y - 160}" width="120" height="160" fill="#1A1622"/><rect x="${x - 70}" y="${y - 172}" width="140" height="16" fill="#2C2636"/>`;
  return m;
}
/** red yarn between two board points (drawn) */
function yarn(g, x1, y1, x2, y2, t, d = .6) {
  const n = N(G(g, `<path pathLength="1" d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + 50} ${x2} ${y2}" stroke="${C.red}" stroke-width="5" fill="none" stroke-linecap="round"/>`));
  n.draw(t, d, 'io'); return n;
}
/** pinned paper note on the case board (HTML) */
function note(html, x, y, o = {}) {
  const pinH = `<div style="position:absolute;top:-14px;left:50%;margin-left:-12px;width:24px;height:24px;border-radius:50%;background:${o.pin || C.red};box-shadow:0 3px 6px rgba(0,0,0,.45)"></div>`;
  return T(html + pinH, Object.assign({ x, y, size: 40, w: 800, c: C.night, bg: o.bgc || '#F7F3EA', pad: '12px 26px', rad: 4, shadow: false,
    css: { boxShadow: '0 10px 24px rgba(0,0,0,.4)', transform: `translate(-50%,-50%) rotate(${o.rot || 0}deg)` } }, o));
}
function hut(x, y, s = 1, col = C.wood) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M -150 0 V -230 L 0 -300 L 150 -230 V 0 Z" fill="${col}"/>
    ${[-110, -60, -10, 40, 90].map(px => `<path d="M ${px} -250 V 0" stroke="${shade(col, .25)}" stroke-width="6"/>`).join('')}
    <path d="M -170 -226 L 0 -316 L 170 -226" stroke="${shade(col, .4)}" stroke-width="18" fill="none" stroke-linecap="round"/>
    <rect x="-40" y="-150" width="80" height="150" fill="#2A1C12"/></g>`;
}
function crates(x, y, col = '#A0773F', fill = '#C95A3A') {
  return `<g transform="translate(${x},${y})"><rect x="-80" y="-70" width="160" height="70" fill="${col}"/><path d="M -80 -46 H 80 M -80 -22 H 80" stroke="${shade(col, .25)}" stroke-width="5"/>
    ${[-56, -20, 16, 52].map((cx, i) => `<circle cx="${cx}" cy="-78" r="20" fill="${fill}"/>`).join('')}</g>`;
}
function fogLayer(svg, y, o = .8) { return G(svg, `<rect x="-300" y="${y - 160}" width="${W + 600}" height="320" fill="url(#FOG)" opacity="${o}" filter="url(#SOFT)"/>`); }
/* the casino front on Pyramids Street: neon frame (the Arabic name is HTML text on top) */
function casinoFront(svg) {
  sky(svg, 'night');
  G(svg, `<path d="M 1520 760 L 1690 560 L 1860 760 Z" fill="#1B2140" opacity=".9"/><path d="M 1350 760 L 1450 640 L 1550 760 Z" fill="#1B2140" opacity=".75"/>`);
  G(svg, skyline(11, 760, '#0F1630', C.sodium, .6));
  G(svg, `<rect x="420" y="250" width="1080" height="630" fill="#1C1730"/><rect x="400" y="230" width="1120" height="36" fill="#2A2342"/>
    <rect x="520" y="300" width="880" height="170" rx="24" fill="#0B0A16"/>
    <rect data-k="neonFrame" x="540" y="318" width="840" height="134" rx="18" fill="none" stroke="${C.magenta}" stroke-width="8" filter="url(#NEON)"/>
    ${[560, 760, 1160, 1360].map(x => `<rect x="${x - 70}" y="540" width="140" height="180" rx="6" fill="${C.amber}" opacity=".28"/>`).join('')}
    <rect x="860" y="600" width="200" height="280" rx="8" fill="#0C0A14"/><path d="M 820 600 H 1100" stroke="${C.cyan}" stroke-width="6" filter="url(#NEON)"/>
    <rect x="880" y="620" width="160" height="260" fill="${C.amber}" opacity=".18"/>
    ${[460, 1460].map(x => `<g transform="translate(${x},880)"><rect x="-10" y="-300" width="20" height="300" fill="#2A2018"/><path d="M 0 -300 q -90 -10 -120 50 M 0 -300 q 90 -10 120 50 M 0 -300 q -60 -50 -110 -20 M 0 -300 q 60 -50 110 -20" stroke="#1E3B2E" stroke-width="26" fill="none" stroke-linecap="round"/></g>`).join('')}`);
  ground(svg, 880, '#12172A', '#262E4A');
  G(svg, Array.from({ length: 14 }, (_, i) => `<circle cx="${80 + i * 140}" cy="${960 + (i % 2) * 30}" r="${30 + (i % 3) * 14}" fill="${i % 3 ? C.sodium : C.red}" opacity=".14"/>`).join(''));
}
function casinoIn(svg) {
  G(svg, `<rect x="0" y="0" width="${W}" height="${H}" fill="#140F22"/>
    ${[300, 800, 1300, 1700].map(x => `<path d="M ${x} 0 L ${x - 160} 760 L ${x + 160} 760 Z" fill="${x % 2 ? C.magenta : C.cyan}" opacity=".06"/>`).join('')}
    <rect x="0" y="700" width="${W}" height="380" fill="#1D1530"/><path d="M 0 700 H ${W}" stroke="#2C2246" stroke-width="6"/>
    <rect x="1240" y="190" width="560" height="300" rx="20" fill="#221A38"/><path d="M 1260 470 H 1780" stroke="${C.magenta}" stroke-width="5" filter="url(#NEON)"/>
    ${[1300, 1420, 1540, 1660].map(x => `<circle cx="${x}" cy="230" r="14" fill="${C.sodium}"/>`).join('')}`);
}
function table(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="170" ry="36" fill="#3A2A46"/><rect x="-14" y="0" width="28" height="150" fill="#2A1F36"/><ellipse cx="0" cy="150" rx="80" ry="14" fill="#2A1F36"/>
    <rect x="-24" y="-60" width="16" height="60" rx="4" fill="#C9C2B0" opacity=".8"/><circle cx="40" cy="-18" r="16" fill="${C.amber}" opacity=".8"/><circle cx="40" cy="-30" r="70" fill="url(#GLOW)" opacity=".6"/></g>`;
}
/* cork case board */
function corkBoard(svg, x = 960, y = 520, w = 1500, h = 820) {
  return G(svg, `<g transform="translate(${x},${y})"><rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" rx="14" fill="#4A321F"/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${C.cork}"/>
    ${Array.from({ length: 140 }, (_, i) => `<circle cx="${(rnd(i * 3) - .5) * w}" cy="${(rnd(i * 5 + 1) - .5) * h}" r="${2 + rnd(i) * 3}" fill="${C.corkD}" opacity=".5"/>`).join('')}</g>`);
}
/* stylised map of Greater Cairo + the road to Alexandria (labels are HTML text) */
const MAP = { nile: 'M 980 -40 Q 940 200 1000 360 Q 1060 520 990 700 Q 930 860 960 1140',
  pts: { mohandessin: [830, 470], dokki: [900, 560], barageel: [700, 330], giza: [860, 700], haram: [640, 760], salam: [1500, 330], cairo: [1150, 560], alex: [140, 120] } };
function svgText(parent, str, x, y, o = {}) {
  const e = S(parent, 'text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', direction: o.dir || 'rtl',
    'font-family': o.font === 'taj' ? 'Tajawal' : 'Cairo', 'font-weight': o.w || 800, 'font-size': o.size || 40, fill: o.c || C.cream });
  if (o.rot) e.setAttribute('transform', `rotate(${o.rot} ${x} ${y})`); if (o.op != null) e.setAttribute('opacity', o.op);
  e.textContent = str; return e;
}
function mapBase(svg) {
  let blocks = '';
  for (let i = 0; i < 90; i++) { const w = 60 + rnd(i * 3 + 1) * 120, h = 40 + rnd(i * 5 + 2) * 80, x = rnd(i * 7 + 3) * 2000 - 60, y = rnd(i * 11 + 4) * 1160 - 60;
    if (Math.abs(x + w / 2 - 990) < 150) continue; blocks += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${i % 9 === 0 ? '#14302E' : '#132042'}"/>`; }
  const g = G(svg, `<rect x="-100" y="-100" width="${W + 200}" height="${H + 200}" fill="#0F1830"/>${blocks}
    ${Array.from({ length: 24 }, (_, i) => `<path d="M ${-100 + i * 90} -100 V ${H + 100}" stroke="#16223F" stroke-width="2"/>`).join('')}
    ${Array.from({ length: 14 }, (_, i) => `<path d="M -100 ${-100 + i * 90} H ${W + 100}" stroke="#16223F" stroke-width="2"/>`).join('')}
    <path d="${MAP.nile}" stroke="#1F4E7A" stroke-width="46" fill="none" stroke-linecap="round"/><path d="${MAP.nile}" stroke="#2D6CA6" stroke-width="14" fill="none" opacity=".6"/>
    <path d="M 140 120 Q 420 300 700 330 Q 820 360 860 470" stroke="#2A3A5E" stroke-width="12" fill="none" stroke-dasharray="26 18"/>
    <path d="M 640 760 Q 820 720 960 640 Q 1200 520 1500 330" stroke="#24345A" stroke-width="10" fill="none"/>
    <path d="M 600 880 L 640 760 L 860 700" stroke="#24345A" stroke-width="10" fill="none"/>`);
  svgText(g, 'النيل', 1052, 230, { size: 34, c: '#3D7DB8', rot: -78, op: .9 });
  return g;
}

/* ================================================================ scene kit (shared by the scene files) */
const focus = (s, px, py) => ({ s, x: -s * (px - W / 2), y: -s * (py - H / 2) });
function fadeScene(sc, tin, din, tout, dout) {
  if (din) sc.node.k(tin, { o: 0 }).k(tin + din, { o: 1 }, 'o');
  if (dout) sc.node.k(tout, { o: 1 }).k(tout + dout, { o: 0 }, 'io');
}
/** fade nodes out from whatever opacity they have at t */
const outAll = (arr, t, d = .4) => arr.forEach(n => n.k(t, { o: n.val('o', t) }).k(t + d, { o: 0 }, 'io'));
/** an animated drawing whose parts are wrapped once (no two Nodes fight over one element) */
const LIMB = { legL: 1, legR: 1, armL: 1, armR: 1 };
function actor(parent, markup, x, y, sc = 1, opt = {}) {
  const n = place(parent, markup, x, y, sc, opt); const cache = {};
  n.P = (k, o) => cache[k] || (cache[k] = NP(n.g, k, o || (LIMB[k] ? { anchor: 'center top' } : {})));
  return n;
}
/** mouth control: resting mouth per time ([t, 'N'|'S'|'O'|'F'] list) + talking intervals that flap to 'O' */
function mouthCtl(a, plan = [[0, 'N']], talks = [], open = 'O', rate = 7) {
  const rest = t => { let m = plan[0][1]; for (const [tt, nm] of plan) if (t >= tt) m = nm; return m; };
  const cur = t => { for (const [t0, t1] of talks) if (t >= t0 && t < t1) return Math.floor((t - t0) * rate) % 2 === 0 ? open : rest(t); return rest(t); };
  for (const nm of ['N', 'S', 'O', 'F']) if (part(a.g, 'mouth' + nm)) a.P('mouth' + nm).on((t, v) => { v.o = cur(t) === nm ? 1 : 0; });
}
function bgGrad(svg, top, bot, radial = false) {
  const id = uid('bg');
  const grad = radial
    ? `<radialGradient id="${id}" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></radialGradient>`
    : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>`;
  return G(svg, `<defs>${grad}</defs><rect x="-400" y="-300" width="${W + 800}" height="${H + 600}" fill="url(#${id})"/>`);
}
/** drifting dust / smoke motes */
function dust(svg, n = 26, col = C.cream, op = .18, seed = 1, rise = 1) {
  const g = S(svg, 'g'); const dots = [];
  for (let i = 0; i < n; i++) {
    const c = S(g, 'circle', { r: (1.5 + rnd(seed * 31 + i) * 3.5).toFixed(1), fill: col, opacity: (op * (.4 + rnd(i * 7 + seed) * .6)).toFixed(3) });
    dots.push({ c, x: rnd(i * 13 + seed) * W, y: rnd(i * 17 + seed * 3) * H, sp: (6 + rnd(i * 3 + seed) * 16) * rise, ph: rnd(i * 5) * 6.28 });
  }
  N(g).on(t => { for (const d of dots) { d.c.setAttribute('cx', (d.x + Math.sin(t * .3 + d.ph) * 30).toFixed(1));
    d.c.setAttribute('cy', (((d.y - t * d.sp) % H + H) % H).toFixed(1)); } });
  return g;
}
const ICON = {
  check: 'M28 62 l22 22 l44 -48', cross: 'M34 34 L86 86 M86 34 L34 86',
  clock: 'M60 16 a44 44 0 1 1 -0.1 0 z M60 60 V34 M60 60 l20 12',
  calendar: 'M22 26 h76 a8 8 0 0 1 8 8 v66 a8 8 0 0 1 -8 8 h-76 a8 8 0 0 1 -8 -8 v-66 a8 8 0 0 1 8 -8 z M14 50 h92 M40 14 v24 M80 14 v24',
  question: 'M40 44 a20 20 0 1 1 28 18 c-6 3 -8 7 -8 14 M60 94 v2', alert: 'M60 16 L108 100 H12 Z M60 46 v26 M60 86 v2',
  eye: 'M10 60 Q60 12 110 60 Q60 108 10 60 Z M60 44 a16 16 0 1 1 -0.1 0 z',
  star: 'M60 14 l13 28 l30 3 l-23 20 l7 30 l-27 -16 l-27 16 l7 -30 l-23 -20 l30 -3 z',
  shield: 'M60 12 l40 15 v30 c0 27 -17 46 -40 54 c-23 -8 -40 -27 -40 -54 v-30 z',
  gavel: 'M59 20 L76 37 L37 76 L20 59 Z M52 27 L69 44 M27 52 L44 69 M57 57 L98 98 M16 108 h52',
  search: 'M50 22 a28 28 0 1 1 -0.1 0 z M71 71 l28 28', house: 'M14 60 L60 20 L106 60 M28 50 v54 h64 v-54 M52 104 v-26 h16 v26',
  chat: 'M26 26 h68 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-38 l-20 18 v-18 h-10 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12 z',
  like: 'M24 56 h16 v46 h-16 z M40 60 l20 -36 a10 10 0 0 1 18 6 l-6 22 h28 a10 10 0 0 1 10 12 l-8 34 a10 10 0 0 1 -10 8 h-52',
  bell: 'M60 14 a6 6 0 0 1 6 6 v4 a30 30 0 0 1 24 30 v24 l12 14 h-84 l12 -14 v-24 a30 30 0 0 1 24 -30 v-4 a6 6 0 0 1 6 -6 z M48 98 a12 12 0 0 0 24 0',
  bulb: 'M60 14 a32 32 0 0 1 20 57 c-6 5 -8 10 -8 17 h-24 c0 -7 -2 -12 -8 -17 a32 32 0 0 1 20 -57 z M48 96 h24 M50 106 h20',
  pin: 'M60 108 C40 80 26 64 26 46 a34 34 0 0 1 68 0 c0 18 -14 34 -34 62 z M60 34 a12 12 0 1 1 -0.1 0 z',
  key: 'M40 60 a22 22 0 1 1 -0.1 0 z M62 60 h46 M92 60 v16 M104 60 v12',
  money: 'M14 34 h92 v52 h-92 z M60 46 a14 14 0 1 1 -0.1 0 z M28 46 v28 M92 46 v28',
  car: 'M14 84 v-20 l16 -26 h60 l16 26 v20 z M14 64 h92 M30 92 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M70 92 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0',
  cuffs: 'M36 70 a22 22 0 1 1 -0.1 0 z M84 70 a22 22 0 1 1 -0.1 0 z M46 50 q14 -22 28 0',
  group: 'M42 34 a14 14 0 1 1 -0.1 0 z M80 34 a14 14 0 1 1 -0.1 0 z M14 96 q0 -30 28 -30 q28 0 28 30 M58 70 q8 -4 22 -4 q26 0 26 30',
  moon: 'M80 20 a42 42 0 1 0 22 62 a34 34 0 1 1 -22 -62 z', lock: 'M30 56 h60 a8 8 0 0 1 8 8 v36 a8 8 0 0 1 -8 8 h-60 a8 8 0 0 1 -8 -8 v-36 a8 8 0 0 1 8 -8 z M40 56 v-14 a20 20 0 0 1 40 0 v14 M60 76 v12',
  scale: 'M60 18 V100 M38 100 H82 M18 34 H102 M18 34 L6 66 H30 Z M102 34 L90 66 H114 Z',
  crown: 'M16 90 L24 36 L46 60 L60 28 L74 60 L96 36 L104 90 Z M16 104 h88',
  hourglass: 'M34 14 h52 M34 106 h52 M40 14 c0 30 40 30 40 46 c0 16 -40 16 -40 46 M80 14 c0 30 -40 30 -40 46 c0 16 40 16 40 46',
  knight: 'M36 106 h52 v-12 h-8 l-4 -24 c12 -8 16 -22 10 -38 c-6 -14 -20 -20 -32 -18 l-8 -8 l-4 12 c-10 6 -16 16 -18 28 l12 4 l12 -8 c4 8 -2 16 -8 24 l-6 26 h-6 z',
  bank: 'M14 104 h92 M24 104 V54 M48 104 V54 M72 104 V54 M96 104 V54 M12 54 h96 L60 18 Z',
  phone: 'M42 12 h36 a10 10 0 0 1 10 10 v76 a10 10 0 0 1 -10 10 h-36 a10 10 0 0 1 -10 -10 v-76 a10 10 0 0 1 10 -10 z M52 94 h16',
  mic: 'M60 14 a14 14 0 0 1 14 14 v30 a14 14 0 0 1 -28 0 v-30 a14 14 0 0 1 14 -14 z M32 56 a28 28 0 0 0 56 0 M60 84 v20 M44 104 h32',
  sub: 'M14 28 h92 a10 10 0 0 1 10 10 v44 a10 10 0 0 1 -10 10 h-92 a10 10 0 0 1 -10 -10 v-44 a10 10 0 0 1 10 -10 z M48 44 v32 l28 -16 z',
};
function icon(name, col = C.cream, sw = 7, badge = null) {
  const b = badge ? `<circle cx="60" cy="60" r="${badge.r || 74}" fill="${badge.fill}" ${badge.stroke ? `stroke="${badge.stroke}" stroke-width="5"` : ''}/>` : '';
  return `${b}<path pathLength="1" d="${ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function Icon(parent, name, x, y, size = 120, col = C.cream, badge = null, sw = 7) {
  return place(parent, `<g transform="translate(-60,-60)">${icon(name, col, sw, badge)}</g>`, x, y, size / 120);
}
const svgI = (name, col, size, sw = 8) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 120 120" style="flex:none;display:block"><path d="${ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function crossAt(parent, x, y, size, t, col = C.red, sw = 12) { const n = Icon(parent, 'cross', x, y, size, col, null, sw); n.draw(t, .3, 'o'); sfx('swipe', t, .45); return n; }
function checkAt(parent, x, y, size, t, col = C.green, sw = 12) { const n = Icon(parent, 'check', x, y, size, col, null, sw); n.draw(t, .35, 'o'); sfx('ding', t, .45); return n; }
const pill = (txt, col, o = {}) => T(txt, Object.assign({ size: 40, w: 800, c: C.night, bg: col, pad: '8px 28px', rad: 40, shadow: '0 8px 24px rgba(0,0,0,.35)' }, o));
/** HTML speech bubble. tail: 'c' | 'r' | 'l' | 'think' | 'none' */
function say(html, x, y, o = {}) {
  const bg = o.bg || C.cream, side = o.tail || 'c';
  const pos = side === 'r' ? 'right:52px' : side === 'l' ? 'left:52px' : 'left:50%;margin-left:-20px';
  const tail = side === 'none' ? '' : side === 'think'
    ? `<div style="position:absolute;bottom:-34px;right:70px;width:26px;height:26px;border-radius:50%;background:${bg}"></div><div style="position:absolute;bottom:-62px;right:46px;width:15px;height:15px;border-radius:50%;background:${bg}"></div>`
    : `<div style="position:absolute;bottom:-30px;${pos};width:0;height:0;border-left:20px solid transparent;border-right:20px solid transparent;border-top:32px solid ${bg}"></div>`;
  const opt = Object.assign({ x, y, size: 44, w: 800, c: C.night, bg, pad: '16px 36px', rad: 34, shadow: false,
    css: { boxShadow: '0 18px 44px rgba(0,0,0,.45)' } }, o); delete opt.tail;
  return T(html + tail, opt);
}
/** big chapter title in the centre that flies up into a header chip */
function chapter(txt, t, tChip, y = 470, col = C.amber) {
  const big = T(txt, { y, size: 120, w: 900, c: col, shadow: '0 14px 44px rgba(0,0,0,.6)' });
  big.blurIn(t, .55, 16).k(tChip - .05, { o: 1, y: 0, s: 1 }).k(tChip + .4, { o: 0, y: 84 - y, s: .26 }, 'io');
  const chip = T(txt, { y: 84, size: 32, w: 800, c: C.night, bg: col, pad: '6px 28px', rad: 40, shadow: '0 8px 24px rgba(0,0,0,.35)' });
  chip.k(0, { o: 0 }).k(tChip + .2, { o: 0, s: .7 }).k(tChip + .5, { o: 1, s: 1 }, 'back');
  sfx('hit', t, .5); sfx('whoosh', tChip, .45); return chip;
}
/** rubber stamp (HTML) slammed on at t */
function stamp(txt, x, y, t, col = C.red, rot = -8, size = 64) {
  const n = T(txt, { x, y, size, w: 900, c: col, shadow: false, pad: '6px 30px', rad: 12, border: `7px solid ${col}`,
    css: { transform: `translate(-50%,-50%) rotate(${rot}deg)`, background: 'rgba(0,0,0,0)', letterSpacing: '1px' } });
  n.k(t, { o: 0, s: 2.4 }).k(t + .14, { o: 1, s: .94 }, 'i').k(t + .3, { s: 1 }, 'o'); sfx('stamp', t + .1, .8); return n;
}
/** text revealed by a right-to-left wipe (typewriter feel) */
function TW(str, o, t, d = .45, dir = 'rtl') {
  const n = T(`<span class="wp" style="display:inline-block">${str}</span>`, o); N(n.inner.querySelector('.wp')).wipe(t, d, dir, 'o'); return n;
}
/** subtitle-like caption band at the bottom (for quoted lines) */
function quote(html, t, tOut, o = {}) {
  const n = T(html, Object.assign({ y: 960, size: 46, w: 800, c: C.cream, bg: 'rgba(8,11,22,.78)', pad: '12px 40px', rad: 18, shadow: false,
    border: `2px solid ${o.bc || 'rgba(242,163,58,.55)'}` }, o));
  n.up(t, .45, 18); if (tOut) n.k(tOut, { o: 1 }).k(tOut + .35, { o: 0 }); return n;
}
/** walk cycle: swing legs/arms of an actor between t0 and t1 */
function walk(a, t0, t1, rate = 2.2, amp = 16) {
  const on = t => t >= t0 && t <= t1, ph = t => Math.sin((t - t0) * rate * 2 * Math.PI);
  a.P('legL').on((t, v) => { if (on(t)) v.r += ph(t) * amp; }); a.P('legR').on((t, v) => { if (on(t)) v.r -= ph(t) * amp; });
  a.P('armL').on((t, v) => { if (on(t)) v.r -= ph(t) * amp * .8; }); a.P('armR').on((t, v) => { if (on(t)) v.r += ph(t) * amp * .8; });
  a.on((t, v) => { if (on(t)) v.y -= Math.abs(ph(t)) * 6; });
}
/** fixed overlay (not moved by the scene camera) */
function hud(sc) { if (sc._hud) return sc._hud; const d = document.createElement('div'); d.className = 'textlayer'; sc.root.appendChild(d); sc._hud = d; return d; }
function hudSvg(sc) { if (sc._hsvg) return sc._hsvg; const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  s.setAttribute('width', W); s.setAttribute('height', H); s.classList.add('layer'); sc.root.appendChild(s); sc._hsvg = s; return s; }
/** a sub-composition (svg group + its own text div) shown between t0 and t1 */
function lay(sc, t0, t1, fin = .35, fout = .35) {
  (window.LAYERS = window.LAYERS || []).push({ id: sc.id, t0: t0 == null ? sc.t0 : t0, t1: t1 == null ? sc.t1 : t1 }); // the shot list
  const g = S(sc.svg, 'g'); const d = document.createElement('div'); d.className = 'textlayer'; sc.text.appendChild(d);
  const n = N(g), nt = N(d);
  // text sits above every SVG layer, so it starts leaving a little earlier (the next layer's art covers this one's art)
  for (const x of [n, nt]) { const lead = x === nt ? fout * .6 : 0;
    if (t0 != null) x.k(t0 - fin, { o: 0 }).k(t0, { o: 1 }, 'o'); if (t1 != null) x.k(t1 - lead, { o: 1 }).k(t1 + fout - lead, { o: 0 }, 'io'); }
  return { g, d, n, nt };
}
/** a screen flash (white or tinted) on the fixed overlay */
function flash(sc, t, col = '#FFF6E0', peak = .85, d = .45) {
  const r = N(S(hudSvg(sc), 'rect', { x: 0, y: 0, width: W, height: H, fill: col }));
  r.k(0, { o: 0 }).k(t - .02, { o: 0 }).k(t + .05, { o: peak }, 'o').k(t + d, { o: 0 }, 'io'); return r;
}
/** a new scene with the shared defs and a fade-in */
function scene(id, t0, END, fin = .4) { const sc = new Scene(id, t0, END); defsCommon(sc.svg); if (fin) sc.node.k(t0, { o: 0 }).k(t0 + fin, { o: 1 }, 'o'); return sc; }
/** rotate the wheels of a vehicle node while it moves (x track in px) */
function wheels(a, r = 40) {
  for (const k of ['wheelB', 'wheelF']) if (part(a.g, k)) a.P(k).on((t, v) => { v.r += (a.val('x', t) / (2 * Math.PI * r)) * 360; });
}
