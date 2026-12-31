# Govee Pixelstudio

**Deine Ideen als Lichtanimation – für das Govee H6811 (40 × 12 LEDs).**

Ein kostenloser, unabhängiger Pixelgrafik- und Animationseditor. Erstelle eigene Motive, Laufschriften und Animationen und importiere sie anschließend in Govee Home. Es ist keine Anmeldung notwendig.

## Download – empfohlene HTML-Version

### [⬇ Govee Pixelstudio als HTML herunterladen](https://github.com/Nash2112/govee-pixelstudio/releases/download/web-latest/Govee-Pixelstudio.html)

**Windows · macOS · Linux | kostenlos | keine Installation**

1. Klicke auf den Download-Link. Die Datei `Govee-Pixelstudio.html` landet normalerweise im Ordner **Downloads**.
2. Öffne diesen Ordner und klicke die heruntergeladene HTML-Datei doppelt an.
3. Der Editor öffnet sich in deinem Standardbrowser. Fertig!

Du brauchst weder ein GitHub-Konto noch ChatGPT, eine App-Installation oder eine Internetverbindung nach dem Download. Du kannst die Datei auch in einen eigenen Ordner verschieben oder eine Verknüpfung auf dem Desktop ablegen.

**Weitere Downloads:** [HTML-Version 0.4.4 (Direktdownload)](https://github.com/Nash2112/govee-pixelstudio/releases/download/web-v0.4.4/Govee-Pixelstudio.html) · [Alle HTML-Versionen](https://github.com/Nash2112/govee-pixelstudio/releases?q=web-v&expanded=true) · [Quellcode ansehen](https://github.com/Nash2112/govee-pixelstudio/blob/main/web/index.html).

## Bedienungsanleitung (Deutsch)

**[Ausführliche Schritt-für-Schritt-Anleitung öffnen](ANLEITUNG.md)** – von der ersten Vorlage über zweizeilige Laufschriften und den Export bis zur Übertragung auf iPhone/Android und zum Import in Govee Home.

[Direkt zur GIF-Import-Anleitung](ANLEITUNG.md#gif-in-govee-home-importieren)

## macOS-App – experimentell, noch nicht regulär freigegeben

Für Apple Silicon (M1 und neuer) gibt es experimentelle DMG-Builds. Die Architektur, Integrität und Ad-hoc-Signatur werden in GitHub Actions geprüft. Die Anwendung besitzt jedoch keine offizielle Apple Developer ID, ist **nicht von Apple notarisiert** und wurde nicht als reibungslos installierbare, reguläre Mac-App freigegeben. Ein erfolgreicher Build allein ist kein Nachweis, dass sie auf jedem Mac startet. Deshalb empfehlen wir auch auf dem Mac die oben verlinkte HTML-Version.

[Experimentelle Mac-Builds und frühere Versionen](https://github.com/Nash2112/govee-pixelstudio/releases)

### Mac-Sicherheitswarnung beim Öffnen

Falls du die experimentelle DMG direkt aus diesem Repository heruntergeladen hast und macOS meldet, dass Apple die App nicht auf Schadsoftware überprüfen konnte:

1. DMG öffnen und Govee Pixelstudio in **Programme** ziehen.
2. App einmal starten. Bei der Sicherheitsmeldung auf **Fertig** klicken.
3. **Systemeinstellungen → Datenschutz & Sicherheit** öffnen und zum Bereich **Sicherheit** scrollen.
4. Nur wenn du der Herkunft der Datei vertraust, auf **Dennoch öffnen** klicken und die Ausnahme bestätigen.

Diese Ausnahme betrifft die betreffende App; der allgemeine macOS-Sicherheitsschutz bleibt aktiv. Sie ersetzt keine Schadsoftwareprüfung durch Apple. Bei der Meldung „beschädigt“ oder einem abweichenden Signaturfehler solltest du die Datei nicht öffnen, sondern die HTML-Version verwenden.

[Offizielle Anleitung von Apple: Sicher Apps auf dem Mac öffnen](https://support.apple.com/de-de/102445)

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

## Schnellstart: Animation auf das Lichternetz übertragen

1. Ein Motiv wählen oder selbst zeichnen. Bei Text- und Symbolstudio auf **Layout in den Pixel-Editor übernehmen** klicken.
2. Bei **Export für Govee** die Bildlimits kontrollieren und **GIF – Animation** wählen.
3. Die eine GIF-Datei auf das Smartphone übertragen (z. B. per AirDrop oder USB).
4. In Govee Home: **H6811 → DIY → + → Einfach → Effekt → GIF**. Gegebenenfalls mit dem Häkchen bestätigen.
5. Unter **GIF hochladen** auf **+** tippen und die GIF-Datei auswählen. Anwenden und speichern, sofern angezeigt.

**Keine Einzelbilder manuell kopieren!** Die GIF-Datei enthält alle aktiven Animationsbilder. Die genaue Menübeschriftung hängt von der App-Version ab. [Ausführliche GIF- und PNG-Anleitung mit Fehlerhilfe](ANLEITUNG.md#gif-in-govee-home-importieren).

Govee bestätigt den GIF-Import für H6811. Die vollständige Verarbeitung längerer GIFs muss am Gerät getestet werden. Die zehn DIY-Zeichenflächen sind keine belegte GIF- oder Speicherobergrenze; die Exportlimits sind lokale Editor-Einstellungen.

## Vorherige Version

[Mac 0.3.1](https://github.com/Nash2112/govee-pixelstudio/releases/tag/v0.3.1) · [HTML 0.3.1](https://github.com/Nash2112/govee-pixelstudio/releases/tag/web-v0.3.1). Die alten Release-Dateien bleiben unverändert. [Mac 0.4.0](https://github.com/Nash2112/govee-pixelstudio/releases/tag/v0.4.0) · [HTML 0.4.0](https://github.com/Nash2112/govee-pixelstudio/releases/tag/web-v0.4.0).

## Datenschutz

Das Pixelstudio arbeitet lokal. Die Grafiken werden nicht an einen Server übertragen. Keine Telemetrie, keine Govee-API, keine ChatGPT-Anmeldung.

## Mitmachen

Ideen, Fehlerberichte und Verbesserungen sind willkommen: [Issues](https://github.com/Nash2112/govee-pixelstudio/issues).

Für Entwickler: [Build- und Release-Anleitung](DEVELOPMENT.md). Die sichtbare Versionsnummer in Kopfzeile und Browser-Titel sowie die native App-Version werden aus `package.json` mit `npm run version:sync` synchronisiert. Die Build-Tests schlagen bei abweichenden Versionsangaben fehl.

## Lizenz

[MIT](LICENSE). Dies ist ein unabhängiges Projekt und kein offizielles Produkt von Govee.
