# Bedienungsanleitung – Govee Pixelstudio

Deutsch · Stand: Version 0.4.4 · Govee Net Lights H6811 (40 × 12 LEDs)

[⬇ Aktuelle HTML-Version herunterladen](https://github.com/Nash2112/govee-pixelstudio/releases/download/web-latest/Govee-Pixelstudio.html) · [Zurück zur Projektseite](README.md)

## Inhalt

- [1. Herunterladen und starten](#1-herunterladen-und-starten)
- [2. Schnellstart mit einer Vorlage](#2-schnellstart-mit-einer-vorlage)
- [3. Eigene Pixelbilder zeichnen](#3-eigene-pixelbilder-zeichnen)
- [4. Schrift und Laufschrift erstellen](#4-schrift-und-laufschrift-erstellen)
- [5. Text- und Symbolstudio verwenden](#5-text--und-symbolstudio-verwenden)
- [6. Animation abspielen und exportieren](#6-animation-abspielen-und-exportieren)
- [7. Dateien aufs Smartphone übertragen](#7-dateien-aufs-smartphone-übertragen)
- [GIF in Govee Home importieren](#gif-in-govee-home-importieren)
- [PNG in Govee Home importieren](#png-in-govee-home-importieren)
- [8. Projekte und Motive sichern](#8-projekte-und-motive-sichern)
- [9. Hilfe bei Problemen](#9-hilfe-bei-problemen)

## 1. Herunterladen und starten

1. Klicke oben auf den Download-Link.
2. Öffne den Download-Ordner auf deinem Computer.
3. Doppelklicke auf `Govee-Pixelstudio.html`. Falls die Datei in einem Texteditor statt im Browser geöffnet wird, wähle per Rechtsklick **Öffnen mit** und z. B. Safari, Firefox, Chrome oder Edge.
4. Links oben neben dem Namen steht die Versionsnummer. Das Programm kann ohne Installation, Internetverbindung und GitHub-Konto verwendet werden.

Die HTML-Datei läuft lokal auf macOS, Windows und Linux. Die native Mac-App ist experimentell und nicht Apple-notarisiert; für den normalen Gebrauch empfehlen wir HTML. Auf einem Smartphone kann die lokale HTML-Ausführung vom Browser bzw. Dateimanager abhängen. Erstelle bei Bedarf die Animation am Computer und übertrage nur die Exportdatei auf das Smartphone.

**Wichtig:** Das Pixelstudio steuert das Lichternetz nicht direkt. Die Übertragung erfolgt über eine gespeicherte Bild- oder Animationsdatei und die Govee Home App.

## 2. Schnellstart mit einer Vorlage

1. Gehe rechts zur **Motivbibliothek**.
2. Wähle eine Kategorie oder suche nach einem Motiv, beispielsweise Feuerwerk, Weihnachten oder Hund.
3. Klicke eine Vorlage an. Sie wird in den Pixel-Editor geladen. Speichere vorher ein bestehendes Projekt, wenn du es behalten möchtest.
4. Bei einem Silvestermotiv kannst du vorher unter **Jahreszahl für Silvester** das gewünschte Jahr einstellen.
5. Klicke bei **LED-Live-Vorschau** auf **Abspielen**.
6. Gehe zu **Export für Govee** und klicke **GIF – Animation**. Du erhältst eine einzige Animationsdatei.

Für ein erstes Experiment eignen sich die Vorlagen mit zehn Bildern.

## 3. Eigene Pixelbilder zeichnen

Das Raster hat 40 Spalten und 12 Zeilen. Jeder Pixel entspricht einer LED; Schwarz bedeutet aus.

| Werkzeug | Funktion |
| --- | --- |
| Stift | Mit der gewählten Farbe malen, mit Maus oder Finger |
| Radierer | Pixel ausschalten |
| Füllen | Zusammenhängende gleichfarbige Fläche einfärben |
| Rückgängig | Letzte Bearbeitung zurücknehmen |
| Leeren | Aktuelles Einzelbild löschen |
| Bild importieren | Vorhandenes Bild in das 40 × 12-Raster einpassen |

1. Wähle eine Farbe unter der Zeichenfläche oder öffne das Farbauswahlfeld.
2. Zeichne auf das Raster. Details aus großen Fotos gehen bei der niedrigen Auflösung verloren; einfache Formen und klare Kontraste funktionieren am besten.
3. Wähle unter **Animation · Einzelbilder** ein Einzelbild, um es zu ändern.
4. Mit **In nächstes Bild kopieren** übernimmst du das aktuelle Bild in das nächste und kannst kleine Änderungen für die Animation vornehmen. Achtung: Ein vorhandenes nächstes Bild wird überschrieben.
5. Setze unter **LED-Live-Vorschau** die Anzahl der **Aktiven Animationsbilder** und die **Bilddauer**. Nicht aktive Bilder können im Projekt bleiben, werden aber nicht abgespielt oder exportiert.

## 4. Schrift und Laufschrift erstellen

Für einen einfachen einzeiligen Text gibt es rechts den **Textgenerator**:

- **Text:** Wunschtext eingeben.
- **Darstellung:** Statisch (aktuelles Bild) oder Laufschrift (10 Bilder).
- **Schrifthöhe:** 5 bis 12 LEDs.
- **Schriftbreite:** 1× bis 3×.
- **Farbe:** Im Pixel-Editor vor der Texterstellung auswählen.
- **Text erzeugen:** Statischen Text ins aktuelle Bild schreiben oder zehn neue Animationsbilder erstellen.

Die Pixelschrift stellt Großbuchstaben dar; Umlaute werden als AE, OE und UE geschrieben. Plus und Et-Zeichen sind enthalten. Bei langem Text ist das nachfolgende Text- und Symbolstudio besser geeignet, weil es mehr Bilder wählen und die Schleife synchronisieren kann.

## 5. Text- und Symbolstudio verwenden

### Zwei Zeilen – Beispiel für eine Silvester-Laufschrift

1. Öffne das **Text- und Symbolstudio** und wähle bei **Layout** die Option **Zwei Textzeilen**.
2. Wähle bei **Animationsbilder**: **Automatisch (ganzer Text)**.
3. Wähle bei **Laufschrift-Schleife**: **Nahtlos · ohne Dunkelpause**.

Beispielwerte:

| Einstellung | Text 1 | Text 2 |
| --- | --- | --- |
| Text | FROHES 2027 | WÜNSCHEN WIR EUCH |
| Farbe | Cyan | Gold |
| Breite je Pixel | 1 | 1 |
| X / Bereich links | 0 | 0 |
| Y-Position | 0 | 7 |
| Höhe | 5 | 5 |
| Laufrichtung | Links | Rechts |
| Pixel je Bild | 1 | 1 |
| Schrifteffekt | Normal | Normal |

Die Koordinaten beginnen links oben bei X=0 und Y=0. Die letzte LED-Spalte ist X=39, die letzte Zeile Y=11. Für zwei Zeilen passen beispielsweise je fünf LEDs Höhe mit zwei freien Zeilen dazwischen.

- **Feststehend:** Text bewegt sich nicht; lange Texte werden abgeschnitten, falls sie nicht hineinpassen.
- **Links / Rechts:** Die Zeilen können unabhängig in dieselbe oder entgegengesetzte Richtung laufen.
- **Nahtlos:** Wiederholte Textbänder ohne erzwungenen Dunkelbild-Reset. Die tatsächliche Geschwindigkeit wird an eine gemeinsame Schleifenlänge angepasst. Bei sehr wenigen Bildern kann die Abweichung größer sein. Die Anzeige unter der Vorschau nennt das tatsächliche Tempo.
- **Klassisch:** Schrift läuft hinein und hinaus; dunkle Bilder und ein sichtbarer Neustart sind möglich.
- **Schrifteffekte:** Regenbogen, Lichtreflex, Schreibmaschine, Pulsieren und Schneefall. Schreibmaschine wird bei nahtlos bewegter Schrift als normaler Text angezeigt.
- **Textbereich automatisch an Symbole anpassen:** Reserviert Platz für sichtbare feststehende Symbole, die die jeweilige Textzeile überlappen. Ausgeblendete Symbole blockieren keinen Platz. Bei deaktivierter Automatik kannst du **Max. Breite (manuell)** einstellen.

### Große Schrift in zwei Hälften

1. Wähle **Geteilte große Buchstaben**.
2. Gib einen kurzen Text ein, beispielsweise 2027.
3. Wähle die Bewegung der oberen Hälfte, die Schrifthöhe (10–12 LEDs) und die Standzeit in Bildern.
4. Wähle **Zusammenführen**, **Auseinanderlaufen** oder beides.
5. Passe die Position und die Farben an. Achte darauf, dass der gesamte Schriftzug in 40 LEDs passt.

### Mini-Symbole hinzufügen

1. Klicke auf **+ Symbol hinzufügen**.
2. Wähle unter **Mini-Grafik** eines der 40 Motive, z. B. Akku, Ladebalken, Sinuskurve oder Sonnenaufgang.
3. Passe X, Y, Breite, Höhe und Farbe an.
4. Wähle die Bewegung, die Geschwindigkeit, **Symbol animieren** oder **Spiegeln**.
5. Über **Symbol anzeigen** blendest du das Symbol ein oder aus; **Entfernen** löscht es. Es sind bis zu sechs Symbole gleichzeitig möglich.

Beispiel: Ein Akku rechts oben mit X=30, Y=0, Breite=10, Höhe=5 reserviert nur in der oberen Zeile Platz. Wird er ausgeblendet, kann die obere Laufschrift wieder bis zum rechten Rand laufen.

### Wichtig: Vorschau in den Pixel-Editor übernehmen

1. Unter **Layout-Live-Vorschau** siehst du die Wirkung live.
2. Stelle **Bilddauer (ms)** beispielsweise auf 150. Je kleiner die Dauer, desto schneller die Wiedergabe.
3. Mit **Pause** und dem Regler **Vorschaubild** kannst du einzelne Bilder kontrollieren.
4. Klicke **Layout in den Pixel-Editor übernehmen**. Erst jetzt werden die Layout-Einstellungen in exportierbare Einzelbilder umgewandelt.
5. Wenn du danach erneut Texte, Symbole oder die Laufrichtung im Layout änderst, musst du das Layout erneut übernehmen. Sonst exportierst du den alten Stand.

Beim Übernehmen werden die bisherigen Einzelbilder ersetzt. Sichere ein vorhandenes Projekt vorher, falls du es behalten möchtest.

## 6. Animation abspielen und exportieren

Unter **LED-Live-Vorschau** kannst du die tatsächlich exportierbaren aktiven Bilder kontrollieren. Die Bilddauer ist die Dauer *eines* Einzelbildes; 160 Bilder bei 150 ms ergeben 24 Sekunden.

Gehe anschließend rechts zu **Export für Govee**:

| Schaltfläche | Datei | Verwendung |
| --- | --- | --- |
| PNG – Aktuelles Bild | Govee_Bild…png | Ein einzelnes, statisches Motiv |
| GIF – Animation | Govee_Animation_40x12.gif | Alle aktiven Bilder in einer Datei |
| Alle aktiven PNGs als ZIP | Govee_Einzelbilder.zip | Archiv einzelner PNG-Dateien; vorher entpacken |
| Projekt speichern (oben) | Govee_Projekt.json | Bearbeitbares Pixelstudio-Projekt, nicht für Govee Home |

### Exportlimits einstellen

- **Bildlimit:** Muss mindestens so groß sein wie die Anzahl der aktiven Bilder. Bei 160 Bildern wähle 160.
- **GIF-Limit (KiB):** 0 bedeutet kein selbst gesetztes Dateigrößenlimit.
- **Identische GIF-Bilder zusammenfassen:** Reduziert gegebenenfalls die Bildanzahl und Dateigröße bei gleicher geplanter Gesamtdauer.
- Wird **Limit überschritten** angezeigt, passe bewusst die lokalen Limits an oder reduziere die Animation.
- **Speichertest – Test laden:** Erstellt eine neue nummerierte Testanimation und ersetzt dabei deine bisherigen Bilder. Nur verwenden, wenn du gezielt den Import testen möchtest; vorher dein Projekt sichern.

**Hinweis:** Die Grenzen 10, 20, 40, 80 und 160 sind Editor-Einstellungen, keine bestätigten Geräte-Speichergrenzen. Govee bestätigt GIF-Import grundsätzlich, aber die vollständige Verarbeitung langer GIFs und deren Wiedergabedauer müssen am Gerät erprobt werden.

## 7. Dateien aufs Smartphone übertragen

**iPhone/iPad mit Mac:**

1. Suche die exportierte GIF- oder PNG-Datei im Finder unter Downloads.
2. Wähle **Teilen → AirDrop** und dein iPhone/iPad.
3. Nimm die Datei an. Je nach iOS-Version landet sie in Fotos oder Dateien. Falls der Govee-Dateiauswahldialog nur Fotos zeigt, speichere das GIF aus Dateien über das Teilen-Menü als Bild in der Fotomediathek, sofern diese Option verfügbar ist.
4. Prüfe, dass das GIF weiterhin animiert ist. Nicht als Screenshot, JPEG oder Video speichern.

**Windows/Linux oder Android:**

1. Übertrage die unveränderte Exportdatei per USB, Cloud-Speicher, E-Mail-Anhang oder einer anderen Dateiübertragung.
2. Speichere die Datei lokal auf deinem Smartphone (Downloads/Dateien bzw. Fotomediathek).
3. Kontrolliere, dass die Dateiendung weiterhin .gif bzw. .png lautet. Messenger können Bilder umwandeln; sende sie deshalb gegebenenfalls als Datei statt als Foto.

## GIF in Govee Home importieren

**Eine GIF-Datei enthält bereits alle Einzelbilder. Du musst nicht jedes Bild einzeln importieren.**

1. Öffne die **Govee Home App** auf dem Smartphone und schalte das gekoppelte H6811-Lichternetz ein.
2. Öffne das Gerät **Net Lights / Netzlichter H6811**.
3. Wähle **DIY**.
4. Tippe auf **+**, um einen neuen DIY-Effekt zu erstellen.
5. Wähle **Einfach** (englisch: *Simple*). Nicht zuerst den Zeichenmodus/Malen öffnen.
6. Öffne die Auswahl **Effekt** (englisch: *Effect*) und wähle **GIF**.
7. Bestätige die Auswahl über das Häkchen oben rechts, sofern es angezeigt wird.
8. Im Bereich **GIF hochladen** (englisch: *Upload GIF*) tippe auf **+** bzw. die Import-Schaltfläche.
9. Wähle die zuvor gespeicherte GIF-Datei in der Fotomediathek oder Dateiauswahl. Erlaube der App bei Bedarf den Zugriff auf das ausgewählte Bild.
10. Bestätige den Import; kontrolliere gegebenenfalls den Zuschnitt (40 × 12, Querformat) und die Vorschau.
11. Tippe auf **Anwenden**, sofern angeboten, und prüfe das Ergebnis am Lichternetz.
12. Speichere den DIY-Effekt mit einem eigenen Namen.

Kurzpfad: **H6811 → DIY → + → Einfach → Effekt → GIF → GIF hochladen (+) → Datei wählen → Anwenden/Speichern.**

Die genauen Beschriftungen, Häkchen und Reihenfolge können je nach App-Version, Sprache und Gerät leicht abweichen. Der Pfad über „Einfach“ entspricht der Nutzer-Rückmeldung; eine vergleichbare Menüfolge ist für Govee Curtain Lights dokumentiert. Die GIF-Unterstützung des H6811 bestätigt Govee selbst. Eine vollständige Übernahme aller 160 Bilder wurde dadurch nicht nachgewiesen.

## PNG in Govee Home importieren

Ein PNG enthält nur ein Bild. Wenn du eine Animation mit Einzelbildern manuell aufbauen möchtest, entpacke gegebenenfalls zuerst die ZIP-Datei.

1. Speichere die PNG-Datei in der Smartphone-Fotomediathek.
2. Öffne **Govee Home → H6811 → DIY → +**.
3. Öffne, sofern vorhanden, den erweiterten DIY-/Zeicheneditor.
4. Aktiviere **Animation** und wähle dort ein Einzelbild; im Bereich **Malen** öffne über das Bild-/Zauberstab-Symbol den Fotoimport.
5. Wähle das passende PNG, prüfe die Darstellung und bestätige.
6. Für weitere Einzelbilder wiederhole den Import in einer neuen Zeichenfläche. Der zuvor beobachtete Zeicheneditor bietet zehn DIY-Zeichenflächen; das ist keine Aussage über die GIF-Kapazität.
7. Wähle die gewünschte Wiedergabemethode, dann **Anwenden** und **Speichern**.

Die Menübezeichnungen können sich ändern. Für lange Laufschriften ist der GIF-Weg über **Einfach** deutlich komfortabler.

## 8. Projekte und Motive sichern

- **Projekt speichern** lädt eine JSON-Datei mit den Einzelbildern, der Bilddauer und den Layout-Einstellungen herunter. Über **Projekt öffnen** kannst du sie erneut bearbeiten.
- **Meine Motive:** Name und Kategorie vergeben, dann **Aktuelles Projekt als Vorlage speichern**. Eigene Vorlagen werden im Browser gespeichert.
- **Meine Motive sichern** exportiert ein JSON-Motivpaket, das du über **Motiv / Paket importieren** wieder einlesen kannst. Einzelne PNGs und animierte GIFs lassen sich dort ebenfalls importieren.
- JSON-Dateien sind für das Pixelstudio gedacht, nicht für die Govee-App.
- Der lokale Browserspeicher kann beim Wechsel des Browsers, Löschung der Daten oder Umbenennen der HTML-Datei verloren gehen. Sichere deshalb wichtige Projekte und Motivpakete als Dateien, auch vor einem Update.

## 9. Hilfe bei Problemen

| Problem | Lösung |
| --- | --- |
| GIF-Schaltfläche grau / Limit überschritten | Bildlimit auf angemessene Anzahl stellen; GIF-Limit kontrollieren. |
| Text endet zu früh | Automatische Animationsbilder wählen, bei Bedarf höheres Tempo oder schmalere Schrift. |
| Dunkler Sprung beim Wiederholen | Nahtlose Laufschrift wählen, Layout erneut übernehmen und GIF neu exportieren. |
| GIF enthält alte Einstellungen | Nach jeder Layout-Änderung erneut in den Pixel-Editor übernehmen. |
| GIF wird in Govee nicht angezeigt | Datei lokal speichern, Dateiendung und Fotozugriff prüfen; im DIY-Modus **Einfach → Effekt → GIF** wählen. |
| GIF ist importiert, bewegt sich aber nicht | Prüfen, ob die Datei auf dem Smartphone animiert abspielbar ist und der GIF-Effekt gewählt wurde. |
| Lange Animation wird abgelehnt/gekürzt | Mit einem kurzen Test anfangen (10 Bilder), dann 20, 40, 80 und 160 erproben; bei Bedarf kürzere Animationen nutzen. |
| Farben oder Motiv sind gespiegelt | Installation/Ausrichtung und Vorschau in der Govee-App kontrollieren; ggf. Motiv und Geräteausrichtung korrigieren. |
| Mac meldet fehlende Überprüfung durch Apple | Empfohlene HTML-Version benutzen; [Erklärung zur experimentellen Mac-App](README.md#macos-app--experimentell-noch-nicht-regulär-freigegeben). |

### Quellen zum GIF-Import

- [Govee Netzlichter – offizielle Produktseite (H6811, GIF-Unterstützung)](https://eu.govee.com/de-de/products/led-net-lights?variant=48515643211960)
- [Govee Community – H6811 Erfahrungsbericht zu GIF und DIY-Zeichenflächen](https://community.govee.com/posts/review-net-lights-h-6811/200014)
- [Vergleichbarer GIF-Import über Simple/Effect/GIF bei Govee Curtain Lights (englisch)](https://www.mckerracher.net/setting-up-a-led-curtain-display-for-christmas/)

Fehler oder abweichende Menübezeichnungen? [Melde sie im GitHub-Issue-Bereich](https://github.com/Nash2112/govee-pixelstudio/issues), möglichst mit Geräte- und App-Version.

Das Pixelstudio ist ein unabhängiges Projekt und kein offizielles Produkt von Govee.
