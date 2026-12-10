/* First Level generators. One topic per organiser of the draft Technical Framework for Numeracy and Mathematics (June 2026). */
const APP = { title: 'First Level Numeracy', level: 'First Level', sub: 'Unlimited questions on every First Level organiser, with worked answers · draft Technical Framework, June 2026' };
const R3 = [['0', 'To 100'], ['1', 'To 300'], ['2', 'To 1000']];
const MAX3 = [100, 300, 1000];
const STAGE3 = { id: 'stage', label: 'Number range', opts: R3 };
const lim = o => MAX3[stageOf(o('stage'), 3)];

/* ---------- Whole numbers and place value ---------- */
def('f_count', 'Counting and skip counting', 'Count on and back in 1s, 10s and 100s, on and off the decade', [STAGE3,
  { id: 't', label: 'Count in', opts: [['1', '1s'], ['10', '10s'], ['100', '100s']] }, { id: 'd', label: 'Direction', opts: [['f', 'Forwards'], ['b', 'Backwards']] }], o => {
  const L = lim(o); let s = Number(o('t')); if (s === 100 && L < 1000) s = 10;
  const dir = o('d') === 'b' ? -1 : 1, n = 5;
  const start = dir > 0 ? rint(0, L - s * (n + 1)) : rint(s * (n + 1), L);
  const seq = range(0, n).map(i => start + dir * i * s), hide = rint(2, n);
  const vals = seq.map(fmt), ansv = seq[hide];
  return {
    q: `Count ${dir > 0 ? 'forwards' : 'backwards'} in ${s}s. What number goes in the box?`, display: track(vals, { hide: [hide] }),
    ans: { num: ansv },
    steps: [['Find the step', `Each number is ${s} ${dir > 0 ? 'more' : 'less'} than the one before.${s > 1 && start % s ? ` Only the ${s === 10 ? 'tens' : 'hundreds'} digit changes: this count is off the ${s === 10 ? 'decade' : 'hundred'}.` : ''}`],
    ['Count on from the number before', `${fmt(seq[hide - 1])} ${dir > 0 ? '+' : MINUS} ${s} = ${ANS(fmt(ansv))}`]]
  };
}, 'Whole numbers go on without end; we can count, compare and skip count with them.');

def('f_compare', 'Comparing and ordering', 'Use <, > and = and put numbers in order', [STAGE3, { id: 't', label: 'Question', opts: [['sym', 'Symbol'], ['ord', 'Order'], ['bw', 'Between']] }], o => {
  const L = lim(o), t = o('t');
  if (t === 'sym') {
    let a = rint(10, L), b = Math.random() < .15 ? a : (Math.random() < .5 ? rint(10, L) : Number(String(a).split('').reverse().join('')) || a + 1);
    if (b > L) b = rint(10, L);
    const s = a < b ? '<' : a > b ? '>' : '=';
    const [ta, tb] = [Math.floor(a / 100), Math.floor(b / 100)];
    return {
      q: `Which sign makes this true?`, display: `<div class="big">${fmt(a)} ${BOX} ${fmt(b)}</div>`,
      ans: { choices: ['<', '>', '='], correct: ['<', '>', '='].indexOf(s) }, short: `${fmt(a)} ${s} ${fmt(b)}`,
      steps: [['Compare the biggest place first', a === b ? 'The numbers are the same.' : (ta !== tb ? `Hundreds: ${ta} and ${tb}.` : `Same hundreds, so compare the tens: ${Math.floor(a / 10) % 10} and ${Math.floor(b / 10) % 10}${Math.floor(a / 10) % 10 === Math.floor(b / 10) % 10 ? `, then the ones: ${a % 10} and ${b % 10}` : ''}.`)],
      ['Choose the sign', `${fmt(a)} ${ANS(s)} ${fmt(b)}. The open side of &lt; and &gt; faces the bigger number.`]]
    };
  }
  if (t === 'ord') {
    const asc = Math.random() < .5, xs = distinct(4, () => rint(0, L)), sorted = xs.slice().sort((p, q) => asc ? p - q : q - p);
    return {
      q: `Put these numbers in order, ${asc ? 'smallest' : 'largest'} first.`, display: `<div class="big">${xs.map(fmt).join(', &nbsp;')}</div>`,
      ans: { list: sorted }, steps: [['Compare place by place', 'Look at the hundreds first, then the tens, then the ones.'], ['Order', ANS(sorted.map(fmt).join(', '))]]
    };
  }
  const gap = rint(4, L <= 100 ? 12 : 60), a = rint(0, L - gap), b = a + gap, ok = rint(a + 1, b - 1);
  const wrong = distinct(2, () => Math.random() < .5 ? Math.max(0, a - rint(1, gap)) : b + rint(1, gap)).filter(v => v !== ok);
  const ch = shuffle([ok, ...wrong]);
  return {
    q: `Which number is between ${fmt(a)} and ${fmt(b)}?`, ans: { choices: ch.map(fmt), correct: ch.indexOf(ok) },
    steps: [['Between means', `bigger than ${fmt(a)} and smaller than ${fmt(b)}.`], ['Answer', `${ANS(fmt(ok))}, because ${fmt(a)} &lt; ${fmt(ok)} &lt; ${fmt(b)}.`]]
  };
}, 'Numbers can be compared and ordered by size.');

def('f_pv', 'Place value', 'Value of each digit, tens and ones, hundreds, tens and ones', [STAGE3, { id: 't', label: 'Question', opts: [['val', 'Value of a digit'], ['blocks', 'Read the blocks'], ['make', 'Make the number']] }], o => {
  const L = lim(o), t = o('t'), n = L === 100 ? rint(11, 99) : rint(101, L - 1);
  const h = Math.floor(n / 100), te = Math.floor(n / 10) % 10, on = n % 10;
  if (t === 'val') {
    const ds = String(n).split(''), i = rint(0, ds.length - 1), place = ['ones', 'tens', 'hundreds'][ds.length - 1 - i], v = Number(ds[i]) * 10 ** (ds.length - 1 - i);
    if (Number(ds[i]) === 0) return null;
    return {
      q: `What is the value of the digit ${hl(ds[i])} in ${ds.map((d, j) => j === i ? hl(d) : d).join('')}?`, ans: { num: v },
      steps: [['Find its place', table([ds], (ds.length === 3 ? ['Hundreds', 'Tens', 'Ones'] : ['Tens', 'Ones']))], ['Value', `The ${ds[i]} is in the ${place} place, so it is worth ${ANS(fmt(v))}.`]]
    };
  }
  if (t === 'blocks') {
    return {
      q: 'What number do the blocks show?', display: baseTen(h, te, on), ans: { num: n },
      steps: [['Count each kind of block', `${h ? `${h} hundred${h > 1 ? 's' : ''}, ` : ''}${te} ten${te === 1 ? '' : 's'} and ${on} one${on === 1 ? '' : 's'}.`], ['Put them together', `${h ? h * 100 + ' + ' : ''}${te * 10} + ${on} = ${ANS(fmt(n))}`]]
    };
  }
  const parts = [h ? `${h} hundred${h > 1 ? 's' : ''}` : '', `${te} ten${te === 1 ? '' : 's'}`, `${on} one${on === 1 ? '' : 's'}`].filter(Boolean);
  const words = Math.random() < .5;
  return {
    q: words ? `Write ${hl(word(n))} in numerals.` : `What number is ${shuffle(parts).join(', ')}?`, ans: { num: n },
    steps: [['Place each part', table([[h || '', te, on].filter((x, i) => i || h)], h ? ['Hundreds', 'Tens', 'Ones'] : ['Tens', 'Ones'])], ['Number', ANS(fmt(n)) + (on === 0 || te === 0 ? '. Zero holds the empty place.' : '')]]
  };
}, 'Our number system uses ten digits; each place is worth ten times the place to its right.');

def('f_round', 'Rounding and estimating', 'Round to the nearest 10 or 100 and estimate', [STAGE3, { id: 't', label: 'Round to', opts: [['10', 'Nearest 10'], ['100', 'Nearest 100']] }], o => {
  const L = lim(o); let to = Number(o('t')); if (L === 100) to = 10;
  const n = rint(to === 10 ? 11 : 101, L - 1), lo = Math.floor(n / to) * to, hi = lo + to, r = n - lo >= to / 2 ? hi : lo;
  if (n % to === 0) return null;
  return {
    q: `Round ${fmt(n)} to the nearest ${to}.`, display: numberLine(lo, hi, { step: to / 10, labels: [lo, hi, lo + to / 2], points: [[n, fmt(n)]] }), ans: { num: r },
    steps: [[`Which ${to}s is it between?`, `${fmt(n)} is between ${fmt(lo)} and ${fmt(hi)}. Halfway is ${fmt(lo + to / 2)}.`],
    ['Which is nearer?', n - lo === to / 2 ? `${fmt(n)} is exactly halfway, so we round up to ${ANS(fmt(hi))}.` : `${fmt(n)} is nearer to ${ANS(fmt(r))}.`]]
  };
}, 'Rounding gives a close, easy number to estimate with.');

def('f_numline', 'Number lines', 'Find the number the arrow points to', [STAGE3, { id: 't', label: 'Line', opts: [['m', 'Marked'], ['e', 'Few labels']] }], o => {
  const L = lim(o), step = L === 100 ? pick([1, 2, 5]) : pick([10, 5, 2]), span = step * 10, a = rint(0, Math.floor((L - span) / span)) * span, b = a + span;
  const v = a + step * rint(1, 9), few = o('t') === 'e';
  return {
    q: 'What number is the arrow pointing to?', display: numberLine(a, b, { step, labels: few ? [a, b] : range(a, b, step * (few ? 10 : 2)), arrow: v }), ans: { num: v },
    steps: [['Work out the jumps', `From ${fmt(a)} to ${fmt(b)} there are 10 equal jumps, so each jump is ${fmt(span)} ÷ 10 = ${step}.`], ['Count on', `The arrow is ${(v - a) / step} jumps after ${fmt(a)}: ${fmt(a)} + ${(v - a) / step} × ${step} = ${ANS(fmt(v))}`]]
  };
}, 'Position on a number line shows the size of a number.');

def('f_partition', 'Flexible partitioning', 'Split numbers in different ways', [STAGE3, { id: 't', label: 'Question', opts: [['nc', 'Non-standard'], ['pw', 'Part-whole'], ['dbl', 'Doubles']] }], o => {
  const L = lim(o), t = o('t');
  if (t === 'nc') {
    const n = L === 100 ? rint(21, 99) : rint(120, L - 1), te = Math.floor(n / 10), on = n % 10, give = rint(1, Math.min(3, te - 1)), t2 = te - give, o2 = on + 10 * give;
    return {
      q: `${fmt(n)} is ${hl(t2 + ' tens')} and how many ones?`, ans: { num: o2, unit: 'ones' },
      steps: [['Standard split', `${fmt(n)} = ${te} tens and ${on} ones.`], ['Swap tens for ones', `Take ${give} ten${give > 1 ? 's' : ''} away and change ${give > 1 ? 'them' : 'it'} into ${give * 10} ones: ${on} + ${give * 10} = ${ANS(o2)} ones.`], ['Check', `${t2 * 10} + ${o2} = ${fmt(n)}`]]
    };
  }
  if (t === 'pw') {
    const n = L === 100 ? rint(20, 100) : rint(100, L), a = rint(1, n - 1), b = n - a, hide = rint(0, 2);
    const vals = [n, a, b].map((v, i) => i === hide ? '?' : fmt(v));
    const ansv = [n, a, b][hide];
    return {
      q: 'What is the missing number?', display: partWhole(...vals), ans: { num: ansv },
      steps: [['Part-whole', 'The two parts add to make the whole.'], ['Calculate', hide === 0 ? `${fmt(a)} + ${fmt(b)} = ${ANS(fmt(n))}` : `${fmt(n)} ${MINUS} ${fmt(hide === 1 ? b : a)} = ${ANS(fmt(ansv))}`]]
    };
  }
  const half = L === 100 ? rint(6, 50) : rint(51, L / 2), n = half * 2;
  return {
    q: `${fmt(n)} is double what number?`, ans: { num: half },
    steps: [['Halve each part', (n % 20 >= 10 ? `Split ${fmt(n)} into parts that halve easily: ${fmt(n - n % 20)} + ${n % 20}. Half of ${fmt(n - n % 20)} is ${fmt((n - n % 20) / 2)} and half of ${n % 20} is ${n % 20 / 2}.` : `Split ${fmt(n)} into ${n - n % 10 ? fmt(n - n % 10) + ' + ' : ''}${n % 10} and halve each part: ${n - n % 10 ? fmt((n - n % 10) / 2) + ' + ' : ''}${(n % 10) / 2}.`)], ['Answer', `Half of ${fmt(n)} is ${ANS(fmt(half))}, so ${fmt(n)} is double ${fmt(half)}.`]]
  };
}, 'Numbers can be split into parts in more than one way.');

/* ---------- Addition and subtraction ---------- */
def('f_fluency', 'Mental facts', '1 more or less, 10 more or less, bonds, doubles and halves', [{ id: 'stage', label: 'Stage', opts: [['0', 'Within 20'], ['1', 'Within 100'], ['2', 'Within 1000']] }, { id: 't', label: 'Fact', opts: [['more', 'More or less'], ['bond', 'Number bonds'], ['dbl', 'Doubles and halves']] }], o => {
  const s = stageOf(o('stage'), 3), t = o('t');
  if (t === 'more') {
    const d = pick(s === 0 ? [1] : s === 1 ? [1, 10] : [1, 10, 100]), up = Math.random() < .5, n = rint(d + 1, [20, 100, 1000][s] - d - 1), r = up ? n + d : n - d;
    return { q: `What is ${d} ${up ? 'more' : 'less'} than ${fmt(n)}?`, ans: { num: r }, steps: [['Change one digit', d === 1 ? 'Count on or back one.' : `Only the ${d === 10 ? 'tens' : 'hundreds'} digit changes${(up && Math.floor(n / d) % 10 === 9) || (!up && Math.floor(n / d) % 10 === 0) ? ', and it crosses into the next place' : ''}.`], ['Answer', `${fmt(n)} ${up ? '+' : MINUS} ${d} = ${ANS(fmt(r))}`]] };
  }
  if (t === 'bond') {
    const T = [pick([10, 20]), 100, pick([100, 1000])][s], step = T === 1000 ? pick([10, 50, 100]) : T === 100 ? pick([1, 5, 10]) : 1, a = rint(1, T / step - 1) * step;
    return { q: `${fmt(a)} + ${BOX} = ${fmt(T)}`, ans: { num: T - a }, steps: [['Bond to ' + T, `What adds to ${fmt(a)} to make ${fmt(T)}?`], ['Answer', `${fmt(T)} ${MINUS} ${fmt(a)} = ${ANS(fmt(T - a))}`]] };
  }
  const half = Math.random() < .5, n = s === 0 ? rint(1, 10) : s === 1 ? rint(6, 50) : rint(1, 50) * 10 + pick([0, 0, 5]) * (s === 2 ? 1 : 0);
  return half ? { q: `What is half of ${fmt(2 * n)}?`, ans: { num: n }, steps: [['Halve', `Split ${fmt(2 * n)} into two equal parts.`], ['Answer', `${fmt(n)} + ${fmt(n)} = ${fmt(2 * n)}, so half is ${ANS(fmt(n))}.`]] }
    : { q: `What is double ${fmt(n)}?`, ans: { num: 2 * n }, steps: [['Double means two lots of', `${fmt(n)} + ${fmt(n)}`], ['Answer', ANS(fmt(2 * n))]] };
}, 'Known facts help us calculate quickly in our heads.');

function addsubWork(a, b, op) {
  if (op === '+') {
    const bt = b - b % 10, bo = b % 10;
    return [['Estimate', `About ${fmt(Math.round(a / 10) * 10)} + ${fmt(Math.round(b / 10) * 10)} = ${fmt(Math.round(a / 10) * 10 + Math.round(b / 10) * 10)}`],
    ['Partition the second number', bt && bo ? `${fmt(a)} + ${fmt(bt)} = ${fmt(a + bt)}, then ${fmt(a + bt)} + ${bo} = ${fmt(a + b)}` : `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}`],
    ['Answer', `${fmt(a)} + ${fmt(b)} = ${ANS(fmt(a + b))}`]];
  }
  const bt = b - b % 10, bo = b % 10;
  return [['Estimate', `About ${fmt(Math.round(a / 10) * 10)} ${MINUS} ${fmt(Math.round(b / 10) * 10)} = ${fmt(Math.round(a / 10) * 10 - Math.round(b / 10) * 10)}`],
  ['Count back in parts', bt && bo ? `${fmt(a)} ${MINUS} ${fmt(bt)} = ${fmt(a - bt)}, then ${fmt(a - bt)} ${MINUS} ${bo} = ${fmt(a - b)}` : `${fmt(a)} ${MINUS} ${fmt(b)} = ${fmt(a - b)}`],
  ['Check with the inverse', `${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}, so ${fmt(a)} ${MINUS} ${fmt(b)} = ${ANS(fmt(a - b))}`]];
}
def('f_addsub', 'Adding and subtracting', 'Mental and written calculations, including three numbers', [{ id: 'stage', label: 'Stage', opts: [['0', 'Within 30'], ['1', 'Within 100'], ['2', 'Within 1000']] }, { id: 't', label: 'Type', opts: [['+', 'Add'], ['-', 'Subtract'], ['3', 'Three numbers']] }], o => {
  const T = [30, 100, 1000][stageOf(o('stage'), 3)], t = o('t');
  if (t === '3') {
    const a = rint(1, T / 4), b = rint(1, T / 4), c = rint(1, T / 4), bond = [a, b, c].find((x, i, s) => s.some((y, j) => j !== i && (x + y) % 10 === 0));
    return {
      q: `${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${BOX}`, ans: { num: a + b + c },
      steps: [['Look for an easy pair', bond !== undefined ? `Two of the numbers make a multiple of ten, so add those first.` : 'Add in any order: addition can be done in any order.'],
      ['Add', `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}, then ${fmt(a + b)} + ${fmt(c)} = ${ANS(fmt(a + b + c))}`]]
    };
  }
  if (t === '+') { const a = rint(T / 10, T * .6), b = rint(2, T - a); return { q: `${fmt(a)} + ${fmt(b)} = ${BOX}`, ans: { num: a + b }, steps: addsubWork(a, b, '+') }; }
  const a = rint(T / 5, T), b = rint(2, a - 1); return { q: `${fmt(a)} ${MINUS} ${fmt(b)} = ${BOX}`, ans: { num: a - b }, steps: addsubWork(a, b, '-') };
}, 'Addition and subtraction strategies work with any whole numbers.');

def('f_equals', 'The equals sign', 'Balance both sides and use ≠', [{ id: 't', label: 'Question', opts: [['bal', 'Balance'], ['tf', 'True or false']] }], o => {
  if (o('t') === 'bal') {
    const a = rint(3, 15), b = rint(2, 12), s = a + b, c = rint(1, s - 1), d = s - c;
    return { q: 'What number makes both sides equal?', display: `<div class="big">${a} + ${b} = ${c} + ${BOX}</div>`, ans: { num: d }, steps: [['= means "is the same as"', `The left side is ${a} + ${b} = ${s}.`], ['Balance', `${c} + ${BOX} must also make ${s}, so ${BOX} = ${s} ${MINUS} ${c} = ${ANS(d)}.`]] };
  }
  const a = rint(3, 15), b = rint(2, 12), s = a + b, c = rint(1, s - 1), d = s - c + pick([0, 0, 1, -1, 2]), eq = c + d === s, sub = Math.random() < .3;
  const left = sub ? `${s + c} ${MINUS} ${c}` : `${a} + ${b}`, right = sub ? `${a} + ${b}` : `${c} + ${d}`, ok = sub ? true : eq;
  return { q: 'Should the sign be = or ≠?', display: `<div class="big">${left} ${BOX} ${right}</div>`, ans: { choices: ['=', '≠'], correct: ok ? 0 : 1 }, short: ok ? '=' : '≠', steps: [['Work out each side', `${left} = ${sub ? a + b : s}, and ${right} = ${sub ? a + b : c + d}.`], ['Choose', ok ? `Both sides are the same, so use ${ANS('=')}.` : `They are different, so use ${ANS('≠')} (not equal to).`]] };
}, 'The equals sign shows that both sides have the same value.');

def('f_inverse', 'Fact families and inverse', 'Use addition to check subtraction', [{ id: 'stage', label: 'Stage', opts: [['0', 'Within 30'], ['1', 'Within 100'], ['2', 'Within 1000']] }], o => {
  const T = [30, 100, 1000][stageOf(o('stage'), 3)], a = rint(2, T / 2), b = rint(2, T / 2), c = a + b, k = rint(0, 2);
  const facts = [`${fmt(a)} + ${fmt(b)} = ${fmt(c)}`, `${fmt(b)} + ${fmt(a)} = ${fmt(c)}`, `${fmt(c)} ${MINUS} ${fmt(a)} = ${fmt(b)}`, `${fmt(c)} ${MINUS} ${fmt(b)} = ${fmt(a)}`];
  if (k === 0) return { q: `${fmt(a)} + ${fmt(b)} = ${fmt(c)}. Use this to find ${fmt(c)} ${MINUS} ${fmt(b)}.`, ans: { num: a }, steps: [['Subtraction undoes addition', `If ${fmt(a)} + ${fmt(b)} = ${fmt(c)}, taking ${fmt(b)} away again gets back to ${fmt(a)}.`], ['Answer', `${fmt(c)} ${MINUS} ${fmt(b)} = ${ANS(fmt(a))}`], ['The whole fact family', facts.join('<br>')]] };
  if (k === 1) { const w = Math.random() < .5, shown = w ? b + pick([1, -1, 10, -10]) : b; return { q: `Is ${fmt(c)} ${MINUS} ${fmt(a)} = ${fmt(shown)} correct? Check with addition.`, ans: { choices: ['Correct', 'Wrong'], correct: shown === b ? 0 : 1 }, short: shown === b ? 'Correct' : `Wrong (it is ${fmt(b)})`, steps: [['Add back', `${fmt(shown)} + ${fmt(a)} = ${fmt(shown + a)}`], ['Compare', shown === b ? `That gives ${fmt(c)}, so it is ${ANS('correct')}.` : `That is not ${fmt(c)}, so it is ${ANS('wrong')}. The answer is ${fmt(b)}.`]] }; }
  return { q: `Which number completes the fact family?<br>${fmt(a)}, ${fmt(b)} and ${BOX}`, ans: { num: c }, steps: [['A fact family uses three numbers', 'The two parts add to make the whole.'], ['Answer', `${fmt(a)} + ${fmt(b)} = ${ANS(fmt(c))}`], ['The family', facts.join('<br>')]] };
}, 'Subtraction is the inverse of addition.');

def('f_wordadd', 'Word problems (+ and −)', 'One- and two-step problems in context', [{ id: 'stage', label: 'Stage', opts: [['0', 'Within 30'], ['1', 'Within 100'], ['2', 'Within 1000']] }, { id: 't', label: 'Steps', opts: [['1', 'One step'], ['2', 'Two steps']] }], o => {
  const T = [30, 100, 1000][stageOf(o('stage'), 3)], two = o('t') === '2', n = name();
  if (!two) {
    const k = rint(0, 3), a = rint(T / 4, T * .7), b = rint(2, Math.min(a - 1, T - a));
    const S = [
      [`${n} has ${fmt(a)} stickers and gets ${fmt(b)} more. How many stickers does ${n} have now?`, a + b, '+'],
      [`A bus has ${fmt(a)} passengers. ${fmt(b)} get off. How many are left on the bus?`, a - b, '-'],
      [`${n} scored ${fmt(a)} points and their friend scored ${fmt(b)}. How many more points did ${n} score?`, a - b, '-'],
      [`There are ${fmt(a)} books on one shelf and ${fmt(b)} on another. How many books are there altogether?`, a + b, '+']][k];
    return { q: S[0], ans: { num: S[1] }, steps: [['Choose the operation', S[2] === '+' ? 'Putting together or getting more: add.' : (k === 2 ? 'Finding the difference: subtract.' : 'Taking away: subtract.')], ['Calculate', `${fmt(a)} ${S[2] === '+' ? '+' : MINUS} ${fmt(b)} = ${ANS(fmt(S[1]))}`]] };
  }
  const a = rint(T / 3, T * .6), b = rint(2, T * .3), c = rint(2, a + b - 2);
  return { q: `A shop had ${fmt(a)} apples. A delivery brought ${fmt(b)} more. Then ${fmt(c)} were sold. How many apples are left?`, ans: { num: a + b - c }, steps: [['Step 1: add the delivery', `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}`], ['Step 2: take away the ones sold', `${fmt(a + b)} ${MINUS} ${fmt(c)} = ${ANS(fmt(a + b - c))}`], ['Check by estimating', `About ${fmt(Math.round(a / 10) * 10)} + ${fmt(Math.round(b / 10) * 10)} ${MINUS} ${fmt(Math.round(c / 10) * 10)} = ${fmt(Math.round(a / 10) * 10 + Math.round(b / 10) * 10 - Math.round(c / 10) * 10)}`]] };
}, 'Addition and subtraction solve problems about combining, taking away and comparing.');

/* ---------- Multiplication and division ---------- */
const TB = [['a', '2, 5, 10'], ['b', '2, 4, 5, 10'], ['c', '3 and 6'], ['d', 'All (2–6, 10)']];
const tabOf = o => ({ a: [2, 5, 10], b: [2, 4, 5, 10], c: [3, 6], d: [2, 3, 4, 5, 6, 10] })[o('tab')];
def('f_tables', 'Multiplication and division facts', 'Recall the 2, 3, 4, 5, 6 and 10 times tables', [{ id: 'tab', label: 'Tables', opts: TB }, { id: 't', label: 'Type', opts: [['x', '×'], ['d', '÷'], ['m', 'Missing number']] }], o => {
  const T = pick(tabOf(o)), k = rint(0, 10), t = o('t');
  if (t === 'x') { const [p, q] = Math.random() < .5 ? [k, T] : [T, k]; return { q: `${p} × ${q} = ${BOX}`, ans: { num: p * q }, steps: [['Use the ' + T + ' times table', k === 0 ? 'Anything multiplied by 0 is 0.' : k === 1 ? 'Multiplying by 1 leaves the number the same.' : `Count in ${T}s, ${k} times: ${range(1, k).map(i => i * T).join(', ')}`], ['Answer', `${p} × ${q} = ${ANS(p * q)}`]] }; }
  if (t === 'd') { const kk = Math.max(1, k); return { q: `${T * kk} ÷ ${T} = ${BOX}`, ans: { num: kk }, steps: [['Think multiplication', `How many ${T}s make ${T * kk}? ${BOX} × ${T} = ${T * kk}`], ['Answer', `${kk} × ${T} = ${T * kk}, so ${T * kk} ÷ ${T} = ${ANS(kk)}`]] }; }
  const kk = Math.max(1, k); return { q: `${BOX} × ${T} = ${T * kk}`, ans: { num: kk }, steps: [['Use division', `${T * kk} ÷ ${T} = ${kk}`], ['Answer', `${ANS(kk)} × ${T} = ${T * kk}`]] };
}, 'Equal groups can be counted quickly by multiplying.');

def('f_arrays', 'Arrays', 'Write multiplication and division sentences for an array', [{ id: 'tab', label: 'Tables', opts: TB }], o => {
  const r = pick(tabOf(o).filter(x => x <= 6)), c = rint(2, Math.min(10, Math.floor(30 / r))), k = rint(0, 2);
  const steps = [['Rows and columns', `There are ${r} rows of ${c}.`], ['Fact family', `${r} × ${c} = ${r * c}<br>${c} × ${r} = ${r * c}<br>${r * c} ÷ ${r} = ${c}<br>${r * c} ÷ ${c} = ${r}`]];
  if (k === 0) return { q: 'How many dots are in this array?', display: arrayPic(r, c), ans: { num: r * c }, steps: [...steps, ['Answer', ANS(r * c)]] };
  if (k === 1) { const ch = shuffle([`${c} × ${r}`, `${r} + ${c}`, `${r * c} × ${r}`]); return { q: `This array shows ${r} × ${c}. Which other multiplication does it show?`, display: arrayPic(r, c), ans: { choices: ch, correct: ch.indexOf(`${c} × ${r}`) }, short: `${c} × ${r}`, steps: [...steps, ['Multiplication can be done in any order', `${r} × ${c} = ${c} × ${r} = ${r * c}, so the answer is ${ANS(`${c} × ${r}`)}`]] }; }
  return { q: `${r * c} dots are put into ${r} equal rows. How many are in each row?`, display: arrayPic(r, c), ans: { num: c }, steps: [...steps, ['Answer', `${r * c} ÷ ${r} = ${ANS(c)}`]] };
}, 'Arrays show multiplication as rows and columns.');

def('f_multiples', 'Multiples', 'Recognise multiples of 2, 3, 4, 5, 6, 10 and 100', [{ id: 'tab', label: 'Multiples of', opts: [['a', '2, 5, 10'], ['b', '3, 4, 6'], ['c', '100']] }], o => {
  const t = o('tab'), m = t === 'c' ? 100 : pick(t === 'a' ? [2, 5, 10] : [3, 4, 6]), lim2 = m === 100 ? 1000 : m * 12;
  const yes = m * rint(1, lim2 / m), nos = distinct(3, () => { let x; do x = rint(m + 1, lim2); while (x % m === 0); return x; });
  const ch = shuffle([yes, ...nos]);
  const rule = { 2: 'it ends in 0, 2, 4, 6 or 8', 5: 'it ends in 0 or 5', 10: 'it ends in 0', 100: 'it ends in 00' }[m] || `it is in the ${m} times table`;
  return { q: `Which number is a multiple of ${m}?`, ans: { choices: ch.map(fmt), correct: ch.indexOf(yes) }, steps: [['What is a multiple?', `A multiple of ${m} is in the ${m} times table (count in ${m}s from zero).`], ['Check', `${fmt(yes)} is a multiple of ${m} because ${rule}: ${yes / m} × ${m} = ${fmt(yes)}. Answer: ${ANS(fmt(yes))}`]] };
}, 'Skip counting from zero gives the multiples of a number.');

def('f_divide', 'Division and remainders', 'Sharing, grouping and remainders', [{ id: 'tab', label: 'Tables', opts: TB }, { id: 't', label: 'Type', opts: [['share', 'Sharing'], ['group', 'Grouping'], ['rem', 'Remainders']] }], o => {
  const d = pick(tabOf(o)), q = rint(2, 10), t = o('t'), n = name();
  if (t === 'share') return { q: `${d * q} sweets are shared equally between ${d} children. How many does each child get?`, ans: { num: q }, steps: [['Sharing', `Share ${d * q} into ${d} equal groups: ${d * q} ÷ ${d}`], ['Use a known fact', `${q} × ${d} = ${d * q}, so each child gets ${ANS(q)}.`]] };
  if (t === 'group') return { q: `${n} packs ${d * q} eggs into boxes of ${d}. How many boxes are filled?`, display: d * q <= 30 ? groupsPic(q, d) : '', ans: { num: q }, steps: [['Grouping', `How many groups of ${d} are in ${d * q}? ${d * q} ÷ ${d}`], ['Answer', `${q} × ${d} = ${d * q}, so ${ANS(q + ' boxes')}.`]] };
  const r = rint(1, d - 1), N = d * q + r;
  if (d === 2 && Math.random() < .5) return null;
  return { q: `${N} ÷ ${d} = ${BOX} remainder ${BOX}`, display: N <= 40 ? groupsPic(q, d, r) : '', ans: { text: [`${q} r ${r}`, `${q}r${r}`, `${q} remainder ${r}`, `${q} r${r}`], show: `${q} r ${r}`, pre: 'Type like 4 r 2:' }, short: `${q} r ${r}`, steps: [['How many groups of ' + d + '?', `${q} × ${d} = ${q * d}, and ${(q + 1) * d} is too many.`], ['What is left?', `${N} ${MINUS} ${q * d} = ${r}`], ['Answer', ANS(`${q} r ${r}`)]] };
}, 'Division shares or groups a quantity equally; sometimes there is a remainder.');

def('f_mdlinks', 'Doubling and halving links', 'Use 2×, 4× and 3×, 6× links', [], o => {
  const k = rint(2, 10), up = Math.random() < .5, pair = pick([[2, 4], [3, 6], [5, 10]]), [a, b] = pair;
  if (up) return { q: `${a} × ${k} = ${a * k}. Use this to find ${b} × ${k}.`, ans: { num: b * k }, steps: [['Spot the link', `${b} is double ${a}, so ${b} × ${k} is double ${a} × ${k}.`], ['Double', `Double ${a * k} = ${ANS(b * k)}`]] };
  return { q: `${b} × ${k} = ${b * k}. Use this to find ${a} × ${k}.`, ans: { num: a * k }, steps: [['Spot the link', `${a} is half of ${b}, so ${a} × ${k} is half of ${b} × ${k}.`], ['Halve', `Half of ${b * k} = ${ANS(a * k)}`]] };
}, 'Tables are linked: the 4 times table is double the 2 times table.');

/* ---------- Fractions ---------- */
def('f_fracname', 'Naming fractions', 'Unit and non-unit fractions of a shape', [{ id: 't', label: 'Fractions', opts: [['u', 'Halves and quarters'], ['v', 'Unit fractions'], ['n', 'Non-unit fractions']] }], o => {
  const t = o('t'), d = t === 'u' ? pick([2, 4]) : pick([2, 3, 4, 5, 6, 8, 10]), n = t === 'n' ? rint(2, d - 1) : t === 'u' ? (d === 4 ? pick([1, 3]) : 1) : 1;
  if (d === 2 && t === 'n') return null;
  return { q: 'What fraction of the bar is shaded?', display: fracBar(d, n), ans: { text: [`${n}/${d}`, fracWord(n, d), `${word(n)}-${FRACW[d][n === 1 ? 0 : 1]}`], show: `${n}/${d}`, pre: 'Type like 3/4:' }, short: `${n}/${d}`,
    steps: [['Denominator: how many equal parts?', `The bar has ${d} equal parts.`], ['Numerator: how many are shaded?', `${n} ${n === 1 ? 'is' : 'are'} shaded.`], ['Fraction', `${ANS(frac(n, d))} (${fracWord(n, d)})${n === 1 ? ': a unit fraction, because the numerator is 1.' : ''}`]] };
}, 'A fraction is a number of equal parts of a whole.');

def('f_fraceq', 'Equivalent and comparing fractions', 'Equivalent fractions, comparing unit fractions, mixed numbers', [{ id: 't', label: 'Question', opts: [['eq', 'Equivalent'], ['cmp', 'Compare'], ['mix', 'Mixed numbers']] }], o => {
  const t = o('t');
  if (t === 'eq') { const [n, d] = pick([[1, 2], [1, 3], [1, 4], [3, 4], [2, 3], [1, 5]]), k = pick([2, 3, 4].filter(x => d * x <= 12)); return { q: `${frac(n, d)} = ${frac(BOX, d * k)}`, display: fracWall([[n, d], [n * k, d * k]]), ans: { num: n * k }, short: `${n * k}/${d * k}`, steps: [['Look at the wall', `${frac(n, d)} covers the same length as ${n * k} pieces of ${frac(1, d * k)}.`], ['Multiply top and bottom by the same number', `${d} × ${k} = ${d * k}, so ${n} × ${k} = ${ANS(n * k)}`]] }; }
  if (t === 'cmp') { const [a, b] = sample([2, 3, 4, 5, 6, 8, 10], 2), big = Math.min(a, b); const ch = [`1/${a}`, `1/${b}`]; return { q: `Which is bigger: ${frac(1, a)} or ${frac(1, b)} of the same bar?`, display: fracWall([[1, a], [1, b]]), ans: { choices: ch, correct: big === a ? 0 : 1 }, steps: [['More parts means smaller parts', `Splitting the same whole into ${Math.max(a, b)} parts makes smaller pieces than splitting it into ${big}.`], ['Answer', `${ANS(frac(1, big))} is bigger.`]] }; }
  const d = pick([2, 3, 4, 5]), w = rint(1, 3), n = rint(1, d - 1), top = w * d + n, toMixed = Math.random() < .6;
  return toMixed ? { q: `Write ${frac(top, d)} as a mixed number.`, ans: { text: [`${w} ${n}/${d}`, `${w}+${n}/${d}`], show: `${w} ${n}/${d}`, pre: 'Type like 1 2/3:' }, short: `${w} ${n}/${d}`, steps: [[`How many wholes?`, `${d} ${FRACW[d][1]} make one whole. ${top} ÷ ${d} = ${w} remainder ${n}.`], ['Mixed number', ANS(mixed(w, n, d))]] }
    : { q: `Write ${mixed(w, n, d)} as an improper fraction.`, ans: { text: [`${top}/${d}`], show: `${top}/${d}` }, short: `${top}/${d}`, steps: [['Change the wholes into ' + FRACW[d][1], `${w} whole${w > 1 ? 's' : ''} = ${w * d} ${FRACW[d][1]}`], ['Add the extra', `${w * d} + ${n} = ${top}, so ${ANS(frac(top, d))}`]] };
}, 'Different fractions can have the same value; fractions can be greater than one.');

def('f_fracof', 'Fractions of amounts', 'Halves, quarters and unit fractions of a number', [{ id: 't', label: 'Fractions', opts: [['hq', 'Halves and quarters'], ['u', 'Unit fractions'], ['w', 'Find the whole']] }], o => {
  const t = o('t');
  if (t === 'w') { const d = pick([2, 4]), part = rint(2, 10); return { q: `${frac(1, d)} of a bag of marbles is ${part} marbles. How many marbles are in the whole bag?`, display: barModel('?', range(1, d).map((_, i) => ({ v: i === 0 ? part : '' }))), ans: { num: part * d }, steps: [['Draw a bar model', `The whole is ${d} equal parts and each part is ${part}.`], ['Multiply', `${part} × ${d} = ${ANS(part * d)}`]] }; }
  const d = t === 'hq' ? pick([2, 4]) : pick([2, 3, 4, 5, 6, 10]), k = rint(1, 10), N = d * k;
  return { q: `What is ${frac(1, d)} of ${N}?`, display: N <= 40 ? barModel(N, range(1, d).map((_, i) => ({ v: i === 0 ? '?' : '' }))) : '', ans: { num: k }, steps: [['Divide by the denominator', `Finding ${frac(1, d)} means sharing into ${d} equal parts: ${N} ÷ ${d}`], ['Answer', `${N} ÷ ${d} = ${ANS(k)}${d === 4 ? ` (half of ${N} is ${N / 2}, and half again is ${k})` : ''}`]] };
}, 'A unit fraction of a quantity is found by dividing.');

def('f_fracline', 'Fractions on a number line', 'Count in unit fractions and place fractions', [], o => {
  const d = pick([2, 3, 4, 5]), n = rint(1, 2 * d - 1), k = n === d ? null : n;
  if (!k) return null;
  return { q: 'What fraction is the arrow pointing to?', display: numberLine(0, 2, { step: 1 / d, labels: [0, 1, 2], arrow: n / d }), ans: { text: [`${n}/${d}`, ...(n > d ? [`1 ${n - d}/${d}`] : [])], show: `${n}/${d}`, pre: 'Type like 3/4:' }, short: n > d ? `${n}/${d} = 1 ${n - d}/${d}` : `${n}/${d}`,
    steps: [['Size of each jump', `Between 0 and 1 there are ${d} equal jumps, so each jump is ${frac(1, d)}.`], ['Count the jumps', `The arrow is ${n} jumps from 0: ${ANS(frac(n, d))}${n > d ? ` = ${mixed(1, n - d, d)}` : ''}`]] };
}, 'Fractions are numbers with a place on the number line.');

/* ---------- Patterns and sequences ---------- */
def('f_seq', 'Number sequences', 'Next term, missing term, wrong term and the rule', [STAGE3, { id: 't', label: 'Question', opts: [['next', 'Next'], ['miss', 'Missing'], ['err', 'Spot the error'], ['rule', 'Rule']] }], o => {
  const L = lim(o), t = o('t'), s = pick(L === 100 ? [1, 2, 3, 4, 5, 10] : [2, 3, 4, 5, 10, 20, 25, 50, 100]), up = Math.random() < .6, d = up ? s : -s;
  const start = up ? rint(0, L - s * 7) : rint(s * 7, L), seq = range(0, 5).map(i => start + d * i);
  const rule = `${up ? 'add' : 'subtract'} ${s} each time`;
  if (t === 'next') return { q: 'What is the next number?', display: track([...seq.slice(0, 5).map(fmt), '?'], { hide: [5] }), ans: { num: seq[5] }, steps: [['Find the rule', cap1(rule) + '.'], ['Next term', `${fmt(seq[4])} ${up ? '+' : MINUS} ${s} = ${ANS(fmt(seq[5]))}`]] };
  if (t === 'miss') { const h = rint(1, 4); return { q: 'What is the missing number?', display: track(seq.map(fmt), { hide: [h] }), ans: { num: seq[h] }, steps: [['Find the rule', cap1(rule) + '.'], ['Missing term', `${fmt(seq[h - 1])} ${up ? '+' : MINUS} ${s} = ${ANS(fmt(seq[h]))}`]] }; }
  if (t === 'err') { const h = rint(2, 4), bad = seq[h] + pick([1, -1, 10, -10].filter(x => Math.abs(x) !== s)), shown = seq.map((v, i) => i === h ? bad : v); return { q: 'One number in this sequence is wrong. Which one?', display: track(shown.map(fmt)), ans: { num: bad }, short: `${fmt(bad)} should be ${fmt(seq[h])}`, steps: [['Find the rule from the start', cap1(rule) + '.'], ['Check each term', `${fmt(seq[h - 1])} ${up ? '+' : MINUS} ${s} = ${fmt(seq[h])}, not ${fmt(bad)}. The wrong number is ${ANS(fmt(bad))}.`]] }; }
  return { q: 'What is the rule for this sequence?', display: track(seq.slice(0, 5).map(fmt)), ans: { choices: shuffle([rule, `${up ? 'subtract' : 'add'} ${s} each time`, `${up ? 'add' : 'subtract'} ${s === 10 ? 1 : 10} each time`]), correct: -1 }, short: rule, steps: [['Look at the difference', `${fmt(seq[0])} to ${fmt(seq[1])} is ${up ? 'up' : 'down'} ${s}.`], ['Rule', ANS(cap1(rule))]] };
}, 'A rule can generate a sequence of numbers.');
/* fix the "rule" question's correct index after shuffling */
{ const m = MODS.find(x => x.id === 'f_seq'), mk = m.make; m.make = o => { const Q = mk(o); if (Q && Q.ans && Q.ans.choices && Q.ans.correct === -1) Q.ans.correct = Q.ans.choices.indexOf(Q.short); return Q; }; }

def('f_oddeven', 'Odd and even', 'Use the ones digit to tell odd from even', [STAGE3], o => {
  const L = lim(o), n = rint(1, L), ev = n % 2 === 0;
  return { q: `Is ${fmt(n)} odd or even?`, ans: { choices: ['Odd', 'Even'], correct: ev ? 1 : 0 }, steps: [['Look at the ones digit', `The ones digit is ${n % 10}.`], ['Decide', ev ? `0, 2, 4, 6 and 8 are even, so ${fmt(n)} is ${ANS('even')}: it splits into two equal whole parts.` : `1, 3, 5, 7 and 9 are odd, so ${fmt(n)} is ${ANS('odd')}.`]] };
}, 'Even numbers split into two equal whole parts; odd numbers do not.');

/* ---------- Expressions and equations ---------- */
def('f_missing', 'Missing numbers and symbols', 'Find the unknown in + and − sentences', [{ id: 'stage', label: 'Stage', opts: [['0', 'Within 10'], ['1', 'Within 30'], ['2', 'Within 100']] }, { id: 't', label: 'Unknown', opts: [['box', 'Box'], ['sym', 'Symbol'], ['let', 'Letter']] }], o => {
  const T = [10, 30, 100][stageOf(o('stage'), 3)], t = o('t'), U = t === 'box' ? BOX : t === 'sym' ? hl(pick(['★', '▲', '♥', '●'])) : hl(pick(['a', 'b', 'n', 'x', 'y'])), Ut = t === 'box' ? 'the box' : 'it';
  const a = rint(1, T - 1), b = rint(1, T - a), c = a + b, k = rint(0, 3);
  const S = [[`${a} + ${U} = ${c}`, b, `${c} ${MINUS} ${a} = ${b}`], [`${U} + ${b} = ${c}`, a, `${c} ${MINUS} ${b} = ${a}`], [`${c} ${MINUS} ${U} = ${a}`, b, `${c} ${MINUS} ${a} = ${b}`], [`${U} ${MINUS} ${b} = ${a}`, c, `${a} + ${b} = ${c}`]][k];
  return { q: `What is the value of ${t === 'box' ? 'the missing number' : U}?`, display: `<div class="big">${S[0]}</div>`, ans: { num: S[1] }, steps: [['Use the fact family', `Use the inverse operation to find ${Ut}: ${S[2]}`], ['Answer', `${t === 'box' ? 'The missing number' : U} = ${ANS(S[1])}`], ['Check', S[0].replace(U, `<b>${S[1]}</b>`)]] };
}, 'A picture, symbol or letter can stand for an unknown number.');

const UNITS = [
  { id: 'nso', title: 'Number structures and operations', desc: 'Whole numbers, place value, calculating and fractions', groups: [
    { title: 'Whole numbers and place value', topics: ['f_count', 'f_compare', 'f_pv', 'f_round', 'f_numline', 'f_partition'] },
    { title: 'Addition and subtraction', topics: ['f_fluency', 'f_addsub', 'f_equals', 'f_inverse', 'f_wordadd'] },
    { title: 'Multiplication and division', topics: ['f_tables', 'f_arrays', 'f_multiples', 'f_divide', 'f_mdlinks'] },
    { title: 'Fractions', topics: ['f_fracname', 'f_fraceq', 'f_fracof', 'f_fracline'] }] },
  { id: 'pat', title: 'Patterns and sequences', desc: 'Additive sequences, rules, odd and even', groups: [{ title: 'Sequences', topics: ['f_seq', 'f_oddeven'] }] },
  { id: 'expr', title: 'Expressions, equations and relationships', desc: 'Unknowns shown by boxes, symbols and letters', groups: [{ title: 'Unknowns', topics: ['f_missing'] }] }
];
