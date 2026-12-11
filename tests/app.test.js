'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const PL = load('pl');
const AR = load('ar');
const DAY = 864e5;

test('checkSent (lenkų)', () => {
  const c = (v, t) => PL.checkSent(v, t);
  assert.equal(c('Poproszę kawę z mlekiem', 'Poproszę kawę z mlekiem.'), 2);
  assert.equal(c('Poprosze kawe z mlekiem', 'Poproszę kawę z mlekiem.'), 1);
  assert.equal(c('Poproszę kawę z mlekiem', 'Poproszę kawę z mlekiem. Dziękuję'), 0, 'skirtingas žodžių skaičius');
  // vienos raidės klaida 5+ raidžių žodyje, tos pačios paskutinės dvi raidės
  assert.equal(c('Poprozę kawę z mlekiem', 'Poproszę kawę z mlekiem.'), 1);
  // klaidingas galūnės linksnis
  assert.equal(c('Poproszę kawa z mlekiem', 'Poproszę kawę z mlekiem.'), 0);
  assert.equal(c('Mieszkam w Kowno a ty', 'Mieszkam w Kownie. A ty?'), 0);
  assert.equal(c('mam brat i siostre', 'Mam brata i siostrę.'), 0);
});

test('checkAns', () => {
  const w = { pl: 'dziękuję', lt: 'ačiū' };
  assert.equal(PL.checkAns('dziękuję', w, 'pl'), 2);
  assert.equal(PL.checkAns('dziekuje', w, 'pl'), 1);
  const q = { pl: 'co?', lt: 'kas? ką? (apie daiktą)' };
  assert.equal(PL.checkAns('kas', q, 'lt'), 2);
  assert.equal(PL.checkAns('ką', q, 'lt'), 2);
  assert.equal(PL.checkAns('niekas', q, 'lt'), 0);
});

function card(A, b, dueOffset) {
  A.S.cards = {};
  A.addCard('kawa', 'l5');
  A.S.cards.kawa.b = b;
  A.S.cards.kawa.due = Date.now() + dueOffset;
  return A.S.cards.kawa;
}

test('grade', () => {
  let c = card(PL, 3, -1000);
  PL.grade('kawa', 2);
  assert.equal(c.b, 4);
  assert.ok(c.due > Date.now() + 12 * 36e5, 'terminas ateityje');

  c = card(PL, 3, 3 * DAY);
  const due = c.due;
  PL.grade('kawa', 2);
  assert.equal(c.b, 3, 'dar ne laikas: lygis nekyla');
  assert.equal(c.due, due);

  c = card(PL, 5, -1000);
  PL.grade('kawa', 0);
  assert.equal(c.b, 3, 'klaida: -2 lygiai');

  c = card(PL, 3, -1000);
  PL.grade('kawa', 1);
  assert.equal(c.b, 3, 'g=1 nekelia lygio');
  c = card(PL, 0, -1000);
  PL.grade('kawa', 1);
  assert.ok(c.b <= 1, 'g=1 nekelia aukščiau nei max(1, dabartinis)');
});

test('rvFinish: pakartojimas po klaidos lygio nekelia', () => {
  const c = card(PL, 3, -1000);
  PL.RV = { q: ['kawa'], i: 0, base: 1, n: 0, ok: 0, again: new Set(), lapsed: new Set(), extra: new Set(), res: null };
  PL.rvFinish('kawa', 0);
  const after = c.b;
  assert.equal(after, 1);
  PL.rvFinish('kawa', 2);
  assert.equal(c.b, after, 'lygis nepakilo');
  assert.ok(c.due > Date.now(), 'terminas ateityje');
});

test('diffHtml pabraukia tik paskutinę raidę', () => {
  const h = PL.diffHtml('pracuje', 'pracuję');
  assert.match(h, /^pracuj<[^>]+>ę<\/[^>]+>$/);
});

for (const [name, A, ar] of [['lenkų', PL, false], ['arabų', AR, true]]) {
  test(`duomenų vientisumas (${name})`, () => {
    const ids = new Set(A.LESSONS.map(l => l.id));
    assert.equal(ids.size, A.LESSONS.length, 'pamokų id unikalūs');

    const seen = new Set();
    for (const l of A.LESSONS) for (const w of l.words) {
      assert.ok(!seen.has(w[0]), 'dubliuotas žodis: ' + w[0]);
      seen.add(w[0]);
    }

    const count = new Map();
    for (const s of A.STAGES) for (const id of s.lessons) count.set(id, (count.get(id) || 0) + 1);
    for (const id of ids) assert.equal(count.get(id), 1, `pamoka ${id} turi būti lygiai viename etape`);
    for (const id of count.keys()) assert.ok(ids.has(id), 'etapas nurodo neegzistuojančią pamoką ' + id);

    for (const l of A.LESSONS) for (const d of l.dialog) assert.ok(A.SPK[d[0]], `${l.id}: nėra SPK įrašo ${d[0]}`);

    for (const s of A.GSTEPS) {
      assert.ok(ids.has(s.from), `${s.id}: from ${s.from} neegzistuoja`);
      assert.ok(s.it.length >= 3, `${s.id}: mažiau nei 3 užduotys`);
      for (const x of s.it) {
        assert.equal((x[0].match(/___/g) || []).length, 1, `${s.id}: ${x[0]} turi turėti vieną ___`);
        assert.ok(x[3].length >= 2, `${s.id}: ${x[0]} mažiau nei 2 klaidingi variantai`);
        assert.ok(!x[3].includes(x[1]), `${s.id}: ${x[0]} atsakymas tarp klaidingų`);
        assert.equal(new Set([x[1], ...x[3]]).size, x[3].length + 1, `${s.id}: ${x[0]} variantai nesiskiria`);
      }
    }
    for (const g of A.GRAMMAR) if (g.from) assert.ok(ids.has(g.from), `tema ${g.id}: from ${g.from} neegzistuoja`);

    // Skaitymas ir klausymas: kiekviename etape po vieną, klausimai su teisinga eilute
    const tids = new Set();
    A.STAGES.forEach((s, si) => {
      assert.ok(s.read && s.listen, `${si + 1} etapas: reikia skaitymo ir klausymo`);
      for (const x of [s.read, s.listen]) {
        assert.ok(!tids.has(x.id), 'dubliuotas teksto id ' + x.id);
        tids.add(x.id);
        const L = x.kind === 'read' ? x.text : x.lines;
        assert.ok(L.length >= 5, `${x.id}: per trumpas tekstas`);
        if (x.kind === 'listen') for (const d of L) assert.ok(A.SPK[d[0]], `${x.id}: nėra SPK įrašo ${d[0]}`);
        assert.ok(x.q.length >= 4, `${x.id}: mažiau nei 4 klausimai`);
        for (const q of x.q) {
          assert.ok(q[2].length >= 2, `${x.id}: ${q[0]} mažiau nei 2 klaidingi`);
          assert.ok(!q[2].includes(q[1]), `${x.id}: ${q[0]} atsakymas tarp klaidingų`);
          assert.equal(new Set([q[1], ...q[2]]).size, q[2].length + 1, `${x.id}: ${q[0]} variantai nesiskiria`);
          assert.ok(Number.isInteger(q[3]) && q[3] >= 0 && q[3] < L.length, `${x.id}: ${q[0]} neteisinga eilutė ${q[3]}`);
        }
        const it = A.buildText(x);
        assert.equal(it.filter(i => i.t === 'rq').length, x.q.length);
        assert.ok(it.every(i => i.t !== 'rq' || i.opts.includes(i.right)));
        if (ar) {
          const script = /[؀-ۿ]/;
          for (const r of L) { const t = x.kind === 'read' ? r[0] : r[1]; assert.ok(A.arOf(t), `${x.id}: be arabiško rašto: ${t}`); }
          for (const w of x.gl || []) assert.ok(script.test(w[2] || ''), `${x.id}: žodis be arabiško rašto: ${w[0]}`);
        }
      }
    });
    assert.equal(A.TEXTS.length, A.STAGES.length * 2);

    if (ar) {
      const script = /[؀-ۿ]/;
      for (const l of A.LESSONS) {
        for (const w of l.words) assert.ok(script.test(w[2] || ''), `${l.id}: žodis be arabiško rašto: ${w[0]}`);
        for (const d of l.dialog) assert.ok(script.test(d[3] || ''), `${l.id}: replika be arabiško rašto: ${d[1]}`);
      }
    }
  });
}

test('lenkų kurso lygiai: A1 etapai, po jų A2', () => {
  const lv = PL.STAGES.map(s => s.lvl);
  assert.ok(lv.every(Boolean), 'kiekvienas etapas turi lygį');
  assert.deepEqual([...lv].sort(), lv, 'lygiai eina didėjimo tvarka');
  assert.ok(lv.includes('A2'));
});

test('etapo tikslai: skaitymas ir klausymas įskaitomas nuo 80%', () => {
  const S = PL.S, keep = S.rd;
  const g = () => PL.goalsOf(0).find(x => x.texts);
  S.rd = {};
  assert.equal(g().ok, false);
  S.rd = { r1: 80, k1: 79 };
  assert.equal(g().ok, false);
  S.rd = { r1: 80, k1: 100 };
  assert.equal(g().ok, true);
  S.rd = keep;
});

test('numPl ir zlPl (skaičių diktantas)', () => {
  const w = { 0: 'zero', 7: 'siedem', 12: 'dwanaście', 21: 'dwadzieścia jeden', 22: 'dwadzieścia dwa', 100: 'sto', 112: 'sto dwanaście', 115: 'sto piętnaście', 345: 'trzysta czterdzieści pięć', 999: 'dziewięćset dziewięćdziesiąt dziewięć' };
  for (const [n, s] of Object.entries(w)) assert.equal(PL.numPl(+n), s);
  const z = { 1: 'złoty', 2: 'złote', 4: 'złote', 5: 'złotych', 12: 'złotych', 21: 'złotych', 22: 'złote', 112: 'złotych', 101: 'złotych', 104: 'złote', 999: 'złotych' };
  for (const [n, s] of Object.entries(z)) assert.equal(PL.zlPl(+n), s, n);
  assert.equal(PL.numSay(22, true).say, 'dwadzieścia dwa złote');
});

test('numAr (skaičių diktantas)', () => {
  const a = n => AR.numAr(n);
  assert.deepEqual(a(0), { tr: 'sifr', ar: 'صفر' });
  assert.deepEqual(a(7), { tr: "sab'a", ar: 'سبعة' });
  assert.deepEqual(a(12), { tr: 'itnaashar', ar: 'اتناشر' });
  assert.deepEqual(a(25), { tr: "khamsa w 'ishriin", ar: 'خمسة وعشرين' });
  assert.deepEqual(a(30), { tr: 'talatiin', ar: 'تلاتين' });
  assert.deepEqual(a(100), { tr: 'miyya', ar: 'مية' });
  assert.deepEqual(a(110), { tr: "miyya w 'ashara", ar: 'مية وعشرة' });
  assert.deepEqual(a(125), { tr: "miyya w khamsa w 'ishriin", ar: 'مية وخمسة وعشرين' });
  assert.deepEqual(a(300), { tr: 'tultumiyya', ar: 'تلتمية' });
  assert.deepEqual(a(999), { tr: "tus'umiyya w tis'a w tis'iin", ar: 'تسعمية وتسعة وتسعين' });
  assert.equal(AR.numSay(15, true).say, 'خمستاشر جنيه');
});

test('buildNum: 10 skirtingų skaičių srityje', () => {
  for (const C of [PL, AR]) for (let r = 0; r < 4; r++) {
    const it = C.buildNum(r), lo = [0, 11, 100, C === AR ? 11 : 1][r], hi = [10, 99, 999, 999][r];
    assert.equal(it.length, 10);
    assert.equal(new Set(it.map(x => x.n)).size, 10);
    assert.ok(it.every(x => x.n >= lo && x.n <= hi && x.t === 'numd'));
  }
});

test('hardWords: ≥4 klaidos, dar neišmoktas, tik žodžiai', () => {
  const S = PL.S, keep = S.cards;
  const w = PL.allWords().slice(0, 6).map(x => x.pl);
  S.cards = {
    [w[0]]: { b: 0, bad: 4, ok: 1, due: 0 }, [w[1]]: { b: 1, bad: 9, ok: 0, due: 0 }, [w[2]]: { b: 4, bad: 9, ok: 5, due: 0 },
    [w[3]]: { b: 0, bad: 3, ok: 0, due: 0 }, 'nėra tokio žodžio': { b: 0, bad: 8, ok: 0, due: 0 },
  };
  assert.deepEqual(PL.hardWords(), [w[1], w[0]]);
  S.cards = keep;
});

test('versija sutampa visose vietose', () => {
  const fs = require('fs'), path = require('path');
  const rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const html = rd('index.html'), sw = rd('sw.js');
  const v = html.match(/const VERSION='([^']+)'/)[1];
  assert.equal(JSON.parse(rd('version.json')).version, v);
  assert.equal(sw.match(/const V='([^']+)'/)[1], v);
  assert.deepEqual([...html.matchAll(/data-(?:pl|ar)\.js\?v=([\d.]+)/g)].map(m => m[1]), [v, v]);
});
