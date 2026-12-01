---
title: "System Audio sous iOS 26.4 et sous iOS 27"
scenario: "Versions d'iOS"
category: "help"
pair: "iOS 26.4+"
dek: "La version minimale de SubLive est iOS 26.4 : l'app fonctionne donc sur les deux — mais System Audio accède à l'audio des autres apps via un mécanisme iOS différent selon la version. Cette étape est la seule vraie différence."
meta:
  - "⏱ 2 min de lecture"
  - "Broadcast vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "System Audio sous iOS 26.4 et sous iOS 27."
cardDek: "Pourquoi la configuration n'a pas la même apparence selon votre version d'iOS — et ce qui reste identique."
updated: "2026-12-01"
---

### Étape 0 : Sous iOS 26.4 : le chemin Broadcast de ReplayKit

Le flux natif n'est pas encore disponible sous 26.4 : System Audio passe donc par une diffusion iOS :

* Touchez **“Start Translation”** dans SubLive
* Dans le sélecteur de diffusion, choisissez **SubLive**
* Touchez **Démarrer la diffusion** et attendez le compte à rebours
* Touchez en dehors de la boîte de dialogue pour la fermer, changez d'app et lancez l'audio

### Étape 1 : Sous iOS 27+ : le flux natif ScreenCaptureKit

iOS 27 ajoute le chemin natif ScreenCaptureKit, qui gère l'étape de partage dans le flux système — sans passer par le sélecteur de diffusion :

* Touchez **“Start Translation”** dans SubLive
* Confirmez le partage dans la boîte de dialogue système
* Basculez vers votre app et lancez la vidéo ou l'audio ; les sous-titres flottent en PiP

### Étape 2 : Ce qui reste identique sur les deux versions

Tout le reste est identique, quelle que soit la version :

* **“Download Speech”** et **“Download Pack”** doivent afficher Ready avant que le bouton Démarrer soit activé
* La capture est **audio uniquement** — l'image de l'écran n'est jamais enregistrée ni transmise
* Le mode Microphone ne nécessite **aucune boîte de dialogue de partage système**, sur aucune des deux versions
* Mêmes limites : une vidéo en pause ne donne aucun sous-titre, les contenus DRM peuvent bloquer le partage, la langue source doit correspondre, les paires doivent être prises en charge par Apple

> **Vous ne savez pas quelle version vous avez ?** Si le lancement de System Audio affiche un sélecteur de diffusion, vous êtes sur le chemin iOS 26.4 — choisissez SubLive puis touchez Démarrer la diffusion. S'il passe directement à une confirmation système, vous êtes sous iOS 27+.

## FAQ

### Faut-il iOS 27 pour utiliser SubLive ?

Non. La version minimale de SubLive est iOS 26.4. iOS 27 ne change que la façon dont System Audio démarre — le chemin Broadcast sous 26.4 fait le même travail.

### Le flux iOS 27 capture-t-il mon écran ?

SubLive l'utilise pour l'audio. L'image de l'écran n'est jamais enregistrée ni transmise par SubLive, sur aucune des deux versions.

### Combien ça coûte ?

SubLive Pro commence par un essai gratuit de 3 jours, puis $2.99/month ou $24.99/year. L'utilisation gratuite est de 10 minutes au total, puis 5 minutes par jour (réinitialisation quotidienne, sans cumul).
