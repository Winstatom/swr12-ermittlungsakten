/* SwR12 Ermittlungsakten – animierte Erklärsequenzen (SVG, Szenen mit Untertiteln, ohne Ton). */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  var U = SW.util, esc = U.esc;
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* Element: {id, x, y, w, h, label}  (mit w/h: Kasten mit Text, sonst nur Text)
     Szene:   {show:[ids], hide:[ids], hi:[ids], ok:[ids], dim:[ids], stamp:[ids], cap:'Untertitel'}
     Zustände bauen sich Szene für Szene auf; hi/ok/dim/stamp gelten nur in ihrer Szene. */
  function stateAt(def, idx) {
    var vis = {}, i, j, s;
    for (i = 0; i <= idx; i++) {
      s = def.szenen[i];
      for (j = 0; s.show && j < s.show.length; j++) vis[s.show[j]] = true;
      for (j = 0; s.hide && j < s.hide.length; j++) delete vis[s.hide[j]];
    }
    return vis;
  }

  function mount(container, def, titel) {
    var idx = 0, timer = null, playing = false;
    var box = U.el('div', 'sw-card sw-anim');
    box.innerHTML = '<div class="sw-figtitle">' + esc(titel) + '</div>';
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + def.w + ' ' + def.h);
    svg.setAttribute('class', 'sw-anim-stage');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', titel);
    var nodes = {};
    for (var i = 0; i < def.elemente.length; i++) {
      var e = def.elemente[i], g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('class', 'el');
      if (e.w) {
        var r = document.createElementNS(SVGNS, 'rect');
        r.setAttribute('x', e.x); r.setAttribute('y', e.y); r.setAttribute('width', e.w); r.setAttribute('height', e.h); r.setAttribute('rx', 8);
        g.appendChild(r);
      }
      var t = document.createElementNS(SVGNS, 'text');
      t.setAttribute('x', e.w ? e.x + e.w / 2 : e.x);
      t.setAttribute('y', e.w ? e.y + e.h / 2 : e.y);
      if (e.size) t.setAttribute('style', 'font-size:' + e.size + 'px');
      t.textContent = e.label;
      g.appendChild(t);
      svg.appendChild(g);
      nodes[e.id] = g;
    }
    box.appendChild(svg);
    var cap = U.el('p', 'sw-anim-cap');
    cap.setAttribute('aria-live', 'polite');
    box.appendChild(cap);
    var ctrl = U.el('div', 'sw-anim-ctrl sw-noprint',
      '<button type="button" class="sw-iconbtn" data-a="prev" aria-label="Zurück">⏮</button>' +
      '<button type="button" class="sw-btn" data-a="play">▶ Abspielen</button>' +
      '<button type="button" class="sw-iconbtn" data-a="next" aria-label="Weiter">⏭</button><div class="sw-dots"></div>');
    box.appendChild(ctrl);
    var dots = ctrl.querySelector('.sw-dots'), playBtn = ctrl.querySelector('[data-a="play"]');
    for (i = 0; i < def.szenen.length; i++) dots.appendChild(document.createElement('i'));

    function draw() {
      var vis = stateAt(def, idx), s = def.szenen[idx], id;
      for (id in nodes) {
        if (!Object.prototype.hasOwnProperty.call(nodes, id)) continue;
        var n = nodes[id];
        U.setClass(n, 'on', !!vis[id]);
        U.setClass(n, 'hi', !!(s.hi && s.hi.indexOf(id) > -1));
        U.setClass(n, 'ok', !!(s.ok && s.ok.indexOf(id) > -1));
        U.setClass(n, 'dim', !!(s.dim && s.dim.indexOf(id) > -1));
        U.setClass(n, 'stamp', !!(s.stamp && s.stamp.indexOf(id) > -1));
      }
      cap.textContent = (idx + 1) + '/' + def.szenen.length + ' · ' + s.cap;
      var ds = U.qsa(dots, 'i');
      for (var k = 0; k < ds.length; k++) U.setClass(ds[k], 'on', k <= idx);
    }
    function stop() { playing = false; if (timer) clearInterval(timer); timer = null; playBtn.textContent = '▶ Abspielen'; }
    function go(d) { idx = Math.max(0, Math.min(def.szenen.length - 1, idx + d)); draw(); }
    U.on(ctrl, 'click', function (ev) {
      var a = ev.target.getAttribute('data-a');
      if (a === 'prev') { stop(); go(-1); }
      if (a === 'next') { stop(); go(1); }
      if (a === 'play') {
        if (playing) { stop(); return; }
        if (idx === def.szenen.length - 1) { idx = 0; draw(); }
        playing = true; playBtn.textContent = '⏸ Pause';
        timer = setInterval(function () { if (idx >= def.szenen.length - 1) stop(); else go(1); }, def.ms || 5500);
      }
    });
    draw();
    container.appendChild(box);
    return { go: go, stop: stop };
  }

  SW.anim = { mount: mount, stateAt: stateAt, defs: SW.anim ? SW.anim.defs : {} };
})(this);
