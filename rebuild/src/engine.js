// Rules of the game. No DOM in here, so it can be simulated and tested.
import RAW from './materials.json';

export const FAMS = ['Citrus', 'Fresh', 'Fruity', 'Floral', 'Powdery', 'Spicy', 'Sweet', 'Musky', 'Woody', 'Amber'];
export const FAM_COLOR = { Citrus: '#f2c500', Fresh: '#7fc4b4', Fruity: '#f0735a', Floral: '#ee9dbb', Powdery: '#b3a1dc', Spicy: '#d8432b', Sweet: '#c98a4b', Musky: '#d5d2cc', Woody: '#7d5a3c', Amber: '#e08a1e' };
const HUES = ['#a9c23a', '#f4cf1f', '#f08a1d', '#d9cf7a', '#7fbf3a', '#d3354a', '#cfd9e6', '#3f9a4c', '#c23a4e', '#f1ead0', '#f6efec', '#7a5fb8', '#e9d59a', '#e6e6ea', '#b4633f', '#d9861d', '#efe9df', '#ee7fb0', '#ef6a5a', '#3b2f4a', '#f7a3bf', '#dfe9d8', '#c79a6b', '#e3d8c4', '#4f8a43', '#f3ecd2', '#b3c26a', '#d42f52', '#a7a75a', '#a98a5a', '#6a4bb0', '#5a9a72', '#3a2c2a', '#f0ead8', '#87a832', '#c8301c', '#5a3428', '#a8693c', '#4f7f98', '#b9762c', '#b6a8e0', '#e66a9c', '#77706c', '#e3c25a', '#a8481a', '#9fae8c', '#6e2f16', '#f2d3d8', '#4a3a30', '#b06f28', '#26262a', '#ef9420', '#d99a34', '#4d3524', '#f0c91c', '#e0b27c', '#f3b8cb', '#bfa47c', '#b8702f', '#6f6fd0', '#e8b52a', '#c96a12', '#33261f', '#5a2f86'];
// The first two supplier tiers are open early; the rare materials follow reputation.
const RANK_OF_LEVEL = [0, 0, 1, 1, 2, 3, 4, 5, 5];
const plain = f => (f === 'Gourmand' ? 'Sweet' : f);
export const N = RAW.map((n, i) => ({ ...n, fam: plain(n.fam), second: plain(n.second), price: Math.round(n.price * (n.level > 5 ? 2.2 : n.level > 3 ? 1.6 : 1) / 10) * 10, color: HUES[i], rank: RANK_OF_LEVEL[n.level], gift: n.price === 0 && n.level > 1 }));
const ID = Object.fromEntries(N.map(n => [n.name, n.id]));

export const RANKS = [
  { at: 0, name: 'Unknown' }, { at: 12, name: 'Local favorite' }, { at: 30, name: 'One to watch' },
  { at: 55, name: 'Sought after' }, { at: 85, name: 'Celebrated' }, { at: 120, name: 'Legendary' },
];
export const rankOf = rep => RANKS.reduce((r, x, i) => (rep >= x.at ? i : r), 0);

// Named accords. Several are real perfumery classics.
export const ACCORDS = [
  ['Cashmere milk', 'Vanilla', 'White musk'], ['Cloud', 'Marshmallow', 'White musk'], ['Pencil and peel', 'Bergamot', 'Cedarwood'],
  ['Barbershop', 'Lavender', 'Cedarwood'], ['Electric rose', 'Rose petals', 'Pink pepper'], ['Drawer lining', 'Rose petals', 'Cedarwood'],
  ['Beach skin', 'Sea salt', 'Amber'], ['Iced tea', 'Mint leaves', 'Lemon zest'], ['Milk wood', 'Sandalwood', 'Vanilla'],
  ['Fig tree', 'Fig leaf', 'Coconut milk'], ['Petrichor', 'Rain accord', 'Vetiver'], ['Cologne water', 'Mandarin', 'Orange blossom'],
  ['Rose tea', 'Rose petals', 'Cardamom'], ['Dark bar', 'Cacao', 'Tonka bean'], ['Warm skin', 'Vanilla', 'Tonka bean'],
  ['Lipstick', 'Iris butter', 'Violet'], ['Chypre', 'Bergamot', 'Oakmoss'], ['Rose jam', 'Blackcurrant', 'Damask rose'],
  ['Chapel', 'Incense', 'Labdanum'], ['Night garden', 'Damask rose', 'Oud'], ['Red leather', 'Black leather', 'Raspberry'],
  ['Reading room', 'Tobacco leaf', 'Bourbon vanilla'], ['Bathhouse', 'Yuzu', 'Hinoki'], ['Red thread', 'Saffron', 'Oud'],
].map(([name, a, b], i) => ({ i, name, a: ID[a], b: ID[b] }));
const CLASHES = [
  ['Oud', 'Peony', 'Oud is smothering the peony'], ['Oud', 'Water lily', 'Oud is smothering the water lily'], ['Incense', 'Peony', 'The smoke is hiding the peony'],
  ['Incense', 'Jasmine', 'Smoke and jasmine are fighting'], ['Mint leaves', 'Vanilla', 'Mint over vanilla smells like toothpaste'], ['Burnt caramel', 'Cotton candy', 'Two sugars are crowding each other'],
  ['Mint leaves', 'Marshmallow', 'Mint and marshmallow smell like toothpaste'], ['Black leather', 'Cotton candy', 'Leather and cotton candy are fighting'],
].map(([a, b, why]) => ({ a: ID[a], b: ID[b], why }));
const KIN = Object.fromEntries(Object.entries({ 'Amber|Sweet': .88, 'Sweet|Powdery': .82, 'Musky|Powdery': .85, 'Amber|Woody': .9, 'Floral|Powdery': .87, 'Citrus|Fresh': .88, 'Fresh|Woody': .84, 'Citrus|Floral': .8, 'Floral|Musky': .84, 'Fruity|Sweet': .86, 'Amber|Spicy': .84, 'Spicy|Woody': .86, 'Fresh|Musky': .85, 'Floral|Fruity': .83, 'Musky|Woody': .83, 'Citrus|Sweet': .68, 'Fresh|Sweet': .6, 'Amber|Fresh': .65, 'Powdery|Spicy': .62, 'Floral|Woody': .8, 'Citrus|Woody': .82, 'Sweet|Musky': .86 }).map(([k, v]) => [k.split('|').sort().join('|'), v]));
const kin = (a, b) => (a.fam === b.fam ? .84 : KIN[[a.fam, b.fam].sort().join('|')] ?? .72);

export const CAP = 24, MAX_NOTES = 6, MIN = 8;
export const TIMES = [0, .25, .5, 1, 1.5, 2, 3, 4, 6, 8, 10, 12];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const total = f => Object.values(f).reduce((a, b) => a + b, 0);
export const typeOf = t => (t < 10 ? 'Cologne' : t < 16 ? 'Eau de toilette' : t < 21 ? 'Eau de parfum' : 'Extrait');

// How each material rises and fades over twelve hours.
export function analyse(f) {
  const e = Object.entries(f).filter(x => x[1] > 0).map(([i, d]) => ({ n: N[+i], d })), sum = e.reduce((a, x) => a + x.d, 0);
  if (!sum) return { empty: true, sum: 0, e: [], curve: [], mix: null, hours: 0, strength: 0, balance: 0, accords: [], note: null, cost: 0, color: '#d9d9d6' };
  const anchor = e.reduce((a, x) => a + (x.d / sum) * (100 - x.n.vol) / 100, 0), hold = .85 + .5 * anchor;
  const level = (x, t) => {
    const half = (.25 + (x.n.long / 100) ** 2.2 * 5) * hold, p = x.n.layer === 'T' ? 1 : x.n.layer === 'H' ? .55 + .45 * (1 - Math.exp(-t * 2.4)) : .32 + .68 * (1 - Math.exp(-t * .9));
    return (x.d / 20) * (x.n.pot / 65) * 2 ** (-t / half) * p;
  };
  const curve = TIMES.map(t => ({ t, v: e.map(x => level(x, t)) }));
  const mixAt = t => { const o = Object.fromEntries(FAMS.map(k => [k, 0])); let s = 0; e.forEach(x => { const v = level(x, t); o[x.n.fam] += v * .75; o[x.n.second] += v * .25; s += v; }); for (const k in o) o[k] /= s; return o; };
  const mix = { open: mixAt(.1), heart: mixAt(2), base: mixAt(8) };
  const loud = t => 1 - Math.exp(-1.7 * e.reduce((a, x) => a + level(x, t) * x.n.diff / 70, 0));
  const strength = Math.round(100 * loud(.25));
  let hours = 0; for (let t = 0; t <= 16; t += .25) if (e.reduce((a, x) => a + level(x, t), 0) > .13) hours = t;
  let w = 0, h = 0, note = null, worst = 0;
  for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) { const k = 2 * e[i].d * e[j].d; w += k; h += k * kin(e[i].n, e[j].n); }
  const has = (i, m = 2) => (f[i] || 0) >= m, accords = ACCORDS.filter(a => has(a.a) && has(a.b));
  let bal = w ? 30 + 68 * (h / w) : 62; bal += Math.min(12, accords.length * 6);
  CLASHES.forEach(c => { if (has(c.a, 1) && has(c.b, 1)) { bal -= 22; if (worst < 22) { worst = 22; note = c.why; } } });
  e.forEach(x => { const over = 100 * x.d / sum - x.n.limit; if (over > 0) { const p = over * .55 * (x.n.pot / 70); bal -= p; if (p > worst && p > 3) { worst = p; note = x.n.name + ' is taking over'; } } });
  if (hours < 4 && e.length > 1) { const p = (4 - hours) * 5; bal -= p; if (p > worst) { worst = p; note = 'It fades too fast. Add a base, or more drops'; } }
  if (e.length === 2) bal -= 2; if (e.length === 1) { bal = Math.min(bal, 45); note = 'One note is not a perfume yet'; }
  const rgb = [0, 0, 0]; let cw = 0; e.forEach(x => { const c = parseInt(x.n.color.slice(1), 16), k = (x.d * (.4 + x.n.pot / 100)) ** 1.5;[16, 8, 0].forEach((s, q) => rgb[q] += ((c >> s) & 255) ** 2 * k); cw += k; });
  const px = rgb.map(v => Math.sqrt(v / cw)), avg = (px[0] + px[1] + px[2]) / 3; // blending greys colors, so lift the saturation back
  const color = '#' + px.map(v => Math.round(clamp(avg + (v - avg) * 1.45 + 8, 0, 255)).toString(16).padStart(2, '0')).join('');
  return { sum, e, curve, mix, hours, strength, balance: Math.round(clamp(bal, 0, 100)), accords, note, color, cost: Math.round((5 + e.reduce((a, x) => a + x.d * x.n.cost, 0) / 11) * 100) / 100, mixAt };
}

// --- Briefs -------------------------------------------------------------
const lower = s => (s === 'Citrus' ? 'citrusy' : s.toLowerCase());
export const reqText = r => ({ open: () => 'Opens ' + lower(r.fam), heart: () => r.fam + ' at the heart', base: () => 'Dries down ' + lower(r.fam), no: () => 'Nothing ' + lower(r.fam), hours: () => 'Lasts ' + r.min + ' hours or more', brief: () => 'Gone within ' + r.max + ' hours', soft: () => 'Stays close to the skin', bold: () => 'Fills a room', few: () => r.n + ' materials at most', accord: () => 'Built on an accord' })[r.k]();
const NEED = { open: .38, heart: .36, base: .4 };
export function reqScore(r, a) {
  if (a.empty) return 0;
  const g = { open: () => a.mix.open[r.fam] / NEED.open, heart: () => a.mix.heart[r.fam] / NEED.heart, base: () => a.mix.base[r.fam] / NEED.base, no: () => 1 - Math.max(0, Math.max(a.mix.open[r.fam], a.mix.heart[r.fam], a.mix.base[r.fam]) - .09) / .2, hours: () => a.hours / r.min, brief: () => 1 - Math.max(0, a.hours - r.max) / 5, soft: () => 1 - Math.max(0, a.strength - 62) / 28, bold: () => a.strength / 78, few: () => (a.e.length <= r.n ? 1 : .3), accord: () => (a.accords.length ? 1 : 0) }[r.k]();
  return clamp(g);
}
const q = (k, x) => (typeof x === 'string' ? { k, fam: x } : { k, ...x });
export const BRIEFS = [
  { id: 'ines', who: 'Ines Okafor', job: 'Florist', rank: 0, fee: 420, color: 'Fresh', text: 'I smell of other people’s roses six days a week. Sunday is mine. Make it cold and clean, and let it be gone by dinner.', req: [q('open', 'Fresh'), q('no', 'Floral'), q('brief', { max: 7 })], wish: 'clear' },
  { id: 'theo', who: 'Theo Lindqvist', job: 'Baker', rank: 0, fee: 460, color: 'Sweet', text: 'Everyone assumes I want vanilla. Fine. I want vanilla. But make the first minute bright, so nobody rolls their eyes.', req: [q('open', 'Citrus'), q('base', 'Sweet'), q('hours', { min: 8 })], wish: 'round' },
  { id: 'bell', who: 'Marguerite Bell', job: 'Retired pilot', rank: 0, fee: 520, color: 'Floral', text: 'My mother wore rose and kept her gloves in a cedar drawer. I would like to open that drawer again.', req: [q('heart', 'Floral'), q('base', 'Woody'), q('no', 'Fruity')], wish: 'wood' },
  { id: 'dev', who: 'Dev Anand', job: 'Night nurse', rank: 0, fee: 480, color: 'Musky', text: 'Twelve-hour shifts in small rooms with sick people. It has to be quiet. Clean skin. That’s the whole brief.', req: [q('base', 'Musky'), q('soft', {}), q('no', 'Spicy')], wish: 'frosted' },
  { id: 'corvo', who: 'Hotel Corvo', job: 'For the lobby', rank: 0, fee: 640, color: 'Amber', text: 'Guests should notice it at the door and still find it on their coat a day later. We have very high ceilings.', req: [q('base', 'Amber'), q('bold', {}), q('hours', { min: 10 })], wish: 'tall' },
  { id: 'jonah', who: 'Jonah Weiss', job: 'Getting married', rank: 1, fee: 700, color: 'Fruity', text: 'October, in a barn. Apples, dry wood, cold air. My fiancé says if it smells like a candle shop he’s leaving me.', req: [q('open', 'Fruity'), q('base', 'Woody'), q('no', 'Sweet')], wish: 'wood' },
  { id: 'priya', who: 'Priya Raman', job: 'Open-water swimmer', rank: 1, fee: 720, color: 'Fresh', text: 'Salt, sun cream, a hot towel. The ten minutes after you get out of the sea. No actual fish.', req: [q('open', 'Fresh'), q('heart', 'Sweet'), q('no', 'Spicy')], wish: 'cool' },
  { id: 'lucie', who: 'Lucie Marchetti', job: 'Cellist', rank: 1, fee: 780, color: 'Powdery', text: 'Rosin, face powder, an old velvet seat. I sit very still for a living, so it can stay close.', req: [q('heart', 'Powdery'), q('base', 'Woody'), q('soft', {})], wish: 'dark' },
  { id: 'amara', who: 'Amara Diallo', job: 'Architect', rank: 2, fee: 950, color: 'Fresh', text: 'Rain on hot concrete. If it smells like a spa I will send it back.', req: [q('open', 'Fresh'), q('base', 'Woody'), q('no', 'Floral'), q('hours', { min: 8 })], wish: 'square' },
  { id: 'felix', who: 'Felix Moreau', job: 'Chocolatier', rank: 2, fee: 980, color: 'Spicy', text: 'Dark chocolate. Not milk. Put something sharp on top. I’d like the front row to be slightly afraid of me.', req: [q('open', 'Spicy'), q('base', 'Sweet'), q('bold', {})], wish: 'dark' },
  { id: 'quinn', who: 'Saoirse Quinn', job: 'Costume designer', rank: 2, fee: 1000, color: 'Powdery', text: 'My grandmother’s Sunday face powder, but as she wore it at twenty-six, eating a pear, late for something.', req: [q('open', 'Fruity'), q('heart', 'Powdery'), q('no', 'Woody')], wish: 'pink' },
  { id: 'rosalind', who: 'Rosalind Achebe', job: 'Poet', rank: 3, fee: 1250, color: 'Woody', text: 'A church, one hour after everyone has gone home.', req: [q('base', 'Woody'), q('no', 'Fruity'), q('hours', { min: 11 }), q('accord', {})], wish: 'dark' },
  { id: 'marco', who: 'Marco Bellini', job: 'Bar owner', rank: 3, fee: 1300, color: 'Amber', text: 'Champagne at ten. Somebody’s jacket around your shoulders at two.', req: [q('open', 'Fruity'), q('base', 'Amber'), q('bold', {})], wish: 'gold' },
  { id: 'kenji', who: 'Kenji Watanabe', job: 'Bathhouse owner', rank: 4, fee: 1600, color: 'Citrus', text: 'Citrus floating in hot water. The wood of the tub. Three materials. Anything more is showing off.', req: [q('open', 'Citrus'), q('base', 'Woody'), q('few', { n: 3 })], wish: 'wood' },
  { id: 'odette', who: 'Odette Laurent', job: 'Actress', rank: 4, fee: 1750, color: 'Floral', text: 'One rose. The most expensive-looking rose you can manage. And underneath it, something that isn’t nice at all.', req: [q('heart', 'Floral'), q('base', 'Woody'), q('bold', {}), q('hours', { min: 11 })], wish: 'red' },
  { id: 'silas', who: 'Silas Grant', job: 'Bookseller', rank: 4, fee: 1600, color: 'Woody', text: 'Pipe tobacco, cracked spines, the good chair. My customers stay for hours. So should this.', req: [q('base', 'Woody'), q('no', 'Fresh'), q('hours', { min: 11 }), q('accord', {})], wish: 'square' },
  { id: 'hana', who: 'Hana Sato', job: 'Gardener', rank: 5, fee: 2100, color: 'Floral', text: 'The cherry trees here flower for one week. Can yours last until I’m home from work?', req: [q('heart', 'Floral'), q('no', 'Woody'), q('hours', { min: 9 })], wish: 'pink' },
  { id: 'orsini', who: 'The Orsini Museum', job: 'For an empty gallery', rank: 5, fee: 2600, color: 'Amber', text: 'We have one white room and nothing to put in it. Three materials, no more. We’d like people to argue.', req: [q('base', 'Amber'), q('few', { n: 3 }), q('bold', {}), q('accord', {})], wish: 'clear' },
];
const hsl = hex => { const c = parseInt(hex.slice(1), 16), r = (c >> 16) / 255, g = ((c >> 8) & 255) / 255, b = (c & 255) / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; let h = 0; if (d) h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: h * 60, s: d ? d / (1 - Math.abs(2 * l - 1)) : 0, l }; };
export { hsl };
// What the client would like to hold. Reads the bottle design directly.
export const WISH = {
  clear: ['Clear glass', d => d.finish === 'clear' && d.tint < .2],
  round: ['A round bottle', d => ['orb', 'disc', 'pebble'].includes(d.shape)],
  wood: ['A wooden cap', d => ['ash', 'walnut'].includes(d.capMat)],
  frosted: ['Frosted glass', d => d.finish === 'frosted'],
  tall: ['A tall bottle', d => d.height > .62],
  dark: ['A dark bottle', d => d.finish !== 'clear' || d.tint > .5 ? hsl(d.glass).l < .32 : false],
  cool: ['Blue or green glass', d => { const c = hsl(d.glass); return d.tint > .2 && c.s > .12 && c.h > 80 && c.h < 260; }],
  square: ['Straight sides', d => ['slab', 'cube', 'facet'].includes(d.shape)],
  pink: ['Something pink', d => [d.glass, d.boxA].some((x, i) => { const c = hsl(x); return (i || d.tint > .2) && (c.h > 310 || c.h < 16) && c.s > .25 && c.l > .5; })],
  gold: ['A gold cap', d => d.capMat === 'gold'],
  red: ['Something red', d => [d.glass, d.boxA].some((x, i) => { const c = hsl(x); return (i || d.tint > .2) && (c.h > 335 || c.h < 18) && c.s > .5 && c.l < .56; })],
};
export function judge(brief, a, design) {
  const parts = brief.req.map(r => ({ r, s: reqScore(r, a) })), match = parts.reduce((x, p) => x + p.s, 0) / parts.length, wish = WISH[brief.wish][1](design);
  const score = clamp(.62 * match ** 1.6 + .28 * clamp((a.balance + (brief.req.some(r => r.k === 'brief') ? Math.max(0, 4 - a.hours) * 5 : 0) - 40) / 45) + (wish ? .1 : 0)), stars = score > .9 ? 5 : score > .76 ? 4 : score > .6 ? 3 : score > .42 ? 2 : 1;
  return { parts, match, wish, score, stars, pay: stars < 3 ? 0 : Math.round(brief.fee * (stars === 5 ? 1.25 : stars === 4 ? 1 : .7) / 10) * 10, rep: [0, -2, 0, 3, 5, 8][stars] };
}

// --- Shop ---------------------------------------------------------------
export const CROWDS = [
  { name: 'Sweet tooths', a: 'Sweet', b: 'Fruity', pay: 85, s: 70 }, { name: 'Minimalists', a: 'Musky', b: 'Fresh', pay: 115, s: 48 }, { name: 'Romantics', a: 'Floral', b: 'Powdery', pay: 120, s: 65 },
  { name: 'Collectors', a: 'Woody', b: 'Amber', pay: 165, s: 80 }, { name: 'Night owls', a: 'Amber', b: 'Spicy', pay: 145, s: 85 }, { name: 'Early risers', a: 'Citrus', b: 'Fresh', pay: 90, s: 62 },
];
export const TRENDS = [
  ['Skin, but better', 'Musky', 'Everyone wants to smell like nothing, expensively.'], ['Dessert for dinner', 'Sweet', 'Sugar is back and it isn’t sorry.'], ['Coast road', 'Citrus', 'Bright, salty, windows down.'], ['After dark', 'Amber', 'Resin and warmth. The later the better.'],
  ['Cut stems', 'Floral', 'Flowers that still have dirt on them.'], ['Wet pavement', 'Fresh', 'Rain, metal, cold air.'], ['Log pile', 'Woody', 'Dry wood is on every coat rack in town.'], ['Orchard', 'Fruity', 'Fruit with a bite taken out.'], ['Compact mirror', 'Powdery', 'Powder, lipstick, old handbags.'], ['Hot spoon', 'Spicy', 'Pepper and saffron, straight up.'],
];
export const trendOf = w => TRENDS[Math.floor((w - 1) / 4) % TRENDS.length];
export function crowdFit(a, c) {
  const m = a.mix, share = k => (m.open[k] * .3 + m.heart[k] * .35 + m.base[k] * .35);
  return clamp((share(c.a) * 1.5 + share(c.b) * .8) * 1.25 - Math.abs(a.strength - c.s) / 260);
}
export const rentOf = rep => 260 + rankOf(rep) * 240;
// A scent is news for a while, then it isn't. Keeps the player making new ones.
export const freshness = p => Math.max(.3, 1 - .085 * (p.weeks || 0));
export const SLOTS = 6, BATCHES = [12, 24, 48, 96];
const rng = s => () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
export const fairPrice = a => { const f = CROWDS.map(c => [crowdFit(a, c), c]).sort((x, y) => y[0] - x[0])[0][1]; return Math.round(f.pay * (.65 + a.balance / 250) / 5) * 5; };
export function runWeek(s) {
  const r = rng(s.week * 7919 + Math.round(s.rep) * 31 + s.seed), tr = trendOf(s.week), days = [], live = s.shelf.map(p => ({ p, a: analyse(p.formula) })), RENT = rentOf(s.rep), visitors = 10 + Math.round(Math.min(s.rep, 200) * .075);
  const tally = Object.fromEntries(s.shelf.map(p => [p.id, { sold: 0, money: 0 }])), quotes = [];
  for (let d = 0; d < 7; d++) {
    const day = { sold: {}, quotes: [] };
    const n = Math.round((visitors + (d > 4 ? 4 : 0)) * (.75 + r() * .5));
    for (let i = 0; i < n; i++) {
      const c = CROWDS[Math.floor(r() * CROWDS.length)];
      const opts = live.filter(x => x.p.stock > 0).map(x => { const fit = crowdFit(x.a, c), top = c.pay * (.65 + x.a.balance / 250), over = x.p.price / top; return { x, fit, over, w: freshness(x.p) * fit ** 1.6 * (x.a.balance / 80) * clamp(1.7 - over, .02, 1.05) * (1 + 1.1 * (x.a.mix.heart[tr[1]] + x.a.mix.base[tr[1]] + x.a.mix.open[tr[1]]) / 3) }; });
      let roll = r() * (opts.reduce((z, o) => z + o.w, 0) + 1.25), pick = null; for (const o of opts) { roll -= o.w; if (roll < 0) { pick = o; break; } }
      if (pick) {
        const p = pick.x.p; p.stock--; p.sold++; tally[p.id].sold++; tally[p.id].money += p.price; day.sold[p.id] = (day.sold[p.id] || 0) + 1;
        const st = clamp(Math.round(1 + 4 * (.45 * pick.fit + .55 * pick.x.a.balance / 95) + (r() - .4) * .8), 1, 5); p.stars += st; p.votes++;
        if (r() < .22) day.quotes.push({ id: p.id, st, t: say(r, pick, c) });
      } else if (opts.length && r() < .05) { const o = opts.sort((x, y) => y.fit - x.fit)[0]; if (o.over > 1.35) day.quotes.push({ id: o.x.p.id, st: 0, t: 'Put it down when she saw the price.' }); }
    }
    quotes.push(...day.quotes); days.push(day);
  }
  const sales = Object.values(tally).reduce((z, t) => z + t.money, 0), sold = Object.values(tally).reduce((z, t) => z + t.sold, 0);
  const votes = s.shelf.filter(p => p.votes), avg = votes.length ? votes.reduce((z, p) => z + p.stars / p.votes, 0) / votes.length : 0, rep = sold ? Math.max(0, Math.round((avg - 2.8) * 1.2)) : 0;
  s.cash += sales - RENT; s.rep += rep; s.shelf.forEach(p => { p.last = tally[p.id].sold; p.weeks = (p.weeks || 0) + 1; });
  const rec = { week: s.week, sold, sales, rent: RENT, net: sales - RENT, rep, tally, best: Object.entries(tally).sort((a, b) => b[1].sold - a[1].sold)[0]?.[0] };
  s.log.push({ week: s.week, sold, sales, net: rec.net }); s.log = s.log.slice(-52); s.week++; return { ...rec, days, quotes };
}
const LINES = {
  hi: ['Wore it to a wedding. Was asked about it twice.', 'Bought one for my sister and kept it.', 'I can still smell it on my scarf.', 'This is the one.', 'My cat approves, which is rare.'],
  long: ['Still there when I got home.', 'It outlasted the party.'], short: ['Beautiful, then gone by lunch.', 'I wish it stayed longer.'], loud: ['The lift smelled of me for an hour.', 'One spray. Trust me.'],
  mid: ['Nice. I’d wear it on a Tuesday.', 'Good, not quite me.', 'The bottle sold me, honestly.'], low: ['Something in it argues with itself.', 'It got strange after an hour.'],
};
const say = (r, o, c) => { const a = o.x.a, k = a.balance < 62 ? 'low' : a.hours < 5 ? 'short' : a.strength > 88 && r() < .5 ? 'loud' : a.hours > 11 && r() < .5 ? 'long' : o.fit > .55 ? 'hi' : 'mid'; return LINES[k][Math.floor(r() * LINES[k].length)]; };

export const priceOf = n => n.price;
export const newGame = house => { const s = { v: 1, seed: Math.floor(Math.random() * 1e6), house, cash: 1200, rep: 0, week: 1, owned: N.filter(n => n.level === 1).map(n => n.id), known: [], board: ['ines', 'theo', 'bell'], done: {}, shelf: [], past: [], draft: null, log: [], tips: {} }; return s; };
export const gifts = s => { const k = rankOf(s.rep), g = N.filter(n => n.gift && n.rank <= k && !s.owned.includes(n.id)); g.forEach(n => s.owned.push(n.id)); return g; };
export function briefOf(key) {
  const [id, again] = key.split('+'), b = BRIEFS.find(x => x.id === id); if (!again) return { ...b, key };
  const loud = b.req.some(r => r.k === 'soft');
  return { ...b, key, fee: Math.round(b.fee * (1.25 + .15 * +again) / 10) * 10, text: loud ? 'The last one was perfect for work. Now make me the one for Saturday night. Same bones, much louder.' : 'People keep stealing the first one. Make me another, and this time it has to survive a whole day and night.', req: [...b.req.filter(r => ['open', 'heart', 'base'].includes(r.k)), loud ? { k: 'bold' } : { k: 'hours', min: 11 }] };
}
export function refill(s) {
  const k = rankOf(s.rep), slots = k >= 2 ? 4 : 3; let pool = BRIEFS.filter(b => b.rank <= k && !s.board.some(x => x.split('+')[0] === b.id));
  const fresh = pool.filter(b => !s.done[b.id]).sort((a, b) => b.rank - a.rank || BRIEFS.indexOf(a) - BRIEFS.indexOf(b)), old = pool.filter(b => s.done[b.id] >= 3).sort((a, b) => (s.done[a.id + '_n'] || 0) - (s.done[b.id + '_n'] || 0) || s.week % 7 - 3); let added = 0;
  while (s.board.length < slots && (fresh.length || old.length) && added < 2) { if (fresh.length) s.board.push(fresh.shift().id); else { const b = old.shift(); s.board.push(b.id + '+' + ((s.done[b.id + '_n'] || 0) + 1)); } added++; }
}
