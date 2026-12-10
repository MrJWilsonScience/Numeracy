/* Numeracy topic practice: app shell (units → topics → generator), adapted from the Chemistry topic practice pages.
   A level page defines APP {title, level, sub}, UNITS [{id,title,groups:[{title,topics:[id]}]}] and fills MODS with def(). */
const $ = id => document.getElementById(id);

document.body.insertAdjacentHTML('afterbegin', `
<div class="wrap">
<header class="apphead"><div><p class="kick"><a href="../index.html">Numeracy and Mathematics</a></p><h1>${APP.title}: topic practice</h1><p class="sub">${APP.sub}</p></div>
<div class="controls"><button class="btn alt tog" id="pres-btn" aria-pressed="false">Presentation mode</button><button class="btn alt" id="home-btn">All topics</button></div></header>
<nav class="crumbs" id="crumbs" aria-label="Breadcrumb"></nav>
<section id="v-home" class="vstack"><div class="ugrid" id="units"></div></section>
<section id="v-unit" class="vstack" hidden><h2 id="unit-title"></h2><div id="groups" class="vstack"></div></section>
<section id="v-gen" class="vstack" hidden>
  <div><h2 id="gen-title"></h2><p class="sub" id="gen-sub"></p></div>
  <div class="controls" id="ctrls"></div>
  <div class="controls" id="navrow">
    <button class="btn alt" id="prev" aria-label="Previous question">‹ Previous</button>
    <button class="btn alt" id="nextq" aria-label="Next question">Next ›</button>
    <span class="qnum" id="qnum"></span>
    <button class="btn" id="new">New question</button>
    <button class="btn alt" id="show">Show worked answer</button>
  </div>
  <div class="controls" id="sheetrow">
    <button class="btn alt" id="sheet-btn">Worksheet</button>
    <label class="qnum">Questions <select id="sheetn"><option>10</option><option>20</option><option>30</option></select></label>
    <label class="qnum">Timed quiz <select id="quizmin"><option value="5">5 min</option><option value="10" selected>10 min</option><option value="15">15 min</option></select></label><button class="btn alt" id="quiz-btn">Start quiz</button>
    <span class="qnum" id="score"></span>
  </div>
  <div class="timer" id="timer" hidden></div>
  <section class="card" aria-live="polite" id="qcard"></section>
  <section class="card" id="work" hidden><div class="label">Worked answer</div><div class="steps" id="steps"></div><div class="controls selfmark" id="selfmark"><span>How did you do?</span><button class="btn alt" id="sm-ok">I got it right</button><button class="btn alt" id="sm-no">Not yet</button></div></section>
  <section class="card" id="sheet" hidden><div class="sheethead"><div class="label">Worksheet</div><div class="printonly">Name: ____________________ &nbsp; Date: ____________</div><h3 id="sheet-title"></h3></div><ol id="sheetq"></ol>
    <div class="controls noprint"><button class="btn alt" id="sheetans">Show answers</button><button class="btn alt" id="print-q">Print worksheet</button><button class="btn alt" id="print-qa">Print with answers</button><button class="btn alt" id="sheet-close">Back to questions</button></div>
    <div id="sheetawrap" hidden><div class="label">Answers</div><ol id="sheeta"></ol></div></section>
</section>
</div>
<div id="pbar" hidden><button class="btn alt" id="p-prev" aria-label="Previous question">‹ Prev</button><span class="qnum" id="p-num"></span><button class="btn alt" id="p-next" aria-label="Next question">Next ›</button><button class="btn" id="p-new">New question</button><button class="btn alt" id="p-show">Show answer</button><button class="btn alt" id="p-exit">Exit</button></div>`);

let M = null, CUR = null, SHEET = null, MIX = null; const HIST = {};
const hkey = () => MIX ? (MIX === 'all' ? '__all' : '__' + MIX.id) : M.id;
function H() { return HIST[hkey()] = HIST[hkey()] || { list: [], i: -1 }; }
function showAt(i) { const h = H(); h.i = i; CUR = h.list[i]; SHEET = null; $('sheet').hidden = true; $('qcard').hidden = false; $('navrow').hidden = false; render(); $('work').hidden = true; $('show').textContent = 'Show worked answer'; navState(); selfState(); presSync(); }
function navState() { const h = H(); $('prev').disabled = h.i <= 0; $('nextq').disabled = h.i >= h.list.length - 1; $('qnum').textContent = h.list.length ? `Question ${h.i + 1} of ${h.list.length}` : ''; }
const byId = id => MODS.find(m => m.id === id);
function view(v) { ['home', 'unit', 'gen'].forEach(x => $('v-' + x).hidden = x !== v); window.scrollTo(0, 0); }
function crumbs(parts) {
  $('crumbs').innerHTML = parts.map((p, i) => i < parts.length - 1 ? `<button class="crumb" data-go="${p[1]}">${p[0]}</button><span aria-hidden="true">›</span>` : `<span class="here">${p[0]}</span>`).join('');
  $('crumbs').querySelectorAll('button').forEach(b => b.onclick = () => go(b.dataset.go));
}
function go(where) { if (where === 'home') return showHome(); if (where.startsWith('unit:')) return showUnit(where.slice(5)); return openTopic(where); }
function setHash(h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { } }
function showHome() {
  view('home'); $('crumbs').innerHTML = ''; setHash('');
  $('units').innerHTML = UNITS.map((u, i) => { const n = u.groups.reduce((a, g) => a + g.topics.length, 0); return `<button class="ucard u${i}" data-u="${u.id}"><b>${u.title}</b><span>${u.desc || ''}</span><span class="cnt">${n} topic${n > 1 ? 's' : ''}</span></button>`; }).join('') +
    `<button class="ucard mix" data-u="__mix"><b>Mixed practice</b><span>Questions from every topic at ${APP.level}</span></button>`;
  $('units').querySelectorAll('button').forEach(b => b.onclick = () => b.dataset.u === '__mix' ? openMixed(null) : showUnit(b.dataset.u));
}
function showUnit(id) {
  const u = UNITS.find(x => x.id === id); view('unit'); crumbs([[APP.title, 'home'], [u.title, 'unit:' + id]]); setHash(id);
  $('unit-title').textContent = u.title;
  $('groups').innerHTML = u.groups.map(g => `<section class="grp"><h2>${g.title}</h2><div class="tgrid">${g.topics.map(t => { const m = byId(t); return `<button class="tcard" data-t="${t}"><b>${m.title}</b><span>${m.desc}</span>${scoreTxt(t)}</button>`; }).join('')}</div></section>`).join('') +
    `<section class="grp"><h2>Revision</h2><div class="tgrid"><button class="tcard mix" data-mix="${id}"><b>Mixed questions from this area</b><span>A random topic each time</span></button></div></section>`;
  $('groups').querySelectorAll('button').forEach(b => b.onclick = () => b.dataset.mix ? openMixed(b.dataset.mix) : openTopic(b.dataset.t));
}
function unitOf(t) { return UNITS.find(u => u.groups.some(g => g.topics.includes(t))); }
function openTopic(id) {
  const m = byId(id); if (!m) return showHome(); M = m; MIX = null; const u = unitOf(id); view('gen'); crumbs([[APP.title, 'home'], [u.title, 'unit:' + u.id], [m.title, id]]); setHash(id);
  $('gen-title').textContent = m.title; $('gen-sub').innerHTML = m.fw ? `<b>Big idea:</b> ${m.fw}` : m.desc; buildControls(); resume();
}
function openMixed(uid) {
  MIX = uid ? UNITS.find(u => u.id === uid) : 'all'; M = null; view('gen');
  const title = uid ? `Mixed: ${MIX.title}` : 'Mixed practice';
  crumbs(uid ? [[APP.title, 'home'], [MIX.title, 'unit:' + uid], ['Mixed questions', '']] : [[APP.title, 'home'], ['Mixed practice', '']]);
  $('gen-title').textContent = title; $('gen-sub').textContent = uid ? 'A random topic from this area each time.' : `A random topic from all of ${APP.level} each time.`; mixPicker(); resume();
}
function buildControls() {
  const c = $('ctrls'); c.innerHTML = ''; c.hidden = !M.CONTROLS.length;
  M.CONTROLS.forEach(k => {
    const d = document.createElement('div'); d.className = 'seg'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', k.label);
    const opts = k.noRand ? k.opts : [...k.opts, ['rand', 'Mixed']], cur = M.ST[k.id] || k.def || 'rand';
    opts.forEach(([v, l]) => { const b = document.createElement('button'); b.innerHTML = l; b.setAttribute('aria-pressed', v === cur); b.onclick = () => { M.ST[k.id] = v; [...d.children].forEach(x => x.setAttribute('aria-pressed', x === b)); SHEET ? makeSheet() : newQ(); }; d.appendChild(b); });
    const w = document.createElement('div'); w.className = 'ctl'; w.innerHTML = `<span class="ctl-l">${k.label}</span>`; w.appendChild(d); c.appendChild(w);
  });
}
const SEL = {};
function mixUnits() { return MIX === 'all' ? UNITS : [MIX]; }
function mixAll() { return mixUnits().flatMap(u => u.groups.flatMap(g => g.topics)); }
function mixSel() { const k = hkey(); if (!SEL[k]) SEL[k] = new Set(mixAll()); return SEL[k]; }
function mixPicker() {
  const c = $('ctrls'), sel = mixSel(); c.hidden = false;
  c.innerHTML = `<details class="mixpick" style="width:100%"><summary><b>Choose topics</b> <span id="mixcount"></span></summary>
   <div class="controls" style="margin:8px 0"><button class="btn alt" data-all="1">Select all</button><button class="btn alt" data-all="0">Clear all</button></div>
   ${mixUnits().map(u => `<fieldset><legend><b>${u.title}</b></legend>${u.groups.map(g => `<div style="margin:4px 0"><label style="font-weight:600"><input type="checkbox" data-grp="${g.topics.join(',')}"> ${g.title}</label><div class="mixts">${g.topics.map(t => `<label><input type="checkbox" data-t="${t}" ${sel.has(t) ? 'checked' : ''}> ${byId(t).title}</label>`).join('')}</div></div>`).join('')}</fieldset>`).join('')}</details>`;
  const sync = () => {
    c.querySelectorAll('[data-grp]').forEach(g => { const ts = g.dataset.grp.split(','), n = ts.filter(t => sel.has(t)).length; g.checked = n === ts.length; g.indeterminate = n > 0 && n < ts.length; });
    c.querySelectorAll('[data-t]').forEach(x => x.checked = sel.has(x.dataset.t)); $('mixcount').textContent = `(${sel.size} of ${mixAll().length} selected)`;
  };
  c.querySelectorAll('[data-t]').forEach(x => x.onchange = () => { x.checked ? sel.add(x.dataset.t) : sel.delete(x.dataset.t); sync(); });
  c.querySelectorAll('[data-grp]').forEach(g => g.onchange = () => { g.dataset.grp.split(',').forEach(t => g.checked ? sel.add(t) : sel.delete(t)); sync(); });
  c.querySelectorAll('[data-all]').forEach(b => b.onclick = () => { mixAll().forEach(t => b.dataset.all === '1' ? sel.add(t) : sel.delete(t)); sync(); }); sync();
}
function pickMod() { if (!MIX) return M; const sel = mixSel(), ids = sel.size ? [...sel] : mixAll(); return byId(pick(ids)); }
const stepsHTML = st => st.map((s, i) => `<div class="step"><div class="num">${i + 1}</div><div style="min-width:0;display:grid;gap:6px"><h3>${s[0]}</h3><div class="m">${s[1]}</div></div></div>`).join('');
/* short answer for worksheet answer keys */
function shortAns(Q) {
  if (Q.short) return Q.short; const a = Q.ans; if (!a) return '';
  if (a.choices) return a.choices[a.correct];
  if (a.num !== undefined) return fmt(a.num) + (a.unit ? ' ' + a.unit : '');
  if (a.list) return a.list.map(fmt).join(', ');
  if (a.text) return a.show || a.text[0];
  return '';
}
function qHTML(Q, full) {
  return (Q._topic ? `<span class="mk">${Q._topic}</span>` : '') + (Q.intro ? `<div class="q">${Q.intro}</div>` : '') + (Q.display || '') +
    (Q.q ? `<div class="q">${Q.q}</div>` : '') + (Q.after || '') +
    (full && Q.ans ? ansHTML(Q.ans) : '') + (!full && Q.ans && Q.ans.choices && !Q.noChoicesOnSheet ? `<div class="chips">${Q.ans.choices.map(c => `<span class="chip">${c}</span>`).join('')}</div>` : '') + (!full && Q.ans && !Q.ans.choices ? `<div class="wline">Answer: <span></span>${Q.ans.unit ? ' ' + Q.ans.unit : ''}</div>` : '');
}
function ansHTML(a) {
  if (a.choices) return `<div class="ansbox choices" role="group" aria-label="Choose an answer">${a.choices.map((c, i) => `<button class="btn alt ch" data-i="${i}">${c}</button>`).join('')}<span class="fbk" id="pfb" aria-live="polite"></span></div>`;
  const numeric = a.num !== undefined || a.list;
  return `<div class="ansbox">${a.pre ? `<span>${a.pre}</span>` : ''}<label for="pa" class="vh">Your answer</label><input id="pa" autocomplete="off" placeholder="${a.list ? 'e.g. 2, 5, 9' : 'Your answer'}" ${a.num !== undefined ? 'inputmode="decimal"' : ''} style="${a.list || (a.text && a.wide) ? 'width:16em' : ''}">${a.unit ? `<span class="unit">${a.unit}</span>` : ''}<button class="btn alt" id="pcheck">Check</button><span class="fbk" id="pfb" aria-live="polite"></span></div>`;
}
function gen1() {
  for (let t = 0; t < 60; t++) {
    const m = pickMod(); let Q = null; try { Q = m.make(k => optOf(m, k)); } catch (e) { console.error(m.id, e); }
    if (Q) { Q._id = m.id; if (MIX) Q._topic = m.title; return Q; }
  }
  return { q: 'Something went wrong. Try New question.', steps: [] };
}
function render() {
  const Q = CUR; $('qcard').innerHTML = qHTML(Q, true); $('steps').innerHTML = stepsHTML(Q.steps);
  if (Q.ans && Q.ans.choices) $('qcard').querySelectorAll('.ch').forEach(b => b.onclick = () => check(Q, Number(b.dataset.i), b));
  else if (Q.ans) { const go = () => check(Q); $('pcheck').onclick = go; $('pa').onkeydown = e => { if (e.key === 'Enter') go(); }; }
}
const normNum = s => parseFloat(String(s).replace(/,/g, '').replace(/\s/g, '').replace(/[−–]/g, '-').replace('·', '.'));
const normTxt = s => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/·/g, '.').replace(/[\s()]/g, '').replace(/^-+|-+$/g, '');
function check(Q, choice, btn) {
  const a = Q.ans, fb = $('pfb'); fb.className = 'fbk'; let ok;
  if (a.choices) { ok = choice === a.correct; $('qcard').querySelectorAll('.ch').forEach(b => b.classList.remove('picked')); btn.classList.add('picked'); }
  else {
    const raw = $('pa').value.trim(); if (!raw) { fb.textContent = 'Type an answer first.'; return; }
    if (a.num !== undefined) { const x = normNum(raw); if (!isFinite(x)) { fb.textContent = 'Enter a number.'; return; } ok = Math.abs(x - a.num) <= (a.tol || 0) + 1e-9; }
    else if (a.list) { const xs = raw.split(/[,;\s]+/).filter(Boolean).map(normNum); ok = xs.length === a.list.length && xs.every((x, i) => Math.abs(x - a.list[i]) < 1e-9); }
    else ok = a.text.some(t => normTxt(t) === normTxt(raw));
  }
  fb.classList.add(ok ? 'ok' : 'no'); if (!Q._scored) { Q._scored = 1; score(Q, ok); }
  fb.textContent = ok ? 'Correct. Well done!' : 'Not quite. Have another go, or show the worked answer.';
}
function newQ() { const h = H(); h.list.push(gen1()); if (h.list.length > 200) { h.list.shift(); } showAt(h.list.length - 1); }
function resume() { const h = H(); if (h.list.length) showAt(h.i); else newQ(); }
function sheetN() { return Number($('sheetn').value) || 10; }
function makeSheet() {
  if (TIMER) stopQuiz(); const qt = $('quiztot'); if (qt) qt.remove();
  SHEET = []; for (let i = 0; i < sheetN(); i++) SHEET.push(gen1()); renderSheet(); $('sheetawrap').hidden = true; $('sheetans').textContent = 'Show answers'; presSync();
}
function renderSheet() {
  $('qcard').hidden = true; $('work').hidden = true; $('navrow').hidden = true; $('sheet').hidden = false;
  $('sheet-title').textContent = MIX ? $('gen-title').textContent : `${APP.title}: ${M.title}`;
  $('sheetq').innerHTML = SHEET.map((Q, i) => `<li><div class="label">Question ${i + 1}</div>${qHTML(Q, false)}</li>`).join('');
  $('sheeta').innerHTML = SHEET.map((Q, i) => `<li><b>${i + 1}.</b> ${shortAns(Q)}</li>`).join('');
}
function closeSheet() { SHEET = null; if (TIMER) stopQuiz(); $('sheet').hidden = true; $('navrow').hidden = false; resume(); }
$('new').onclick = newQ;
$('prev').onclick = () => { const h = H(); if (h.i > 0) showAt(h.i - 1); };
$('nextq').onclick = () => { const h = H(); if (h.i < h.list.length - 1) showAt(h.i + 1); else newQ(); };
$('show').onclick = () => { const w = $('work'); w.hidden = !w.hidden; $('show').textContent = w.hidden ? 'Show worked answer' : 'Hide worked answer'; presSync(); };
$('sheet-btn').onclick = makeSheet;
$('sheet-close').onclick = closeSheet;
$('sheetans').onclick = () => { const a = $('sheetawrap'); a.hidden = !a.hidden; $('sheetans').textContent = a.hidden ? 'Show answers' : 'Hide answers'; presSync(); };
$('print-q').onclick = () => { document.body.classList.remove('print-ans'); window.print(); };
$('print-qa').onclick = () => { document.body.classList.add('print-ans'); window.print(); setTimeout(() => document.body.classList.remove('print-ans'), 500); };
$('home-btn').onclick = showHome;
/* ---------- score tracking ---------- */
const SKEY = 'numscore:' + APP.title; let SC = {}; try { SC = JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { SC = {}; }
function saveSC() { try { localStorage.setItem(SKEY, JSON.stringify(SC)); } catch (e) { } }
function score(Q, ok) { const id = Q._id; if (!id) return; const r = SC[id] = SC[id] || { c: 0, a: 0 }; r.a++; if (ok) r.c++; saveSC(); showScore(); selfState(); }
function scoreTxt(id) { const r = SC[id]; return r && r.a ? `<span class="sc">Score: ${r.c} / ${r.a}</span>` : ''; }
function showScore() { const id = CUR && CUR._id, r = id && SC[id]; $('score').textContent = r && r.a ? `${MIX ? CUR._topic + ': ' : ''}${r.c} / ${r.a} correct` : ''; }
function selfState() { const done = CUR && CUR._scored; $('selfmark').hidden = !CUR || !CUR.steps.length || done; showScore(); }
$('sm-ok').onclick = () => { if (!CUR._scored) { CUR._scored = 1; score(CUR, true); } };
$('sm-no').onclick = () => { if (!CUR._scored) { CUR._scored = 1; score(CUR, false); } };
/* ---------- presentation mode ---------- */
function presSync() {
  if (!document.body.classList.contains('present')) return; const sh = !!SHEET;
  $('p-num').textContent = sh ? 'Worksheet' : $('qnum').textContent; $('p-prev').hidden = $('p-next').hidden = $('p-new').hidden = sh; $('p-prev').disabled = $('prev').disabled;
  $('p-show').textContent = sh ? ($('sheetawrap').hidden ? 'Show answers' : 'Hide answers') : ($('work').hidden ? 'Show answer' : 'Hide answer');
}
function setPres(on) {
  document.body.classList.toggle('present', on); $('pbar').hidden = !on; $('pres-btn').setAttribute('aria-pressed', on); $('pres-btn').textContent = on ? 'Exit presentation' : 'Presentation mode';
  try { if (on && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { }); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => { }); } catch (e) { }
  presSync(); window.scrollTo(0, 0);
}
$('pres-btn').onclick = () => setPres(!document.body.classList.contains('present'));
$('p-exit').onclick = () => setPres(false);
$('p-prev').onclick = () => { $('prev').click(); presSync(); }; $('p-next').onclick = () => { $('nextq').click(); presSync(); }; $('p-new').onclick = () => { $('new').click(); presSync(); window.scrollTo(0, 0); };
$('p-show').onclick = () => { (SHEET ? $('sheetans') : $('show')).click(); presSync(); if (!SHEET && !$('work').hidden) $('work').scrollIntoView({ behavior: 'smooth' }); };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) setPres(false); });
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('present') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key; if (k === 'ArrowRight') $('p-next').click(); else if (k === 'ArrowLeft') $('p-prev').click(); else if (k === 'n' || k === 'N') $('p-new').click(); else if (k === ' ' || k === 'a' || k === 'A') { e.preventDefault(); $('p-show').click(); } else if (k === 'Escape') setPres(false); else return;
});
/* ---------- timed quiz ---------- */
let TIMER = null;
function stopQuiz() { if (TIMER) { clearInterval(TIMER); TIMER = null; } $('timer').hidden = true; $('quiz-btn').textContent = 'Start quiz'; }
$('quiz-btn').onclick = () => {
  if (TIMER) { finishQuiz(); return; } makeSheet(); let left = Number($('quizmin').value) * 60; $('timer').hidden = false; $('quiz-btn').textContent = 'Finish now'; $('sheetans').hidden = true;
  const tick = () => { $('timer').textContent = `Time left ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left-- <= 0) finishQuiz(); }; tick(); TIMER = setInterval(tick, 1000);
};
function finishQuiz() {
  stopQuiz(); $('sheetans').hidden = false; $('sheetawrap').hidden = false; $('sheetans').textContent = 'Hide answers';
  $('sheeta').querySelectorAll('li').forEach((li, i) => { const d = document.createElement('label'); d.className = 'qnum'; d.innerHTML = ` <input type="checkbox" data-i="${i}"> I got this right`; li.appendChild(d); });
  const tot = document.createElement('p'); tot.id = 'quiztot'; tot.className = 'qnum'; $('sheeta').after(tot);
  const upd = () => { const n = $('sheeta').querySelectorAll('input:checked').length; tot.textContent = `Quiz score: ${n} / ${SHEET.length}`; };
  $('sheeta').querySelectorAll('input').forEach(c => c.onchange = () => { const Q = SHEET[c.dataset.i]; if (!Q._scored) { Q._scored = 1; score(Q, c.checked); } else if (Q._id && SC[Q._id]) { SC[Q._id].c += c.checked ? 1 : -1; saveSC(); } upd(); }); upd();
  $('sheetawrap').scrollIntoView({ behavior: 'smooth' });
}
(function () { const h = location.hash.slice(1); if (h && byId(h)) openTopic(h); else if (h && UNITS.find(u => u.id === h)) showUnit(h); else showHome(); })();
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h && byId(h)) openTopic(h); });
