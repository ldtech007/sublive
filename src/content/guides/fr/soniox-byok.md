---
title: "Utiliser votre propre clé Soniox dans SubLive (Pro)"
scenario: "Option moteur cloud"
category: "everyday"
pair: "Soniox"
dek: "Les moteurs sur l'appareil restent hors ligne. Les utilisateurs Pro peuvent, en option, utiliser leur propre clé API Soniox ; l'audio part alors chez Soniox et ce n'est pas hors ligne."
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Votre clé, votre moteur cloud — seulement si vous le voulez."
cardDek: "Fonction Pro optionnelle : reconnaissance cloud avec votre clé Soniox. Qwen et Apple Speech sur l'appareil restent entièrement hors ligne."
updated: "2026-12-18"
---

SubLive propose deux types de moteurs vocaux. Les **moteurs sur l'appareil** — Apple Speech et le nouveau moteur local **Qwen** de la v1.5, entre lesquels vous pouvez basculer, avec une meilleure précision multilingue, du streaming par tokens et une latence réduite — fonctionnent entièrement sur votre iPhone. Rien n'est envoyé.

Par ailleurs, **les utilisateurs Pro peuvent saisir leur propre clé API Soniox**. Dans ce mode cloud, votre audio est envoyé à Soniox pour la reconnaissance. C'est le seul mode où l'audio quitte le téléphone, et uniquement si vous ajoutez votre clé et le choisissez. Sans clé, SubLive reste entièrement hors ligne.

### Étape 1 : Obtenir une clé API Soniox

**1. Inscrivez-vous.** Allez sur [console.soniox.com/signup](https://console.soniox.com/signup) et créez un compte avec votre e-mail, ou continuez avec Google ou GitHub.

![Illustration de la page d'inscription Soniox](/soniox-byok-1-signup.png)

**2. Créez la clé.** Connectez-vous à la console et ouvrez le projet par défaut (**My First Project**). À gauche, choisissez **API Keys → Create API key**, donnez-lui un nom reconnaissable (par exemple `SubLive`), activez **Full access**, puis créez-la.

![Illustration de la création d'une clé API dans la console Soniox](/soniox-byok-2-create-key.png)

**3. Copiez-la tout de suite.** La clé complète ne s'affiche **qu'une seule fois**. Copiez-la et conservez-la en lieu sûr avant de fermer cet écran — et ne l'envoyez à personne : quiconque possède votre clé peut dépenser votre solde.

![Illustration : la clé ne s'affiche qu'une fois, copiez-la tout de suite](/soniox-byok-3-copy-key.png)

**4. Rechargez.** Dans **Add Funds / Billing**, ajoutez une carte et rechargez. Soniox est prépayé : recharge minimale de $10, frais non remboursables, usage bilingue en temps réel environ $0.18 par heure (vérifié le 2026-12-13), soit environ 55 heures pour $10. **Commencez par la recharge minimale.** Le paiement automatique est désactivé par défaut — laissez-le désactivé.

![Illustration d'une recharge de $10 dans la console Soniox](/soniox-byok-4-add-funds.png)

### Étape 2 : Ajouter la clé dans SubLive

Dans les réglages de SubLive, choisissez le moteur Soniox et collez votre clé API. Fonction Pro, disponible aussi dans la version Chine.

### Étape 3 : En cas de coupure

Si la connexion tombe, SubLive tente de se reconnecter à Soniox. Il ne bascule **pas** automatiquement vers un moteur local : pour la reconnaissance hors ligne, revenez vous-même à Qwen ou Apple Speech.

> **Confidentialité en une phrase :** Qwen / Apple Speech = sur l'appareil, aucun envoi. Votre clé Soniox = l'audio part chez Soniox via votre compte et votre solde.

## Questions fréquentes

### SubLive envoie-t-il mon audio ?

Non dans les modes sur l'appareil. Uniquement si vous ajoutez votre clé Soniox et utilisez ce moteur cloud, l'audio est envoyé à Soniox.

### Qui paie Soniox ?

Vous, directement, via votre solde prépayé Soniox. Commencez par le minimum de $10 ; aucun remboursement.
