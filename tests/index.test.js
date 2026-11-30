var test = require('node:test');
var assert = require('node:assert');
var H = require('./helpers.js');

test('Startseite listet Akte 1 und Akte 2 mit Link', function () {
  var p = H.openPage('index.html');
  assert.deepStrictEqual(p.errors, []);
  var link = p.document.querySelector('a[href="lb2/akte1-selin.html"]');
  assert.ok(link, 'Link zu Akte 1 fehlt');
  assert.ok(p.document.querySelector('a[href="lb2/akte2-lea.html"]'), 'Link zu Akte 2 fehlt');
  assert.ok(p.document.querySelector('a[href="lehrkraft/auswertung.html"]'));
});

test('Startseite zeigt den gespeicherten Fortschritt von Akte 1', function () {
  var p = H.openPage('index.html', { beforeParse: function (w) {
    w.localStorage.setItem('swr12.lb2.akte1.v1', JSON.stringify({ profil: { name: 'Selin' }, tasks: { a1: { p: 8, max: 8, tries: 1, done: true, hints: [0, 0, 0] } } }));
  } });
  assert.ok(p.document.body.textContent.indexOf('1/10') > -1, p.document.body.textContent);
});
