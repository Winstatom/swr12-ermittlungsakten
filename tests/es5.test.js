var test = require('node:test');
var assert = require('node:assert');
var fs = require('fs');
var path = require('path');
var root = path.join(__dirname, '..');

function files() {
  var out = [];
  ['lib', 'src/akte1', 'src/auswertung', 'src/index'].forEach(function (d) {
    var p = path.join(root, d);
    if (!fs.existsSync(p)) return;
    fs.readdirSync(p).forEach(function (f) { if (/\.js$/.test(f)) out.push(path.join(d, f)); });
  });
  return out;
}

test('ausgelieferter Code hält ES5- und iOS-Regeln ein', function () {
  var rules = [
    [/(^|[^\w.])(let|const)\s/m, 'let/const'], [/=>/, 'Arrow-Funktion'], [/`/, 'Template-Literal'], [/(^|\s)class\s+\w+/m, 'class'],
    [/classList\.toggle\([^)]*,/, 'classList.toggle mit 2 Argumenten'], [/passive\s*:/, 'passive-Option'], [/\son[a-z]+=["']/, 'Inline-Handler'],
    [/querySelectorAll\([^)]*\)\.forEach/, 'NodeList.forEach'], [/draggable|dragstart/, 'Drag-and-Drop']
  ];
  files().forEach(function (f) {
    var src = fs.readFileSync(path.join(root, f), 'utf8');
    rules.forEach(function (r) {
      if (r[1] === 'Drag-and-Drop' && /auswertung/.test(f)) return; // Lehrkraft-Rechner: Drag-and-Drop erlaubt
      assert.ok(!r[0].test(src), f + ': ' + r[1]);
    });
  });
});
