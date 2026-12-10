/* Numeracy topic practice: shared helpers and pictures (SVG) used by every level's generators.
   Pictures are plain SVG strings, coloured through CSS classes so they work in light and dark mode. */
const pick = a => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => { a = Math.ceil(a); b = Math.floor(b); return a + Math.floor(Math.random() * (b - a + 1)); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const range = (a, b, s = 1) => { const r = []; for (let x = a; s > 0 ? x <= b : x >= b; x += s) r.push(x); return r; };
const sample = (a, n) => shuffle(a).slice(0, n);
const distinct = (n, f) => { const s = new Set(); let t = 0; while (s.size < n && t++ < 500) s.add(f()); return [...s]; };
const cap1 = s => s[0].toUpperCase() + s.slice(1);
const MINUS = '−';
/* numbers: commas from 10 000 up, a true minus sign, decimals with a point */
function fmt(n, dp) {
  if (dp !== undefined) n = Number(n.toFixed(dp));
  const neg = n < 0; n = Math.abs(n);
  let [i, d] = String(n).split('.');
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? MINUS : '') + i + (d ? '.' + d : '');
}
const ANS = s => `<span class="ans">${s}</span>`;
const BOX = '<span class="qbox">?</span>';
const box = s => `<span class="qbox">${s}</span>`;
const hl = s => `<span class="hl">${s}</span>`;
const frac = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const fracTxt = (n, d) => `${n}/${d}`;
const mixed = (w, n, d) => `${w}${frac(n, d)}`;
const NAMES = ['Amina', 'Ben', 'Callum', 'Daisy', 'Eilidh', 'Finn', 'Grace', 'Harris', 'Isla', 'Jamal', 'Kirsty', 'Leo', 'Maya', 'Noah', 'Orla', 'Priya', 'Ruaridh', 'Sofia', 'Tariq', 'Zara'];
const name = () => pick(NAMES);
const names2 = () => sample(NAMES, 2);
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function word(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + word(n % 100) : '');
  return word(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + word(n % 1000) : '');
}
const ORDW = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
const ordn = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
const plural = (n, s, p) => `${fmt(n)} ${n === 1 ? s : (p || s + 's')}`;
const money = p => p >= 100 ? '£' + (p % 100 ? (p / 100).toFixed(2) : p / 100) : p + 'p';
const FRACW = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'], 100: ['hundredth', 'hundredths'] };
const fracWord = (n, d) => `${word(n)} ${FRACW[d][n === 1 ? 0 : 1]}`;
/* a stage control value: 0 = beginning of level (smallest range) … last = end of level */
const stageOf = (opt, n) => opt === 'rand' ? rint(0, n - 1) : Number(opt);

/* ---------------- pictures ---------------- */
const COL = { red: '#d1495b', blue: '#3a6fd8', yellow: '#e9b43b', green: '#3a9d5d', purple: '#8a5cd6', orange: '#ef8a3c' };
const svg = (w, h, body, cls = '') => `<div class="vis ${cls}"><svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-hidden="true">${body}</svg></div>`;
const txt = (x, y, s, size = 22, cls = 't') => `<text x="${x}" y="${y}" class="${cls}" font-size="${size}">${s}</text>`;
function shape(kind, x, y, r, fill) {
  const f = fill ? `style="fill:${fill}"` : 'class="dot"';
  if (kind === 'square') return `<rect x="${x - r * .85}" y="${y - r * .85}" width="${r * 1.7}" height="${r * 1.7}" rx="3" ${f}/>`;
  if (kind === 'triangle') return `<polygon points="${x},${y - r} ${x + r * .95},${y + r * .75} ${x - r * .95},${y + r * .75}" ${f}/>`;
  if (kind === 'star') { let p = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" ${f}/>`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" ${f}/>`;
}
/* random, non-overlapping positions inside w × h */
function scatter(n, w, h, r) {
  for (let tries = 0; tries < 60; tries++) {
    const pts = []; let ok = true;
    for (let i = 0; i < n && ok; i++) {
      let placed = false;
      for (let t = 0; t < 200 && !placed; t++) {
        const p = [rint(r + 4, w - r - 4), rint(r + 4, h - r - 4)];
        if (pts.every(q => (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 > (2.3 * r) ** 2)) { pts.push(p); placed = true; }
      }
      ok = placed;
    }
    if (ok) return pts;
  }
  return range(0, n - 1).map(i => [r + 6 + (i % 8) * 2.6 * r, r + 6 + Math.floor(i / 8) * 2.6 * r]);
}
const DICE = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
/* dot patterns: dice (1–6), scatter (any), or two dice side by side for 7–12 */
function dots(n, style = 'scatter') {
  if (style === 'dice' && n <= 6) return svg(120, 120, `<rect x="2" y="2" width="116" height="116" rx="18" class="card"/>` + DICE[n].map(([c, r]) => shape('circle', 25 + c * 35, 25 + r * 35, 12)).join(''));
  if (style === 'dice') { const a = Math.min(6, n - 1), b = n - a; return svg(260, 120, `<rect x="2" y="2" width="116" height="116" rx="18" class="card"/><rect x="142" y="2" width="116" height="116" rx="18" class="card"/>` + DICE[a].map(([c, r]) => shape('circle', 25 + c * 35, 25 + r * 35, 12)).join('') + DICE[b].map(([c, r]) => shape('circle', 165 + c * 35, 25 + r * 35, 12)).join('')); }
  const w = n <= 5 ? 200 : n <= 10 ? 280 : 360, h = n <= 5 ? 130 : 170;
  return svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" class="card"/>` + scatter(n, w, h, 13).map(p => shape('circle', p[0], p[1], 13)).join(''));
}
/* ten frame(s): fill 'five' (row by row) or 'pair' (column pairs) */
function tenFrame(n, fill = 'five', opts = {}) {
  const frames = Math.max(1, Math.ceil(n / 10)), W = 5 * 44 + 8, gap = 16;
  let body = '';
  for (let f = 0; f < frames; f++) {
    const y0 = f * (2 * 44 + 8 + gap), m = Math.min(10, n - f * 10);
    body += `<rect x="1" y="${y0 + 1}" width="${W - 2}" height="${2 * 44 + 6}" rx="6" class="card"/>`;
    for (let c = 0; c < 5; c++) for (let r = 0; r < 2; r++) body += `<rect x="${4 + c * 44}" y="${y0 + 4 + r * 44}" width="44" height="44" class="cell"/>`;
    for (let i = 0; i < m; i++) {
      const c = fill === 'pair' ? Math.floor(i / 2) : i % 5, r = fill === 'pair' ? i % 2 : Math.floor(i / 5);
      body += shape('circle', 4 + c * 44 + 22, y0 + 4 + r * 44 + 22, 15, opts.colour && i >= opts.split ? COL.orange : null);
    }
  }
  return svg(W, frames * (2 * 44 + 8) + (frames - 1) * gap, body);
}
/* a row or scatter of coloured shapes; items = [{c:'red', s:'circle'}] */
function objects(items, layout = 'scatter') {
  const n = items.length;
  if (layout === 'row') { const w = Math.max(120, n * 40 + 10); return svg(w, 60, items.map((o, i) => shape(o.s || 'circle', 25 + i * 40, 30, 15, COL[o.c] || o.c)).join('')); }
  const w = n <= 6 ? 240 : n <= 12 ? 320 : 400, h = n <= 6 ? 140 : n <= 12 ? 180 : 210;
  return svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" class="card"/>` + scatter(n, w, h, 15).map((p, i) => shape(items[i].s || 'circle', p[0], p[1], 15, COL[items[i].c] || items[i].c)).join(''));
}
/* several labelled collections side by side */
function collections(sets) {
  const w = 190, h = 160;
  return `<div class="visrow">${sets.map(s => `<figure class="col">${svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" class="card"/>` + scatter(s.n, w, h, s.r || 12).map(p => shape(s.s || 'circle', p[0], p[1], s.r || 12, COL[s.c] || s.c)).join(''))}<figcaption>${s.label}</figcaption></figure>`).join('')}</div>`;
}
/* a number track: one box per number; hide = values shown as ?, wrong = {value: shown} */
function track(vals, opts = {}) {
  const bw = vals.some(v => String(v).length > 2) ? 62 : 50, w = vals.length * bw + 4;
  return svg(w, 58, vals.map((v, i) => {
    const hid = opts.hide && opts.hide.includes(i), mark = opts.mark && opts.mark.includes(i);
    return `<rect x="${2 + i * bw}" y="2" width="${bw}" height="54" class="${mark ? 'cellhl' : 'cell'}"/>` + txt(2 + i * bw + bw / 2, 30, hid ? '?' : v, 22, hid ? 't q' : 't');
  }).join(''), 'wide');
}
/* number line from a to b; ticks every `step`, labels at `labels` (array or every labelStep); arrow at a value; jumps = [[from,to,label]] */
function numberLine(a, b, opts = {}) {
  const W = opts.w || 600, pad = 30, step = opts.step || 1, X = v => pad + (v - a) / (b - a) * (W - 2 * pad), top = opts.jumps ? 60 : 30;
  let body = `<line x1="${pad - 12}" y1="${top}" x2="${W - pad + 12}" y2="${top}" class="ln"/>`;
  const n = Math.round((b - a) / step);
  for (let i = 0; i <= n; i++) {
    const v = a + i * step, big = opts.labelStep ? Math.abs(Math.round((v - a) / opts.labelStep) * opts.labelStep - (v - a)) < 1e-9 : true;
    body += `<line x1="${X(v)}" y1="${top - (big ? 10 : 6)}" x2="${X(v)}" y2="${top + (big ? 10 : 6)}" class="ln"/>`;
    const lab = opts.labels ? opts.labels.find(l => Math.abs(l - v) < 1e-9) !== undefined : big;
    if (lab && !(opts.hideLabels || []).some(h => Math.abs(h - v) < 1e-9)) body += txt(X(v), top + 32, opts.fmt ? opts.fmt(v) : fmt(Number(v.toFixed(6))), 17);
  }
  (opts.extra || []).forEach(([v, s]) => body += txt(X(v), top + 32, s, 17));
  if (opts.arrow !== undefined) body += `<path d="M${X(opts.arrow)} ${top - 14} l-8 -14 h16 z" class="arw"/>` + (opts.arrowLabel ? txt(X(opts.arrow), top - 34, opts.arrowLabel, 18, 't q') : '');
  (opts.points || []).forEach(([v, s]) => body += `<circle cx="${X(v)}" cy="${top}" r="6" class="arw"/>` + txt(X(v), top - 18, s, 17, 't q'));
  (opts.jumps || []).forEach(([f, t, s]) => { const m = (X(f) + X(t)) / 2; body += `<path d="M${X(f)} ${top - 4} Q${m} ${top - 50} ${X(t)} ${top - 4}" class="jump"/>` + txt(m, top - 34, s, 15, 't q'); });
  return svg(W, top + 44, body, 'wide');
}
/* rows × cols array of dots */
function arrayPic(r, c, opts = {}) {
  const s = 30, w = c * s + 20, h = r * s + 20;
  let body = '';
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) body += shape('circle', 10 + j * s + s / 2, 10 + i * s + s / 2, 10, opts.split && j >= opts.split ? COL.orange : null);
  return svg(w, h, body);
}
/* base ten blocks: hundreds flats, tens rods, ones cubes */
function baseTen(h, t, o) {
  let x = 4, body = '';
  const u = 9;
  for (let i = 0; i < h; i++) { body += `<rect x="${x}" y="4" width="${10 * u}" height="${10 * u}" class="b10"/>`; for (let k = 1; k < 10; k++) body += `<line x1="${x + k * u}" y1="4" x2="${x + k * u}" y2="${4 + 10 * u}" class="b10l"/><line x1="${x}" y1="${4 + k * u}" x2="${x + 10 * u}" y2="${4 + k * u}" class="b10l"/>`; x += 10 * u + 10; }
  for (let i = 0; i < t; i++) { body += `<rect x="${x}" y="4" width="${u}" height="${10 * u}" class="b10"/>`; for (let k = 1; k < 10; k++) body += `<line x1="${x}" y1="${4 + k * u}" x2="${x + u}" y2="${4 + k * u}" class="b10l"/>`; x += u + 6; }
  x += 4;
  for (let i = 0; i < o; i++) { const col = Math.floor(i / 5), row = i % 5; body += `<rect x="${x + col * (u + 5)}" y="${4 + 10 * u - (row + 1) * (u + 5) + 5}" width="${u}" height="${u}" class="b10"/>`; }
  x += Math.ceil(o / 5) * (u + 5);
  return svg(Math.max(60, x + 4), 10 * u + 10, body);
}
/* fraction bar split into d equal parts, `shaded` coloured */
function fracBar(d, shaded, opts = {}) {
  const W = opts.w || 400, H = opts.h || 54, pw = (W - 4) / d;
  let body = '';
  for (let i = 0; i < d; i++) body += `<rect x="${2 + i * pw}" y="2" width="${pw}" height="${H - 4}" class="${i < shaded ? 'fs' : 'cell'}"/>` + (opts.label ? txt(2 + i * pw + pw / 2, H / 2 + 1, opts.label, 16) : '');
  return svg(W, H, body);
}
/* fraction wall: one bar per denominator, same whole */
function fracWall(rows) {
  const W = 480, H = 44;
  let body = '';
  rows.forEach(([n, d], r) => { const pw = (W - 4) / d; for (let i = 0; i < d; i++) body += `<rect x="${2 + i * pw}" y="${2 + r * (H + 6)}" width="${pw}" height="${H}" class="${i < n ? 'fs' : 'cell'}"/>` + txt(2 + i * pw + pw / 2, 2 + r * (H + 6) + H / 2 + 1, `1/${d}`, d > 8 ? 12 : 15); });
  return svg(W, rows.length * (H + 6), body, 'wide');
}
/* part-whole (cherry) model; any value can be '?' */
function partWhole(whole, a, b) {
  const c = (x, y, v) => `<circle cx="${x}" cy="${y}" r="34" class="${v === '?' ? 'cellhl' : 'cell'}"/>` + txt(x, y + 1, v, 24, v === '?' ? 't q' : 't');
  return svg(260, 200, `<line x1="130" y1="50" x2="60" y2="150" class="ln"/><line x1="130" y1="50" x2="200" y2="150" class="ln"/>` + c(130, 40, whole) + c(60, 156, a) + c(200, 156, b));
}
/* bar model: whole on top, parts below (widths proportional unless equal:true) */
function barModel(whole, parts, opts = {}) {
  const W = 480, tot = parts.reduce((s, p) => s + (p.w || 1), 0);
  let x = 2, body = `<rect x="2" y="2" width="${W - 4}" height="44" class="${whole === '?' ? 'cellhl' : 'cell'}"/>` + txt(W / 2, 25, whole, 20, whole === '?' ? 't q' : 't');
  parts.forEach(p => { const w = (W - 4) * (p.w || 1) / tot; body += `<rect x="${x}" y="54" width="${w}" height="44" class="${p.v === '?' ? 'cellhl' : 'fs2'}"/>` + txt(x + w / 2, 77, p.v, w < 40 ? 14 : 20, p.v === '?' ? 't q' : 't'); x += w; });
  return svg(W, 100, body, 'wide');
}
/* a string of coloured beads, for ordinal position */
function beads(cols) {
  const w = cols.length * 40 + 20;
  return svg(w, 60, `<line x1="4" y1="30" x2="${w - 4}" y2="30" class="ln"/>` + cols.map((c, i) => shape('circle', 30 + i * 40, 30, 16, COL[c])).join(''));
}
/* equal groups: g rings each holding `each`, plus `left` loose items */
function groupsPic(g, each, left = 0, kind = 'circle') {
  const cols = Math.min(each, 4), rows = Math.ceil(each / 4), gw = cols * 26 + 24, gh = rows * 26 + 24, per = Math.min(g, 5);
  let body = '';
  for (let i = 0; i < g; i++) {
    const gx = 4 + (i % per) * (gw + 12), gy = 4 + Math.floor(i / per) * (gh + 12);
    body += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="${Math.min(gw, gh) / 2.4}" class="ring"/>`;
    for (let k = 0; k < each; k++) body += shape(kind, gx + 12 + (k % 4) * 26 + 13, gy + 12 + Math.floor(k / 4) * 26 + 13, 9);
  }
  const W = per * (gw + 12) + (left ? Math.min(left, 4) * 26 + 20 : 0), H = Math.ceil(g / per) * (gh + 12);
  for (let k = 0; k < left; k++) body += shape(kind, per * (gw + 12) + 14 + (k % 4) * 26, 20 + Math.floor(k / 4) * 26, 9, COL.orange);
  return svg(Math.max(W, 80), Math.max(H, 60), body);
}
/* thermometer-style vertical number line for integers */
function thermo(lo, hi, val) {
  const H = 300, pad = 16, Y = v => H - pad - (v - lo) / (hi - lo) * (H - 2 * pad);
  let body = `<rect x="40" y="${pad - 6}" width="22" height="${H - 2 * pad + 12}" rx="11" class="cell"/><rect x="45" y="${Y(val)}" width="12" height="${H - pad - Y(val)}" rx="6" style="fill:${COL.red}"/>`;
  for (let v = lo; v <= hi; v++) body += `<line x1="62" y1="${Y(v)}" x2="${v % 5 ? 70 : 78}" y2="${Y(v)}" class="ln"/>` + (v % 5 ? '' : txt(100, Y(v) + 1, fmt(v), 15));
  return svg(130, H, body);
}
/* a little grid table: rows of cells */
const table = (rows, head) => `<div class="tw"><table class="tbl">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
/* the grid method for a × b where b is one digit */
function gridMethod(a, b) {
  const parts = String(a).split('').map((d, i, s) => Number(d) * 10 ** (s.length - 1 - i)).filter(x => x);
  return table([[`<b>${b}</b>`, ...parts.map(p => fmt(p * b))]], ['×', ...parts.map(fmt)]);
}
/* sentence helpers: a number sentence with one part boxed */
const sentence = (parts, hide) => parts.map((p, i) => i === hide ? BOX : p).join(' ');
/* stage segmented-control builder: [['0','Beginning (0–10)'],…] */
const stageCtl = (labels, def) => ({ id: 'stage', label: 'Stage', opts: labels.map((l, i) => [String(i), l]), def });

/* generator registry: each level page fills MODS through def() */
const ST_ALL = {};
/* def(id, title, desc, controls, make, fw): fw = the framework's "Understand" idea for this organiser */
function def(id, title, desc, controls, make, fw) { MODS.push({ id, title, desc, CONTROLS: controls || [], ST: ST_ALL[id] = {}, make, fw }); }
function optOf(m, k) { const c = m.CONTROLS.find(x => x.id === k); if (!c) return 'rand'; const v = m.ST[k] || c.def || 'rand'; return v === 'rand' ? pick(c.opts.map(o => o[0])) : v; }
