---
title: "Use sua própria chave Soniox no SubLive (Pro)"
scenario: "Opção de motor na nuvem"
category: "everyday"
pair: "Soniox"
dek: "Os motores no aparelho continuam offline. Usuários Pro podem usar opcionalmente a própria chave API da Soniox; nesse caso o áudio vai para a Soniox e não é offline."
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Sua chave, seu motor na nuvem — só se você quiser."
cardDek: "Recurso Pro opcional: reconhecimento na nuvem com sua chave Soniox. Qwen e Apple Speech no aparelho seguem totalmente offline."
updated: "2026-12-18"
---

O SubLive tem dois tipos de motor de voz. Os **motores no aparelho** — Apple Speech e o novo motor local **Qwen** da v1.5, entre os quais você pode alternar, com maior precisão multilíngue, streaming por tokens e menor latência — rodam totalmente no seu iPhone. Nada é enviado.

Além disso, **usuários Pro podem inserir a própria chave API da Soniox**. Nesse modo na nuvem, seu áudio é enviado à Soniox para reconhecimento. É o único modo em que o áudio sai do telefone, e só acontece se você adicionar sua chave e escolhê-lo. Sem chave, o SubLive continua totalmente offline.

### Passo 1: Pegue uma chave API da Soniox

**1. Cadastre-se.** Acesse [console.soniox.com/signup](https://console.soniox.com/signup) e crie uma conta com seu e-mail, ou continue com Google ou GitHub.

![Ilustração da página de cadastro da Soniox](/soniox-byok-1-signup.png)

**2. Crie a chave.** Entre no console e abra o projeto padrão (**My First Project**). À esquerda, escolha **API Keys → Create API key**, dê um nome fácil de reconhecer (por exemplo, `SubLive`), ative **Full access** e crie a chave.

![Ilustração de como criar uma chave API no console da Soniox](/soniox-byok-2-create-key.png)

**3. Copie na hora.** A chave completa aparece **uma única vez**. Copie e guarde em um lugar seguro antes de fechar a tela — e não envie para ninguém: quem tiver sua chave pode gastar seu saldo.

![Ilustração: a chave aparece uma única vez, copie na hora](/soniox-byok-3-copy-key.png)

**4. Recarregue.** Em **Add Funds / Billing**, adicione um cartão e recarregue. A Soniox é pré-paga: recarga mínima de $10, taxas não reembolsáveis e uso bilíngue em tempo real por cerca de $0.18 por hora (verificado em 2026-12-13), ou seja, $10 rendem umas 55 horas. **Comece pela recarga mínima.** O pagamento automático vem desligado por padrão — deixe desligado.

![Ilustração de como recarregar $10 no console da Soniox](/soniox-byok-4-add-funds.png)

### Passo 2: Adicione a chave no SubLive

Nos ajustes do SubLive, escolha o motor Soniox e cole sua chave API. Recurso Pro, disponível também na versão da China.

### Passo 3: Se a conexão cair

Se a conexão cair, o SubLive tenta reconectar à Soniox. Ele **não** muda automaticamente para um motor local — para reconhecimento offline, volte você mesmo ao Qwen ou ao Apple Speech.

> **Privacidade em uma frase:** Qwen / Apple Speech = no aparelho, sem envio. Sua chave Soniox = o áudio vai para a Soniox na sua conta e saldo.

## Perguntas frequentes

### O SubLive envia meu áudio?

Não nos modos no aparelho. Só se você adicionar sua chave Soniox e usar esse motor na nuvem o áudio é enviado à Soniox.

### Quem paga a Soniox?

Você, diretamente, pelo seu saldo pré-pago na Soniox. Comece pelo mínimo de $10; sem reembolso.
