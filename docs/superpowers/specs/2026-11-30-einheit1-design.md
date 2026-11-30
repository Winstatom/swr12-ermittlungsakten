# SwR 12 · Ermittlungsakten – Design der Einheit 1 (LB 2)

Stand: 30.11.2026 · Status: Entwurf zur Freigabe

## 1. Zweck und Hintergrund

Ein erster Test einer lokalen Lernplattform für Sozialwirtschaft und Recht, Jahrgangsstufe 12, bayerische FOS (LehrplanPLUS, Lernbereich 2: „Für ein soziales Unternehmen Personal einstellen, führen und Arbeitsverträge beenden“). Die Schüler arbeiten selbstständig im Browser (Chromebook, iPad). Ihr Fortschritt bleibt nur auf ihrem Gerät. Nach jeder Akte erzeugen sie eine Ergebnis-Karte (PNG) und schicken sie der Lehrkraft. Ein lokales Auswertungstool liest die Karten exakt aus und erstellt eine Klassenübersicht.

Die Plattform wird im Schuljahr um weitere Akten ergänzt. Jedes Kapitel ist als True-Crime-Doku erzählt: Die Schüler ermitteln als Personalabteilung der (fiktiven) Rieser Lebenshilfe e. V., Kita Kraterkrümel, Nördlingen.

Fachliche Grundlage sind die Materialien der Lehrkraft (Info-Arbeitsblätter, Übungen, Lösungen, Präsentationen zu Stunde 1 und 2). Es werden keine neuen Fachinhalte erfunden.

## 2. Ziele, Nicht-Ziele, Anti-Ziele

**Ziele**
- Zwei Akten für Einheit 1, inhaltlich deckungsgleich mit Stunde 1 und 2.
- Alle geforderten Medien je Akte: Infografik, Flussdiagramm, Mindmap, Podcast, animierte Erklärsequenz, Merkzettel Fachbegriffe, aktuelle Schlagzeilen, Diskussionsfragen, offene Abschlussfrage mit zuschaltbarem Fachwortkasten.
- Offene Antwort tippen oder zeichnen; Export als PNG (für die Lehrkraft) und PDF (Druckansicht).
- Ergebnis-Karte, die das Auswertungstool zuverlässig liest, auch als Screenshot oder nach Messenger-Komprimierung.
- Lokales Auswertungstool mit Klassenübersicht, Fehleranalyse, Bewertung der offenen Antworten und CSV-Export.
- Erweiterbar: neue Akten ohne Umbau der Grundstruktur.

**Nicht-Ziele**
- Kein Server, keine Benutzerkonten, keine Datenbank.
- Keine automatische Bewertung der offenen Antwort durch eine KI.
- Keine Schülerdaten im Repository.

**Anti-Ziele (wäre ein Fehlschlag, auch wenn es technisch läuft)**
- Schüler verlieren ihren Fortschritt oder ihre Antwort, bevor sie exportiert ist.
- Die Ergebnis-Karte lässt sich nicht einlesen.
- Bedienung auf dem iPad hakt (Drag-and-Drop, winzige Ziele).
- Fachliche Fehler oder unbelegte Paragraphen.
- Die Doku-Erzählung verdrängt den Fachinhalt.

## 3. Rahmenbedingungen

- Standards für HTML-Unterrichtstools: eine selbstenthaltene HTML-Datei je Akte mit eingebettetem CSS und JavaScript im ES5-Stil, keine Build-Schritte, Grafiken mit Canvas oder Inline-SVG, kein Chart.js.
- iOS-Safari-sicher: keine Inline-Event-Handler, kein `NodeList.forEach`, kein `classList.toggle` mit zwei Argumenten, keine `passive`-Optionen, kein Drag-and-Drop (Tippen und Auswählen).
- Offline-fähig: Bibliotheken (QR-Erzeugung, QR-Lesen) werden inline eingebettet. Einzige externe Dateien sind die Podcast-MP3s neben der HTML-Datei.
- localStorage mit eigenem Namespace je Akte und Version (`swr12.lb2.akte1.v1`), dazu JSON-Export und -Import für den Gerätewechsel.
- Datenschutz: Name und Klasse gibt der Schüler selbst ein. Sie verlassen das Gerät nur über die Ergebnis-Karte, die er aktiv verschickt.
- Podcasts über ElevenLabs. Das Konto ist auf dem Free-Tarif mit etwa 9.500 freien Zeichen im laufenden Monat. Free-Tarif heißt Namensnennung („Audio erzeugt mit ElevenLabs“).
- Medienquellen für Schlagzeilen: Tagesschau, Deutschlandfunk, SZ, FAZ, Die Zeit, Handelsblatt und vergleichbare.

## 4. Ansätze für die Ergebnis-Sicherung (entschieden: A)

| | Ansatz | Bewertung |
|---|---|---|
| **A (gewählt)** | PNG-Ergebnis-Karte mit sichtbarem Inhalt, vollständige Daten unsichtbar in der Bilddatei (PNG-tEXt-Chunk) und kompakt als QR-Code | Liest Originaldatei exakt; Screenshot oder komprimiertes Bild über den QR-Code |
| B | Nur Screenshot, Texterkennung im Tool | unzuverlässig, verfälscht Punkte |
| C | PNG plus separate JSON-Datei | zwei Dateien pro Schüler, fehleranfällig |

## 5. Aufbau

```
swr12-ermittlungsakten/
  index.html                       Startseite: Name/Klasse, Aktenübersicht, Fortschritt
  lb2/akte1-selin.html             Akte 1 – Der Fall Selin Aydin
  lb2/akte2-lea.html               Akte 2 – Der Fall Lea Sommer
  lb2/audio/akte1.mp3, akte2.mp3   Podcasts
  lehrkraft/auswertung.html        Auswertungstool (lokal öffnen)
  docs/                            Design, Plan, Quellen, Lehrkraft-Anleitung
  tests/                           Node-Tests, jsdom-Smoke-Test, Playwright-Prüfung
```

Bereitstellung über GitHub Pages aus dem öffentlichen Repository `swr12-ermittlungsakten`, zusätzlich als ZIP-Download für den Offline-Einsatz oder mebis.

Jede Akte hält ihren Inhalt in einem Datenobjekt (Kapitel, Aufgaben, Lösungen, Hilfen, Glossar). Die Darstellungslogik ist in allen Akten gleich. Eine neue Akte entsteht durch Kopieren und Austauschen des Datenobjekts.

## 6. Aufbau einer Akte (Doku-Dramaturgie)

| Kapitel | Inhalt | Medien |
|---|---|---|
| 0 · Cold Open | Die Nachricht an die Personalabteilung als Beweisstück, die drei Leitfragen a–c als „offene Ermittlungsfragen“ | Podcast-Player (Episode der Akte) |
| 1 · Lagebesprechung | Überblick und Einordnung | Mindmap, Infografik |
| 2–4 · Spurensicherung | Die Aufträge aus dem Info-Arbeitsblatt als interaktive Ermittlungsschritte, je mit Hilfen Grün/Gelb/Rot | Flussdiagramm, animierte Erklärsequenz |
| 5 · Die Presse berichtet | 3–5 echte Schlagzeilen mit Quelle, Datum und Link, je eine Zeile „Was hat das mit unserem Fall zu tun?“ | – |
| 6 · Verhör der Experten | Diskussionsfragen (nicht bewertet) | – |
| 7 · Auflösung | Lösung des Impulsproblems nach Abschluss der Ermittlung | – |
| 8 · Schlussplädoyer | Offene Abschlussfrage, Fachwortkasten zuschaltbar, Eingabe tippen oder zeichnen | Export PNG/PDF |

Durchgehend: Merkzettel Fachbegriffe (Begriffe beim Antippen im Text erklären und auf den eigenen Merkzettel legen; Merkzettel druckbar).

### Akte 1 – Der Fall Selin Aydin (Stunde 1)
- Spuren: Aufgaben der Personalabteilung (8 Aufgaben, Situationen A–H zuordnen); Gebiete des Arbeitsrechts und Arbeitnehmerbegriff (§ 611a BGB); Vertragsfreiheit und Grenzen (S1–S4); Rangfolge, Günstigkeitsprinzip, Urlaubsrechnung (Werktage → Arbeitstage).
- Infografik: Rangfolge-Pyramide. Mindmap: Aufgaben der Personalabteilung. Flussdiagramm: „Ist die Person Arbeitnehmer?“ und Günstigkeitsprüfung.
- Erklärsequenz: „24 Werktage sind nicht 24 Arbeitstage“ und „Wer gewinnt – Gesetz, Tarif oder Vertrag?“.
- Übungen aus S1_Uebungen werden als zusätzliche Ermittlungsschritte übernommen.

### Akte 2 – Der Fall Lea Sommer (Stunde 2)
- Spuren: Tarifvertrag anwenden (Funktionen, Geltung für vier Personen, Günstigkeitsprinzip V1/V2); Pflichten des Arbeitnehmers (S1–S5); Pflichten des Arbeitgebers (S1–S5); Folgen von Pflichtverletzungen (F1–F3, Reihenfolge für Leas Fall).
- Infografik: Tarifvertrag (Gewerkschaft ↔ Arbeitgeber(verband) → Tarifvertrag → Arbeitsverhältnis). Mindmap: Pflichten AN/AG. Flussdiagramm: „Gilt der Tarifvertrag für diese Person?“ und Eskalationstreppe Gespräch → Abmahnung → letzte Abmahnung → Kündigung.
- Erklärsequenz: „Wie der Haustarifvertrag zu Lea kommt“ und „Die Treppe“.
- Übungen aus S2_Uebungen inklusive Lohnrechnung (480 €).

## 7. Aufgabentypen und Bewertung

- Typen, alle per Tippen: Einfachauswahl, Zuordnung (Element antippen, dann Ziel antippen), Lückentext mit Auswahl, Ja/Nein mit Begründungsbaustein, Reihenfolge per Hoch-/Runter-Knöpfen, Zahleneingabe.
- Jede Aufgabe hat eine feste ID (`a1.s2.1`), Punktzahl und zu typischen Fehlern einen Fehlercode (z. B. `WERKTAG_ARBEITSTAG`).
- Sofort-Rückmeldung nach dem Prüfen; zwei Versuche, gewertet wird der erste. Die Lösung erscheint nach dem zweiten Versuch.
- Hilfen Grün/Gelb/Rot werden protokolliert, aber nicht von den Punkten abgezogen. Die Lehrkraft sieht die Nutzung im Auswertungstool.
- Fachwortkasten bei der offenen Frage: Nutzung wird protokolliert, kein Abzug.

## 8. Ergebnis-Karte (PNG)

- Größe 1080 px breit, Höhe nach Inhalt. Sichtbar: Name, Klasse, Akte, Datum/Uhrzeit, Punkte je Spur und gesamt, Hilfennutzung, offene Antwort (Text bzw. Zeichnung), QR-Code.
- Unsichtbar im PNG-tEXt-Chunk `swr12`: vollständiges JSON (Version, Akte, Name, Klasse, Zeitstempel, alle Antworten, Punkte, Fehlercodes, Hilfen, offener Text) plus Prüfsumme, die nachträgliches Bearbeiten erkennbar macht (kein Schutz gegen gezielte Manipulation).
- QR-Code: kompakte Fassung (Akte, Name, Klasse, Zeitstempel, Punkte je Aufgabe, Fehlercodes, Hilfen). Der offene Text ist nur enthalten, soweit er hineinpasst. Bei einem Screenshot liest das Tool den Rest nicht, die Lehrkraft sieht die Antwort aber im Bild.
- Export: „Ergebnis-Karte speichern“ (PNG-Download, auf dem iPad über das Teilen-Menü) und „Drucken/PDF“ (Druckansicht). Das Auswertungstool liest nur PNG.
- Hinweis für Schüler auf der Karte: „Bitte die Datei schicken, keinen Screenshot.“

## 9. Auswertungstool (lehrkraft/auswertung.html)

- Mehrere PNGs auf einmal auswählen oder hineinziehen (Lehrkraft-Rechner, deshalb hier Drag-and-Drop erlaubt, zusätzlich Dateiauswahl).
- Lesen: zuerst tEXt-Chunk, sonst QR-Code (jsQR) aus dem Bild. Status je Karte: „vollständig“, „nur QR“, „nicht lesbar“, „geändert“ (Prüfsumme), „doppelt“ (neuere Karte desselben Schülers gewinnt).
- Ansichten: Klassentabelle (Schüler × Aufgaben), Aufgabenstatistik (Lösungsquote, häufigste Fehlercodes mit Klartext), Detailansicht je Schüler mit Karte und offener Antwort.
- Offene Antworten: Punktefeld und Kommentar je Schüler, Speicherung im localStorage des Lehrkraft-Rechners, JSON-Export/Import.
- CSV-Export für die Notenverwaltung.

## 10. Medien

- **Podcasts:** je Akte eine Episode mit etwa 3 Minuten und zwei Stimmen (Ermittlerin, Erzähler), deutsche Stimmen aus ElevenLabs. Budget: etwa 2.800 Zeichen je Episode, damit bei 9.500 freien Zeichen Puffer für eine Neuaufnahme bleibt. Skript wird vor der Erzeugung der Lehrkraft gezeigt. Transkript als Text unter dem Player (Barrierefreiheit).
- **Animierte Erklärsequenzen:** Canvas- bzw. SVG-Animationen in Schritten mit Untertiteln, Abspielen/Pause/Schritt zurück, ohne Ton.
- **Schlagzeilen:** Recherche bei den genannten Medien zu Tarifverhandlungen im Sozial- und Erziehungsdienst, Mindestlohn 2027, Urteilen des Bundesarbeitsgerichts zu Urlaub, Abmahnung und Arbeitnehmerbegriff. Fester Stand mit Datum. Nur Überschrift, Quelle, Datum, Link und eigene Ein-Satz-Einordnung, keine übernommenen Artikeltexte.

## 11. Fachliche Absicherung

- Die in den Lösungen als „nicht online geprüft“ markierten Normen werden gegen gesetze-im-internet.de geprüft (u. a. § 5 JArbSchG, § 3 MiLoG, § 14 Abs. 4 TzBfG, §§ 273, 280, 326, 613, 614, 616, 618, 622, 623 BGB, § 77 Abs. 3 BetrVG, §§ 106, 109 GewO, §§ 60, 74 HGB, § 3 EFZG, § 23 KSchG, § 20 Abs. 9 IfSG). Abweichungen meldet der Builder der Lehrkraft, statt sie still zu ändern.
- Quellenliste in `docs/quellen.md`. Fiktive Personen und Unternehmen werden als fiktiv gekennzeichnet.

## 12. Prüfung vor Lieferung

- `node --check` für alle Skripte; Bewertungslogik, Kodierung und Prüfsumme als Node-Tests.
- jsdom-Smoke-Test je Seite.
- Rundlauf-Test: Akte vollständig durchspielen (Playwright), Karte erzeugen, Karte im Auswertungstool einlesen; dasselbe mit einem verkleinerten JPEG-Screenshot (nur QR-Weg).
- Sichtprüfung in iPad- und Chromebook-Größe.

## 13. Vom Builder zu entscheiden

- Konkrete Farb- und Schriftgestaltung im Doku-Stil (dunkler Aktenlook, gut lesbar, Hell- und Dunkelmodus).
- Genaue Punktverteilung je Aufgabe.
- Formulierung der Diskussionsfragen und der offenen Abschlussfrage, angelehnt an die Impulsprobleme; werden der Lehrkraft vor der Fertigstellung gezeigt.

## 14. Bereitstellung

- Repository `Winstatom/swr12-ermittlungsakten` (öffentlich) ist angebunden. GitHub Pages muss einmalig in den Repository-Einstellungen aktiviert werden (Branch `main`, Ordner `/`).
