/* Akte 1 · Der Fall Selin Aydin – Inhalte (Stunde 1, LB 2).
   Grundlage: Info-Arbeitsblatt, Übungen und Lösungen der Lehrkraft zu Stunde 1.
   Alle Namen und Unternehmen sind frei erfunden. Markup: [[Begriff]] oder [[Begriff|Anzeigetext]] öffnet das Glossar. */
(function (root) {
  'use strict';
  root.SW = root.SW || {};

  var AUFGABEN_PA = [
    { id: 'bedarf', label: 'Ermittlung des Personalbedarfs' },
    { id: 'beschaffung', label: 'Beschaffung und Einsatz von Mitarbeitern' },
    { id: 'verwaltung', label: 'Personalverwaltung und Personalstatistik' },
    { id: 'entwicklung', label: 'Personalentwicklung' },
    { id: 'beendigung', label: 'Beendigung von Arbeitsverhältnissen' },
    { id: 'motivation', label: 'Motivation durch Anreizsysteme' },
    { id: 'entgelt', label: 'Entgeltermittlung' },
    { id: 'beurteilung', label: 'Objektive Personalbeurteilung' }
  ];

  root.SW.AKTE = {
    id: 'lb2-a1',
    ns: 'swr12.lb2.akte1.v1',
    nr: 1,
    lernbereich: 'LB 2 · Für ein soziales Unternehmen Personal einstellen, führen und Arbeitsverträge beenden',
    stunde: 'Aufgaben der Personalabteilung und Arbeitsrecht',
    titel: 'Der Fall Selin Aydin',
    untertitel: '20, 24 oder 30 Tage? Eine Bewerberin stolpert über ihren Vertrag – und die Personalabteilung muss ermitteln.',
    fiktiv: 'Kita Kraterkrümel, Träger Rieser Lebenshilfe e. V., Nördlingen – alle Namen und Unternehmen sind frei erfunden.',

    fall: {
      nr: 'Beweisstück 1',
      von: 'Selin Aydin',
      an: 'Petra Wachter (Personalreferentin)',
      betreff: 'Mein Vertragsentwurf – Kinderpflegerin im Kraterkrümel',
      text: 'Hallo Frau Wachter, letzte Woche war ich bei Ihnen zum Vorstellungsgespräch. Wie besprochen würde ich sehr gern ab dem 1. Februar 2027 im Kraterkrümel anfangen. Den Vertragsentwurf habe ich mir in Ruhe durchgelesen und bin dabei über einige Ungereimtheiten gestolpert – vor allem beim Urlaub: Im Vertrag stehen 20 Arbeitstage, im Haustarifvertrag habe ich 30 Tage gelesen und im Gesetz angeblich 24. Welche Zahl gilt denn nun? Und noch etwas: Darf ich am Vertrag überhaupt etwas ändern lassen, oder muss ich einfach unterschreiben?',
      gruss: 'Viele Grüße, Selin Aydin',
      auftrag: 'Petra Wachter gibt die Anfrage an die Personalabteilung weiter – also an euch. Ihr seid ab jetzt das Ermittlungsteam.'
    },
    fragen: [
      { k: 'a', t: 'Welche Aufgaben einer Personalabteilung stecken in diesem Fall?' },
      { k: 'b', t: 'Wie viele Urlaubstage stehen Selin tatsächlich zu?' },
      { k: 'c', t: 'Darf Selin mitbestimmen, was im Vertrag steht – oder muss sie einfach unterschreiben?' }
    ],

    podcast: {
      src: 'audio/akte1.mp3',
      titel: 'Folge 1: Drei Zahlen, ein Vertrag',
      hinweis: 'Zwei Stimmen, ca. 2 Minuten. Audio erzeugt mit ElevenLabs (Stimmen: Richard, Tessa Dorn).',
      transkript: "<p><strong>Erzähler:</strong> Nördlingen, Ende November. In der Personalabteilung der Rieser Lebenshilfe landet eine E-Mail. Absenderin: Selin Aydin, angehende Kinderpflegerin im Kraterkrümel. Betreff: Mein Vertragsentwurf.</p><p><strong>Ermittlerin:</strong> Drei Zahlen, ein Vertrag. Im Entwurf stehen zwanzig Urlaubstage. Im Haustarifvertrag dreißig. Und im Gesetz angeblich vierundzwanzig. Selin will wissen, welche Zahl gilt – und ob sie überhaupt etwas ändern darf.</p><p><strong>Erzähler:</strong> Ein Fall für die Personalabteilung. Sie kümmert sich um alles, was mit den Menschen beim Träger zu tun hat: vom Personalbedarf über die Einstellung bis zum Arbeitszeugnis.</p><p><strong>Ermittlerin:</strong> Erste Spur: Gilt für Selin überhaupt das Arbeitsrecht? Arbeitnehmer ist, wer weisungsgebunden und in persönlicher Abhängigkeit für einen anderen arbeitet. Dienstplan, feste Gruppe, monatliches Gehalt – das passt. Ganz anders die Musikpädagogin, die frei arbeitet und Rechnungen schreibt.</p><p><strong>Erzähler:</strong> Zweite Spur: Muss Selin einfach unterschreiben?</p><p><strong>Ermittlerin:</strong> Nein. Es gilt die Vertragsfreiheit: ob, mit wem, was und wie. Aber der Gesetzgeber zieht Grenzen – Mindestlohn, Mindesturlaub, Diskriminierungsverbot. Denn Arbeitnehmer sind meist die schwächere Vertragspartei.</p><p><strong>Erzähler:</strong> Bleibt die dritte Spur. Das Rätsel der Urlaubstage. Vierundzwanzig ist mehr als zwanzig – also gewinnt das Gesetz?</p><p><strong>Ermittlerin:</strong> Genau hier tappen viele in die Falle. Nur so viel: Das Gesetz zählt anders als Selins Vertrag. Und wenn sich zwei Regeln widersprechen, gibt es eine Rangfolge – mit einer Ausnahme, die nur in eine Richtung wirkt.</p><p><strong>Erzähler:</strong> Welche Zahl am Ende gilt? Das findet ihr selbst heraus. Öffnet die Akte. Sichert die Spuren. Und schreibt Selin eine Antwort, die vor jedem Arbeitsgericht bestehen würde.</p><p><strong>Ermittlerin:</strong> Akte eins. Der Fall Selin Aydin. Die Ermittlung beginnt.</p>"
    },

    kapitel: [
      {
        id: 'k0', nr: 'Prolog', titel: 'Die Nachricht', teaser: 'Eine E-Mail landet in der Personalabteilung.',
        bloecke: [
          { t: 'beweis' },
          { t: 'fragen' },
          { t: 'podcast' },
          { t: 'text', html: '<p>Drei Zahlen, ein Vertrag – und eine Bewerberin, die nicht einfach unterschreiben will. Bevor ihr Selin antwortet, müsst ihr klären, <strong>wer</strong> im Träger für sie zuständig ist, <strong>welche Regeln</strong> für ihr Arbeitsverhältnis gelten und <strong>welche Regel gewinnt</strong>, wenn sie sich widersprechen.</p>' }
        ]
      },
      {
        id: 'k1', nr: 'Kapitel 1', titel: 'Lagebesprechung: Wer ermittelt hier?', teaser: 'Die acht Aufgaben der Personalabteilung.',
        bloecke: [
          { t: 'text', html: '<p>Die Personalabteilung der Rieser Lebenshilfe kümmert sich um alles, was mit den Menschen im Kraterkrümel zu tun hat – vom ersten Bewerbungsgespräch bis zum Arbeitszeugnis. Dabei muss sie stets die <strong>arbeits- und tarifrechtlichen Regelungen</strong> beachten.</p>' },
          { t: 'figur', art: 'mindmap', titel: 'Mindmap · Aufgaben der Personalabteilung', daten: {
            zentrum: 'Personal-\nabteilung',
            aeste: [
              { t: 'Personalbedarf', s: 'Wie viele Kräfte brauchen wir? (Anstellungsschlüssel)' },
              { t: 'Beschaffung & Einsatz', s: 'Anzeige, Auswahl, Einstellung, Gruppe zuteilen' },
              { t: 'Verwaltung & Statistik', s: 'Personalakte, Urlaub, Krankenstand, Fluktuation' },
              { t: 'Personalentwicklung', s: 'Fortbildung, Weiterqualifizierung' },
              { t: 'Beendigung', s: 'Befristung, Kündigung, Arbeitszeugnis' },
              { t: 'Anreizsysteme', s: 'Zuschüsse, Teamtag, flexible Dienstzeiten' },
              { t: 'Entgeltermittlung', s: 'Gehalt, Zuschläge, Sozialversicherung' },
              { t: 'Beurteilung', s: 'nach festen Kriterien, nicht nach Sympathie' }
            ],
            fuss: 'Grundlage für alles: arbeits- und tarifrechtliche Regelungen'
          } },
          { t: 'task', id: 'a1' },
          { t: 'task', id: 'a1b' }
        ]
      },
      {
        id: 'k2', nr: 'Kapitel 2', titel: 'Spur 1: Wer ist hier eigentlich Arbeitnehmer?', teaser: 'Gebiete des Arbeitsrechts und der Arbeitnehmerbegriff.',
        bloecke: [
          { t: 'text', html: '<p>Wer arbeitet, braucht in der Regel das Einkommen und sitzt gegenüber dem Arbeitgeber am kürzeren Hebel. Das Arbeitsrecht schützt deshalb vor allem den Arbeitnehmer. Es besteht aus zwei großen Gebieten: dem [[Individualarbeitsrecht]] und dem [[Kollektivarbeitsrecht]].</p>' },
          { t: 'figur', art: 'baum', titel: 'Infografik · Die zwei Gebiete des Arbeitsrechts', daten: {
            wurzel: 'Arbeitsrecht',
            zweige: [
              { t: 'Individualarbeitsrecht', s: 'Arbeitgeber ↔ einzelner Arbeitnehmer', blaetter: ['Arbeitsvertragsrecht', 'Arbeitsschutzrecht'] },
              { t: 'Kollektivarbeitsrecht', s: 'Gruppen regeln Bedingungen für viele', blaetter: ['Betriebsverfassungsrecht', 'Tarifvertragsrecht', 'Arbeitskampfrecht'] }
            ]
          } },
          { t: 'task', id: 'a2a' },
          { t: 'text', html: '<p><strong>Wann gilt Arbeitsrecht? – Nur für Arbeitnehmer.</strong> [[Arbeitnehmer]] ist, wer im Dienst eines anderen zur Leistung [[weisungsgebunden|weisungsgebundener]], fremdbestimmter Arbeit in persönlicher Abhängigkeit verpflichtet ist (§ 611a Abs. 1 BGB). Entscheidend ist, wie die Arbeit <em>tatsächlich</em> abläuft – nicht die Überschrift im Vertrag. Ein „Honorarvertrag“ macht niemanden automatisch zum Selbstständigen ([[Scheinselbstständigkeit]]).</p>' },
          { t: 'figur', art: 'flow', titel: 'Flussdiagramm · Ist diese Person Arbeitnehmer?', daten: {
            schritte: [
              { frage: 'Arbeitet die Person im Dienst eines anderen – gegen Entgelt?', nein: 'Kein Arbeitnehmer (z. B. Ehrenamt)' },
              { frage: 'Bestimmt ein anderer Inhalt, Zeit und Ort der Arbeit (weisungsgebunden)?', nein: 'Kein Arbeitnehmer (selbstständig)' },
              { frage: 'Ist sie in die fremde Organisation eingebunden (persönliche Abhängigkeit)?', nein: 'Kein Arbeitnehmer (selbstständig)' }
            ],
            ja: 'Arbeitnehmer → Arbeitsrecht gilt (gegenüber genau diesem Arbeitgeber)',
            hinweis: 'Es zählt die tatsächliche Durchführung, nicht die Bezeichnung im Vertrag (§ 611a Abs. 1 BGB).'
          } },
          { t: 'task', id: 'a2b' },
          { t: 'task', id: 'u5' }
        ]
      },
      {
        id: 'k3', nr: 'Kapitel 3', titel: 'Spur 2: Muss Selin einfach unterschreiben?', teaser: 'Vertragsfreiheit und ihre Grenzen.',
        bloecke: [
          { t: 'text', html: '<p>Ein Arbeitsvertrag kommt durch zwei übereinstimmende [[Willenserklärung|Willenserklärungen]] zustande: [[Antrag]] (§ 145 BGB) und [[Annahme]] (§ 147 BGB) – etwa das Vertragsangebot des Trägers und Selins Zusage. Grundsätzlich gilt die [[Vertragsfreiheit]]. Sie hat drei Bestandteile – aber überall setzt der Gesetzgeber Grenzen.</p>' },
          { t: 'figur', art: 'saeulen', titel: 'Infografik · Drei Freiheiten – drei Grenzen', daten: {
            dach: 'Vertragsfreiheit',
            saeulen: [
              { t: 'Abschlussfreiheit', f: 'OB und mit WEM?', grenzen: ['Kinderarbeit verboten (§ 5 JArbSchG)', 'Diskriminierungsverbot (AGG)', 'Quote für schwerbehinderte Menschen (§ 154 SGB IX)', 'Kita: Führungszeugnis (§ 72a SGB VIII), Masernnachweis (§ 20 Abs. 9 IfSG)'] },
              { t: 'Inhaltsfreiheit', f: 'WAS steht drin?', grenzen: ['Mindestlohn (MiLoG)', 'Mindesturlaub (BUrlG)', 'Höchstarbeitszeit (ArbZG)', 'Entgeltfortzahlung (EFZG), Kündigungsschutz (KSchG)', 'Tarifvertrag, Betriebsvereinbarung'] },
              { t: 'Formfreiheit', f: 'WIE geschlossen?', grenzen: ['Nachweisgesetz (§ 2 NachwG)', 'Befristung nur schriftlich (§ 14 Abs. 4 TzBfG)', 'Kündigung nur schriftlich (§ 623 BGB)'] }
            ],
            fundament: 'Warum? Arbeitnehmer sind meist die schwächere Vertragspartei – niemand soll ausgebeutet werden.'
          } },
          { t: 'hinweis', html: '<strong>Zahlen-Check:</strong> Der gesetzliche [[Mindestlohn]] beträgt seit 1. Januar 2026 13,90 € und steigt zum 1. Januar 2027 auf 14,60 € brutto je Zeitstunde. Selin fängt am 1. Februar 2027 an.' },
          { t: 'task', id: 'a3' },
          { t: 'task', id: 'u6' }
        ]
      },
      {
        id: 'k4', nr: 'Kapitel 4', titel: 'Spur 3: Das Rätsel der Urlaubstage', teaser: 'Rangfolge der Regelwerke und Günstigkeitsprinzip.',
        bloecke: [
          { t: 'text', html: '<p>Was im Arbeitsverhältnis gilt, steht nicht nur im Arbeitsvertrag. Gesetze, [[Tarifvertrag]] und [[Betriebsvereinbarung]] wirken mit. Für Konflikte gilt eine [[Rangfolge]]: Das höherrangige Regelwerk geht vor.</p>' },
          { t: 'figur', art: 'pyramide', titel: 'Infografik · Die Rangfolge der Regelwerke', daten: {
            stufen: ['Grundgesetz & EU-Recht', 'Bundes- und Landesgesetze', 'Rechtsverordnungen', 'Tarifverträge', 'Betriebsvereinbarungen', 'Arbeitsvertrag', 'Weisungsrecht des Arbeitgebers'],
            pfeil: 'Abweichen nach unten nur zugunsten des Arbeitnehmers'
          } },
          { t: 'text', html: '<p><strong>[[Günstigkeitsprinzip]]:</strong> Weil das Arbeitsrecht den Arbeitnehmer schützt, darf von dieser Rangfolge nur zu seinen Gunsten abgewichen werden. Ein rangniedrigeres Regelwerk darf also <em>mehr</em> bieten als das höhere – aber nicht weniger. Beispiel: Der Tarifvertrag sieht 3.000 € Gehalt vor. Im Arbeitsvertrag dürfen 3.200 € stehen – 2.800 € wären unwirksam.</p><p class="klein">Annahme für diese Akte: Der [[Haustarifvertrag]] der Rieser Lebenshilfe gilt für alle Beschäftigten des Trägers. Wann ein Tarifvertrag tatsächlich gilt, klärt Akte 2.</p>' },
          { t: 'task', id: 'merke' },
          { t: 'animation', titel: 'Erklärsequenz · 24 Werktage sind nicht 24 Arbeitstage', daten: 'urlaub' },
          { t: 'beweis2', titel: 'Beweisstücke 2–4 · Die drei Regelwerke', html: '<p><strong>BUrlG § 3:</strong> (1) Der Urlaub beträgt jährlich mindestens 24 Werktage. (2) Als Werktage gelten alle Kalendertage, die nicht Sonn- oder gesetzliche Feiertage sind.</p><p><strong>Haustarifvertrag Rieser Lebenshilfe § 26 (1):</strong> […] Bei Verteilung der wöchentlichen Arbeitszeit auf fünf Tage in der Kalenderwoche beträgt der Urlaubsanspruch in jedem Kalenderjahr 30 Arbeitstage.</p><p><strong>Vertragsentwurf § 6:</strong> Der Arbeitnehmer hat Anspruch auf einen gesetzlichen Mindesturlaub von derzeit 20 Arbeitstagen im Kalenderjahr – ausgehend von einer Fünf-Tage-Woche. Der Arbeitgeber gewährt zusätzlich einen vertraglichen Urlaub von weiteren 0 Arbeitstagen.</p>' },
          { t: 'figur', art: 'flow', titel: 'Flussdiagramm · Welche Regel gilt?', daten: {
            schritte: [
              { frage: 'Gleiche Einheit? Werktage (Mo–Sa) in Arbeitstage (Mo–Fr) umrechnen.', nein: null },
              { frage: 'Widersprechen sich zwei Regelwerke?', nein: 'Es gilt die vereinbarte Regel' },
              { frage: 'Ist das rangniedrigere Regelwerk für den Arbeitnehmer günstiger?', nein: 'Das ranghöhere Regelwerk gilt' }
            ],
            ja: 'Das günstigere, rangniedrigere Regelwerk gilt (Günstigkeitsprinzip)',
            hinweis: 'Prüft nacheinander: Einheit → Rang → Günstigkeit.'
          } },
          { t: 'task', id: 'a4' },
          { t: 'task', id: 'u2b' }
        ]
      },
      {
        id: 'k5', nr: 'Kapitel 5', titel: 'Die Presse berichtet', teaser: 'Echte Schlagzeilen zu unserem Fall.',
        bloecke: [
          { t: 'text', html: '<p>Selins Fall ist erfunden – die Themen dahinter stehen in den Nachrichten. Lest die Schlagzeilen und überlegt, welche Spur aus unserer Akte jeweils betroffen ist.</p>' },
          { t: 'presse' }
        ]
      },
      {
        id: 'k6', nr: 'Kapitel 6', titel: 'Verhör der Experten', teaser: 'Diskussionsfragen für euer Team.',
        bloecke: [
          { t: 'text', html: '<p>Diskutiert zu zweit oder in der Gruppe. Diese Fragen werden nicht bewertet – haltet aber eure stärksten Argumente fest. Ihr könnt sie im Schlussplädoyer gebrauchen.</p>' },
          { t: 'diskussion' }
        ]
      },
      {
        id: 'k7', nr: 'Kapitel 7', titel: 'Die Auflösung', teaser: 'Die Antwort an Selin.',
        bloecke: [
          { t: 'aufloesung' }
        ]
      },
      {
        id: 'k8', nr: 'Epilog', titel: 'Schlussplädoyer', teaser: 'Eure offene Frage – und eure Ergebnis-Karte.',
        bloecke: [
          { t: 'finale' }
        ]
      }
    ],

    tasks: {
      a1: {
        titel: 'Ermittlungsschritt 1 · Wer ist zuständig?', type: 'assign', zielLabel: 'Aufgabe der Personalabteilung',
        prompt: 'Ordnet jede Situation aus dem Alltag der Personalabteilung der passenden Aufgabe zu. Jede Aufgabe kommt genau einmal vor.',
        items: [
          { id: 'A', label: 'A · Nach dem ersten Dienstjahr schreibt Nadine Brenner für Jonas eine Beurteilung nach festen Kriterien: Fachkompetenz, Zusammenarbeit mit den Eltern, Zuverlässigkeit – nicht nach Sympathie.' },
          { id: 'B', label: 'B · Im September melden sich zwölf weitere Krippenkinder an. Die Personalabteilung rechnet mit dem Anstellungsschlüssel aus, wie viele zusätzliche Fach- und Ergänzungskräfte nötig werden.' },
          { id: 'C', label: 'C · Am Monatsende werden die Gehälter samt Zuschlägen, vermögenswirksamen Leistungen und Sozialversicherungsbeiträgen berechnet und überwiesen.' },
          { id: 'D', label: 'D · Die Elternzeitvertretung ist auf ein Jahr befristet. Die Personalabteilung bereitet das Vertragsende vor und stellt das Arbeitszeugnis aus.' },
          { id: 'E', label: 'E · Anna Reiter besucht auf Kosten des Trägers die Fortbildung „Inklusive Pädagogik“. Selin soll sich später zur Erzieherin weiterqualifizieren.' },
          { id: 'F', label: 'F · Für eine freie Krippenstelle wird eine Anzeige geschaltet. Die Bewerbungen werden gesichtet; nach der Einstellung teilt die Personalabteilung die neue Kollegin der Gruppe „Krümelnest“ zu.' },
          { id: 'G', label: 'G · Alle Beschäftigten bekommen einen Zuschuss zum Deutschlandticket, einen Teamtag pro Jahr und flexible Dienstzeiten – damit sie gern im Kraterkrümel arbeiten.' },
          { id: 'H', label: 'H · Die Personalabteilung führt die Personalakten, trägt Urlaub und Krankheitstage ein und wertet für den Jahresbericht Krankenstand und Fluktuation aus.' }
        ],
        targets: AUFGABEN_PA,
        solution: { A: 'beurteilung', B: 'bedarf', C: 'entgelt', D: 'beendigung', E: 'entwicklung', F: 'beschaffung', G: 'motivation', H: 'verwaltung' },
        errors: [{ when: { A: 'entwicklung' }, code: 'BEURTEILUNG_ENTWICKLUNG' }, { when: { E: 'beurteilung' }, code: 'BEURTEILUNG_ENTWICKLUNG' }],
        hilfen: [
          'Sucht in jeder Situation das Schlüsselwort: „Anstellungsschlüssel“, „Anzeige“, „Personalakte“, „Fortbildung“, „befristet“, „Zuschuss“, „Gehälter“, „Kriterien“.',
          '<strong>Fluktuation</strong> = wie viele Beschäftigte gehen und neu kommen. <strong>Anreizsystem</strong> = Vorteile, die zum Bleiben motivieren. <strong>Anstellungsschlüssel</strong> = Verhältnis von Fachkräften zu betreuten Kindern.',
          'Geht in zwei Runden vor: Ordnet zuerst die eindeutigen Fälle zu (C Gehälter, D Vertragsende, F Anzeige). Die übrigen fünf Situationen passen dann nur noch auf die restlichen fünf Aufgaben.'
        ]
      },
      a1b: {
        titel: 'Ermittlungsschritt 2 · Und in Selins Fall?', type: 'choice', points: 2,
        prompt: 'Welche Aufgaben der Personalabteilung stecken <em>vor allem</em> in Selins Fall (Ermittlungsfrage a)?',
        options: [
          'Entgeltermittlung und objektive Personalbeurteilung',
          'Beschaffung und Einsatz (Vertrag, Einstellung) sowie Personalverwaltung (Urlaubsanspruch, Personalakte)',
          'Ermittlung des Personalbedarfs und Motivation durch Anreizsysteme',
          'Personalentwicklung und Beendigung von Arbeitsverhältnissen'
        ],
        solution: 1,
        hilfen: [
          'Was passiert mit Selin gerade? Sie soll eingestellt werden – und hat eine Frage zu ihrem Urlaub.',
          '<strong>Beschaffung</strong> umfasst auch den Vertragsabschluss. Die <strong>Personalverwaltung</strong> führt Urlaubsansprüche und Personalakten.',
          'Streicht alle Paare, in denen eine Aufgabe vorkommt, die erst später im Arbeitsleben wichtig wird (Beurteilung, Fortbildung, Ende des Vertrags).'
        ]
      },
      a2a: {
        titel: 'Ermittlungsschritt 3 · Individuell oder kollektiv?', type: 'assign', zielLabel: 'Gebiet',
        prompt: 'Ordnet die Beispiele dem Individual- oder dem Kollektivarbeitsrecht zu.',
        items: [
          { id: 'b1', label: '1 · Selins Arbeitsvertrag' },
          { id: 'b2', label: '2 · Verhandlungen über den Haustarifvertrag' },
          { id: 'b3', label: '3 · Jugendarbeitsschutzgesetz' },
          { id: 'b4', label: '4 · Wahl des Betriebsrats' },
          { id: 'b5', label: '5 · Warnstreik der Kita-Beschäftigten' },
          { id: 'b6', label: '6 · Mutterschutz für eine schwangere Erzieherin' }
        ],
        targets: [{ id: 'ind', label: 'Individualarbeitsrecht' }, { id: 'kol', label: 'Kollektivarbeitsrecht' }],
        solution: { b1: 'ind', b2: 'kol', b3: 'ind', b4: 'kol', b5: 'kol', b6: 'ind' },
        errors: [{ when: { b3: 'kol' }, code: 'SCHUTZ_KOLLEKTIV' }, { when: { b6: 'kol' }, code: 'SCHUTZ_KOLLEKTIV' }],
        hilfen: [
          'Fragt bei jedem Beispiel: Geht es um das Verhältnis zwischen dem Arbeitgeber und <em>einem</em> Arbeitnehmer – oder handeln <em>Gruppen</em> (Gewerkschaft, Betriebsrat, Belegschaft)?',
          '<strong>Arbeitsschutzrecht</strong> (z. B. Jugendarbeitsschutz, Mutterschutz) schützt den einzelnen Arbeitnehmer – es gehört zum Individualarbeitsrecht, auch wenn es viele betrifft.',
          'Kollektiv sind genau drei Beispiele: eines zum Tarifvertragsrecht, eines zum Betriebsverfassungsrecht, eines zum Arbeitskampfrecht.'
        ]
      },
      a2b: {
        titel: 'Ermittlungsschritt 4 · Vier Verdächtige', type: 'table',
        prompt: 'Entscheidet für jede Person, ob sie Arbeitnehmer im Sinne von § 611a BGB ist, und wählt die passende Begründung.',
        cols: ['Person und Situation', 'Arbeitnehmer?', 'Begründung'],
        rows: [
          { label: '<strong>Jonas</strong>, Erzieher im Kraterkrümel: Dienstplan von Nadine Brenner, feste Gruppe, Gehalt jeden Monat.', cells: ['jonas', 'jonasB'] },
          { label: '<strong>Frau Kaiser</strong>, Musikpädagogin: kommt mittwochs zum „Musikgarten“, bestimmt Inhalte und Methoden selbst, arbeitet auch für zwei andere Kitas, schreibt Rechnungen, bringt eigene Instrumente mit.', cells: ['kaiser', 'kaiserB'] },
          { label: '<strong>Hannelore</strong>, Vorlesepatin: liest freiwillig einmal pro Woche vor, bekommt kein Entgelt, kommt, wann es ihr passt.', cells: ['hanne', 'hanneB'] },
          { label: '<strong>Herr Berger</strong>, Reinigungskraft: putzt täglich nach Feierabend im Kraterkrümel, ist bei der Glanzwerk GmbH angestellt und bekommt Anweisungen von seiner Vorarbeiterin dort.', cells: ['berger', 'bergerB'] }
        ],
        fields: (function () {
          var an = ['ja – bei der Rieser Lebenshilfe', 'ja – aber bei einem anderen Arbeitgeber', 'nein'];
          var gr = ['weisungsgebunden, fremdbestimmt, feste Vergütung', 'frei in Inhalt und Zeit, mehrere Auftraggeber, Rechnungen', 'ehrenamtlich, kein Entgelt, keine Weisungsbindung', 'angestellt und weisungsgebunden – aber bei einer Fremdfirma'];
          return {
            jonas: { kind: 'select', options: an, solution: an[0] }, jonasB: { kind: 'select', options: gr, solution: gr[0] },
            kaiser: { kind: 'select', options: an, solution: an[2] }, kaiserB: { kind: 'select', options: gr, solution: gr[1] },
            hanne: { kind: 'select', options: an, solution: an[2] }, hanneB: { kind: 'select', options: gr, solution: gr[2] },
            berger: { kind: 'select', options: an, solution: an[1] }, bergerB: { kind: 'select', options: gr, solution: gr[3] }
          };
        })(),
        errors: [
          { when: { berger: 'ja – bei der Rieser Lebenshilfe' }, code: 'FALSCHER_ARBEITGEBER' },
          { when: { kaiser: 'ja – bei der Rieser Lebenshilfe' }, code: 'ARBEITNEHMER_MERKMALE' }
        ],
        hilfen: [
          'Prüft jede Person mit dem Flussdiagramm oben: Entgelt? Weisungen? Eingebunden? – Und bei wem genau?',
          '<strong>Weisungsgebunden</strong> = ein anderer bestimmt Inhalt, Zeit und Ort der Arbeit. <strong>Persönliche Abhängigkeit</strong> = man ist in eine fremde Organisation eingegliedert (Dienstplan, feste Gruppe).',
          'Bei Herrn Berger lohnt ein zweiter Blick: Er arbeitet zwar im Kraterkrümel – aber wer gibt ihm die Anweisungen, und wer zahlt ihn?'
        ]
      },
      u5: {
        titel: 'Übung · Gilt das deutsche Arbeitsrecht?', type: 'table',
        prompt: 'Entscheidet, ob das deutsche Arbeitsrecht in den folgenden Fällen gilt.',
        cols: ['Fall', 'Arbeitsrecht gilt?'],
        rows: [
          { label: 'a) Im Kraterkrümel arbeiten außer Jonas zurzeit 13 weitere Beschäftigte und 2 Auszubildende.', cells: ['u5a'] },
          { label: 'b) Die Musikpädagogin Frau Kaiser kommt auf Honorarbasis, gestaltet den „Musikgarten“ frei, arbeitet auch für andere Kitas und stellt Rechnungen.', cells: ['u5b'] },
          { label: 'c) Die Reinigungskräfte im Kraterkrümel sind bei der Glanzwerk GmbH angestellt.', cells: ['u5c'] }
        ],
        fields: (function () {
          var o = ['ja', 'ja – aber im Verhältnis zu einem anderen Arbeitgeber', 'nein'];
          return { u5a: { kind: 'select', options: o, solution: o[0] }, u5b: { kind: 'select', options: o, solution: o[2] }, u5c: { kind: 'select', options: o, solution: o[1] } };
        })(),
        hilfen: [
          'Arbeitsrecht gilt nur für Arbeitnehmer – und immer im Verhältnis zu ihrem eigenen Arbeitgeber.',
          '<strong>Auszubildende</strong> sind arbeitsrechtlich ebenfalls geschützt. <strong>Honorarbasis</strong> allein entscheidet nichts – es zählt, wie die Arbeit tatsächlich abläuft.',
          'Nutzt eure Ergebnisse aus Ermittlungsschritt 4: Frau Kaiser und Herr Berger kennt ihr schon.'
        ]
      },
      a3: {
        titel: 'Ermittlungsschritt 5 · Vier Vorhaben auf dem Prüfstand', type: 'table',
        prompt: 'Ordnet jeder Situation die betroffene Freiheit zu, nennt die Grenze samt Gesetz und entscheidet, ob das Vorhaben erlaubt ist.',
        cols: ['Situation', 'Freiheit', 'Grenze (Gesetz)', 'Ergebnis'],
        rows: [
          { label: '<strong>S1</strong> Nadine Brenner möchte einen Bewerber nicht einstellen, weil er mit 58 Jahren „zu alt für die Krippe“ sei.', cells: ['s1f', 's1g', 's1e'] },
          { label: '<strong>S2</strong> Der Träger bietet einer Küchenhilfe ab Januar 2027 einen Stundenlohn von 9 € brutto an. Sie ist einverstanden.', cells: ['s2f', 's2g', 's2e'] },
          { label: '<strong>S3</strong> Die Kita und eine neue Erzieherin einigen sich per Handschlag auf Beginn, Aufgaben und Gehalt. Es gibt noch nichts Schriftliches.', cells: ['s3f', 's3g', 's3e'] },
          { label: '<strong>S4</strong> Ein Bewerber, Jahrgang 1998, will als Erzieher anfangen, aber weder ein erweitertes Führungszeugnis noch einen Masernnachweis vorlegen.', cells: ['s4f', 's4g', 's4e'] }
        ],
        fields: (function () {
          var f = ['Abschlussfreiheit', 'Inhaltsfreiheit', 'Formfreiheit'];
          var g = ['Diskriminierungsverbot (AGG)', 'Mindestlohngesetz (MiLoG)', 'Nachweisgesetz (§ 2 NachwG)', '§ 72a SGB VIII und § 20 Abs. 9 IfSG'];
          var e = ['erlaubt', 'nicht erlaubt', 'Vertrag wirksam – aber schriftlicher Nachweis nötig', 'nicht erlaubt – der Träger darf ihn gar nicht beschäftigen'];
          return {
            s1f: { kind: 'select', options: f, solution: f[0] }, s1g: { kind: 'select', options: g, solution: g[0] }, s1e: { kind: 'select', options: e, solution: e[1] },
            s2f: { kind: 'select', options: f, solution: f[1] }, s2g: { kind: 'select', options: g, solution: g[1] }, s2e: { kind: 'select', options: e, solution: e[1] },
            s3f: { kind: 'select', options: f, solution: f[2] }, s3g: { kind: 'select', options: g, solution: g[2] }, s3e: { kind: 'select', options: e, solution: e[2] },
            s4f: { kind: 'select', options: f, solution: f[0] }, s4g: { kind: 'select', options: g, solution: g[3] }, s4e: { kind: 'select', options: e, solution: e[3] }
          };
        })(),
        errors: [
          { when: { s2e: 'erlaubt' }, code: 'EINVERSTAENDNIS_MINDESTLOHN' },
          { when: { s3e: 'nicht erlaubt' }, code: 'FORMFREIHEIT_MUENDLICH' },
          { when: { s1e: 'erlaubt' }, code: 'AGG_ALTER' }
        ],
        hilfen: [
          'Fragt bei jeder Situation: Geht es um das OB/mit WEM (Abschluss), um das WAS (Inhalt) oder um das WIE (Form)?',
          '<strong>AGG</strong> = Allgemeines Gleichbehandlungsgesetz (keine Benachteiligung z. B. wegen des Alters). <strong>MiLoG</strong>: ab 1.1.2027 mindestens 14,60 €. <strong>NachwG</strong>: wesentliche Vertragsbedingungen müssen nachgewiesen werden.',
          'Achtung bei S2: Das Einverständnis der Küchenhilfe ändert nichts. Und bei S3: Ein mündlicher Vertrag ist durch Antrag und Annahme zustande gekommen – was fehlt trotzdem noch?'
        ]
      },
      u6: {
        titel: 'Übung ★ · Selins Stundenlohn', type: 'choice', points: 2,
        prompt: 'Im Vertragsentwurf für Selin steht ein Stundenlohn von 8 € brutto, Beginn 1. Februar 2027. Wie beurteilt ihr diese Vereinbarung?',
        options: [
          'Wirksam – Selin kann ja frei entscheiden, ob sie unterschreibt (Abschlussfreiheit).',
          'Insoweit unwirksam – die Inhaltsfreiheit ist durch das Mindestlohngesetz begrenzt; Selin hat Anspruch auf mindestens 14,60 €.',
          'Unwirksam – der ganze Vertrag ist nichtig, Selin ist nicht eingestellt.',
          'Wirksam bis Ende 2026, danach gilt automatisch der Tariflohn.'
        ],
        solution: 1,
        errors: [{ when: { answer: 0 }, code: 'EINVERSTAENDNIS_MINDESTLOHN' }],
        hilfen: [
          'Um welche Freiheit geht es, wenn über die Höhe des Lohns gesprochen wird?',
          '<strong>§ 3 MiLoG:</strong> Vereinbarungen, die den Anspruch auf Mindestlohn unterschreiten, sind <em>insoweit</em> unwirksam – also nur dieser Teil.',
          'Schaut auf das Datum des Arbeitsbeginns und vergleicht mit dem Zahlen-Check oben.'
        ]
      },
      merke: {
        titel: 'Merke · Das Günstigkeitsprinzip in einem Satz', type: 'cloze',
        prompt: 'Vervollständigt den Merksatz.',
        text: 'Das höherrangige Regelwerk {{g1}}. Nach dem {{g2}} darf davon nur zugunsten des {{g3}} abgewichen werden: Ein rangniedrigeres Regelwerk darf {{g4}} bieten, aber nicht {{g5}}.',
        gaps: {
          g1: ['geht vor', 'tritt zurück', 'gilt nur auf Antrag'],
          g2: ['Günstigkeitsprinzip', 'Weisungsrecht', 'Nachweisgesetz'],
          g3: ['Arbeitgebers', 'Arbeitnehmers', 'Betriebsrats'],
          g4: ['weniger', 'mehr', 'dasselbe'],
          g5: ['mehr', 'weniger', 'dasselbe']
        },
        solution: { g1: 'geht vor', g2: 'Günstigkeitsprinzip', g3: 'Arbeitnehmers', g4: 'mehr', g5: 'weniger' },
        hilfen: [
          'Wen will das Arbeitsrecht schützen? Daraus ergibt sich, in welche Richtung abgewichen werden darf.',
          '<strong>Rangfolge</strong> = Reihenfolge der Regelwerke von oben (Grundgesetz) nach unten (Weisungsrecht). <strong>Günstigkeitsprinzip</strong> = Abweichung nur zum Vorteil des Arbeitnehmers.',
          'Denkt an das Gehaltsbeispiel: Tarif 3.000 €, Vertrag 3.200 € erlaubt, 2.800 € unwirksam.'
        ]
      },
      a4: {
        titel: 'Ermittlungsschritt 6 · Selins Urlaub', type: 'table',
        prompt: 'Löst Ermittlungsfrage b: Rechnet alle Angaben in Arbeitstage einer Fünf-Tage-Woche um, bringt die Regelwerke in die Rangfolge (1 = höchster Rang) und entscheidet, wie viele Urlaubstage Selin zustehen.',
        cols: ['Regelwerk', 'Was steht dort?', 'in Arbeitstagen', 'Rang'],
        rows: [
          { label: '<strong>Gesetz</strong> (BUrlG § 3)', info: '24 Werktage', cells: ['gesetzAT', 'rangGesetz'] },
          { label: '<strong>Haustarifvertrag</strong> (§ 26)', info: '30 Arbeitstage', cells: ['tarifAT', 'rangTarif'] },
          { label: '<strong>Arbeitsvertrag</strong> (Entwurf § 6)', info: '20 Arbeitstage', cells: ['vertragAT', 'rangVertrag'] },
          { label: '<strong>Ergebnis:</strong> Selin hat Anspruch auf … Arbeitstage Urlaub.', cells: ['anspruch'] }
        ],
        fields: {
          gesetzAT: { kind: 'number', solution: 20 }, rangGesetz: { kind: 'select', options: ['1', '2', '3'], solution: '1' },
          tarifAT: { kind: 'number', solution: 30 }, rangTarif: { kind: 'select', options: ['1', '2', '3'], solution: '2' },
          vertragAT: { kind: 'number', solution: 20 }, rangVertrag: { kind: 'select', options: ['1', '2', '3'], solution: '3' },
          anspruch: { kind: 'number', solution: 30, points: 2 }
        },
        errors: [
          { when: { gesetzAT: 24 }, code: 'WERKTAG_ARBEITSTAG' },
          { when: { anspruch: 24 }, code: 'WERKTAG_ARBEITSTAG' },
          { when: { anspruch: 20 }, code: 'VERTRAG_STATT_GUENSTIGKEIT' }
        ],
        hilfen: [
          'Vorsicht, Falle! Das Gesetz spricht von <em>Werktagen</em>, Tarif und Vertrag von <em>Arbeitstagen</em>. Vergleicht erst, wenn alles in derselben Einheit steht.',
          '<strong>Werktage</strong> = Montag bis Samstag (6 pro Woche). <strong>Arbeitstage</strong> bei einer Fünf-Tage-Woche = Montag bis Freitag (5 pro Woche).',
          '24 Werktage sind 4 Wochen Urlaub. Wie viele Arbeitstage sind 4 Wochen bei 5 Arbeitstagen pro Woche? Danach: Rangfolge aus der Pyramide – und dann das Günstigkeitsprinzip anwenden.'
        ]
      },
      u2b: {
        titel: 'Übung · Die Grippewelle', type: 'choice', points: 2,
        prompt: 'Jonas arbeitet in Vollzeit an fünf Tagen pro Woche. Wegen einer Grippewelle im Team will die Geschäftsführung (Matthias Huber) Jonas’ Urlaub im Arbeitsvertrag auf 20 Arbeitstage kürzen. Ist das rechtlich möglich?',
        options: [
          'Ja – 20 Arbeitstage entsprechen genau dem gesetzlichen Mindesturlaub.',
          'Ja – in einer Notlage darf der Arbeitgeber über sein Weisungsrecht den Urlaub kürzen.',
          'Nein – der Vertrag darf vom Tarifvertrag (30 Arbeitstage) nur zugunsten von Jonas abweichen, ihn also nicht unterschreiten.',
          'Nein – Urlaub darf grundsätzlich nie vertraglich geregelt werden.'
        ],
        solution: 2,
        errors: [{ when: { answer: 0 }, code: 'GESETZ_STATT_TARIF' }, { when: { answer: 1 }, code: 'WEISUNGSRECHT_UEBERSCHAETZT' }],
        hilfen: [
          'Welches Regelwerk liegt in der Rangfolge zwischen Gesetz und Arbeitsvertrag?',
          '<strong>Weisungsrecht</strong> (§ 106 GewO): Der Arbeitgeber bestimmt Inhalt, Ort und Zeit der Arbeit nur, soweit Vertrag, Tarifvertrag, Betriebsvereinbarung oder Gesetz nichts festlegen.',
          'Dass 20 Tage das gesetzliche Minimum erfüllen, reicht nicht: Prüft, ob der Vertrag den Tarifvertrag unterschreitet.'
        ]
      }
    },

    fehlertexte: {
      WERKTAG_ARBEITSTAG: 'Werktage (Mo–Sa) mit Arbeitstagen (Mo–Fr) verwechselt: 24 Werktage = 20 Arbeitstage.',
      VERTRAG_STATT_GUENSTIGKEIT: 'Arbeitsvertrag angewendet, obwohl der ranghöhere Tarifvertrag günstiger ist.',
      GESETZ_STATT_TARIF: 'Nur mit dem Gesetz verglichen, den Tarifvertrag übersehen.',
      WEISUNGSRECHT_UEBERSCHAETZT: 'Weisungsrecht überschätzt: Es steht in der Rangfolge ganz unten.',
      BEURTEILUNG_ENTWICKLUNG: 'Personalbeurteilung und Personalentwicklung verwechselt.',
      SCHUTZ_KOLLEKTIV: 'Arbeitsschutz (Jugend-/Mutterschutz) für Kollektivarbeitsrecht gehalten.',
      FALSCHER_ARBEITGEBER: 'Arbeitnehmer der Fremdfirma dem Träger zugeordnet.',
      ARBEITNEHMER_MERKMALE: 'Selbstständige Honorarkraft für Arbeitnehmerin gehalten.',
      EINVERSTAENDNIS_MINDESTLOHN: 'Einverständnis für ausreichend gehalten – Mindestlohn ist nicht verhandelbar.',
      FORMFREIHEIT_MUENDLICH: 'Mündlichen Arbeitsvertrag für unwirksam gehalten (Formfreiheit).',
      AGG_ALTER: 'Ablehnung wegen des Alters für zulässig gehalten (AGG).'
    },

    glossar: {
      'Individualarbeitsrecht': 'Regelt die Beziehung zwischen dem Arbeitgeber und dem einzelnen Arbeitnehmer: Arbeitsvertragsrecht und Arbeitsschutzrecht.',
      'Kollektivarbeitsrecht': 'Regelt die Beziehungen von Gruppen: Gewerkschaften, Arbeitgeberverbände, Betriebsrat. Dazu gehören Tarifvertrags-, Betriebsverfassungs- und Arbeitskampfrecht.',
      'Arbeitnehmer': 'Wer im Dienst eines anderen zur Leistung weisungsgebundener, fremdbestimmter Arbeit in persönlicher Abhängigkeit verpflichtet ist (§ 611a Abs. 1 BGB).',
      'weisungsgebunden': 'Wer nicht im Wesentlichen frei seine Tätigkeit gestalten und seine Arbeitszeit bestimmen kann (§ 611a Abs. 1 BGB).',
      'Scheinselbstständigkeit': 'Jemand wird als „frei“ oder „Honorarkraft“ bezeichnet, arbeitet tatsächlich aber wie ein Arbeitnehmer. Dann gilt trotzdem das Arbeitsrecht.',
      'Willenserklärung': 'Äußerung, mit der jemand eine Rechtsfolge herbeiführen will, z. B. „Ich biete Ihnen die Stelle an“.',
      'Antrag': 'Das Vertragsangebot. Wer es abgibt, ist daran gebunden (§ 145 BGB).',
      'Annahme': 'Die Zustimmung zum Antrag. Erst mit ihr ist der Vertrag geschlossen (§ 147 BGB: rechtzeitig).',
      'Vertragsfreiheit': 'Jeder darf selbst entscheiden, ob, mit wem, mit welchem Inhalt und in welcher Form er einen Vertrag schließt – im Arbeitsrecht mit vielen Grenzen.',
      'Mindestlohn': 'Gesetzliche Lohnuntergrenze (MiLoG): 13,90 € seit 1.1.2026, 14,60 € brutto je Stunde ab 1.1.2027. Niedrigere Vereinbarungen sind insoweit unwirksam (§ 3 MiLoG).',
      'Tarifvertrag': 'Schriftlicher Vertrag zwischen Gewerkschaft und Arbeitgeberverband bzw. einzelnem Arbeitgeber über Löhne und Arbeitsbedingungen.',
      'Haustarifvertrag': 'Tarifvertrag, den ein einzelner Arbeitgeber (hier: die Rieser Lebenshilfe) direkt mit der Gewerkschaft abschließt.',
      'Betriebsvereinbarung': 'Vertrag zwischen Arbeitgeber und Betriebsrat, der für alle Beschäftigten eines Betriebs gilt.',
      'Rangfolge': 'Reihenfolge der Regelwerke: Grundgesetz/EU-Recht – Gesetze – Verordnungen – Tarifverträge – Betriebsvereinbarungen – Arbeitsvertrag – Weisungsrecht.',
      'Günstigkeitsprinzip': 'Von einem höherrangigen Regelwerk darf nur zugunsten des Arbeitnehmers abgewichen werden.'
    },

    fachwoerter: ['Arbeitnehmer', 'Weisungsgebundenheit', 'persönliche Abhängigkeit', '§ 611a BGB', 'Scheinselbstständigkeit', 'Abschlussfreiheit', 'Inhaltsfreiheit', 'Formfreiheit', 'Mindestlohn', 'Mindesturlaub', 'Tarifvertrag', 'Rangfolge', 'Günstigkeitsprinzip', 'Personalbeschaffung', 'Anreizsysteme', 'Fluktuation'],

    presse: [
      { titel: 'Bundeskabinett beschließt höheren Mindestlohn', quelle: 'tagesschau.de', datum: 'Oktober 2025', url: 'https://www.tagesschau.de/inland/innenpolitik/bundeskabinett-erhoehung-mindestlohn-100.html', bezug: 'Spur 2: Die Inhaltsfreiheit endet beim Mindestlohn – ab 2027 bei 14,60 € pro Stunde.' },
      { titel: 'Großteil der Kitas laut Studie von Personalmangel betroffen', quelle: 'ZEIT ONLINE', datum: 'Januar 2026', url: 'https://www.zeit.de/gesellschaft/2026-01/deutschland-kita-betreuung-personal-besetzung-gxe', bezug: 'Kapitel 1: Personalbedarf ermitteln und Personal beschaffen – die Kernaufgaben der Personalabteilung unter Druck.' },
      { titel: 'Übergangsregelung für Honorar-Lehrkräfte', quelle: 'Süddeutsche Zeitung (dpa)', datum: 'Februar 2025', url: 'https://www.sueddeutsche.de/wirtschaft/scheinselbststaendigkeit-uebergangsregelung-fuer-honorar-lehrkraefte-dpa.urn-newsml-dpa-com-20090101-250202-930-363189', bezug: 'Spur 1: Ist eine Honorarkraft wirklich selbstständig? Es zählt die tatsächliche Durchführung – wie bei Frau Kaiser.' },
      { titel: 'Flotte Stellenanzeige: Ab wann ist es Altersdiskriminierung?', quelle: 'Süddeutsche Zeitung (dpa)', datum: 'Februar 2024', url: 'https://www.sueddeutsche.de/wirtschaft/urteil-flotte-stellenanzeige-ab-wann-ist-es-altersdiskriminierung-dpa.urn-newsml-dpa-com-20090101-240213-99-973708', bezug: 'Spur 2: Die Abschlussfreiheit endet beim Diskriminierungsverbot des AGG – wie im Fall des 58-jährigen Bewerbers.' }
    ],
    presseStand: '30.11.2026',

    diskussion: [
      'Selin hätte den Vertrag mit 20 Urlaubstagen vielleicht einfach unterschrieben. Ist es Bevormundung oder notwendiger Schutz, dass das Recht sich über ihr Einverständnis hinwegsetzt?',
      'Der Mindestlohn steigt 2027 auf 14,60 €. Soziale Träger arbeiten oft mit knappen, öffentlich finanzierten Budgets. Schutz für die Beschäftigten – oder Gefahr für Kita-Plätze?',
      'Ohne Führungszeugnis und Masernnachweis darf niemand in der Kita arbeiten – auch wenn Personal fehlt. Wo endet die Abschlussfreiheit, wo beginnt der Schutz der Kinder?',
      'Ist ein 58-jähriger Bewerber „zu alt für die Krippe“? Mit welchen Gründen dürfte der Träger ihm absagen – und mit welchen nicht?'
    ],

    aufloesung: {
      antworten: [
        { k: 'a', t: 'Vor allem <strong>Beschaffung und Einsatz</strong> (Vertragsentwurf, Einstellung zum 1.2.2027) und <strong>Personalverwaltung</strong> (Urlaubsanspruch, Personalakte) – beides unter Beachtung der arbeits- und tarifrechtlichen Regelungen.' },
        { k: 'b', t: '<strong>30 Arbeitstage.</strong> Gesetz: 24 Werktage = 20 Arbeitstage (Mindestanspruch). Tarifvertrag: 30 Arbeitstage. Der Arbeitsvertrag steht in der Rangfolge unter Gesetz und Tarifvertrag und darf nur günstiger sein, nicht schlechter (Günstigkeitsprinzip). § 6 des Entwurfs muss auf 30 Arbeitstage korrigiert werden.' },
        { k: 'c', t: 'Selin muss nicht unterschreiben (<strong>Abschlussfreiheit</strong>) und darf mitverhandeln (<strong>Inhaltsfreiheit</strong>), z. B. über Arbeitszeit, Gehalt oder zusätzlichen Urlaub. Grenzen: Mindestlohn, Mindesturlaub, Tarifvertrag und Betriebsvereinbarung dürfen nicht unterschritten werden. Mündlich wäre der Vertrag wirksam (<strong>Formfreiheit</strong>), aber der Träger muss die wesentlichen Bedingungen nachweisen (NachwG).' }
      ],
      mail: 'Liebe Frau Aydin, vielen Dank für Ihre aufmerksame Prüfung – Sie haben recht. Das Gesetz garantiert 24 Werktage, das sind bei Ihrer Fünf-Tage-Woche 20 Arbeitstage. Unser Haustarifvertrag sieht 30 Arbeitstage vor. Er steht in der Rangfolge über dem Arbeitsvertrag, der nur zu Ihren Gunsten davon abweichen darf. Ihnen stehen daher 30 Arbeitstage zu; wir korrigieren § 6 des Entwurfs. Zu Ihrer zweiten Frage: Niemand zwingt Sie zur Unterschrift. Sie dürfen Änderungswünsche äußern, solange Gesetze, Tarifvertrag und Betriebsvereinbarungen nicht unterschritten werden. Den korrigierten Entwurf erhalten Sie in den nächsten Tagen. Herzliche Grüße, Petra Wachter'
    },

    offen: {
      titel: 'Das Schlussplädoyer',
      szenario: 'Drei Monate später. Die Rieser Lebenshilfe findet kaum noch Erzieherinnen. Geschäftsführer Matthias Huber hat eine Idee und schickt sie an die Personalabteilung: <em>„Ab sofort stellen wir niemanden mehr fest an. Neue Kräfte arbeiten als freie Honorarkräfte – mit festem Dienstplan in einer Gruppe, aber ohne Tarifvertrag, ohne bezahlten Urlaub und für 12 € pro Stunde. Wer das nicht will, muss ja nicht unterschreiben. Vertragsfreiheit ist Vertragsfreiheit!“</em>',
      frage: 'Beurteilt als Personalabteilung Matthias Hubers Plan. Prüft, ob er rechtlich trägt, und schätzt ein, welche Folgen er für den Träger hätte. Entwickelt am Ende eine eigene, begründete Empfehlung, wie der Träger sein Personalproblem lösen könnte.',
      fachwoerter: null,
      erwartung: [
        'Arbeitnehmerbegriff: Fester Dienstplan, feste Gruppe = weisungsgebunden und eingegliedert → tatsächlich Arbeitnehmer (§ 611a Abs. 1 BGB), die Bezeichnung „Honorarkraft“ ändert nichts (Scheinselbstständigkeit).',
        'Folge: Arbeitsrecht gilt trotzdem – Mindestlohn (14,60 € ab 2027, 12 € insoweit unwirksam, § 3 MiLoG), Mindesturlaub (BUrlG), ggf. Haustarifvertrag; Vertragsfreiheit ist durch Gesetze und Tarif begrenzt, Einverständnis hilft nicht.',
        'Rangfolge/Günstigkeitsprinzip: Vertrag darf Gesetz und Tarifvertrag nicht unterschreiten.',
        'Folgen für den Träger: Nachzahlungen, rechtliche Risiken, Imageschaden, noch weniger Bewerbungen, höhere Fluktuation.',
        'Empfehlung aus Sicht der Personalabteilung: Personalbedarf ermitteln, Beschaffung verbessern, Anreizsysteme (z. B. Zuschüsse, flexible Dienstzeiten), Personalentwicklung (Weiterqualifizierung wie bei Selin).',
        'Qualität: eigenständige Abwägung, Fachsprache, Bezug auf den Fall, klare Struktur (Behauptung – Begründung – Folgerung).'
      ]
    }
  };

  root.SW.AKTE.offen.fachwoerter = root.SW.AKTE.fachwoerter;
  root.SW.AKTEN = root.SW.AKTEN || {};
  root.SW.AKTEN[root.SW.AKTE.id] = root.SW.AKTE;
})(this);
