# Entwicklung und Veröffentlichung

## Lokal ausführen

Die eigenständige HTML-Datei `web/index.html` öffnen.

## macOS (Apple Silicon) bauen

Voraussetzungen: Apple Command Line Tools (ggf. vollständiges Xcode), Node.js 22 und Rust stable (rustup).

```sh
xcode-select --install
rustup target add aarch64-apple-darwin
npm install
npm run build:mac
```

Die erzeugte App und DMG befinden sich unter `src-tauri/target/aarch64-apple-darwin/release/bundle/`.

## CI

Der Workflow [.github/workflows/macos.yml](.github/workflows/macos.yml) wird bei Push auf main, Versions-Tags und manuell gestartet. Er baut die App auf einem macOS-Runner und speichert die DMG als Actions-Artefakt. Für jede noch nicht veröffentlichte Version wird nach erfolgreichem Build ein GitHub-Release angelegt. Versionsnummern in package.json, src-tauri/Cargo.toml und src-tauri/tauri.conf.json konsistent halten; Tags müssen dem Format v<VERSION> entsprechen.

Die Distribution ist nicht mit Apple Developer ID signiert oder notarisiert. Vor einer regulären signierten Veröffentlichung müssen Apple-Zertifikate und Notarisierung eingerichtet werden. Native Speicherdialoge und sämtliche Exportfunktionen nach dem ersten erfolgreichen Build auf einem Mac testen.

## Lizenz

MIT; Abhängigkeiten unter ihren jeweiligen Lizenzen.
