/* SwR12 Ermittlungsakten – Auswertungslogik für Ergebnis-Karten (Lehrkraft-Rechner). */
(function (root) {
  'use strict';
  var C = (typeof module !== 'undefined' && module.exports) ? require('./codec.js') : root.SW.codec;

  function trim(s) { return String(s || '').replace(/^\s+|\s+$/g, ''); }
  function key(r) { return [r.akte, trim(r.name).toLowerCase(), trim(r.klasse).toLowerCase()].join('|'); }

  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function str(v) { return v === undefined || v === null ? '' : String(v); }

  /* Karten stammen von Schülergeräten: alle Felder auf erwartete Typen bringen, bevor sie angezeigt werden. */
  function sanitize(r) {
    var out = { v: num(r.v), akte: str(r.akte), name: str(r.name), klasse: str(r.klasse), ts: num(r.ts), total: num(r.total), max: num(r.max), tasks: {}, open: {} };
    var t = r.tasks && typeof r.tasks === 'object' ? r.tasks : {};
    for (var id in t) {
      if (!Object.prototype.hasOwnProperty.call(t, id) || !t[id] || typeof t[id] !== 'object') continue;
      var x = t[id], h = x.hints && x.hints.length ? x.hints : [];
      out.tasks[str(id)] = { p: num(x.p), max: num(x.max), tries: num(x.tries),
        err: Object.prototype.toString.call(x.err) === '[object Array]' ? x.err.map(str) : [],
        hints: [0, 1, 2].map(function (i) { return num(h[i]) > 0 ? 1 : 0; }) };
    }
    var o = r.open || {};
    out.open = { text: str(o.text), drawn: !!o.drawn, glossar: !!o.glossar, truncated: !!o.truncated };
    return out;
  }

  /* bytes: Dateiinhalt; decodeQR(): liefert den QR-Text aus dem Bild oder null (nur aufgerufen, wenn nötig). */
  function readCard(bytes, decodeQR) {
    var txt = C.pngReadText(bytes, 'swr12');
    if (txt) {
      var u = C.unpackFull(txt);
      if (u && u.result && typeof u.result === 'object') return { status: u.ok ? 'voll' : 'geaendert', result: sanitize(u.result) };
    }
    var q = decodeQR ? decodeQR() : null, r = q ? C.unpackQR(q) : null;
    return r ? { status: 'qr', result: sanitize(r) } : { status: 'unlesbar', result: null };
  }

  function merge(list) {
    var best = {}, order = [], dup = [], i, k;
    for (i = 0; i < list.length; i++) {
      var e = list[i];
      if (!e.result) continue;
      k = key(e.result);
      if (!best[k]) { best[k] = e; order.push(k); continue; }
      if (e.result.ts > best[k].result.ts) { dup.push(best[k]); best[k] = e; } else dup.push(e);
    }
    for (i = 0; i < dup.length; i++) dup[i].status = 'doppelt';
    var students = order.map(function (x) { return best[x]; });
    students.sort(function (a, b) { return trim(a.result.name).localeCompare(trim(b.result.name), 'de'); });
    return { students: students, duplicates: dup };
  }

  function taskStats(students, taskIds) {
    var out = {};
    taskIds.forEach(function (id) {
      var s = { n: 0, bearbeitet: 0, voll: 0, punkte: 0, max: 0, quote: 0, hilfen: 0, fehler: {} };
      students.forEach(function (st) {
        var t = st.result.tasks[id];
        if (!t) return;
        s.n++;
        if (t.tries > 0) s.bearbeitet++;
        if (t.tries > 0 && t.p === t.max) s.voll++;
        s.punkte += t.p; s.max += t.max;
        for (var h = 0; h < 3; h++) s.hilfen += t.hints[h] ? 1 : 0;
        (t.err || []).forEach(function (c) { s.fehler[c] = (s.fehler[c] || 0) + 1; });
      });
      s.quote = s.max ? s.punkte / s.max : 0;
      out[id] = s;
    });
    return out;
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    function z(n) { return n < 10 ? '0' + n : '' + n; }
    return z(d.getDate()) + '.' + z(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  }

  function cell(v) {
    var s = String(v === undefined || v === null ? '' : v);
    return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  /* grades: { key: {punkte, kommentar} }, maxOffen: Punkte für die offene Frage */
  function csv(students, taskIds, grades, maxOffen) {
    var head = ['Name', 'Klasse', 'Akte', 'Datum', 'Status'].concat(taskIds).concat(['Punkte Aufgaben', 'Max Aufgaben', 'Hilfen', 'Fachwortkasten', 'Offene Frage', 'Max offen', 'Gesamt', 'Kommentar']);
    var rows = [head.join(';')];
    students.forEach(function (st) {
      var r = st.result, g = grades[key(r)] || {}, hilfen = 0;
      var tcells = taskIds.map(function (id) {
        var t = r.tasks[id];
        if (!t) return '';
        hilfen += t.hints[0] + t.hints[1] + t.hints[2];
        return t.tries > 0 ? t.p : 0;
      });
      var offen = g.punkte === undefined || g.punkte === '' ? '' : Number(g.punkte);
      rows.push([cell(r.name), cell(r.klasse), cell(r.akte), fmtDate(r.ts), st.status].concat(tcells).concat([
        r.total, r.max, hilfen, r.open && r.open.glossar ? 'ja' : 'nein', offen, maxOffen, offen === '' ? r.total : r.total + offen, cell(g.kommentar || '')
      ]).join(';'));
    });
    return '﻿' + rows.join('\r\n');
  }

  var api = { readCard: readCard, sanitize: sanitize, merge: merge, taskStats: taskStats, csv: csv, key: key, fmtDate: fmtDate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.SW = root.SW || {}; root.SW.auswertung = api; }
})(this);
