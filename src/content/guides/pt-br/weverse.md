---
title: "Como traduzir uma live do Weverse no iPhone em tempo real"
scenario: "Weverse • K-pop LIVE"
category: "video"
pair: "KO → seu idioma"
dek: "O SubLive não tem nenhuma integração especial com o Weverse — e nem precisa. Ele traduz o áudio da live com o mesmo fluxo genérico de System Audio de qualquer outro app. Aqui estão os passos exatos."
meta:
  - "⏱ 2 min de leitura"
  - "3 passos"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "Sem legendas na live? Use o System Audio."
cardDek: "Traduza o áudio de uma live do Weverse em tempo real com o fluxo genérico de System Audio — o mesmo fluxo de qualquer outro app."
updated: "2026-12-01"
---

### Passo 0: Antes do Start: termine os downloads

O “Start Translation” fica desativado até os recursos no aparelho estarem prontos. Faça isso uma vez, no Wi-Fi se puder:

* Toque em **“Download Speech”** → aguarde **“Speech Ready”**
* Toque em **“Download Pack”** para coreano → o seu idioma → aguarde **“Pack Ready”**

### Passo 1: Escolha os idiomas e dê Start

No SubLive, escolha **“System Audio — Translate video and app audio”**, ajuste o idioma de origem para coreano e o de destino para o seu idioma, depois toque em **“Start Translation”**.

* O idioma de origem precisa ser o que está sendo falado de fato — escolha coreano para uma live em coreano
* O par precisa ser suportado pela Apple

### Passo 2: Confirme no diálogo do sistema

O iOS mostra o diálogo de compartilhamento do sistema. Confirme o compartilhamento, toque em **Start Broadcast** e aguarde a contagem regressiva terminar.

* No iOS 26.4, este é o seletor Broadcast do ReplayKit — escolha **SubLive** no seletor
* No iOS 27+, o fluxo nativo do ScreenCaptureKit resolve essa etapa
* O SubLive recebe só o áudio — a imagem da sua tela nunca é salva nem transmitida

### Passo 3: Feche e reproduza o áudio

Toque fora do diálogo para fechá-lo, troque para o Weverse e reproduza a live. As legendas flutuam sobre ela na janela **“PiP”**, em **“Live Translation”**.

* Uma live pausada não gera legendas — não há áudio
* Conteúdo protegido (DRM) pode bloquear o compartilhamento de áudio

> **Bom saber:** este é o mesmo fluxo usado para TikTok e YouTube. Aprenda uma vez e ele funciona para o áudio de qualquer app.

## FAQ

### Funciona se a live do Weverse não tiver nenhuma legenda?

Sim. O SubLive traduz o próprio áudio com a fala e a tradução no aparelho da Apple, então não depende de o Weverse fornecer legendas.

### Minha tela é gravada ou enviada para algum lugar?

Não. O System Audio captura só o áudio — a imagem da tela nunca é salva nem transmitida. A inferência da tradução roda no aparelho depois do primeiro download de recursos; o app inclui Firebase Analytics.

### De quais iPhones ele precisa?

iOS 26.4 ou posterior. No iOS 26.4, o System Audio usa o fluxo Broadcast do ReplayKit; o fluxo nativo do ScreenCaptureKit precisa do iOS 27 ou posterior.

### Quanto custa?

O SubLive Pro começa com um teste grátis de 3 dias, depois $2.99/month ou $24.99/year. O uso grátis é de 10 minutos no total, depois 5 minutos por dia (zera todo dia, nunca acumula).
