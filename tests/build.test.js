var test = require('node:test');
var assert = require('node:assert');
var fs = require('fs');
var path = require('path');
var cp = require('child_process');
var root = path.join(__dirname, '..');

test('build erzeugt selbstenthaltene Seiten ohne offene Platzhalter und ohne externe Skripte', function () {
  cp.execFileSync('node', [path.join(root, 'tools/build.js')]);
  ['index.html', 'lb2/akte1-selin.html', 'lb2/akte2-lea.html', 'lehrkraft/auswertung.html'].forEach(function (f) {
    var html = fs.readFileSync(path.join(root, f), 'utf8');
    assert.ok(html.indexOf('<!--INLINE:') === -1, f + ' hat offene Platzhalter');
    assert.ok(!/<script[^>]+src=["']https?:/i.test(html), f + ' lädt externe Skripte');
    assert.ok(html.indexOf('<!doctype html>') === 0, f + ' beginnt nicht mit doctype');
  });
});
