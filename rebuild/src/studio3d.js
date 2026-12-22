// The bottle and box studio. Everything is modelled from parameters, so any
// combination of form, glass, cap, label and carton is a real object.
import * as T from 'three';

export const SHAPES = [['slab', 'Slab'], ['cube', 'Block'], ['column', 'Column'], ['disc', 'Disc'], ['arch', 'Arch'], ['orb', 'Orb'], ['facet', 'Facet'], ['flute', 'Flute'], ['pebble', 'Pebble'], ['shoulder', 'Flask']];
export const CAPS = [['cylinder', 'Cylinder'], ['block', 'Block'], ['sphere', 'Sphere'], ['dome', 'Dome'], ['coin', 'Coin'], ['tower', 'Tower'], ['stone', 'Stone'], ['ribbed', 'Ribbed']];
export const CAP_MATS = [['steel', 'Steel', '#c9ccd0'], ['gold', 'Gold', '#d8b26a'], ['black', 'Black', '#17171a'], ['white', 'White', '#f4f3f0'], ['ash', 'Ash', '#d9b98c'], ['walnut', 'Walnut', '#6d4630'], ['marble', 'Marble', '#e9e7e3'], ['match', 'Match glass', null]];
export const FONTS = [['Jost', 'Futura', 500], ['Bodoni Moda', 'Bodoni', 500], ['Italiana', 'Roman', 400], ['Instrument Sans', 'Grotesk', 500], ['Syncopate', 'Wide', 400], ['Pinyon Script', 'Script', 400]];
export const LABELS = [['print', 'Printed'], ['paper', 'Paper'], ['plate', 'Metal'], ['none', 'Bare']];
export const LAYOUTS = [['centre', 'Center'], ['corner', 'Corner'], ['big', 'Oversize'], ['side', 'Vertical'], ['mono', 'Initial']];
export const PATTERNS = [['plain', 'Plain'], ['frame', 'Frame'], ['split', 'Split'], ['stripe', 'Stripe'], ['arc', 'Arc'], ['check', 'Check'], ['photo', 'Material']];

const PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sp = (c, n) => Math.sign(c) * Math.abs(c) ** n;
const lum = h => { const c = parseInt(h.slice(1), 16); return (.299 * (c >> 16) + .587 * ((c >> 8) & 255) + .114 * (c & 255)) / 255; };
export const inkOn = h => (lum(h) > .55 ? '#141414' : '#ffffff');

// ---- Forms -------------------------------------------------------------
// foot(angle) -> [x, z] outline on the table; prof(v) -> [scale, y01] from base to shoulder.
function form(d) {
  const h = 1.05 + d.height * 1.15, sq = 1.12 - d.height * .28;
  const soft = (r, top = r) => v => { // straight wall with rounded base and shoulder
    const a = .16, b = .84; if (v < a) { const t = v / a * PI / 2; return [1 - r * (1 - Math.sin(t)), r * h * 0 + (1 - Math.cos(t)) * r / h * .55]; }
    if (v > b) { const t = (v - b) / (1 - b) * PI / 2; return [1 - top * (1 - Math.cos(t)), 1 - (1 - Math.sin(t)) * top / h * .55]; }
    const y0 = r / h * .55, y1 = 1 - top / h * .55; return [1, y0 + (y1 - y0) * (v - a) / (b - a)];
  };
  const superE = (w, dp, n) => a => [w * sp(Math.sin(a), 2 / n), dp * sp(Math.cos(a), 2 / n)];
  switch (d.shape) {
    case 'cube': return { k: 'loft', h: h * .82, foot: superE(.56 * sq, .5 * sq, 9), prof: soft(.12) , flat: 1 };
    case 'column': return { k: 'loft', h: h * 1.08, foot: superE(.43 * sq, .43 * sq, 2), prof: soft(.14) };
    case 'orb': return { k: 'loft', h: h * .86, foot: superE(.66 * sq, .66 * sq, 2), prof: v => { const t = -PI / 2 + .42 + v * (PI - .42 - .3); return [Math.cos(t), (Math.sin(t) - Math.sin(-PI / 2 + .42)) / (Math.sin(PI / 2 - .3) - Math.sin(-PI / 2 + .42))]; } };
    case 'facet': return { k: 'loft', h, seg: 8, foot: a => { const s = PI / 4, q = ((a + s / 2) % s + s) % s - s / 2, r = .56 * sq * Math.cos(s / 2) / Math.cos(q); return [r * Math.sin(a), r * Math.cos(a)]; }, prof: v => (v < .06 ? [.93 + v / .06 * .07, v * .7] : v > .82 ? [1 - (v - .82) / .18 * .42, .86 + (v - .82) / .18 * .14] : [1, .042 + (v - .06) / .76 * .818]), hard: 1 };
    case 'flute': return { k: 'loft', h: h * 1.02, foot: a => { const r = .5 * sq * (1 - .055 * Math.abs(Math.sin(a * 9)) ** .8); return [r * Math.sin(a) * 1.12, r * Math.cos(a) * .86]; }, plain: a => [.5 * sq * 1.12 * Math.sin(a), .5 * sq * .86 * Math.cos(a)], prof: soft(.12), fine: 1 };
    case 'pebble': return { k: 'loft', h: h * .78, foot: superE(.74 * sq, .4 * sq, 2.5), prof: v => { const t = -PI / 2 + .5 + v * (PI - .5 - .34), c = Math.cos(t), s = Math.sin(t); return [Math.abs(c) ** .62, (sp(s, .85) - sp(Math.sin(-PI / 2 + .5), .85)) / (sp(Math.sin(PI / 2 - .34), .85) - sp(Math.sin(-PI / 2 + .5), .85))]; } };
    case 'shoulder': return { k: 'loft', h: h * 1.02, foot: superE(.5 * sq, .5 * sq, 2), prof: v => { if (v < .1) { const t = v / .1 * PI / 2; return [1 - .1 * (1 - Math.sin(t)), (1 - Math.cos(t)) * .04]; } if (v < .62) return [1, .04 + (v - .1) / .52 * .62]; const t = (v - .62) / .38; return [1 - .58 * (t * t * (3 - 2 * t)), .66 + .34 * Math.sin(t * PI / 2) ** 1.1]; } };
    case 'disc': return { k: 'slice', h: h * .84, depth: .3, bevel: .07, sil: hh => { const r = hh / 2, p = [], c = .62; for (let i = 0; i <= 72; i++) { const a = -PI / 2 + c + (2 * PI - 2 * c) * i / 72; p.push([Math.cos(a) * r * 1.08, r + Math.sin(a) * r]); } const y0 = p[0][1]; return p.map(([x, y]) => [x, (y - y0) * hh / (hh - y0)]); } };
    case 'arch': return { k: 'slice', h: h * 1.02, depth: .34, bevel: .05, sil: hh => { const r = .5 * sq, p = [[-r, 0], [r, 0]]; for (let i = 0; i <= 40; i++) { const a = PI * i / 40; p.push([Math.cos(a) * r, hh - r + Math.sin(a) * r]); } return p; } };
    default: return { k: 'loft', h, foot: superE(.6 * sq, .27 * sq + .04, 7), prof: soft(.1), flat: 1 };
  }
}
function loft(f, inset = 0, y0 = 0, fill = 1) {
  const A = f.seg ? f.seg * 8 : f.fine ? 288 : 128, V = 44, pos = [], idx = [], H = f.h, off = f.seg ? PI / 8 : 0;
  const ring = (v) => { const [s, y] = f.prof(v); return [s, y * H]; };
  const rings = []; for (let i = 0; i <= V; i++) rings.push(ring(i / V));
  const list = inset ? (() => { // inner cavity: same form, thinner, thick base, cut level at the fill line
    const o = [], top = y0 + (H - y0) * fill; let prev = null;
    for (const [s, y] of rings) { const yy = y0 + y * (H - y0 - inset * .7) / H; if (yy > top) { if (prev) { const k = (top - prev[1]) / (yy - prev[1] || 1); o.push([prev[0] + (s - prev[0]) * k, top]); } break; } o.push(prev = [s, yy]); } return o;
  })() : rings;
  const foot = a => { const [x, z] = f.foot(a); const r = Math.hypot(x, z), q = Math.max(.02, r - inset) / r; return f.flat ? [Math.sign(x) * Math.max(0, Math.abs(x) - inset), Math.sign(z) * Math.max(0, Math.abs(z) - inset)] : [x * q, z * q]; };
  for (const [s, y] of list) for (let j = 0; j <= A; j++) { const [x, z] = foot(j / A * 2 * PI + off); pos.push(x * s, y, z * s); }
  const W = A + 1; for (let i = 0; i < list.length - 1; i++) for (let j = 0; j < A; j++) { const a = i * W + j; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
  for (const [ri, flip] of [[0, 1], [list.length - 1, 0]]) { const c = pos.length / 3, b = ri * W; let n = c + 1; pos.push(0, list[ri][1], 0); for (let j = 0; j <= A; j++) pos.push(pos[(b + j) * 3], pos[(b + j) * 3 + 1], pos[(b + j) * 3 + 2]); for (let j = 0; j < A; j++) flip ? idx.push(c, n + j + 1, n + j) : idx.push(c, n + j, n + j + 1); }
  let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  if (f.hard) { g = g.toNonIndexed(); } g.computeVertexNormals();
  if (!f.hard) { const n = g.attributes.normal; for (let i = 0; i < list.length; i++) { const a = i * W, b = a + A, v = new T.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  return g;
}
function slice(f, inset = 0, y0 = 0, fill = 1) {
  let p = f.sil(f.h - 2 * f.bevel).map(([x, y]) => [x, y + f.bevel]), dp = f.depth, bv = f.bevel;
  if (inset) { const w = Math.max(...p.map(q => q[0])), top = y0 + (f.h - y0) * fill; p = p.map(([x, y]) => [x * (w - inset + .02) / w, y0 + y * (f.h - y0 - inset) / f.h]); const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], ia = a[1] <= top, ib = b[1] <= top; if (ia) o.push(a); if (ia !== ib) { const k = (top - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * k, top]); } }); p = o; dp = f.depth - inset * .6; bv = .015; }
  const s = new T.Shape(p.map(q => new T.Vector2(...q))), g = new T.ExtrudeGeometry(s, { depth: dp, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: inset ? 2 : 10, curveSegments: 4 });
  g.translate(0, 0, -dp / 2); return smooth(g, .7);
}
// weld by position, but keep edges sharper than the crease angle
function smooth(g, crease) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, fn = [], map = new Map(), v = i => new T.Vector3().fromBufferAttribute(p, i);
  for (let i = 0; i < p.count; i += 3) { const n = v(i + 1).sub(v(i)).cross(v(i + 2).sub(v(i))); fn.push(n); for (let k = 0; k < 3; k++) { const q = v(i + k), key = [q.x, q.y, q.z].map(z => Math.round(z * 2e3)).join(); (map.get(key) || map.set(key, []).get(key)).push(i / 3); } }
  const u = fn.map(n => n.clone().normalize()), out = new Float32Array(p.count * 3), c = Math.cos(crease);
  for (let i = 0; i < p.count; i++) { const q = v(i), key = [q.x, q.y, q.z].map(z => Math.round(z * 2e3)).join(), f = Math.floor(i / 3), n = new T.Vector3(); for (const o of map.get(key)) if (u[o].dot(u[f]) > c) n.add(fn[o]); n.normalize().toArray(out, i * 3); }
  g.setAttribute('normal', new T.BufferAttribute(out, 3)); return g;
}
// front surface depth at (x, y), so labels wrap whatever they sit on
function depthAt(f, x, y) {
  if (f.k === 'slice') return f.depth / 2 + f.bevel;
  let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; f.prof(m)[1] * f.h < y ? lo = m : hi = m; }
  const s = f.prof((lo + hi) / 2)[0]; let a = 0, b = PI / 2; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; Math.abs(f.foot(m)[0]) * s < Math.abs(x) ? a = m : b = m; } return f.foot(a)[1] * s;
}
const halfWidth = f => (f.k === 'slice' ? Math.max(...f.sil(f.h - 2 * f.bevel).map(q => q[0])) : f.foot(PI / 2)[0]);

// ---- Drawn surfaces ----------------------------------------------------
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const face = (d, px) => { const f = FONTS.find(x => x[0] === d.font) || FONTS[0]; return `${f[2]} ${px}px "${f[0]}", sans-serif`; };
const casing = d => s => (['Jost', 'Syncopate', 'Italiana'].includes(d.font) ? s.toUpperCase() : s);
function fit(g, d, text, w, px, min = 18) { do { g.font = face(d, px); if (g.measureText(text).width <= w) break; px -= 3; } while (px > min); return px; }
function track(g, s, x, y, sp) { if ('letterSpacing' in g) { g.letterSpacing = sp + 'px'; g.fillText(s, x + (g.textAlign === 'center' ? sp / 2 : 0), y); g.letterSpacing = '0px'; } else g.fillText(s, x, y); }
// One typographic system, shared by bottle and carton
function lettering(g, d, W, H, ink, info) {
  const c = casing(d), name = c(info.name || 'Untitled'), house = c(info.house || ''), type = c(info.type || 'Eau de parfum'), script = d.font === 'Pinyon Script', m = Math.min(W, H) * .1, k = d.font === 'Jost' || d.font === 'Syncopate' ? .08 : 0;
  g.fillStyle = ink; g.textBaseline = 'alphabetic';
  const small = Math.max(15, Math.min(W * .06, H * .08)) * (script ? 1.5 : 1);
  if (d.layout === 'corner') { g.textAlign = 'left'; let px = fit(g, d, name, W - 2 * m, W * .13); g.fillText(name, m, m + px * .8); g.font = face(d, small); track(g, house, m, H - m - small * 1.45, small * k); track(g, type, m, H - m, small * k); }
  else if (d.layout === 'big') { const words = name.split(/\s+/).slice(0, 4); g.textAlign = 'left'; let px = Math.min(H * .8 / words.length, W * .5); words.forEach(w => { px = Math.min(px, fit(g, d, w, W - 1.4 * m, px)); }); g.font = face(d, px); words.forEach((w, i) => g.fillText(w, m * .7, m * .7 + px * (.8 + i * .94))); g.font = face(d, small); track(g, house, m * .7, H - m * .8, small * k); }
  else if (d.layout === 'side') { g.save(); g.translate(W * .5, H * .5); g.rotate(-PI / 2); g.textAlign = 'center'; const px = fit(g, d, name, H * .8, W * .3); g.fillText(name, 0, px * .32); g.restore(); g.textAlign = 'center'; g.font = face(d, small); }
  else if (d.layout === 'mono') { g.textAlign = 'center'; const px = Math.min(W, H) * .56; g.font = face(d, px); g.fillText(name[0] || 'M', W / 2, H * .5 + px * .26); g.font = face(d, small); track(g, name, W / 2, H - m, small * k); }
  else { g.textAlign = 'center'; const px = fit(g, d, name, W - 2.4 * m, W * .15), y = H * .5; g.fillText(name, W / 2, y + px * .3); g.font = face(d, small); track(g, house, W / 2, m + small, small * k * 1.6); track(g, type, W / 2, H - m, small * k); }
}
const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export function paintFace(d, info, side, W, H, img) {
  const [c, g] = canvas(W, H), a = d.boxA, b = d.boxB; g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b;
  const f = side === 'front', p = d.pattern; let ink = inkOn(a);
  if (p === 'frame') { g.strokeStyle = b; g.lineWidth = W * .05; g.strokeRect(W * .075, W * .075, W * .85, H - W * .15); }
  if (p === 'split') { g.fillRect(0, H * .56, W, H * .44); }
  if (p === 'stripe') { const n = side === 'side' ? 5 : 7; for (let i = 0; i < n; i++) if (i % 2) g.fillRect(i * W / n, 0, W / n + 1, H); }
  if (p === 'arc') { g.beginPath(); g.arc(f ? W : 0, H, W * .98, 0, 7); g.fill(); if (f) { g.fillStyle = a; g.beginPath(); g.arc(W, H, W * .5, 0, 7); g.fill(); } }
  if (p === 'check') { const s = W / (side === 'side' ? 3 : 4); for (let y = 0; y * s < H; y++) for (let x = 0; x * s < W; x++) if ((x + y) % 2) g.fillRect(x * s, y * s, s + 1, s + 1); }
  if (p === 'photo' && img) { const s = Math.max(W / img.width, H / img.height); g.imageSmoothingQuality = 'high'; g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s); }
  if (f) {
    const busy = ['stripe', 'check', 'photo', 'arc'].includes(p); g.save();
    if (busy) { const w = W * .56, h = d.layout === 'side' ? H * .56 : H * .32, x = (W - w) / 2, y = (H - h) / 2; g.fillStyle = a; g.fillRect(x, y, w, h); g.translate(x, y); lettering(g, d, w, h, ink, info); }
    else if (p === 'frame') { g.translate(W * .12, W * .12); lettering(g, d, W * .76, H - W * .24, ink, info); }
    else if (p === 'split') { g.beginPath(); g.rect(0, 0, W, H * .56); g.clip(); lettering(g, d, W, H * .56, ink, info); }
    else lettering(g, d, W, H, ink, info); g.restore();
  } return c;
}
let marbleTex, woodCache = {};
function marble() { if (marbleTex) return marbleTex; const [c, g] = canvas(512, 512); g.fillStyle = '#efedea'; g.fillRect(0, 0, 512, 512); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 26; i++) { let x = r() * 512, y = r() * 512, a = .6 + r() * .5; g.strokeStyle = `rgba(80,80,88,${.05 + r() * .28})`; g.lineWidth = .6 + r() * 3.4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 16; k++) { a += (r() - .5) * .9; x += Math.cos(a) * 26; y += Math.sin(a) * 26; g.lineTo(x, y); } g.stroke(); } return marbleTex = tex(c); }
function wood(hex) { if (woodCache[hex]) return woodCache[hex]; const [c, g] = canvas(512, 512); g.fillStyle = hex; g.fillRect(0, 0, 512, 512); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 150; i++) { const x = r() * 512, d = r() > .5; g.strokeStyle = d ? `rgba(60,30,10,${.04 + r() * .16})` : `rgba(255,235,205,${.04 + r() * .1})`; g.lineWidth = .5 + r() * 3; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (r() - .5) * 26, 170, x + (r() - .5) * 26, 340, x + (r() - .5) * 16, 512); g.stroke(); } const t = tex(c); t.wrapS = t.wrapT = T.RepeatWrapping; return woodCache[hex] = t; }

// ---- Studio ------------------------------------------------------------
export class Studio {
  constructor(size = 1) {
    this.r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.r.toneMapping = T.NeutralToneMapping; this.r.toneMappingExposure = 1.02; this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.VSMShadowMap;
    this.canvas = this.r.domElement; this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(24, 1, .1, 60);
    this.env(); const k = new T.DirectionalLight('#fff', 1.25); k.position.set(-2.6, 5.4, 3.6); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.radius = 7; k.shadow.blurSamples = 20; k.shadow.bias = -.0006; k.shadow.normalBias = .02; Object.assign(k.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -1.2, near: 1, far: 14 }); this.scene.add(k);
    this.floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .2 })); this.floor.rotation.x = -PI / 2; this.floor.receiveShadow = true; this.scene.add(this.floor);
    this.turn = new T.Group(); this.scene.add(this.turn); this.yaw = -.42; this.pitch = .1; this.vy = 0; this.view = 'set'; this.ratio = 1; this.live = false; this.bind();
  }
  env() { // softboxes and black flags, like a product shoot
    const s = new T.Scene(), box = (w, h, x, y, z, v) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(v, v, v), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, .6, 0); s.add(m); };
    s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: new T.Color(.42, .42, .43), side: T.BackSide })));
    box(2.6, 8, -6, 2.4, 1.6, 11); box(1, 8, 6.2, 2.4, 1.2, 7); box(7, 5, 0, 8, 0, 4.2); box(9, 3, 0, 1.6, -8, 1.8); box(1.2, 7, -3.4, 2, 6.4, .02); box(1.8, 7, 4.2, 2, 5.4, .03); box(12, 12, 0, -5, 0, .5);
    const p = new T.PMREMGenerator(this.r); this.scene.environment = p.fromScene(s, .015).texture; p.dispose();
  }
  bind() {
    const c = this.canvas; let x = 0, y = 0, on = false; c.style.touchAction = 'pan-y'; c.style.cursor = 'grab';
    c.addEventListener('pointerdown', e => { on = true; x = e.clientX; y = e.clientY; this.vy = 0; c.setPointerCapture(e.pointerId); c.style.cursor = 'grabbing'; });
    c.addEventListener('pointermove', e => { if (!on) return; this.vy = (e.clientX - x) * .008; this.yaw += this.vy; if (e.pointerType === 'mouse') this.pitch = clamp(this.pitch + (e.clientY - y) * .003, -.02, .5); x = e.clientX; y = e.clientY; this.kick(); });
    const up = () => { on = false; c.style.cursor = 'grab'; this.kick(); }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); this.held = () => on;
    c.addEventListener('webglcontextlost', e => e.preventDefault()); c.addEventListener('webglcontextrestored', () => { this.env(); this.kick(); });
  }
  mount(el) { if (this.canvas.parentNode !== el) el.append(this.canvas); this.live = true; this.ro?.disconnect(); this.ro = new ResizeObserver(() => this.size(el.clientWidth, el.clientHeight)); this.ro.observe(el); this.size(el.clientWidth, el.clientHeight); }
  unmount() { this.live = false; this.ro?.disconnect(); this.canvas.remove(); }
  size(w, h) { if (!w || !h) return; this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); this.r.setSize(w, h, false); this.canvas.style.cssText += ';width:100%;height:100%;display:block'; this.cam.aspect = w / h; this.frame(); this.kick(); }
  frame() {
    const f = this.f, bw = this.bw || 1, v = this.view, bx = this.bx || { w: 1, h: 1.6 }; if (!f) return;
    const tall = v === 'box' ? bx.h : v === 'set' ? Math.max(this.th, bx.h) : this.th, wide = v === 'box' ? bx.w * 1.5 : v === 'set' ? bw + bx.w + .75 : bw * 1.25;
    this.goal = { d: Math.max(tall * 1.42, wide * (v === 'set' ? 1.06 : 1.3) / this.cam.aspect) / (2 * Math.tan(this.cam.fov * PI / 360)) + .5, y: tall * .47 }; if (!this.at || !this.live) this.at = { ...this.goal };
  }
  kick() { if (this.live && !this.raf) this.raf = requestAnimationFrame(() => this.tick()); }
  tick() {
    this.raf = 0; if (!this.live) return; let go = false; if (!this.held() && Math.abs(this.vy) > .0004) { this.yaw += this.vy; this.vy *= .93; go = true; }
    for (const k of ['d', 'y']) { const q = this.goal[k] - this.at[k]; if (Math.abs(q) > .003) { this.at[k] += q * .16; go = true; } else this.at[k] = this.goal[k]; }
    if (this.pop > .002) { this.pop *= .82; go = true; } else this.pop = 0; this.draw(); if (go) this.kick();
  }
  draw() { const { d, y } = this.at; this.turn.rotation.y = this.yaw; this.turn.scale.setScalar(1 + this.pop * .05); this.cam.position.set(0, y + Math.sin(this.pitch) * d, Math.cos(this.pitch) * d); this.cam.lookAt(0, y, 0); this.cam.updateProjectionMatrix(); this.r.render(this.scene, this.cam); }
  backdrop(hex) { if (this.bg === hex) return; this.bg = hex; const [c, g] = canvas(64, 256), q = new T.Color(hex), mix = (a, k) => '#' + new T.Color(hex).lerp(new T.Color(a), k).getHexString(); const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, mix('#000', .05)); l.addColorStop(.62, mix('#fff', .16)); l.addColorStop(.72, mix('#fff', .1)); l.addColorStop(1, hex); g.fillStyle = l; g.fillRect(0, 0, 64, 256); this.scene.background?.dispose?.(); this.scene.background = tex(c); this.floor.material.opacity = lum(hex) < .3 ? .42 : .2; }
  glassMat(d) {
    const col = new T.Color(d.glass);
    if (d.finish === 'lacquer') return new T.MeshPhysicalMaterial({ color: col, roughness: .22, clearcoat: 1, clearcoatRoughness: .04 });
    const m = new T.MeshPhysicalMaterial({ color: '#fff', transmission: 1, roughness: d.finish === 'frosted' ? .42 : .015, ior: 1.46, thickness: .42, specularIntensity: 1, envMapIntensity: 1.1 });
    m.color.lerp(col, d.tint * .5); m.attenuationColor = col; m.attenuationDistance = d.tint < .03 ? Infinity : 2.2 * (1.06 - d.tint) ** 1.3 + .22; return m;
  }
  liquidMat(hex, h, wide) { // lit from behind: paler at the edges and toward the base
    const c = new T.Color(hex);
    return new T.ShaderMaterial({ uniforms: { c: { value: c }, h: { value: h }, w: { value: wide } }, vertexShader: 'varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}', fragmentShader: `uniform vec3 c;uniform float h,w;varying vec3 n,v,p;void main(){
      vec3 N=normalize(n),V=normalize(v);float f=abs(dot(N,V)),y=clamp(p.y/h,0.,1.),x=p.x/w;
      vec3 deep=pow(c,vec3(1.75))*.8, mid=c, pale=mix(c,vec3(1.),.62);
      float path=smoothstep(0.,.9,f);                       // light travels furthest through the middle
      float edge=smoothstep(.55,1.,abs(x));                 // and pools dark at the sides
      float back=exp(-2.6*(pow(x-.18,2.)*1.4+pow((y-.26)*1.7,2.))); // glow from the table
      vec3 o=mix(pale,mid,path*.85);o=mix(o,deep,edge*.62);o=mix(o,deep,smoothstep(.45,1.,y)*.34);o=mix(o,pale,back*.62);
      if(N.y>.0&&abs(N.y)>.01){} gl_FragColor=vec4(o,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  }
  rimMat(d, kind) { const c = new T.Color(d.glass).lerp(new T.Color('#20242a'), d.tint > .1 ? .55 : .8); return new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: c }, k: { value: d.finish === 'frosted' ? .16 : .5 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform vec3 c;uniform float k;varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,k*pow(f,3.2));\n#include <colorspace_fragment>\n}' }); }
  glow(d, juice) { const [c, g] = canvas(256, 256), a = new T.Color(juice).lerp(new T.Color(d.glass), d.tint * .6), q = (o, k) => `rgba(${a.clone().lerp(new T.Color('#fff'), k).getStyle(T.SRGBColorSpace).match(/\d+/g).join()},${o})`, l = g.createRadialGradient(128, 128, 4, 128, 128, 126); l.addColorStop(0, q(.62, .25)); l.addColorStop(.35, q(.4, .1)); l.addColorStop(1, q(0, 0)); g.fillStyle = l; g.fillRect(0, 0, 256, 256); const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; return m; }
  ground() { const [c, g] = canvas(256, 256), l = g.createRadialGradient(128, 128, 20, 128, 128, 126); l.addColorStop(0, 'rgba(0,0,0,.55)'); l.addColorStop(.5, 'rgba(0,0,0,.2)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 256, 256); const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, opacity: .55 })); m.rotation.x = -PI / 2; return m; }
  capMat(d) {
    const k = d.capMat, P = o => new T.MeshPhysicalMaterial(o);
    return k === 'steel' ? P({ color: '#d5d8dc', metalness: 1, roughness: .2 }) : k === 'gold' ? P({ color: '#e2b96c', metalness: 1, roughness: .2 }) : k === 'black' ? P({ color: '#101012', roughness: .28, clearcoat: 1, clearcoatRoughness: .08 }) : k === 'white' ? P({ color: '#f6f5f2', roughness: .35, clearcoat: .6 }) : k === 'marble' ? P({ map: marble(), roughness: .25, clearcoat: .7 }) : k === 'ash' || k === 'walnut' ? P({ map: wood(k === 'ash' ? '#d9b98c' : '#6d4630'), roughness: .62 }) : P({ color: d.glass, roughness: .18, clearcoat: 1, clearcoatRoughness: .05 });
  }
  capGeo(kind, r) {
    const lathe = p => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 96), cyl = (R, h, e = .022) => { const p = [[0, 0], [R - e, 0]]; for (let i = 0; i <= 6; i++) p.push([R - e + Math.sin(i / 6 * PI / 2) * e, e - Math.cos(i / 6 * PI / 2) * e]); for (let i = 0; i <= 6; i++) p.push([R - e + Math.cos(i / 6 * PI / 2) * e, h - e + Math.sin(i / 6 * PI / 2) * e]); p.push([0, h]); return lathe(p); };
    const boxy = (w, h, dp, n = 9) => { const f = { k: 'loft', h, flat: 1, foot: a => [w * sp(Math.sin(a), 2 / n), dp * sp(Math.cos(a), 2 / n)], prof: v => (v < .1 ? [.95 + v * .5, v * .3] : v > .9 ? [1 - (v - .9) * .5, .97 + (v - .9) * .3] : [1, .03 + (v - .1) / .8 * .94]) }; return loft(f); };
    switch (kind) {
      case 'block': return [boxy(r * 1.35, r * 2, r * 1.1), r * 2]; case 'sphere': { const g = new T.SphereGeometry(r * 1.5, 64, 48); g.translate(0, r * 1.36, 0); return [g, r * 2.86]; }
      case 'dome': { const p = [[0, 0], [r * 1.28, 0]]; for (let i = 0; i <= 30; i++) p.push([Math.cos(i / 30 * PI / 2) * r * 1.3, .05 + Math.sin(i / 30 * PI / 2) * r * 1.55]); return [lathe(p), r * 1.6 + .05]; }
      case 'coin': return [cyl(r * 1.75, r * .72, .035), r * .72]; case 'tower': return [cyl(r * 1.02, r * 4, .02), r * 4];
      case 'stone': { const g = new T.SphereGeometry(1, 64, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const w = 1 + .09 * Math.sin(x * 2.3 + 1) + .07 * Math.cos(z * 2.9 + y * 1.7) + .05 * Math.sin(y * 3.1 + x); p.setXYZ(i, x * w * r * 1.75, (y * w * .62 + .5) * r * 1.5, z * w * r * 1.35); } g.computeVertexNormals(); return [g, r * 1.7]; }
      case 'ribbed': { const f = { k: 'loft', h: r * 2.2, fine: 1, foot: a => { const q = r * 1.25 * (1 - .05 * Math.abs(Math.sin(a * 16))); return [q * Math.sin(a), q * Math.cos(a)]; }, prof: v => (v < .06 ? [.95 + v * .8, v * .3] : v > .94 ? [1 - (v - .94) * .8, .98 + (v - .94) * .33] : [1, .018 + (v - .06) / .88 * .962]) }; return [loft(f), r * 2.2]; }
      default: return [cyl(r * 1.25, r * 2.1), r * 2.1];
    }
  }
  clear(o) { o.traverse(m => { m.geometry?.dispose(); if (m.material) [].concat(m.material).forEach(x => { if (x.map && x.map !== marbleTex && !Object.values(woodCache).includes(x.map)) x.map.dispose(); x.dispose(); }); }); o.clear(); }
  build(d, info, img) {
    this.clear(this.turn); const B = new T.Group(), f = this.f = form(d), geo = f.k === 'loft' ? loft : slice; this.bw = halfWidth(f) * 2;
    const add = (g, m, x = 0, y = 0, z = 0, sh = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; B.add(o); return o; };
    const wall = d.shape === 'facet' ? .075 : .06;
    if (d.finish !== 'lacquer') add(geo(f, wall, .15, .86), this.liquidMat(info.juice || '#e8c9a0', f.h, this.bw / 2), 0, 0, 0, false);
    const body = add(geo(f), this.glassMat(d)); const deep = f.k === 'slice' ? f.depth + 2 * f.bevel : f.foot(0)[1] * 2, touch = this.ground(); touch.scale.set(this.bw * 1.12, deep * 1.35, 1); touch.position.y = .003; B.add(touch);
    if (d.finish !== 'lacquer') { const rim = add(body.geometry, this.rimMat(d), 0, 0, 0, false); rim.renderOrder = 2; const gl = this.glow(d, info.juice || '#e8c9a0'); gl.scale.set(this.bw * 1.9, deep * 2 + .9, 1); gl.position.set(this.bw * .42, .006, -.12); B.add(gl); }
    // collar and cap
    const nr = clamp(this.bw * .15, .13, .19) * (.8 + d.capSize * .5), metal = new T.MeshPhysicalMaterial(d.capMat === 'gold' ? { color: '#e2b96c', metalness: 1, roughness: .18 } : { color: '#d5d8dc', metalness: 1, roughness: .18 });
    add(new T.CylinderGeometry(nr * .98, nr * .98, .07, 64), metal, 0, f.h + .02); const [cg, ch] = this.capGeo(d.cap, nr); add(cg, this.capMat(d), 0, f.h + .055); this.th = f.h + .055 + ch;
    this.label(B, d, info, f);
    // carton
    const X = new T.Group(), w = Math.max(this.bw + .22, .98), h = this.th + .16, dp = Math.max(.62, (f.k === 'slice' ? f.depth + .2 : f.foot(0)[1] * 2 + .18)); this.bx = { w, h };
    const s = 620, m = side => new T.MeshPhysicalMaterial({ map: tex(paintFace(d, info, side, Math.round((side === 'side' ? dp : w) * s), Math.round((side === 'top' ? dp : h) * s), img)), roughness: .72, sheen: .15, envMapIntensity: .85 });
    const F = m('front'), S = m('side'), U = m('top'), bk = new T.MeshPhysicalMaterial({ color: d.boxA, roughness: .75 }), split = d.pattern === 'split' ? .56 : d.layout === 'big' && ['plain', 'frame'].includes(d.pattern) ? .9 : .25, gap = .012;
    const part = (y0, y1) => { const g = new T.BoxGeometry(w, y1 - y0, dp), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) { const face = Math.floor(i / 4); if (face !== 2 && face !== 3) uv.setY(i, uv.getY(i) ? y1 / h : y0 / h); } const o = new T.Mesh(g, [S, S, U, bk, F, F]); o.position.y = (y0 + y1) / 2; o.castShadow = true; X.add(o); };
    part(0, h * (1 - split) - gap); part(h * (1 - split) + gap, h); const inner = new T.Mesh(new T.BoxGeometry(w - .035, .1, dp - .035), new T.MeshPhysicalMaterial({ color: d.boxB, roughness: .7 })); inner.position.y = h * (1 - split); X.add(inner);
    const v = this.view; B.visible = v !== 'box'; X.visible = v !== 'bottle'; { const t = this.ground(); t.scale.set(w * 1.16, dp * 1.3, 1); t.position.y = .003; X.add(t); }
    if (v === 'set') { const span = (this.bw + w) * .5 + .06; B.position.set(span * .5, 0, .34); X.position.set(-span * .5, 0, -.3); X.rotation.y = .1; }
    this.turn.add(B, X); this.backdrop(d.ground); this.frame(); if (this.live) this.kick();
  }
  label(B, d, info, f) {
    if (d.label === 'none') return; const hw = halfWidth(f), print = d.label === 'print', big = d.layout === 'big', side = d.layout === 'side', round = d.shape === 'disc' || d.shape === 'orb' || d.shape === 'pebble';
    let w = hw * 2 * (side ? .36 : big || print ? .8 : .62), h = f.h * (side ? .62 : big ? .62 : print ? .56 : .36); if (round) { w *= .82; h *= .86; } if (d.shape === 'facet') w = Math.min(w, .41 * hw * 2); if (d.shape === 'flute' && !print) w *= .9; if (d.layout === 'mono' && !print) w = h = Math.min(w, h);
    const cy = d.shape === 'shoulder' ? f.h * .37 : f.h * (.44 + (round ? .03 : 0)), W = Math.round(w * 900), H = Math.round(h * 900), [c, g] = canvas(W, H), paper = d.labelColor;
    if (d.label === 'paper') { g.fillStyle = paper; g.fillRect(0, 0, W, H); } if (d.label === 'plate') { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }
    lettering(g, d, W, H, print ? d.labelColor : d.label === 'plate' ? '#1b1b1d' : inkOn(paper), info);
    const NX = 36, NY = 10, geo = new T.PlaneGeometry(w, h, NX, NY), p = geo.attributes.position, lift = d.shape === 'flute' ? .03 : .006;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + cy; p.setXYZ(i, x, y, d.shape === 'flute' ? depthAt({ ...f, foot: f.plain }, x, y) + lift : depthAt(f, x, y) + lift); } geo.computeVertexNormals();
    const t = tex(c), m = print ? new T.MeshPhysicalMaterial({ map: t, transparent: true, roughness: .5, depthWrite: false }) : d.label === 'plate' ? new T.MeshPhysicalMaterial({ map: t, transparent: true, metalness: 1, roughness: .24, color: d.capMat === 'gold' ? '#e2b96c' : '#dcdfe3' }) : new T.MeshPhysicalMaterial({ map: t, transparent: true, roughness: .8 });
    const o = new T.Mesh(geo, m); o.renderOrder = 3; B.add(o);
  }
  photo(d, info, img, w, h, view = 'bottle', yaw = -.38) { // a still, for shelves and saving
    const keep = { view: this.view, yaw: this.yaw, pitch: this.pitch, live: this.live, el: this.canvas.parentNode, at: this.at }; this.view = view; this.yaw = yaw; this.pitch = .07; this.live = false; this.pop = 0;
    this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.build(d, info, img); this.at = { ...this.goal }; this.draw(); const url = this.canvas.toDataURL('image/jpeg', .9); Object.assign(this, { view: keep.view, yaw: keep.yaw, pitch: keep.pitch, live: keep.live, at: keep.at }); return url;
  }
}
// Flat silhouettes for the pickers, taken from the same forms
export function outline(shape) { const f = form({ shape, height: .45 }); let p; if (f.k === 'slice') p = f.sil(f.h); else { p = []; const w = f.foot(f.seg ? PI / 2 - PI / 8 : PI / 2)[0]; for (let i = 0; i <= 40; i++) { const [s, y] = f.prof(i / 40); p.push([w * s, y * f.h]); } p = p.concat(p.slice().reverse().map(([x, y]) => [-x, y])); } const k = 44; return `<path d="M${p.map(([x, y]) => (50 + x * k).toFixed(1) + ' ' + (88 - y * k).toFixed(1)).join('L')}Z"/><rect x="43" y="${(88 - f.h * k - 14).toFixed(1)}" width="14" height="12"/>`; }
export const newDesign = () => ({ shape: 'slab', height: .4, finish: 'clear', tint: 0, glass: '#ffffff', cap: 'cylinder', capMat: 'steel', capSize: .5, label: 'print', layout: 'centre', font: 'Jost', labelColor: '#141414', boxA: '#f4f3f0', boxB: '#d8432b', pattern: 'plain', ground: '#e9e4dc' });
