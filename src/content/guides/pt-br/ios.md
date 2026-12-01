---
title: "System Audio no iOS 26.4 vs iOS 27"
scenario: "Versões do iOS"
category: "help"
pair: "iOS 26.4+"
dek: "A versão mínima do SubLive é o iOS 26.4, então ele roda nos dois — mas o System Audio chega ao áudio de outros apps por um mecanismo diferente do iOS em cada versão. Esse passo é a única diferença real."
meta:
  - "⏱ 2 min de leitura"
  - "Broadcast vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "System Audio no iOS 26.4 vs iOS 27."
cardDek: "Por que a configuração muda conforme a sua versão do iOS — e o que continua igual."
updated: "2026-12-01"
---

### Passo 0: No iOS 26.4: o caminho Broadcast do ReplayKit

O fluxo nativo ainda não existe no 26.4, então o System Audio passa por uma transmissão (broadcast) do iOS:

* Toque em **“Start Translation”** no SubLive
* No seletor de transmissão, escolha **SubLive**
* Toque em **Start Broadcast** e aguarde a contagem regressiva
* Toque fora do diálogo para fechá-lo, troque de app e reproduza o áudio

### Passo 1: No iOS 27+: o fluxo nativo do ScreenCaptureKit

O iOS 27 traz o caminho nativo do ScreenCaptureKit, que resolve a etapa de compartilhamento dentro do fluxo do sistema — sem o desvio do seletor de transmissão:

* Toque em **“Start Translation”** no SubLive
* Confirme o compartilhamento no diálogo do sistema
* Troque para o seu app e reproduza o vídeo ou o áudio; as legendas flutuam no PiP

### Passo 2: O que continua igual nos dois

Todo o resto é idêntico nas duas versões:

* **“Download Speech”** e **“Download Pack”** precisam estar prontos (Ready) antes de o Start ser liberado
* A captura é **só de áudio** — a imagem da tela nunca é salva nem transmitida
* O modo Microphone **não precisa de diálogo de compartilhamento** do sistema em nenhuma das versões
* Os mesmos limites: vídeo pausado não gera legendas, DRM pode bloquear o compartilhamento, o idioma de origem precisa ser o da fala, e os pares precisam ser suportados pela Apple

> **Não sabe qual é o seu?** Se ao iniciar o System Audio aparecer um seletor de transmissão, você está no caminho do iOS 26.4 — escolha SubLive e toque em Start Broadcast. Se for direto para uma confirmação do sistema, você está no iOS 27+.

## FAQ

### Preciso do iOS 27 para usar o SubLive?

Não. A versão mínima do SubLive é o iOS 26.4. O iOS 27 só muda como o System Audio começa — o caminho Broadcast do 26.4 faz o mesmo trabalho.

### O fluxo do iOS 27 captura a minha tela?

O SubLive usa esse fluxo para o áudio. A imagem da tela nunca é salva nem transmitida pelo SubLive, em nenhuma das versões.

### Quanto custa?

O SubLive Pro começa com um teste grátis de 3 dias, depois $2.99/month ou $24.99/year. O uso grátis é de 10 minutos no total, depois 5 minutos por dia (zera todo dia, nunca acumula).
