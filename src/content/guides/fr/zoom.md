---
title: "Sous-titres en direct pour une réunion Zoom"
scenario: "Mode System Audio"
category: "everyday"
pair: "Anglais → Chinois"
dek: "Vous rejoignez un appel Zoom dans une langue que vous ne suivez pas entièrement ? Utilisez le mode System Audio — SubLive capte l'audio de Zoom, affiche les sous-titres en direct dans une fenêtre PiP flottante, et continue de traduire même quand vous passez à votre app de notes."
meta:
  - "⏱ 2 min de lecture"
  - "3 étapes"
  - "iOS 26.4+"
  - "PiP flottante"
cardTitle: "Suivez une réunion Zoom avec des sous-titres en direct."
cardDek: "System Audio capte l'audio de Zoom — les sous-titres continuent en PiP pendant que vous prenez des notes dans une autre app."
updated: "2026-12-02"
---

### Étape 0 : Avant de démarrer : terminez les téléchargements

Le bouton Démarrer est activé une fois les ressources de votre paire installées :

* Touchez **"Download Speech"** → attendez **"Speech Ready"**
* Touchez **"Download Pack"** → attendez **"Pack Ready"**

Faites-le en Wi-Fi avant la réunion — le premier téléchargement nécessite Internet.

### Étape 1 : Choisissez le mode System Audio

Sélectionnez **"System Audio — Translate video and app audio"**. C'est le même mode que pour Weverse, TikTok et YouTube : il capte l'audio d'une autre app, l'audio uniquement, et n'enregistre ni ne transmet jamais votre écran.

* Sous iOS 27+, choisissez SubLive dans le sélecteur système ScreenCaptureKit
* Sous iOS 26.4, choisissez SubLive dans le sélecteur Broadcast de ReplayKit, puis touchez Démarrer la diffusion

### Étape 2 : Réglez les langues, puis rejoignez l'appel

Réglez la langue source sur la langue parlée pendant la réunion et la langue cible sur la vôtre — par exemple English (US) → Chinese (Simplified). Ouvrez ensuite Zoom et rejoignez l'appel.

* La langue source doit correspondre à ce qui est parlé — le moteur Apple ne la détecte pas automatiquement
* Si la réunion change de langue, changez la langue source en conséquence
* Un intervenant en pause ou muet ne produit aucun sous-titre — les sous-titres ne suivent que l'audio en direct

### Étape 3 : Touchez Start Translation et suivez la réunion

Touchez **"Start Translation"**. Les sous-titres apparaissent sous **"Live Translation"** et dans la fenêtre flottante **"PiP"**, qui reste affichée quand vous passez à Notes, Mail ou votre calendrier.

* Faites glisser la fenêtre PiP où vous voulez — elle ne masquera pas longtemps la vidéo de l'intervenant
* Ce qui a été dit est conservé dans l'historique de traduction (500 derniers éléments) : vous pourrez revoir la réunion ensuite

> **Bon à savoir :** ce guide concerne l'écoute d'un appel Zoom. Pour parler vous-même pendant une réunion, ou pour une conversation en face à face dans la même pièce, utilisez plutôt le mode Microphone — voir le guide des réunions.

## FAQ

### Est-ce que ça fonctionne avec d'autres apps de réunion ?

Le même flux System Audio fonctionne pour toutes les apps dont SubLive peut capter l'audio — Teams, Google Meet, Webex et similaires. Les étapes sont identiques ; seule l'app que vous rejoignez change.

### Peut-il traduire ce que je dis vers l'autre partie ?

Non — SubLive sous-titre ce que vous entendez. Il ne parle pas à votre place et n'envoie pas d'audio traduit dans l'appel.

### Combien ça coûte ?

SubLive Pro commence par un essai gratuit de 3 jours, puis $2.99/month ou $24.99/year. L'utilisation gratuite est de 10 minutes au total, puis 5 minutes par jour (réinitialisation quotidienne, sans cumul). Une réunion de 30 minutes dépassera le quota gratuit quotidien — lancez l'essai avant un long appel.
