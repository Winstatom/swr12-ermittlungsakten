/* SwR12 Ermittlungsakten – Oberfläche einer Akte (ES5, iOS-Safari-sicher, ohne Drag-and-Drop). */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  var U = SW.util, esc = U.esc, terms = U.terms;
  var LOB = ['Stark!', 'Volltreffer!', 'Sauber ermittelt!', 'Bingo!', 'Messerscharf!'];
  var HILFE_KLASSE = ['g', 'y', 'r'], HILFE_NAME = ['Tipp', 'Fachbegriffe erklärt', 'Weg zur Lösung'];

  function mount(rootEl, A, store) {
    var app = { A: A, store: store, root: rootEl, listeners: [] };
    SW.app = app;
    var taskIds = [];
    A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { if (b.t === 'task') taskIds.push(b.id); }); });
    app.taskIds = taskIds;

    try { var th = store.get('theme'); if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) { /* egal */ }

    /* ---------- Zustand ---------- */
    function allTasks() { return store.get('tasks') || {}; }
    function getT(id) {
      var t = allTasks()[id];
      return t || { p: 0, max: SW.scoring.evaluate(A.tasks[id], SW.scoring.solutionOf(A.tasks[id])).max, err: [], tries: 0, hints: [0, 0, 0], answer: null, done: false };
    }
    function putT(id, t) { var all = allTasks(); all[id] = t; store.set('tasks', all); changed(); }
    function changed() { for (var i = 0; i < app.listeners.length; i++) app.listeners[i](); }
    app.onChange = function (fn) { app.listeners.push(fn); };
    app.getT = getT;

    function stats() {
      var p = 0, max = 0, done = 0, tried = 0;
      for (var i = 0; i < taskIds.length; i++) {
        var t = getT(taskIds[i]);
        max += t.max;
        if (t.tries > 0) { p += t.p; tried++; }
        if (t.done) done++;
      }
      return { p: p, max: max, done: done, tried: tried, total: taskIds.length };
    }
    app.stats = stats;

    /* ---------- Gerüst ---------- */
    var warn = store.available ? '' : '<div class="sw-warn"><strong>Achtung:</strong> Dein Browser erlaubt hier keine Speicherung. Dein Fortschritt wird nicht gespeichert – arbeite die Akte in einem Zug durch und speichere am Ende unbedingt deine Ergebnis-Karte.</div>';
    var ICONS = ['📨', '🗂️', '🔍', '✍️', '📅', '📰', '💬', '🔓', '⚖️'];

    rootEl.innerHTML =
      '<header class="sw-top"><div class="sw-top-in">' +
      '<button type="button" class="sw-iconbtn sw-hidden" id="sw-close" data-act="pfad" aria-label="Zurück zum Lernpfad">✕</button>' +
      '<div class="sw-top-title" id="sw-top-title">Akte ' + A.nr + ' · ' + esc(A.titel) + '</div>' +
      '<div class="sw-steps sw-hidden" id="sw-steps" aria-hidden="true"><i id="sw-steps-bar"></i></div>' +
      '<span class="sw-stat serie" id="sw-serie" title="Serie: im ersten Versuch richtig">🔥 0</span>' +
      '<span class="sw-stat punkte" id="sw-fortschritt" title="Punkte">⭐ 0</span>' +
      '<button type="button" class="sw-iconbtn" data-act="merkzettel" aria-label="Merkzettel Fachbegriffe">📎</button>' +
      '<button type="button" class="sw-iconbtn" data-act="menu" aria-label="Einstellungen">☰</button>' +
      '</div></header>' +
      '<main class="sw-wrap" id="sw-main"></main>';
    var main = rootEl.querySelector('#sw-main');

    function updateProgress() {
      var s = stats();
      rootEl.querySelector('#sw-fortschritt').textContent = '⭐ ' + s.p;
      rootEl.querySelector('#sw-serie').textContent = '🔥 ' + (store.get('serie') || 0);
    }
    app.onChange(updateProgress);

    /* ---------- Aktendeckel ---------- */
    function cover() {
      var prof = store.get('profil') || {};
      main.innerHTML = '<section class="sw-cover">' +
        '<div class="sw-cover-icon" aria-hidden="true">🕵️</div>' +
        '<span class="sw-stamp">Vertraulich · Akte ' + A.nr + '</span>' +
        '<p class="klein mono" style="margin-top:14px">' + esc(A.lernbereich) + '</p>' +
        '<h1>' + esc(A.titel) + '</h1><p>' + esc(A.untertitel) + '</p>' + warn +
        '<label for="sw-name">Dein Name (so erscheint er auf deiner Ergebnis-Karte)</label><input id="sw-name" autocomplete="name" value="' + esc(prof.name || '') + '">' +
        '<label for="sw-klasse">Klasse</label><input id="sw-klasse" value="' + esc(prof.klasse || '') + '">' +
        '<p class="klein" style="margin-top:12px">Dein Fortschritt bleibt nur in diesem Browser auf diesem Gerät. Niemand außer dir sieht ihn, bis du deine Ergebnis-Karte verschickst.</p>' +
        '<button type="button" class="sw-btn sw-btn-big" id="sw-start">Ermittlung starten</button> <span class="klein" id="sw-start-msg"></span>' +
        '<p class="klein" style="margin-top:16px">' + esc(A.fiktiv) + '</p></section>';
      U.on(main.querySelector('#sw-start'), 'click', function () {
        var name = main.querySelector('#sw-name').value.replace(/^\s+|\s+$/g, '');
        var klasse = main.querySelector('#sw-klasse').value.replace(/^\s+|\s+$/g, '');
        if (!name) { main.querySelector('#sw-start-msg').textContent = 'Bitte zuerst deinen Namen eintragen.'; return; }
        store.set('profil', { name: name, klasse: klasse });
        akte();
      });
    }

    /* ---------- Akte: Lernpfad + Schritt-Player ---------- */
    var kapEls = [], stepEls = [], curKap = -1, curStep = 0, inPlayer = false;

    function akte() {
      main.innerHTML = warn + '<section id="sw-pfad"></section><section id="sw-player" class="sw-hidden"></section><section id="sw-geschafft" class="sw-hidden"></section>';
      var player = main.querySelector('#sw-player');
      kapEls = []; stepEls = [];
      for (var i = 0; i < A.kapitel.length; i++) {
        var k = A.kapitel[i], sec = U.el('section', 'sw-kapitel sw-hidden'), steps = [];
        sec.setAttribute('data-kap', k.id);
        sec.innerHTML = '<div class="sw-kap-head"><div class="sw-kap-nr">' + (A.kapitel[i].icon || ICONS[i % ICONS.length]) + ' ' + esc(k.nr) + '</div><h2>' + esc(k.titel) + '</h2></div>';
        for (var j = 0; j < k.bloecke.length; j++) {
          var st = U.el('div', 'sw-step sw-hidden');
          st.appendChild(block(k.bloecke[j]));
          sec.appendChild(st);
          steps.push(st);
        }
        player.appendChild(sec);
        kapEls.push(sec); stepEls.push(steps);
      }
      player.appendChild(U.el('div', 'sw-footer',
        '<div class="sw-footer-in"><button type="button" class="sw-btn sek" id="sw-zurueck" data-act="zurueck" aria-label="Schritt zurück">←</button>' +
        '<button type="button" class="sw-btn sw-btn-big" id="sw-weiter" data-act="weiter">Weiter</button></div>'));
      showPath();
      updateProgress();
    }

    function geschafft() { return store.get('geschafft') || []; }
    function unlocked(i) { return i === 0 || geschafft().indexOf(A.kapitel[i - 1].id) > -1; }

    function drawPath() {
      var pfad = main.querySelector('#sw-pfad');
      if (!pfad) return;
      var g = geschafft(), s = stats(), pct = Math.round(100 * g.length / A.kapitel.length), h, jetzt = -1;
      for (var i = 0; i < A.kapitel.length; i++) if (unlocked(i) && g.indexOf(A.kapitel[i].id) === -1) { jetzt = i; break; }
      h = '<div class="sw-pfad-kopf"><div><span class="sw-stamp">Akte ' + A.nr + '</span><h1>' + esc(A.titel) + '</h1><p class="klein">' + esc(A.stunde) + '</p>' +
        '<div class="sw-kennzahlen"><span>⭐ <b>' + s.p + '</b>/' + s.max + ' Punkte</span><span>🔍 <b>' + s.done + '</b>/' + s.total + ' Spuren</span><span>🔥 <b>' + (store.get('serie') || 0) + '</b> Serie</span></div></div>' +
        '<div class="sw-ring" style="background:conic-gradient(var(--accent) ' + pct + '%, var(--paper-2) 0)"><span>' + pct + '%</span></div></div><ol class="sw-path">';
      var lane = [0, 1, 2, 1];
      for (i = 0; i < A.kapitel.length; i++) {
        var k = A.kapitel[i], done = g.indexOf(k.id) > -1, open = unlocked(i), cls = done ? 'fertig' : (i === jetzt ? 'jetzt' : (open ? 'offen' : 'gesperrt'));
        h += '<li class="lane' + lane[i % 4] + (i === jetzt ? ' mit-bubble' : '') + '">' + (i === jetzt ? '<span class="sw-bubble">' + (i === 0 ? 'Start' : 'Weiter') + '</span>' : '') +
          '<button type="button" class="sw-node ' + cls + '" data-act="kap" data-i="' + i + '"' + (open ? '' : ' disabled') + ' aria-label="' + esc(k.nr + ': ' + k.titel) + (open ? '' : ' (gesperrt)') + '">' +
          '<span aria-hidden="true">' + (open ? (A.kapitel[i].icon || ICONS[i % ICONS.length]) : '🔒') + '</span>' + (done ? '<i class="sw-haken" aria-hidden="true">✓</i>' : '') + '</button>' +
          '<span class="sw-node-label"><b>' + esc(k.nr) + '</b>' + esc(k.titel) + '</span></li>';
      }
      pfad.innerHTML = h + '</ol>';
    }
    app.onChange(function () { if (!inPlayer) drawPath(); });

    function chrome(player) {
      inPlayer = player;
      U.setClass(rootEl.querySelector('#sw-close'), 'sw-hidden', !player);
      U.setClass(rootEl.querySelector('#sw-steps'), 'sw-hidden', !player);
      U.setClass(rootEl.querySelector('#sw-top-title'), 'sw-hidden', player);
      U.setClass(document.body, 'sw-im-player', player);
    }
    function scrollTop() { if (root.scrollTo) { try { root.scrollTo(0, 0); } catch (e) { /* jsdom */ } } }

    function showPath() {
      chrome(false);
      U.setClass(main.querySelector('#sw-player'), 'sw-hidden', true);
      U.setClass(main.querySelector('#sw-geschafft'), 'sw-hidden', true);
      U.setClass(main.querySelector('#sw-pfad'), 'sw-hidden', false);
      drawPath();
      scrollTop();
    }

    function showKap(i, step) {
      curKap = i;
      chrome(true);
      U.setClass(main.querySelector('#sw-pfad'), 'sw-hidden', true);
      U.setClass(main.querySelector('#sw-geschafft'), 'sw-hidden', true);
      U.setClass(main.querySelector('#sw-player'), 'sw-hidden', false);
      for (var j = 0; j < kapEls.length; j++) U.setClass(kapEls[j], 'sw-hidden', j !== i);
      showStep(step || 0);
    }

    function curTaskId() {
      var b = A.kapitel[curKap].bloecke[curStep];
      return b && b.t === 'task' ? b.id : null;
    }

    function refreshFooter() {
      if (curKap < 0) return;
      var n = stepEls[curKap].length, tid = curTaskId(), weiter = main.querySelector('#sw-weiter');
      main.querySelector('#sw-zurueck').disabled = curStep === 0;
      var gesperrt = !!tid && getT(tid).tries === 0;
      weiter.disabled = gesperrt;
      weiter.textContent = gesperrt ? 'Erst prüfen' : (curStep === n - 1 ? (curKap === A.kapitel.length - 1 ? 'Akte abschließen' : 'Kapitel abschließen') : 'Weiter');
      U.setClass(weiter, 'gruen', !!tid && !gesperrt);
      rootEl.querySelector('#sw-steps-bar').style.width = Math.round(100 * (curStep + 1) / n) + '%';
    }
    app.onChange(function () { if (inPlayer) refreshFooter(); });

    function showStep(s) {
      var steps = stepEls[curKap];
      curStep = Math.max(0, Math.min(steps.length - 1, s));
      for (var j = 0; j < steps.length; j++) U.setClass(steps[j], 'sw-hidden', j !== curStep);
      U.setClass(kapEls[curKap].querySelector('.sw-kap-head'), 'sw-hidden', curStep !== 0);
      store.set('pos', { k: curKap, s: curStep });
      refreshFooter();
      scrollTop();
    }

    function kapitelPunkte(i) {
      var p = 0, max = 0, n = 0;
      A.kapitel[i].bloecke.forEach(function (b) {
        if (b.t !== 'task') return;
        var t = getT(b.id); n++; max += t.max; p += t.tries ? t.p : 0;
      });
      return { p: p, max: max, n: n };
    }

    function complete() {
      var g = geschafft(), k = A.kapitel[curKap];
      if (g.indexOf(k.id) === -1) { g.push(k.id); store.set('geschafft', g); }
      var kp = kapitelPunkte(curKap), next = curKap + 1 < A.kapitel.length ? curKap + 1 : -1, last = next === -1;
      chrome(false);
      U.setClass(main.querySelector('#sw-player'), 'sw-hidden', true);
      var box = main.querySelector('#sw-geschafft');
      box.innerHTML = '<div class="sw-geschafft-in"><div class="sw-geschafft-stempel" aria-hidden="true">' + (last ? '⚖️' : '✓') + '</div>' +
        '<p class="sw-kap-nr">' + esc(k.nr) + '</p><h1>' + (last ? 'Akte geschafft!' : 'Kapitel geschafft!') + '</h1><p>' + esc(k.titel) + '</p>' +
        (kp.n ? '<div class="sw-kennzahlen gross"><span>⭐ <b>' + kp.p + '</b>/' + kp.max + '<small>Punkte</small></span><span>🔥 <b>' + (store.get('serie') || 0) + '</b><small>Serie</small></span></div>' : '<p class="klein">Spur gesichert – weiter geht’s.</p>') +
        '<div class="sw-actions" style="justify-content:center">' + (next > -1 ? '<button type="button" class="sw-btn sw-btn-big gruen" data-act="kap" data-i="' + next + '">Nächstes Kapitel →</button>' : '') +
        '<button type="button" class="sw-btn sek" data-act="pfad">Zum Lernpfad</button></div></div>';
      U.setClass(box, 'sw-hidden', false);
      drawPath();
      scrollTop();
    }

    function showTask(id) {
      for (var i = 0; i < A.kapitel.length; i++)
        for (var j = 0; j < A.kapitel[i].bloecke.length; j++)
          if (A.kapitel[i].bloecke[j].t === 'task' && A.kapitel[i].bloecke[j].id === id) { showKap(i, j); return; }
    }
    app.showKap = showKap;
    app.showTask = showTask;
    app.showPath = showPath;

    /* ---------- Blöcke ---------- */
    function block(b) {
      var w = U.el('div', 'sw-block');
      w.setAttribute('data-block', b.t);
      switch (b.t) {
        case 'text': w.innerHTML = terms(b.html); break;
        case 'hinweis': w.innerHTML = '<div class="sw-hinweis">' + terms(b.html) + '</div>'; break;
        case 'beweis':
          w.innerHTML = '<div class="sw-beweis"><span class="sw-tag">' + esc(A.fall.nr) + '</span><div class="sw-mailhead">Von: ' + esc(A.fall.von) + '<br>An: ' + esc(A.fall.an) +
            '<br>Betreff: ' + esc(A.fall.betreff) + '</div><p>' + esc(A.fall.text) + '</p><p>' + esc(A.fall.gruss) + '</p></div><p style="margin-top:14px"><strong>' + esc(A.fall.auftrag) + '</strong></p>';
          break;
        case 'beweis2': w.innerHTML = '<div class="sw-beweis"><span class="sw-tag">' + esc(b.titel) + '</span>' + terms(b.html) + '</div>'; break;
        case 'fragen':
          w.innerHTML = '<h3>Offene Ermittlungsfragen</h3><ul class="sw-fragen">' + A.fragen.map(function (f) { return '<li><b>' + esc(f.k) + '</b><span>' + esc(f.t) + '</span></li>'; }).join('') + '</ul>';
          break;
        case 'figur': w.innerHTML = '<div class="sw-card"><div class="sw-figtitle">' + esc(b.titel) + '</div>' + SW.figures.render(b.art, b.daten) + '</div>'; break;
        case 'animation': SW.anim.mount(w, SW.anim.defs[b.daten], b.titel); break;
        case 'podcast': podcast(w); break;
        case 'task': w.appendChild(task(b.id)); break;
        case 'presse': presse(w); break;
        case 'diskussion': diskussion(w); break;
        case 'aufloesung': aufloesung(w); break;
        case 'finale':
          if (SW.finale) SW.finale.mount(w, A, store, app); else w.innerHTML = '<p>Das Schlussplädoyer wird vorbereitet.</p>';
          break;
        default: throw new Error('Unbekannter Block: ' + b.t);
      }
      return w;
    }

    function podcast(w) {
      var p = A.podcast;
      w.innerHTML = '<div class="sw-card"><div class="sw-podcast"><div class="sw-mic" aria-hidden="true">🎙</div><div><div class="sw-figtitle" style="margin:0">Podcast zur Akte</div><strong>' + esc(p.titel) + '</strong></div></div>' +
        '<audio controls preload="none" src="' + esc(p.src) + '"></audio><p class="klein sw-pod-msg">' + esc(p.hinweis) + '</p>' +
        (p.transkript ? '<details><summary>Transkript lesen</summary>' + p.transkript + '</details>' : '') + '</div>';
      var audio = w.querySelector('audio');
      U.on(audio, 'error', function () {
        audio.className = 'sw-hidden';
        w.querySelector('.sw-pod-msg').textContent = 'Diese Folge erscheint in Kürze. ' + (p.transkript ? 'Bis dahin könnt ihr das Transkript lesen.' : '');
      });
    }

    function presse(w) {
      w.innerHTML = '<div class="sw-presse">' + A.presse.map(function (n) {
        return '<article class="sw-news"><div class="q">' + esc(n.quelle) + ' · ' + esc(n.datum) + '</div><h3>' + esc(n.titel) + '</h3>' +
          '<a href="' + esc(n.url) + '" target="_blank" rel="noopener">Zum Artikel</a><div class="bezug"><strong>Bezug zur Akte:</strong> ' + esc(n.bezug) + '</div></article>';
      }).join('') + '</div><p class="klein" style="margin-top:10px">Stand der Presseschau: ' + esc(A.presseStand) + '. Es werden nur Überschriften verlinkt; der Artikel öffnet sich auf der Seite des Mediums.</p>';
    }

    function diskussion(w) {
      var notes = store.get('notizen') || {};
      w.innerHTML = '<ol class="sw-diskussion">' + A.diskussion.map(function (q, i) {
        return '<li><div>' + esc(q) + '</div><textarea data-note="' + i + '" placeholder="Eure stärksten Argumente (nur für euch, wird nicht verschickt)">' + esc(notes[i] || '') + '</textarea></li>';
      }).join('') + '</ol>';
      U.on(w, 'input', function (e) {
        var i = e.target.getAttribute('data-note');
        if (i === null) return;
        var n = store.get('notizen') || {}; n[i] = e.target.value; store.set('notizen', n);
      });
    }

    function aufloesung(w) {
      var offen = false;
      function draw() {
        var missing = 0;
        for (var i = 0; i < taskIds.length; i++) if (getT(taskIds[i]).tries === 0) missing++;
        if (missing > 0) {
          w.innerHTML = '<div class="sw-card"><p><span class="sw-stamp">gesperrt</span></p><p>Die Auflösung ist noch gesperrt: Es sind noch <strong>' + missing + '</strong> Ermittlungsschritte offen. Prüft zuerst jeden Schritt mindestens einmal – sonst wäre das Ermitteln ja zu einfach.</p></div>';
          return;
        }
        if (!offen) {
          w.innerHTML = '<div class="sw-card"><p>Alle Spuren sind gesichert. Bereit für die Auflösung?</p><button type="button" class="sw-btn" data-act="aufloesen">Auflösung öffnen</button></div>';
          return;
        }
        w.innerHTML = '<div class="sw-card"><h3>Die Antworten auf die Ermittlungsfragen</h3><ul class="sw-fragen">' +
          A.aufloesung.antworten.map(function (a) { return '<li><b>' + esc(a.k) + '</b><span>' + a.t + '</span></li>'; }).join('') +
          '</ul></div><div class="sw-beweis" style="margin-top:18px"><span class="sw-tag">Antwort der Personalabteilung</span><p>' + esc(A.aufloesung.mail) + '</p></div>';
      }
      app.aufloesen = function () { offen = true; draw(); };
      app.onChange(draw);
      draw();
    }

    /* ---------- Aufgaben ---------- */
    function selectHtml(key, options, value) {
      var h = '<select data-key="' + esc(key) + '"><option value="">– wählen –</option>';
      for (var i = 0; i < options.length; i++) {
        var o = options[i], v = typeof o === 'object' ? o.id : o, l = typeof o === 'object' ? o.label : o;
        h += '<option value="' + esc(v) + '"' + (String(value) === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>';
      }
      return h + '</select>';
    }

    function fieldHtml(key, f, value, col) {
      var inner = f.kind === 'number'
        ? '<input class="sw-num" type="text" inputmode="numeric" data-key="' + esc(key) + '" value="' + esc(value === undefined ? '' : value) + '" aria-label="Zahl">'
        : selectHtml(key, f.options, value);
      return '<td data-col="' + esc(col) + '">' + inner + '</td>';
    }

    function inputsHtml(id, tk, ans) {
      ans = ans || {};
      switch (tk.type) {
        case 'assign':
          return '<div class="sw-assign">' + tk.items.map(function (it) {
            return '<div class="sw-row"><div>' + terms(it.label) + '</div>' + selectHtml(it.id, tk.targets, ans[it.id]) + '</div>';
          }).join('') + '</div>';
        case 'table':
          var h = '<table class="sw-table"><thead><tr>' + tk.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
          for (var r = 0; r < tk.rows.length; r++) {
            var row = tk.rows[r], ci = 1;
            h += '<tr><td>' + terms(row.label) + '</td>';
            if (row.info) { h += '<td data-col="' + esc(tk.cols[1]) + '"><span class="sw-info">' + esc(row.info) + '</span></td>'; ci = 2; }
            for (var c = 0; c < row.cells.length; c++) h += fieldHtml(row.cells[c], tk.fields[row.cells[c]], ans[row.cells[c]], tk.cols[ci + c] || '');
            for (c = ci + row.cells.length; c < tk.cols.length; c++) h += '<td></td>';
            h += '</tr>';
          }
          return h + '</tbody></table>';
        case 'cloze':
          return '<p class="sw-cloze">' + esc(tk.text).replace(/\{\{(\w+)\}\}/g, function (m, g) { return selectHtml(g, tk.gaps[g], ans[g]); }) + '</p>';
        case 'choice':
          return '<div class="sw-choices">' + tk.options.map(function (o, i) {
            return '<button type="button" class="sw-choice' + (ans === i ? ' sel' : '') + '" data-act="choose" data-i="' + i + '">' + terms(o) + '</button>';
          }).join('') + '</div>';
        case 'order':
          var list = ans && ans.length ? ans : tk.start;
          return '<ol class="sw-order">' + list.map(function (oid) {
            var it = tk.items[oid];
            return '<li data-id="' + esc(oid) + '"><span>' + esc(it) + '</span><button type="button" class="sw-iconbtn" data-act="up" aria-label="nach oben">↑</button><button type="button" class="sw-iconbtn" data-act="down" aria-label="nach unten">↓</button></li>';
          }).join('') + '</ol>';
        case 'number':
          return '<p class="sw-zahl"><input class="sw-num sw-num-gross" type="text" inputmode="decimal" data-key="answer" aria-label="Deine Zahl" value="' + esc(ans === null || ans === undefined || typeof ans === 'object' ? '' : ans) + '"> ' + esc(tk.einheit || '') + '</p>';
        default: throw new Error('Unbekannter Aufgabentyp ' + tk.type);
      }
    }

    function collect(box, tk) {
      if (tk.type === 'choice') { var s = box.getAttribute('data-sel'); return s === null || s === '' ? null : Number(s); }
      if (tk.type === 'order') return U.qsa(box, '.sw-order li').map(function (li) { return li.getAttribute('data-id'); });
      if (tk.type === 'number') { var inp = box.querySelector('[data-key="answer"]'); return inp ? inp.value : ''; }
      var a = {};
      U.qsa(box, '[data-key]').forEach(function (n) { a[n.getAttribute('data-key')] = n.value; });
      return a;
    }

    function task(id) {
      var tk = A.tasks[id], box = U.el('div', 'sw-card sw-task');
      box.setAttribute('data-task', id);

      function render() {
        var t = getT(id);
        box.className = 'sw-card sw-task' + (t.done ? (t.p === t.max ? ' ok' : ' teil') : '');
        if (tk.type === 'choice') box.setAttribute('data-sel', t.answer === null || t.answer === undefined ? '' : t.answer);
        var hilfen = '';
        for (var i = 0; i < 3; i++) {
          var open = t.hints[i] === 1, enabled = i === 0 || t.hints[i - 1] === 1;
          hilfen += '<button type="button" class="sw-hilfe-btn ' + HILFE_KLASSE[i] + '" data-act="hilfe" data-i="' + i + '"' + (enabled && !open ? '' : ' disabled') + '>' +
            (open ? '✓ ' : '') + HILFE_NAME[i] + '</button>';
        }
        var offeneHilfen = '';
        for (i = 0; i < 3; i++) if (t.hints[i] === 1) offeneHilfen += '<div class="sw-hilfe ' + HILFE_KLASSE[i] + '"><strong>' + HILFE_NAME[i] + ':</strong> ' + terms(tk.hilfen[i]) + '</div>';
        box.innerHTML = '<div class="sw-task-head"><h3>' + esc(tk.titel) + '</h3><span class="sw-pts">' + (t.tries ? 'Wertung: ' + t.p + '/' + t.max + ' P.' : t.max + ' P.') + '</span></div>' +
          '<p>' + terms(tk.prompt) + '</p>' + inputsHtml(id, tk, t.answer) +
          '<div class="sw-actions"><button type="button" class="sw-btn sw-pruefen" data-act="pruefen"' + (t.done ? ' disabled' : '') + '>' + (t.tries === 1 && !t.done ? 'Zweiter Versuch: prüfen' : 'Prüfen') + '</button>' +
          '<span class="klein">' + (t.done ? 'Abgeschlossen' : (t.tries === 1 ? 'Gewertet ist schon der erste Versuch.' : 'Zwei Versuche – gewertet wird der erste.')) + '</span></div>' +
          '<div class="sw-hilfen sw-noprint" aria-label="Hilfen">' + hilfen + '</div>' + offeneHilfen + feedback(t);
        if (t.done) U.qsa(box, 'select, input, .sw-choice, .sw-order button').forEach(function (n) { n.disabled = true; });
        if (t.tries > 0 && t.last) mark(t.last.detail);
      }

      function feedback(t) {
        if (!t.tries) return '';
        var last = t.last || {}, serie = store.get('serie') || 0;
        var plus = '<span class="sw-plus">+' + t.p + '</span>';
        if (last.correct && t.tries === 1) return '<div class="sw-feedback ok" role="status"><span class="sw-fb-icon" aria-hidden="true">✓</span><div><strong>' + LOB[t.p % LOB.length] + '</strong> Spur gesichert. ' + plus +
          (serie >= 2 ? ' <span class="sw-serie-chip">🔥 ' + serie + 'er-Serie</span>' : '') + '</div></div>';
        if (last.correct) return '<div class="sw-feedback ok" role="status"><span class="sw-fb-icon" aria-hidden="true">✓</span><div><strong>Jetzt stimmt’s!</strong> Gewertet bleibt der erste Versuch. ' + plus + '</div></div>';
        if (!t.done) return '<div class="sw-feedback teil" role="status"><span class="sw-fb-icon" aria-hidden="true">!</span><div><strong>Fast!</strong> ' + last.p + ' von ' + last.max + ' Punkten. ' + (hasDetail(last.detail) ? 'Rot markierte Felder stimmen noch nicht. ' : '') + 'Ein zweiter Versuch ist frei – gewertet bleibt der erste. ' + plus + '</div></div>';
        return '<div class="sw-feedback falsch" role="status"><span class="sw-fb-icon" aria-hidden="true">→</span><div><strong>Lösung eingetragen.</strong> Schaut sie euch genau an – so merkt ihr sie euch fürs nächste Mal. ' + plus + '</div></div>';
      }

      function isEmpty(a) {
        if (a === null || a === undefined) return true;
        if (tk.type === 'order') return false;
        if (typeof a === 'string') return a.replace(/\s/g, '') === '';
        if (typeof a !== 'object') return false;
        for (var k in a) if (Object.prototype.hasOwnProperty.call(a, k) && String(a[k]).replace(/\s/g, '') !== '') return false;
        return true;
      }

      function hasDetail(d) { for (var k in d) if (Object.prototype.hasOwnProperty.call(d, k)) return true; return false; }

      function mark(detail) {
        if (!detail) return;
        U.qsa(box, '[data-key]').forEach(function (n) {
          var k = n.getAttribute('data-key');
          if (!(k in detail)) return;
          U.setClass(n, 'sw-field-ok', detail[k] === true);
          U.setClass(n, 'sw-field-bad', detail[k] === false);
        });
      }

      U.delegate(box, 'click', {
        pruefen: function () {
          var t = getT(id), ans = collect(box, tk);
          if (isEmpty(ans)) {
            var fb = box.querySelector('.sw-leer-hinweis') || U.el('div', 'sw-feedback teil sw-leer-hinweis');
            fb.textContent = 'Wählt zuerst eine Antwort aus – ein leerer Versuch wird nicht gezählt.';
            box.appendChild(fb);
            return;
          }
          var r = SW.scoring.evaluate(tk, ans);
          t.tries += 1;
          if (t.tries === 1) {
            t.p = r.p; t.max = r.max; t.err = r.err; t.first = ans;
            store.set('serie', r.correct ? (store.get('serie') || 0) + 1 : 0);
          }
          t.done = r.correct || t.tries >= 2;
          t.answer = (t.done && !r.correct) ? SW.scoring.solutionOf(tk) : ans;
          t.last = { p: r.p, max: r.max, correct: r.correct, detail: (t.done && !r.correct) ? {} : r.detail };
          putT(id, t);
          render();
          var fbEl = box.querySelector('.sw-feedback');
          if (fbEl && fbEl.scrollIntoView) { try { fbEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { fbEl.scrollIntoView(); } }
        },
        hilfe: function (n) {
          var t = getT(id), i = Number(n.getAttribute('data-i'));
          if (i > 0 && t.hints[i - 1] !== 1) return;
          var keep = t.tries > 0 ? null : collect(box, tk);
          t.hints[i] = 1;
          if (keep !== null && t.tries === 0) t.answer = keep;
          putT(id, t);
          render();
        },
        choose: function (n) {
          if (getT(id).done) return;
          box.setAttribute('data-sel', n.getAttribute('data-i'));
          U.qsa(box, '.sw-choice').forEach(function (c) { U.setClass(c, 'sel', c === n); });
        },
        up: function (n) { var li = n.parentNode; if (li.previousSibling) li.parentNode.insertBefore(li, li.previousSibling); },
        down: function (n) { var li = n.parentNode; if (li.nextSibling) li.parentNode.insertBefore(li.nextSibling, li); }
      });
      render();
      return box;
    }

    /* ---------- Glossar, Merkzettel, Menü ---------- */
    function glossarPop(term) {
      var old = document.getElementById('sw-glossar-pop');
      if (old) old.parentNode.removeChild(old);
      var gemerkt = (store.get('merkzettel') || []).indexOf(term) > -1;
      var pop = U.el('div', 'sw-pop');
      pop.id = 'sw-glossar-pop';
      pop.setAttribute('role', 'dialog');
      pop.innerHTML = '<h3>' + esc(term) + '</h3><p>' + esc(A.glossar[term] || '') + '</p><div class="sw-actions">' +
        '<button type="button" class="sw-btn sw-merken" data-act="merken" data-term="' + esc(term) + '"' + (gemerkt ? ' disabled' : '') + '>' + (gemerkt ? '★ Auf dem Merkzettel' : '☆ Auf den Merkzettel') + '</button>' +
        '<button type="button" class="sw-btn sek" data-act="popzu">Schließen</button></div>';
      document.body.appendChild(pop);
    }

    function merkzettel() {
      var m = store.get('merkzettel') || [], list = [], k;
      for (k in A.glossar) if (Object.prototype.hasOwnProperty.call(A.glossar, k)) list.push(k);
      list.sort(function (a, b) { return (m.indexOf(b) > -1) - (m.indexOf(a) > -1) || a.localeCompare(b, 'de'); });
      panel('<h2>Merkzettel Fachbegriffe</h2><p class="klein">★ = von dir gemerkt. Tippe im Text auf unterstrichene Begriffe, um sie zu merken.</p>' +
        list.map(function (t) { return '<div class="sw-gl-item' + (m.indexOf(t) > -1 ? ' gemerkt' : '') + '"><b>' + esc(t) + '</b><br>' + esc(A.glossar[t]) + '</div>'; }).join('') +
        '<div class="sw-actions"><button type="button" class="sw-btn" data-act="drucken">Drucken / PDF</button><button type="button" class="sw-btn sek" data-act="panelzu">Schließen</button></div>');
    }

    function menu() {
      var prof = store.get('profil') || {};
      panel('<h2>Einstellungen</h2><p>Angemeldet als <strong>' + esc(prof.name || '–') + '</strong> ' + esc(prof.klasse || '') + '</p>' +
        '<div class="sw-actions"><button type="button" class="sw-btn sek" data-act="profil">Name ändern</button><button type="button" class="sw-btn sek" data-act="theme">Hell/Dunkel wechseln</button></div>' +
        '<h3 style="margin-top:20px">Gerät wechseln</h3><p class="klein">Sichere deinen Stand als Datei und lade ihn auf einem anderen Gerät wieder.</p>' +
        '<div class="sw-actions"><button type="button" class="sw-btn sek" data-act="export">Stand sichern</button><label class="sw-btn sek">Stand laden<input type="file" accept="application/json,.json" id="sw-import" class="sw-hidden"></label></div><p class="klein" id="sw-import-msg"></p>' +
        '<h3 style="margin-top:20px">Neu anfangen</h3><button type="button" class="sw-btn sek" data-act="reset">Alles löschen</button>' +
        '<div class="sw-actions"><button type="button" class="sw-btn" data-act="panelzu">Schließen</button></div>');
      var inp = document.getElementById('sw-import');
      U.on(inp, 'change', function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        var rd = new FileReader();
        rd.onload = function () {
          var ok = store.importJSON(String(rd.result));
          document.getElementById('sw-import-msg').textContent = ok ? 'Stand geladen.' : 'Diese Datei passt nicht zu dieser Akte.';
          if (ok) { closePanel(); akte(); }
        };
        rd.readAsText(f);
      });
    }

    function panel(html) {
      closePanel();
      var p = U.el('div', 'sw-panel');
      p.id = 'sw-panel';
      p.innerHTML = '<div class="sw-panel-in" role="dialog">' + html + '</div>';
      document.body.appendChild(p);
      U.on(p, 'click', function (e) { if (e.target === p) closePanel(); });
    }
    function closePanel() { var p = document.getElementById('sw-panel'); if (p) p.parentNode.removeChild(p); }

    function download(name, mime, data) {
      var blob = new Blob([data], { type: mime }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1500);
    }
    app.download = download;

    U.delegate(document.body, 'click', {
      kap: function (n) { var i = Number(n.getAttribute('data-i')); if (unlocked(i)) showKap(i, 0); },
      pfad: function () { showPath(); },
      weiter: function () { if (curStep < stepEls[curKap].length - 1) showStep(curStep + 1); else complete(); },
      zurueck: function () { showStep(curStep - 1); },
      merkzettel: merkzettel,
      menu: menu,
      panelzu: closePanel,
      popzu: function () { var p = document.getElementById('sw-glossar-pop'); if (p) p.parentNode.removeChild(p); },
      aufloesen: function () { if (app.aufloesen) app.aufloesen(); },
      merken: function (n) {
        var t = n.getAttribute('data-term'), m = store.get('merkzettel') || [];
        if (m.indexOf(t) === -1) { m.push(t); store.set('merkzettel', m); }
        n.disabled = true; n.textContent = '★ Auf dem Merkzettel';
      },
      drucken: function () {
        document.body.setAttribute('data-print', 'merkzettel');
        U.on(root, 'afterprint', function () { document.body.removeAttribute('data-print'); });
        root.print();
      },
      theme: function () {
        var cur = document.documentElement.getAttribute('data-theme');
        var dark = cur ? cur === 'dark' : (root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').matches);
        var next = dark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        store.set('theme', next);
      },
      profil: function () { closePanel(); cover(); },
      export: function () { download('akte' + A.nr + '-stand.json', 'application/json', store.exportJSON()); },
      reset: function () {
        if (root.confirm && !root.confirm('Wirklich alles löschen? Dein Fortschritt in dieser Akte geht verloren.')) return;
        store.clear(); closePanel(); cover();
      }
    });
    U.on(rootEl, 'click', function (e) {
      var n = e.target;
      while (n && n !== rootEl && !(n.getAttribute && n.getAttribute('data-term') && U.hasClass(n, 'sw-term'))) n = n.parentNode;
      if (n && n !== rootEl) glossarPop(n.getAttribute('data-term'));
    });

    if (store.get('profil')) akte(); else cover();
    updateProgress();
    return app;
  }

  SW.ui = { mount: mount };
})(this);
