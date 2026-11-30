var test = require('node:test');
var assert = require('node:assert');
var H = require('./helpers.js');

function start() {
  var p = H.openPage('lb2/akte2-lea.html');
  H.setValue(p.window, p.document.getElementById('sw-name'), 'Test');
  H.click(p.window, p.document.getElementById('sw-start'));
  return p;
}

test('Akte 2 lädt ohne Fehler, eigener Speicher, Lernpfad mit 10 Stationen', function () {
  var p = start(), w = p.window;
  assert.deepStrictEqual(p.errors, []);
  assert.strictEqual(p.document.querySelectorAll('#sw-pfad .sw-node').length, 10);
  assert.ok(w.localStorage.getItem('swr12.lb2.akte2.v1'));
  assert.strictEqual(w.localStorage.getItem('swr12.lb2.akte1.v1'), null, 'Akte 2 darf Akte 1 nicht überschreiben');
});

test('Reihenfolge-Aufgabe: mit ↑/↓ sortieren und voll bewerten', function () {
  var p = start(), d = p.document, w = p.window;
  w.SW.app.showTask('a4b');
  var box = d.querySelector('[data-task="a4b"]');
  function order() { return Array.prototype.map.call(box.querySelectorAll('.sw-order li'), function (li) { return li.getAttribute('data-id'); }); }
  var ziel = ['gespraech', 'abmahnung', 'letzte', 'kuendigung'];
  ziel.forEach(function (id, idx) { // jedes Element so lange nach oben, bis es an seinem Platz steht
    while (order().indexOf(id) > idx) H.click(w, box.querySelector('.sw-order li[data-id="' + id + '"] [data-act="up"]'));
  });
  assert.strictEqual(order().join(','), ziel.join(','));
  H.click(w, box.querySelector('.sw-pruefen'));
  assert.strictEqual(w.SW.app.store.get('tasks').a4b.p, 4);
});

test('Tarif-Aufgabe erkennt den Bezugnahme-Fehler bei Lea', function () {
  var p = start(), d = p.document, w = p.window;
  w.SW.app.showTask('t2');
  var box = d.querySelector('[data-task="t2"]');
  var sol = w.SW.scoring.solutionOf(w.SW.AKTE.tasks.t2);
  sol.lea = 'nein';
  Array.prototype.forEach.call(box.querySelectorAll('select[data-key]'), function (s) { H.setValue(w, s, sol[s.getAttribute('data-key')]); });
  H.click(w, box.querySelector('.sw-pruefen'));
  assert.ok(w.SW.app.store.get('tasks').t2.err.indexOf('MITGLIED_STATT_BEZUGNAHME') > -1);
});
