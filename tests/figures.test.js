var test = require('node:test');
var assert = require('node:assert');
var JSDOM = require('jsdom').JSDOM;
var fs = require('fs');
var path = require('path');

function load() {
  var dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only' });
  ['lib/util.js', 'lib/figures.js'].forEach(function (f) { dom.window.eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8')); });
  return dom.window.SW.figures;
}

test('Flussdiagramm: ja-Ausgang steht seitlich, der Pfeil nach unten heißt dann „nein“', function () {
  var F = load();
  var html = F.render('flow', { schritte: [{ frage: 'Mitglied?', ja: 'Gilt unmittelbar' }], ja: 'Gilt nicht', neutral: true });
  assert.ok(html.indexOf('sw-flow-ja') > -1 && html.indexOf('Gilt unmittelbar') > -1);
  assert.ok(html.indexOf('↓ nein') > -1);
  assert.ok(html.indexOf('sw-flow-end neutral') > -1);
});
