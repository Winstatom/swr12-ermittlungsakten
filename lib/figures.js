/* SwR12 Ermittlungsakten – Abbildungen als HTML/CSS (skaliert auf Smartphone, Tablet, Chromebook). */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  var U = SW.util, esc = U.esc;

  function mindmap(d) {
    // 3×3-Raster: Mitte = Zentrum, ringsum acht Äste. Linien als SVG-Overlay (Prozentkoordinaten).
    var pos = [0, 1, 2, 3, 5, 6, 7, 8], cells = [], lines = '', i;
    for (i = 0; i < 9; i++) cells.push('');
    for (i = 0; i < d.aeste.length && i < 8; i++) {
      var a = d.aeste[i], p = pos[i];
      cells[p] = '<div class="sw-mm-node"><b>' + esc(a.t) + '</b>' + esc(a.s) + '</div>';
      lines += '<line x1="50" y1="50" x2="' + ((p % 3) * 33.3 + 16.7) + '" y2="' + (Math.floor(p / 3) * 33.3 + 16.7) + '"/>';
    }
    cells[4] = '<div class="sw-mm-center">' + esc(d.zentrum) + '</div>';
    return '<div class="sw-mindmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + lines + '</svg>' +
      cells.join('') + (d.fuss ? '<div class="sw-mm-foot">' + esc(d.fuss) + '</div>' : '') + '</div>';
  }

  function baum(d) {
    var b = '';
    for (var i = 0; i < d.zweige.length; i++) {
      var z = d.zweige[i];
      b += '<div class="sw-tree-branch"><b>' + esc(z.t) + '</b><span class="klein">' + esc(z.s) + '</span><div class="sw-tree-leaves">' +
        z.blaetter.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div></div>';
    }
    return '<div class="sw-tree"><div class="sw-tree-root">' + esc(d.wurzel) + '</div><div class="sw-tree-branches">' + b + '</div></div>';
  }

  function flow(d) {
    // Je Schritt ein Seitenausgang: „nein →“ (Standard) oder „ja →“ (wenn s.ja gesetzt); der Pfeil nach unten ist der jeweils andere Fall.
    var h = '<div class="sw-flow">';
    for (var i = 0; i < d.schritte.length; i++) {
      var s = d.schritte[i], side = s.ja ? '<div class="sw-flow-no sw-flow-ja">' + esc(s.ja) + '</div>' : (s.nein ? '<div class="sw-flow-no">' + esc(s.nein) + '</div>' : '<div></div>');
      h += '<div class="sw-flow-step"><div class="sw-flow-q">' + esc(s.frage) + '</div>' + side + '</div>' +
        '<div class="sw-flow-arrow">↓ ' + (s.ja ? 'nein' : (s.nein ? 'ja' : 'weiter')) + '</div>';
    }
    h += '<div class="sw-flow-yes sw-flow-end' + (d.neutral ? ' neutral' : '') + '">' + esc(d.ja) + '</div>';
    if (d.hinweis) h += '<p class="klein" style="margin-top:10px">' + esc(d.hinweis) + '</p>';
    return h + '</div>';
  }

  function saeulen(d) {
    var cols = d.saeulen.map(function (s) {
      return '<div class="sw-temple-col"><b>' + esc(s.t) + '</b><em>' + esc(s.f) + '</em><span class="klein">Grenzen:</span><ul>' +
        s.grenzen.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    return '<div class="sw-temple"><div class="sw-temple-roof">' + esc(d.dach) + '</div><div class="sw-temple-cols">' + cols +
      '</div><div class="sw-temple-base">' + esc(d.fundament) + '</div></div>';
  }

  function pyramide(d) {
    var n = d.stufen.length, h = '<div class="sw-pyr">';
    for (var i = 0; i < n; i++) {
      var w = 42 + Math.round((58 * i) / (n - 1));
      h += '<div style="width:' + w + '%"><b>' + (i + 1) + '</b>' + esc(d.stufen[i]) + '</div>';
    }
    return h + '</div>' + (d.pfeil ? '<div class="sw-pyr-note">▲ Rang höher · ' + esc(d.pfeil) + '</div>' : '');
  }

  var RENDER = { mindmap: mindmap, baum: baum, flow: flow, saeulen: saeulen, pyramide: pyramide };

  SW.figures = {
    render: function (art, daten) {
      if (!RENDER[art]) throw new Error('Unbekannte Abbildung: ' + art);
      return RENDER[art](daten);
    }
  };
})(this);
