# Govee Pixelstudio

**Deine Ideen als Lichtanimation – für das Govee H6811 (40 × 12 LEDs).**

Ein kostenloser, unabhängiger Pixelgrafik- und Animationseditor. Erstelle eigene Motive, Laufschriften und Animationen und importiere sie anschließend in Govee Home. Es ist keine Anmeldung notwendig.

## Download

| Version | Plattform |
| --- | --- |
| [Mac-App (.dmg)](https://github.com/Nash2112/govee-pixelstudio/releases) | macOS, Apple Silicon (M1 und neuer) – sobald der erste erfolgreiche Build veröffentlicht ist |
| [HTML-Datei herunterladen](https://github.com/Nash2112/govee-pixelstudio/blob/main/web/index.html) | macOS, Windows, Linux – eine einzelne Datei, läuft offline im Browser |
| [Web-Releases (.html)](https://github.com/Nash2112/govee-pixelstudio/releases?q=web-v&expanded=true) | Eigenständige, versionierte HTML-Downloads, unabhängig vom Mac-Build |

**Mac:** DMG öffnen und Govee Pixelstudio in den Ordner Programme ziehen. Ab Version 0.3.1 ist das App-Bundle ad-hoc signiert und wird vor der Veröffentlichung auf Integrität geprüft. Die App besitzt keine Apple Developer ID und ist nicht notarisiert; macOS kann beim ersten Start weiterhin eine Sicherheitsmeldung anzeigen. Version 0.3.0 hatte einen Signaturfehler; bitte die neuere Version verwenden.

**Web:** Den HTML-Link öffnen und oben rechts das Download-Symbol („Download raw file“) anklicken. Die heruntergeladene Datei `index.html` bzw. `Govee-Pixelstudio.html` per Doppelklick im Browser öffnen. Keine Installation, keine Anmeldung und keine Internetverbindung erforderlich.

## Funktionen

- Pixelgenaues Raster mit 40 × 12 LEDs (480 Pixel)
- Zeichnen, Radieren, Füllen, freie Farbwahl und Bildimport
- Bis zu zehn Animationsbilder mit Live-Vorschau und einstellbarer Geschwindigkeit
- Textgenerator mit Schrifthöhe von 5 bis 12 Pixeln und variabler Breite
- **40 animierte Motivvorlagen** in Kategorien mit Vorschau und Suche
- Eigene Motivbibliothek: PNG/GIF/JSON importieren, Vorlagen speichern, umbenennen, löschen und als Motivpaket sichern
- PNG-, GIF- und ZIP-Export in Originalauflösung
- Speichern und Laden eigener Projekte als JSON

## So geht's

1. Ein Motiv wählen oder selbst zeichnen.
2. Bei Bedarf weitere Animationsbilder erstellen und in der Live-Vorschau abspielen.
3. Das Motiv als PNG, GIF oder als ZIP mit Einzelbildern exportieren.
4. In der Govee Home App das H6811 öffnen, im DIY-Grafikeditor das Bildsymbol auswählen und die Datei importieren.
5. Anwenden und speichern.

PNG-Import ist am H6811 erprobt. Die Unterstützung animierter GIFs kann von Modell und App-Version abhängen; bei Bedarf die einzelnen PNGs importieren.

## Datenschutz

Das Pixelstudio arbeitet lokal. Die Grafiken werden nicht an einen Server übertragen. Keine Telemetrie, keine Govee-API, keine ChatGPT-Anmeldung.

## Mitmachen

Ideen, Fehlerberichte und Verbesserungen sind willkommen: [Issues](https://github.com/Nash2112/govee-pixelstudio/issues).

Für Entwickler: [Build- und Release-Anleitung](DEVELOPMENT.md).

## Lizenz

[MIT](LICENSE). Dies ist ein unabhängiges Projekt und kein offizielles Produkt von Govee.
