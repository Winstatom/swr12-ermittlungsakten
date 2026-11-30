/* Akte 2 · Erklärsequenzen „Wie der Haustarifvertrag zu Lea kommt“ und „Die Treppe bis zur Kündigung“ */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  SW.anim = SW.anim || {};
  SW.anim.defs = SW.anim.defs || {};

  SW.anim.defs.tarif = {
    w: 600, h: 380, ms: 6000,
    elemente: [
      { id: 'gew', x: 20, y: 20, w: 240, h: 60, label: 'Gewerkschaft', size: 24 },
      { id: 'ag', x: 330, y: 20, w: 250, h: 60, label: 'Rieser Lebenshilfe', size: 19 },
      { id: 'hand', x: 300, y: 50, label: '🤝', size: 34 },
      { id: 'tv', x: 150, y: 120, w: 300, h: 60, label: 'Haustarifvertrag', size: 24 },
      { id: 'tvinfo', x: 300, y: 204, label: '39 Std. · 30 Tage Urlaub', size: 20 },
      { id: 'anna', x: 20, y: 250, w: 170, h: 90, label: 'Anna', size: 24 },
      { id: 'lea', x: 215, y: 250, w: 170, h: 90, label: 'Lea', size: 24 },
      { id: 'huber', x: 410, y: 250, w: 170, h: 90, label: 'Huber', size: 24 },
      { id: 'annaT', x: 105, y: 362, label: 'Mitglied ✓', size: 18 },
      { id: 'leaT', x: 300, y: 362, label: '§ 2 Vertrag ✓', size: 18 },
      { id: 'leaN', x: 300, y: 362, label: 'kein Mitglied …', size: 18 },
      { id: 'huberT', x: 495, y: 362, label: 'leitend ✗', size: 18 }
    ],
    szenen: [
      { show: ['gew', 'ag', 'hand'], cap: 'Tarifautonomie: Die Gewerkschaft und der Träger verhandeln selbst – ohne den Staat. Weil der Träger als einzelner Arbeitgeber verhandelt, entsteht ein Haustarifvertrag.' },
      { show: ['tv', 'tvinfo'], hi: ['tv'], cap: 'Das Ergebnis steht schriftlich im Haustarifvertrag (§ 1 TVG): 39 Wochenstunden und 30 Urlaubstage.' },
      { show: ['anna', 'lea', 'huber'], cap: 'Aber für wen gilt er? Drei Beschäftigte, drei Fälle.' },
      { show: ['annaT'], ok: ['anna'], cap: 'Anna ist Gewerkschaftsmitglied, der Träger ist selbst Tarifpartei: beiderseitige Tarifbindung (§ 3 TVG). Der Vertrag gilt unmittelbar und zwingend (§ 4 TVG).' },
      { show: ['leaN'], hi: ['lea'], cap: 'Lea ist in keiner Gewerkschaft. Eine Tarifbindung besteht also nicht …' },
      { hide: ['leaN'], show: ['leaT'], ok: ['anna', 'lea'], cap: '… aber § 2 ihres Arbeitsvertrags verweist auf den Haustarifvertrag – eine Bezugnahmeklausel. Damit gelten die 39 Stunden auch für Lea.' },
      { show: ['huberT'], ok: ['anna', 'lea'], dim: ['huber'], cap: 'Matthias Huber ist leitender Geschäftsführer mit Einzelvertrag, kein Mitglied, keine Bezugnahme: Für ihn gilt der Haustarifvertrag nicht.' }
    ]
  };

  SW.anim.defs.treppe = {
    w: 600, h: 380, ms: 6000,
    elemente: [
      { id: 's1', x: 20, y: 290, w: 170, h: 60, label: 'Gespräch', size: 22 },
      { id: 's2', x: 160, y: 220, w: 170, h: 60, label: 'Abmahnung', size: 22 },
      { id: 's3', x: 300, y: 150, w: 170, h: 60, label: 'letzte Abm.', size: 22 },
      { id: 's4', x: 410, y: 80, w: 175, h: 60, label: 'Kündigung', size: 22 },
      { id: 'k4', x: 497, y: 64, label: 'ordentlich', size: 18 },
      { id: 'lea', x: 100, y: 262, label: '🚶 Lea', size: 22 },
      { id: 'lea2', x: 245, y: 192, label: '🚶 Lea', size: 22 },
      { id: 'fl', x: 20, y: 30, w: 250, h: 56, label: 'fristlos?', size: 24 },
      { id: 'fltext', x: 145, y: 116, label: 'nur bei schwerem Verstoß', size: 18 },
      { id: 'abm', x: 300, y: 40, label: 'Rüge · Warnung · Dokumentation', size: 20 }
    ],
    szenen: [
      { show: ['s1', 's2', 's3', 's4'], cap: 'Pflichtverletzungen führen nicht sofort zur Kündigung. Der Arbeitgeber steigt eine Treppe hinauf – Stufe für Stufe.' },
      { show: ['lea'], hi: ['s1'], cap: 'Stufe 1: das Gespräch. Die Personalabteilung klärt mit Lea die Ursachen – vielleicht gibt es eine Lösung.' },
      { hide: ['lea'], show: ['lea2', 'abm'], hi: ['s2'], cap: 'Stufe 2: die Abmahnung. Sie nennt Termine und Uhrzeiten konkret, rügt das Verhalten, warnt vor der Kündigung und kommt in die Personalakte.' },
      { hide: ['abm'], hi: ['s3'], cap: 'Stufe 3: Verstößt Lea erneut, folgt meist eine letzte Abmahnung.' },
      { show: ['k4'], hi: ['s4'], cap: 'Stufe 4: die ordentliche, verhaltensbedingte Kündigung – mit Frist (§ 622 BGB), schriftlich (§ 623 BGB) und bei mehr als zehn Beschäftigten mit Grund (Kündigungsschutzgesetz).' },
      { show: ['fl', 'fltext'], stamp: ['fl'], dim: ['s1', 's2', 's3'], cap: 'Und fristlos? Das ist kein Abkürzungsweg, sondern die Ausnahme: nur bei schweren Verstößen wie Bestechlichkeit, nur binnen zwei Wochen (§ 626 BGB). Für Lea kommt sie nicht infrage.' }
    ]
  };
})(this);
