---
title: "Cómo traducir un en vivo de Weverse en iPhone en tiempo real"
scenario: "Weverse • LIVE de K-pop"
category: "video"
pair: "KO → tu idioma"
dek: "SubLive no tiene ninguna integración especial con Weverse, y no la necesita. Traduce el audio del en vivo con el mismo flujo genérico de System Audio que todas las demás apps. Aquí están los pasos exactos."
meta:
  - "⏱ 2 min de lectura"
  - "3 pasos"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "¿Sin subtítulos en el en vivo? Usa System Audio."
cardDek: "Traduce el audio de un en vivo de Weverse en tiempo real con el flujo genérico de System Audio, el mismo que en todas las demás apps."
updated: "2026-12-01"
---

### Paso 0: Antes de Start: termina las descargas

“Start Translation” sigue desactivado hasta que los recursos en el dispositivo estén listos. Hazlo una vez, con Wi-Fi si puedes:

* Toca **“Download Speech”** → espera a que aparezca **“Speech Ready”**
* Toca **“Download Pack”** para coreano → tu idioma → espera a que aparezca **“Pack Ready”**

### Paso 1: Elige los idiomas y Start

En SubLive, elige **“System Audio — Translate video and app audio”**, configura el idioma de origen en coreano y el de destino en tu idioma, luego toca **“Start Translation”**.

* El idioma de origen debe coincidir con lo que realmente se habla: elige coreano para un en vivo en coreano
* El par debe ser compatible con Apple

### Paso 2: Confirma en el diálogo del sistema

iOS muestra su diálogo de uso compartido del sistema. Confirma el uso compartido, toca **Start Broadcast** y espera a que termine la cuenta regresiva.

* En iOS 26.4 es el selector ReplayKit Broadcast: elige **SubLive** en el selector
* En iOS 27+, el flujo nativo ScreenCaptureKit se encarga de este paso
* SubLive recibe solo audio: lo que ves en pantalla nunca se guarda ni se transmite

### Paso 3: Cierra y reproduce el audio

Toca fuera del diálogo para cerrarlo, cambia a Weverse y reproduce el en vivo. Los subtítulos flotan sobre él en la ventana **“PiP”**, bajo **“Live Translation”**.

* Un en vivo en pausa no genera subtítulos: no hay audio
* El contenido protegido (DRM) puede bloquear el uso compartido de audio

> **Conviene saberlo:** este es el mismo flujo que se usa para TikTok y YouTube. Apréndelo una vez y funciona con el audio de cualquier app.

## Preguntas frecuentes

### ¿Funciona si el en vivo de Weverse no tiene subtítulos?

Sí. SubLive traduce el audio por su cuenta con la voz y la traducción en el dispositivo de Apple, así que no depende de que Weverse ofrezca subtítulos.

### ¿Mi pantalla se graba o se sube a algún lado?

No. System Audio capta solo audio: lo que ves en pantalla nunca se guarda ni se transmite. La inferencia de traducción funciona en el dispositivo después de la primera descarga de recursos; la app sí incluye Firebase Analytics.

### ¿Qué iPhone necesita?

iOS 26.4 o posterior. En iOS 26.4, System Audio usa el flujo ReplayKit Broadcast; el flujo nativo ScreenCaptureKit requiere iOS 27 o posterior.

### ¿Cuánto cuesta?

SubLive Pro comienza con un 3-day free trial, luego $2.99/month o $24.99/year. El uso gratis es de 10 minutos en total, luego 5 minutos por día (se reinicia a diario, nunca se acumula).
