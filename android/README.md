# Fokus-Tube als Android-App

Eine App mit zwei Teilen:

- **Fokus-Tube** (`FokusTube.java`): zeigt https://martyrium10.github.io/fokus-tube/ ohne Browser.
  Änderungen an der Seite gelten deshalb auch in der App, ohne neue Installation.
- **Streaming-Tracker** (`Lauscher`, `Messung`, `Speicher`, `Startseite` …): misst im Hintergrund die
  Schauzeit bei Disney+, Netflix & Co. und schreibt `streaming.json` in den App-Ordner in Google Drive.
  Öffnen: App-Symbol lange drücken, oder in Fokus-Tube ⚙ → „📺 Streaming-Tracker“.

Die Google-Anmeldung macht Android selbst (`Zugang.java`), beide Teile teilen sie sich.

## Aufs Pixel bringen
Android Studio → Open → diesen Ordner `android` → Pixel per USB → ▶ Run. Node.js ist nicht nötig.
Neu installieren muss man nur, wenn sich in diesem Ordner etwas ändert.

## Einmalig: Google Cloud (Projekt `fokus-tube`)
Google lässt die Anmeldung nur zu, wenn es den Schlüssel kennt, mit dem Android Studio die App
unterschreibt. Dafür braucht es einen OAuth-Client vom Typ „Android“:
- Paketname `de.fokustube.streaming`
- SHA-1 des Schlüssels (jeder PC hat einen eigenen):
  `& "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -list -v -keystore "$env:USERPROFILE\.android\debug.keystore" -alias androiddebugkey -storepass android`

Schlüssel (`*.keystore`, `*.jks`) gehören nie in dieses öffentliche Repo.

## Testen mit dem Live Server
`adb reverse tcp:5500 tcp:5500`, dann `gradlew installDebug -Padresse=http://127.0.0.1:5500/`
