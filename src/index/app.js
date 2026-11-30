/* Startseite: Aktenübersicht mit Fortschritt aus dem Browser-Speicher. */
(function (root) {
  'use strict';
  var SW = root.SW, U = SW.util, esc = U.esc;
  var LISTE = [
    { id: 'lb2-a1', href: 'lb2/akte1-selin.html', thema: 'Aufgaben der Personalabteilung · Arbeitsrecht · Vertragsfreiheit · Günstigkeitsprinzip' },
    { id: 'lb2-a2', href: 'lb2/akte2-lea.html', thema: 'Tarifvertrag · Rechte und Pflichten aus dem Arbeitsvertrag · Abmahnung und Kündigung' }
  ];
  function count(A) {
    var n = 0;
    A.kapitel.forEach(function (k) { k.bloecke.forEach(function (b) { if (b.t === 'task') n++; }); });
    return n;
  }
  var h = '';
  LISTE.forEach(function (e) {
    var A = e.id ? SW.AKTEN[e.id] : null, nr = A ? A.nr : e.nr, titel = A ? A.titel : e.titel;
    var status = '';
    if (A) {
      var st = SW.store.create(A.ns), tasks = st.get('tasks') || {}, done = 0, k;
      for (k in tasks) if (Object.prototype.hasOwnProperty.call(tasks, k) && tasks[k].done) done++;
      status = st.get('profil') ? done + '/' + count(A) + ' Spuren gesichert' : 'noch nicht geöffnet';
    }
    h += '<article class="sw-cover" style="margin:18px 0">' +
      '<span class="sw-stamp">' + (e.bald ? 'in Vorbereitung' : 'Akte ' + nr) + '</span>' +
      '<h2 style="margin-top:12px">Akte ' + nr + ' · ' + esc(titel) + '</h2><p class="klein">' + esc(e.thema) + '</p>' +
      (A ? '<p class="mono klein">' + esc(status) + '</p><a class="sw-btn" href="' + esc(e.href) + '">Akte öffnen →</a>' : '<p>Diese Akte wird gerade ermittelt.</p>') +
      '</article>';
  });
  document.getElementById('akten').innerHTML = h;
})(this);
