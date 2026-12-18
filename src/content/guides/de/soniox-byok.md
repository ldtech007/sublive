---
title: "Eigenen Soniox-Key in SubLive verwenden (Pro)"
scenario: "Cloud-Engine als Option"
category: "everyday"
pair: "Soniox"
dek: "Die On-Device-Engines bleiben offline. Pro-Nutzer können optional ihren eigenen Soniox-API-Key nutzen – dann geht Audio an Soniox und ist nicht offline."
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Dein Key, deine Cloud-Engine – nur wenn du willst."
cardDek: "Optionale Pro-Funktion: Cloud-Spracherkennung mit eigenem Soniox-Key. Qwen und Apple Speech auf dem Gerät bleiben komplett offline."
updated: "2026-12-18"
---

SubLive hat zwei Arten von Sprach-Engines. Die **On-Device-Engines** – Apple Speech und die neue lokale **Qwen**-Engine in v1.5, zwischen denen du wechseln kannst, mit höherer mehrsprachiger Genauigkeit, Token-Streaming und geringerer Latenz – laufen komplett auf deinem iPhone. Nichts wird hochgeladen.

Zusätzlich **können Pro-Nutzer ihren eigenen Soniox-API-Key eintragen**. In diesem Cloud-Modus wird dein Audio zur Erkennung an Soniox gesendet. Das ist der einzige Modus, in dem Audio das Telefon verlässt, und er passiert nur, wenn du deinen Key einträgst und ihn auswählst. Ohne Key bleibt SubLive komplett offline.

### Schritt 1: Soniox-API-Key holen

**1. Registrieren.** Gehe auf [console.soniox.com/signup](https://console.soniox.com/signup) und erstelle ein Konto mit deiner E-Mail – oder melde dich mit Google oder GitHub an.

![Illustration der Soniox-Registrierungsseite](/soniox-byok-1-signup.png)

**2. Key erstellen.** Melde dich in der Konsole an und öffne das Standardprojekt (**My First Project**). Wähle links **API Keys → Create API key**, gib einen erkennbaren Namen ein (zum Beispiel `SubLive`), schalte **Full access** ein und erstelle den Key.

![Illustration: API-Key in der Soniox-Konsole erstellen](/soniox-byok-2-create-key.png)

**3. Sofort kopieren.** Der vollständige Key wird **nur einmal** angezeigt. Kopiere ihn und speichere ihn sicher, bevor du die Seite schließt – und schicke ihn niemandem. Wer deinen Key hat, kann dein Guthaben ausgeben.

![Illustration: Key wird nur einmal angezeigt, sofort kopieren](/soniox-byok-3-copy-key.png)

**4. Guthaben aufladen.** Füge unter **Add Funds / Billing** eine Karte hinzu und lade Guthaben auf. Soniox ist Prepaid: Mindestaufladung $10, Gebühren nicht erstattbar, zweisprachige Echtzeitnutzung etwa $0.18 pro Stunde (geprüft am 2026-12-13) – $10 reichen also für rund 55 Stunden. **Beginne mit der Mindestaufladung.** Auto-Pay ist standardmäßig aus – lass es aus.

![Illustration: $10 Guthaben in der Soniox-Konsole aufladen](/soniox-byok-4-add-funds.png)

### Schritt 2: Key in SubLive eintragen

Wähle in den SubLive-Einstellungen die Soniox-Engine und füge deinen API-Key ein. Pro-Funktion, auch in der China-Version verfügbar.

### Schritt 3: Bei Verbindungsabbruch

Bricht die Verbindung ab, versucht SubLive, sich erneut mit Soniox zu verbinden. Es wechselt **nicht** automatisch zu einer lokalen Engine – für Offline-Erkennung schalte selbst zurück zu Qwen oder Apple Speech.

> **Datenschutz in einem Satz:** Qwen / Apple Speech = auf dem Gerät, kein Upload. Dein Soniox-Key = Audio geht über dein Konto und Guthaben an Soniox.

## Häufige Fragen

### Lädt SubLive mein Audio hoch?

Nicht in den On-Device-Modi. Nur wenn du deinen Soniox-Key einträgst und diese Cloud-Engine nutzt, wird Audio an Soniox gesendet.

### Wer zahlt für Soniox?

Du selbst, direkt über dein Prepaid-Guthaben bei Soniox. Starte mit dem Minimum von $10; keine Erstattung.
