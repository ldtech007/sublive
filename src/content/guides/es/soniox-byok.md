---
title: "Usa tu propia clave de Soniox en SubLive (Pro)"
scenario: "Opción de motor en la nube"
category: "everyday"
pair: "Soniox"
dek: "Los motores en el dispositivo siguen sin conexión. Los usuarios Pro pueden usar opcionalmente su propia clave API de Soniox; en ese caso el audio va a Soniox y no es offline."
meta:
  - "⏱ 2 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Tu clave, tu motor en la nube: solo si quieres."
cardDek: "Función Pro opcional: reconocimiento en la nube con tu clave de Soniox. Qwen y Apple Speech en el dispositivo siguen totalmente offline."
updated: "2026-12-17"
---

SubLive tiene dos tipos de motor de voz. Los **motores en el dispositivo** — Apple Speech y el nuevo motor local **Qwen** de la v1.5, entre los que puedes cambiar, con mayor precisión multilingüe, streaming por tokens y menor latencia — funcionan por completo en tu iPhone. No se sube nada.

Aparte, **los usuarios Pro pueden introducir su propia clave API de Soniox**. En ese modo en la nube, tu audio se envía a Soniox para el reconocimiento. Es el único modo en el que el audio sale del teléfono, y solo ocurre si añades tu clave y lo eliges. Sin clave, SubLive sigue totalmente offline.

### Paso 1: Consigue una clave API de Soniox

Crea una cuenta de Soniox, configura el pago y crea una clave API en su consola. Soniox es prepago: la recarga mínima es de $10, las tarifas no son reembolsables y el uso bilingüe en tiempo real cuesta unos $0.18 por hora (comprobado el 2026-12-13). **Empieza con la recarga mínima.**

### Paso 2: Añade la clave en SubLive

En los ajustes de SubLive, elige el motor Soniox y pega tu clave API. Es una función Pro, disponible también en la versión de China.

### Paso 3: Qué pasa si se corta la conexión

Si la conexión se cae, SubLive intenta reconectarse a Soniox. **No** cambia automáticamente a un motor local: si quieres reconocimiento offline, vuelve tú a Qwen o Apple Speech.

> **Privacidad en una frase:** Qwen / Apple Speech = en el dispositivo, sin subidas. Tu clave de Soniox = el audio va a Soniox con tu cuenta y tu saldo.

## Preguntas frecuentes

### ¿SubLive sube mi audio?

No en los modos en el dispositivo. Solo si añades tu clave de Soniox y usas ese motor en la nube se envía el audio a Soniox.

### ¿Quién paga Soniox?

Tú, directamente, con tu saldo prepago de Soniox. Empieza con el mínimo de $10; no hay reembolsos.
