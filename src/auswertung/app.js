/* SwR12 Ermittlungsakten – Auswertungstool für die Lehrkraft (läuft lokal, nichts verlässt den Rechner). */
(function (root) {
  'use strict';
  var SW = root.SW, U = SW.util, esc = U.esc, AW = SW.auswertung;
  var STATUS = { voll: 'vollständig', qr: 'nur QR', geaendert: 'geändert ⚠', doppelt: 'doppelt', unlesbar: 'nicht lesbar' };
  var store = SW.store.create('swr12.auswertung.v1');
  var cards = store.get('cards') || [];   // [{status, result, file}]
  var grades = store.get('grades') || {}; // key → {punkte, kommentar}
  var images = {};                         // key → Objekt-URL (nur in dieser Sitzung)
  var tab = 'klasse', akteId = null, unreadable = [];

  function taskIdsOf(A) {
    var ids = [];
    A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { if (b.t === 'task') ids.push(b.id); }); });
    return ids;
  }
  function akteInfo(id) {
    var A = SW.AKTEN && SW.AKTEN[id];
    if (A) return { A: A, ids: taskIdsOf(A), titel: 'Akte ' + A.nr + ' · ' + A.titel };
    var ids = {};
    cards.forEach(function (c) { if (c.result && c.result.akte === id) for (var k in c.result.tasks) ids[k] = true; });
    return { A: null, ids: Object.keys(ids), titel: id };
  }
  function persist() { store.set('cards', cards); store.set('grades', grades); }

  /* ---------- Dateien einlesen ---------- */
  function decodeQRFromFile(file, cb) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var found = null, scales = [1, 0.5, 1.5];
      for (var i = 0; i < scales.length && !found; i++) {
        var w = Math.round(img.naturalWidth * scales[i]), h = Math.round(img.naturalHeight * scales[i]);
        if (w < 200 || w > 4000) continue;
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        var g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
        var r = jsQR(g.getImageData(0, 0, w, h).data, w, h);
        if (r) found = r.data;
      }
      cb(found, url);
    };
    img.onerror = function () { cb(null, url); };
    img.src = url;
  }

  function addFiles(files) {
    var list = Array.prototype.slice.call(files), pending = list.length;
    if (!pending) return;
    msg('Lese ' + pending + ' Datei(en) …');
    list.forEach(function (file) {
      var rd = new FileReader();
      rd.onload = function () {
        var bytes = new Uint8Array(rd.result);
        var first = AW.readCard(bytes, null);
        function done(entry, url) {
          if (entry.status === 'unlesbar') unreadable.push(file.name);
          else {
            entry.file = file.name;
            cards.push(entry);
            if (url) images[AW.key(entry.result) + '|' + entry.result.ts] = url;
          }
          if (--pending === 0) finish();
        }
        if (first.status !== 'unlesbar') done(first, URL.createObjectURL(file));
        else decodeQRFromFile(file, function (qr, url) { done(AW.readCard(bytes, function () { return qr; }), url); });
      };
      rd.readAsArrayBuffer(file);
    });
  }

  function finish() {
    // Doppelte endgültig ausfiltern: je Person die neueste Karte behalten
    var m = AW.merge(cards.filter(function (c) { return c.status !== 'doppelt'; }));
    cards = m.students.concat(m.duplicates);
    persist();
    msg(unreadable.length ? 'Nicht lesbar: ' + unreadable.join(', ') + ' – bitte die Original-PNG anfordern.' : '');
    if (!akteId || !akten()[akteId]) akteId = Object.keys(akten())[0] || null;
    render();
  }

  function akten() {
    var a = {};
    cards.forEach(function (c) { if (c.result) a[c.result.akte] = true; });
    return a;
  }

  function students() {
    return cards.filter(function (c) { return c.status !== 'doppelt' && c.result.akte === akteId; });
  }

  /* ---------- Darstellung ---------- */
  function msg(t) { document.getElementById('aw-msg').textContent = t; }

  function render() {
    var sel = document.getElementById('aw-akte'), ids = Object.keys(akten());
    sel.innerHTML = ids.map(function (id) { return '<option value="' + esc(id) + '"' + (id === akteId ? ' selected' : '') + '>' + esc(akteInfo(id).titel) + '</option>'; }).join('');
    U.qsa(document, '[data-tab]').forEach(function (b) { U.setClass(b, 'akt', b.getAttribute('data-tab') === tab); });
    document.getElementById('aw-leer').className = ids.length ? 'sw-hidden' : 'sw-card';
    renderKlasse(); renderAufgaben(); renderOffen();
    U.setClass(document.getElementById('aw-klasse'), 'sw-hidden', tab !== 'klasse');
    U.setClass(document.getElementById('aw-aufgaben'), 'sw-hidden', tab !== 'aufgaben');
    U.setClass(document.getElementById('aw-offen'), 'sw-hidden', tab !== 'offen');
  }

  function maxOffen() { return Number(store.get('maxOffen') || 10); }

  function renderKlasse() {
    var info = akteInfo(akteId), st = students(), h = '';
    h += '<div class="aw-scroll"><table class="sw-table aw-table" id="aw-tabelle"><thead><tr><th>Name</th><th>Klasse</th><th>Abgabe</th><th>Status</th>';
    info.ids.forEach(function (id, i) { h += '<th title="' + esc(info.A ? info.A.tasks[id].titel : id) + '">' + (i + 1) + '</th>'; });
    h += '<th>Σ Aufgaben</th><th>%</th><th>Hilfen</th><th>Fach&shy;wort&shy;kasten</th><th>Offen</th><th>Gesamt</th></tr></thead><tbody>';
    st.forEach(function (s) {
      var r = s.result, k = AW.key(r), g = grades[k] || {}, hilfen = 0;
      h += '<tr><td><button type="button" class="sw-term" data-act="zeige" data-key="' + esc(k) + '">' + esc(r.name) + '</button></td><td>' + esc(r.klasse) + '</td><td>' + esc(AW.fmtDate(r.ts)) + '</td>' +
        '<td><span class="aw-badge ' + s.status + '">' + STATUS[s.status] + '</span></td>';
      info.ids.forEach(function (id) {
        var t = r.tasks[id];
        if (!t) { h += '<td>–</td>'; return; }
        hilfen += t.hints[0] + t.hints[1] + t.hints[2];
        var q = t.max ? t.p / t.max : 0, cls = t.tries === 0 ? 'leer' : (q === 1 ? 'gut' : (q >= 0.5 ? 'mittel' : 'schwach'));
        h += '<td class="aw-p ' + cls + '" title="' + esc((t.err || []).join(', ')) + '">' + (t.tries ? t.p : '–') + '/' + t.max + '</td>';
      });
      var offen = g.punkte === undefined || g.punkte === '' ? null : Number(g.punkte);
      h += '<td><strong>' + r.total + '</strong>/' + r.max + '</td><td>' + Math.round(100 * r.total / (r.max || 1)) + '</td><td>' + hilfen + '</td><td>' + (r.open.glossar ? 'ja' : 'nein') + '</td>' +
        '<td>' + (offen === null ? '<span class="klein">offen</span>' : offen + '/' + maxOffen()) + '</td><td><strong>' + (offen === null ? '–' : (r.total + offen) + '/' + (r.max + maxOffen())) + '</strong></td></tr>';
    });
    h += '</tbody></table></div>';
    var dups = cards.filter(function (c) { return c.status === 'doppelt' && c.result.akte === akteId; });
    if (dups.length) h += '<p class="klein">Ältere Karten, die durch eine neuere ersetzt wurden: ' + dups.map(function (d) { return esc(d.result.name) + ' (' + esc(AW.fmtDate(d.result.ts)) + ')'; }).join(', ') + '</p>';
    if (info.A) h += '<p class="klein">Spalten 1–' + info.ids.length + ': ' + info.ids.map(function (id, i) { return (i + 1) + ' = ' + esc(info.A.tasks[id].titel); }).join(' · ') + '</p>';
    document.getElementById('aw-klasse').innerHTML = h;
  }

  function renderAufgaben() {
    var info = akteInfo(akteId), st = students(), stats = AW.taskStats(st, info.ids), h = '';
    if (!st.length) { document.getElementById('aw-aufgaben').innerHTML = ''; return; }
    info.ids.forEach(function (id, i) {
      var s = stats[id], titel = info.A ? info.A.tasks[id].titel : id, codes = Object.keys(s.fehler).sort(function (a, b) { return s.fehler[b] - s.fehler[a]; });
      h += '<div class="sw-card aw-stat"><div class="sw-task-head"><h3>' + (i + 1) + ' · ' + esc(titel) + '</h3><span class="sw-pts">Ø ' + Math.round(100 * s.quote) + ' %</span></div>' +
        '<div class="aw-balken"><i style="width:' + Math.round(100 * s.quote) + '%"></i></div>' +
        '<p class="klein">Bearbeitet: ' + s.bearbeitet + '/' + s.n + ' · voll gelöst: ' + s.voll + ' · Hilfen geöffnet: ' + s.hilfen + '</p>' +
        (codes.length ? '<ul>' + codes.map(function (c) { return '<li><strong>' + s.fehler[c] + '×</strong> ' + esc(info.A && info.A.fehlertexte[c] ? info.A.fehlertexte[c] : c) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    });
    document.getElementById('aw-aufgaben').innerHTML = h;
  }

  function renderOffen() {
    var info = akteInfo(akteId), st = students(), h = '';
    if (info.A) h += '<div class="sw-card"><h3>Offene Frage</h3><p>' + esc(info.A.offen.frage) + '</p><details open><summary>Erwartungshorizont</summary><ul>' +
      info.A.offen.erwartung.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></details>' +
      '<label class="klein">Höchstpunktzahl offene Frage: <input id="aw-maxoffen" class="sw-num" type="text" inputmode="numeric" value="' + maxOffen() + '"></label></div>';
    st.forEach(function (s) {
      var r = s.result, k = AW.key(r), g = grades[k] || {}, img = images[k + '|' + r.ts];
      h += '<div class="sw-card aw-offen" id="aw-o-' + esc(k).replace(/[^a-z0-9]/gi, '_') + '"><div class="sw-task-head"><h3>' + esc(r.name) + ' <span class="klein">' + esc(r.klasse) + '</span></h3>' +
        '<span class="sw-pts">' + (r.open.glossar ? 'Fachwortkasten genutzt' : 'ohne Fachwortkasten') + '</span></div>' +
        '<div class="aw-antwort">' + (r.open.text ? esc(r.open.text) : '<em>kein getippter Text</em>') + (r.open.truncated ? '<p class="klein">⚠ Nur Anfang lesbar (Screenshot). Vollständiger Text auf der Karte.</p>' : '') + '</div>' +
        (r.open.drawn ? '<p class="klein">✏️ Enthält eine Zeichnung – siehe Karte.</p>' : '') +
        (img ? '<details><summary>Karte ansehen</summary><img src="' + img + '" alt="Ergebnis-Karte von ' + esc(r.name) + '" style="width:100%;max-width:640px;border:1px solid var(--line)"></details>' : '') +
        '<div class="aw-grade"><label>Punkte <input class="sw-num" type="text" inputmode="numeric" data-grade-punkte="' + esc(k) + '" value="' + esc(g.punkte === undefined ? '' : g.punkte) + '"></label>' +
        '<label style="flex:1">Kommentar <textarea data-grade-kommentar="' + esc(k) + '" rows="2">' + esc(g.kommentar || '') + '</textarea></label></div></div>';
    });
    document.getElementById('aw-offen').innerHTML = h;
  }

  function download(name, mime, data) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: mime }));
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1500);
  }

  /* ---------- Ereignisse ---------- */
  var input = document.getElementById('aw-dateien'), zone = document.getElementById('aw-zone');
  U.on(input, 'change', function () { addFiles(input.files); input.value = ''; });
  U.on(zone, 'dragover', function (e) { e.preventDefault(); U.setClass(zone, 'over', true); });
  U.on(zone, 'dragleave', function () { U.setClass(zone, 'over', false); });
  U.on(zone, 'drop', function (e) { e.preventDefault(); U.setClass(zone, 'over', false); addFiles(e.dataTransfer.files); });
  U.on(document.getElementById('aw-akte'), 'change', function (e) { akteId = e.target.value; render(); });
  U.on(document.body, 'input', function (e) {
    var k = e.target.getAttribute('data-grade-punkte'), kk = e.target.getAttribute('data-grade-kommentar');
    if (k !== null) { grades[k] = grades[k] || {}; grades[k].punkte = e.target.value.replace(',', '.'); persist(); renderKlasse(); }
    if (kk !== null) { grades[kk] = grades[kk] || {}; grades[kk].kommentar = e.target.value; persist(); }
    if (e.target.id === 'aw-maxoffen') { store.set('maxOffen', Number(e.target.value) || 10); renderKlasse(); }
  });
  U.delegate(document.body, 'click', {
    tab: function (n) { tab = n.getAttribute('data-tab'); render(); },
    zeige: function (n) {
      tab = 'offen'; render();
      var el = document.getElementById('aw-o-' + n.getAttribute('data-key').replace(/[^a-z0-9]/gi, '_'));
      if (el && el.scrollIntoView) el.scrollIntoView();
    },
    csv: function () {
      var info = akteInfo(akteId);
      download('auswertung_' + (akteId || 'akte') + '.csv', 'text/csv;charset=utf-8', AW.csv(students(), info.ids, grades, maxOffen()));
    },
    sichern: function () { download('auswertung_sicherung.json', 'application/json', store.exportJSON()); },
    leeren: function () {
      if (!root.confirm('Alle eingelesenen Karten und Bewertungen auf diesem Rechner löschen?')) return;
      cards = []; grades = {}; images = {}; persist(); akteId = null; render();
    }
  });
  var imp = document.getElementById('aw-import');
  U.on(imp, 'change', function () {
    var f = imp.files && imp.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      if (store.importJSON(String(rd.result))) { cards = store.get('cards') || []; grades = store.get('grades') || {}; akteId = Object.keys(akten())[0] || null; render(); msg('Sicherung geladen.'); }
      else msg('Diese Datei ist keine Sicherung des Auswertungstools.');
    };
    rd.readAsText(f);
  });

  akteId = Object.keys(akten())[0] || null;
  if (!store.available) msg('Achtung: Dieser Browser speichert nichts dauerhaft. Exportiere die CSV, bevor du das Fenster schließt.');
  render();
})(this);
