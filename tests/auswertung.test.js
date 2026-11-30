var test = require('node:test');
var assert = require('node:assert');
var zlib = require('zlib');
var C = require('../lib/codec.js');
var AW = require('../lib/auswertung.js');

function png() {
  function chunk(type, data) {
    var len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    var td = Buffer.concat([Buffer.from(type, 'latin1'), data]), crc = Buffer.alloc(4);
    crc.writeUInt32BE(C.crc32(new Uint8Array(td)) >>> 0);
    return Buffer.concat([len, td, crc]);
  }
  return new Uint8Array(Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0])),
    chunk('IDAT', zlib.deflateSync(Buffer.from([0, 255, 0, 0]))), chunk('IEND', Buffer.alloc(0))]));
}
function result(name, ts, p) {
  return { v: 1, akte: 'lb2-a1', name: name, klasse: 'F12S2', ts: ts, tasks: { a1: { p: p, max: 8, err: p < 8 ? ['BEURTEILUNG_ENTWICKLUNG'] : [], tries: 1, hints: [1, 0, 0] }, a4: { p: 6, max: 8, err: ['WERKTAG_ARBEITSTAG'], tries: 1, hints: [0, 0, 0] } },
    open: { text: 'Antwort', drawn: false, glossar: true }, total: p + 6, max: 16 };
}
function card(r) { return C.pngInsertText(png(), 'swr12', C.packFull(r)); }
function noQR() { return null; }

test('Originalkarte wird vollständig gelesen', function () {
  var r = AW.readCard(card(result('Selin', 1, 7)), noQR);
  assert.strictEqual(r.status, 'voll');
  assert.strictEqual(r.result.tasks.a1.p, 7);
});

test('Bild ohne tEXt (Screenshot/JPEG) wird über den QR-Code gelesen', function () {
  var jpeg = new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0, 1, 2, 3]);
  var r = AW.readCard(jpeg, function () { return C.packQR(result('Selin', 1, 7)); });
  assert.strictEqual(r.status, 'qr');
  assert.strictEqual(r.result.tasks.a1.p, 7);
  assert.strictEqual(r.result.total, 13);
});

test('nachträglich bearbeitete Karte wird als geändert markiert', function () {
  var s = C.packFull(result('Selin', 1, 7)).replace('%22p%22%3A7', '%22p%22%3A8');
  var r = AW.readCard(C.pngInsertText(png(), 'swr12', s), noQR);
  assert.strictEqual(r.status, 'geaendert');
});

test('unlesbare Datei', function () {
  assert.strictEqual(AW.readCard(new Uint8Array([1, 2, 3]), noQR).status, 'unlesbar');
});

test('zwei Karten derselben Person: neuere zählt, ältere ist doppelt', function () {
  var list = [{ status: 'voll', result: result('Selin Aydin', 200, 8) }, { status: 'voll', result: result('selin aydin ', 100, 3) }, { status: 'voll', result: result('Jonas', 150, 5) }];
  var m = AW.merge(list);
  assert.strictEqual(m.students.length, 2);
  var selin = m.students.filter(function (s) { return s.result.name === 'Selin Aydin'; })[0];
  assert.strictEqual(selin.result.ts, 200);
  assert.strictEqual(m.duplicates.length, 1);
  assert.strictEqual(m.duplicates[0].status, 'doppelt');
});

test('Aufgabenstatistik zählt Lösungsquote und Fehlercodes', function () {
  var m = AW.merge([{ status: 'voll', result: result('A', 1, 8) }, { status: 'voll', result: result('B', 2, 4) }]);
  var st = AW.taskStats(m.students, ['a1', 'a4']);
  assert.strictEqual(st.a1.voll, 1);
  assert.strictEqual(st.a1.quote, 0.75);
  assert.strictEqual(st.a4.fehler.WERKTAG_ARBEITSTAG, 2);
  assert.strictEqual(st.a1.hilfen, 2);
});

test('CSV mit Semikolon, BOM und Bewertung der offenen Frage', function () {
  var m = AW.merge([{ status: 'voll', result: result('Selin; "S"', 1, 8) }]);
  var csv = AW.csv(m.students, ['a1', 'a4'], { 'lb2-a1|selin; "s"|f12s2': { punkte: 7, kommentar: 'gut' } }, 10);
  assert.strictEqual(csv.charCodeAt(0), 0xFEFF);
  var lines = csv.substring(1).split('\r\n');
  assert.strictEqual(lines[0], 'Name;Klasse;Akte;Datum;Status;a1;a4;Punkte Aufgaben;Max Aufgaben;Hilfen;Fachwortkasten;Offene Frage;Max offen;Gesamt;Kommentar');
  assert.ok(lines[1].indexOf('"Selin; ""S"""') === 0, lines[1]);
  assert.ok(/;8;6;14;16;1;ja;7;10;21;gut$/.test(lines[1]), lines[1]);
});

test('manipulierte Karte: Zahlenfelder werden zu Zahlen, Listen zu Text bereinigt', function () {
  var bad = result('<b>X</b>', 1, 7);
  bad.total = '<img src=x onerror=alert(1)>';
  bad.tasks.a1.p = '<script>';
  bad.tasks.a1.err = ['<i>', { x: 1 }];
  bad.tasks.a1.hints = ['<b>', 1, 5];
  var r = AW.readCard(card(bad), noQR).result;
  assert.strictEqual(r.total, 0);
  assert.strictEqual(r.tasks.a1.p, 0);
  assert.deepStrictEqual(r.tasks.a1.err, ['<i>', '[object Object]']);
  assert.deepStrictEqual(r.tasks.a1.hints, [0, 1, 1]);
  assert.strictEqual(r.name, '<b>X</b>');
});
