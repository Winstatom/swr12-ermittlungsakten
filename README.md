# SwR 12 · Ermittlungsakten

Lernplattform für Sozialwirtschaft und Recht, Jahrgangsstufe 12, FOS Bayern (LehrplanPLUS). Jede Akte erzählt ein Thema als True-Crime-Fall.

- **Schüler:** `index.html` öffnen (oder über GitHub Pages). Der Fortschritt bleibt im eigenen Browser. Am Ende jeder Akte die Ergebnis-Karte (PNG) speichern und an die Lehrkraft schicken.
- **Lehrkraft:** `lehrkraft/auswertung.html` lokal öffnen und die Karten hineinziehen.

Alle Personen und Unternehmen sind frei erfunden.

## Entwicklung

```
npm install
npm test        # baut und testet
```

Quelltexte liegen in `src/` und `lib/`; `tools/build.js` bettet sie in die ausgelieferten HTML-Dateien ein. Die gebauten Dateien werden mit eingecheckt, damit GitHub Pages sie direkt ausliefert.
