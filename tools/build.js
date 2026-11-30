// Baut selbstenthaltene HTML-Dateien: ersetzt <!--INLINE:pfad--> durch den Dateiinhalt.
'use strict';
var fs = require('fs');
var path = require('path');
var root = path.join(__dirname, '..');

var TARGETS = [
  { src: 'src/index/page.html', out: 'index.html' },
  { src: 'src/akte1/page.html', out: 'lb2/akte1-selin.html' },
  { src: 'src/akte2/page.html', out: 'lb2/akte2-lea.html' },
  { src: 'src/auswertung/page.html', out: 'lehrkraft/auswertung.html' }
];

function inline(html) {
  return html.replace(/<!--INLINE:([^>]+?)-->/g, function (m, rel) {
    var p = path.join(root, rel.trim());
    var body = fs.readFileSync(p, 'utf8');
    if (/\.css$/.test(p)) return '<style>\n' + body + '\n</style>';
    return '<script>\n' + body.replace(/<\/script/gi, '<\\/script') + '\n</script>';
  });
}

TARGETS.forEach(function (t) {
  var out = inline(fs.readFileSync(path.join(root, t.src), 'utf8'));
  fs.mkdirSync(path.dirname(path.join(root, t.out)), { recursive: true });
  fs.writeFileSync(path.join(root, t.out), out);
});
console.log('build ok: ' + TARGETS.map(function (t) { return t.out; }).join(', '));
