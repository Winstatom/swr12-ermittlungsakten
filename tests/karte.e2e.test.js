var test = require('node:test');
var assert = require('node:assert');
var fs = require('fs');
var path = require('path');
var pw = require('./pw.js');
var C = require('../lib/codec.js');
var root = path.join(__dirname, '..');

require('child_process').execFileSync('node', [path.join(root, 'tools/build.js')]);
var URL_AKTE = 'file://' + path.join(root, 'lb2/akte1-selin.html');
var JSQR = fs.readFileSync(path.join(root, 'vendor/jsQR.js'), 'utf8');

async function setup(browser) {
  var ctx = await browser.newContext({ acceptDownloads: true, viewport: { width: 1024, height: 768 } });
  var page = await ctx.newPage();
  var errs = [];
  page.on('pageerror', function (e) { errs.push(e.message); });
  await page.goto(URL_AKTE);
  await page.fill('#sw-name', 'Selin Testmann');
  await page.fill('#sw-klasse', 'F12S2');
  await page.click('#sw-start');
  return { page: page, errs: errs };
}

async function solveA1(page) {
  await page.evaluate(function () { SW.app.showTask('a1'); });
  var sol = { A: 'beurteilung', B: 'bedarf', C: 'entgelt', D: 'beendigung', E: 'entwicklung', F: 'beschaffung', G: 'motivation', H: 'verwaltung' };
  for (var k in sol) await page.selectOption('[data-task="a1"] select[data-key="' + k + '"]', sol[k]);
  await page.click('[data-task="a1"] .sw-pruefen');
}

async function saveCard(page) {
  await page.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
  var dl = page.waitForEvent('download');
  await page.click('#sw-karte-speichern');
  var d = await dl;
  return { name: d.suggestedFilename(), bytes: new Uint8Array(fs.readFileSync(await d.path())) };
}

async function decodeQR(page, bytes, scale, jpeg) {
  await page.addScriptTag({ content: JSQR });
  return page.evaluate(async function (args) {
    var img = new Image();
    img.src = 'data:image/png;base64,' + args.b64;
    await img.decode();
    var c = document.createElement('canvas');
    c.width = Math.round(img.width * args.scale); c.height = Math.round(img.height * args.scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    if (args.jpeg) {
      var j = new Image(); j.src = c.toDataURL('image/jpeg', 0.7); await j.decode();
      c.getContext('2d').drawImage(j, 0, 0);
    }
    var data = c.getContext('2d').getImageData(0, 0, c.width, c.height);
    var r = jsQR(data.data, c.width, c.height);
    return r ? r.data : null;
  }, { b64: Buffer.from(bytes).toString('base64'), scale: scale, jpeg: jpeg });
}

test('Ergebnis-Karte: tEXt vollständig, QR lesbar, auch als verkleinertes JPEG', async function () {
  var browser = await pw.chromium.launch();
  try {
    var s = await setup(browser);
    await solveA1(s.page);
    await s.page.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
    await s.page.click('#sw-fachwortkasten');
    await s.page.fill('#sw-offen-text', 'Matthias Huber irrt: Nach § 611a BGB zählt die tatsächliche Durchführung. Größe ü.');
    var card = await saveCard(s.page);
    assert.match(card.name, /^akte1_Selin-Testmann_F12S2\.png$/);
    var full = C.unpackFull(C.pngReadText(card.bytes, 'swr12'));
    assert.ok(full && full.ok, 'tEXt fehlt oder Prüfsumme falsch');
    assert.strictEqual(full.result.name, 'Selin Testmann');
    assert.strictEqual(full.result.tasks.a1.p, 8);
    assert.strictEqual(full.result.open.glossar, true);
    assert.ok(full.result.open.text.indexOf('§ 611a BGB') > -1);
    var qr = C.unpackQR(await decodeQR(s.page, card.bytes, 1, false));
    assert.ok(qr, 'QR im Original nicht lesbar');
    assert.strictEqual(qr.tasks.a1.p, 8);
    var small = C.unpackQR(await decodeQR(s.page, card.bytes, 800 / 1080, true));
    assert.ok(small, 'QR nach Verkleinerung auf 800 px und JPEG nicht lesbar');
    assert.strictEqual(small.total, full.result.total);
    assert.deepStrictEqual(s.errs, []);
  } finally { await browser.close(); }
});

test('lange Antwort: tEXt vollständig, QR gekürzt und lesbar', async function () {
  var browser = await pw.chromium.launch();
  try {
    var s = await setup(browser);
    await s.page.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
    var long = new Array(301).join('Arbeitnehmer ');
    await s.page.fill('#sw-offen-text', long);
    var card = await saveCard(s.page);
    var full = C.unpackFull(C.pngReadText(card.bytes, 'swr12'));
    assert.strictEqual(full.result.open.text, long);
    var qr = C.unpackQR(await decodeQR(s.page, card.bytes, 1, false));
    assert.ok(qr && qr.open.truncated === true);
  } finally { await browser.close(); }
});

test('Zeichnung wird gespeichert und als drawn markiert', async function () {
  var browser = await pw.chromium.launch();
  try {
    var s = await setup(browser);
    await s.page.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
    await s.page.click('[data-act="modus"][data-m="zeichnen"]');
    await s.page.evaluate(function () { document.getElementById('sw-zeichenflaeche').scrollIntoView({ block: 'center' }); });
    var box = await s.page.locator('#sw-zeichenflaeche').boundingBox();
    await s.page.mouse.move(box.x + 30, box.y + 30);
    await s.page.mouse.down();
    await s.page.mouse.move(box.x + 200, box.y + 120, { steps: 8 });
    await s.page.mouse.up();
    var card = await saveCard(s.page);
    var full = C.unpackFull(C.pngReadText(card.bytes, 'swr12'));
    assert.strictEqual(full.result.open.drawn, true);
    var saved = await s.page.evaluate(function () { return SW.app.store.get('offen').strokes.length; });
    assert.strictEqual(saved, 1);
  } finally { await browser.close(); }
});
