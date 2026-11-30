var test = require('node:test');
var assert = require('node:assert');
var H = require('./helpers.js');

function start() {
  var p = H.openPage('lb2/akte1-selin.html');
  H.setValue(p.window, p.document.getElementById('sw-name'), 'Test');
  H.click(p.window, p.document.getElementById('sw-start'));
  return p;
}
function visibleSteps(d) {
  return Array.prototype.filter.call(d.querySelectorAll('.sw-kapitel:not(.sw-hidden) .sw-step'), function (s) { return s.className.indexOf('sw-hidden') === -1; });
}

test('nach dem Start erscheint der Lernpfad: Prolog offen, Kapitel 1 gesperrt', function () {
  var p = start(), d = p.document;
  assert.deepStrictEqual(p.errors, []);
  var nodes = d.querySelectorAll('#sw-pfad .sw-node');
  assert.strictEqual(nodes.length, 9);
  assert.ok(!nodes[0].disabled && nodes[0].className.indexOf('jetzt') > -1);
  assert.ok(nodes[1].disabled && nodes[1].className.indexOf('gesperrt') > -1);
});

test('Kapitel zeigt genau einen Schritt; Weiter blättert; am Ende Abschluss und Freischaltung', function () {
  var p = start(), d = p.document, w = p.window;
  H.click(w, d.querySelectorAll('#sw-pfad .sw-node')[0]);
  assert.ok(d.getElementById('sw-pfad').className.indexOf('sw-hidden') > -1, 'Pfad sollte verborgen sein');
  assert.strictEqual(visibleSteps(d).length, 1);
  var n = w.SW.AKTE.kapitel[0].bloecke.length;
  for (var i = 0; i < n; i++) H.click(w, d.getElementById('sw-weiter'));
  var g = d.getElementById('sw-geschafft');
  assert.ok(g && g.className.indexOf('sw-hidden') === -1 && g.textContent.indexOf('geschafft') > -1, 'Abschlussbildschirm fehlt');
  H.click(w, g.querySelector('[data-act="pfad"]'));
  var nodes = d.querySelectorAll('#sw-pfad .sw-node');
  assert.ok(nodes[0].className.indexOf('fertig') > -1);
  assert.ok(!nodes[1].disabled, 'Kapitel 1 sollte freigeschaltet sein');
});

test('Aufgaben-Schritt: Weiter erst nach dem Prüfen; Erfolg zeigt Punkte und Serie', function () {
  var p = start(), d = p.document, w = p.window;
  w.SW.app.showTask('a1b');
  var weiter = d.getElementById('sw-weiter');
  assert.ok(weiter.disabled, 'Weiter muss vor dem Prüfen gesperrt sein');
  var box = d.querySelector('[data-task="a1b"]');
  H.click(w, box.querySelectorAll('.sw-choice')[1]);
  H.click(w, box.querySelector('.sw-pruefen'));
  assert.ok(!d.getElementById('sw-weiter').disabled);
  var fb = box.querySelector('.sw-feedback').textContent;
  assert.ok(fb.indexOf('+2') > -1, fb);
  assert.ok(d.getElementById('sw-serie').textContent.indexOf('1') > -1);
});

test('showTask öffnet das richtige Kapitel beim richtigen Schritt', function () {
  var p = start(), d = p.document, w = p.window;
  w.SW.app.showTask('a4');
  var vis = visibleSteps(d);
  assert.strictEqual(vis.length, 1);
  assert.ok(vis[0].querySelector('[data-task="a4"]'));
});
