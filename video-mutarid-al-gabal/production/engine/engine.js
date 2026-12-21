/* ============================================================================
   Motion engine — deterministic, time-driven 2D motion graphics.
   Every visual property is a function of the global time t (seconds), so any
   frame can be rendered in any order (parallel rendering, exact sync).
   ========================================================================== */
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const W = 1920, H = 1080, FPS = 30;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- easing curves (Ease In / Ease Out / Overshoot / Bounce ...) ---------- */
const Ease = {
  lin: t => t,
  io: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),      // cubic in-out
  sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  o: t => 1 - Math.pow(1 - t, 3),                                            // ease out
  o5: t => 1 - Math.pow(1 - t, 5),                                           // strong ease out
  i: t => t * t * t,                                                         // ease in
  back: t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },  // overshoot
  soft: t => { const c1 = 1.1, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  elastic: t => (t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1),
  bounce: t => { const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
  hold: t => (t < 1 ? 0 : 1),
};

/* ---------- colour helpers ---------- */
function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mixColor(a, b, f) { const A = hex2rgb(a), B = hex2rgb(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], f)).toString(16).padStart(2, '0')).join(''); }

/* ---------- deterministic pseudo-random ---------- */
function rnd(seed) { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

/* ---------- timeline cues: find the moment a word is spoken ---------- */
// dialect-tolerant: the word times come from speech-to-text, which spells Egyptian words its own way (ضابط/ظابط ...)
const normAr = s => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
  .replace(/ض/g, 'ظ').replace(/ذ/g, 'د')
  .replace(/[^\u0621-\u064A0-9a-z ]/gi, '').trim();
const CUE_LOG = [];
function seg(id) { return TIMELINE.segments.find(s => s.id === id); }
/** absolute time of the n-th word in segment `id` that contains `key` (multi-word keys allowed). */
function cue(id, key, nth = 1, field = 't0') {
  const s = seg(id); const parts = key.split(' ').map(normAr);
  let hit = 0;
  for (let i = 0; i + parts.length <= s.words.length; i++) {
    let ok = true;
    for (let j = 0; j < parts.length; j++) if (!normAr(s.words[i + j].w).includes(parts[j])) { ok = false; break; }
    if (ok && ++hit === nth) return field === 't1' ? s.words[i + parts.length - 1].t1 : s.words[i].t0;
  }
  CUE_LOG.push(`MISSING cue ${id} "${key}" #${nth}`);
  return s.start + 1;
}

/* ---------- Node: one animated element (SVG or HTML) ---------- */
let CURRENT_SCENE = null;
const BASE = { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, o: 1 };
class Node {
  constructor(el, opt = {}) {
    this.el = el; this.svg = el instanceof SVGElement; this.tracks = {}; this.fns = [];
    this.base = Object.assign({}, BASE, opt.base || {});
    if (opt.origin) { if (this.svg) el.style.transformBox = 'view-box'; el.style.transformOrigin = `${opt.origin[0]}px ${opt.origin[1]}px`; }
    else if (this.svg) { el.style.transformBox = 'fill-box'; el.style.transformOrigin = opt.anchor || 'center'; }
    this.scene = opt.scene || CURRENT_SCENE;
    if (this.scene) this.scene.nodes.push(this); else GLOBAL_NODES.push(this);
  }
  /** keyframe: values of props at time t; `ease` shapes the motion arriving at this key */
  k(t, props, ease = 'io') { for (const p in props) { const tr = (this.tracks[p] = this.tracks[p] || []); tr.push({ t, v: props[p], e: ease }); tr.sorted = false; } return this; }
  /** tween from -> to between t0 and t0+d */
  tw(t0, d, from, to, ease = 'io') { this.k(t0, from, 'io'); this.k(t0 + d, to, ease); return this; }
  on(fn) { this.fns.push(fn); return this; }
  val(p, t) {
    const tr = this.tracks[p]; if (!tr) return this.base[p];
    if (!tr.sorted) { tr.sort((a, b) => a.t - b.t); tr.sorted = true; }
    if (t <= tr[0].t) return tr[0].v;
    const last = tr[tr.length - 1]; if (t >= last.t) return last.v;
    let i = 1; while (tr[i].t < t) i++;
    const a = tr[i - 1], b = tr[i]; const u = clamp((t - a.t) / Math.max(1e-6, b.t - a.t));
    const f = (Ease[b.e] || Ease.io)(u);
    if (typeof a.v === 'string') return f < 1 ? mixColor(a.v, b.v, clamp(f)) : b.v;
    return lerp(a.v, b.v, f);
  }
  apply(t) {
    const v = {}; for (const p of ['x', 'y', 's', 'sx', 'sy', 'r', 'o']) v[p] = this.val(p, t);
    for (const p in this.tracks) if (!(p in v)) v[p] = this.val(p, t);
    for (const fn of this.fns) fn(t, v, this);
    const st = this.el.style;
    st.transform = `translate(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px) rotate(${v.r.toFixed(3)}deg) scale(${(v.s * v.sx).toFixed(4)},${(v.s * v.sy).toFixed(4)})`;
    st.opacity = clamp(v.o); st.visibility = v.o <= .002 ? 'hidden' : 'visible';
    if ('blur' in v) st.filter = v.blur > .05 ? `blur(${v.blur.toFixed(2)}px)` : 'none';
    if ('draw' in v) this._dash(v.draw);
    if ('wipe' in v) st.clipPath = wipeClip(this.wipeDir || 'rtl', v.wipe);
    if ('circ' in v) st.clipPath = `circle(${v.circ.toFixed(2)}% at ${this.circAt || '50% 50%'})`;
    if ('fill' in v) this.el.setAttribute('fill', v.fill);
    if ('col' in v) st.color = v.col;
    if ('num' in v) this.el.querySelector('.num').textContent = toAr(Math.round(v.num)) + (this.numSuffix || '');
  }
  _dash(d) {
    const els = this._dashEls || (this._dashEls = this.el.matches('[pathLength]') ? [this.el] : [...this.el.querySelectorAll('[pathLength]')]);
    for (const e of els) { e.style.strokeDasharray = '1 1'; e.style.strokeDashoffset = (1 - clamp(d)).toFixed(4); }
  }
  /* ---- entrance / exit helpers ---- */
  pop(t, d = .5, from = .2) { return this.k(t, { o: 0, s: from }, 'io').k(t + d * .45, { o: 1 }, 'o').k(t + d, { s: 1 }, 'back'); }
  popOut(t, d = .35) { return this.k(t, { o: 1, s: 1 }).k(t + d, { o: 0, s: .6 }, 'i'); }
  fadeIn(t, d = .6) { return this.k(t, { o: 0 }).k(t + d, { o: 1 }, 'o'); }
  fadeOut(t, d = .6) { return this.k(t, { o: 1 }).k(t + d, { o: 0 }, 'io'); }
  up(t, d = .7, dy = 40) { return this.k(t, { o: 0, y: dy }).k(t + d * .6, { o: 1 }, 'o').k(t + d, { y: 0 }, 'o5'); }
  slide(t, d = .8, dx = 0, dy = 0, ease = 'o5') { return this.k(t, { o: 0, x: dx, y: dy }).k(t + d * .5, { o: 1 }, 'o').k(t + d, { x: 0, y: 0 }, ease); }
  draw(t, d = 1, ease = 'io') { return this.k(t, { draw: 0, o: 0 }).k(t + .05, { o: 1 }, 'lin').k(t + d, { draw: 1 }, ease); }
  wipe(t, d = .8, dir = 'rtl', ease = 'io') { this.wipeDir = dir; return this.k(t, { wipe: 0, o: 1 }).k(t + d, { wipe: 1 }, ease); }
  unwipe(t, d = .6, dir = 'ltr') { this.wipeDir = dir; return this.k(t, { wipe: 1 }).k(t + d, { wipe: 0 }, 'io'); }
  blurIn(t, d = .8, b = 18) { return this.k(t, { o: 0, blur: b, s: 1.08 }).k(t + d, { o: 1, blur: 0, s: 1 }, 'o'); }
  shake(t, d = .5, amp = 10, freq = 28) { const t0 = t; return this.on((tt, v) => { if (tt >= t0 && tt <= t0 + d) { const k = 1 - (tt - t0) / d; v.x += Math.sin(tt * freq) * amp * k; v.r += Math.sin(tt * freq * 1.3) * amp * .15 * k; } }); }
  float(amp = 8, period = 3.2, phase = 0, rot = 0) { return this.on((tt, v) => { v.y += Math.sin((tt / period + phase) * 2 * Math.PI) * amp; v.r += Math.sin((tt / period + phase + .25) * 2 * Math.PI) * rot; }); }
  breathe(amp = .012, period = 3.6, phase = 0) { return this.on((tt, v) => { v.sy *= 1 + Math.sin((tt / period + phase) * 2 * Math.PI) * amp; }); }
  pulse(t0, t1, amp = .06, period = .9) { return this.on((tt, v) => { if (tt >= t0 && tt <= t1) v.s *= 1 + Math.sin((tt - t0) / period * 2 * Math.PI) * amp; }); }
  /* eye blink: squash Y at given times (plus an automatic idle blink every ~4s) */
  blinks(extra = [], every = 4.1, offset = 0) {
    return this.on((tt, v) => {
      const cycle = (tt + offset) % every; let k = 1;
      if (cycle < .14) k = Math.abs(Math.cos(cycle / .14 * Math.PI));
      for (const b of extra) if (tt >= b && tt < b + .14) k = Math.abs(Math.cos((tt - b) / .14 * Math.PI));
      v.sy *= Math.max(.08, k);
    });
  }
}
const GLOBAL_NODES = [];
function wipeClip(dir, p) {
  const q = ((1 - clamp(p)) * 100).toFixed(2) + '%';
  return dir === 'rtl' ? `inset(0 0 0 ${q})` : dir === 'ltr' ? `inset(0 ${q} 0 0)` : dir === 'up' ? `inset(${q} 0 0 0)` : `inset(0 0 ${q} 0)`;
}
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toAr = n => String(n).replace(/[0-9]/g, d => AR_DIGITS[d]);

/* ---------- Scenes: a layer stack with its own camera ---------- */
const SCENES = [];
class Scene {
  constructor(id, t0, t1, opt = {}) {
    this.id = id; this.t0 = t0; this.t1 = t1; this.nodes = []; this.z = opt.z || SCENES.length;
    this.root = document.createElement('div'); this.root.className = 'scene'; this.root.style.zIndex = this.z;
    this.root.style.background = opt.bg || 'transparent';
    this.cam = document.createElement('div'); this.cam.className = 'cam'; this.root.appendChild(this.cam);
    this.svg = document.createElementNS(NS, 'svg'); this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.svg.setAttribute('width', W); this.svg.setAttribute('height', H); this.svg.classList.add('layer');
    this.cam.appendChild(this.svg);
    this.text = document.createElement('div'); this.text.className = 'textlayer'; this.cam.appendChild(this.text);
    document.getElementById('stage').appendChild(this.root);
    CURRENT_SCENE = this;
    this.node = new Node(this.root, { scene: this });       // scene-level fades / masks
    this.camera = new Node(this.cam, { scene: this, origin: [W / 2, H / 2] });
    SCENES.push(this);
  }
  /** extra SVG layer above the text layer */
  topLayer() { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', `0 0 ${W} ${H}`);
    s.setAttribute('width', W); s.setAttribute('height', H); s.classList.add('layer'); this.cam.appendChild(s); return s; }
  active(t) { return t >= this.t0 - .02 && t <= this.t1 + .02; }
}

/* ---------- DOM builders ---------- */
function S(parent, tag, attrs = {}) { const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
/** group from SVG markup (template string) */
function G(parent, markup, attrs = {}) { const g = S(parent, 'g', attrs); g.innerHTML = markup; return g; }
/** wrap an element (or a [data-k] child of a group) as an animated Node */
function N(el, opt = {}) { return new Node(el, opt); }
function part(g, k) { return g.querySelector(`[data-k="${k}"]`); }
function NP(g, k, opt = {}) { const e = part(g, k); if (!e) throw new Error('missing part ' + k); return new Node(e, opt); }
/** a group positioned at (x,y) with scale — the outer <g> carries a static transform, the
    returned Node animates an inner <g> so keyframes are offsets from that placement. */
function place(parent, markup, x, y, sc = 1, opt = {}) {
  const outer = S(parent, 'g', { transform: `translate(${x},${y}) scale(${sc})` });
  const inner = S(outer, 'g'); inner.innerHTML = markup;
  const n = new Node(inner, opt); n.g = inner; n.outer = outer; return n;
}

/* ---------- Arabic text (HTML layer, shaped by the browser) ---------- */
/** opts: x,y,size,w(weight),c(color),font,anchor('c'|'r'|'l'),lh,maxw,ls,shadow,bg,pad,rad,stroke,parent */
function T(str, o = {}) {
  const wrap = document.createElement('div'); wrap.className = 'tw';
  wrap.style.left = (o.x ?? W / 2) + 'px'; wrap.style.top = (o.y ?? H / 2) + 'px';
  const inner = document.createElement('div'); inner.className = 'ti'; inner.dir = 'rtl';
  const a = o.anchor || 'c';
  inner.style.transform = a === 'c' ? 'translate(-50%,-50%)' : a === 'r' ? 'translate(-100%,-50%)' : 'translate(0,-50%)';
  const st = inner.style;
  st.fontFamily = o.font === 'taj' ? "'Tajawal'" : "'Cairo'";
  st.fontSize = (o.size || 56) + 'px'; st.fontWeight = o.w || 800; st.color = o.c || C.cream;
  st.lineHeight = o.lh || 1.35; st.letterSpacing = (o.ls || 0) + 'px';
  if (o.maxw) { st.whiteSpace = 'normal'; st.width = o.maxw + 'px'; st.textAlign = o.align || 'center'; }
  if (o.shadow !== false) st.textShadow = o.shadow || '0 6px 24px rgba(0,0,0,.35)';
  if (o.bg) { st.background = o.bg; st.padding = o.pad || '14px 34px'; st.borderRadius = (o.rad ?? 22) + 'px'; }
  if (o.border) st.border = o.border;
  if (o.stroke) st.webkitTextStroke = o.stroke;
  if (o.css) Object.assign(st, o.css);
  inner.innerHTML = str; wrap.appendChild(inner);
  (o.parent || CURRENT_SCENE.text).appendChild(wrap);
  const n = new Node(wrap); n.inner = inner; return n;
}
/** kinetic typography: words pop in one by one (RTL order), returns array of word nodes */
function Words(str, o = {}, t0 = 0, stagger = .12, kind = 'up') {
  const box = T('', o); const nodes = [];
  box.inner.style.display = 'flex'; box.inner.style.gap = (o.gap ?? .28) + 'em'; box.inner.style.flexWrap = o.maxw ? 'wrap' : 'nowrap';
  box.inner.style.justifyContent = 'center';
  str.split(/\s+(?![^<]*>)/).forEach((w, i) => {
    const sp = document.createElement('span'); sp.style.display = 'inline-block'; sp.innerHTML = w; box.inner.appendChild(sp);
    const n = new Node(sp); const ti = Array.isArray(stagger) ? stagger[i] : t0 + i * stagger;
    if (kind === 'up') n.up(ti, .55, 46); else if (kind === 'pop') n.pop(ti, .5, .3); else if (kind === 'blur') n.blurIn(ti, .6, 14); else n.fadeIn(ti, .5);
    nodes.push(n);
  });
  box.words = nodes; return box;
}

/* ---------- sound-effect cue sheet (mixed later in Python) ---------- */
const SFX = [];
function sfx(name, t, gain = 1, opt = {}) { SFX.push(Object.assign({ name, t: +t.toFixed(3), gain }, opt)); }

/* ---------- master render ---------- */
let GRAIN = null;
function renderAt(t) {
  for (const sc of SCENES) {
    const on = sc.active(t);
    if (on !== sc._on) { sc.root.style.display = on ? 'block' : 'none'; sc._on = on; }
    if (on) for (const n of sc.nodes) n.apply(t);
  }
  for (const n of GLOBAL_NODES) n.apply(t);
  // the grain moves every third frame (10 fps): still reads as film grain, and a frame that repeats
  // the last one's grain costs the encoder almost nothing (bright scenes were 3x the bitrate)
  if (GRAIN) { const f = Math.floor(t * FPS / 3); GRAIN.style.backgroundPosition = `${Math.floor(rnd(f) * 400)}px ${Math.floor(rnd(f + 7) * 400)}px`; }
}
