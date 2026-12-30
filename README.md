# Govee Pixelstudio

Ein unabhängiger deutschsprachiger Pixelgrafik- und Animationseditor für das Govee H6811 mit genau **40 × 12 LEDs**. Keine Govee- oder ChatGPT-Anmeldung nötig. Die App arbeitet lokal. Govee ist eine Marke des jeweiligen Rechteinhabers; dies ist kein offizielles Govee-Produkt.

## Funktionen

- 480-Pixel-Zeicheneditor mit Farbauswahl, Radierer und Füllwerkzeug
- Zehn Animationsbilder, LED-Live-Vorschau, einstellbare Bilddauer
- Textgenerator: Höhe 5–12 Pixel, Breite 1×–3×, Laufschrift
- Silvester, Countdown, Jahreszeiten und weitere Vorlagen
- PNG/GIF/ZIP-Export in 40 × 12 Pixeln; JSON-Projektdateien
- Native macOS-Speicherdialoge; eigenständige Offline-Webversion

PNG ist beim H6811 erprobt. Ob ein direkt importiertes GIF als Animation übernommen wird, kann von App/Modell abhängen; andernfalls die PNG-Einzelbilder importieren.

## Einfach ausprobieren (ohne Kompilieren)

Die Datei `web/index.html` im Browser öffnen. Sie funktioniert auch offline. Für die fertige Mac-App siehe unten.

## macOS (M1 und neuer) mit GitHub Actions

1. Einen neuen öffentlichen GitHub-Repository namens `govee-pixelstudio` anlegen.
2. Alle Dateien und Ordner dieses Projekts einschließlich des versteckten Ordners `.github` in den Branch `main` übernehmen. Keine Zugangsdaten veröffentlichen. GitHub Desktop oder Git sind dafür geeignet.
3. Im Repository **Actions → macOS-App erstellen** öffnen. Ein Push auf main löst den Build aus; alternativ über **Run workflow** starten.
4. Nach erfolgreichem Build den Job öffnen und unter **Artifacts** das ZIP `Govee-Pixelstudio-macOS-Apple-Silicon` herunterladen. Entpacken, DMG öffnen und die App in Programme ziehen.

Für eine öffentliche Release-Datei einen Tag setzen (z. B. `v0.2.0`) und pushen. Der Workflow erstellt bei einem erfolgreichen Tag-Build ein Release mit DMG.

Über die Kommandozeile, wenn GitHub CLI installiert ist:
```sh
gh auth login --web --git-protocol https
git init -b main
git add .
git commit -m "Initial release of Govee Pixelstudio"
gh repo create govee-pixelstudio --public --source=. --remote=origin --push
git tag v0.2.0
git push origin v0.2.0
```
Die Befehle im entpackten Projektordner ausführen; bei einem schon existierenden Repository die Remote-Adresse entsprechend einrichten.

## Lokal auf dem Mac kompilieren

Voraussetzungen: Apple Command Line Tools (ggf. vollständiges Xcode), Node.js 22 oder neuer, Rust stable (rustup).

```sh
xcode-select --install
rustup target add aarch64-apple-darwin
npm install
npm run build:mac
```
Bei bereits installierten Command Line Tools kann der erste Schritt übersprungen werden.
Ergebnisse:
- `src-tauri/target/aarch64-apple-darwin/release/bundle/macos/Govee Pixelstudio.app`
- `src-tauri/target/aarch64-apple-darwin/release/bundle/dmg/`

Die Build-Konfiguration ist für Apple Silicon. Die App ist ohne Developer-ID-Signatur und ohne Apple-Notarisierung vorgesehen. macOS kann deshalb den ersten Start blockieren; nur selbst gebaute oder aus dem eigenen vertrauenswürdigen Repository geladene Versionen verwenden. Eine regulär signierte und notarisierte öffentliche Distribution setzt entsprechende Apple-Zertifikate voraus.

## Datenschutz

Alle Grafiken und Projektdateien bleiben lokal. Keine Telemetrie, keine Govee-API, keine Internetverbindung erforderlich. Persönliche Fotos und Motive sind nicht Teil dieses Repositorys.

## Lizenz

MIT, siehe LICENSE. Drittanbieter-Abhängigkeiten (Tauri und Rust-Crates) unter ihren jeweiligen Lizenzen.

## Entwicklungsstand

Die bestehende Browser-Version ist lauffähig. Die Mac-Hülle und der CI-Workflow sind vorbereitet; der erste native macOS-Build und ein Funktionstest am Mac stehen noch aus.
