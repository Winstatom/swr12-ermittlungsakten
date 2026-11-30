/* SwR12 Ermittlungsakten – Schlussplädoyer (offene Frage, Tippen/Zeichnen) und Ergebnis-Karte (PNG mit tEXt + QR). */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  var U = SW.util, esc = U.esc;
  var CW = 1000, CH = 620; // logische Größe der Zeichenfläche
  var FARBEN = { schwarz: '#1f1c18', rot: '#a8231b', blau: '#1e4f8a' };

  function trim(s) { return String(s || '').replace(/^\s+|\s+$/g, ''); }

  function buildResult(A, store, app) {
    var prof = store.get('profil') || {}, offen = store.get('offen') || {}, tasks = {}, total = 0, max = 0;
    for (var i = 0; i < app.taskIds.length; i++) {
      var id = app.taskIds[i], t = app.getT(id), p = t.tries > 0 ? t.p : 0;
      tasks[id] = { p: p, max: t.max, err: t.tries > 0 ? (t.err || []) : [], tries: t.tries, hints: t.hints.slice(0, 3) };
      total += p; max += t.max;
    }
    return {
      v: 1, akte: A.id, name: prof.name || '', klasse: prof.klasse || '', ts: Date.now(), tasks: tasks,
      open: { text: offen.text || '', drawn: !!(offen.strokes && offen.strokes.length), glossar: !!offen.glossar },
      total: total, max: max
    };
  }

  /* ---------- Zeichnen ---------- */
  function drawStrokes(ctx, strokes, scale) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (var i = 0; i < strokes.length; i++) {
      var s = strokes[i], pts = s.pts;
      if (!pts.length) continue;
      ctx.globalCompositeOperation = s.c === 'radierer' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = FARBEN[s.c] || FARBEN.schwarz;
      ctx.lineWidth = (s.c === 'radierer' ? 28 : s.w || 4) * scale;
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * scale, pts[0][1] * scale);
      for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0] * scale, pts[j][1] * scale);
      if (pts.length === 1) ctx.lineTo(pts[0][0] * scale + 0.1, pts[0][1] * scale);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function strokesCanvas(strokes) {
    var c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    drawStrokes(c.getContext('2d'), strokes, 1);
    return c;
  }

  /* ---------- Karte ---------- */
  function wrap(ctx, text, width) {
    var out = [], paras = String(text).split(/\n/);
    for (var p = 0; p < paras.length; p++) {
      var words = paras[p].split(/\s+/), line = '';
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        while (ctx.measureText(w).width > width && w.length > 1) { // überlange Wörter hart umbrechen
          var cut = w.length - 1;
          while (cut > 1 && ctx.measureText(w.substring(0, cut)).width > width) cut--;
          if (line) { out.push(line); line = ''; }
          out.push(w.substring(0, cut)); w = w.substring(cut);
        }
        var test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > width && line) { out.push(line); line = w; } else line = test;
      }
      out.push(line);
    }
    return out;
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    function z(n) { return n < 10 ? '0' + n : '' + n; }
    return z(d.getDate()) + '.' + z(d.getMonth() + 1) + '.' + d.getFullYear() + ', ' + z(d.getHours()) + ':' + z(d.getMinutes()) + ' Uhr';
  }

  function renderCard(A, result, strokes) {
    var W = 1080, PAD = 48, MONO = '"Courier New", Courier, monospace', SANS = 'Helvetica, Arial, sans-serif';
    var scratch = document.createElement('canvas').getContext('2d');
    scratch.font = '24px ' + SANS;
    var ansLines = result.open.text ? wrap(scratch, result.open.text, W - 2 * PAD - 24) : [];
    scratch.font = 'italic 21px ' + SANS;
    var qLines = wrap(scratch, A.offen.frage, W - 2 * PAD);
    var ids = Object.keys(result.tasks);
    var qr = qrcode(0, 'M');
    qr.addData(SW.codec.packQR(result));
    qr.make();
    var n = qr.getModuleCount(), cell = Math.max(4, Math.floor(300 / (n + 8))), qrSize = cell * (n + 8);

    var y = 0, H = 0;
    H += 130 + 120;                 // Kopf + Personenblock
    H += 50 + ids.length * 46 + 30; // Aufgaben
    H += 60 + qLines.length * 29 + 20;
    H += Math.max(1, ansLines.length) * 34 + 40;
    if (result.open.drawn) H += Math.round((W - 2 * PAD) * CH / CW) + 30;
    H += qrSize + 60;

    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.textBaseline = 'alphabetic';

    // Kopf
    g.fillStyle = '#1f1c18'; g.fillRect(0, 0, W, 120);
    g.fillStyle = '#a8231b'; g.fillRect(0, 0, 14, 120);
    g.fillStyle = '#ffffff'; g.font = 'bold 36px ' + MONO;
    g.fillText(('Akte ' + A.nr + ' · ' + A.titel).toUpperCase(), PAD, 62);
    g.font = '20px ' + MONO; g.fillStyle = '#d8d2c8';
    g.fillText('ERGEBNIS-KARTE · SwR 12 · ' + A.stunde, PAD, 96);
    y = 130;

    // Person und Gesamtpunkte
    g.fillStyle = '#1f1c18'; g.font = 'bold 34px ' + SANS;
    g.fillText(result.name || '(ohne Name)', PAD, y + 44);
    g.font = '22px ' + SANS; g.fillStyle = '#5a5249';
    g.fillText('Klasse ' + (result.klasse || '–') + ' · ' + fmtDate(result.ts), PAD, y + 80);
    g.textAlign = 'right'; g.fillStyle = '#a8231b'; g.font = 'bold 56px ' + MONO;
    g.fillText(result.total + '/' + result.max, W - PAD, y + 56);
    g.font = '18px ' + SANS; g.fillStyle = '#5a5249';
    g.fillText('Punkte (erster Versuch)', W - PAD, y + 84);
    g.textAlign = 'left';
    y += 120;

    // Aufgaben
    g.strokeStyle = '#d6cdbf'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(PAD, y); g.lineTo(W - PAD, y); g.stroke();
    g.font = 'bold 18px ' + MONO; g.fillStyle = '#5a5249';
    g.fillText('ERMITTLUNGSSCHRITT', PAD, y + 32); g.fillText('HILFEN', W - PAD - 300, y + 32);
    g.textAlign = 'right'; g.fillText('PUNKTE', W - PAD, y + 32); g.textAlign = 'left';
    y += 50;
    var hintCol = ['#22703a', '#9a6a00', '#a8231b'];
    for (var i = 0; i < ids.length; i++) {
      var t = result.tasks[ids[i]], tk = A.tasks[ids[i]];
      if (i % 2 === 0) { g.fillStyle = '#f6f2ea'; g.fillRect(PAD - 8, y, W - 2 * PAD + 16, 46); }
      g.fillStyle = '#1f1c18'; g.font = '21px ' + SANS;
      var title = tk.titel, maxW = W - 2 * PAD - 330;
      while (g.measureText(title).width > maxW && title.length > 4) title = title.substring(0, title.length - 2);
      if (title !== tk.titel) title += '…';
      g.fillText(title, PAD, y + 31);
      for (var h = 0; h < 3; h++) {
        g.beginPath(); g.arc(W - PAD - 290 + h * 30, y + 23, 10, 0, Math.PI * 2);
        g.strokeStyle = hintCol[h]; g.lineWidth = 2.5; g.stroke();
        if (t.hints[h]) { g.fillStyle = hintCol[h]; g.fill(); }
      }
      g.textAlign = 'right'; g.font = 'bold 22px ' + MONO;
      g.fillStyle = t.tries ? (t.p === t.max ? '#22703a' : '#1f1c18') : '#9b9286';
      g.fillText(t.tries ? t.p + '/' + t.max : '–/' + t.max, W - PAD, y + 31);
      g.textAlign = 'left';
      y += 46;
    }
    y += 30;

    // Offene Frage
    g.fillStyle = '#1f1c18'; g.font = 'bold 26px ' + MONO;
    g.fillText('SCHLUSSPLÄDOYER', PAD, y + 30);
    g.font = '18px ' + SANS; g.fillStyle = result.open.glossar ? '#9a6a00' : '#5a5249';
    g.textAlign = 'right'; g.fillText('Fachwortkasten genutzt: ' + (result.open.glossar ? 'ja' : 'nein'), W - PAD, y + 30); g.textAlign = 'left';
    y += 60;
    g.font = 'italic 21px ' + SANS; g.fillStyle = '#5a5249';
    for (i = 0; i < qLines.length; i++) { g.fillText(qLines[i], PAD, y); y += 29; }
    y += 20;
    g.fillStyle = '#a8231b'; g.fillRect(PAD, y - 24, 5, Math.max(1, ansLines.length) * 34);
    g.font = '24px ' + SANS; g.fillStyle = '#1f1c18';
    if (!ansLines.length) { g.fillStyle = '#9b9286'; g.fillText(result.open.drawn ? '(Antwort als Zeichnung, siehe unten)' : '(keine Antwort getippt)', PAD + 24, y); y += 34; }
    for (i = 0; i < ansLines.length; i++) { g.fillText(ansLines[i], PAD + 24, y); y += 34; }
    y += 40;
    if (result.open.drawn) {
      var dw = W - 2 * PAD, dh = Math.round(dw * CH / CW);
      g.strokeStyle = '#d6cdbf'; g.lineWidth = 2; g.strokeRect(PAD, y - 20, dw, dh);
      g.drawImage(strokesCanvas(strokes || []), PAD, y - 20, dw, dh);
      y += dh + 30;
    }

    // QR-Code und Hinweis
    var qx = W - PAD - qrSize, qy = H - qrSize - 30;
    g.fillStyle = '#ffffff'; g.fillRect(qx, qy, qrSize, qrSize);
    g.fillStyle = '#000000';
    for (var r = 0; r < n; r++) for (var cc = 0; cc < n; cc++) if (qr.isDark(r, cc)) g.fillRect(qx + (cc + 4) * cell, qy + (r + 4) * cell, cell, cell);
    g.fillStyle = '#1f1c18'; g.font = 'bold 22px ' + SANS;
    g.fillText('Bitte diese Datei schicken –', PAD, qy + 60);
    g.fillText('keinen Screenshot.', PAD, qy + 90);
    g.font = '18px ' + SANS; g.fillStyle = '#5a5249';
    g.fillText('Der QR-Code enthält deine Punkte für die', PAD, qy + 140);
    g.fillText('Auswertung durch deine Lehrkraft.', PAD, qy + 164);
    g.font = '16px ' + MONO;
    g.fillText('Prüfcode ' + SW.codec.checksum(result), PAD, qy + 210);
    g.fillText(A.fiktiv.length > 60 ? 'Alle Namen im Fall sind frei erfunden.' : A.fiktiv, PAD, qy + 236);
    return c;
  }

  function cardBytes(canvas, result) {
    var b64 = canvas.toDataURL('image/png').split(',')[1], bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return SW.codec.pngInsertText(bytes, 'swr12', SW.codec.packFull(result));
  }

  function fileName(A, result) {
    function clean(s) { return trim(s).replace(/[^A-Za-z0-9äöüÄÖÜß]+/g, '-').replace(/^-+|-+$/g, '') || 'ohne-Name'; }
    return 'akte' + A.nr + '_' + clean(result.name) + '_' + clean(result.klasse || 'Klasse') + '.png';
  }

  /* ---------- Oberfläche ---------- */
  function mount(w, A, store, app) {
    var offen = store.get('offen') || { text: '', strokes: [], glossar: false, modus: 'tippen' };
    offen.strokes = offen.strokes || [];
    function save() { store.set('offen', offen); }

    w.innerHTML =
      '<div class="sw-beweis"><span class="sw-tag">Letztes Beweisstück</span><p>' + A.offen.szenario + '</p></div>' +
      '<div class="sw-card" style="margin-top:18px"><h3>' + esc(A.offen.titel) + '</h3><p><strong>' + esc(A.offen.frage) + '</strong></p>' +
      '<div class="sw-actions"><button type="button" class="sw-btn sek" id="sw-fachwortkasten" data-act="fachwort">🧰 Fachwortkasten einblenden</button></div>' +
      '<div id="sw-fachwoerter" class="sw-hinweis' + (offen.glossar ? '' : ' sw-hidden') + '" style="margin-top:10px"><strong>Fachwortkasten:</strong> ' +
      A.offen.fachwoerter.map(function (f) { return '<span class="sw-chip">' + esc(f) + '</span>'; }).join(' ') + '</div>' +
      '<div class="sw-actions" role="tablist"><button type="button" class="sw-btn sek" data-act="modus" data-m="tippen">⌨️ Tippen</button><button type="button" class="sw-btn sek" data-act="modus" data-m="zeichnen">✏️ Zeichnen</button></div>' +
      '<div id="sw-modus-tippen"><textarea id="sw-offen-text" rows="12" style="width:100%;min-height:260px;margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--paper-2)" placeholder="Euer Plädoyer: Behauptung – Begründung – Folgerung …">' + esc(offen.text) + '</textarea><p class="klein" id="sw-zeichen"></p></div>' +
      '<div id="sw-modus-zeichnen" class="sw-hidden"><div class="sw-actions sw-noprint">' +
      '<button type="button" class="sw-iconbtn" data-act="farbe" data-c="schwarz" aria-label="Schwarz">⚫</button><button type="button" class="sw-iconbtn" data-act="farbe" data-c="rot" aria-label="Rot">🔴</button>' +
      '<button type="button" class="sw-iconbtn" data-act="farbe" data-c="blau" aria-label="Blau">🔵</button><button type="button" class="sw-iconbtn" data-act="farbe" data-c="radierer" aria-label="Radierer">🧽</button>' +
      '<button type="button" class="sw-iconbtn" data-act="rueck" aria-label="Rückgängig">↶</button><button type="button" class="sw-iconbtn" data-act="leeren" aria-label="Alles löschen">🗑</button><span class="klein" id="sw-farbe-info">Stift: schwarz</span></div>' +
      '<canvas id="sw-zeichenflaeche" width="' + CW + '" height="' + CH + '" style="width:100%;height:auto;background:#fff;border:2px solid var(--line);border-radius:8px;touch-action:none;margin-top:8px"></canvas>' +
      '<p class="klein">Zeichne mit Finger, Stift oder Maus – z. B. eine Mindmap oder ein Schema. Text und Zeichnung kommen beide auf deine Karte.</p></div></div>' +
      '<div class="sw-card" style="margin-top:18px"><h3>Deine Ergebnis-Karte</h3><div id="sw-bilanz"></div>' +
      '<div class="sw-actions"><button type="button" class="sw-btn" id="sw-karte-speichern" data-act="karte">💾 Ergebnis-Karte speichern (PNG)</button>' +
      '<button type="button" class="sw-btn sek" data-act="karte-drucken">🖨 Drucken / PDF</button></div>' +
      '<p class="klein">Schicke deiner Lehrkraft die gespeicherte <strong>PNG-Datei</strong> (z. B. über mebis oder per Mail) – keinen Screenshot. Auf dem iPad findest du sie danach in der App „Dateien“ unter „Downloads“.</p>' +
      '<img id="sw-karte-vorschau" class="sw-hidden" alt="Vorschau deiner Ergebnis-Karte" style="width:100%;border:1px solid var(--line);border-radius:8px;margin-top:10px"></div>';

    var ta = w.querySelector('#sw-offen-text'), cv = w.querySelector('#sw-zeichenflaeche'), ctx = cv.getContext && cv.getContext('2d');
    var farbe = 'schwarz', drawing = null;

    function zeichen() { w.querySelector('#sw-zeichen').textContent = (offen.text || '').length + ' Zeichen · wird automatisch gespeichert'; }
    function bilanz() {
      var s = app.stats(), offenCount = s.total - s.tried;
      w.querySelector('#sw-bilanz').innerHTML = '<p>Stand: <strong>' + s.p + ' von ' + s.max + ' Punkten</strong> aus ' + s.tried + ' von ' + s.total + ' Ermittlungsschritten.</p>' +
        (offenCount ? '<div class="sw-warn">Noch ' + offenCount + ' Ermittlungsschritte sind nicht geprüft. Sie zählen auf der Karte mit 0 Punkten.</div>' : '') +
        (!trim(offen.text) && !offen.strokes.length ? '<div class="sw-warn">Dein Schlussplädoyer ist noch leer.</div>' : '');
    }
    function redraw() { if (!ctx) return; ctx.clearRect(0, 0, CW, CH); drawStrokes(ctx, offen.strokes, 1); }
    function modus(m) {
      offen.modus = m; save();
      U.setClass(w.querySelector('#sw-modus-tippen'), 'sw-hidden', m !== 'tippen');
      U.setClass(w.querySelector('#sw-modus-zeichnen'), 'sw-hidden', m !== 'zeichnen');
      U.qsa(w, '[data-act="modus"]').forEach(function (b) { U.setClass(b, 'sel', b.getAttribute('data-m') === m); b.setAttribute('aria-selected', b.getAttribute('data-m') === m ? 'true' : 'false'); });
      if (m === 'zeichnen') redraw();
    }

    U.on(ta, 'input', function () { offen.text = ta.value; save(); zeichen(); bilanz(); });

    function pos(e) {
      var r = cv.getBoundingClientRect(), p = e.touches && e.touches.length ? e.touches[0] : e;
      return [Math.round((p.clientX - r.left) * CW / r.width), Math.round((p.clientY - r.top) * CH / r.height)];
    }
    function start(e) { if (e.preventDefault) e.preventDefault(); drawing = { c: farbe, w: 4, pts: [pos(e)] }; offen.strokes.push(drawing); redraw(); }
    function move(e) { if (!drawing) return; if (e.preventDefault) e.preventDefault(); drawing.pts.push(pos(e)); redraw(); }
    function end() { if (!drawing) return; drawing = null; save(); bilanz(); }
    if (root.PointerEvent) {
      U.on(cv, 'pointerdown', function (e) { if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* egal */ } } start(e); });
      U.on(cv, 'pointermove', move); U.on(cv, 'pointerup', end); U.on(cv, 'pointercancel', end);
    } else {
      U.on(cv, 'touchstart', start); U.on(cv, 'touchmove', move); U.on(cv, 'touchend', end);
      U.on(cv, 'mousedown', start); U.on(cv, 'mousemove', move); U.on(root, 'mouseup', end);
    }

    function karte() {
      var result = buildResult(A, store, app);
      var canvas = renderCard(A, result, offen.strokes);
      var bytes = cardBytes(canvas, result);
      var blob = new Blob([bytes], { type: 'image/png' });
      var img = w.querySelector('#sw-karte-vorschau');
      if (img.src && img.src.indexOf('blob:') === 0) URL.revokeObjectURL(img.src);
      img.src = URL.createObjectURL(blob);
      img.className = '';
      return { result: result, bytes: bytes };
    }
    app.karte = karte;

    U.delegate(w, 'click', {
      fachwort: function () { offen.glossar = true; save(); U.setClass(w.querySelector('#sw-fachwoerter'), 'sw-hidden', false); },
      modus: function (n) { modus(n.getAttribute('data-m')); },
      farbe: function (n) { farbe = n.getAttribute('data-c'); w.querySelector('#sw-farbe-info').textContent = farbe === 'radierer' ? 'Radierer' : 'Stift: ' + farbe; },
      rueck: function () { offen.strokes.pop(); save(); redraw(); bilanz(); },
      leeren: function () { if (root.confirm && !root.confirm('Zeichnung wirklich löschen?')) return; offen.strokes = []; save(); redraw(); bilanz(); },
      karte: function () { var k = karte(); app.download(fileName(A, k.result), 'image/png', k.bytes); },
      'karte-drucken': function () {
        karte();
        document.body.setAttribute('data-print', 'karte');
        U.on(root, 'afterprint', function () { document.body.removeAttribute('data-print'); });
        setTimeout(function () { root.print(); }, 300);
      }
    });

    app.onChange(bilanz);
    modus(offen.modus || 'tippen');
    zeichen();
    bilanz();
  }

  SW.finale = { mount: mount, buildResult: buildResult, renderCard: renderCard, cardBytes: cardBytes, fileName: fileName };
})(this);
