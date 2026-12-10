/* Second Level generators. One topic per organiser of the draft Technical Framework for Numeracy and Mathematics (June 2026). */
const APP = { title: 'Second Level Numeracy', level: 'Second Level', sub: 'Unlimited questions on every Second Level organiser, with worked answers · draft Technical Framework, June 2026' };
const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions'];
const DPL = ['tenths', 'hundredths', 'thousandths'];
const r2 = x => Math.round(x * 1e6) / 1e6;
const fv = f => { const [a, b] = f.split('/').map(Number); return a / b; };

/* ---------- Integers ---------- */
def('s_int', 'Negative numbers', 'Number lines, ordering and temperature changes', [{ id: 't', label: 'Question', opts: [['line', 'Number line'], ['ord', 'Order'], ['temp', 'Temperature'], ['cmp', 'Compare']] }], o => {
  const t = o('t');
  if (t === 'line') { const a = -rint(5, 10), v = rint(a + 1, a + 9); if (v === 0) return null; return { q: 'What number is the arrow pointing to?', display: numberLine(a, a + 10, { step: 1, labels: [a, 0, a + 10].filter(x => x <= a + 10), arrow: v }), ans: { num: v }, steps: [['Find zero', 'Numbers to the left of zero are negative.'], ['Count from zero', `The arrow is ${Math.abs(v)} ${v < 0 ? 'left' : 'right'} of zero: ${ANS(fmt(v))}${v < 0 ? ` (say "negative ${word(-v)}")` : ''}`]] }; }
  if (t === 'ord') { const xs = distinct(5, () => rint(-20, 20)), s = xs.slice().sort((a, b) => a - b); return { q: 'Put these numbers in order, smallest first.', display: `<div class="big">${xs.map(fmt).join(', &nbsp;')}</div>`, ans: { list: s }, short: s.map(fmt).join(', '), steps: [['Use a number line', 'The further left, the smaller. −15 is smaller than −3.'], ['Order', ANS(s.map(fmt).join(', '))]] }; }
  if (t === 'temp') { const a = rint(-8, 10), d = rint(3, 15), up = Math.random() < .5, b = up ? a + d : a - d; return { q: `The temperature was ${fmt(a)} °C. It ${up ? 'rose' : 'fell'} by ${d} °C. What is the temperature now?`, display: thermo(-25, 25, a), ans: { num: b, unit: '°C' }, steps: [['Count on the number line', `${up ? 'Up' : 'Down'} ${d} from ${fmt(a)}${(a < 0) !== (b < 0) && b !== 0 && a !== 0 ? `, crossing zero: ${Math.abs(a)} to zero, then ${d - Math.abs(a)} more` : ''}.`], ['Answer', `${ANS(fmt(b) + ' °C')}`]] }; }
  const [a, b] = distinct(2, () => rint(-15, 15)); return { q: 'Which sign makes this true?', display: `<div class="big">${fmt(a)} ${BOX} ${fmt(b)}</div>`, ans: { choices: ['<', '>'], correct: a < b ? 0 : 1 }, short: `${fmt(a)} ${a < b ? '<' : '>'} ${fmt(b)}`, steps: [['Think of the number line', `${fmt(Math.min(a, b))} is further left than ${fmt(Math.max(a, b))}.`], ['Answer', `${fmt(a)} ${ANS(a < b ? '&lt;' : '&gt;')} ${fmt(b)}`]] };
}, 'The number line goes on below zero; integers are positive and negative whole numbers and zero.');

def('s_intseq', 'Counting across zero', 'Sequences and skip counting through zero', [{ id: 't', label: 'Question', opts: [['next', 'Next'], ['miss', 'Missing'], ['err', 'Spot the error']] }], o => {
  const t = o('t'), s = pick([1, 2, 3, 4, 5, 10]), down = Math.random() < .6, d = down ? -s : s, start = down ? rint(s, 3 * s) : -rint(3 * s, 5 * s), seq = range(0, 5).map(i => start + d * i);
  const rule = `${down ? 'subtract' : 'add'} ${s} each time`;
  if (t === 'next') return { q: 'What is the next number?', display: track([...seq.slice(0, 5).map(fmt), '?'], { hide: [5] }), ans: { num: seq[5] }, steps: [['Rule', cap1(rule) + '.'], ['Next', `${fmt(seq[4])} ${down ? MINUS : '+'} ${s} = ${ANS(fmt(seq[5]))}`]] };
  if (t === 'miss') { const h = rint(1, 4); return { q: 'What is the missing number?', display: track(seq.map(fmt), { hide: [h] }), ans: { num: seq[h] }, steps: [['Rule', cap1(rule) + '.'], ['Missing', `${fmt(seq[h - 1])} ${down ? MINUS : '+'} ${s} = ${ANS(fmt(seq[h]))}`]] }; }
  const h = rint(2, 4); if (seq[h] === 0) return null; const bad = -seq[h], shown = seq.map((v, i) => i === h ? bad : v);
  return { q: 'One number in this sequence is wrong. Which one?', display: track(shown.map(fmt)), ans: { num: bad }, short: `${fmt(bad)} should be ${fmt(seq[h])}`, steps: [['Rule', cap1(rule) + '.'], ['Check', `${fmt(seq[h - 1])} ${down ? MINUS : '+'} ${s} = ${fmt(seq[h])}, so ${ANS(fmt(bad))} is wrong. A common slip is to count the wrong way after zero.`]] };
}, 'Counting and patterns carry on across zero.');

/* ---------- Place value and decimals ---------- */
const PVR = { id: 'stage', label: 'Number range', opts: [['0', 'To 10 000'], ['1', 'To 100 000'], ['2', 'To 1 000 000']] };
const pvMax = o => [9999, 99999, 999999][stageOf(o('stage'), 3)];
def('s_pv', 'Place value to a million', 'Digit values, words, ordering and skip counting', [PVR, { id: 't', label: 'Question', opts: [['val', 'Digit value'], ['word', 'Words'], ['ord', 'Order'], ['skip', 'Skip count']] }], o => {
  const M = pvMax(o), t = o('t'), n = rint(1001, M);
  if (t === 'val') { const ds = String(n).split(''), i = rint(0, ds.length - 2); if (ds[i] === '0') return null; const p = ds.length - 1 - i, v = Number(ds[i]) * 10 ** p, L = ds.length; return { q: `What is the value of the highlighted digit?`, display: `<div class="big">${ds.map((d, j) => (j === i ? hl(d) : d) + ((L - 1 - j) % 3 === 0 && j < L - 1 && L > 4 ? ',' : '')).join('')}</div>`, ans: { num: v }, steps: [['Find its place', `The ${ds[i]} is in the ${PLACES[p]} place.`], ['Value', `${ds[i]} × ${fmt(10 ** p)} = ${ANS(fmt(v))}`]] }; }
  if (t === 'word') { const m = Math.round(n / 10) * 10 + rint(0, 9); return { q: `Write ${hl(word(m))} in numerals.`, ans: { num: m }, steps: [['Thousands first', `${word(Math.floor(m / 1000))} thousand = ${fmt(Math.floor(m / 1000) * 1000)}`], ['Then the rest', `${fmt(Math.floor(m / 1000) * 1000)} + ${m % 1000} = ${ANS(fmt(m))}`]] }; }
  if (t === 'ord') { const ds = String(n).split(''); const xs = distinct(4, () => Number(shuffle(ds).join(''))).filter(x => x >= 10 ** (ds.length - 1)); if (xs.length < 3) return null; const s = xs.slice().sort((a, b) => b - a); return { q: 'These numbers use the same digits. Order them, largest first.', display: `<div class="big">${xs.map(fmt).join(', &nbsp;')}</div>`, ans: { list: s }, short: s.map(fmt).join(', '), steps: [['Compare from the left', 'Compare the biggest place first. If those digits match, move one place right.'], ['Order', ANS(s.map(fmt).join(', '))]] }; }
  const st = pick([1000, 10000, 100000].filter(x => x * 6 <= M + 1)), down = Math.random() < .5, a = down ? rint(st * 6, M) : rint(0, M - st * 6), seq = range(0, 5).map(i => a + (down ? -1 : 1) * st * i), h = rint(2, 5);
  return { q: `Count ${down ? 'back' : 'on'} in ${fmt(st)}s. What is the missing number?`, display: track(seq.map(fmt), { hide: [h] }), ans: { num: seq[h] }, steps: [['Which digit changes?', `Counting in ${fmt(st)}s changes the ${PLACES[Math.log10(st)]} digit${''}.`], ['Answer', `${fmt(seq[h - 1])} ${down ? MINUS : '+'} ${fmt(st)} = ${ANS(fmt(seq[h]))}`]] };
}, 'Place value extends to a million; each place is ten times the one to its right.');

def('s_scale', 'Multiply and divide by 10, 100, 1000', 'Digits move left or right', [{ id: 't', label: 'Numbers', opts: [['w', 'Whole numbers'], ['d', 'Decimals']] }, { id: 'op', label: 'Operation', opts: [['x', '×'], ['d', '÷']] }], o => {
  const t = o('t'), op = o('op'), k = pick([10, 100, 1000]), z = Math.log10(k);
  let n, r;
  if (t === 'w') { if (op === 'x') { n = rint(1, 999); r = n * k; } else { r = rint(1, 99); n = r * k; } }
  else { if (op === 'x') { n = r2(rint(1, 9999) / pick([10, 100, 1000])); r = r2(n * k); } else { n = rint(1, 999); r = r2(n / k); } }
  const sym = op === 'x' ? '×' : '÷';
  return { q: `${fmt(n)} ${sym} ${fmt(k)} = ${BOX}`, ans: { num: r }, steps: [['Move the digits', `${sym === '×' ? 'Multiplying' : 'Dividing'} by ${fmt(k)} moves every digit ${z} place${z > 1 ? 's' : ''} to the ${op === 'x' ? 'left' : 'right'}.`], ['Fill empty places', op === 'x' && Number.isInteger(r) && String(r).endsWith('0') ? 'Zeros hold the empty places.' : 'The decimal point stays still; the digits move.'], ['Answer', `${fmt(n)} ${sym} ${fmt(k)} = ${ANS(fmt(r))}`]] };
}, 'Multiplying or dividing by 10, 100 and 1000 moves digits along the place value columns.');

def('s_dec', 'Decimal place value', 'Tenths, hundredths and thousandths', [{ id: 'dp', label: 'Decimal places', opts: [['1', '1'], ['2', '2'], ['3', '3']] }, { id: 't', label: 'Question', opts: [['val', 'Digit value'], ['part', 'Partition'], ['line', 'Number line']] }], o => {
  const dp = Number(o('dp')), t = o('t'), n = r2(rint(1, 9) + rint(1, 10 ** dp - 1) / 10 ** dp), s = n.toFixed(dp);
  if (t === 'val') { const i = rint(1, dp), dig = s.split('.')[1][i - 1]; if (dig === '0') return null; return { q: `What is the value of the digit ${hl(dig)} in ${s.replace('.', '.')}?`, ans: { text: [`${dig}/${10 ** i}`, r2(dig / 10 ** i).toString(), `${dig} ${DPL[i - 1]}`, `${dig}${DPL[i - 1]}`], show: `${dig}/${10 ** i} (${r2(dig / 10 ** i)})`, pre: 'Type like 3/100 or 0.03:' }, short: `${dig} ${DPL[i - 1]} = ${r2(dig / 10 ** i)}`, steps: [['Places after the point', table([[s.split('.')[0], ...s.split('.')[1].split('')]], ['Ones', ...DPL.slice(0, dp).map(cap1)])], ['Value', `The ${dig} is in the ${DPL[i - 1]} place: ${ANS(frac(dig, 10 ** i))} = ${r2(dig / 10 ** i)}`]] }; }
  if (t === 'part') { const w = Math.floor(n), tenths = Math.round((n - w) * 10 ** dp); const give = 1; return { q: `${s} = ${w - give} one${w - give === 1 ? '' : 's'} and how many ${DPL[dp - 1]}?`, ans: { num: tenths + 10 ** dp * give, unit: DPL[dp - 1] }, steps: [['Standard partition', `${s} = ${w} ones and ${tenths} ${DPL[dp - 1]}.`], ['Change one whole', `1 one = ${fmt(10 ** dp)} ${DPL[dp - 1]}, so ${tenths} + ${fmt(10 ** dp)} = ${ANS(fmt(tenths + 10 ** dp))} ${DPL[dp - 1]}.`]] }; }
  const st = 1 / 10 ** Math.min(dp, 2), a = r2(Math.floor(n * 10 ** (Math.min(dp, 2) - 1)) / 10 ** (Math.min(dp, 2) - 1)), v = r2(a + st * rint(1, 9));
  return { q: 'What number is the arrow pointing to?', display: numberLine(a, r2(a + st * 10), { step: st, labels: [a, r2(a + st * 10)], arrow: v, fmt: x => x.toFixed(Math.min(dp, 2) - 1 || 0) }), ans: { num: v }, steps: [['Each jump', `From ${a} to ${r2(a + st * 10)} there are 10 jumps of ${st}.`], ['Count on', `${Math.round((v - a) / st)} jumps of ${st} after ${a}: ${ANS(v)}`]] };
}, 'Decimal places show tenths, hundredths and thousandths of a whole.');

/* ---------- Multiplication and division ---------- */
def('s_factors', 'Factors and multiples', 'Factors, factor pairs and common multiples', [{ id: 't', label: 'Question', opts: [['list', 'List factors'], ['pair', 'Factor pair'], ['is', 'Is it a factor?'], ['cm', 'Common multiple']] }], o => {
  const t = o('t'), n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60, 64, 72]), fs = range(1, n).filter(f => n % f === 0), pairs = fs.filter(f => f * f <= n).map(f => `${f} × ${n / f}`);
  if (t === 'list') return { q: `List all the factors of ${n}, smallest first.`, ans: { list: fs }, short: fs.join(', '), steps: [['Find factor pairs', pairs.join(', ')], ['List them', `${ANS(fs.join(', '))}${pairs.some(p => p.split(' × ')[0] === p.split(' × ')[1]) ? `. ${n} is a square number: one pair repeats a factor.` : ''}`]] };
  if (t === 'pair') { const f = pick(fs.slice(1, -1)); return { q: `${f} × ${BOX} = ${n}`, ans: { num: n / f }, steps: [['Factor pairs multiply to make the number', pairs.join(', ')], ['Answer', `${n} ÷ ${f} = ${ANS(n / f)}`]] }; }
  if (t === 'is') { const f = rint(2, 12), y = n % f === 0; return { q: `Is ${f} a factor of ${n}?`, ans: { choices: ['Yes', 'No'], correct: y ? 0 : 1 }, steps: [['Divide', `${n} ÷ ${f} = ${y ? n / f : `${Math.floor(n / f)} r ${n % f}`}`], ['Decide', y ? `No remainder, so ${ANS('yes')}.` : `There is a remainder, so ${ANS('no')}.`]] }; }
  const [a, b] = sample([2, 3, 4, 5, 6, 8, 9, 10], 2), l = a * b / gcd(a, b);
  return { q: `What is the lowest common multiple of ${a} and ${b}?`, ans: { num: l }, steps: [['List multiples', `${a}: ${range(1, Math.min(l / a + 2, 12)).map(i => i * a).join(', ')}<br>${b}: ${range(1, Math.min(l / b + 2, 12)).map(i => i * b).join(', ')}`], ['First one in both lists', ANS(l)]] };
}, 'Factors and multiples describe how numbers are built by multiplying.');

def('s_tables', 'Tables to 10 × 10', '7, 8 and 9 times tables and the distributive law', [{ id: 'tab', label: 'Tables', opts: [['789', '7, 8, 9'], ['all', '2 to 10']] }, { id: 't', label: 'Type', opts: [['x', '×'], ['d', '÷'], ['dist', 'Split it']] }], o => {
  const T = pick(o('tab') === '789' ? [7, 8, 9] : range(2, 10)), k = rint(2, 10), t = o('t');
  if (t === 'x') return { q: `${T} × ${k} = ${BOX}`, ans: { num: T * k }, steps: [['Use a fact you know', T === 8 ? `8 × ${k} is double 4 × ${k} = double ${4 * k}.` : T === 9 ? `9 × ${k} is 10 × ${k} take away ${k}: ${10 * k} ${MINUS} ${k}.` : `${T} × ${k} = 5 × ${k} + ${T - 5} × ${k} = ${5 * k} + ${(T - 5) * k}.`], ['Answer', ANS(T * k)]] };
  if (t === 'd') return { q: `${T * k} ÷ ${T} = ${BOX}`, ans: { num: k }, steps: [['Think multiplication', `${BOX} × ${T} = ${T * k}`], ['Answer', `${k} × ${T} = ${T * k}, so ${ANS(k)}`]] };
  const a = rint(2, T - 2), b = T - a;
  return { q: `${T} × ${k} = ${a} × ${k} + ${BOX} × ${k}`, ans: { num: b }, steps: [['Split the ' + T, `${T} = ${a} + ${b}`], ['Distributive law', `${T} × ${k} = ${a} × ${k} + ${ANS(b)} × ${k} = ${a * k} + ${b * k} = ${T * k}`]] };
}, 'Multiplication facts are linked; a times table can be built from ones we know.');

def('s_mult', 'Multiplying bigger numbers', 'Grid method and the written method, by a single digit', [{ id: 'dg', label: 'Number', opts: [['1', 'Multiple of 10'], ['2', '2-digit'], ['3', '3-digit'], ['4', '4-digit']] }], o => {
  const dg = Number(o('dg')), b = rint(3, 9), a = dg === 1 ? rint(2, 9) * 10 * pick([1, 1, 10]) : rint(10 ** (dg - 1) + 1, 10 ** dg - 1);
  if (dg === 1) return { q: `${fmt(a)} × ${b} = ${BOX}`, ans: { num: a * b }, steps: [['Use a known fact', `${a / (a >= 100 ? 100 : 10)} × ${b} = ${a / (a >= 100 ? 100 : 10) * b}`], ['Scale by ' + (a >= 100 ? 100 : 10), `${a / (a >= 100 ? 100 : 10) * b} × ${a >= 100 ? 100 : 10} = ${ANS(fmt(a * b))}`]] };
  const parts = String(a).split('').map((d, i, s) => Number(d) * 10 ** (s.length - 1 - i)).filter(x => x);
  return { q: `${fmt(a)} × ${b} = ${BOX}`, ans: { num: a * b }, steps: [['Estimate', `About ${fmt(Math.round(a / 10 ** (dg - 1)) * 10 ** (dg - 1))} × ${b} = ${fmt(Math.round(a / 10 ** (dg - 1)) * 10 ** (dg - 1) * b)}`], ['Grid method', gridMethod(a, b)], ['Add the parts', `${parts.map(p => fmt(p * b)).join(' + ')} = ${ANS(fmt(a * b))}`]] };
}, 'Multiplication works the same way for numbers of any size.');

def('s_div', 'Dividing bigger numbers', '2- and 3-digit numbers by a single digit, with remainders', [{ id: 'dg', label: 'Number', opts: [['2', '2-digit'], ['3', '3-digit']] }, { id: 'r', label: 'Remainder', opts: [['n', 'None'], ['r', 'Remainder'], ['f', 'As a fraction']] }], o => {
  const dg = Number(o('dg')), rm = o('r'), d = rint(2, 9), lo = Math.ceil(10 ** (dg - 1) / d), hi = Math.floor((10 ** dg - 1) / d), q = rint(lo + 1, hi - 1), r = rm === 'n' ? 0 : rint(1, d - 1), n = q * d + r;
  if (n >= 10 ** dg) return null;
  const big = Math.floor(q / 10) * 10 * d, rest = n - big;
  const steps = big && rest ? [['Partition into easy parts', `${fmt(n)} = ${fmt(big)} + ${rest}`], ['Divide each part', `${fmt(big)} ÷ ${d} = ${big / d} and ${rest} ÷ ${d} = ${Math.floor(rest / d)}${r ? ` r ${r}` : ''}`]] : [['Use a known fact', `${q} × ${d} = ${q * d}${r ? `, with ${r} left over` : ''}`]];
  if (rm === 'n') return { q: `${fmt(n)} ÷ ${d} = ${BOX}`, ans: { num: q }, steps: [...steps, ['Answer', big && rest ? `${big / d} + ${Math.floor(rest / d)} = ${ANS(q)}` : ANS(q)]] };
  if (rm === 'r') return { q: `${fmt(n)} ÷ ${d} = ${BOX} remainder ${BOX}`, ans: { text: [`${q} r ${r}`, `${q}r${r}`, `${q} remainder ${r}`], show: `${q} r ${r}`, pre: 'Type like 14 r 2:' }, short: `${q} r ${r}`, steps: [...steps, ['Answer', `quotient ${q}, remainder ${r}: ${ANS(`${q} r ${r}`)}`]] };
  const g = gcd(r, d);
  return { q: `${fmt(n)} ÷ ${d} = ${BOX}. Write any remainder as a fraction.`, ans: { text: [`${q} ${r}/${d}`, `${q} ${r / g}/${d / g}`], show: `${q} ${r / g}/${d / g}`, pre: 'Type like 14 2/3:' }, short: `${q} ${r / g}/${d / g}`, steps: [...steps, ['Remainder as a fraction', `${r} left over out of ${d}: ${frac(r, d)}${g > 1 ? ` = ${frac(r / g, d / g)}` : ''}`], ['Answer', ANS(mixed(q, r / g, d / g))]] };
}, 'Division follows the same rules at any size; remainders can be written as fractions.');

def('s_addsub', 'Adding and subtracting large numbers', 'Choose a strategy and check with the inverse', [PVR, { id: 'op', label: 'Operation', opts: [['+', 'Add'], ['-', 'Subtract'], ['c', 'Commutative?']] }], o => {
  const M = pvMax(o), op = o('op');
  if (op === 'c') { const a = rint(5, 50), b = rint(5, 50), k = pick(['+', '−', '×', '÷']); if (a === b) return null; const yes = k === '+' || k === '×', aa = k === '÷' ? a * b : a; return { q: `Is ${aa} ${k} ${b} the same as ${b} ${k} ${aa}?`, ans: { choices: ['Yes', 'No'], correct: yes ? 0 : 1 }, steps: [['Order and operations', yes ? `${k === '+' ? 'Addition' : 'Multiplication'} can be done in any order (it is commutative).` : `${k === '−' ? 'Subtraction' : 'Division'} cannot be done in any order (it is not commutative).`], ['Answer', yes ? ANS('Yes') : `${ANS('No')}: ${aa} ${k} ${b} = ${k === '−' ? fmt(aa - b) : fmt(aa / b)}, but ${b} ${k} ${aa} = ${k === '−' ? fmt(b - aa) : r2(b / aa)}`]] }; }
  const a = rint(M / 10, M), b = rint(M / 20, op === '+' ? M - a : a - 1), r = op === '+' ? a + b : a - b;
  return { q: `${fmt(a)} ${op === '+' ? '+' : MINUS} ${fmt(b)} = ${BOX}`, ans: { num: r }, steps: [['Estimate', `Round to the nearest thousand: ${fmt(Math.round(a / 1000) * 1000)} ${op === '+' ? '+' : MINUS} ${fmt(Math.round(b / 1000) * 1000)} = ${fmt(op === '+' ? Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000 : Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000)}`], ['Calculate', `Line up the place values and work from the ones, exchanging where needed: ${ANS(fmt(r))}`], ['Check with the inverse', op === '+' ? `${fmt(r)} ${MINUS} ${fmt(b)} = ${fmt(a)}` : `${fmt(r)} + ${fmt(b)} = ${fmt(a)}`]] };
}, 'Addition and subtraction strategies extend to numbers of any size.');

def('s_problems', 'Multi-step problems', 'Two or more steps with different operations', [{ id: 't', label: 'Steps', opts: [['2', 'Two steps'], ['3', 'Three steps']] }], o => {
  const three = o('t') === '3', n = name();
  if (!three) {
    const k = rint(0, 2);
    if (k === 0) { const p = rint(3, 9), c = rint(4, 9) * 5, pay = Math.ceil(p * c / 500) * 500; return { q: `${n} buys ${p} pens at ${c}p each and pays with ${money(pay)}. How much change, in pence?`, ans: { num: pay - p * c, unit: 'p' }, steps: [['Step 1: cost of the pens', `${p} × ${c}p = ${p * c}p`], ['Step 2: change', `${pay}p ${MINUS} ${p * c}p = ${ANS(pay - p * c + 'p')}`]] }; }
    if (k === 1) { const b = rint(3, 8), e = rint(12, 30), x = rint(5, 20); return { q: `A school orders ${b} boxes of ${e} pencils and gets ${x} extra free. How many pencils altogether?`, ans: { num: b * e + x }, steps: [['Step 1: multiply', `${b} × ${e} = ${b * e}`], ['Step 2: add', `${b * e} + ${x} = ${ANS(b * e + x)}`]] }; }
    const t = rint(4, 9), per = rint(3, 6), tot = t * per + rint(0, 0), kids = rint(20, 30); if (kids > tot) return null; return { q: `${t} tables each seat ${per} children. ${kids} children sit down. How many seats are empty?`, ans: { num: tot - kids }, steps: [['Step 1: seats', `${t} × ${per} = ${tot}`], ['Step 2: empty', `${tot} ${MINUS} ${kids} = ${ANS(tot - kids)}`]] };
  }
  const a = rint(3, 6), pa = rint(12, 25), b = rint(2, 5), pb = rint(30, 60), pay = 500;
  const cost = a * pa + b * pb; if (cost >= pay) return null;
  return { q: `${n} buys ${a} rulers at ${pa}p and ${b} notebooks at ${pb}p. They pay with £5. How much change, in pence?`, ans: { num: pay - cost, unit: 'p' }, steps: [['Step 1: rulers', `${a} × ${pa}p = ${a * pa}p`], ['Step 2: notebooks', `${b} × ${pb}p = ${b * pb}p`], ['Step 3: total and change', `${a * pa} + ${b * pb} = ${cost}p, and 500p ${MINUS} ${cost}p = ${ANS(pay - cost + 'p')}`]] };
}, 'Problems often need more than one operation; work in steps and check.');

/* ---------- Fractions ---------- */
def('s_fraccomp', 'Comparing fractions', 'Equivalent fractions, ordering and number lines', [{ id: 't', label: 'Question', opts: [['eq', 'Equivalent'], ['cmp', 'Compare'], ['ord', 'Order'], ['line', 'Number line']] }], o => {
  const t = o('t');
  if (t === 'eq') { const d = pick([2, 3, 4, 5, 6, 8, 10]), n = rint(1, d - 1), k = rint(2, 6), up = Math.random() < .6; return up ? { q: `${frac(n, d)} = ${frac(BOX, d * k)}`, ans: { num: n * k }, short: `${n * k}/${d * k}`, steps: [['Same change top and bottom', `${d} × ${k} = ${d * k}`], ['Numerator', `${n} × ${k} = ${ANS(n * k)}`]] } : { q: `Simplify ${frac(n * k, d * k)}.`, ans: { text: [`${n / gcd(n, d)}/${d / gcd(n, d)}`], show: `${n / gcd(n, d)}/${d / gcd(n, d)}`, pre: 'Type like 2/3:' }, steps: [['Divide top and bottom by the same number', `Both ${n * k} and ${d * k} divide by ${k * gcd(n, d)}.`], ['Answer', ANS(frac(n / gcd(n, d), d / gcd(n, d)))]] }; }
  if (t === 'cmp') { let [d1, d2] = sample([2, 3, 4, 5, 6, 8, 10], 2), n1 = rint(1, d1 - 1), n2 = rint(1, d2 - 1); if (n1 * d2 === n2 * d1) return null; const L = d1 * d2 / gcd(d1, d2), a = n1 * L / d1, b = n2 * L / d2; return { q: 'Which sign makes this true?', display: `<div class="big">${frac(n1, d1)} ${BOX} ${frac(n2, d2)}</div>`, ans: { choices: ['<', '>'], correct: a < b ? 0 : 1 }, short: `${n1}/${d1} ${a < b ? '<' : '>'} ${n2}/${d2}`, steps: [['Common denominator', `Change both to ${L}ths: ${frac(n1, d1)} = ${frac(a, L)} and ${frac(n2, d2)} = ${frac(b, L)}`], ['Compare', `${frac(n1, d1)} ${ANS(a < b ? '&lt;' : '&gt;')} ${frac(n2, d2)}`]] }; }
  if (t === 'ord') { const d = pick([6, 8, 10, 12]), fr = distinct(3, () => { const dd = pick([2, 3, 4, 5, 6, 8, 10, 12].filter(x => d % x === 0)); const nn = rint(1, dd - 1); return `${nn}/${dd}`; }); const vals = fr.map(f => fv(f)); if (new Set(vals).size < 3) return null; const s = fr.slice().sort((x, y) => fv(x) - fv(y)); return { q: 'Put these fractions in order, smallest first.', display: `<div class="big">${fr.map(f => frac(...f.split('/'))).join(', &nbsp;')}</div>`, ans: { text: [s.join(', '), s.join(','), s.join(' ')], show: s.join(', '), wide: true, pre: 'Type like 1/4, 1/2, 3/4:' }, short: s.join(', '), steps: [['Use a common denominator', fr.map(f => { const [nn, dd] = f.split('/').map(Number); return `${frac(nn, dd)} = ${frac(nn * d / dd, d)}`; }).join(', ')], ['Order', ANS(s.join(', '))]] }; }
  const d = pick([3, 4, 5, 8, 10]), n = rint(-d + 1, 2 * d - 1); if (n === 0 || n === d || n === -d) return null; const v = n / d;
  return { q: 'What number is the arrow pointing to? Write it as a fraction.', display: numberLine(-1, 2, { step: 1 / d, labels: [-1, 0, 1, 2], arrow: v }), ans: { text: [`${n}/${d}`, n < 0 ? `-${-n}/${d}` : null, n > d ? `1 ${n - d}/${d}` : null].filter(Boolean), show: `${n < 0 ? MINUS + (-n) : n}/${d}`, pre: 'Type like 3/4 or −1/4:' }, short: `${n < 0 ? MINUS + (-n) : n}/${d}`, steps: [['Size of each jump', `Each unit is split into ${d}, so each jump is ${frac(1, d)}.`], ['Count from zero', `${Math.abs(n)} jumps ${n < 0 ? 'left' : 'right'} of zero: ${ANS((n < 0 ? MINUS : '') + frac(Math.abs(n), d))}`]] };
}, 'Fractions are rational numbers: they have a place on the number line and can be compared.');

def('s_fracof', 'Fractions of amounts', 'Unit and non-unit fractions of 2- and 3-digit numbers', [{ id: 't', label: 'Fractions', opts: [['u', 'Unit'], ['n', 'Non-unit'], ['ctx', 'Compare in context']] }], o => {
  const t = o('t');
  if (t === 'ctx') { const [d1, d2] = sample([2, 3, 4, 5, 10], 2), n1 = rint(1, d1 - 1), n2 = rint(1, d2 - 1), A = d1 * rint(5, 40), B = d2 * rint(5, 40), a = A / d1 * n1, b = B / d2 * n2; if (a === b) return null; return { q: `Which is more: ${frac(n1, d1)} of £${A} or ${frac(n2, d2)} of £${B}?`, ans: { choices: [`${n1}/${d1} of £${A}`, `${n2}/${d2} of £${B}`], correct: a > b ? 0 : 1 }, steps: [['First amount', `£${A} ÷ ${d1} × ${n1} = £${a}`], ['Second amount', `£${B} ÷ ${d2} × ${n2} = £${b}`], ['Compare', `${ANS(a > b ? `${n1}/${d1} of £${A}` : `${n2}/${d2} of £${B}`)} is more.`]] }; }
  const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]), n = t === 'u' ? 1 : rint(2, d - 1);
  if (t === 'n' && d === 2) return null;
  const N = d * (t === 'u' ? rint(11, 99) : rint(2, 12)), one = N / d;
  return { q: `What is ${frac(n, d)} of ${fmt(N)}?`, ans: { num: one * n }, steps: [['Find one part', `${frac(1, d)} of ${fmt(N)} = ${fmt(N)} ÷ ${d} = ${fmt(one)}`], ...(n > 1 ? [['Find ' + n + ' parts', `${fmt(one)} × ${n} = ${ANS(fmt(one * n))}`]] : [['Answer', ANS(fmt(one))]])] };
}, 'A fraction of a quantity is found by dividing by the denominator and multiplying by the numerator.');

/* ---------- Proportional reasoning ---------- */
def('s_pct', 'Percentages of amounts', '10%, 20%, 25%, 50% and building others', [{ id: 't', label: 'Question', opts: [['basic', '10, 20, 25, 50%'], ['build', 'Build from known %'], ['sale', 'Discounts']] }], o => {
  const t = o('t');
  if (t === 'basic') { const p = pick([10, 20, 25, 50]), N = p === 25 ? 4 * rint(3, 24) : p === 50 ? 2 * rint(6, 49) : 10 * rint(2, 9) ; const r = N * p / 100; const how = { 10: `10% = ${frac(1, 10)}, so divide by 10: ${N} ÷ 10 = ${r}`, 20: `10% is ${N / 10}, so 20% is double: ${r}`, 25: `25% = ${frac(1, 4)}: ${N} ÷ 4 = ${r}`, 50: `50% = ${frac(1, 2)}: ${N} ÷ 2 = ${r}` }[p]; return { q: `What is ${p}% of ${N}?`, ans: { num: r }, steps: [['Use a fraction', how], ['Answer', ANS(fmt(r))]] }; }
  if (t === 'build') { const p = pick([30, 40, 60, 70, 75, 90]), N = p === 75 ? 4 * rint(5, 25) : 10 * rint(2, 30); const r = N * p / 100; const how = p === 75 ? `50% = ${N / 2} and 25% = ${N / 4}, so 75% = ${N / 2} + ${N / 4} = ${r}` : `10% = ${N / 10}, so ${p}% = ${p / 10} × ${N / 10} = ${r}`; return { q: `What is ${p}% of ${N}?`, ans: { num: r }, steps: [['Build from a known percentage', how], ['Answer', ANS(fmt(r))]] }; }
  const item = pick(['rucksack', 'football', 'jacket', 'game', 'scooter']), p = pick([10, 20, 25, 50]), P = p === 25 ? 4 * rint(5, 30) : 10 * rint(2, 12) / (p === 50 ? 1 : 1), off = P * p / 100;
  return { q: `A ${item} costs £${P}. It has ${p}% off in a sale. What is the sale price?`, ans: { num: P - off, unit: '' , pre: '£' }, short: `£${fmt(P - off)}`, steps: [['Find the discount', `${p}% of £${P} = £${fmt(off)}`], ['Take it off', `£${P} ${MINUS} £${fmt(off)} = ${ANS('£' + fmt(P - off))}`]] };
}, 'A percentage is a proportion out of 100.');

def('s_fdp', 'Fractions, decimals and percentages', 'Convert between them and compare', [{ id: 't', label: 'Question', opts: [['conv', 'Convert'], ['ord', 'Order']] }], o => {
  const SET = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 100], [17, 100], [33, 100]];
  if (o('t') === 'conv') { const [n, d] = pick(SET), pc = n * 100 / d, dec = r2(n / d), from = rint(0, 2), to = pick([0, 1, 2].filter(x => x !== from)); const show = [`${n}/${d}`, String(dec), `${pc}%`], lab = ['fraction', 'decimal', 'percentage'];
    return { q: `Write ${from === 0 ? frac(n, d) : show[from]} as a ${lab[to]}.`, ans: to === 1 ? { num: dec } : to === 2 ? { num: pc, unit: '%' } : { text: [`${n}/${d}`, `${pc}/100`], show: `${n}/${d}`, pre: 'Type like 3/4:' }, short: show[to], steps: [['Think out of 100', `${frac(n, d)} = ${frac(pc, 100)}`], ['Convert', `${frac(pc, 100)} = ${dec} = ${pc}%, so the answer is ${ANS(show[to])}`]] }; }
  const ch = sample(SET.filter(x => x[1] !== 100), 3), forms = ch.map((f, i) => [`${f[0]}/${f[1]}`, String(r2(f[0] / f[1])), `${f[0] * 100 / f[1]}%`][i % 3]), vals = ch.map(f => f[0] / f[1]);
  if (new Set(vals).size < 3) return null; const idx = [0, 1, 2].sort((a, b) => vals[a] - vals[b]);
  return { q: 'Put these in order, smallest first.', display: `<div class="big">${forms.join(', &nbsp;')}</div>`, ans: { text: [idx.map(i => forms[i]).join(', '), idx.map(i => forms[i]).join(',')], show: idx.map(i => forms[i]).join(', '), wide: true, pre: 'Type them in order, separated by commas:' }, steps: [['Change them all to percentages', forms.map((f, i) => `${f} = ${r2(vals[i] * 100)}%`).join(', ')], ['Order', ANS(idx.map(i => forms[i]).join(', '))]] };
}, 'Fractions, decimals and percentages are different ways to write the same proportion.');

/* ---------- Patterns and sequences ---------- */
def('s_special', 'Special number patterns', 'Square, cube and triangular numbers, and Fibonacci', [{ id: 't', label: 'Pattern', opts: [['sq', 'Square'], ['cube', 'Cube'], ['tri', 'Triangular'], ['fib', 'Fibonacci']] }], o => {
  const t = o('t');
  if (t === 'sq') { const n = rint(2, 12); if (Math.random() < .5) return { q: `What is ${n}<sup>2</sup>?`, display: n <= 7 ? arrayPic(n, n) : '', ans: { num: n * n }, steps: [['Squared means times itself', `${n}<sup>2</sup> = ${n} × ${n}`], ['Answer', ANS(n * n)]] }; const ch = shuffle([n * n, n * n + pick([1, 2, -1, -2]), n * n + n + pick([1, 3])]); return { q: 'Which of these is a square number?', ans: { choices: ch.map(String), correct: ch.indexOf(n * n) }, steps: [['A square number makes a square array', `${n * n} = ${n} × ${n}`], ['Answer', ANS(n * n)]] }; }
  if (t === 'cube') { const n = rint(1, 5); return { q: `What is ${n}<sup>3</sup>?`, ans: { num: n ** 3 }, steps: [['Cubed means three lots multiplied', `${n}<sup>3</sup> = ${n} × ${n} × ${n}`], ['Calculate', `${n} × ${n} = ${n * n}, then ${n * n} × ${n} = ${ANS(n ** 3)}`]] }; }
  if (t === 'tri') { const k = rint(4, 8), T = range(1, k + 1).map(i => i * (i + 1) / 2), h = rint(3, k); return { q: 'These are triangular numbers. What is the missing one?', display: track(T.map(String), { hide: [h] }), ans: { num: T[h] }, steps: [['Add one more each time', 'Each triangle has one more row: add 2, then 3, then 4, and so on.'], ['Answer', `${T[h - 1]} + ${h + 1} = ${ANS(T[h])}`]] }; }
  const a = rint(1, 5), b = rint(a, a + 5), F = [a, b]; for (let i = 2; i < 7; i++) F.push(F[i - 1] + F[i - 2]); const h = rint(3, 6);
  return { q: 'Each number is the sum of the two before it. What is the missing number?', display: track(F.map(String), { hide: [h] }), ans: { num: F[h] }, steps: [['Fibonacci rule', 'Add the two numbers before.'], ['Answer', h < 6 && h > 1 ? `${F[h - 2]} + ${F[h - 1]} = ${ANS(F[h])}` : ANS(F[h])]] };
}, 'Some patterns in shape and nature follow numerical rules.');

/* ---------- Expressions and equations ---------- */
def('s_missing', 'Missing values and variables', 'Find the unknown in all four operations', [{ id: 't', label: 'Operations', opts: [['as', '+ and −'], ['md', '× and ÷']] }, { id: 'u', label: 'Unknown', opts: [['box', 'Box'], ['let', 'Letter']] }], o => {
  const isBox = o('u') === 'box', U = isBox ? BOX : hl(pick(['a', 'b', 'n', 't', 'x', 'y'])), what = isBox ? 'the missing number' : U;
  if (o('t') === 'as') { const a = rint(100, 999), b = rint(10, a - 10), c = a - b, k = rint(0, 3), S = [[`${a} = ${b} + ${U}`, c, `${a} ${MINUS} ${b} = ${c}`], [`${c} = ${a} ${MINUS} ${U}`, b, `${a} ${MINUS} ${c} = ${b}`], [`${U} ${MINUS} ${b} = ${c}`, a, `${c} + ${b} = ${a}`], [`${b} + ${U} = ${a}`, c, `${a} ${MINUS} ${b} = ${c}`]][k]; return { q: `Find the value of ${what}.`, display: `<div class="big">${S[0]}</div>`, ans: { num: S[1] }, steps: [['Use the inverse', S[2]], ['Answer', `${what === U ? U + ' = ' : ''}${ANS(S[1])}`], ['Check', S[0].replace(U, `<b>${S[1]}</b>`)]] }; }
  const p = rint(2, 12), q = rint(2, 12), k = rint(0, 3), S = [[`${p * q} = ${U} × ${q}`, p, `${p * q} ÷ ${q} = ${p}`], [`${U} ÷ ${p} = ${q}`, p * q, `${q} × ${p} = ${p * q}`], [`${p * q} ÷ ${U} = ${q}`, p, `${p * q} ÷ ${q} = ${p}`], [`${p} × ${U} = ${p * q}`, q, `${p * q} ÷ ${p} = ${q}`]][k];
  return { q: `Find the value of ${what}.`, display: `<div class="big">${S[0]}</div>`, ans: { num: S[1] }, steps: [['Use the fact family', S[2]], ['Answer', `${what === U ? U + ' = ' : ''}${ANS(S[1])}`], ['Check', S[0].replace(U, `<b>${S[1]}</b>`)]] };
}, 'Symbols and letters (variables) stand for quantities in expressions and equations.');

const UNITS = [
  { id: 'nso', title: 'Number structures and operations', desc: 'Integers, place value, decimals, calculating and fractions', groups: [
    { title: 'Integers', topics: ['s_int', 's_intseq'] },
    { title: 'Place value and decimals', topics: ['s_pv', 's_scale', 's_dec'] },
    { title: 'Calculating', topics: ['s_addsub', 's_factors', 's_tables', 's_mult', 's_div', 's_problems'] },
    { title: 'Fractions', topics: ['s_fraccomp', 's_fracof'] }] },
  { id: 'prop', title: 'Proportional reasoning', desc: 'Percentages, fractions and decimals of the same quantity', groups: [{ title: 'Percentages', topics: ['s_pct', 's_fdp'] }] },
  { id: 'pat', title: 'Patterns and sequences', desc: 'Square, cube, triangular and Fibonacci numbers', groups: [{ title: 'Special numbers', topics: ['s_special'] }] },
  { id: 'expr', title: 'Expressions, equations and relationships', desc: 'Missing values, symbols and variables', groups: [{ title: 'Unknowns', topics: ['s_missing'] }] }
];
