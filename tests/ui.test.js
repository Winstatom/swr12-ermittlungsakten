var test = require('node:test');
var assert = require('node:assert');
var H = require('./helpers.js');

function start() {
  var p = H.openPage('lb2/akte1-selin.html');
  var d = p.document, w = p.window;
  H.setValue(w, d.getElementById('sw-name'), 'Test Schülerin');
  H.setValue(w, d.getElementById('sw-klasse'), 'F12S2');
  H.click(w, d.getElementById('sw-start'));
  return p;
}

test('Akte lädt ohne Skriptfehler und zeigt den Aktendeckel', function () {
  var p = H.openPage('lb2/akte1-selin.html');
  assert.deepStrictEqual(p.errors, []);
  assert.ok(p.document.getElementById('sw-name'));
  assert.ok(p.document.body.textContent.indexOf('Der Fall Selin Aydin') > -1);
});

test('Name speichern, Aufgabe a1 lösen: erster Versuch zählt, Fortschritt steigt', function () {
  var p = start(), d = p.document, w = p.window;
  assert.deepStrictEqual(p.errors, []);
  var before = d.getElementById('sw-fortschritt').textContent;
  var box = d.querySelector('[data-task="a1"]');
  assert.ok(box, 'Aufgabe a1 fehlt');
  var sol = { A: 'beurteilung', B: 'bedarf', C: 'entgelt', D: 'beendigung', E: 'entwicklung', F: 'beschaffung', G: 'motivation', H: 'verwaltung' };
  Array.prototype.forEach.call(box.querySelectorAll('select[data-key]'), function (s) { H.setValue(w, s, s.getAttribute('data-key') === 'A' ? 'entwicklung' : sol[s.getAttribute('data-key')]); });
  H.click(w, box.querySelector('.sw-pruefen'));
  var saved = w.SW.app.store.get('tasks').a1;
  assert.strictEqual(saved.p, 7);
  assert.strictEqual(saved.max, 8);
  assert.strictEqual(JSON.stringify(saved.err), '["BEURTEILUNG_ENTWICKLUNG"]'); // Arrays aus dem jsdom-Fenster
  H.setValue(w, box.querySelector('select[data-key="A"]'), 'beurteilung');
  H.click(w, box.querySelector('.sw-pruefen'));
  saved = w.SW.app.store.get('tasks').a1;
  assert.strictEqual(saved.p, 7, 'zweiter Versuch darf die Wertung nicht ändern');
  assert.strictEqual(saved.tries, 2);
  assert.strictEqual(saved.done, true);
  assert.notStrictEqual(d.getElementById('sw-fortschritt').textContent, before);
});

test('Hilfen öffnen nur der Reihe nach und werden protokolliert', function () {
  var p = start(), d = p.document, w = p.window;
  var box = d.querySelector('[data-task="a4"]');
  var btns = box.querySelectorAll('.sw-hilfe-btn');
  assert.strictEqual(btns.length, 3);
  assert.ok(btns[1].disabled && btns[2].disabled);
  H.click(w, btns[0]);
  btns = box.querySelectorAll('.sw-hilfe-btn'); // Aufgabe wird neu gezeichnet
  assert.ok(!btns[1].disabled && btns[2].disabled);
  H.click(w, btns[1]);
  assert.strictEqual(JSON.stringify(w.SW.app.store.get('tasks').a4.hints), '[1,1,0]');
});

test('Glossarbegriff öffnet Erklärung und landet auf dem Merkzettel', function () {
  var p = start(), d = p.document, w = p.window;
  var term = d.querySelector('.sw-term[data-term="Günstigkeitsprinzip"]');
  assert.ok(term);
  H.click(w, term);
  var pop = d.getElementById('sw-glossar-pop');
  assert.ok(pop.textContent.indexOf('zugunsten des Arbeitnehmers') > -1);
  H.click(w, pop.querySelector('.sw-merken'));
  assert.ok(w.SW.app.store.get('merkzettel').indexOf('Günstigkeitsprinzip') > -1);
});

test('Auflösung bleibt gesperrt, bis jede Aufgabe einmal geprüft wurde', function () {
  var p = start(), d = p.document;
  var auf = d.querySelector('[data-block="aufloesung"]');
  assert.ok(auf.textContent.indexOf('gesperrt') > -1);
  assert.ok(auf.textContent.indexOf('Liebe Frau Aydin') === -1);
});

test('ohne localStorage läuft die Seite und warnt', function () {
  var p = H.openPage('lb2/akte1-selin.html', { beforeParse: function (w) {
    Object.defineProperty(w, 'localStorage', { get: function () { throw new Error('SecurityError'); } });
  } });
  assert.deepStrictEqual(p.errors, []);
  assert.ok(p.document.body.textContent.indexOf('nicht gespeichert') > -1);
});

test('Prüfen ohne jede Eingabe verbraucht keinen Versuch', function () {
  var p = start(), d = p.document, w = p.window;
  var box = d.querySelector('[data-task="a1b"]');
  H.click(w, box.querySelector('.sw-pruefen'));
  var t = (w.SW.app.store.get('tasks') || {}).a1b;
  assert.ok(!t || t.tries === 0, 'Versuch wurde gezählt');
  assert.ok(box.textContent.indexOf('Wählt zuerst') > -1);
});
