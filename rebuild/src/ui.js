import * as G from './engine.js';
import PH from './photos.json';
import { Studio, newDesign, outline, inkOn, SHAPES, CAPS, CAP_MATS, FONTS, LABELS, LAYOUTS, PATTERNS } from './studio3d.js';

const KEY = 'maison-de-muse-rebuild-v1'; // its own save slot; the original game's saves are never touched
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = n => (n < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US'), usd2 = n => '$' + n.toFixed(2);
const stars = n => '<span class="stars" role="img" aria-label="' + n + ' out of 5 stars">' + '★'.repeat(n) + '<i>' + '★'.repeat(5 - n) + '</i></span>';
const N = G.N, pic = i => `background-image:url(${PH[i]})`, calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const tint = (hex, k) => { const c = parseInt(hex.slice(1), 16), t = k > 0 ? 255 : 0, a = Math.abs(k); return '#' + [16, 8, 0].map(s => Math.round(((c >> s) & 255) * (1 - a) + t * a).toString(16).padStart(2, '0')).join(''); };
const tick = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 9.5 7.2 14 15 4.5"/></svg>', cross = '<svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3l14 14M17 3 3 17"/></svg>';
let S = load(), view = 'briefs', fam = 'All', pick = null, tab = 'form', accs = false, busy = false, past = [], imgs = {}, S3 = null, last = null;
try { S3 = new Studio(); } catch (e) { S3 = null; }

function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return s?.v === 1 ? s : null; } catch (e) { return null; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
const photoOf = f => { const top = Object.entries(f).sort((a, b) => b[1] - a[1])[0]; if (!top) return null; const i = +top[0]; if (!imgs[i]) { imgs[i] = new Image(); imgs[i].src = PH[i]; } return imgs[i]; };
const ready = im => (!im || im.complete ? Promise.resolve() : im.decode().catch(() => { }));
const info = (d, a = G.analyse(d.formula)) => ({ name: d.name, house: S?.house || 'Maison de Muse', type: a.empty ? 'Eau de parfum' : G.typeOf(a.sum), juice: a.color });
const stills = new Map();
async function still(d, w, h, v = 'bottle') { // a rendered product shot, cached
  const k = JSON.stringify([d.name, d.design, d.formula, w, h, v, S?.house]); if (stills.has(k)) return stills.get(k);
  let u; if (S3) { const im = photoOf(d.formula); await ready(im); u = S3.photo(d.design, info(d), im, w, h, v, v === 'set' ? -.2 : -.34); }
  else { const c = d.design; u = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 100 140"><rect y="-20" width="100" height="140" fill="${c.ground}"/><g fill="${G.analyse(d.formula).color}">${outline(c.shape)}</g></svg>`); }
  if (stills.size > 40) stills.clear(); stills.set(k, u); return u;
}

// ---- Frame -------------------------------------------------------------
function top() {
  if (!S) { $('#top').innerHTML = ''; $('#top').hidden = true; $('#top').style.display = 'none'; return; }
  $('#top').style.display = ''; const making = ['scent', 'bottle', 'release', 'reveal'].includes(view), k = G.rankOf(S.rep), nx = G.RANKS[k + 1], p = nx ? (S.rep - G.RANKS[k].at) / (nx.at - G.RANKS[k].at) : 1;
  document.body.classList.toggle('tabbed', !making);
  const house = making && view !== 'reveal' ? `<button class="house" data-do="leave" style="font:500 16px/1 'Instrument Sans';letter-spacing:0;text-transform:none">← ${view === 'scent' ? 'Leave' : view === 'bottle' ? 'Scent' : 'Bottle'}</button>` : `<span class="house" style="display:flex;align-items:center">${esc(S.house)}</span>`;
  $('#top').innerHTML = house + (making ? `<span></span>` : `<nav aria-label="Main">${[['briefs', 'Briefs'], ['shelf', 'Shelf'], ['materials', 'Materials']].map(([v, t]) => `<button data-go="${v}" ${view === v ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav>`) + `<div class="hud"><span class="rank" title="${nx ? nx.at - S.rep + ' reputation to ' + nx.name : 'Top rank'}">${G.RANKS[k].name}<i><b style="width:${p * 100}%"></b></i></span><b class="num" style="font-weight:600">${usd(S.cash)}</b><button class="menu" data-do="menu" aria-label="Menu"><svg width="22" height="14" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 2h22M0 12h22"/></svg></button></div>`;
}
function go(v) { if (busy) return; view = v; if (S3 && S3.live) S3.unmount(); close(); render(); main.focus({ preventScroll: true }); }
function render() { top(); if (!S) return welcome(); ({ briefs, shelf, materials, scent, bottle, release, reveal })[view](); }

// ---- Sheets ------------------------------------------------------------
let back = null, onclose = null;
function sheet(title, body, acts = '', cb) { back = document.activeElement; onclose = cb; const s = $('#sheet'); s.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="top"><h2>${esc(title)}</h2><button class="x" data-do="close" aria-label="Close">${cross}</button></div>${body}${acts ? `<div class="acts">${acts}</div>` : ''}</div>`; s.hidden = false; s.querySelector('.x').focus({ preventScroll: true }); }
function close() { const s = $('#sheet'); if (s.hidden) return; s.hidden = true; s.innerHTML = ''; back?.isConnected && back.focus?.({ preventScroll: true }); const c = onclose; onclose = null; c?.(); }

// ---- Welcome -----------------------------------------------------------
const helloDesign = () => ({ ...newDesign(), shape: 'disc', cap: 'sphere', capMat: 'ash', ground: '#ee9dbb', layout: 'centre', labelColor: '#5b0f24', height: .5 });
function welcome() {
  document.body.classList.remove('tabbed');
  main.innerHTML = `<section class="hello"><div class="stage" style="background:#ee9dbb"></div><form id="open"><h1>Name your perfume house</h1><p>People will come to you with a memory, a mood or a complaint. You make the scent. Then you make the bottle.</p><label for="house">House name<input class="field" id="house" maxlength="22" value="Maison de Muse" autocomplete="off"></label><button class="btn">Open the doors</button></form></section>`;
  const st = $('.stage'), show = () => S3?.build(helloDesign(), { name: $('#house').value || ' ', house: '', type: 'Est. today', juice: '#e2486f' });
  if (S3) { S3.view = 'bottle'; S3.yaw = -.3; show(); S3.mount(st); } $('#house').oninput = show;
  $('#open').onsubmit = e => { e.preventDefault(); S = G.newGame($('#house').value.trim() || 'Maison de Muse'); save(); go('briefs'); };
}

// ---- Briefs ------------------------------------------------------------
const weekBtn = () => `<button class="btn" data-do="week">Open for week ${S.week}</button>`;
const trendLine = () => { const t = G.trendOf(S.week), left = 4 - (S.week - 1) % 4; return `<p><b>${t[0]}.</b> ${t[2]} ${t[1]} scents sell faster for ${left} more week${left > 1 ? 's' : ''}.</p>`; };
function briefs() {
  const list = S.board.map(G.briefOf);
  main.innerHTML = (list.length ? `<section class="briefs">${list.map(b => { const c = G.FAM_COLOR[b.color], on = S.draft?.key === b.key; return `<article class="brief" style="--c:${c};--k:${inkOn(c)}"><div class="who"><span><b>${esc(b.who)}</b>${esc(b.job)}</span><b class="num">${usd(b.fee)}</b></div><blockquote>${esc(b.text)}</blockquote><ul>${b.req.map(r => `<li>${G.reqText(r)}</li>`).join('')}<li>${G.WISH[b.wish][0]}</li></ul><button class="btn" data-take="${b.key}">${on ? 'Keep working on it' : 'Take the brief'}</button></article>`; }).join('')}</section>` : `<section class="none"><h1>No one’s waiting</h1><p>New clients arrive when you open the shop for the week. Until then, make something for yourself.</p></section>`)
    + `<div class="foot">${trendLine()}<button class="btn line" data-do="own">${S.draft && !S.draft.key ? 'Back to your own scent' : 'Make your own'}</button>${weekBtn()}</div>`;
}
const blank = key => ({ key, name: '', formula: {}, design: { ...newDesign(), ground: '' }, step: 'scent' });
function start(key) {
  const run = () => { S.draft = blank(key); past = []; fam = 'All'; save(); go('scent'); };
  if (S.draft && S.draft.key === key) return go(S.draft.step === 'release' && key ? 'bottle' : S.draft.step);
  if (S.draft && G.total(S.draft.formula)) { pending = run; const w = S.draft.key ? G.briefOf(S.draft.key).who : 'your own scent'; return sheet('Start over?', `<p>You have an unfinished blend for ${esc(w)}. Starting this one pours it away.</p>`, `<button class="btn line" data-do="close">Keep it</button><button class="btn" data-do="yes">Pour it away</button>`); } run();
}
let pending = null;

// ---- Scent -------------------------------------------------------------
const word = (v, l) => l.find(x => v >= x[0])[1];
function scent() {
  const d = S.draft; d.step = 'scent'; const b = d.key && G.briefOf(d.key);
  main.innerHTML = `<section class="work"><div class="lab"><div class="mix"><div class="beaker"><div class="wall" id="wall"></div><div class="marks">${[.25, .5, .75].map(k => `<span style="bottom:${k * 100}%"></span>`).join('')}</div><div class="hint" id="hint">Tap a material to add a drop. Hold to pour.</div></div><div class="pour"><div class="kind" id="kind"></div><ul id="pour"></ul></div></div><div class="wear"><svg id="wear" aria-hidden="true"></svg><div class="phase" id="phase"></div></div></div>
  <div class="side"><div class="ask">${b ? `<p class="q"><b>${esc(b.who)}.</b> ${esc(b.text)}</p>` : '<p class="q"><b>Your own scent.</b> No brief. Make something people will want.</p>'}<ul class="need" id="need"></ul><p class="note" id="note" aria-live="polite"></p></div><div class="fams" id="fams"></div><div class="pal" id="pal"></div><div class="go"><button class="btn line" data-do="empty">Empty</button><button class="btn" data-do="tobottle" id="next">Choose the bottle</button></div></div></section>`;
  palette(); mixture(); const w = $('#wall');
  let drag = null; w.onpointerdown = e => { const l = e.target.closest('.lay'); if (!l) return; drag = { i: +l.dataset.i, y: e.clientY, n: d.formula[l.dataset.i], u: w.clientHeight / G.CAP }; w.setPointerCapture(e.pointerId); };
  w.onpointermove = e => { if (!drag) return; const n = Math.max(1, Math.min(drag.n + Math.round((drag.y - e.clientY) / drag.u), G.CAP - G.total(d.formula) + (d.formula[drag.i] || 0))); if (n !== d.formula[drag.i]) { d.formula[drag.i] = n; mixture(); } }; w.onpointerup = w.onpointercancel = () => { drag = null; };
  const sv = $('#wear'), scrub = e => { const r = sv.getBoundingClientRect(); wearAt = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) ** 2 * 12; wear(); }; sv.onpointermove = e => (e.buttons || e.pointerType === 'mouse') && scrub(e); sv.onpointerdown = scrub; sv.onpointerleave = () => { wearAt = null; wear(); };
}
let wearAt = null, hold = 0;
function palette() {
  const own = N.filter(n => S.owned.includes(n.id)), fs = ['All', ...G.FAMS.filter(f => own.some(n => n.fam === f))]; if (!fs.includes(fam)) fam = 'All';
  $('#fams').innerHTML = fs.map(f => `<button data-fam="${f}" aria-pressed="${f === fam}">${f}</button>`).join('');
  $('#pal').innerHTML = own.filter(n => fam === 'All' || n.fam === fam).sort((a, b) => G.FAMS.indexOf(a.fam) - G.FAMS.indexOf(b.fam)).map(n => `<button class="mat" data-add="${n.id}" style="${pic(n.id)}"><b>${n.name}</b></button>`).join('');
}
function add(i) {
  const f = S.draft.formula; if (G.total(f) >= G.CAP) { stop(); return toast('The vessel is full.'); } if (!f[i] && Object.keys(f).length >= G.MAX_NOTES) { stop(); return toast('Six materials is the limit. Take one out first.'); }
  f[i] = (f[i] || 0) + 1; const w = $('.beaker'); if (w && !calm()) { const p = document.createElement('i'); p.className = 'drop'; p.style.cssText = `background:${N[i].color};--y:${w.clientHeight * (1 - (G.total(f) - 1) / G.CAP) - 8}px`; w.append(p); setTimeout(() => p.remove(), 330); } mixture();
}
const stop = () => { clearInterval(hold); clearTimeout(hold); hold = 0; };
const famWords = m => Object.entries(m).sort((a, b) => b[1] - a[1]).filter((x, i) => x[1] > .2 || !i).slice(0, 2).map(x => x[0].toLowerCase()).join(', ');
function mixture() {
  const d = S.draft, f = d.formula, a = G.analyse(f), b = d.key && G.briefOf(d.key), order = Object.entries(f).sort((x, y) => 'BHT'.indexOf(N[x[0]].layer) - 'BHT'.indexOf(N[y[0]].layer)), w = $('#wall');
  $('.lab').style.setProperty('--c', a.empty ? '#ececea' : tint(a.color, .62)); $('#hint').hidden = !a.empty; $('#hint').style.display = a.empty ? '' : 'none';
  const want = order.map(x => x[0]); $$('#wall .lay').forEach(l => want.includes(l.dataset.i) || l.remove());
  want.forEach((i, k) => { let l = $(`#wall .lay[data-i="${i}"]`); if (!l) { l = document.createElement('div'); l.className = 'lay'; l.dataset.i = i; l.style.cssText = pic(i) + ';height:0'; l.offsetHeight; } if (w.children[k] !== l) w.insertBefore(l, w.children[k] || null); requestAnimationFrame(() => { l.style.height = (f[i] || 0) / G.CAP * 100 + '%'; }); });
  $('#kind').innerHTML = a.empty ? '' : `<h2>${G.typeOf(a.sum)}</h2><p>${a.sum} of ${G.CAP} drops</p>`;
  $('#pour').innerHTML = order.slice().reverse().map(([i, n]) => `<li><b>${N[i].name}</b><button data-sub="${i}" aria-label="Less ${N[i].name}">−</button><span class="num">${n}</span><button data-plus="${i}" aria-label="More ${N[i].name}">+</button></li>`).join('');
  $$('#pal .mat').forEach(m => { const n = f[m.dataset.add], e = m.querySelector('em'); if (n) e ? e.textContent = n : m.insertAdjacentHTML('beforeend', `<em class="num">${n}</em>`); else e?.remove(); });
  const rows = b ? b.req.map(r => [G.reqText(r), G.reqScore(r, a)]) : G.CROWDS.map(c => [c.name + ' would wear it', a.empty ? 0 : Math.min(1, G.crowdFit(a, c) * 1.15)]).sort((x, y) => y[1] - x[1]).slice(0, 3); rows.push(['Well balanced', a.empty ? 0 : Math.min(1, Math.max(0, (a.balance - 30) / 52))]);
  $('#need').innerHTML = rows.map(([t, s]) => `<li class="${s > .985 ? 'ok' : ''}" style="--s:${s.toFixed(3)}"><span>${t}</span>${tick}</li>`).join('');
  a.accords.forEach(x => { if (!S.known.includes(x.i)) { S.known.push(x.i); S.rep += 1; toast('New accord: ' + x.name); top(); } });
  $('#note').textContent = a.empty ? '' : a.note || (a.accords.length ? a.accords.map((x, i, l) => (i ? (i === l.length - 1 ? ' and ' : ', ') + x.name.toLowerCase() : x.name)).join('') + (a.accords.length > 1 ? ' accords' : ' accord') + ' in the blend' : a.sum < G.MIN ? `${G.MIN - a.sum} more drops to fill a bottle` : `Lasts about ${Math.round(a.hours)} hours, ${word(a.strength, [[80, 'fills a room'], [62, 'noticed nearby'], [0, 'close to the skin']])}`);
  $('#next').disabled = a.sum < G.MIN || a.e.length < 2; wear(a); save();
}
function wear(a = G.analyse(S.draft.formula)) {
  const sv = $('#wear'); if (!sv) return; const W = sv.clientWidth, H = sv.clientHeight, X = t => Math.sqrt(t / 12) * W; sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
  if (a.empty) { sv.innerHTML = `<path d="M0 ${H - 1}H${W}" stroke="rgba(20,20,20,.25)" stroke-width="2"/>`; $('#phase').innerHTML = '<div><b>First minute</b></div><div><b>Two hours in</b></div><div><b>End of the day</b></div>'; return; }
  const top = Math.max(.8, ...a.curve.map(c => c.v.reduce((x, y) => x + y, 0))), base = a.curve.map(() => 0); let o = '';
  a.e.map((x, i) => i).sort((p, q) => 'BHT'.indexOf(a.e[p].n.layer) - 'BHT'.indexOf(a.e[q].n.layer)).forEach(i => { const lo = a.curve.map((c, k) => [X(c.t), H - base[k] / top * H]), hi = a.curve.map((c, k) => { base[k] += c.v[i]; return [X(c.t), H - base[k] / top * H]; }); const line = p => p.slice(1).map((q, k) => { const m = (p[k][0] + q[0]) / 2; return `C${m} ${p[k][1]} ${m} ${q[1]} ${q[0]} ${q[1]}`; }).join(''); const r = lo.slice().reverse(); o += `<path d="M${hi[0]}${line(hi)}L${r[0]}${line(r)}Z" fill="${a.e[i].n.color}"/>`; });
  if (wearAt != null) o += `<path d="M${X(wearAt)} 0V${H}" stroke="#141414" stroke-width="2"/>`; sv.innerHTML = o;
  const ph = [['First minute', a.mix.open], ['Two hours in', a.mix.heart], [a.hours < 8 ? 'What’s left' : 'End of the day', a.mix.base]]; $('#phase').innerHTML = wearAt == null ? ph.map(([t, m]) => `<div><b>${t}</b>${famWords(m)}</div>`).join('') : `<div style="grid-column:1/-1;text-align:left"><b>${wearAt < .15 ? 'First minute' : wearAt < 1 ? Math.round(wearAt * 60) + ' minutes in' : wearAt.toFixed(1).replace('.0', '') + ' hours in'}</b>${wearAt > a.hours + .5 ? 'almost gone' : famWords(a.mixAt(wearAt))}</div>`;
}

// ---- Bottle studio -----------------------------------------------------
const GLASS = ['#ffffff', '#dfe7ea', '#f0b9c6', '#e2486f', '#d8432b', '#f08a1d', '#f2c500', '#c9762c', '#7a3f16', '#a9c23a', '#4f8a43', '#1f4a3a', '#7fc4b4', '#3f7fd0', '#1f3d8a', '#8f7bd0', '#4a2a6a', '#8d9096', '#3a3a3e', '#141416', '#efe6d6', '#c7a98a', '#7b1f2f', '#b8d4e8'];
const PAINT = ['#ffffff', '#f4f3f0', '#efe2c8', '#f3b8cb', '#ee7fb0', '#d8432b', '#7b1f2f', '#f08a1d', '#f2c500', '#a9c23a', '#4f8a43', '#1f4a3a', '#7fc4b4', '#b8d4e8', '#3f7fd0', '#1f3d8a', '#b3a1dc', '#4a2a6a', '#c98a4b', '#7a3f16', '#d5d2cc', '#8d9096', '#3a3a3e', '#141414'];
const sw = (k, list, v) => `<div class="sw">${list.map(c => `<button data-set="${k}:${c}" aria-pressed="${c === v}" aria-label="Color ${c}" style="--c:${c};--k:${inkOn(c)}"></button>`).join('')}</div>`;
const pickr = (k, list, v, draw, cls = '') => `<div class="forms ${cls}">${list.map(([id, t]) => `<button data-set="${k}:${id}" aria-pressed="${id === v}">${draw ? draw(id) : ''}${t}</button>`).join('')}</div>`;
const slide = (k, v, a, b, t) => `<div><h3>${t}</h3><input type="range" id="r-${k}" data-range="${k}" min="0" max="1" step="0.01" value="${v}" aria-label="${t}"><div class="ends"><span>${a}</span><span>${b}</span></div></div>`;
const capIcon = id => `<svg viewBox="0 0 60 60" aria-hidden="true">${{ cylinder: '<rect x="16" y="14" width="28" height="34"/>', block: '<rect x="12" y="18" width="36" height="30"/>', sphere: '<circle cx="30" cy="30" r="18"/>', dome: '<path d="M12 48V32a18 18 0 0136 0v16z"/>', coin: '<rect x="6" y="34" width="48" height="14" rx="2"/>', tower: '<rect x="21" y="4" width="18" height="44"/>', stone: '<path d="M8 38c0-12 10-20 24-19s22 8 21 18-10 12-24 12S8 47 8 38z"/>', ribbed: '<path d="M14 14h5v34h-5zM21 14h5v34h-5zM28 14h5v34h-5zM35 14h5v34h-5zM42 14h5v34h-5z"/>' }[id]}</svg>`;
const patIcon = id => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 4h32v52H14z" opacity=".22"/>${{ plain: '', frame: '<path d="M18 8h24v44H18zM22 12v36h16V12z" fill-rule="evenodd"/>', split: '<path d="M14 32h32v24H14z"/>', stripe: '<path d="M19 4h5v52h-5zM29 4h5v52h-5zM39 4h5v52h-5z"/>', arc: '<path d="M46 26a30 30 0 00-30 30h30z"/>', check: '<path d="M14 4h11v13H14zM25 17h10v13H25zM35 4h11v13H35zM14 30h11v13H14zM35 30h11v13H35zM25 43h10v13H25z"/>', photo: '<circle cx="24" cy="20" r="7"/><circle cx="36" cy="32" r="8"/><circle cx="23" cy="43" r="8"/>' }[id]}</svg>`;
const NAMES = ['Sunday', 'Low Tide', 'Paper Moon', 'Good Coat', 'Third Coffee', 'Loud Garden', 'Slow Train', 'North Window', 'Borrowed Shirt', 'Salt House', 'Late Checkout', 'Blue Hour'];
function bottle() {
  const d = S.draft, a = G.analyse(d.formula), b = d.key && G.briefOf(d.key); d.step = 'bottle';
  if (!d.design.ground) d.design.ground = tint(a.color, .58); if (!d.name) d.name = NAMES[(S.week * 5 + S.shelf.length + S.past.length + S.board.length) % NAMES.length];
  main.innerHTML = `<section class="work bottle"><div class="stage" style="background:${d.design.ground}"><div class="wish" id="wish"></div><div class="views">${[['set', 'Together'], ['bottle', 'Bottle'], ['box', 'Box']].map(([v, t]) => `<button data-view="${v}">${t}</button>`).join('')}</div><div class="tools"><button data-do="undo" id="undo">Undo</button><button data-do="shuffle">Shuffle</button><button data-do="snap">Save<span> photo</span></button></div></div>
  <div class="side"><div class="name"><label for="nm" class="mute">Name</label><input class="field" id="nm" maxlength="24" value="${esc(d.name)}" autocomplete="off"></div><div class="tabs" role="tablist">${[['form', 'Glass'], ['cap', 'Cap'], ['label', 'Label'], ['box', 'Box'], ['set', 'Backdrop']].map(([k, t]) => `<button role="tab" data-tab="${k}">${t}</button>`).join('')}</div><div class="opts" id="opts"></div><div class="go"><button class="btn" data-do="${b ? 'send' : 'torelease'}">${b ? 'Send it to ' + esc(b.who.replace(/^The /, 'the ').split(' ')[0] === 'the' ? 'the museum' : b.who.startsWith('Hotel') ? 'the hotel' : b.who.split(' ')[0]) : 'Set the price'}</button></div></div></section>`;
  if (S3) { S3.view = tab === 'box' ? 'box' : tab === 'set' ? 'set' : 'bottle'; S3.yaw = -.32; S3.pitch = .1; S3.at = null; dress(true); S3.mount($('.stage')); } else still(d, 600, 700).then(u => $('.stage')?.insertAdjacentHTML('afterbegin', `<img class="still" alt="" src="${u}">`));
  options(); $('#nm').oninput = e => { d.name = e.target.value.trim() || 'Untitled'; clearTimeout(bottle.t); bottle.t = setTimeout(() => dress(), 120); };
}
async function dress(first) { const d = S.draft; if (!d) return; const b = d.key && G.briefOf(d.key); save(); $('#undo').disabled = !past.length; $('#undo').style.opacity = past.length ? 1 : .35; const st = $('.stage'), k = inkOn(d.design.ground); st.style.color = k; if (b) { const ok = G.WISH[b.wish][1](d.design); $('#wish').innerHTML = `${esc(b.who.split(' ')[0] === 'The' || b.who.startsWith('Hotel') ? 'They' : b.who.split(' ')[0])} would like<b>${G.WISH[b.wish][0]}${ok ? tick : ''}</b>`; } $$('[data-view]').forEach(v => v.setAttribute('aria-pressed', v.dataset.view === S3?.view)); if (!S3) return; if (d.design.pattern === 'photo') await ready(photoOf(d.formula)); if (view !== 'bottle' || !S.draft) return; S3.build(d.design, info(d), photoOf(d.formula)); if (!first && !calm()) { S3.pop = 1; S3.kick(); } }
function options() {
  const c = S.draft.design, o = $('#opts'), y = o.scrollTop; $$('[data-tab]').forEach(t => t.setAttribute('aria-selected', t.dataset.tab === tab));
  o.innerHTML = {
    form: () => `<div>${pickr('shape', SHAPES, c.shape, id => `<svg viewBox="12 0 76 92" aria-hidden="true">${outline(id)}</svg>`)}</div>${slide('height', c.height, 'Squat', 'Tall', 'Height')}<div><h3>Finish</h3>${pickr('finish', [['clear', 'Clear'], ['frosted', 'Frosted'], ['lacquer', 'Lacquered']], c.finish, null, 'three')}</div><div><h3>Glass color</h3>${sw('glass', GLASS, c.glass)}</div>${c.finish === 'lacquer' ? '' : slide('tint', c.tint, 'Colorless', 'Deep', 'Depth of color')}`,
    cap: () => `<div>${pickr('cap', CAPS, c.cap, capIcon, 'four')}</div>${slide('capSize', c.capSize, 'Slim', 'Chunky', 'Size')}<div><h3>Material</h3><div class="mats">${CAP_MATS.map(([id, t, h]) => `<button data-set="capMat:${id}" aria-pressed="${id === c.capMat}"><i style="--c:${{ steel: 'linear-gradient(100deg,#8e9298,#f6f7f8 40%,#a5a9af 70%,#dfe1e4)', gold: 'linear-gradient(100deg,#a97a2c,#f7dfa4 40%,#c08f3e 70%,#ecc77f)', marble: 'linear-gradient(120deg,#f2f0ed 30%,#b9b8bb 34%,#f2f0ed 40%,#efedea 70%,#cbcacc 72%,#f2f0ed 76%)', ash: 'repeating-linear-gradient(92deg,#d9b98c 0 5px,#cda976 6px 7px,#e0c499 8px 12px)', walnut: 'repeating-linear-gradient(92deg,#6d4630 0 5px,#58361f 6px 7px,#7b5239 8px 12px)' }[id] || h || c.glass}"></i>${t}</button>`).join('')}</div></div>`,
    label: () => `<div>${pickr('label', LABELS, c.label, null, 'four')}</div>${c.label === 'none' ? '<p class="mute">Nothing on the glass. The box still carries the name.</p>' : ''}<div><h3>Layout</h3>${pickr('layout', LAYOUTS, c.layout)}</div><div><h3>Lettering</h3><div class="forms three">${FONTS.map(([f, t]) => `<button class="ty" data-set="font:${f}" aria-pressed="${f === c.font}" style="font-family:'${f}'" aria-label="${t}">${f === 'Syncopate' ? 'Muse' : 'Muse'}</button>`).join('')}</div></div>${c.label === 'none' || c.label === 'plate' ? '' : `<div><h3>${c.label === 'paper' ? 'Paper' : 'Ink'} color</h3>${sw('labelColor', PAINT, c.labelColor)}</div>`}`,
    box: () => `<div>${pickr('pattern', PATTERNS, c.pattern, patIcon, 'four')}</div>${c.pattern === 'photo' ? '<p class="mute">Wrapped in a photograph of your strongest material.</p>' : ''}<div><h3>Main color</h3>${sw('boxA', PAINT, c.boxA)}</div><div><h3>Second color</h3>${sw('boxB', PAINT, c.boxB)}</div>`,
    set: () => `<div><h3>Backdrop</h3>${sw('ground', [...new Set([tint(G.analyse(S.draft.formula).color, .58), ...PAINT.map((p, i) => (i % 2 ? p : tint(p, .35))), '#e9e4dc', '#cfd9d2', '#dbe2f6', '#f7dfe6'])].slice(0, 24), c.ground)}</div><p class="mute">This is the color behind your fragrance on the shelf.</p>`,
  }[tab](); $$('.forms.three').forEach(e => { e.style.gridTemplateColumns = 'repeat(3,minmax(0,1fr))'; }); o.scrollTop = y;
}
const remember = () => { past.push(JSON.stringify(S.draft.design)); if (past.length > 40) past.shift(); };
// Shuffle draws from considered combinations rather than pure chance
const LOOKS = [
  { shape: 'slab', cap: 'block', capMat: 'black', finish: 'clear', tint: 0, layout: 'corner', font: 'Instrument Sans', label: 'print', pattern: 'split', boxA: '#ffffff', boxB: '#141414' }, { shape: 'disc', cap: 'sphere', capMat: 'ash', finish: 'clear', tint: 0, layout: 'centre', font: 'Jost', label: 'print', pattern: 'arc', boxA: '#f3b8cb', boxB: '#d8432b' },
  { shape: 'column', cap: 'tower', capMat: 'gold', finish: 'frosted', tint: .15, layout: 'side', font: 'Italiana', label: 'print', pattern: 'frame', boxA: '#efe2c8', boxB: '#7b1f2f' }, { shape: 'arch', cap: 'dome', capMat: 'match', finish: 'lacquer', glass: '#3f7fd0', layout: 'big', font: 'Jost', label: 'print', labelColor: '#ffffff', pattern: 'check', boxA: '#b8d4e8', boxB: '#3f7fd0' },
  { shape: 'shoulder', cap: 'cylinder', capMat: 'black', finish: 'clear', tint: .75, glass: '#7a3f16', layout: 'centre', font: 'Bodoni Moda', label: 'paper', labelColor: '#f4f3f0', pattern: 'plain', boxA: '#f4f3f0', boxB: '#7a3f16' }, { shape: 'flute', cap: 'ribbed', capMat: 'steel', finish: 'clear', tint: 0, layout: 'mono', font: 'Bodoni Moda', label: 'plate', pattern: 'stripe', boxA: '#ffffff', boxB: '#1f4a3a' },
  { shape: 'pebble', cap: 'stone', capMat: 'marble', finish: 'frosted', tint: .4, glass: '#7fc4b4', layout: 'centre', font: 'Instrument Sans', label: 'print', pattern: 'photo', boxA: '#ffffff', boxB: '#7fc4b4' }, { shape: 'facet', cap: 'coin', capMat: 'gold', finish: 'clear', tint: .7, glass: '#1f4a3a', layout: 'centre', font: 'Italiana', label: 'print', labelColor: '#efe2c8', pattern: 'frame', boxA: '#1f4a3a', boxB: '#c98a4b' },
  { shape: 'orb', cap: 'sphere', capMat: 'walnut', finish: 'clear', tint: 0, layout: 'centre', font: 'Pinyon Script', label: 'print', pattern: 'split', boxA: '#f4f3f0', boxB: '#f08a1d' }, { shape: 'cube', cap: 'block', capMat: 'walnut', finish: 'clear', tint: .2, glass: '#f2c500', layout: 'big', font: 'Instrument Sans', label: 'print', pattern: 'plain', boxA: '#f2c500', boxB: '#141414' },
];
let look = Math.floor(Math.random() * LOOKS.length);
async function snap() {
  const d = S.draft; if (!S3) return; const u = await still(d, 1200, 1500, S3.view), n = (d.name || 'fragrance').replace(/[^\w -]/g, '') + '.jpg'; bottleBack(); await give(n, u);
}
function bottleBack() { if (view !== 'bottle' || !S3) return; const v = S3.view, y = S3.yaw; dress(true); S3.view = v; S3.yaw = y; S3.mount($('.stage')); S3.build(S.draft.design, info(S.draft), photoOf(S.draft.formula)); }
async function give(filename, data) { // hosted page asks first; a normal site just downloads
  const blob = data.startsWith('data:') ? new Blob([Uint8Array.from(atob(data.split(',')[1]), c => c.charCodeAt(0))], { type: 'image/jpeg' }) : new Blob([data], { type: 'application/json' });
  try { if (window.claude?.use) { const dl = await window.claude.use('downloads'); if (!dl) return toast('Saving files isn’t available here.'); await dl.save({ filename, data: blob }); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); } catch (e) { toast('Not saved.'); }
}

// ---- The client opens the box -----------------------------------------
const SAY = {
  5: ['Oh. Oh, that’s it. That is exactly it.', 'I had to sit down for a minute. How did you do that?', 'I’m not going to say anything clever. I just love it.'], 4: ['This is lovely. I’ve already worn it twice.', 'Very close to the picture in my head. I’ll take it.', 'Yes. My sister has tried to steal it already.'],
  3: ['It’s good. It isn’t quite the thing I meant, but it’s good.', 'I like it. I keep waiting for it to become the other thing I described.'], 2: ['I can see what you were going for. This isn’t it.', 'Hm. No. But I’d like you to try again.'], 1: ['Did you read what I wrote?', 'This belongs to somebody else.'],
};
async function send() {
  const d = S.draft, b = G.briefOf(d.key), a = G.analyse(d.formula), j = G.judge(b, a, d.design); if (G.total(d.formula) < G.MIN) return go('scent');
  last = { b, j, d: JSON.parse(JSON.stringify(d)), line: SAY[j.stars][(S.week + b.id.length) % SAY[j.stars].length] };
  if (j.stars >= 3) { const was = G.rankOf(S.rep); S.cash += j.pay; S.rep += j.rep; S.done[b.id] = Math.max(S.done[b.id] || 0, j.stars); if (d.key.includes('+')) S.done[b.id + '_n'] = (S.done[b.id + '_n'] || 0) + 1; S.board = S.board.filter(k => k !== d.key); S.past.push({ name: d.name, for: b.who, stars: j.stars }); last.up = G.rankOf(S.rep) > was; last.gifts = G.gifts(S); S.draft = null; } else S.rep = Math.max(0, S.rep + j.rep); save(); go('reveal');
}
function reveal() {
  if (!last) return go('briefs'); const { b, j, d, line } = last, won = j.stars >= 3;
  main.innerHTML = `<section class="half"><div class="stage" id="shot" style="background:${d.design.ground}"></div><div class="say">${stars(j.stars)}<blockquote>${esc(line)}</blockquote><p>${esc(b.who)}, on ${esc(d.name)}</p><ul class="facts">${[...j.parts.map(p => [G.reqText(p.r), p.s > .98 ? 'Yes' : p.s > .7 ? 'Nearly' : 'No']), [G.WISH[b.wish][0], j.wish ? 'Yes' : 'No']].map(([t, v]) => `<li><span>${t}</span><b>${v}</b></li>`).join('')}<li><span>Paid</span><b class="num">${won ? usd(j.pay) : 'Nothing yet'}</b></li><li><span>Reputation</span><b class="num">${j.rep > 0 ? '+' + j.rep : j.rep || 'No change'}</b></li></ul><div class="acts">${won ? `<button class="btn" data-do="keep" ${S.shelf.length >= G.SLOTS ? 'disabled' : ''}>${S.shelf.length >= G.SLOTS ? 'Shelf is full' : 'Sell it in the shop'}</button><button class="btn line" data-do="done">Back to briefs</button>` : `<button class="btn" data-do="again">Rework it</button><button class="btn line" data-do="drop">Turn down the brief</button>`}</div></div></section>`;
  shot(d, 'set'); if (last.up) { const g = last.gifts; last.up = false; setTimeout(() => rankUp(g), 1100); }
}
async function shot(d, v) { const e = $('#shot'), r = e.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), u = await still(d, Math.round(r.width * k), Math.round(r.height * k), v); if (e.isConnected) e.innerHTML = `<img class="still" alt="${esc(d.name)}, bottle and box" src="${u}">`; }
function rankUp(g = []) { const k = G.rankOf(S.rep), buy = N.filter(n => n.rank === k && !n.gift).length; sheet(G.RANKS[k].name, `<p>Word is getting around. ${k === 2 ? 'More clients will be waiting each week, and rent' : 'New clients will find you, and rent'} goes up to ${usd(G.rentOf(S.rep))}.${buy ? ` ${buy} more materials are for sale.` : ''}</p>${g.length ? `<div><h3 style="margin-bottom:8px">Suppliers sent you samples</h3><div class="gift">${g.map(n => `<div class="mat" style="${pic(n.id)}"><b>${n.name}</b></div>`).join('')}</div></div>` : ''}`, '<button class="btn" data-do="close">Carry on</button>'); }

// ---- Release -----------------------------------------------------------
let rel = null;
function release() {
  const d = S.draft, a = G.analyse(d.formula); d.step = 'release'; const fair = G.fairPrice(a); rel = rel?.name === d.name ? rel : { name: d.name, price: fair, batch: a.cost * 24 <= S.cash ? 24 : 12 };
  const crowd = G.CROWDS.map(c => [G.crowdFit(a, c), c]).sort((x, y) => y[0] - x[0])[0][1];
  main.innerHTML = `<section class="half"><div class="stage" id="shot" style="background:${d.design.ground}"></div><div class="say"><div><h2>${esc(d.name)}</h2><p>${G.typeOf(a.sum)}. ${crowd.name} will reach for this first.</p></div><div><label for="price" class="mute">Price per bottle</label><div class="price num" id="pv"></div><input type="range" id="price" min="30" max="260" step="5" value="${rel.price}"><p id="pn"></p></div><div><h3 style="font-size:16px;margin-bottom:8px">First batch</h3><div class="batch">${G.BATCHES.map(n => `<button data-batch="${n}" ${a.cost * n > S.cash ? 'disabled' : ''}><b>${n}</b>${usd(a.cost * n)}</button>`).join('')}</div></div><button class="btn" id="rb" data-do="release"></button></div></section>`;
  const up = () => { $('#pv').textContent = usd(rel.price); const q = rel.price / fair; $('#pn').textContent = `Costs ${usd2(a.cost)} to make. ` + (q > 1.45 ? 'Most people will put it back down.' : q > 1.15 ? 'Fewer buyers, more on each bottle.' : q < .75 ? 'It will fly out, for very little.' : 'About what people expect to pay.'); $$('[data-batch]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.batch === rel.batch)); const c = a.cost * rel.batch; $('#rb').textContent = c > S.cash ? 'Not enough money for a batch' : `Make ${rel.batch} bottles for ${usd(c)}`; $('#rb').disabled = c > S.cash; };
  release.up = up; up(); $('#price').oninput = e => { rel.price = +e.target.value; up(); }; shot(d, 'set');
}
function doRelease() { const d = S.draft, a = G.analyse(d.formula), c = a.cost * rel.batch; if (c > S.cash || S.shelf.length >= G.SLOTS) return; S.cash -= c; S.shelf.push({ id: 'p' + Date.now().toString(36), name: d.name, formula: d.formula, design: d.design, price: rel.price, stock: rel.batch, sold: 0, stars: 0, votes: 0, weeks: 0, last: null }); S.draft = null; rel = null; past = []; save(); go('shelf'); toast('On the shelf. Open the shop to sell it.'); }

// ---- Shelf -------------------------------------------------------------
const mood = p => (p.weeks < 3 ? 'New' : G.freshness(p) > .55 ? 'Known' : 'Old news');
function shelf() {
  const open = G.SLOTS - S.shelf.length;
  main.innerHTML = `<section class="shelf">${S.shelf.map(p => { const k = inkOn(p.design.ground); return `<button class="item" data-item="${p.id}" style="--c:${p.design.ground};--k:${k}"><span class="cap"><span><b>${esc(p.name)}</b><span class="num" data-stock="${p.id}">${p.stock ? p.stock + ' left' : 'Sold out'}</span></span><span class="num">${usd(p.price)}</span></span><span class="plus num" data-plusn="${p.id}"></span><span class="sub" data-sub-line="${p.id}">${p.votes ? stars(Math.round(p.stars / p.votes)) + '<br>' : ''}${mood(p)}${p.last != null ? ', sold ' + p.last + ' last week' : ''}</span></button>`; }).join('')}${open ? `<button class="item new" data-do="own"><svg width="34" height="34" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 3v28M3 17h28"/></svg><b style="font-weight:600">${S.draft && !S.draft.key ? 'Finish your scent' : 'Make a new scent'}</b><span class="mute">${open} of ${G.SLOTS} places free</span></button>` : ''}</section><div class="foot" id="foot">${trendLine()}${weekBtn()}</div>`;
  shelfShots();
}
async function shelfShots() { for (const p of S.shelf) { const e = $(`[data-item="${p.id}"]`); if (!e || view !== 'shelf') return; const r = e.getBoundingClientRect(), k = Math.min(1.5, devicePixelRatio || 1), u = await still(p, Math.round(r.width * k / 20) * 20, Math.round(r.height * k / 20) * 20); if (e.isConnected && !e.querySelector('img')) e.insertAdjacentHTML('afterbegin', `<img alt="" src="${u}">`); await new Promise(r => setTimeout(r)); } }
function item(id) {
  const p = S.shelf.find(x => x.id === id), a = G.analyse(p.formula), fair = G.fairPrice(a);
  sheet(p.name, `<div><p class="num">${G.typeOf(a.sum)}. ${Object.keys(p.formula).map(i => N[i].name).join(', ')}.</p><p class="mute">${p.sold} sold in ${p.weeks} week${p.weeks === 1 ? '' : 's'}. ${mood(p) === 'Old news' ? 'Interest has cooled. Something new would do better in this spot.' : ''}</p></div><div><div class="price num" id="pv" style="font-size:52px">${usd(p.price)}</div><input type="range" id="ip" min="30" max="260" step="5" value="${p.price}" aria-label="Price"><p class="mute">People expect to pay about ${usd(fair)}.</p></div><div><h3 style="font-size:16px;margin-bottom:8px">Make more <span class="mute">(${p.stock} in stock)</span></h3><div class="batch">${G.BATCHES.map(n => `<button data-restock="${id}:${n}" ${a.cost * n > S.cash ? 'disabled' : ''}><b>+${n}</b>${usd(a.cost * n)}</button>`).join('')}</div></div>`, `<button class="btn line" data-retire="${id}">Take it off the shelf</button><button class="btn" data-do="close">Done</button>`, () => view === 'shelf' && !busy && render());
  $('#ip').oninput = e => { p.price = +e.target.value; $('#pv').textContent = usd(p.price); save(); };
}
async function week() {
  if (busy) return; if (!S.shelf.some(p => p.stock) && !week.sure) { pending = () => { week.sure = true; week(); }; return sheet('Nothing to sell', `<p>Your shelf is empty, so this week you’ll pay ${usd(G.rentOf(S.rep))} rent and sell nothing. New clients will still arrive.</p>`, '<button class="btn line" data-do="close">Not yet</button><button class="btn" data-do="yes">Open anyway</button>'); }
  week.sure = false; if (view !== 'shelf') go('shelf'); busy = true; const was = G.rankOf(S.rep), n0 = S.board.length, stock = Object.fromEntries(S.shelf.map(p => [p.id, p.stock])), r = G.runWeek(S), gifts = G.gifts(S); G.refill(S); save();
  const f = $('#foot'), D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']; f.innerHTML = `<b id="day" style="font-weight:600;min-width:96px"></b><div class="week">${D.map(() => '<i><b></b></i>').join('')}</div><button class="btn line" data-do="skip">Skip</button>`; week.skip = calm() || !r.sold; $$('#top button').forEach(b => { b.disabled = true; });
  const tot = {}; for (let i = 0; i < 7 && !week.skip; i++) {
    if (!f.isConnected) break; $('#day').textContent = D[i]; $$('.week i')[i].classList.add('on');
    for (const [id, n] of Object.entries(r.days[i].sold)) { stock[id] -= n; tot[id] = (tot[id] || 0) + n; const s = $(`[data-stock="${id}"]`), e = $(`[data-plusn="${id}"]`); if (s) s.textContent = stock[id] ? stock[id] + ' left' : 'Sold out'; if (e) { e.textContent = '+' + tot[id]; e.classList.add('on'); } }
    r.days[i].quotes.slice(-1).forEach(q => { const e = $(`[data-sub-line="${q.id}"]`); if (e) e.textContent = '“' + q.t + '”'; }); await new Promise(k => { week.wake = k; setTimeout(k, 850); });
  }
  busy = false; render(); const best = S.shelf.find(p => p.id === r.best), said = r.quotes.filter(q => q.st).sort(() => Math.random() - .5)[0], sold = S.shelf.filter(p => !p.stock && r.tally[p.id]?.sold);
  sheet('Week ' + r.week, `${said ? `<p style="font-size:22px;line-height:1.2;font-weight:500">“${esc(said.t)}”</p>` : ''}<ul class="facts"><li><span>Bottles sold</span><b class="num">${r.sold}</b></li><li><span>Sales</span><b class="num">${usd(r.sales)}</b></li><li><span>Rent</span><b class="num">${usd(-r.rent)}</b></li><li><span>${r.net < 0 ? 'Lost' : 'Kept'}</span><b class="num">${usd(Math.abs(r.net))}</b></li></ul><p>${[r.sold && best ? `${esc(best.name)} did best.` : '', sold.length ? `${sold.map(p => esc(p.name)).join(' and ')} sold out.` : '', S.board.length > n0 ? `${S.board.length - n0 > 1 ? 'New clients are' : 'A new client is'} waiting.` : '', r.rep ? `Reputation up ${r.rep}.` : ''].filter(Boolean).join(' ')}</p>`, `<button class="btn line" data-go="briefs">See the briefs</button><button class="btn" data-do="close">Carry on</button>`, () => { if (G.rankOf(S.rep) > was) setTimeout(() => rankUp(gifts), 60); });
}

// ---- Materials ---------------------------------------------------------
function materials() {
  const fs = ['All', ...G.FAMS]; if (!fs.includes(fam)) fam = 'All'; const k = G.rankOf(S.rep), list = N.filter(n => fam === 'All' || n.fam === fam).sort((a, b) => S.owned.includes(b.id) - S.owned.includes(a.id) || a.rank - b.rank || a.price - b.price); if (pick == null || !list.some(n => n.id === pick)) pick = (list.find(n => !S.owned.includes(n.id)) || list[0]).id;
  main.innerHTML = `<section class="lib"><div class="left"><div class="fams"><button data-acc="1" aria-pressed="${accs}">Accords ${S.known.length}/${G.ACCORDS.length}</button>${fs.map(f => `<button data-fam="${f}" aria-pressed="${!accs && f === fam}">${f}</button>`).join('')}</div>${accs ? `<div class="acc">${G.ACCORDS.slice().sort((a, b) => S.known.includes(b.i) - S.known.includes(a.i)).map(a => { const on = S.known.includes(a.i); return `<div class="ac ${on ? '' : 'un'}"><div style="${on || S.owned.includes(a.a) ? pic(a.a) : ''}">${on || S.owned.includes(a.a) ? '' : '?'}</div><div style="${on ? pic(a.b) : ''}">${on ? '' : '?'}</div><p><b>${on ? a.name : ''}</b>${on ? N[a.a].name + ' and ' + N[a.b].name.toLowerCase() : ''}</p></div>`; }).join('')}</div>` : `<div class="pal" id="pal">${list.map(n => { const o = S.owned.includes(n.id), lock = n.rank > k; return `<button class="mat ${lock && !o ? 'lock' : ''}" data-pick="${n.id}" style="${pic(n.id)}"><b>${n.name}</b>${o ? '' : `<span class="tag num">${lock ? G.RANKS[n.rank].name : n.gift ? 'Free soon' : usd(n.price)}</span>`}</button>`; }).join('')}</div>`}</div><aside class="info" id="info"></aside></section>`; about();
}
function aboutHTML() {
  if (accs) return `<div class="txt"><h2>Accords</h2><p>Some pairs become a third thing. Put at least two drops of each in the same blend to find one.</p><p>Accords make a blend smoother, and a few clients ask for them. The first half of a pair shows here once you own it.</p></div>`;
  const n = N[pick], o = S.owned.includes(n.id), lock = n.rank > G.rankOf(S.rep), a = G.analyse({ [n.id]: 14 }), top = Math.max(1.05, ...a.curve.map(c => c.v[0])), pts = a.curve.map(c => [Math.sqrt(c.t / 12) * 300, 68 - c.v[0] / top * 64]);
  return `<div class="pic" style="${pic(n.id)}"></div><div class="txt"><div><h2>${n.name}</h2><p>${n.desc}</p></div><div><svg class="fade" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 68L${pts.map(p => p.join(' ')).join('L')}L300 68Z" fill="${n.color}"/></svg><p class="mute">${{ T: 'Bright at first, then gone', H: 'Opens up in the first hour', B: 'Slow to arrive, last to leave' }[n.layer]}</p></div><ul class="facts"><li><span>Smells</span><b>${n.fam.toLowerCase()}, a little ${n.second.toLowerCase()}</b></li><li><span>Power</span><b>${word(n.pot, [[85, 'Overwhelming'], [74, 'Strong'], [60, 'Moderate'], [0, 'Delicate']])}</b></li><li><span>Cost per drop</span><b class="num">${usd2(n.cost / 11)}</b></li></ul>${o ? '<p>In your collection.</p>' : lock ? `<p>${n.gift ? 'Free' : 'For sale'} once you’re “${G.RANKS[n.rank].name}”.</p>` : `<button class="btn" data-buy="${n.id}" ${S.cash < n.price ? 'disabled' : ''}>${S.cash < n.price ? 'Costs ' + usd(n.price) : 'Buy for ' + usd(n.price)}</button>`}</div>`;
}
const about = () => { const e = $('#info'); if (e) { e.innerHTML = aboutHTML(); e.scrollTop = 0; } };

// ---- Menu --------------------------------------------------------------
function menu() { sheet(S.house, `<p class="num">Week ${S.week}. ${S.past.length} brief${S.past.length === 1 ? '' : 's'} delivered, ${S.known.length} accords found.</p><div class="rows"><button data-do="how">How it works</button><button data-do="export">Save a backup file</button><button data-do="import">Load a backup file</button><button data-do="reset">Close this house and start again</button></div><claude-share></claude-share>`); }
const how = () => sheet('How it works', '<p><b>Take a brief.</b> The bars on the right fill as your blend gets closer to what the client asked for.</p><p><b>Pour.</b> Light materials are smelled first and fade. Heavy ones arrive late and stay. More drops make it stronger. Drag a layer in the vessel to change it.</p><p><b>Dress it.</b> Clients care about the bottle too. A perfect score needs both.</p><p><b>Sell it.</b> Anything you make can go on the shelf. People get bored after a few weeks, so keep making new things.</p>', '<button class="btn" data-do="close">Got it</button>');

// ---- Input -------------------------------------------------------------
const DO = {
  close, menu, how, own: () => start(null), week, yes: () => { const p = pending; pending = null; onclose = null; close(); p?.(); }, skip: () => { week.skip = true; week.wake?.(); },
  leave: () => { save(); go(view === 'scent' ? 'briefs' : view === 'bottle' ? 'scent' : 'bottle'); }, empty: () => { S.draft.formula = {}; mixture(); }, tobottle: () => { tab = 'form'; go('bottle'); }, torelease: () => (S.shelf.length >= G.SLOTS ? sheet('The shelf is full', '<p>Take something off the shelf to make room for this one. Your scent is saved.</p>', '<button class="btn" data-go="shelf">Go to the shelf</button>') : go('release')), send,
  undo: () => { if (past.length) { S.draft.design = JSON.parse(past.pop()); options(); dress(); } }, shuffle: () => { remember(); look = (look + 1 + Math.floor(Math.random() * 3)) % LOOKS.length; S.draft.design = { ...newDesign(), ...LOOKS[look], height: .25 + Math.random() * .5, capSize: .3 + Math.random() * .5, ground: S.draft.design.ground }; options(); dress(); }, snap,
  keep: () => { S.draft = { ...last.d, key: null, step: 'release' }; save(); go('release'); }, done: () => go('briefs'), again: () => go('scent'), drop: () => { S.board = S.board.filter(k => k !== S.draft.key); S.draft = null; save(); go('briefs'); }, release: doRelease,
  export: () => give('maison-de-muse-backup.json', JSON.stringify(S)), import: () => $('#file').click(), reset: () => { pending = () => { S = null; try { localStorage.removeItem(KEY); } catch (e) { } stills.clear(); view = 'briefs'; render(); }; sheet('Close this house?', '<p>Everything you’ve made here will be gone. The original game’s saves aren’t affected.</p>', '<button class="btn line" data-do="close">Keep it</button><button class="btn" data-do="yes">Start again</button>'); },
};
document.addEventListener('click', e => {
  if (e.target.id === 'sheet') return close(); const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.do) return DO[d.do]?.(); if (d.go) return go(d.go); if (d.take) return start(d.take); if (d.fam) { fam = d.fam; accs = false; view === 'scent' ? (palette(), mixture()) : materials(); return; } if (d.acc) { accs = true; return materials(); }
  if (d.add && !e.detail) return add(+d.add); if (d.plus) return add(+d.plus); if (d.sub) { const f = S.draft.formula; if (--f[d.sub] < 1) delete f[d.sub]; return mixture(); }
  if (d.tab) { tab = d.tab; if (S3) { S3.view = tab === 'box' ? 'box' : tab === 'set' ? 'set' : 'bottle'; if (S3.goal) dress(true); } $('#opts').scrollTop = 0; return options(); } if (d.view) { if (S3) { S3.view = d.view; dress(true); } return; }
  if (d.set) { const i = d.set.indexOf(':'), k = d.set.slice(0, i), v = d.set.slice(i + 1), c = S.draft.design; if (c[k] === v) return; remember(); c[k] = v; if (k === 'glass' && v !== '#ffffff' && c.tint < .15) c.tint = .6; if (k === 'glass' && v === '#ffffff') c.tint = 0; if (k === 'label' && v === 'paper' && c.labelColor === '#141414') c.labelColor = '#ffffff'; if (k === 'label' && v === 'print' && c.labelColor === '#ffffff' && c.tint < .5 && c.finish !== 'lacquer') c.labelColor = '#141414'; options(); return dress(); }
  if (d.batch) { rel.batch = +d.batch; return release.up(); } if (d.item && !busy) return item(d.item); if (d.restock) { const [id, n] = d.restock.split(':'), p = S.shelf.find(x => x.id === id), c = G.analyse(p.formula).cost * n; if (c > S.cash) return; S.cash -= c; p.stock += +n; save(); top(); const cb = onclose; item(id); onclose = cb; return toast(n + ' more on the shelf.'); }
  if (d.retire) { S.shelf = S.shelf.filter(p => p.id !== d.retire); save(); return close(); }
  if (d.pick) { pick = +d.pick; if (innerWidth <= 700) return sheet(N[pick].name, `<div class="lib-sheet">${aboutHTML()}</div>`); return about(); } if (d.buy) { const n = N[d.buy]; if (S.cash < n.price) return; S.cash -= n.price; S.owned.push(n.id); save(); onclose = null; close(); top(); const y = $('#pal').scrollTop; materials(); $('#pal').scrollTop = y; toast(n.name + ' is yours.'); }
});
document.addEventListener('pointerdown', e => { const m = e.target.closest('[data-add]'); if (!m) return; const i = +m.dataset.add, x = e.clientX, y = e.clientY; let fired = false; stop(); const slow = setTimeout(() => { fired = true; add(i); if (!hold) return; hold = setInterval(() => add(i), 170); }, 330); hold = slow; const end = v => { document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end); document.removeEventListener('pointermove', mv); stop(); if (!fired && v.type === 'pointerup') add(i); }, mv = v => { if (Math.hypot(v.clientX - x, v.clientY - y) > 12) { stop(); fired = true; } }; document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); document.addEventListener('pointermove', mv); });
document.addEventListener('contextmenu', e => e.target.closest('.mat') && e.preventDefault());
document.addEventListener('input', e => { const k = e.target.dataset?.range; if (!k) return; if (!e.target._r) { remember(); e.target._r = 1; } S.draft.design[k] = +e.target.value; cancelAnimationFrame(dress.f); dress.f = requestAnimationFrame(() => dress(true)); }); document.addEventListener('change', e => { if (e.target.dataset?.range) e.target._r = 0; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') return close(); if (e.key === 'Tab' && !$('#sheet').hidden) { const f = [...$('#sheet').querySelectorAll('button:not(:disabled),input')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } });
$('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const s = JSON.parse(await f.text()); if (s?.v !== 1 || !Array.isArray(s.owned) || !Array.isArray(s.shelf) || !Array.isArray(s.board) || !Number.isFinite(s.cash)) throw 0; S = s; save(); stills.clear(); go('briefs'); toast('Backup loaded.'); } catch (x) { toast('That file isn’t a backup from this version.'); } };
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (view === 'scent') wear(); else if (view === 'shelf' && !busy && $('#sheet').hidden) shelf(); }, 200); });
window.claude?.hot?.snapshot?.(() => ({ S, view }));
if (location.hash === '#test') window.MM = { G, S3, get S() { return S; }, set S(v) { S = v; }, go, still };
Promise.all(FONTS.map(f => document.fonts.load(`${f[2]} 40px "${f[0]}"`))).catch(() => { }).then(() => { if (S?.draft && !S.draft.design) S.draft = null; render(); });
