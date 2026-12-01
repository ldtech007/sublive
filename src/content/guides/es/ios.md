---
title: "System Audio en iOS 26.4 vs iOS 27"
scenario: "Versiones de iOS"
category: "help"
pair: "iOS 26.4+"
dek: "El objetivo de despliegue de SubLive es iOS 26.4, así que funciona en ambas versiones, pero System Audio llega al audio de otras apps por un mecanismo distinto de iOS en cada versión. Ese paso es la única diferencia real."
meta:
  - "⏱ 2 min de lectura"
  - "Broadcast vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "System Audio en iOS 26.4 vs iOS 27."
cardDek: "Por qué la configuración se ve distinta según tu versión de iOS, y qué se mantiene igual."
updated: "2026-12-01"
---

### Paso 0: En iOS 26.4: la ruta ReplayKit Broadcast

El flujo nativo aún no está disponible en 26.4, así que System Audio pasa por una transmisión (broadcast) de iOS:

* Toca **“Start Translation”** en SubLive
* En el selector de transmisión, elige **SubLive**
* Toca **Start Broadcast** y espera la cuenta regresiva
* Toca fuera del diálogo para cerrarlo, cambia de app y reproduce audio

### Paso 1: En iOS 27+: el flujo nativo ScreenCaptureKit

iOS 27 agrega la ruta nativa ScreenCaptureKit, que resuelve el paso de uso compartido dentro del flujo del sistema, sin el desvío del selector de transmisión:

* Toca **“Start Translation”** en SubLive
* Confirma el uso compartido en el diálogo del sistema
* Cambia a tu app y reproduce video o audio; los subtítulos flotan en PiP

### Paso 2: Qué se mantiene igual en ambas

Todo lo demás es idéntico en las dos versiones:

* **“Download Speech”** y **“Download Pack”** deben estar en Ready antes de que Start se active
* La captura es **solo audio**: lo que ves en pantalla nunca se guarda ni se transmite
* El modo Microphone **no necesita diálogo de uso compartido del sistema** en ninguna de las dos versiones
* Los mismos límites: un video en pausa no genera subtítulos, el DRM puede bloquear el uso compartido, el idioma de origen debe coincidir y los pares deben ser compatibles con Apple

> **¿No sabes cuál tienes?** Si al iniciar System Audio aparece un selector de transmisión, estás en la ruta de iOS 26.4: elige SubLive y toca Start Broadcast. Si va directo a una confirmación del sistema, estás en iOS 27+.

## Preguntas frecuentes

### ¿Necesito iOS 27 para usar SubLive?

No. El objetivo de despliegue de SubLive es iOS 26.4. iOS 27 solo cambia cómo se inicia System Audio: la ruta Broadcast en 26.4 hace el mismo trabajo.

### ¿El flujo de iOS 27 captura mi pantalla?

SubLive lo usa para el audio. Lo que ves en pantalla nunca se guarda ni se transmite en SubLive, en ninguna de las dos versiones.

### ¿Cuánto cuesta?

SubLive Pro comienza con un 3-day free trial, luego $2.99/month o $24.99/year. El uso gratis es de 10 minutos en total, luego 5 minutos por día (se reinicia a diario, nunca se acumula).
