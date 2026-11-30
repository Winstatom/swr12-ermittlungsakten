var test = require('node:test');
var assert = require('node:assert');
var C = require('../lib/codec.js');
var zlib = require('zlib');

function tinyPng() {
  // 1x1 PNG, gebaut mit Node (Signatur, IHDR, IDAT, IEND)
  function chunk(type, data) {
    var len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    var td = Buffer.concat([Buffer.from(type, 'latin1'), data]);
    var crc = Buffer.alloc(4); crc.writeUInt32BE(C.crc32(new Uint8Array(td)) >>> 0);
    return Buffer.concat([len, td, crc]);
  }
  var ihdr = Buffer.from([0,0,0,1, 0,0,0,1, 8, 2, 0, 0, 0]);
  var idat = zlib.deflateSync(Buffer.from([0, 255, 0, 0]));
  return new Uint8Array(Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]));
}

function sample(text) {
  return { v: 1, akte: 'lb2-a1', name: 'Größe Ümit 😀', klasse: 'F12S2', ts: 1764500000000,
    tasks: { 'a1': { p: 6, max: 8, err: ['X'], tries: 1, hints: [1, 0, 0] }, 'a4.rang': { p: 3, max: 3, err: [], tries: 2, hints: [0, 1, 1] } },
    open: { text: text || 'Antwort mit § 611a BGB', drawn: false, glossar: true }, total: 9, max: 11 };
}

test('crc32 von IEND ist 0xAE426082', function () {
  assert.strictEqual(C.crc32(new Uint8Array(Buffer.from('IEND', 'latin1'))) >>> 0, 0xAE426082);
});

test('tEXt-Rundlauf mit Umlauten und Emoji über packFull', function () {
  var png = C.pngInsertText(tinyPng(), 'swr12', C.packFull(sample()));
  var s = C.pngReadText(png, 'swr12');
  var u = C.unpackFull(s);
  assert.strictEqual(u.ok, true);
  assert.deepStrictEqual(u.result, sample());
});

test('pngInsertText erhält ein gültiges PNG (zlib/Chunks lesbar, IEND am Ende)', function () {
  var png = C.pngInsertText(tinyPng(), 'swr12', 'abc');
  var tail = Buffer.from(png.slice(png.length - 8, png.length - 4)).toString('latin1');
  assert.strictEqual(tail, 'IEND');
  assert.strictEqual(C.pngReadText(png, 'andere'), null);
});

test('geänderte Punktzahl wird über die Prüfsumme erkannt', function () {
  var s = C.packFull(sample());
  var bad = s.replace('%22p%22%3A6', '%22p%22%3A8');
  assert.notStrictEqual(bad, s);
  assert.strictEqual(C.unpackFull(bad).ok, false);
});

test('QR-Paket kürzt langen Text, bleibt unter 1400 Zeichen und markiert Kürzung', function () {
  var long = new Array(3001).join('ä');
  var q = C.packQR(sample(long));
  assert.ok(q.length <= 1400, 'Länge ' + q.length);
  var r = C.unpackQR(q);
  assert.strictEqual(r.open.truncated, true);
  assert.strictEqual(r.tasks['a1'].p, 6);
});

test('QR-Rundlauf erhält Punkte, Fehlercodes, Hilfen und Kopfdaten', function () {
  var r = C.unpackQR(C.packQR(sample()));
  assert.strictEqual(r.name, 'Größe Ümit 😀');
  assert.strictEqual(r.klasse, 'F12S2');
  assert.strictEqual(r.akte, 'lb2-a1');
  assert.strictEqual(r.ts, 1764500000000);
  assert.deepStrictEqual(r.tasks['a4.rang'], { p: 3, max: 3, err: [], tries: 2, hints: [0, 1, 1] });
  assert.deepStrictEqual(r.tasks['a1'].err, ['X']);
  assert.strictEqual(r.open.text, 'Antwort mit § 611a BGB');
  assert.strictEqual(r.open.glossar, true);
  assert.strictEqual(r.total, 9);
});

test('unpackQR lehnt fremde Codes ab', function () {
  assert.strictEqual(C.unpackQR('https://example.org'), null);
});
