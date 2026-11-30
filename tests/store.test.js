var test = require('node:test');
var assert = require('node:assert');
var St = require('../lib/store.js');

function fakeStorage() {
  var d = {};
  return { getItem: function (k) { return d.hasOwnProperty(k) ? d[k] : null; }, setItem: function (k, v) { d[k] = String(v); },
    removeItem: function (k) { delete d[k]; }, key: function (i) { return Object.keys(d)[i]; }, get length() { return Object.keys(d).length; }, _d: d };
}

test('speichert unter Namespace und liest zurück', function () {
  var ls = fakeStorage();
  var s = St.create('swr12.lb2.akte1.v1', ls);
  s.set('name', 'Selin');
  assert.strictEqual(s.get('name'), 'Selin');
  assert.ok(ls._d['swr12.lb2.akte1.v1'].indexOf('Selin') > -1);
  assert.strictEqual(St.create('swr12.lb2.akte1.v1', ls).get('name'), 'Selin');
});

test('blockierter localStorage: available false, Werte bleiben im Speicher', function () {
  var broken = { getItem: function () { throw new Error('SecurityError'); }, setItem: function () { throw new Error('QuotaExceeded'); } };
  var s = St.create('ns', broken);
  assert.strictEqual(s.available, false);
  s.set('a', { x: 1 });
  assert.deepStrictEqual(s.get('a'), { x: 1 });
});

test('Export und Import übertragen den Stand, fremde Dateien werden abgelehnt', function () {
  var a = St.create('ns', fakeStorage());
  a.set('tasks', { a1: { p: 2 } });
  var json = a.exportJSON();
  var b = St.create('ns', fakeStorage());
  assert.strictEqual(b.importJSON(json), true);
  assert.deepStrictEqual(b.get('tasks'), { a1: { p: 2 } });
  assert.strictEqual(St.create('anders', fakeStorage()).importJSON(json), false);
  assert.strictEqual(b.importJSON('kaputt'), false);
});
