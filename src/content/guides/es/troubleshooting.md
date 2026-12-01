---
title: "¿No aparecen subtítulos? Cinco revisiones, en orden"
scenario: "Solución de problemas"
category: "help"
pair: "Paquete y cuota"
dek: "Casi todos los casos de “no funciona” son una de estas cinco cosas: el video está en pausa, el contenido está protegido por DRM, el idioma de origen es incorrecto, el paquete no está listo o la cuota gratis se agotó."
meta:
  - "⏱ 2 min de lectura"
  - "5 revisiones"
  - "iOS 26.4+"
cardTitle: "¿No aparecen subtítulos? Revisa esto."
cardDek: "Video en pausa, bloqueo por DRM, idioma de origen incorrecto, paquete no listo o cuota agotada: las cinco causas habituales."
updated: "2026-12-01"
---

### Paso 0: ¿El video está reproduciéndose de verdad?

SubLive traduce audio. Un video en pausa, una transmisión silenciada o una escena sin sonido no genera subtítulos: no hay nada que traducir.

* Dale play y sube el volumen
* Espera a que haya habla de verdad: los tramos solo de música no producen nada

### Paso 1: ¿El contenido está protegido por DRM?

El contenido protegido (DRM) puede bloquear el uso compartido de audio a nivel de iOS. Si una app o un video nunca genera subtítulos mientras otros sí, esta es la causa probable, y ningún ajuste de SubLive puede evitarlo.

* Prueba con un video sin protección para confirmar que SubLive en sí funciona

### Paso 2: ¿El idioma de origen coincide?

El reconocimiento sigue el idioma de origen que seleccionaste. Habla en coreano con el origen en japonés no producirá nada útil.

* Configura el origen en el idioma que realmente se está hablando
* SubLive no detecta automáticamente el idioma de origen: lo eliges tú
* Verifica que el par sea compatible con Apple

### Paso 3: ¿El paquete está listo?

Si los recursos de voz o traducción no están descargados, Start está desactivado o el par no puede funcionar.

* Confirma **“Speech Ready”** después de **“Download Speech”**
* Confirma **“Pack Ready”** después de **“Download Pack”** / Check Pack
* La primera descarga necesita internet: vuelve a conectarte y termínala

### Paso 4: ¿Se agotó tu cuota gratis?

El uso gratis es de 10 minutos en total, luego 5 minutos por día. Cuando se acaban los 5 minutos del día, los subtítulos se detienen hasta que la cuota se reinicie al día siguiente: los minutos sin usar nunca se acumulan, así que tampoco se pueden guardar.

* SubLive Pro elimina el límite de minutos: toca **“Unlock SubLive Pro”** o **“Empezar prueba gratis de 3 días”**
* Para quienes no tienen Pro, la pantalla de pago vuelve a aparecer al abrir la app en frío y cuando la app regresa a primer plano

> **¿Todavía nada?** Reinicia la sesión: detén la traducción, confirma Speech Ready y Pack Ready, vuelve a elegir el par de idiomas, toca “Start Translation” y repite el paso del diálogo del sistema: en iOS 26.4 elige SubLive en el selector y toca Iniciar transmisión (Start Broadcast); en iOS 27 o posterior, solo confirma el uso compartido.

## Preguntas frecuentes

### Los subtítulos funcionaban ayer en la misma app, pero hoy no. ¿Por qué?

Lo más probable es que se haya agotado la cuota gratis diaria (5 minutos por día después de los primeros 10 minutos en total), o que el contenido de hoy esté protegido por DRM mientras que el de ayer no. Revisa primero la cuota.

### El botón Start está en gris.

Los recursos de tu par aún no están listos. Ejecuta “Download Speech” y “Download Pack” y espera a que aparezcan “Speech Ready” y “Pack Ready”.

### Aparecen subtítulos, pero en el idioma equivocado o sin sentido.

El idioma de origen seleccionado no coincide con lo que se habla. Cámbialo al idioma que realmente se está hablando y asegúrate de que el par sea compatible con Apple.
