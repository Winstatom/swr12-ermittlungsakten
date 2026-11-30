/* Akte 2 · Der Fall Lea Sommer – Inhalte (Stunde 2, LB 2).
   Grundlage: Info-Arbeitsblatt, Übungen und Lösungen der Lehrkraft zu Stunde 2.
   Alle Namen und Unternehmen sind frei erfunden. Markup: [[Begriff]] oder [[Begriff|Anzeigetext]] öffnet das Glossar. */
(function (root) {
  'use strict';
  root.SW = root.SW || {};

  var JA_NEIN = ['ja', 'nein'];

  root.SW.AKTE = {
    id: 'lb2-a2',
    ns: 'swr12.lb2.akte2.v1',
    nr: 2,
    lernbereich: 'LB 2 · Für ein soziales Unternehmen Personal einstellen, führen und Arbeitsverträge beenden',
    stunde: 'Tarifrecht und Rechte und Pflichten aus dem Arbeitsvertrag',
    titel: 'Der Fall Lea Sommer',
    untertitel: 'Sie kommt um 11 statt um 7:30 Uhr – wieder und wieder. Was darf der Träger verlangen, und was schuldet er seinen Beschäftigten?',
    fiktiv: 'Kita Kraterkrümel, Träger Rieser Lebenshilfe e. V., Nördlingen – alle Namen und Unternehmen sind frei erfunden.',

    fall: {
      nr: 'Beweisstück 1',
      von: 'Nadine Brenner (Einrichtungsleitung)',
      an: 'Petra Wachter (Personalreferentin)',
      betreff: 'Erzieherin Lea Sommer, Gruppe „Krümelnest“',
      text: 'Liebe Frau Wachter, zur Info für Sie: Die Erzieherin Lea Sommer erscheint seit Ablauf ihrer Probezeit regelmäßig deutlich nach Beginn ihres Frühdienstes (7:30 Uhr) in der Gruppe „Krümelnest“. Erst heute kam sie wieder gegen 11 Uhr, ohne vorher Bescheid zu geben – die Kolleginnen mussten die Frühdienstkinder allein betreuen. Trotz wiederholter Hinweise von mir zeigt sie sich wenig einsichtig. Durch das späte Erscheinen kommt sie seit Wochen nur noch auf 35 Wochenstunden, obwohl ihr Vertrag 39 Stunden vorsieht – so steht es im Haustarifvertrag, auf den ihr Arbeitsvertrag verweist. Wie sollen wir damit umgehen?',
      gruss: 'Viele Grüße, Nadine Brenner',
      auftrag: 'Petra Wachter gibt die Anfrage an die Personalabteilung weiter – also an euch. Das Ermittlungsteam aus Akte 1 ist wieder gefragt.'
    },
    fragen: [
      { k: 'a', t: 'Welche Pflichten hat Lea aus ihrem Arbeitsvertrag – und welche davon verletzt sie?' },
      { k: 'b', t: 'Wie darf der Träger reagieren (in welcher Reihenfolge?), was gilt für Leas Gehalt – und was muss der Träger dabei selbst beachten?' },
      { k: 'c', t: 'Die 39 Stunden stehen im Haustarifvertrag. Warum gilt dieser für Lea, obwohl sie in keiner Gewerkschaft ist?' }
    ],

    podcast: {
      src: 'audio/akte2.mp3',
      titel: 'Folge 2: Die verspätete Erzieherin',
      hinweis: 'Zwei Stimmen, ca. 2 Minuten. Audio erzeugt mit ElevenLabs (Stimmen: Richard, Tessa Dorn).',
      transkript: "<p><strong>Erzähler:</strong> Nördlingen, kurz nach halb acht. Im Kraterkrümel ist der Frühdienst angelaufen. Die Gruppe Krümelnest wartet auf ihre Erzieherin. Lea Sommer kommt nicht. Nicht um acht. Nicht um neun. Sie kommt um elf.</p><p><strong>Ermittlerin:</strong> Und nicht zum ersten Mal. Seit Wochen arbeitet sie fünfunddreißig statt neununddreißig Stunden. Die Einrichtungsleitung hat genug – und schreibt an die Personalabteilung. Wieder einmal landet der Fall bei uns.</p><p><strong>Erzähler:</strong> Erste Frage: Woher kommen diese neununddreißig Stunden überhaupt?</p><p><strong>Ermittlerin:</strong> Aus einem Vertrag, den Lea nie verhandelt hat: dem Haustarifvertrag. Ausgehandelt von einer Gewerkschaft und dem Träger. Das Problem: Lea ist in keiner Gewerkschaft. Gilt er dann überhaupt für sie? Die Antwort steht schwarz auf weiß – man muss nur wissen, wo man suchen muss.</p><p><strong>Erzähler:</strong> Zweite Frage: Was schuldet Lea eigentlich – und was schuldet der Träger ihr?</p><p><strong>Ermittlerin:</strong> Ein Arbeitsvertrag ist ein Tauschgeschäft. Arbeit gegen Geld. Aber dahinter stecken mehr Pflichten, als die meisten denken – auf beiden Seiten. Verschwiegenheit, Fürsorge, Gleichbehandlung. Wer gegen sie verstößt, hat ein Problem. Auch der Arbeitgeber.</p><p><strong>Erzähler:</strong> Bleibt die dritte Frage. Die Einrichtungsleitung will Lea am liebsten sofort loswerden. Darf sie das?</p><p><strong>Ermittlerin:</strong> Im Arbeitsrecht gibt es keine Abkürzungen. Es gibt eine Treppe. Und wer Stufen überspringt, stolpert – meistens vor dem Arbeitsgericht.</p><p><strong>Erzähler:</strong> Was die Personalabteilung empfehlen sollte? Das findet ihr selbst heraus. Öffnet die Akte. Folgt den Spuren.</p><p><strong>Ermittlerin:</strong> Akte zwei. Der Fall Lea Sommer. Die Ermittlung beginnt.</p>"
    },

    kapitel: [
      {
        id: 'k0', nr: 'Prolog', titel: 'Die Meldung', icon: '📨', teaser: 'Eine Beschwerde landet in der Personalabteilung.',
        bloecke: [
          { t: 'beweis' },
          { t: 'fragen' },
          { t: 'podcast' },
          { t: 'text', html: '<p>Diesmal geht es nicht um einen Vertrag, der noch unterschrieben werden soll, sondern um einen, der gelebt wird – oder eben nicht. Bevor ihr Nadine Brenner antwortet, klärt ihr: <strong>Welche Regeln</strong> gelten für Lea? <strong>Was schuldet</strong> sie – und was schuldet der Träger ihr? <strong>Wie</strong> darf er reagieren?</p>' }
        ]
      },
      {
        id: 'k1', nr: 'Kapitel 1', titel: 'Spur 1: Wer hat die 39 Stunden ausgehandelt?', icon: '🤝', teaser: 'Tarifvertrag, Tarifautonomie und die drei Funktionen.',
        bloecke: [
          { t: 'text', html: '<p>Im [[Kollektivarbeitsrecht]] regeln Gruppen die Arbeitsbedingungen für viele Beschäftigte auf einmal. Grundlage ist die [[Koalitionsfreiheit]] (Art. 9 Abs. 3 GG): Jeder darf Gewerkschaften und Arbeitgeberverbände bilden. Diese handeln Löhne und Arbeitsbedingungen ohne Einmischung des Staates aus – das ist die [[Tarifautonomie]].</p>' },
          { t: 'figur', art: 'baum', titel: 'Infografik · Wer schließt Tarifverträge? (§ 2 TVG)', daten: {
            wurzel: 'Tarifvertrag (schriftlich, § 1 TVG)',
            zweige: [
              { t: 'Gewerkschaft', s: 'vertritt die Arbeitnehmer', blaetter: ['z. B. ver.di, GEW'] },
              { t: 'Arbeitgeberseite', s: 'Verband oder einzelner Arbeitgeber', blaetter: ['Arbeitgeberverband → Branchentarifvertrag', 'einzelner Arbeitgeber → Haustarifvertrag'] }
            ]
          } },
          { t: 'text', html: '<p>Ein [[Tarifvertrag]] regelt Inhalt, Abschluss und Beendigung von Arbeitsverhältnissen, z. B. Entgelt, Arbeitszeit, Urlaub. Es gibt ihn in zwei Arten: Der [[Manteltarifvertrag]] regelt grundsätzliche Bedingungen wie Arbeitszeit, Urlaub und Entgeltgruppen und läuft oft mehrere Jahre. Der [[Entgelttarifvertrag]] regelt die konkreten Löhne und Gehälter – mit kürzerer Laufzeit.</p>' },
          { t: 'figur', art: 'saeulen', titel: 'Infografik · Die drei Funktionen des Tarifvertrags', daten: {
            dach: 'Tarifvertrag',
            saeulen: [
              { t: 'Schutzfunktion', f: 'Mindeststandard', grenzen: ['Mindestarbeitsbedingungen, die im Arbeitsvertrag nicht unterschritten werden dürfen', 'Tariflöhne sind Mindestlöhne – mehr ist erlaubt'] },
              { t: 'Ordnungsfunktion', f: 'Gleiche Regeln', grenzen: ['einheitliche Standards für alle erfassten Arbeitsverhältnisse', 'gleiche Entgeltgruppen, gleicher Urlaub'] },
              { t: 'Friedensfunktion', f: 'Kein Streik', grenzen: ['Friedenspflicht: Während der Laufzeit wird um tariflich Geregeltes nicht gestreikt', 'Planungssicherheit für beide Seiten'] }
            ],
            fundament: 'Wirkung (§ 4 TVG): unmittelbar und zwingend – Abweichung nur zugunsten des Arbeitnehmers (Günstigkeitsprinzip)'
          } },
          { t: 'task', id: 't1' },
          { t: 'task', id: 'u5' }
        ]
      },
      {
        id: 'k2', nr: 'Kapitel 2', titel: 'Spur 2: Gilt der Tarifvertrag auch für Lea?', icon: '🔍', teaser: 'Tarifbindung, Bezugnahmeklausel, Allgemeinverbindlichkeit.',
        bloecke: [
          { t: 'text', html: '<p>Ein Tarifvertrag gilt nicht automatisch für alle. [[Tarifbindung|Tarifgebunden]] sind nur die Mitglieder beider Seiten – und der Arbeitgeber, der selbst Partei ist (§ 3 Abs. 1 TVG) – und nur im Geltungsbereich (Region, Branche, Personenkreis). Für Nicht-Mitglieder gibt es zwei Wege: eine [[Bezugnahmeklausel]] im Arbeitsvertrag oder die [[Allgemeinverbindlicherklärung]] (§ 5 TVG).</p><p class="klein">Praxis: Nur noch rund die Hälfte der Beschäftigten arbeitet in einem tarifgebundenen Betrieb. Für Kitas kommunaler Träger gilt der TVöD (Sozial- und Erziehungsdienst) mit 39 Wochenstunden und 30 Urlaubstagen – daran ist unser fiktiver Haustarifvertrag angelehnt.</p>' },
          { t: 'figur', art: 'flow', titel: 'Flussdiagramm · Gilt der Tarifvertrag für diese Person?', daten: {
            schritte: [
              { frage: 'Fällt die Person unter den Geltungsbereich (Branche, Region, Personenkreis)?', nein: 'Gilt nicht (z. B. leitende Angestellte meist ausgenommen)' },
              { frage: 'Sind beide Seiten tarifgebunden – Mitglied der Gewerkschaft und Arbeitgeber(verband) als Tarifpartei (§ 3 TVG)?', ja: 'Gilt unmittelbar und zwingend (§ 4 TVG)' },
              { frage: 'Verweist der Arbeitsvertrag auf den Tarifvertrag (Bezugnahmeklausel)?', ja: 'Gilt als Inhalt des Arbeitsvertrags' },
              { frage: 'Hat das Bundesarbeitsministerium den Tarifvertrag für allgemeinverbindlich erklärt (§ 5 TVG)?', ja: 'Gilt für alle Arbeitgeber und Arbeitnehmer der Branche' }
            ],
            ja: 'Kein Tarifvertrag – es gelten Gesetz und Arbeitsvertrag',
            neutral: true,
            hinweis: 'Prüft der Reihe nach: Geltungsbereich → Mitgliedschaft → Arbeitsvertrag → Allgemeinverbindlichkeit.'
          } },
          { t: 'animation', titel: 'Erklärsequenz · Wie der Haustarifvertrag zu Lea kommt', daten: 'tarif' },
          { t: 'beweis2', titel: 'Beweisstück 2 · Leas Arbeitsvertrag', html: '<p><strong>§ 2:</strong> Das Arbeitsverhältnis richtet sich nach dem Haustarifvertrag der Rieser Lebenshilfe e. V. in der jeweils geltenden Fassung.</p><p><strong>§ 3:</strong> Die Beschäftigte wird in Vollzeit im Frühdienst (Dienstbeginn 7:30 Uhr) eingesetzt.</p><p><strong>Haustarifvertrag § 6 (1):</strong> Die regelmäßige Arbeitszeit beträgt ausschließlich der Pausen durchschnittlich 39 Stunden wöchentlich. <strong>§ 26 (1):</strong> […] 30 Arbeitstage Urlaub bei einer Fünf-Tage-Woche.</p>' },
          { t: 'task', id: 't2' },
          { t: 'task', id: 't3' },
          { t: 'task', id: 'u1' }
        ]
      },
      {
        id: 'k3', nr: 'Kapitel 3', titel: 'Spur 3: Was schuldet Lea?', icon: '🕖', teaser: 'Hauptpflicht und Nebenpflichten des Arbeitnehmers.',
        bloecke: [
          { t: 'text', html: '<p>Der Arbeitsvertrag ist ein gegenseitiger Vertrag: Leistung gegen Entgelt. Die <strong>[[Hauptpflicht]]</strong> des Arbeitnehmers ist die <strong>Arbeitsleistung</strong>: persönlich (§ 613 BGB), pünktlich und in der vereinbarten Arbeitszeit. Art, Ort und Zeit ergeben sich aus Arbeitsvertrag, Tarifvertrag und den Weisungen des Arbeitgebers ([[Weisungsrecht]], § 106 GewO). Befreit ist er nur in besonderen Fällen: Urlaub, Krankheit, Mutterschutz. Überstunden schuldet er nur, wenn Tarif-, Betriebs- oder Arbeitsvertrag sie vorsehen.</p>' },
          { t: 'figur', art: 'mindmap', titel: 'Mindmap · Nebenpflichten des Arbeitnehmers', daten: {
            zentrum: 'Neben-\npflichten\nArbeit-\nnehmer',
            aeste: [
              { t: 'Treuepflicht', s: 'Interessen des Arbeitgebers wahren – keine Kita-Interna in sozialen Netzwerken' },
              { t: 'Verschwiegenheit', s: 'Entwicklungsberichte, Familienverhältnisse der Kinder' },
              { t: 'Verbot der Bestechlichkeit', s: 'kein Gutschein vom Lieferanten für Bestellungen (§ 299 StGB)' },
              { t: 'Wettbewerbsverbot', s: 'keine eigene Konkurrenz während des Arbeitsverhältnisses (§ 60 HGB)' },
              { t: 'Schadensanzeige & -abwendung', s: 'defekte Schaukel melden, offenes Gartentor schließen' }
            ],
            fuss: 'Hauptpflicht: Arbeitsleistung – pünktlich, persönlich, nach Weisung'
          } },
          { t: 'task', id: 'a2' },
          { t: 'task', id: 'a2b' }
        ]
      },
      {
        id: 'k4', nr: 'Kapitel 4', titel: 'Spur 4: Was schuldet der Träger?', icon: '🏛️', teaser: 'Hauptpflicht und Nebenpflichten des Arbeitgebers.',
        bloecke: [
          { t: 'text', html: '<p>Die <strong>Hauptpflicht des Arbeitgebers</strong> ist die <strong>Vergütung</strong> nach Arbeitsvertrag und Tarifvertrag – gezahlt nach der Leistung der Dienste (§ 614 BGB). Er behält Lohnsteuer und Sozialversicherungsbeiträge ein und führt sie ab. Auch ohne Arbeit läuft das Gehalt weiter: bei Krankheit bis zu sechs Wochen ([[Entgeltfortzahlung]], § 3 EFZG) und bei unverschuldeter persönlicher Verhinderung für kurze Zeit (§ 616 BGB).</p>' },
          { t: 'figur', art: 'mindmap', titel: 'Mindmap · Nebenpflichten des Arbeitgebers', daten: {
            zentrum: 'Neben-\npflichten\nArbeit-\ngeber',
            aeste: [
              { t: 'Gleichbehandlung', s: 'keine Benachteiligung, z. B. wegen Alter (§ 1 AGG)' },
              { t: 'Beschäftigungspflicht', s: 'tatsächlich beschäftigen – z. B. nach der Elternzeit' },
              { t: 'Fürsorgepflicht', s: 'Leben und Gesundheit schützen (§ 618 BGB): Wickeltisch, Lärm, Hitze' },
              { t: 'Datenschutz & Verschwiegenheit', s: 'Krankmeldung nicht per Rundmail' },
              { t: 'Urlaub gewähren', s: 'mindestens 24 Werktage (BUrlG), Haustarif: 30 Arbeitstage' },
              { t: 'Arbeitszeugnis', s: 'beim Ausscheiden ein schriftliches Zeugnis (§ 109 GewO)' }
            ],
            fuss: 'Hauptpflicht: Vergütung – nach der Leistung (§ 614 BGB)'
          } },
          { t: 'task', id: 'a3' },
          { t: 'task', id: 'u2' }
        ]
      },
      {
        id: 'k5', nr: 'Kapitel 5', titel: 'Spur 5: Die Treppe', icon: '🪜', teaser: 'Pflichtverletzungen und ihre Folgen.',
        bloecke: [
          { t: 'text', html: '<p>Verletzt der <strong>Arbeitnehmer</strong> seine Pflichten, kann der Arbeitgeber reagieren: mit einer [[Abmahnung]], mit Entgeltkürzung (ohne Arbeit kein Lohn, §§ 614, 326 Abs. 1 BGB), mit Schadensersatz bei Vorsatz oder Fahrlässigkeit (§ 280 BGB) – und zuletzt mit einer Kündigung. Verletzt der <strong>Arbeitgeber</strong> seine Pflichten, darf der Arbeitnehmer seine Arbeitsleistung zurückhalten (§ 273 BGB), Schadensersatz verlangen und im Extremfall selbst fristlos kündigen (§ 626 BGB).</p>' },
          { t: 'animation', titel: 'Erklärsequenz · Die Treppe bis zur Kündigung', daten: 'treppe' },
          { t: 'text', html: '<p><strong>[[ordentliche Kündigung|Ordentliche Kündigung]]:</strong> mit Frist (§ 622 BGB: Grundfrist vier Wochen zum 15. oder Monatsende) und schriftlich (§ 623 BGB). Im Betrieb mit mehr als zehn Beschäftigten braucht sie einen Grund ([[Kündigungsschutzgesetz]]) – bei Pflichtverletzungen meist nach erfolgloser Abmahnung.</p><p><strong>[[außerordentliche Kündigung|Außerordentliche (fristlose) Kündigung]]:</strong> nur aus wichtigem Grund, wenn das Abwarten der Frist unzumutbar ist, und nur binnen zwei Wochen nach Kenntnis (§ 626 BGB).</p>' },
          { t: 'task', id: 'a4' },
          { t: 'task', id: 'a4b' },
          { t: 'task', id: 'merke' },
          { t: 'task', id: 'u3' },
          { t: 'task', id: 'u4' }
        ]
      },
      {
        id: 'k6', nr: 'Kapitel 6', titel: 'Die Presse berichtet', icon: '📰', teaser: 'Echte Schlagzeilen zu unserem Fall.',
        bloecke: [
          { t: 'text', html: '<p>Lea ist erfunden – Tarifverträge, Streiks und Lohnfortzahlung stehen in den Nachrichten. Welche Spur aus unserer Akte steckt jeweils dahinter?</p>' },
          { t: 'presse' }
        ]
      },
      {
        id: 'k7', nr: 'Kapitel 7', titel: 'Verhör der Experten', icon: '💬', teaser: 'Diskussionsfragen für euer Team.',
        bloecke: [
          { t: 'text', html: '<p>Diskutiert zu zweit oder in der Gruppe. Diese Fragen werden nicht bewertet – haltet aber eure stärksten Argumente fest. Ihr könnt sie im Schlussplädoyer gebrauchen.</p>' },
          { t: 'diskussion' }
        ]
      },
      {
        id: 'k8', nr: 'Kapitel 8', titel: 'Die Auflösung', icon: '🔓', teaser: 'Die Antwort an Nadine Brenner.',
        bloecke: [{ t: 'aufloesung' }]
      },
      {
        id: 'k9', nr: 'Epilog', titel: 'Schlussplädoyer', icon: '⚖️', teaser: 'Eure offene Frage – und eure Ergebnis-Karte.',
        bloecke: [{ t: 'finale' }]
      }
    ],

    tasks: {
      t1: {
        titel: 'Ermittlungsschritt 1 · Welche Funktion steckt dahinter?', type: 'assign', zielLabel: 'Funktion',
        prompt: 'Welche Funktion des Tarifvertrags steckt in der Aussage?',
        items: [
          { id: 'f1', label: '1 · Der Träger darf Jonas nicht schlechter bezahlen, als es der Haustarifvertrag vorsieht.' },
          { id: 'f2', label: '2 · Alle Erzieherinnen des Trägers haben dieselben Entgeltgruppen und denselben Urlaubsanspruch.' },
          { id: 'f3', label: '3 · Solange der Haustarifvertrag läuft, darf nicht um die Höhe der Gehälter gestreikt werden.' }
        ],
        targets: [{ id: 'schutz', label: 'Schutzfunktion' }, { id: 'ordnung', label: 'Ordnungsfunktion' }, { id: 'frieden', label: 'Friedensfunktion' }],
        solution: { f1: 'schutz', f2: 'ordnung', f3: 'frieden' },
        errors: [{ when: { f2: 'schutz' }, code: 'FUNKTION_VERWECHSELT' }, { when: { f1: 'ordnung' }, code: 'FUNKTION_VERWECHSELT' }],
        hilfen: [
          'Fragt bei jeder Aussage: Wird hier jemand <em>geschützt</em>, wird etwas <em>vereinheitlicht</em> – oder geht es um <em>Ruhe</em> im Betrieb?',
          '<strong>Schutzfunktion</strong> = Untergrenze, die nicht unterschritten werden darf. <strong>Ordnungsfunktion</strong> = gleiche Regeln für alle. <strong>Friedensfunktion</strong> = Friedenspflicht, kein Streik während der Laufzeit.',
          'Aussage 1 nennt eine Untergrenze („nicht schlechter“), Aussage 2 betont „dieselben“, Aussage 3 spricht vom Streik.'
        ]
      },
      u5: {
        titel: 'Übung ★ · Warum nützt der Tarifvertrag auch dem Träger?', type: 'choice', points: 2,
        prompt: 'Matthias Huber fragt: „Warum sollten wir als Arbeitgeber überhaupt einen Tarifvertrag wollen?“ Welche Antwort trifft es am besten?',
        options: [
          'Gar nicht – ein Tarifvertrag bringt dem Arbeitgeber nur Kosten.',
          'Friedens- und Ordnungsfunktion: keine Streiks um Geregeltes (Planungssicherheit) und einheitliche Standards (weniger Einzelverhandlungen, fairer Wettbewerb).',
          'Weil der Arbeitgeber dann niemandem mehr als den Tariflohn zahlen darf.',
          'Weil ein Tarifvertrag den gesetzlichen Mindestlohn ersetzt.'
        ],
        solution: 1,
        errors: [{ when: { answer: 2 }, code: 'TARIF_HOECHSTLOHN' }],
        hilfen: [
          'Denkt an die drei Funktionen: Welche davon helfen dem <em>Arbeitgeber</em>?',
          '<strong>Tariflöhne sind Mindestlöhne</strong> – mehr zu zahlen ist erlaubt. <strong>Friedenspflicht</strong>: kein Streik um tariflich Geregeltes.',
          'Streicht die Antworten, die falsche Aussagen über Tariflöhne oder den Mindestlohn enthalten.'
        ]
      },
      t2: {
        titel: 'Ermittlungsschritt 2 · Für wen gilt welcher Tarifvertrag?', type: 'table',
        prompt: 'Gilt für diese Personen ein Tarifvertrag – und warum? Nutzt das Flussdiagramm.',
        cols: ['Person und Situation', 'Tarifvertrag?', 'Begründung'],
        rows: [
          { label: '<strong>Anna Reiter</strong>, stellv. Leitung: Mitglied der Gewerkschaft. Der Träger hat den Haustarifvertrag selbst abgeschlossen.', cells: ['anna', 'annaB'] },
          { label: '<strong>Lea Sommer</strong>, Erzieherin: in keiner Gewerkschaft. Ihr Arbeitsvertrag (§ 2) verweist auf den Haustarifvertrag.', cells: ['lea', 'leaB'] },
          { label: '<strong>Matthias Huber</strong>, Geschäftsführer: leitende Position, Einzelvertrag, in keiner Gewerkschaft.', cells: ['huber', 'huberB'] },
          { label: '<strong>Herr Berger</strong>, Reinigungskraft bei der Glanzwerk GmbH, nicht in der Gewerkschaft. Angenommen: Der Branchentarifvertrag der Gebäudereinigung wurde für allgemeinverbindlich erklärt.', cells: ['berger', 'bergerB'] }
        ],
        fields: (function () {
          var tv = ['ja – Haustarifvertrag', 'ja – Branchentarifvertrag Gebäudereinigung', 'nein'];
          var gr = ['beiderseitige Tarifbindung (§ 3 TVG)', 'Bezugnahmeklausel im Arbeitsvertrag', 'Allgemeinverbindlicherklärung (§ 5 TVG)', 'leitend, kein Mitglied, keine Bezugnahme'];
          return {
            anna: { kind: 'select', options: tv, solution: tv[0] }, annaB: { kind: 'select', options: gr, solution: gr[0] },
            lea: { kind: 'select', options: tv, solution: tv[0] }, leaB: { kind: 'select', options: gr, solution: gr[1] },
            huber: { kind: 'select', options: tv, solution: tv[2] }, huberB: { kind: 'select', options: gr, solution: gr[3] },
            berger: { kind: 'select', options: tv, solution: tv[1] }, bergerB: { kind: 'select', options: gr, solution: gr[2] }
          };
        })(),
        errors: [
          { when: { lea: 'nein' }, code: 'MITGLIED_STATT_BEZUGNAHME' },
          { when: { berger: 'ja – Haustarifvertrag' }, code: 'FALSCHER_TARIFVERTRAG' },
          { when: { huber: 'ja – Haustarifvertrag' }, code: 'LEITENDE_ANGESTELLTE' }
        ],
        hilfen: [
          'Geht für jede Person das Flussdiagramm von oben nach unten durch – und achtet bei Herrn Berger darauf, wer sein Arbeitgeber ist.',
          '<strong>Tarifbindung</strong> = beide Seiten sind Tarifpartei bzw. Mitglied. <strong>Bezugnahmeklausel</strong> = der Arbeitsvertrag verweist auf den Tarifvertrag. <strong>Allgemeinverbindlich</strong> = gilt per Erklärung für die ganze Branche.',
          'Lea ist kein Mitglied – schaut in Beweisstück 2, was in § 2 ihres Arbeitsvertrags steht. Das beantwortet auch Ermittlungsfrage c.'
        ]
      },
      t3: {
        titel: 'Ermittlungsschritt 3 · Darf der Vertrag das?', type: 'table',
        prompt: 'Prüft mit dem Günstigkeitsprinzip: Dürfen diese Arbeitsverträge von Gewerkschaftsmitgliedern so vereinbart werden? (Haustarifvertrag: 39 Stunden, 30 Urlaubstage)',
        cols: ['Vertragsklausel', 'Zulässig?', 'Begründung'],
        rows: [
          { label: '<strong>V1</strong> Eine neue Erzieherin (Vollzeit) soll 41 Wochenstunden bei gleichem Gehalt arbeiten.', cells: ['v1', 'v1B'] },
          { label: '<strong>V2</strong> Eine neue Erzieherin (Vollzeit) bekommt 32 Urlaubstage im Jahr (Fünf-Tage-Woche).', cells: ['v2', 'v2B'] }
        ],
        fields: (function () {
          var gr = ['ungünstiger als der Tarifvertrag – es gilt der Tarif', 'günstiger als der Tarifvertrag – erlaubt'];
          return {
            v1: { kind: 'select', options: JA_NEIN, solution: 'nein' }, v1B: { kind: 'select', options: gr, solution: gr[0] },
            v2: { kind: 'select', options: JA_NEIN, solution: 'ja' }, v2B: { kind: 'select', options: gr, solution: gr[1] }
          };
        })(),
        errors: [{ when: { v1: 'ja' }, code: 'GUENSTIGKEIT_UMGEKEHRT' }, { when: { v2: 'nein' }, code: 'GUENSTIGKEIT_UMGEKEHRT' }],
        hilfen: [
          'Fragt bei jeder Klausel: Steht die Erzieherin damit besser oder schlechter da als nach dem Tarifvertrag?',
          '<strong>Günstigkeitsprinzip</strong> (§ 4 Abs. 3 TVG): Abweichende Abmachungen sind nur zulässig, wenn sie den Arbeitnehmer besserstellen.',
          'Mehr Stunden für dasselbe Geld ist schlechter. Mehr Urlaub ist besser.'
        ]
      },
      u1: {
        titel: 'Übung · Hannas Vertrag', type: 'table',
        prompt: 'Hanna ist Erzieherin und Gewerkschaftsmitglied. Für sie gilt der Haustarifvertrag (39 Stunden, 30 Urlaubstage). Ist die Klausel in ihrem Arbeitsvertrag wirksam?',
        cols: ['Klausel', 'Wirksam?'],
        rows: [
          { label: 'a) 37 Wochenstunden bei gleichem Gehalt', cells: ['h1'] },
          { label: 'b) 28 Urlaubstage bei Fünf-Tage-Woche', cells: ['h2'] },
          { label: 'c) Gehalt 100 € über Tarif', cells: ['h3'] }
        ],
        fields: { h1: { kind: 'select', options: JA_NEIN, solution: 'ja' }, h2: { kind: 'select', options: JA_NEIN, solution: 'nein' }, h3: { kind: 'select', options: JA_NEIN, solution: 'ja' } },
        errors: [{ when: { h2: 'ja' }, code: 'GUENSTIGKEIT_UMGEKEHRT' }, { when: { h3: 'nein' }, code: 'TARIF_HOECHSTLOHN' }],
        hilfen: [
          'Gleiche Frage wie eben: besser oder schlechter als der Tarifvertrag?',
          '<strong>Tariflöhne sind Mindestlöhne</strong> – mehr zu zahlen ist erlaubt. Weniger Arbeitszeit bei gleichem Gehalt ist für Hanna günstiger.',
          'Genau eine der drei Klauseln ist unwirksam – die, bei der Hanna etwas verliert.'
        ]
      },
      a2: {
        titel: 'Ermittlungsschritt 4 · Fünf Fälle aus dem Kraterkrümel', type: 'table',
        prompt: 'Ordnet jeder Situation die Pflicht des Arbeitnehmers zu und entscheidet, ob sie verletzt wurde.',
        cols: ['Situation', 'Pflicht', 'Verletzt?'],
        rows: [
          { label: '<strong>S1</strong> Erzieherin Mia erzählt in der Bäckerei, welches Kind ihrer Gruppe eine Diagnose hat.', cells: ['s1p', 's1v'] },
          { label: '<strong>S2</strong> Eine Verwaltungsmitarbeiterin nimmt vom Spielzeuglieferanten einen 200-€-Gutschein an. Danach bestellt sie fast nur noch bei ihm, obwohl er teurer ist.', cells: ['s2p', 's2v'] },
          { label: '<strong>S3</strong> Beim Abschließen sieht Jonas das offene Gartentor zum Spielplatz. „Nicht mein Bereich“, denkt er und fährt heim.', cells: ['s3p', 's3v'] },
          { label: '<strong>S4</strong> Erzieherin Paula bietet nachmittags selbstständig Kindergeburtstage mit Bastelprogramm in Nördlingen an – genau wie der Träger im Ferienprogramm.', cells: ['s4p', 's4v'] },
          { label: '<strong>S5</strong> Lea Sommer erscheint regelmäßig gegen 11 Uhr statt zum Frühdienst um 7:30 Uhr.', cells: ['s5p', 's5v'] }
        ],
        fields: (function () {
          var p = ['Arbeitsleistung (Hauptpflicht)', 'Verschwiegenheit', 'Verbot der Bestechlichkeit', 'Wettbewerbsverbot', 'Schadensanzeige und -abwendung'];
          return {
            s1p: { kind: 'select', options: p, solution: p[1] }, s1v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            s2p: { kind: 'select', options: p, solution: p[2] }, s2v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            s3p: { kind: 'select', options: p, solution: p[4] }, s3v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            s4p: { kind: 'select', options: p, solution: p[3] }, s4v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            s5p: { kind: 'select', options: p, solution: p[0] }, s5v: { kind: 'select', options: JA_NEIN, solution: 'ja' }
          };
        })(),
        errors: [{ when: { s3v: 'nein' }, code: 'NICHT_MEIN_BEREICH' }],
        hilfen: [
          'Sucht in jeder Situation das Signalwort: „Diagnose“, „Gutschein“, „Gartentor“, „Kindergeburtstage“, „11 Uhr“.',
          '<strong>Verschwiegenheit</strong>: Vertrauliches bleibt im Haus. <strong>Wettbewerbsverbot</strong>: keine Konkurrenz zum eigenen Arbeitgeber während des Arbeitsverhältnisses. <strong>Schadensabwendung</strong>: gilt auch außerhalb des eigenen Aufgabenbereichs.',
          'Achtung bei S3: „Nicht mein Bereich“ ist keine Ausrede – drohende Schäden muss jeder abwenden. Und S5 ist Leas Fall: Welche Pflicht ist die wichtigste?'
        ]
      },
      a2b: {
        titel: 'Ermittlungsschritt 5 · Leas fehlende Stunden', type: 'number', points: 2, solution: 4, tol: 0, einheit: 'Stunden pro Woche',
        prompt: 'Laut Haustarifvertrag schuldet Lea 39 Stunden pro Woche. Sie kommt seit Wochen nur auf 35 Stunden. Wie viele Stunden fehlen ihr pro Woche? (Ermittlungsfrage a)',
        errors: [{ when: { answer: 35 }, code: 'STUNDEN_VERWECHSELT' }, { when: { answer: 39 }, code: 'STUNDEN_VERWECHSELT' }],
        hilfen: [
          'Vergleicht die geschuldete mit der tatsächlichen Arbeitszeit.',
          '<strong>Geschuldet</strong> = was der Vertrag (über den Haustarifvertrag) verlangt. <strong>Tatsächlich</strong> = was Lea arbeitet.',
          'Rechnet: geschuldete Wochenstunden minus tatsächliche Wochenstunden.'
        ]
      },
      a3: {
        titel: 'Ermittlungsschritt 6 · Wenn der Träger patzt', type: 'table',
        prompt: 'Ordnet jeder Situation die Pflicht des Trägers zu und entscheidet, ob er sie verletzt.',
        cols: ['Situation', 'Pflicht des Trägers', 'Verletzt?'],
        rows: [
          { label: '<strong>S1</strong> Erzieherin Mara fällt wegen einer Grippe drei Wochen aus (unverschuldet). Der Träger stellt die Gehaltszahlung ein.', cells: ['g1p', 'g1v'] },
          { label: '<strong>S2</strong> Die Einrichtungsleitung entscheidet, dass nur Erzieherinnen unter 40 Jahren den Fortbildungszuschuss bekommen.', cells: ['g2p', 'g2v'] },
          { label: '<strong>S3</strong> Nach der Elternzeit kehrt Svenja zurück. Ihre Gruppe wurde vergeben; sie sitzt seit Wochen im Büro ohne Aufgabe.', cells: ['g3p', 'g3v'] },
          { label: '<strong>S4</strong> Seit Monaten klagen Kolleginnen über Rückenschmerzen wegen eines zu niedrigen Wickeltischs. Der Träger lehnt Ersatz ab.', cells: ['g4p', 'g4v'] },
          { label: '<strong>S5</strong> Nadine schickt Jonas’ Krankmeldung samt Diagnose in einer Rundmail an alle Beschäftigten.', cells: ['g5p', 'g5v'] }
        ],
        fields: (function () {
          var p = ['Vergütung (Entgeltfortzahlung)', 'Gleichbehandlung', 'Beschäftigungspflicht', 'Fürsorgepflicht', 'Datenschutz und Verschwiegenheit'];
          return {
            g1p: { kind: 'select', options: p, solution: p[0] }, g1v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            g2p: { kind: 'select', options: p, solution: p[1] }, g2v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            g3p: { kind: 'select', options: p, solution: p[2] }, g3v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            g4p: { kind: 'select', options: p, solution: p[3] }, g4v: { kind: 'select', options: JA_NEIN, solution: 'ja' },
            g5p: { kind: 'select', options: p, solution: p[4] }, g5v: { kind: 'select', options: JA_NEIN, solution: 'ja' }
          };
        })(),
        errors: [{ when: { g1v: 'nein' }, code: 'ENTGELTFORTZAHLUNG' }, { when: { g3v: 'nein' }, code: 'BESCHAEFTIGUNG' }],
        hilfen: [
          'Hier ist jedes Mal der Träger der Verdächtige. Welche seiner Pflichten passt zum Fall?',
          '<strong>Entgeltfortzahlung</strong>: bei unverschuldeter Krankheit bis zu sechs Wochen (§ 3 EFZG). <strong>Fürsorgepflicht</strong>: Gesundheit schützen (§ 618 BGB). <strong>Beschäftigungspflicht</strong>: tatsächlich beschäftigen, nicht nur bezahlen.',
          'Drei Wochen Grippe liegen innerhalb der sechs Wochen. Und ein Büro ohne Aufgabe ist keine Beschäftigung.'
        ]
      },
      u2: {
        titel: 'Übung · Wer hat welche Pflicht verletzt?', type: 'table',
        prompt: 'Nennt die verletzte Pflicht und sagt, ob Arbeitnehmer oder Arbeitgeber sie verletzt hat.',
        cols: ['Fall', 'Verletzte Pflicht', 'Wer?'],
        rows: [
          { label: 'a) Erzieherin Paula berichtet in der WhatsApp-Gruppe der Eltern, welches Kind ein Medikament nehmen muss.', cells: ['w1p', 'w1w'] },
          { label: 'b) Der Träger überweist das Dezembergehalt nicht.', cells: ['w2p', 'w2w'] },
          { label: 'c) Erzieherin Tina arbeitet zwei Nachmittage pro Woche bei einer konkurrierenden Kita im Nachbarort.', cells: ['w3p', 'w3w'] }
        ],
        fields: (function () {
          var p = ['Verschwiegenheit', 'Vergütung', 'Wettbewerbsverbot', 'Fürsorgepflicht'], w = ['Arbeitnehmer', 'Arbeitgeber'];
          return {
            w1p: { kind: 'select', options: p, solution: p[0] }, w1w: { kind: 'select', options: w, solution: w[0] },
            w2p: { kind: 'select', options: p, solution: p[1] }, w2w: { kind: 'select', options: w, solution: w[1] },
            w3p: { kind: 'select', options: p, solution: p[2] }, w3w: { kind: 'select', options: w, solution: w[0] }
          };
        })(),
        hilfen: [
          'Wer handelt in jedem Fall – die Beschäftigte oder der Träger?',
          'Die <strong>Hauptpflicht des Arbeitgebers</strong> ist die Vergütung. <strong>Verschwiegenheit</strong> und <strong>Wettbewerbsverbot</strong> sind Nebenpflichten des Arbeitnehmers.',
          'Zwei der drei Fälle betreffen Arbeitnehmerinnen.'
        ]
      },
      a4: {
        titel: 'Ermittlungsschritt 7 · Sofort raus?', type: 'table',
        prompt: 'Beurteilt die Fälle mit der Treppe: Darf sofort fristlos gekündigt werden – und was ist der angemessene nächste Schritt?',
        cols: ['Fall', 'Sofort fristlos?', 'Nächster Schritt'],
        rows: [
          { label: '<strong>F1</strong> Lea Sommer kommt zum ersten Mal 20 Minuten zu spät, weil sie im Stau stand. Sie war bisher pünktlich.', cells: ['f1', 'f1n'] },
          { label: '<strong>F2</strong> Jonas nimmt 300 € vom Lieferanten und lässt bei ihm überteuerte Ware bestellen.', cells: ['f2', 'f2n'] },
          { label: '<strong>F3</strong> Der Träger zahlt seit zwei Monaten kein Gehalt. Was darf die Erzieherin tun?', cells: ['f3', 'f3n'] }
        ],
        fields: (function () {
          var j = ['ja', 'nein', 'nicht der Arbeitgeber – die Erzieherin ist hier die Geschädigte'];
          var n = ['höchstens ein klärendes Gespräch', 'außerordentliche Kündigung binnen zwei Wochen ab Kenntnis', 'Arbeitsleistung zurückhalten, Gehalt einfordern, notfalls selbst fristlos kündigen'];
          return {
            f1: { kind: 'select', options: j, solution: j[1] }, f1n: { kind: 'select', options: n, solution: n[0] },
            f2: { kind: 'select', options: j, solution: j[0] }, f2n: { kind: 'select', options: n, solution: n[1] },
            f3: { kind: 'select', options: j, solution: j[2] }, f3n: { kind: 'select', options: n, solution: n[2] }
          };
        })(),
        errors: [{ when: { f1: 'ja' }, code: 'FRISTLOS_ZU_FRUEH' }],
        hilfen: [
          'Fragt: Wie schwer wiegt der Verstoß? Ist es das erste Mal? Und wer hat überhaupt die Pflicht verletzt?',
          '<strong>Außerordentliche Kündigung</strong> (§ 626 BGB): nur aus wichtigem Grund, wenn Abwarten unzumutbar ist. <strong>Zurückbehaltungsrecht</strong> (§ 273 BGB): Wer seinen Lohn nicht bekommt, darf die Arbeit zurückhalten.',
          'F2 ist ein schwerer Vertrauensbruch (sogar strafbar, § 299 StGB) – hier ist eine Abmahnung entbehrlich. F3 dreht den Spieß um.'
        ]
      },
      a4b: {
        titel: 'Ermittlungsschritt 8 · Leas Treppe', type: 'order', points: 4,
        prompt: 'Bringt die Reaktionen des Trägers auf Leas Verspätungen in eine sinnvolle Reihenfolge (oben = zuerst). Tippt auf ↑ und ↓.',
        items: {
          gespraech: 'Gespräch führen und Ursachen klären',
          abmahnung: 'Abmahnung schreiben (Termine, Uhrzeiten, verletzte Pflicht, Warnung)',
          letzte: 'bei erneutem Verstoß: letzte Abmahnung',
          kuendigung: 'ordentliche verhaltensbedingte Kündigung'
        },
        start: ['kuendigung', 'abmahnung', 'gespraech', 'letzte'],
        solution: ['gespraech', 'abmahnung', 'letzte', 'kuendigung'],
        hilfen: [
          'Stellt euch eine Treppe vor: Jede Stufe ist etwas schärfer als die vorige.',
          'Eine <strong>Abmahnung</strong> rügt, warnt und dokumentiert. Eine <strong>ordentliche Kündigung</strong> wegen Pflichtverletzungen setzt meist eine erfolglose Abmahnung voraus.',
          'Ganz unten steht das mildeste Mittel, ganz oben das härteste. Eine fristlose Kündigung kommt bei Lea nicht vor.'
        ]
      },
      merke: {
        titel: 'Merke · Was in eine Abmahnung gehört', type: 'cloze',
        prompt: 'Vervollständigt den Merksatz.',
        text: 'Eine Abmahnung nennt das Fehlverhalten {{g1}} (Datum, Uhrzeit, Pflicht), {{g2}} es und {{g3}} vor Folgen bis zur Kündigung. Sie wird in der {{g4}} abgelegt.',
        gaps: {
          g1: ['ungefähr', 'konkret', 'anonym'],
          g2: ['rügt', 'entschuldigt', 'belohnt'],
          g3: ['schützt', 'warnt', 'befreit'],
          g4: ['Rundmail', 'Personalakte', 'Elterngruppe']
        },
        solution: { g1: 'konkret', g2: 'rügt', g3: 'warnt', g4: 'Personalakte' },
        hilfen: [
          'Eine Abmahnung hat drei Aufgaben: Rüge, Warnung, Dokumentation.',
          '<strong>Rüge</strong> = das Fehlverhalten beanstanden. <strong>Warnung</strong> = Folgen ankündigen. <strong>Dokumentation</strong> = schriftlich festhalten.',
          'Denkt an Kapitel 4: Wo gehören vertrauliche Unterlagen über Beschäftigte hin – und wo gerade nicht?'
        ]
      },
      u3: {
        titel: 'Übung · Jonas’ Verspätungen', type: 'choice', points: 2,
        prompt: 'Jonas kommt innerhalb eines Monats dreimal 45 Minuten zu spät. Er wurde bisher nie abgemahnt. Die Einrichtungsleitung will sofort fristlos kündigen. Wie beurteilt ihr das?',
        options: [
          'Zulässig – dreimal zu spät ist ein wichtiger Grund.',
          'Unzulässig – Zuspätkommen ist kein so schwerer Verstoß, dass eine Abmahnung entbehrlich wäre. Nächster Schritt: Gespräch und Abmahnung mit konkreten Terminen.',
          'Unzulässig – Zuspätkommen darf der Arbeitgeber überhaupt nicht ahnden.',
          'Zulässig, wenn die Kündigung innerhalb eines Jahres ausgesprochen wird.'
        ],
        solution: 1,
        errors: [{ when: { answer: 0 }, code: 'FRISTLOS_ZU_FRUEH' }],
        hilfen: [
          'Wo auf der Treppe steht Jonas gerade?',
          '<strong>§ 626 BGB</strong>: fristlos nur, wenn Abwarten der Kündigungsfrist unzumutbar ist – und nur binnen zwei Wochen nach Kenntnis.',
          'Er wurde noch nie abgemahnt. Was fehlt also noch, bevor überhaupt eine Kündigung infrage kommt?'
        ]
      },
      u4: {
        titel: 'Übung · Lea nach der Abmahnung', type: 'table',
        prompt: 'Lea hat vor vier Wochen eine ordnungsgemäße Abmahnung erhalten und kommt trotzdem wieder um 11 statt um 7:30 Uhr. Der Träger hat mehr als zehn Beschäftigte. Ihr Stundenlohn beträgt 20 € brutto; in sechs Wochen hat sie jeweils 4 Stunden pro Woche nicht gearbeitet.',
        cols: ['Frage', 'Antwort'],
        rows: [
          { label: 'a) Welche Kündigung kommt jetzt in Betracht?', cells: ['kuend'] },
          { label: 'b) Welches Entgelt (in € brutto) entfällt für die nicht gearbeiteten Stunden?', cells: ['euro'] }
        ],
        fields: {
          kuend: { kind: 'select', options: ['außerordentliche (fristlose) Kündigung', 'ordentliche verhaltensbedingte Kündigung', 'gar keine – Lea ist unkündbar'], solution: 'ordentliche verhaltensbedingte Kündigung' },
          euro: { kind: 'number', solution: 480, points: 2 }
        },
        errors: [{ when: { kuend: 'außerordentliche (fristlose) Kündigung' }, code: 'FRISTLOS_ZU_FRUEH' }, { when: { euro: 80 }, code: 'RECHNUNG_EINE_WOCHE' }],
        hilfen: [
          'a) Gleicher Verstoß nach erfolgloser Abmahnung – welche Stufe der Treppe folgt? b) Stunden × Wochen × Stundenlohn.',
          '<strong>Ohne Arbeit kein Lohn</strong> (§§ 614, 326 Abs. 1 BGB). <strong>Kündigungsschutzgesetz</strong>: Bei mehr als zehn Beschäftigten braucht die Kündigung einen Grund.',
          'Rechnet zuerst die fehlenden Stunden insgesamt aus (4 pro Woche, 6 Wochen) und multipliziert dann mit 20 €.'
        ]
      }
    },

    fehlertexte: {
      FUNKTION_VERWECHSELT: 'Schutz- und Ordnungsfunktion des Tarifvertrags verwechselt.',
      TARIF_HOECHSTLOHN: 'Tariflohn für einen Höchstlohn gehalten – er ist ein Mindestlohn.',
      MITGLIED_STATT_BEZUGNAHME: 'Nur auf die Mitgliedschaft geschaut, die Bezugnahmeklausel übersehen.',
      FALSCHER_TARIFVERTRAG: 'Arbeitnehmer der Fremdfirma dem Haustarifvertrag des Trägers zugeordnet.',
      LEITENDE_ANGESTELLTE: 'Tarifvertrag auf den leitenden Geschäftsführer angewendet.',
      GUENSTIGKEIT_UMGEKEHRT: 'Günstigkeitsprinzip falsch herum angewendet.',
      NICHT_MEIN_BEREICH: 'Schadensabwendungspflicht außerhalb des eigenen Bereichs übersehen.',
      STUNDEN_VERWECHSELT: 'Geschuldete und tatsächliche Arbeitszeit nicht verglichen.',
      ENTGELTFORTZAHLUNG: 'Entgeltfortzahlung bei Krankheit (6 Wochen) übersehen.',
      BESCHAEFTIGUNG: 'Beschäftigungspflicht übersehen – Bezahlen allein genügt nicht.',
      FRISTLOS_ZU_FRUEH: 'Fristlose Kündigung bei leichterem Verstoß ohne Abmahnung für zulässig gehalten.',
      RECHNUNG_EINE_WOCHE: 'Entgeltkürzung nur für eine Woche statt für sechs Wochen berechnet.'
    },

    glossar: {
      'Kollektivarbeitsrecht': 'Regelt die Beziehungen von Gruppen: Gewerkschaften, Arbeitgeberverbände, Betriebsrat. Dazu gehören Tarifvertrags-, Betriebsverfassungs- und Arbeitskampfrecht.',
      'Koalitionsfreiheit': 'Jeder darf Vereinigungen bilden, um Arbeits- und Wirtschaftsbedingungen zu wahren und zu fördern – Gewerkschaften und Arbeitgeberverbände (Art. 9 Abs. 3 GG).',
      'Tarifautonomie': 'Gewerkschaften und Arbeitgeber(verbände) handeln Löhne und Arbeitsbedingungen ohne Einmischung des Staates aus.',
      'Tarifvertrag': 'Schriftliches Abkommen (§ 1 TVG) zwischen Gewerkschaft und Arbeitgeberverband oder einzelnem Arbeitgeber über Rechte und Pflichten sowie über Entgelt, Arbeitszeit, Urlaub u. a.',
      'Manteltarifvertrag': 'Regelt grundsätzliche Arbeitsbedingungen wie Arbeitszeit, Urlaub und Entgeltgruppen; Laufzeit meist mehrere Jahre.',
      'Entgelttarifvertrag': 'Regelt die konkreten Löhne und Gehälter; kürzere Laufzeit.',
      'Tarifbindung': 'Tarifgebunden sind die Mitglieder der Tarifvertragsparteien und der Arbeitgeber, der selbst Partei ist (§ 3 Abs. 1 TVG). Dann gilt der Tarifvertrag unmittelbar und zwingend (§ 4 TVG).',
      'Bezugnahmeklausel': 'Klausel im Arbeitsvertrag, die auf einen Tarifvertrag verweist. Er wird so Inhalt des Arbeitsvertrags – auch für Nicht-Mitglieder.',
      'Allgemeinverbindlicherklärung': 'Das Bundesministerium für Arbeit und Soziales kann einen Tarifvertrag auf gemeinsamen Antrag der Tarifparteien für alle der Branche verbindlich machen (§ 5 TVG).',
      'Hauptpflicht': 'Die zentrale Pflicht aus dem Arbeitsvertrag: für den Arbeitnehmer die Arbeitsleistung, für den Arbeitgeber die Vergütung.',
      'Weisungsrecht': 'Der Arbeitgeber bestimmt Inhalt, Ort und Zeit der Arbeit näher – soweit Vertrag, Betriebsvereinbarung, Tarifvertrag oder Gesetz nichts festlegen (§ 106 GewO).',
      'Entgeltfortzahlung': 'Bei unverschuldeter Krankheit zahlt der Arbeitgeber das Entgelt bis zu sechs Wochen weiter (§ 3 EFZG).',
      'Abmahnung': 'Schriftliche Rüge eines konkreten Fehlverhaltens mit Warnung vor Folgen bis zur Kündigung; wird in der Personalakte dokumentiert.',
      'ordentliche Kündigung': 'Kündigung mit Frist (§ 622 BGB) und schriftlich (§ 623 BGB). Bei mehr als zehn Beschäftigten braucht sie einen Grund (Kündigungsschutzgesetz).',
      'außerordentliche Kündigung': 'Fristlose Kündigung aus wichtigem Grund, wenn das Abwarten der Frist unzumutbar ist; nur binnen zwei Wochen nach Kenntnis (§ 626 BGB).',
      'Kündigungsschutzgesetz': 'Schützt Arbeitnehmer in Betrieben mit mehr als zehn Beschäftigten: Eine Kündigung braucht dann einen Grund (in der Person, im Verhalten oder betrieblich).'
    },

    fachwoerter: ['Hauptpflicht', 'Arbeitsleistung', 'Weisungsrecht', 'Nebenpflicht', 'Fürsorgepflicht', 'Gleichbehandlung', 'Haustarifvertrag', 'Bezugnahmeklausel', 'Günstigkeitsprinzip', 'Abmahnung', 'Rüge, Warnung, Dokumentation', 'ordentliche Kündigung', 'außerordentliche Kündigung', '§ 626 BGB', 'Entgeltkürzung', 'Kündigungsschutzgesetz'],

    presse: [
      { titel: 'Studie: Immer weniger Beschäftigte arbeiten nach Tarif', quelle: 'tagesschau.de', datum: 'Mai 2025', url: 'https://www.tagesschau.de/wirtschaft/arbeitsmarkt/weniger-beschaeftigte-arbeiten-nach-tarif-100.html', bezug: 'Spur 2: Wer nicht tarifgebunden ist, bekommt den Tarifvertrag nur über eine Bezugnahmeklausel oder eine Allgemeinverbindlicherklärung – wie Lea.' },
      { titel: 'Warnstreik trifft erneut kommunale Kitas', quelle: 'Süddeutsche Zeitung (dpa)', datum: 'Januar 2026', url: 'https://www.sueddeutsche.de/wirtschaft/tarifverhandlungen-warnstreik-trifft-erneut-kommunale-kitas-dpa.urn-newsml-dpa-com-20090101-260127-930-603158', bezug: 'Spur 1: Gestreikt wird in Tarifverhandlungen – während der Laufzeit eines Tarifvertrags gilt die Friedenspflicht.' },
      { titel: 'Bundestag verabschiedet das Tariftreuegesetz', quelle: 'ZEIT ONLINE', datum: 'Februar 2026', url: 'https://www.zeit.de/arbeit/2026-02/tariftreuegesetz-bundestag-traifvertragliche-arbeitsbedingungen-gxe', bezug: 'Spur 1 und 2: Der Staat will Tarifverträge stärken – öffentliche Aufträge nur noch für Unternehmen, die tarifliche Bedingungen einhalten.' },
      { titel: 'SPD-Fraktion im Norden lehnt Karenztage im Krankheitsfall ab', quelle: 'Süddeutsche Zeitung (dpa)', datum: 'April 2026', url: 'https://www.sueddeutsche.de/wirtschaft/lohnfortzahlung-bei-krankheit-spd-fraktion-im-norden-lehnt-karenztage-im-krankheitsfall-ab-dpa.urn-newsml-dpa-com-20090101-260428-930-1319', bezug: 'Spur 4: Die Entgeltfortzahlung im Krankheitsfall ist eine Pflicht des Arbeitgebers – über einen unbezahlten ersten Krankheitstag wird gestritten.' }
    ],
    presseStand: '30.11.2026',

    diskussion: [
      'Nur noch etwa die Hälfte der Beschäftigten arbeitet in einem tarifgebundenen Betrieb. Sollte der Staat mehr Tarifverträge für allgemeinverbindlich erklären – oder greift er damit in die Tarifautonomie ein?',
      'Kita-Streiks treffen vor allem Eltern und Kinder. Ist die Friedenspflicht ein fairer Ausgleich – oder schwächt sie die Beschäftigten?',
      'Lea hat vielleicht private Gründe für ihr Zuspätkommen. Wie viel Rücksicht schuldet ihr der Träger aus seiner Fürsorgepflicht – und wo endet sie?',
      'Darf eine Erzieherin auf Social Media über ihren Kita-Alltag posten? Wo enden Meinungsfreiheit und wo beginnen Treue- und Verschwiegenheitspflicht?'
    ],

    aufloesung: {
      antworten: [
        { k: 'a', t: '<strong>Hauptpflicht: Arbeitsleistung</strong> – 39 Stunden pro Woche, Dienstbeginn 7:30 Uhr (Arbeitsvertrag § 3 und Haustarifvertrag § 6). Lea verletzt sie: Es fehlen 39 − 35 = 4 Stunden pro Woche. Dazu missachtet sie die Weisung zum Dienstbeginn und die Rücksicht auf die Kolleginnen, die die Frühdienstkinder allein betreuen mussten (§ 241 Abs. 2 BGB).' },
        { k: 'b', t: 'Stufenweise: <strong>Gespräch</strong> (Ursachen klären) → <strong>Abmahnung</strong> (konkret, Rüge, Warnung, Personalakte) → bei Wiederholung <strong>letzte Abmahnung</strong> → <strong>ordentliche verhaltensbedingte Kündigung</strong>. Keine fristlose Kündigung. <strong>Gehalt:</strong> Für nicht geleistete Stunden entfällt das Entgelt (§§ 614, 326 Abs. 1 BGB). Der Träger selbst muss Gleichbehandlung, Fürsorge und Datenschutz beachten.' },
        { k: 'c', t: 'Nicht wegen Tarifbindung – Lea ist kein Mitglied –, sondern wegen der <strong>Bezugnahmeklausel</strong> in § 2 ihres Arbeitsvertrags. Der Haustarifvertrag ist damit Inhalt ihres Vertrags.' }
      ],
      mail: 'Liebe Frau Brenner, die Personalabteilung empfiehlt ein stufenweises Vorgehen: (1) Gespräch mit Lea Sommer zu den Ursachen; (2) schriftliche Abmahnung mit den konkreten Terminen (Dienstbeginn 7:30 Uhr, tatsächliche Ankunft), Rüge und Warnung; (3) die nicht geleisteten Stunden (aktuell 4 pro Woche) werden nicht vergütet; (4) bei Wiederholung weitere Abmahnung, danach ordentliche Kündigung. Eine fristlose Kündigung ist nicht möglich. Die 39 Stunden gelten für Frau Sommer, weil ihr Arbeitsvertrag auf den Haustarifvertrag verweist (Bezugnahmeklausel). Bitte dokumentieren Sie weiter jeden Verstoß mit Datum und Uhrzeit und behandeln Sie die Angelegenheit vertraulich. Viele Grüße, Petra Wachter'
    },

    offen: {
      titel: 'Das Schlussplädoyer',
      szenario: 'Zwei Wochen später, das Gespräch mit Lea Sommer. Lea erklärt: <em>„Seit dem Sommer bin ich alleinerziehend. Die Kita meines Sohnes öffnet erst um 7:45 Uhr – vorher kann ich ihn nirgends abgeben. Ich schaffe den Frühdienst schlicht nicht.“</em> Nadine Brenner bleibt hart: <em>„Privatsache. Wer nicht pünktlich ist, fliegt – am besten sofort.“</em> Petra Wachter bittet die Personalabteilung um eine Empfehlung.',
      frage: 'Beurteilt die Lage als Personalabteilung aus Sicht beider Vertragsparteien: Welche Pflichten hat Lea, welche hat der Träger – und wie weit reicht Nadine Brenners Forderung rechtlich? Entwickelt eine begründete Lösung, die rechtlich trägt und Leas Situation berücksichtigt.',
      fachwoerter: null,
      erwartung: [
        'Lea: Hauptpflicht Arbeitsleistung (39 Std., Dienstbeginn 7:30 Uhr laut Vertrag und Haustarifvertrag über die Bezugnahmeklausel) wird verletzt; private Gründe heben die Pflicht nicht auf, Rücksichtnahme gegenüber Kolleginnen.',
        'Rechtliche Grenze für Nadine Brenner: keine fristlose Kündigung (§ 626 BGB: kein wichtiger Grund, unzumutbar ist das Abwarten nicht); richtige Treppe Gespräch → Abmahnung → letzte Abmahnung → ordentliche Kündigung (Frist § 622, schriftlich § 623, Kündigungsschutzgesetz bei mehr als zehn Beschäftigten).',
        'Entgelt: Für die nicht geleisteten Stunden entfällt der Lohn (§§ 614, 326 Abs. 1 BGB).',
        'Pflichten des Trägers: Fürsorgepflicht (Gesundheit, Rücksicht), Gleichbehandlung (nicht strenger als bei anderen), Datenschutz (Leas private Lage vertraulich behandeln).',
        'Lösungsideen: Gespräch dokumentieren, Dienstplan oder Dienstbeginn anpassen (Spätdienst statt Frühdienst, Tausch mit Kolleginnen), klare Absprache mit Frist, Abmahnung nur, wenn die Absprache gebrochen wird; Abwägung der Interessen beider Seiten.',
        'Qualität: Perspektive beider Parteien, Fachsprache, Bezug auf den Fall, begründete eigene Empfehlung (Behauptung – Begründung – Folgerung).'
      ]
    }
  };

  root.SW.AKTE.offen.fachwoerter = root.SW.AKTE.fachwoerter;
  root.SW.AKTEN = root.SW.AKTEN || {};
  root.SW.AKTEN[root.SW.AKTE.id] = root.SW.AKTE;
})(this);
