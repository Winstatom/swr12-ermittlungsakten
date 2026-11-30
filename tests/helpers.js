var fs = require('fs');
var path = require('path');
var JSDOM = require('jsdom').JSDOM;
var root = path.join(__dirname, '..');

exports.root = root;
exports.openPage = function (rel, opts) {
  require('child_process').execFileSync('node', [path.join(root, 'tools/build.js')]);
  var html = fs.readFileSync(path.join(root, rel), 'utf8');
  var errors = [];
  var virtualConsole = new (require('jsdom').VirtualConsole)();
  virtualConsole.on('jsdomError', function (e) { errors.push(e.message || String(e)); });
  virtualConsole.on('error', function (e) { errors.push(String(e)); });
  var dom = new JSDOM(html, {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.org/' + rel, virtualConsole: virtualConsole,
    beforeParse: function (w) {
      w.HTMLCanvasElement.prototype.getContext = function () { return null; };
      w.HTMLMediaElement.prototype.load = function () {};
      w.scrollTo = function () {}; // in jsdom nicht implementiert
      if (opts && opts.beforeParse) opts.beforeParse(w);
    }
  });
  return { dom: dom, window: dom.window, document: dom.window.document, errors: errors };
};
exports.click = function (w, node) { node.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
exports.setValue = function (w, node, v) { node.value = v; node.dispatchEvent(new w.Event('change', { bubbles: true })); node.dispatchEvent(new w.Event('input', { bubbles: true })); };
