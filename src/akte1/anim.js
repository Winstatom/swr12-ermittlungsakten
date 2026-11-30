/* Akte 1 · Erklärsequenz „24 Werktage sind nicht 24 Arbeitstage“ und „Wer gewinnt?“ */
(function (root) {
  'use strict';
  var SW = root.SW = root.SW || {};
  SW.anim = SW.anim || {};
  SW.anim.defs = SW.anim.defs || {};

  var tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], el = [];
  for (var i = 0; i < 7; i++) el.push({ id: 't' + i, x: 22 + i * 82, y: 40, w: 72, h: 72, label: tage[i] });
  el.push({ id: 'werk', x: 300, y: 150, label: '6 Werktage pro Woche (Mo–Sa)', size: 26 });
  el.push({ id: 'arb', x: 300, y: 150, label: '5 Arbeitstage pro Woche (Mo–Fr)', size: 26 });
  el.push({ id: 'f1', x: 300, y: 205, label: '24 Werktage ÷ 6 = 4 Wochen', size: 30 });
  el.push({ id: 'f2', x: 300, y: 260, label: '4 Wochen × 5 = 20 Arbeitstage', size: 30 });
  el.push({ id: 'bG', x: 150, y: 60, w: 200, h: 56, label: 'Gesetz: 20' });
  el.push({ id: 'bT', x: 150, y: 130, w: 300, h: 56, label: 'Tarifvertrag: 30' });
  el.push({ id: 'bV', x: 150, y: 200, w: 200, h: 56, label: 'Vertrag: 20' });
  el.push({ id: 'r1', x: 90, y: 88, label: 'Rang 1', size: 20 });
  el.push({ id: 'r2', x: 90, y: 158, label: 'Rang 2', size: 20 });
  el.push({ id: 'r3', x: 90, y: 228, label: 'Rang 3', size: 20 });
  el.push({ id: 'st', x: 190, y: 285, w: 220, h: 56, label: 'Selin: 30 Tage' });

  SW.anim.defs.urlaub = {
    w: 600, h: 360, ms: 6000, elemente: el,
    szenen: [
      { show: ['t0', 't1', 't2', 't3', 't4', 't5', 't6'], cap: 'Selin liest „24“ im Gesetz und „20“ im Vertrag. Sieht nach einem klaren Fall aus – aber Vorsicht: Die beiden Zahlen messen nicht dasselbe.' },
      { show: ['werk'], hi: ['t0', 't1', 't2', 't3', 't4', 't5'], dim: ['t6'], cap: 'Das Bundesurlaubsgesetz rechnet in Werktagen: alle Tage außer Sonn- und Feiertagen, also Montag bis Samstag (§ 3 Abs. 2 BUrlG).' },
      { hide: ['werk'], show: ['arb'], ok: ['t0', 't1', 't2', 't3', 't4'], dim: ['t5', 't6'], cap: 'Selin arbeitet aber in einer Fünf-Tage-Woche. Für sie zählen nur Montag bis Freitag – Arbeitstage.' },
      { show: ['f1'], cap: '24 Werktage bei 6 Werktagen pro Woche: Das Gesetz garantiert also 4 volle Wochen Urlaub.' },
      { show: ['f2'], cap: '4 Wochen bei 5 Arbeitstagen pro Woche sind 20 Arbeitstage. Das gesetzliche Minimum für Selin: 20 Arbeitstage – nicht 24!' },
      { hide: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 'arb', 'f1', 'f2'], show: ['bG', 'bT', 'bV', 'r1', 'r2', 'r3'], cap: 'Jetzt erst vergleichen – alles in Arbeitstagen und in der Rangfolge: Gesetz 20, Tarifvertrag 30, Vertrag 20.' },
      { hi: ['bV'], cap: 'Der Vertrag erfüllt zwar das Gesetz. Aber er steht unter dem Tarifvertrag – und unterschreitet ihn um 10 Tage.' },
      { show: ['st'], ok: ['bT'], dim: ['bV'], stamp: ['st'], cap: 'Günstigkeitsprinzip: Der rangniedrigere Vertrag darf nur besser sein, nie schlechter. Es gilt der Tarifvertrag – Selin bekommt 30 Arbeitstage.' }
    ]
  };
})(this);
