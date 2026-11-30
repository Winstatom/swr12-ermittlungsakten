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

var AKTEN = [
  { file: 'src/akte1/data.js', id: 'lb2-a1', ns: 'swr12.lb2.akte1.v1' },
  { file: 'src/akte2/data.js', id: 'lb2-a2', ns: 'swr12.lb2.akte2.v1' }
];
var A = load('src/akte1/data.js');


function blocks() {
  var out = [];
  A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { out.push(b); }); });
  return out;
}

AKTEN.forEach(function (meta) {
  var A = load(meta.file);
  function blocks() {
    var out = [];
    A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { out.push(b); }); });
    return out;
  }
  test(meta.id + ': Kopfdaten und Namespace', function () {
    assert.strictEqual(A.id, meta.id);
    assert.strictEqual(A.ns, meta.ns);
    assert.ok(A.kapitel.length >= 8);
  });

  test(meta.id + ': jede Aufgabe ist eingebunden, hat drei Hilfen und ihre Musterlösung erreicht volle Punkte', function () {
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

  test(meta.id + ': jeder Fehlercode hat einen Klartext', function () {
    Object.keys(A.tasks).forEach(function (id) {
      (A.tasks[id].errors || []).forEach(function (e) { assert.ok(A.fehlertexte[e.code], 'fehlertext fehlt: ' + e.code); });
    });
  });

  test(meta.id + ': jeder [[Begriff]] im Text steht im Glossar', function () {
    var json = JSON.stringify(A);
    var re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, m;
    while ((m = re.exec(json))) assert.ok(A.glossar[m[1]], 'Glossar fehlt: ' + m[1]);
  });

  test(meta.id + ': Presse: 3 bis 5 Meldungen mit https-Link, Quelle und Datum', function () {
    assert.ok(A.presse.length >= 3 && A.presse.length <= 5);
    A.presse.forEach(function (p) { assert.ok(/^https:\/\//.test(p.url) && p.quelle && p.datum && p.bezug, JSON.stringify(p)); });
  });

  test(meta.id + ': offene Frage hat Fachwortkasten und Erwartungshorizont', function () {
    assert.ok(A.offen.frage && A.offen.fachwoerter.length >= 8 && A.offen.erwartung.length >= 3);
  });

  test(meta.id + ': Podcast: Audiodatei liegt neben der Akte, Transkript nennt beide Sprecher', function () {
    var fs = require('fs');
    if (!A.podcast.transkript) return; // Folge noch nicht erzeugt (Skript wartet auf Freigabe)
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'lb2', A.podcast.src)), 'Audiodatei fehlt');
    assert.ok(A.podcast.transkript.indexOf('Erzähler') > -1 && A.podcast.transkript.indexOf('Ermittlerin') > -1);
  });

});

test('Urlaubsfehler wird erkannt (24 statt 20 Arbeitstage)', function () {
  var a = S.solutionOf(A.tasks.a4);
  a.gesetzAT = '24';
  assert.ok(S.evaluate(A.tasks.a4, a).err.indexOf('WERKTAG_ARBEITSTAG') > -1);
});

test('Akte 2: Lea ohne Gewerkschaft und ohne Bezugnahme-Begründung wird als Fehler erkannt', function () {
  var A2 = load('src/akte2/data.js');
  var a = S.solutionOf(A2.tasks.t2);
  a.lea = 'nein';
  assert.ok(S.evaluate(A2.tasks.t2, a).err.indexOf('MITGLIED_STATT_BEZUGNAHME') > -1);
});
