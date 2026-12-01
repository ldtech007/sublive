---
title: "Wie man ein Weverse-Live auf dem iPhone in Echtzeit übersetzt"
scenario: "Weverse • K-Pop LIVE"
category: "video"
pair: "KO → Ihre Sprache"
dek: "SubLive hat keine spezielle Weverse-Integration — und braucht auch keine. Es übersetzt den Ton des Lives mit demselben allgemeinen System-Audio-Ablauf wie bei jeder anderen App. Hier sind die genauen Schritte."
meta:
  - "⏱ 2 Min. Lesezeit"
  - "3 Schritte"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "Keine Untertitel im Live? Nutzen Sie System Audio."
cardDek: "Übersetzen Sie den Ton eines Weverse-Lives in Echtzeit mit dem allgemeinen System-Audio-Ablauf — demselben Ablauf wie bei jeder anderen App."
updated: "2026-12-01"
---

### Schritt 0: Vor dem Start: Downloads abschließen

„Start Translation“ bleibt deaktiviert, bis die On-Device-Ressourcen bereit sind. Machen Sie das einmal, wenn möglich über WLAN:

* Tippen Sie auf **„Download Speech“** → warten Sie auf **„Speech Ready“**
* Tippen Sie auf **„Download Pack“** für Koreanisch → Ihre Sprache → warten Sie auf **„Pack Ready“**

### Schritt 1: Sprachen wählen & starten

Wählen Sie in SubLive **„System Audio — Translate video and app audio“**, stellen Sie die Ausgangssprache auf Koreanisch und die Zielsprache auf Ihre Sprache ein und tippen Sie dann auf **„Start Translation“**.

* Die Ausgangssprache muss mit dem übereinstimmen, was tatsächlich gesprochen wird — wählen Sie Koreanisch für ein koreanisches Live
* Das Paar muss von Apple unterstützt werden

### Schritt 2: Im Systemdialog bestätigen

iOS zeigt seinen System-Freigabedialog. Bestätigen Sie die Freigabe, tippen Sie auf **Start Broadcast** und warten Sie, bis der Countdown abgelaufen ist.

* Unter iOS 26.4 ist das der ReplayKit-Broadcast-Picker — wählen Sie **SubLive** im Picker
* Unter iOS 27+ übernimmt der native ScreenCaptureKit-Ablauf diesen Schritt
* SubLive empfängt nur Ton — Ihre Bildschirmbilder werden niemals gespeichert oder übertragen

### Schritt 3: Schließen & Ton abspielen

Tippen Sie außerhalb des Dialogs, um ihn zu schließen, wechseln Sie zu Weverse und spielen Sie das Live ab. Die Untertitel schweben darüber im **„PiP“**-Fenster unter **„Live Translation“**.

* Ein pausiertes Live erzeugt keine Untertitel — es gibt keinen Ton
* Geschützte (DRM-)Inhalte können die Tonfreigabe blockieren

> **Gut zu wissen:** Das ist derselbe Ablauf wie bei TikTok und YouTube. Lernen Sie ihn einmal, und er funktioniert für den Ton jeder App.

## FAQ

### Funktioniert das, wenn das Weverse-Live überhaupt keine Untertitel hat?

Ja. SubLive übersetzt den Ton selbst mit Apples On-Device-Spracherkennung und -Übersetzung, es hängt also nicht davon ab, dass Weverse Untertitel bereitstellt.

### Wird mein Bildschirm aufgezeichnet oder hochgeladen?

Nein. System Audio erfasst nur Ton — Bildschirmbilder werden niemals gespeichert oder übertragen. Die Übersetzungsberechnung läuft nach dem ersten Ressourcendownload auf dem Gerät; die App enthält allerdings Firebase Analytics.

### Welche iPhones braucht es?

iOS 26.4 oder neuer. Unter iOS 26.4 nutzt System Audio den ReplayKit-Broadcast-Ablauf; der native ScreenCaptureKit-Ablauf braucht iOS 27 oder neuer.

### Was kostet es?

SubLive Pro beginnt mit einer 3-tägigen kostenlosen Testphase, danach $2.99/month oder $24.99/year. Die kostenlose Nutzung beträgt insgesamt 10 Minuten, danach 5 Minuten pro Tag (täglich zurückgesetzt, nie angesammelt).
