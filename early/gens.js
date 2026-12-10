/* Early Level generators. One topic per organiser of the draft Technical Framework for Numeracy and Mathematics (June 2026).
   Early Level learning happens through play, routines, games, songs and stories: these questions are for the board or a small group, with the picture doing the work. */
const APP = { title: 'Early Level Numeracy', level: 'Early Level', sub: 'Picture questions for every Early Level organiser, ready for the board · draft Technical Framework, June 2026' };
const STG = { id: 'stage', label: 'Number range', opts: [['0', 'To 5'], ['1', 'To 10'], ['2', 'To 20']] };
const rangeTop = o => [5, 10, 20][stageOf(o('stage'), 3)];
const KINDS = ['circle', 'square', 'triangle', 'star'];
const COLS = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
const THINGS = [['apple', 'apples'], ['car', 'cars'], ['shell', 'shells'], ['duck', 'ducks'], ['button', 'buttons'], ['acorn', 'acorns'], ['sticker', 'stickers'], ['ball', 'balls'], ['crayon', 'crayons'], ['cake', 'cakes']];
const thing = () => pick(THINGS);
const many = (n, t) => `${word(n)} ${n === 1 ? t[0] : t[1]}`;
const numChoices = (ans, lo, hi, k = 3) => { const pool = range(lo, hi).filter(x => x !== ans), near = pool.filter(x => Math.abs(x - ans) <= 3); const others = shuffle(near.length >= k - 1 ? near : pool).slice(0, k - 1); const ch = shuffle([ans, ...others]); return { choices: ch.map(String), correct: ch.indexOf(ans) }; };
const objs = (n, c, s) => range(1, n).map(() => ({ c: c || 'blue', s: s || 'circle' }));

/* ---------- Number words and numerals ---------- */
def('e_words', 'Numerals and number words', 'Match numerals, words and amounts', [STG, { id: 't', label: 'Question', opts: [['wn', 'Word → numeral'], ['nw', 'Numeral → word'], ['qn', 'Amount → numeral'], ['find', 'Find the numeral']] }], o => {
  const T = rangeTop(o), lo = T === 5 ? 1 : 0, n = rint(lo, T), t = o('t');
  if (t === 'wn') return { q: `Which numeral is ${hl(word(n))}?`, ans: numChoices(n, lo, T, 4), steps: [['Say it', `${cap1(word(n))} is written ${ANS(n)}.`]] };
  if (t === 'nw') { const ch = shuffle([n, ...distinct(2, () => rint(lo, T)).filter(x => x !== n)].slice(0, 3)); return { q: `Which word matches this numeral?`, display: `<div class="big">${n}</div>`, ans: { choices: ch.map(word), correct: ch.indexOf(n) }, steps: [['Read it', `${n} is ${ANS(word(n))}.`]] }; }
  if (t === 'qn') { const m = Math.max(1, n); return { q: 'How many dots? Which numeral matches?', display: m <= 10 ? tenFrame(m) : tenFrame(m), ans: numChoices(m, 1, T, 3), steps: [['Count', `Point and count each dot once: ${range(1, m).join(', ')}.`], ['Match', `There are ${word(m)} dots: ${ANS(m)}.`]] }; }
  const others = shuffle(['h', 'c', 'A', '!', '?', 'k', 'M', '+', '&', '#']).slice(0, 4), set = shuffle([String(n), ...others, ...distinct(2, () => rint(lo, T)).filter(x => x !== n).map(String)]);
  return { q: `Point to the numeral ${hl(word(n))}.`, ans: { choices: set, correct: set.indexOf(String(n)) }, steps: [['Look for digits', 'Numerals are made from the digits 0 to 9. Letters and other symbols are not numerals.'], ['Find it', `${cap1(word(n))} is ${ANS(n)}.`]] };
}, 'Spoken number words and written numerals both stand for an amount.');

/* ---------- Ordinality ---------- */
def('e_order', 'Number order', 'Before, after, between, one more and one less', [STG, { id: 't', label: 'Question', opts: [['ba', 'Before and after'], ['more', 'One more or less'], ['bw', 'Between'], ['ord', 'Order a set']] }], o => {
  const T = rangeTop(o), t = o('t');
  if (t === 'ba') { const n = rint(1, T - 1), after = Math.random() < .5, r = after ? n + 1 : n - 1; return { q: `Which number comes just ${after ? 'after' : 'before'} ${n}?`, display: track(range(Math.max(0, n - 2), Math.min(T, n + 2)).map(v => v === r ? '?' : v), { hide: [] }), ans: numChoices(r, 0, T), steps: [['Count', after ? `Count on: ${n}, ${hl(r)}.` : `Count back: ${n}, ${hl(r)}.`], ['Answer', ANS(r)]] }; }
  if (t === 'more') { const n = rint(1, T - 1), up = Math.random() < .5, r = up ? n + 1 : n - 1; return { q: `What is one ${up ? 'more' : 'less'} than ${n}?`, display: tenFrame(n), ans: numChoices(r, 0, T), steps: [['One ' + (up ? 'more' : 'less'), up ? `Add one more counter: ${n} and one more is ${r}.` : `Take one counter away: ${n} and one less is ${r}.`], ['Answer', ANS(r)]] }; }
  if (t === 'bw') { const n = rint(1, T - 1); return { q: `Which number is between ${n - 1} and ${n + 1}?`, ans: numChoices(n, 0, T), steps: [['Count', `${n - 1}, ${hl(n)}, ${n + 1}`], ['Answer', ANS(n)]] }; }
  const xs = distinct(4, () => rint(0, T)), sorted = xs.slice().sort((a, b) => a - b), small = Math.random() < .5;
  if (Math.random() < .5) return { q: `Which is the ${small ? 'smallest' : 'largest'} number?`, display: `<div class="big">${xs.join(', &nbsp;')}</div>`, ans: { choices: xs.map(String), correct: xs.indexOf(small ? sorted[0] : sorted[3]) }, steps: [['Think of a number track', `In counting order: ${sorted.join(', ')}.`], ['Answer', `The ${small ? 'smallest' : 'largest'} is ${ANS(small ? sorted[0] : sorted[3])}.`]] };
  return { q: 'Put these numbers in order, smallest first.', display: `<div class="big">${xs.join(', &nbsp;')}</div>`, ans: { list: sorted }, steps: [['Count from 0 and say each one as you reach it', sorted.join(', ')], ['Answer', ANS(sorted.join(', '))]] };
}, 'Numbers have a fixed order; each number is one more than the one before.');

def('e_ordinal', 'First, second, third', 'Ordinal numbers for position', [{ id: 'stage', label: 'Range', opts: [['0', 'To 5th'], ['1', 'To 10th']] }], o => {
  const n = [5, 8][stageOf(o('stage'), 2)], cols = range(1, n).map(() => pick(COLS)), p = rint(1, n), k = rint(0, 1);
  if (k === 0) { const ch = shuffle([...new Set([cols[p - 1], ...shuffle(COLS)])].slice(0, 3)); return { q: `Counting from the left, what colour is the ${hl(ORDW[p])} (${ordn(p)}) bead?`, display: beads(cols), ans: { choices: ch, correct: ch.indexOf(cols[p - 1]) }, steps: [['Count from the left', range(1, p).map(i => ordn(i)).join(', ')], ['Answer', `The ${ordn(p)} bead is ${ANS(cols[p - 1])}.`]] }; }
  const runners = sample(NAMES, Math.min(n, 5)), q = rint(1, runners.length);
  return { q: `In a race, ${runners.join(', ')} finished in that order. In what place did ${hl(runners[q - 1])} finish?`, ans: { choices: shuffle([ORDW[q], ...sample(range(1, runners.length).filter(x => x !== q), 2).map(x => ORDW[x])]), correct: -1, _w: ORDW[q] }, short: `${ORDW[q]} (${ordn(q)})`, steps: [['Count the places', runners.map((r, i) => `${r}: ${ordn(i + 1)}`).join(', ')], ['Answer', `${runners[q - 1]} was ${ANS(ORDW[q])} (${ordn(q)}).`]] };
}, 'Ordinal numbers like first, second and third describe position.');
{ const m = MODS.find(x => x.id === 'e_ordinal'), mk = m.make; m.make = o => { const Q = mk(o); if (Q.ans.correct === -1) Q.ans.correct = Q.ans.choices.indexOf(Q.ans._w); return Q; }; }

/* ---------- Subitising ---------- */
def('e_subitise', 'Quick looks (subitising)', 'See how many without counting', [{ id: 'stage', label: 'Range', opts: [['0', 'To 5'], ['1', 'To 10']] }, { id: 't', label: 'Pattern', opts: [['dice', 'Dice'], ['frame', 'Ten frame'], ['scatter', 'Scattered']] }], o => {
  const T = [5, 10][stageOf(o('stage'), 2)], t = o('t'), n = rint(1, T);
  const pic = t === 'dice' ? dots(n, 'dice') : t === 'frame' ? tenFrame(n, pick(['five', 'pair'])) : dots(n);
  const how = t === 'dice' ? (n > 6 ? `Two dice: ${Math.min(6, n - 1)} and ${n - Math.min(6, n - 1)} make ${n}.` : 'Dice patterns are easy to spot once you know them.') : t === 'frame' ? (n > 5 ? `A full row is 5, plus ${n - 5} more makes ${n}.` : n === 5 ? 'One full row of a ten frame is 5.' : `${n} in the frame.`) : (n > 4 ? 'Look for small groups you know, then put them together.' : 'A small group like this can be seen at once.');
  return { q: 'Quick look! How many dots?', display: pic, ans: numChoices(n, 1, T), after: '<p class="qnum">Teachers: show the picture for 2 or 3 seconds, then cover it.</p>', steps: [['See it', how], ['Answer', ANS(n)]] };
}, 'Small amounts can be recognised at a glance, without counting.');

/* ---------- Counting and cardinality ---------- */
def('e_count', 'Counting', 'Count a set, count a colour, count out', [STG, { id: 't', label: 'Question', opts: [['all', 'How many?'], ['sub', 'How many of one colour?'], ['mix', 'Mixed objects']] }], o => {
  const T = rangeTop(o), t = o('t'), n = rint(T === 5 ? 1 : 3, T);
  if (t === 'all') { const c = pick(COLS), s = pick(KINDS); return { q: `How many ${s}s?`, display: objects(objs(n, c, s)), ans: numChoices(n, 1, T), steps: [['Count each one once', `Touch and count: ${range(1, n).join(', ')}.`], ['The last number tells how many', ANS(n)]] }; }
  if (t === 'sub') { const [c1, c2] = sample(COLS, 2), m = rint(1, Math.max(1, n - 1)), items = shuffle([...objs(m, c1), ...objs(Math.max(1, n - m), c2)]); return { q: `How many ${hl(c1)} circles?`, display: objects(items), ans: numChoices(m, 1, T), steps: [['Only count the ' + c1 + ' ones', `Skip the ${c2} circles.`], ['Answer', ANS(m)]] }; }
  const items = range(1, n).map(() => ({ c: pick(COLS), s: pick(KINDS) }));
  return { q: 'How many things altogether?', display: objects(items), ans: numChoices(n, 1, T), steps: [['Anything can be counted', 'Different shapes and colours still count as one each.'], ['Answer', ANS(n)]] };
}, 'Counting tells us how many; the last number said is the total.');

def('e_conserve', 'Same number?', 'Moving things around does not change how many', [STG], o => {
  const T = rangeTop(o), n = rint(3, T), c = pick(COLS), same = Math.random() < .6, m = same ? n : n + pick([1, -1]);
  return { q: `Both boxes have ${c} counters, arranged differently. Do they have the same number?`, display: collections([{ n, c, label: 'A', r: 10 }, { n: m, c, label: 'B', r: same ? 15 : 12 }]), ans: { choices: ['Same', 'Not the same'], correct: same ? 0 : 1 }, steps: [['Count each box', `A has ${n}. B has ${m}.`], ['Compare', same ? `${ANS('The same')}: spreading things out or making them bigger does not change how many.` : `${ANS('Not the same')}: ${n} and ${m} are different numbers.`]] };
}, 'Moving, spreading out or covering a set does not change how many there are.');

/* ---------- Comparing ---------- */
def('e_compare', 'More, less, the same', 'Compare two or three collections', [STG, { id: 't', label: 'Compare', opts: [['2', 'Two sets'], ['3', 'Three sets'], ['eq', 'Equal or not equal']] }], o => {
  const T = rangeTop(o), t = o('t');
  if (t === '3') { const ns = distinct(3, () => rint(1, T)), most = Math.random() < .5, tgt = most ? Math.max(...ns) : Math.min(...ns), cs = sample(COLS, 3); return { q: `Which box has the ${most ? 'most' : 'fewest'}?`, display: collections(ns.map((n, i) => ({ n, c: cs[i], label: 'ABC'[i] }))), ans: { choices: ['A', 'B', 'C'], correct: ns.indexOf(tgt) }, steps: [['Estimate, then count to check', ns.map((n, i) => `${'ABC'[i]}: ${n}`).join(', ')], ['Answer', `${ANS('ABC'[ns.indexOf(tgt)])} has the ${most ? 'most' : 'fewest'}.`]] }; }
  if (t === 'eq') { const n = rint(2, T), m = Math.random() < .5 ? n : rint(1, T), cs = sample(COLS, 2); return { q: 'Are these equal or not equal?', display: collections([{ n, c: cs[0], label: 'A', s: 'circle' }, { n: m, c: cs[1], label: 'B', s: 'star' }]), ans: { choices: ['Equal', 'Not equal'], correct: n === m ? 0 : 1 }, steps: [['Count each set', `A: ${n}. B: ${m}.`], ['Compare', n === m ? `${ANS('Equal')}: the same number, even though the things are different.` : `${ANS('Not equal')}: ${n} ≠ ${m}.`]] }; }
  const [a, b] = distinct(2, () => rint(1, T)), more = Math.random() < .5, cs = sample(COLS, 2);
  return { q: `Which box has ${more ? 'more' : 'less'}?`, display: collections([{ n: a, c: cs[0], label: 'A' }, { n: b, c: cs[1], label: 'B' }]), ans: { choices: ['A', 'B'], correct: (a > b) === more ? 0 : 1 }, steps: [['Count each box', `A: ${a}. B: ${b}.`], ['Answer', `${ANS((a > b) === more ? 'A' : 'B')} has ${more ? 'more' : 'less'}.`]] };
}, 'Comparing collections tells us which has more, less or the same.');

/* ---------- Partitioning ---------- */
def('e_partition', 'Parts and wholes', 'Number bonds, five and ten structures, teens', [STG, { id: 't', label: 'Question', opts: [['pw', 'Missing part'], ['frame', 'Ten frame'], ['teen', 'Tens and ones']] }], o => {
  const T = rangeTop(o), t = o('t');
  if (t === 'teen' || (T === 20 && Math.random() < .3)) { const n = rint(11, 20), on = n - 10, k = Math.random() < .5; return { q: k ? `${n} is ten and how many ones?` : `What number is one ten and ${word(on)} ones?`, display: tenFrame(n), ans: numChoices(k ? on : n, k ? 0 : 10, k ? 10 : 20), steps: [['One full ten frame is ten', `The second frame has ${on}.`], ['Answer', k ? `${n} = 10 and ${ANS(on)}` : `10 and ${on} make ${ANS(n)}`]] }; }
  const W = Math.min(T, 10), n = rint(2, W), a = rint(0, n), b = n - a;
  if (t === 'frame') return { q: `${n} counters. ${a} are blue. How many are orange?`, display: tenFrame(n, 'five', { colour: true, split: a }), ans: numChoices(b, 0, W), steps: [['Look at the frame', `${n} altogether. ${a} blue.`], ['Answer', `${a} and ${ANS(b)} make ${n}.`]] };
  const hide = rint(0, 2), vals = [n, a, b].map((v, i) => i === hide ? '?' : v);
  return { q: 'What is the missing number?', display: partWhole(...vals), ans: numChoices([n, a, b][hide], 0, W), steps: [['Part-whole', 'The two parts put together make the whole.'], ['Answer', hide === 0 ? `${a} and ${b} make ${ANS(n)}.` : `${hide === 1 ? b : a} and ${ANS([n, a, b][hide])} make ${n}.`]] };
}, 'A number can be split into parts and put back together.');

/* ---------- Addition and subtraction ---------- */
def('e_add', 'Adding', 'Combine two groups or add more', [{ id: 'stage', label: 'Range', opts: [['0', 'To 5'], ['1', 'To 10']] }, { id: 't', label: 'Question', opts: [['pic', 'Picture'], ['story', 'Number story'], ['sent', 'Number sentence']] }], o => {
  const T = [5, 10][stageOf(o('stage'), 2)], t = o('t'), a = rint(1, T - 1), b = rint(1, T - a), c = a + b, th = thing(), n = name();
  const steps = [['Count on from the bigger number', `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}: ${range(Math.max(a, b) + 1, c).join(', ')}.`], ['Number sentence', `${a} + ${b} = ${ANS(c)}`]];
  if (t === 'pic') { const [c1, c2] = sample(COLS, 2); return { q: `${a} ${c1} and ${b} ${c2}. How many altogether?`, display: objects([...objs(a, c1), ...objs(b, c2)], 'row'), ans: numChoices(c, 1, T), steps }; }
  if (t === 'story') return { q: `${n} has ${many(a, th)}. ${n} gets ${many(b, th)} more. How many ${th[1]} now?`, ans: numChoices(c, 1, T), steps };
  return { q: `${a} + ${b} = ${BOX}`, ans: numChoices(c, 1, T), steps };
}, 'Addition puts collections together or makes a collection bigger.');

def('e_sub', 'Taking away and difference', 'Take away, find what is left, find the difference', [{ id: 'stage', label: 'Range', opts: [['0', 'To 5'], ['1', 'To 10']] }, { id: 't', label: 'Question', opts: [['take', 'Take away'], ['diff', 'Difference'], ['how', 'How many taken?'], ['sent', 'Number sentence']] }], o => {
  const T = [5, 10][stageOf(o('stage'), 2)], t = o('t'), a = rint(2, T), b = rint(1, a - 1), r = a - b, th = thing(), n = name();
  if (t === 'take') return { q: `There were ${many(a, th)}. ${n} took ${word(b)} away. How many are left?`, display: objects(objs(a, 'green'), 'row'), ans: numChoices(r, 0, T), steps: [['Take away', `Start with ${a}, cover ${b}, count what is left.`], ['Number sentence', `${a} ${MINUS} ${b} = ${ANS(r)}`]] };
  if (t === 'diff') { const [x, y] = names2(); return { q: `${x} has ${a} ${th[1]}. ${y} has ${b}. How many more does ${x} have?`, display: collections([{ n: a, c: 'blue', label: x }, { n: b, c: 'red', label: y }]), ans: numChoices(r, 0, T), steps: [['Match them up', `Pair each of ${y}'s with one of ${x}'s. ${r} are left without a partner.`], ['Difference', `${a} ${MINUS} ${b} = ${ANS(r)}`]] }; }
  if (t === 'how') return { q: `There were ${many(a, th)} on the plate. Now there ${r === 1 ? 'is' : 'are'} ${word(r)}. How many were eaten?`, ans: numChoices(b, 0, T), steps: [['Count on from what is left', `From ${r} count up to ${a}: ${range(r + 1, a).join(', ')}. That is ${b}.`], ['Number sentence', `${a} ${MINUS} ${ANS(b)} = ${r}`]] };
  return { q: `${a} ${MINUS} ${b} = ${BOX}`, ans: numChoices(r, 0, T), steps: [['Count back', `From ${a}, count back ${b}: ${range(a - 1, r, -1).join(', ')}.`], ['Answer', `${a} ${MINUS} ${b} = ${ANS(r)}`]] };
}, 'Subtraction takes away from a collection or finds the difference between two.');

def('e_inverse', 'Add it back', 'Adding and taking away undo each other', [], o => {
  const a = rint(1, 7), b = rint(1, 10 - a), c = a + b, k = Math.random() < .5;
  if (k) return { q: `${a} + ${b} = ${c}. So what is ${c} ${MINUS} ${b}?`, display: numberLine(0, 10, { jumps: [[a, c, `+${b}`]] }), ans: numChoices(a, 0, 10), steps: [['Undo the jump', `Adding ${b} took us from ${a} to ${c}. Taking ${b} away takes us back.`], ['Answer', `${c} ${MINUS} ${b} = ${ANS(a)}`]] };
  return { q: `${c} ${MINUS} ${b} = ${a}. So what is ${a} + ${b}?`, display: numberLine(0, 10, { jumps: [[c, a, `${MINUS}${b}`]] }), ans: numChoices(c, 0, 10), steps: [['Undo the jump', `Taking ${b} away took us from ${c} to ${a}. Adding ${b} back takes us to ${c}.`], ['Answer', `${a} + ${b} = ${ANS(c)}`]] };
}, 'Adding and taking away are linked: one undoes the other.');

def('e_zero', 'Zero', 'None, and adding or taking away zero', [], o => {
  const n = rint(1, 10), k = rint(0, 2), th = thing(), nm = name();
  if (k === 0) return { q: `${nm} had ${many(n, th)} and was given no more. How many ${th[1]} now?`, ans: numChoices(n, 0, 10), steps: [['No more means zero', `${n} + 0`], ['Answer', `${n} + 0 = ${ANS(n)}. Adding zero does not change the number.`]] };
  if (k === 1) return { q: `${n} ${MINUS} 0 = ${BOX}`, ans: numChoices(n, 0, 10), steps: [['Take away nothing', 'Nothing has been taken, so the amount stays the same.'], ['Answer', ANS(n)]] };
  const empty = rint(0, 2), ns = [0, 1, 2].map(i => i === empty ? 0 : rint(1, 5));
  return { q: 'Which plate has zero cakes?', display: collections(ns.map((v, i) => ({ n: v, c: 'orange', label: 'ABC'[i] }))), ans: { choices: ['A', 'B', 'C'], correct: empty }, steps: [['Zero means none', 'Look for the empty plate.'], ['Answer', ANS('ABC'[empty])]] };
}, 'Zero means none; adding or taking away zero leaves the amount the same.');

/* ---------- Sharing and grouping ---------- */
def('e_share', 'Sharing equally', 'Share fairly, and odd and even', [{ id: 't', label: 'Question', opts: [['share', 'Share'], ['fair', 'Is it fair?'], ['oe', 'Odd or even']] }], o => {
  const t = o('t');
  if (t === 'share') { const p = pick([2, 2, 3, 4, 5]), e = rint(1, Math.floor(10 / p)), n = p * e, th = thing(); return { q: `Share ${many(n, th)} equally between ${word(p)} children. How many does each child get?`, display: objects(objs(n, 'red'), 'row'), ans: numChoices(e, 1, 6), steps: [['Share one at a time', `Give one to each child in turn until they are all gone.`], ['Answer', `Each child gets ${ANS(e)}. ${range(1, p).map(() => e).join(' + ')} = ${n}`]] }; }
  if (t === 'fair') { const a = rint(1, 5), b = Math.random() < .5 ? a : rint(1, 5), [x, y] = names2(); return { q: `${x} has ${a} and ${y} has ${b}. Is this a fair (equal) share?`, display: collections([{ n: a, c: 'purple', label: x }, { n: b, c: 'purple', label: y }]), ans: { choices: ['Fair', 'Not fair'], correct: a === b ? 0 : 1 }, steps: [['Count each share', `${x}: ${a}. ${y}: ${b}.`], ['Decide', a === b ? `${ANS('Fair')}: both have the same.` : `${ANS('Not fair')}: the shares are different.`]] }; }
  const n = rint(1, 10), ev = n % 2 === 0;
  return { q: `Is ${n} odd or even?`, display: tenFrame(n, 'pair'), ans: { choices: ['Odd', 'Even'], correct: ev ? 1 : 0 }, steps: [['Make pairs', ev ? `Every counter has a partner.` : `One counter is left without a partner.`], ['Answer', `${n} is ${ANS(ev ? 'even' : 'odd')}.`]] };
}, 'Sharing equally splits an amount into equal parts.');

def('e_group', 'Equal groups', 'Groups of, pairs, doubles and leftovers', [{ id: 't', label: 'Question', opts: [['how', 'How many groups?'], ['left', 'Left over'], ['dbl', 'Doubles']] }], o => {
  const t = o('t');
  if (t === 'how') { const s = pick([2, 3, 4, 5]), g = rint(2, Math.floor(15 / s)); return { q: `Put ${s * g} pencils into pots of ${s}. How many pots?`, display: groupsPic(g, s), ans: numChoices(g, 1, 8), steps: [['Make groups of ' + s, `Count the groups: ${range(1, g).join(', ')}.`], ['Answer', `${ANS(g)} pots`]] }; }
  if (t === 'left') { const s = pick([2, 3, 4]), g = rint(2, 3), l = rint(1, s - 1); return { q: `${s * g + l} strawberries are put in bowls of ${s}. How many are left over?`, display: groupsPic(g, s, l), ans: numChoices(l, 0, s), steps: [['Fill the bowls', `${g} bowls of ${s} use ${s * g}.`], ['Leftovers', `${ANS(l)} left over.`]] }; }
  const n = rint(1, 5);
  return { q: `What is double ${word(n)}?`, display: dots(n * 2, 'dice'), ans: numChoices(2 * n, 2, 10), steps: [['Double means two the same', `${n} and ${n}`], ['Answer', `Double ${n} is ${ANS(2 * n)}.`]] };
}, 'Equal groups all have the same number in them.');

/* ---------- Patterns and sequences ---------- */
def('e_seq', 'Number patterns', 'Next number, missing number, spot the mistake', [STG, { id: 't', label: 'Question', opts: [['next', 'Next'], ['miss', 'Missing'], ['err', 'Mistake']] }], o => {
  const T = rangeTop(o), t = o('t'), down = Math.random() < .35, len = 5, lo = T === 5 ? 1 : 0;
  const start = down ? rint(lo + len - 1, T) : rint(lo, T - len + 1), seq = range(0, len - 1).map(i => start + (down ? -i : i));
  const rule = down ? 'count back one each time' : 'count on one each time';
  if (t === 'next') { const nx = seq[len - 1] + (down ? -1 : 1); if (nx < 0 || nx > T) return null; return { q: 'What comes next?', display: track([...seq, '?'], { hide: [len] }), ans: numChoices(nx, 0, T), steps: [['Pattern', cap1(rule) + '.'], ['Answer', ANS(nx)]] }; }
  if (t === 'miss') { const h = rint(1, len - 2); return { q: 'What is the missing number?', display: track(seq, { hide: [h] }), ans: numChoices(seq[h], 0, T), steps: [['Pattern', cap1(rule) + '.'], ['Answer', ANS(seq[h])]] }; }
  const h = rint(2, len - 1), bad = seq[h] + (down ? -1 : 1), shown = seq.map((v, i) => i < h ? v : v + (down ? -1 : 1));
  if (bad < 0 || shown[len - 1] < 0 || shown[len - 1] > T + 1) return null;
  const ch = shown.map(String); return { q: 'One number is wrong. Which one?', display: track(shown), ans: { choices: ch, correct: h }, short: `${bad} should be ${seq[h]}`, steps: [['Pattern', cap1(rule) + '.'], ['Find the mistake', `After ${seq[h - 1]} comes ${seq[h]}, not ${ANS(bad)}. A number has been missed out.`]] };
}, 'Numbers often follow a pattern called a sequence.');

const UNITS = [
  { id: 'num', title: 'Number structures and operations', desc: 'Counting, comparing, adding, taking away, sharing and grouping', groups: [
    { title: 'Numbers and counting', topics: ['e_words', 'e_order', 'e_ordinal', 'e_subitise', 'e_count', 'e_conserve', 'e_compare'] },
    { title: 'Parts, adding and taking away', topics: ['e_partition', 'e_add', 'e_sub', 'e_inverse', 'e_zero'] },
    { title: 'Sharing and grouping', topics: ['e_share', 'e_group'] }] },
  { id: 'pat', title: 'Patterns and sequences', desc: 'Counting patterns in ones, forwards and backwards', groups: [{ title: 'Sequences', topics: ['e_seq'] }] }
];
