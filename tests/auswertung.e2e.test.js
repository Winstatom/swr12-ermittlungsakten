var test = require('node:test');
var assert = require('node:assert');
var fs = require('fs');
var os = require('os');
var path = require('path');
var pw = require('./pw.js');
var root = path.join(__dirname, '..');

require('child_process').execFileSync('node', [path.join(root, 'tools/build.js')]);
var tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'swr12-'));

async function makeCard(browser, name, a1Wrong) {
  var ctx = await browser.newContext({ acceptDownloads: true });
  var p = await ctx.newPage();
  await p.goto('file://' + path.join(root, 'lb2/akte1-selin.html'));
  await p.fill('#sw-name', name); await p.fill('#sw-klasse', 'F12S2'); await p.click('#sw-start');
  await p.evaluate(function () { SW.app.showTask('a4'); });
  await p.fill('[data-task="a4"] input[data-key="gesetzAT"]', a1Wrong ? '24' : '20');
  await p.click('[data-task="a4"] .sw-pruefen');
  await p.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
  await p.fill('#sw-offen-text', 'Plädoyer von ' + name);
  var dl = p.waitForEvent('download');
  await p.click('#sw-karte-speichern');
  var file = path.join(tmp, (await dl).suggestedFilename());
  await (await dl).saveAs(file);
  // zusätzlich: JPEG-„Screenshot“ der Karte, verkleinert auf 800 px
  var b64 = fs.readFileSync(file).toString('base64');
  var jpg = await p.evaluate(async function (b) {
    var img = new Image(); img.src = 'data:image/png;base64,' + b; await img.decode();
    var c = document.createElement('canvas'); c.width = 800; c.height = Math.round(img.height * 800 / img.width);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.7).split(',')[1];
  }, b64);
  var jfile = file.replace('.png', '_screenshot.jpg');
  fs.writeFileSync(jfile, Buffer.from(jpg, 'base64'));
  await ctx.close();
  return { png: file, jpg: jfile };
}

test('Auswertung liest Original und Screenshot, zeigt Klassenübersicht und Fehler', async function () {
  var browser = await pw.chromium.launch();
  try {
    var c1 = await makeCard(browser, 'Selin Aydin', true);
    var c2 = await makeCard(browser, 'Jonas Berg', false);
    var ctx = await browser.newContext({ acceptDownloads: true });
    var p = await ctx.newPage();
    var errs = [];
    p.on('pageerror', function (e) { errs.push(e.message); });
    await p.goto('file://' + path.join(root, 'lehrkraft/auswertung.html'));
    await p.setInputFiles('#aw-dateien', [c1.png, c2.jpg]);
    await p.waitForFunction(function () { return document.querySelectorAll('#aw-tabelle tbody tr').length === 2; }, null, { timeout: 15000 });
    var text = await p.textContent('#aw-tabelle');
    assert.ok(text.indexOf('Selin Aydin') > -1 && text.indexOf('Jonas Berg') > -1);
    assert.ok(text.indexOf('vollständig') > -1, 'Status vollständig fehlt');
    assert.ok(text.indexOf('nur QR') > -1, 'Status nur QR fehlt');
    await p.click('[data-tab="aufgaben"]');
    var auf = await p.textContent('#aw-aufgaben');
    assert.ok(auf.indexOf('Werktage (Mo–Sa) mit Arbeitstagen') > -1, 'Fehlertext fehlt');
    await p.click('[data-tab="offen"]');
    await p.fill('[data-grade-punkte="lb2-a1|selin aydin|f12s2"]', '7');
    var dl = p.waitForEvent('download');
    await p.click('#aw-csv');
    var csv = fs.readFileSync(await (await dl).path(), 'utf8');
    assert.ok(/Selin Aydin;F12S2;lb2-a1;[^;]+;voll;.*;7;10;\d+;$/m.test(csv), csv);
    // Neu laden: Ergebnisse und Bewertung bleiben erhalten
    await p.reload();
    await p.waitForFunction(function () { return document.querySelectorAll('#aw-tabelle tbody tr').length === 2; });
    assert.deepStrictEqual(errs, []);
  } finally { await browser.close(); }
});

test('Auswertung trennt Akte 1 und Akte 2 und kennt die Titel', async function () {
  var browser = await pw.chromium.launch();
  try {
    var ctx = await browser.newContext({ acceptDownloads: true });
    var p = await ctx.newPage();
    await p.goto('file://' + path.join(root, 'lb2/akte2-lea.html'));
    await p.fill('#sw-name', 'Lea Test'); await p.fill('#sw-klasse', 'F12S2'); await p.click('#sw-start');
    await p.evaluate(function () { SW.app.showTask('a2b'); });
    await p.fill('[data-task="a2b"] input[data-key="answer"], [data-task="a2b"] input', '4');
    await p.click('[data-task="a2b"] .sw-pruefen');
    await p.evaluate(function () { SW.app.showKap(SW.AKTE.kapitel.length - 1); });
    var dl = p.waitForEvent('download');
    await p.click('#sw-karte-speichern');
    var file = path.join(tmp, (await dl).suggestedFilename());
    await (await dl).saveAs(file);
    assert.match(path.basename(file), /^akte2_Lea-Test_F12S2\.png$/);
    var a = await ctx.newPage();
    await a.goto('file://' + path.join(root, 'lehrkraft/auswertung.html'));
    await a.setInputFiles('#aw-dateien', [file]);
    await a.waitForFunction(function () { return document.querySelector('#aw-akte option[value="lb2-a2"]'); });
    await a.selectOption('#aw-akte', 'lb2-a2');
    var text = await a.textContent('#aw-klasse');
    assert.ok(text.indexOf('Lea Test') > -1 && text.indexOf('Leas fehlende Stunden') > -1, text);
  } finally { await browser.close(); }
});
