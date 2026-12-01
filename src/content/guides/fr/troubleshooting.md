---
title: "Aucun sous-titre ? Cinq vérifications, dans l'ordre"
scenario: "Dépannage"
category: "help"
pair: "Pack et quota"
dek: "Presque tous les cas de « ça ne fonctionne pas » se ramènent à l'une de ces cinq causes : la vidéo est en pause, le contenu est protégé par DRM, la langue source est mauvaise, le pack n'est pas prêt, ou le quota gratuit est épuisé."
meta:
  - "⏱ 2 min de lecture"
  - "5 vérifications"
  - "iOS 26.4+"
cardTitle: "Aucun sous-titre ? Suivez cette liste."
cardDek: "Vidéo en pause, blocage DRM, mauvaise langue source, pack non prêt ou quota épuisé — les cinq causes habituelles."
updated: "2026-12-01"
---

### Étape 0 : La vidéo est-elle vraiment en cours de lecture ?

SubLive traduit l'audio. Une vidéo en pause, un flux muet ou une scène silencieuse ne produit aucun sous-titre — il n'y a rien à traduire.

- Appuyez sur lecture et montez le volume
- Attendez qu'il y ait vraiment des paroles — les passages uniquement musicaux ne produisent rien

### Étape 1 : Le contenu est-il protégé par DRM ?

Les contenus protégés (DRM) peuvent bloquer le partage audio au niveau d'iOS. Si une app ou une vidéo ne produit jamais de sous-titres alors que d'autres en produisent, c'est probablement la cause — et aucun réglage de SubLive ne peut la contourner.

- Testez avec une vidéo non protégée pour confirmer que SubLive fonctionne

### Étape 2 : La langue source correspond-elle ?

La reconnaissance suit la langue source que vous avez sélectionnée. Des paroles en coréen avec la source réglée sur le japonais ne produiront rien d'utile.

- Réglez la langue source sur la langue réellement parlée
- SubLive ne détecte pas automatiquement la langue source — c'est vous qui la choisissez
- Vérifiez que la paire est bien disponible

### Étape 3 : Le pack est-il prêt ?

Si les ressources vocales ou de traduction ne sont pas téléchargées, le bouton Démarrer est désactivé ou la paire ne peut pas fonctionner.

- Vérifiez **“Speech Ready”** après **“Download Speech”**
- Vérifiez **“Pack Ready”** après **“Download Pack”** / Check Pack
- Le premier téléchargement nécessite Internet — reconnectez-vous et terminez-le

### Étape 4 : Votre quota gratuit est-il épuisé ?

L'utilisation gratuite est de 10 minutes au total, puis 5 minutes par jour. Quand les 5 minutes du jour sont écoulées, les sous-titres s'arrêtent jusqu'à la réinitialisation du quota le lendemain — les minutes non utilisées ne s'accumulent jamais, on ne peut donc pas les mettre de côté non plus.

- SubLive Pro supprime la limite de minutes : touchez **« Commencer l'essai gratuit de 3 jours »** ou **“Unlock SubLive Pro”**
- Pour les utilisateurs non Pro, l'écran de paiement réapparaît au lancement à froid et quand l'app revient au premier plan

> **Toujours rien ?** Redémarrez la session : arrêtez la traduction, vérifiez Speech Ready et Pack Ready, sélectionnez de nouveau la paire de langues, touchez “Start Translation”, puis refaites l'étape de la boîte de dialogue système — sous iOS 26.4, choisissez SubLive dans le sélecteur système puis touchez « Démarrer la diffusion » ; sous iOS 27+, confirmez simplement le partage.

## FAQ

### Les sous-titres fonctionnaient hier dans la même app, mais pas aujourd'hui. Pourquoi ?

Le plus probable est que le quota gratuit quotidien est épuisé (5 minutes par jour après les 10 premières minutes au total), ou que le contenu d'aujourd'hui est protégé par DRM alors que celui d'hier ne l'était pas. Vérifiez d'abord le quota.

### Le bouton Démarrer est grisé.

Les ressources de votre paire ne sont pas encore prêtes. Lancez “Download Speech” et “Download Pack”, puis attendez “Speech Ready” et “Pack Ready”.

### Les sous-titres apparaissent, mais dans la mauvaise langue ou sous forme de charabia.

La langue source sélectionnée ne correspond pas à ce qui est parlé. Changez-la pour la langue réellement parlée et vérifiez que la paire est disponible.
