/* SwR12 Ermittlungsakten – Bewertung der Aufgaben (ES5). */
(function (root) {
  'use strict';

  function norm(v) {
    if (v === undefined || v === null) return '';
    var s = String(v).replace(/^\s+|\s+$/g, '');
    if (/^-?\d+(?:[.,]\d+)?$/.test(s)) return String(Number(s.replace(',', '.')));
    return s.toLowerCase();
  }
  function isMap(v) { return v !== null && typeof v === 'object' && Object.prototype.toString.call(v) !== '[object Array]'; }

  function same(expected, given, tol) {
    if (Object.prototype.toString.call(expected) === '[object Array]') {
      for (var i = 0; i < expected.length; i++) if (same(expected[i], given, tol)) return true;
      return false;
    }
    var e = norm(expected), g = norm(given);
    if (g === '') return false;
    if (tol && !isNaN(Number(e)) && !isNaN(Number(g))) return Math.abs(Number(e) - Number(g)) <= tol;
    return e === g;
  }

  function errorsFor(task, answer) {
    var out = [], ctx = isMap(answer) ? answer : { answer: answer };
    var list = task.errors || [];
    for (var i = 0; i < list.length; i++) {
      var w = list[i].when, hit = true;
      for (var k in w) if (Object.prototype.hasOwnProperty.call(w, k) && norm(ctx[k]) !== norm(w[k])) { hit = false; break; }
      if (hit && out.indexOf(list[i].code) === -1) out.push(list[i].code);
    }
    return out;
  }

  function perKey(solution, answer, tolFor, pointsFor) {
    var p = 0, max = 0, detail = {}, a = isMap(answer) ? answer : {};
    for (var k in solution) {
      if (!Object.prototype.hasOwnProperty.call(solution, k)) continue;
      var pts = pointsFor(k);
      max += pts;
      detail[k] = same(solution[k], a[k], tolFor(k));
      if (detail[k]) p += pts;
    }
    return { p: p, max: max, detail: detail };
  }

  function evaluate(task, answer) {
    var r;
    switch (task.type) {
      case 'choice':
        var max = task.points || 1, ok = same(task.solution, answer, 0);
        r = { p: ok ? max : 0, max: max, detail: {} };
        break;
      case 'assign':
      case 'cloze':
        r = perKey(task.solution, answer, function () { return 0; }, function () { return 1; });
        break;
      case 'table':
        var sol = {}, f;
        for (f in task.fields) if (Object.prototype.hasOwnProperty.call(task.fields, f)) sol[f] = task.fields[f].solution;
        r = perKey(sol, answer, function (k) { return task.fields[k].tol || 0; }, function (k) { return task.fields[k].points || 1; });
        break;
      case 'order':
        var s = task.solution, a = answer || [], hits = 0;
        for (var i = 0; i < s.length; i++) if (a[i] === s[i]) hits++;
        var full = task.points || s.length;
        r = { p: hits === s.length ? full : hits, max: full, detail: {} };
        break;
      case 'number':
        var mx = task.points || 1;
        r = { p: same(task.solution, answer, task.tol || 0) ? mx : 0, max: mx, detail: {} };
        break;
      default:
        throw new Error('Unbekannter Aufgabentyp: ' + task.type);
    }
    r.correct = r.p === r.max;
    r.err = r.correct ? [] : errorsFor(task, answer);
    return r;
  }

  function first(v) { return Object.prototype.toString.call(v) === '[object Array]' ? v[0] : v; }

  /* Musterantwort, mit der evaluate volle Punkte vergibt (für Lösungsanzeige und Tests). */
  function solutionOf(task) {
    var out = {}, k;
    switch (task.type) {
      case 'choice': case 'number': return first(task.solution);
      case 'order': return task.solution.slice();
      case 'table':
        for (k in task.fields) if (Object.prototype.hasOwnProperty.call(task.fields, k)) out[k] = first(task.fields[k].solution);
        return out;
      default:
        for (k in task.solution) if (Object.prototype.hasOwnProperty.call(task.solution, k)) out[k] = first(task.solution[k]);
        return out;
    }
  }

  var api = { evaluate: evaluate, norm: norm, solutionOf: solutionOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.SW = root.SW || {}; root.SW.scoring = api; }
})(this);
