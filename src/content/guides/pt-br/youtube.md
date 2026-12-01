---
title: "Como traduzir um vídeo do YouTube sem legendas no iPhone"
scenario: "YouTube • Sem legendas"
category: "video"
pair: "Funciona sem CC"
dek: "A tradução automática do YouTube precisa de uma faixa de legendas. O SubLive não — ele traduz o áudio do vídeo com o mesmo fluxo genérico de System Audio usado para qualquer app. Não há nenhuma integração específica com o YouTube."
meta:
  - "⏱ 2 min de leitura"
  - "3 passos"
  - "iOS 26.4+"
  - "Funciona sem CC"
cardTitle: "Sem CC? O SubLive funciona a partir do áudio."
cardDek: "Traduza um vídeo do YouTube sem legendas traduzindo o áudio dele com o System Audio."
updated: "2026-12-01"
---

### Passo 0: Antes do Start: termine os downloads

O “Start Translation” só é liberado depois que os recursos do seu par estão no celular:

* Toque em **“Download Speech”** → aguarde **“Speech Ready”**
* Toque em **“Download Pack”** → aguarde **“Pack Ready”**

### Passo 1: Escolha os idiomas e dê Start

Escolha **“System Audio — Translate video and app audio”**, ajuste a origem para o idioma falado no vídeo e o destino para o seu, depois toque em **“Start Translation”**.

* Exemplo: um vídeo de culinária em coreano → coreano → inglês
* O idioma de origem precisa ser o do áudio, e o par precisa ser suportado pela Apple

### Passo 2: Confirme no diálogo do sistema

Confirme o compartilhamento no diálogo do iOS, toque em **Start Broadcast** e aguarde a contagem regressiva.

* iOS 26.4: escolha **SubLive** no seletor Broadcast do ReplayKit
* iOS 27+: o fluxo nativo do ScreenCaptureKit resolve isso
* Só o áudio é capturado — nunca a imagem da sua tela

### Passo 3: Feche e reproduza o áudio

Toque fora do diálogo para fechá-lo, troque para o YouTube e reproduza o vídeo. As legendas flutuam na janela **“PiP”**.

* Pause o vídeo e as legendas pausam junto — sem áudio, sem legendas
* Volte o vídeo e o SubLive traduz aquele trecho de novo enquanto ele toca
* Vídeos protegidos (DRM) podem bloquear o compartilhamento de áudio por completo

> **Por que funciona quando a tradução automática não funciona:** o YouTube traduz arquivos de legendas; o SubLive traduz o próprio som, então uma faixa de CC ausente não faz diferença.

## FAQ

### Funciona em transmissões ao vivo e Shorts também?

Sim, desde que o iOS compartilhe o áudio. Os mesmos passos de System Audio valem — estreias, transmissões ao vivo, Shorts e vídeos comuns tocam áudio do mesmo jeito. Conteúdo protegido por DRM pode bloquear o compartilhamento.

### Alguma coisa é enviada para um servidor para traduzir?

A inferência da tradução é no aparelho, depois que os recursos de fala e tradução do primeiro uso são baixados (esse download precisa de internet). O app inclui Firebase Analytics.

### Quanto custa?

O SubLive Pro começa com um teste grátis de 3 dias, depois $2.99/month ou $24.99/year. O uso grátis é de 10 minutos no total, depois 5 minutos por dia (zera todo dia, nunca acumula). Requer iOS 26.4 ou posterior.
