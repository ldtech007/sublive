---
title: "System Audio unter iOS 26.4 vs. iOS 27"
scenario: "iOS-Versionen"
category: "help"
pair: "iOS 26.4+"
dek: "Das Deployment-Ziel von SubLive ist iOS 26.4, es läuft also auf beiden — aber System Audio erreicht den Ton anderer Apps je nach Version über einen anderen iOS-Mechanismus. Dieser eine Schritt ist der einzige echte Unterschied."
meta:
  - "⏱ 2 Min. Lesezeit"
  - "Broadcast vs. ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "System Audio unter iOS 26.4 vs. iOS 27."
cardDek: "Warum die Einrichtung je nach iOS-Version anders aussieht — und was gleich bleibt."
updated: "2026-12-01"
---

### Schritt 0: Unter iOS 26.4: der ReplayKit-Broadcast-Weg

Der native Ablauf ist unter 26.4 noch nicht verfügbar, daher läuft System Audio über einen iOS-Broadcast:

* Tippen Sie in SubLive auf **„Start Translation“**
* Wählen Sie im Broadcast-Picker **SubLive**
* Tippen Sie auf **Start Broadcast** und warten Sie den Countdown ab
* Tippen Sie außerhalb des Dialogs, um ihn zu schließen, wechseln Sie die App und spielen Sie Ton ab

### Schritt 1: Unter iOS 27+: der native ScreenCaptureKit-Ablauf

iOS 27 bringt den nativen ScreenCaptureKit-Weg, der den Freigabeschritt innerhalb des Systemablaufs erledigt — ohne Umweg über den Broadcast-Picker:

* Tippen Sie in SubLive auf **„Start Translation“**
* Bestätigen Sie die Freigabe im Systemdialog
* Wechseln Sie zu Ihrer App und spielen Sie Video oder Ton ab; die Untertitel schweben im PiP

### Schritt 2: Was auf beiden gleich bleibt

Alles andere ist auf beiden Versionen identisch:

* **„Download Speech“** und **„Download Pack“** müssen Ready sein, bevor Start aktiviert wird
* Die Aufnahme ist **nur Ton** — Bildschirmbilder werden niemals gespeichert oder übertragen
* Der Microphone-Modus braucht auf keiner Version einen **System-Freigabedialog**
* Dieselben Grenzen: Ein pausiertes Video liefert keine Untertitel, DRM kann die Freigabe blockieren, die Ausgangssprache muss stimmen, Paare müssen von Apple unterstützt werden

> **Nicht sicher, welche Version Sie haben?** Wenn beim Starten von System Audio ein Broadcast-Picker erscheint, sind Sie auf dem iOS-26.4-Weg — wählen Sie SubLive und tippen Sie auf Start Broadcast. Wenn es direkt zu einer Systembestätigung geht, sind Sie auf iOS 27+.

## FAQ

### Brauche ich iOS 27, um SubLive zu nutzen?

Nein. Das Deployment-Ziel von SubLive ist iOS 26.4. iOS 27 ändert nur, wie System Audio startet — der Broadcast-Weg unter 26.4 erledigt denselben Job.

### Erfasst der iOS-27-Ablauf meinen Bildschirm?

SubLive nutzt ihn für Ton. Bildschirmbilder werden von SubLive auf keiner Version gespeichert oder übertragen.

### Was kostet es?

SubLive Pro beginnt mit einer 3-tägigen kostenlosen Testphase, danach $2.99/month oder $24.99/year. Die kostenlose Nutzung beträgt insgesamt 10 Minuten, danach 5 Minuten pro Tag (täglich zurückgesetzt, nie angesammelt).
