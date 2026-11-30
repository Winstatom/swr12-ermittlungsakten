var test = require('node:test');
var assert = require('node:assert');
var S = require('../lib/scoring.js');

test('choice: richtig 2 Punkte, falsch 0 mit Fehlercode', function () {
  var t = { type: 'choice', points: 2, solution: 1, errors: [{ when: { answer: 0 }, code: 'FALSCH_A' }] };
  assert.deepStrictEqual([S.evaluate(t, 1).p, S.evaluate(t, 1).correct], [2, true]);
  var r = S.evaluate(t, 0);
  assert.strictEqual(r.p, 0);
  assert.deepStrictEqual(r.err, ['FALSCH_A']);
});

test('assign: 1 Punkt je richtiger Zuordnung', function () {
  var t = { type: 'assign', solution: { A: 'x', B: 'y', C: 'x' } };
  var r = S.evaluate(t, { A: 'x', B: 'x', C: 'x' });
  assert.deepStrictEqual([r.p, r.max, r.correct], [2, 3, false]);
  assert.deepStrictEqual(r.detail, { A: true, B: false, C: true });
});

test('cloze: fehlende Lücke zählt falsch', function () {
  var t = { type: 'cloze', solution: { g1: 'a', g2: 'b' } };
  var r = S.evaluate(t, { g1: 'a' });
  assert.deepStrictEqual([r.p, r.max], [1, 2]);
});

test('table: Zahl mit Toleranz und Auswahl, Urlaubsfehler wird erkannt', function () {
  var t = { type: 'table', fields: { gesetzAT: { solution: 20 }, rangVertrag: { solution: '3' }, anspruch: { solution: 30 } },
    errors: [{ when: { anspruch: 24 }, code: 'WERKTAG_ARBEITSTAG' }, { when: { gesetzAT: 24 }, code: 'WERKTAG_ARBEITSTAG' }] };
  var r = S.evaluate(t, { gesetzAT: '24', rangVertrag: '3', anspruch: 24 });
  assert.deepStrictEqual([r.p, r.max], [1, 3]);
  assert.deepStrictEqual(r.err, ['WERKTAG_ARBEITSTAG']);
  var ok = S.evaluate(t, { gesetzAT: '20', rangVertrag: '3', anspruch: '30' });
  assert.deepStrictEqual([ok.p, ok.correct, ok.err], [3, true, []]);
});

test('order: ganz richtig volle Punkte, sonst 1 je richtiger Position', function () {
  var t = { type: 'order', points: 4, solution: ['a', 'b', 'c', 'd'] };
  assert.strictEqual(S.evaluate(t, ['a', 'b', 'c', 'd']).p, 4);
  assert.strictEqual(S.evaluate(t, ['a', 'c', 'b', 'd']).p, 2);
});

test('number: Toleranz und Komma als Dezimaltrenner', function () {
  var t = { type: 'number', points: 2, solution: 480, tol: 0 };
  assert.strictEqual(S.evaluate(t, '480').p, 2);
  assert.strictEqual(S.evaluate(t, '480,0').p, 2);
  assert.strictEqual(S.evaluate(t, '').p, 0);
});

test('solutionOf liefert für jeden Typ eine volle Antwort', function () {
  var ts = [
    { type: 'choice', solution: 2 }, { type: 'assign', solution: { A: 'x' } }, { type: 'cloze', solution: { g: ['a', 'b'] } },
    { type: 'table', fields: { f: { solution: 20 }, g: { solution: ['ja', 'yes'] } } }, { type: 'order', solution: ['b', 'a'] }, { type: 'number', solution: 480 }
  ];
  ts.forEach(function (t) { assert.strictEqual(S.evaluate(t, S.solutionOf(t)).correct, true, t.type); });
});
