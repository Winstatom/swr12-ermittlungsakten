/* SwR12 Ermittlungsakten – Codec für die Ergebnis-Karte (ES5).
   - Vollständige Daten als PNG-tEXt-Chunk (Schlüssel "swr12")
   - Kompakte Daten als QR-Text (nur ASCII, damit jeder QR-Leser sie gleich liest) */
(function (root) {
  'use strict';

  var CRC_TABLE = null;
  function crcTable() {
    if (CRC_TABLE) return CRC_TABLE;
    CRC_TABLE = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      CRC_TABLE[n] = c >>> 0;
    }
    return CRC_TABLE;
  }

  function crc32(bytes) {
    var t = crcTable(), c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) c = t[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function asciiBytes(s) {
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xFF;
    return out;
  }
  function bytesAscii(b, from, to) {
    var s = '';
    for (var i = from; i < to; i++) s += String.fromCharCode(b[i]);
    return s;
  }
  function u32(b, i) { return ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0; }
  function putU32(b, i, v) { b[i] = (v >>> 24) & 255; b[i + 1] = (v >>> 16) & 255; b[i + 2] = (v >>> 8) & 255; b[i + 3] = v & 255; }

  /* Fügt vor IEND einen tEXt-Chunk ein. text muss ASCII sein (packFull liefert das). */
  function pngInsertText(png, key, text) {
    var data = asciiBytes(key + '\u0000' + text);
    var chunk = new Uint8Array(12 + data.length);
    putU32(chunk, 0, data.length);
    chunk.set(asciiBytes('tEXt'), 4);
    chunk.set(data, 8);
    putU32(chunk, 8 + data.length, crc32(chunk.subarray(4, 8 + data.length)));
    var iend = png.length - 12;
    var out = new Uint8Array(png.length + chunk.length);
    out.set(png.subarray(0, iend), 0);
    out.set(chunk, iend);
    out.set(png.subarray(iend), iend + chunk.length);
    return out;
  }

  function pngReadText(png, key) {
    if (!png || png.length < 8 || png[0] !== 137 || png[1] !== 80) return null;
    var i = 8;
    while (i + 8 <= png.length) {
      var len = u32(png, i), type = bytesAscii(png, i + 4, i + 8);
      if (type === 'tEXt') {
        var s = bytesAscii(png, i + 8, i + 8 + len), z = s.indexOf('\u0000');
        if (z > -1 && s.substring(0, z) === key) return s.substring(z + 1);
      }
      if (type === 'IEND') break;
      i += 12 + len;
    }
    return null;
  }

  function canonical(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Object.prototype.toString.call(v) === '[object Array]') {
      var a = [];
      for (var i = 0; i < v.length; i++) a.push(canonical(v[i]));
      return '[' + a.join(',') + ']';
    }
    var keys = [], k;
    for (k in v) if (Object.prototype.hasOwnProperty.call(v, k) && v[k] !== undefined) keys.push(k);
    keys.sort();
    var parts = [];
    for (var j = 0; j < keys.length; j++) parts.push(JSON.stringify(keys[j]) + ':' + canonical(v[keys[j]]));
    return '{' + parts.join(',') + '}';
  }

  /* FNV-1a 32 Bit über das kanonische JSON. Erkennt nachträgliche Änderungen, ist aber kein Schutz gegen gezielte Manipulation. */
  function checksum(obj) {
    var s = unescape(encodeURIComponent('swr12|' + canonical(obj))), h = 0x811C9DC5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    var hex = h.toString(16);
    while (hex.length < 8) hex = '0' + hex;
    return hex;
  }

  function packFull(result) {
    return 'SWF1.' + checksum(result) + '.' + encodeURIComponent(JSON.stringify(result));
  }

  function unpackFull(s) {
    if (typeof s !== 'string') return null;
    var m = /^SWF1\.([0-9a-f]{8})\.(.*)$/.exec(s);
    if (!m) return null;
    var result;
    try { result = JSON.parse(decodeURIComponent(m[2])); } catch (e) { return null; }
    return { result: result, ok: checksum(result) === m[1] };
  }

  var enc = encodeURIComponent;

  /* Kompaktformat (eine Zeile, nur ASCII):
     SW1|akte|name|klasse|ts36|total|max|aufgaben|flags|text
     aufgaben: id:p:max:tries:hhh:fehler+fehler , ...   flags: glossar drawn gekürzt (0/1) */
  function packQR(result, maxLen) {
    maxLen = maxLen || 700;
    var tasks = [], id, t;
    for (id in result.tasks) {
      if (!Object.prototype.hasOwnProperty.call(result.tasks, id)) continue;
      t = result.tasks[id];
      tasks.push([enc(id), t.p, t.max, t.tries || 0, (t.hints || [0, 0, 0]).join(''), (t.err || []).map(enc).join('+')].join(':'));
    }
    var open = result.open || {};
    var head = ['SW1', enc(result.akte), enc(result.name || ''), enc(result.klasse || ''), Number(result.ts).toString(36),
      result.total, result.max, tasks.join(',')].join('|');
    var text = open.text || '', cut = false, encText = enc(text);
    var budget = maxLen - head.length - 5;
    if (encText.length > budget) {
      cut = true;
      var lo = 0, hi = text.length;
      while (lo < hi) {
        var mid = Math.ceil((lo + hi) / 2);
        if (enc(text.substring(0, mid)).length <= budget) lo = mid; else hi = mid - 1;
      }
      if (lo > 0 && /[\uD800-\uDBFF]/.test(text.charAt(lo - 1))) lo--;
      encText = budget > 0 ? enc(text.substring(0, lo)) : '';
    }
    var flags = (open.glossar ? '1' : '0') + (open.drawn ? '1' : '0') + (cut ? '1' : '0');
    return head + '|' + flags + '|' + encText;
  }

  function unpackQR(s) {
    if (typeof s !== 'string' || s.indexOf('SW1|') !== 0) return null;
    var f = s.split('|');
    if (f.length < 10) return null;
    var dec = decodeURIComponent;
    try {
      var tasks = {};
      if (f[7]) {
        var list = f[7].split(',');
        for (var i = 0; i < list.length; i++) {
          var p = list[i].split(':');
          tasks[dec(p[0])] = {
            p: Number(p[1]), max: Number(p[2]), err: p[5] ? p[5].split('+').map(dec) : [],
            tries: Number(p[3]), hints: [Number(p[4].charAt(0)), Number(p[4].charAt(1)), Number(p[4].charAt(2))]
          };
        }
      }
      return {
        v: 1, akte: dec(f[1]), name: dec(f[2]), klasse: dec(f[3]), ts: parseInt(f[4], 36),
        total: Number(f[5]), max: Number(f[6]), tasks: tasks,
        open: { text: dec(f.slice(9).join('|')), glossar: f[8].charAt(0) === '1', drawn: f[8].charAt(1) === '1', truncated: f[8].charAt(2) === '1' }
      };
    } catch (e) { return null; }
  }

  var api = {
    crc32: crc32, pngInsertText: pngInsertText, pngReadText: pngReadText, checksum: checksum,
    packFull: packFull, unpackFull: unpackFull, packQR: packQR, unpackQR: unpackQR
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.SW = root.SW || {}; root.SW.codec = api; }
})(this);
