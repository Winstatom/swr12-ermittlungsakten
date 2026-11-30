var test = require('node:test');
var assert = require('node:assert');
var path = require('path');
var S = require('../lib/scoring.js');

function load(rel) {
  var g = {};
  var src = require('fs').readFileSync(path.join(__dirname, '..', rel), 'utf8');
  new Function('window', src).call(g, g);
  return g.SW.AKTE;
}

var A = load('src/akte1/data.js');

function blocks() {
  var out = [];
  A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { out.push(b); }); });
  return out;
}

test('Kopfdaten und Namespace', function () {
  assert.strictEqual(A.id, 'lb2-a1');
  assert.strictEqual(A.ns, 'swr12.lb2.akte1.v1');
  assert.ok(A.kapitel.length >= 8);
});

test('jede Aufgabe ist eingebunden, hat drei Hilfen und ihre Musterlösung erreicht volle Punkte', function () {
  var used = blocks().filter(function (b) { return b.t === 'task'; }).map(function (b) { return b.id; });
  Object.keys(A.tasks).forEach(function (id) {
    var t = A.tasks[id];
    assert.ok(used.indexOf(id) > -1, id + ' nicht eingebunden');
    assert.strictEqual((t.hilfen || []).length, 3, id + ' braucht 3 Hilfen');
    var r = S.evaluate(t, S.solutionOf(t));
    assert.strictEqual(r.correct, true, id + ' Musterlösung nicht voll: ' + JSON.stringify(r));
  });
  used.forEach(function (id) { assert.ok(A.tasks[id], 'Block verweist auf fehlende Aufgabe ' + id); });
});

test('jeder Fehlercode hat einen Klartext', function () {
  Object.keys(A.tasks).forEach(function (id) {
    (A.tasks[id].errors || []).forEach(function (e) { assert.ok(A.fehlertexte[e.code], 'fehlertext fehlt: ' + e.code); });
  });
});

test('jeder [[Begriff]] im Text steht im Glossar', function () {
  var json = JSON.stringify(A);
  var re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, m;
  while ((m = re.exec(json))) assert.ok(A.glossar[m[1]], 'Glossar fehlt: ' + m[1]);
});

test('Urlaubsfehler wird erkannt (24 statt 20 Arbeitstage)', function () {
  var a = S.solutionOf(A.tasks.a4);
  a.gesetzAT = '24';
  assert.ok(S.evaluate(A.tasks.a4, a).err.indexOf('WERKTAG_ARBEITSTAG') > -1);
});

test('Presse: 3 bis 5 Meldungen mit https-Link, Quelle und Datum', function () {
  assert.ok(A.presse.length >= 3 && A.presse.length <= 5);
  A.presse.forEach(function (p) { assert.ok(/^https:\/\//.test(p.url) && p.quelle && p.datum && p.bezug, JSON.stringify(p)); });
});

test('offene Frage hat Fachwortkasten und Erwartungshorizont', function () {
  assert.ok(A.offen.frage && A.offen.fachwoerter.length >= 8 && A.offen.erwartung.length >= 3);
});

test('Podcast: Audiodatei liegt neben der Akte, Transkript nennt beide Sprecher', function () {
  var fs = require('fs');
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'lb2', A.podcast.src)), 'Audiodatei fehlt');
  assert.ok(A.podcast.transkript.indexOf('Erzähler') > -1 && A.podcast.transkript.indexOf('Ermittlerin') > -1);
});
