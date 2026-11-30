/* SwR12 Ermittlungsakten – kleine DOM-Helfer (ES5, iOS-Safari-sicher). */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* [[Begriff]] oder [[Begriff|Anzeigetext]] → Glossar-Knopf. Der übrige Text ist vertrauenswürdiges HTML aus den Akten-Daten. */
  function terms(html) {
    return String(html || '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, t, label) {
      return '<button type="button" class="sw-term" data-term="' + esc(t) + '">' + (label || t) + '</button>';
    });
  }

  function qsa(rootEl, sel) { return Array.prototype.slice.call(rootEl.querySelectorAll(sel)); }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function on(node, type, fn) { node.addEventListener(type, fn, false); }

  /* Klick auf ein Element mit data-act innerhalb von rootEl (Event-Delegation). */
  function delegate(rootEl, type, handlers) {
    on(rootEl, type, function (e) {
      var n = e.target;
      while (n && n !== rootEl) {
        var act = n.getAttribute && n.getAttribute('data-act');
        if (act && handlers[act]) { handlers[act](n, e); return; }
        n = n.parentNode;
      }
    });
  }

  function hasClass(n, c) { return (' ' + n.className + ' ').indexOf(' ' + c + ' ') > -1; }
  function setClass(n, c, onOff) { if (onOff) n.classList.add(c); else n.classList.remove(c); }

  SW.util = { esc: esc, terms: terms, qsa: qsa, el: el, on: on, delegate: delegate, hasClass: hasClass, setClass: setClass };
})(this);
