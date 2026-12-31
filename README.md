# Govee Pixelstudio

**Deine Ideen als Lichtanimation – für das Govee H6811 (40 × 12 LEDs).**

Ein kostenloser, unabhängiger Pixelgrafik- und Animationseditor. Erstelle eigene Motive, Laufschriften und Animationen und importiere sie anschließend in Govee Home. Es ist keine Anmeldung notwendig.

## Download

| Version | Plattform |
| --- | --- |
| [Mac-App (.dmg)](https://github.com/Nash2112/govee-pixelstudio/releases) | macOS, Apple Silicon (M1 und neuer) |
| [HTML-Datei herunterladen](https://github.com/Nash2112/govee-pixelstudio/blob/main/web/index.html) | macOS, Windows, Linux – eine einzelne Datei, läuft offline im Browser |
| [Web-Releases (.html)](https://github.com/Nash2112/govee-pixelstudio/releases?q=web-v&expanded=true) | Eigenständige, versionierte HTML-Downloads, unabhängig vom Mac-Build |

**Mac:** DMG öffnen und Govee Pixelstudio in den Ordner Programme ziehen. Ab Version 0.3.1 ist das App-Bundle ad-hoc signiert und wird vor der Veröffentlichung auf Integrität geprüft. Die App besitzt keine Apple Developer ID und ist nicht notarisiert; macOS kann beim ersten Start weiterhin eine Sicherheitsmeldung anzeigen. Version 0.3.0 hatte einen Signaturfehler; bitte die neuere Version verwenden.

**Web:** Den HTML-Link öffnen und oben rechts das Download-Symbol („Download raw file“) anklicken. Die heruntergeladene Datei `index.html` bzw. `Govee-Pixelstudio.html` per Doppelklick im Browser öffnen. Keine Installation, keine Anmeldung und keine Internetverbindung erforderlich.

## Funktionen

- Pixelgenaues Raster mit 40 × 12 LEDs (480 Pixel)
- Zeichnen, Radieren, Füllen, freie Farbwahl und Bildimport
- 10 Bilder als DIY-Standard, bis zu 160 experimentelle Animationsbilder mit Live-Vorschau
- Textgenerator mit Schrifthöhe von 5 bis 12 Pixeln und variabler Breite
- **40 animierte Motivvorlagen** in Kategorien mit Vorschau und Suche
- **Text- und Symbolstudio:** zwei unabhängig bewegte, positionierbare Textzeilen; automatische Textbereichs-Anpassung an feststehende Mini-Symbole (ab 0.4.1), alternativ manuelle Breite; automatische Anzahl der Animationsbilder für vollständige Laufschrift (ab 0.4.3, bis 160 Bilder), Plus- und Et-Zeichen; nahtlose Laufschrift (ab 0.4.4) mit unabhängiger Anpassung des Tempos an die gemeinsame Bildanzahl, alternativ klassisches Ein- und Auslaufen; große Schrift mit gegenläufigen Hälften, Zusammenführen und Auseinanderlaufen; fünf Schrifteffekte
- **40 Mini-Grafiken** (inkl. Akku, Ladebalken, Sinuskurve und Sonnenaufgang), bis zu sechs frei positionierbare, skalierbare, spiegelbare und animierbare Symbol-Layer
- Komprimierter GIF-Export mit optionaler Zusammenfassung gleicher Bilder, exakter Dateigrößenanzeige und einstellbaren Exportlimits
- Testanimationen mit 10, 20, 40, 80 und 160 eindeutig unterscheidbaren Bildern
- Eigene Motivbibliothek: PNG/GIF/JSON importieren, Vorlagen speichern, umbenennen, löschen und als Motivpaket sichern
- PNG-, GIF- und ZIP-Export in Originalauflösung
- Speichern und Laden eigener Projekte als JSON

## So geht's

1. Ein Motiv wählen oder selbst zeichnen.
2. Bei Bedarf weitere Animationsbilder erstellen und in der Live-Vorschau abspielen.
3. Das Motiv als PNG, GIF oder als ZIP mit Einzelbildern exportieren.
4. In der Govee Home App das H6811 öffnen, im DIY-Grafikeditor das Bildsymbol auswählen und die Datei importieren.
5. Anwenden und speichern.

PNG-Import ist am H6811 erprobt. GIF-Import und längere Animationen müssen am Gerät getestet werden. Die zehn DIY-Zeichenflächen sind keine belegte GIF- oder Speicherobergrenze. Govee veröffentlicht keine bestätigte interne Speichergröße oder maximale GIF-Bildanzahl für dieses Modell. Die einstellbaren Limits im Editor sind rein lokale Schutzgrenzen. Teste zunächst 10, danach 20, 40, 80 und 160 Bilder; bei Bedarf einzelne PNGs importieren.

## Vorherige Version

[Mac 0.3.1](https://github.com/Nash2112/govee-pixelstudio/releases/tag/v0.3.1) · [HTML 0.3.1](https://github.com/Nash2112/govee-pixelstudio/releases/tag/web-v0.3.1). Die alten Release-Dateien bleiben unverändert. [Mac 0.4.0](https://github.com/Nash2112/govee-pixelstudio/releases/tag/v0.4.0) · [HTML 0.4.0](https://github.com/Nash2112/govee-pixelstudio/releases/tag/web-v0.4.0).

## Datenschutz

Das Pixelstudio arbeitet lokal. Die Grafiken werden nicht an einen Server übertragen. Keine Telemetrie, keine Govee-API, keine ChatGPT-Anmeldung.

## Mitmachen

Ideen, Fehlerberichte und Verbesserungen sind willkommen: [Issues](https://github.com/Nash2112/govee-pixelstudio/issues).

Für Entwickler: [Build- und Release-Anleitung](DEVELOPMENT.md). Die sichtbare Versionsnummer in Kopfzeile und Browser-Titel sowie die native App-Version werden aus `package.json` mit `npm run version:sync` synchronisiert. Die Build-Tests schlagen bei abweichenden Versionsangaben fehl.

## Lizenz

[MIT](LICENSE). Dies ist ein unabhängiges Projekt und kein offizielles Produkt von Govee.
