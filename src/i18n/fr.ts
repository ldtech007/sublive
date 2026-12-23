// Chaînes françaises du site de contenu SubLive.
// Traduction de src/i18n/en.ts — mêmes clés, même structure, valeurs en français.
// Termes produit et prix conservés EXACTEMENT comme en anglais :
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.
// L'essai gratuit de 3 jours est traduit en français.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive – Sous-titres vidéo en direct",
  defaultDescription: "Sous-titres en direct et traduction en temps réel pour toutes les vidéos. La fenêtre PiP flottante continue de traduire dans vos autres apps.",

  // Header nav + footer.
  navLogoAlt: "Icône de l'app SubLive",
  navGuides: "Guides",
  navHow: "Fonctionnement",
  navPricing: "Tarifs",
  navGetApp: "Télécharger l'app",
  footerTagline: "SubLive – Sous-titres vidéo en direct • Traducteur audio et vocal PiP • sublive.ldtiger.com",
  footerDownload: "Télécharger sur l'App Store",
  footerPrivacy: "Confidentialité",
  footerTerms: "Conditions",
  footerMoreApps: "Autres apps",
  footerAppTmirror: "TMirror — affichez votre iPhone sur l’écran Tesla",
  footerAppSnapid: "SnapID — photos de passeport et d’identité",
  footerAppShrinkkit: "ShrinkKit — compressez vos vidéos sur iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — affichez l’iPhone dans un navigateur",
  footerAppFinderx: "FinderX — nouveau fichier au clic droit dans le Finder",
  footerAppStudFinder: "Stud Finder — trouvez montants et métal dans les murs",
  footerAppTools: "Outils de sous-titres — convertir et fusionner des sous-titres SRT/VTT/ASS",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Télécharger SubLive sur l'App Store",
  ctaDownloadSmall: "Télécharger sur l'",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "Icône de l'app SubLive — dégradé bleu-violet avec une forme d'onde blanche et un microphone",
  heroPill: "EN DIRECT • Sous-titres PiP pour iPhone",
  heroTitle: "SubLive — des sous-titres en direct pour toutes les vidéos sur iPhone",
  heroAppStoreName: "App Store : “SubLive - Live Video Subtitles” • Traducteur audio et vocal PiP",
  heroLead: "Sous-titres en direct pour toutes les vidéos et tous les discours, traduits dans votre langue en temps réel : en mode local, la reconnaissance et la traduction se font sur votre iPhone, sans aucun envoi de données. La fenêtre flottante Picture-in-Picture continue de traduire même quand vous passez à une autre app !",
  heroCtaGuides: "Voir les guides ↓",
  heroMetaTrial: "Essai gratuit de 3 jours",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Fenêtre PiP flottante",
  heroMetaOnDevice: "Fonctionne hors ligne ensuite",
  audioNoteBefore: "En mode System Audio, SubLive capte ",
  audioNoteStrong: "l'audio de n'importe quelle app",
  audioNoteAfter: " — l'audio uniquement. L'app n'enregistre ni ne transmet jamais l'image de votre écran. Une vidéo en pause ne produit aucun sous-titre, et les contenus protégés (DRM) peuvent bloquer le partage audio.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "Démo SubLive recréée à partir des captures d'aperçu de l'App Store",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time Speech & Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
  demoPrevHead: "Les sous-titres suivent l'audio",
  demoPrevPill: "Aperçu",
  demoPrevCap: "Audio du micro ; les sous-titres apparaissent dans l'app et en PiP",
  demoSrcHead: "Source audio",
  demoSrcGuide: "Guide System Audio",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "Traduire l'audio des vidéos et des apps",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "Traduire les conversations autour de vous",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "Approchez-vous de la personne qui parle pour voir la traduction en direct",
  demoStart: "Start Translation",
  demoPause: "❚❚ Pause de la démo",
  demoPlay: "▶ Lire la démo",
  demoCaptionNote: "Recréé à partir des captures d'aperçu de SubLive sur l'App Store : une keynote de développeur est diffusée, des sous-titres bilingues apparaissent dans la fenêtre PiP flottante, et la fenêtre se déplace en haut de la vidéo — elle reste affichée par-dessus toutes les apps.",
  demoSubLong: "La reconnaissance vocale et la traduction se font directement sur votre téléphone : elles marchent même hors ligne, et votre voix ne quitte jamais votre appareil.",
  demoSubLine2: "Grâce à cette fonction, vous comprenez n'importe quelle vidéo en temps réel.",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // Stats strip.

  // How it works.
  howKicker: "Fonctionnement",
  howTitle: "Configurez une fois. Puis appuyez sur lecture.",
  howSub: "Avant que “Start Translation” soit activé, SubLive a besoin que les ressources vocales et de traduction soient installées sur votre iPhone. Terminez d'abord les deux téléchargements — ils nécessitent Internet la première fois, puis fonctionnent hors ligne.",
  step1Title: "Download Speech",
  step1Text: "Touchez <strong>“Download Speech”</strong> dans SubLive et attendez que <strong>“Speech Ready”</strong> s'affiche. Cela installe les ressources de reconnaissance vocale pour votre langue source.",
  step2Title: "Download Pack",
  step2Text: "Touchez <strong>“Download Pack”</strong> (Check Pack) pour votre paire de langues et attendez <strong>“Pack Ready”</strong>. C'est le pack de langues pour votre paire — le bouton Démarrer reste désactivé tant qu'il n'est pas prêt.",
  step3Title: "Start Translation",
  step3Text: "Choisissez un mode ci-dessous, sélectionnez vos langues, puis touchez <strong>“Start Translation”</strong>. Les sous-titres apparaissent dans la fenêtre flottante <strong>“PiP”</strong>, sous <strong>“Live Translation”</strong>.",
  resultTitle: "Voir en action",
  resultPickerCaption: "Choisis SubLive dans le menu système, sans autre réglage.",
  resultLiveCaption: "Les sous-titres apparaissent en direct, dans l'app et en Picture in Picture.",
  modeCardSystemUi: "System Audio — Traduire l'audio des vidéos et des apps",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Capte l'audio des autres apps — l'audio uniquement, jamais l'image de votre écran. Choisissez SubLive dans le sélecteur système, puis touchez « Démarrer la diffusion » et attendez le compte à rebours. Les étapes exactes figurent dans chaque guide vidéo ci-dessous.",
  modeCardMicUi: "Microphone — Traduire les conversations autour de vous",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Écoute via le microphone de votre iPhone pour les réunions et les conversations en face à face. Aucune boîte de dialogue de partage système, aucune étape de partage — autorisez simplement l'accès au microphone et lancez la traduction.",
  modeCardScreenUi: "Traduction d'écran — Mode Manga",
  modeCardScreenTitle: "Traduction d'écran",
  modeCardScreenText: "Nouveau dans v1.6 : le Mode Manga de la traduction d'écran lit le texte japonais vertical, pour suivre un manga non traduit page par page. Il traduit aussi le texte à l'écran dans les jeux et les apps en langue étrangère.",

  // System Audio note-box.
  noteTitle: "Ce que System Audio peut et ne peut pas faire",
  noteBullet1: "Il capte <strong>uniquement l'audio des autres apps</strong>. Rien de ce qui s'affiche à l'écran n'est enregistré ni transmis.",
  noteBullet2: "Une <strong>vidéo en pause ne produit aucun sous-titre</strong> — il n'y a pas d'audio à traduire.",
  noteBullet3: "Les <strong>contenus protégés (DRM) peuvent bloquer le partage audio</strong> : certaines apps et vidéos ne produiront donc pas de sous-titres.",
  noteBullet4: "La <strong>langue source sélectionnée doit correspondre</strong> à ce qui est réellement parlé.",
  noteBullet5: "La paire de langues doit être <strong>disponible</strong> — si une combinaison n'est pas proposée, elle ne peut pas fonctionner.",

  // Guides section.
  guidesKicker: "Guides pratiques",
  guidesTitle: "Des guides pour vos usages réels",
  guidesSub: "Weverse, TikTok et YouTube utilisent tous le même flux System Audio générique — SubLive n'a aucune intégration propre à l'une de ces apps. Les autres guides couvrent le mode Microphone, l'utilisation hors ligne, la mise en forme des sous-titres, l'historique et le dépannage.",
  filterAll: "Tous les guides",
  filterVideo: "Vidéo et LIVE",
  filterEveryday: "Conversation et hors ligne",
  filterCustomise: "Personnaliser et historique",
  filterHelp: "Aide",
  showMore: "Afficher plus de guides",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "Affichage de {shown} guides sur {total}",
  guideCountEmpty: "Aucun guide dans cette catégorie pour l'instant.",
  newBadge: "Nouveau",
  readGuide: "Lire le guide →",

  // Pricing section.
  pricingKicker: "Langues, essai et tarifs",
  pricingTitle: "Ce que les chiffres signifient vraiment",
  langPanelTitle: "Les langues, en toute précision",
  langPanelText: "“20 langues”, c'est la liste des langues d'interface de l'app — pas le nombre de langues de traduction. La reconnaissance vocale et la traduction ont chacune leurs propres chiffres :",
  fact1Value: "11",
  fact1Label: "langues sources pour la reconnaissance vocale",
  fact2Value: "21",
  fact2Label: "langues cibles vers lesquelles vous pouvez traduire",
  fact3Value: "20",
  fact3Label: "langues de l'interface de l'app",
  recogLine: "Langues sources reconnues : chinois, anglais américain, anglais britannique, japonais, coréen, français, allemand, espagnol, italien, portugais du Brésil, hindi.",
  langCheck1: "La langue source choisie doit correspondre à ce qui est parlé",
  langCheck2: "Les paires de langues doivent être disponibles",
  langCheck3: "Téléchargez les ressources vocales et le pack pour votre paire avant de commencer",
  tryPanelTitle: "Essayer SubLive Pro",
  tryPanelText: "Nécessite iOS 26.4 ou version ultérieure. Touchez <strong>“Commencer l'essai gratuit de 3 jours”</strong> sur l'écran de paiement pour commencer, ou <strong>“Unlock SubLive Pro”</strong> pour vous abonner.",
  tryCheck1: "<strong>essai gratuit de 3 jours</strong> de SubLive Pro — puis <span style='white-space:nowrap'><strong>$2.99/month</strong> ou <strong>$24.99/year</strong></span>",
  tryCheck2: "Quota gratuit : <strong>10 minutes au total</strong> pour commencer, puis <strong>5 minutes par jour</strong>",
  tryCheck3: "Les minutes non utilisées <strong>ne sont pas reportées</strong> au lendemain",
  tryCheck5: "Résiliez à tout moment dans les réglages d'abonnement de votre iPhone",
  searchHint: "Recherchez “SubLive - Live Video Subtitles” sur l'App Store • sublive.ldtiger.com",

  // Offline note-box.

  // Guide page.
  guideBack: "← Tous les guides",
  wechatTipTitle: "Ouvrir dans Safari pour télécharger",
  wechatTipText: "WeChat ne peut pas ouvrir l'App Store. Touchez ··· en haut à droite, choisissez « Ouvrir dans Safari », puis téléchargez.",
  wechatTipClose: "Compris",
  guideCtaTitle: "Essayez-le au prochain live",
  subscribeTitle: "One subtitle tip a week",
  subscribeText: "One email a week: one small idea that makes foreign shows easier to enjoy — which drama is worth the subtitles, how to follow a Weverse live, and iPhone subtitle tricks. No ads. Unsubscribe anytime.",
  subscribeEmailPlaceholder: "Your email address",
  subscribeButton: "Subscribe free",
  guideCtaText: "Commencer l'essai gratuit de 3 jours • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Continuer la lecture",

  // Homepage FAQ.
  faqTitle: "Questions fréquentes",
  faqQ1: "Combien puis-je utiliser gratuitement ?",
  faqA1: "Vous avez 10 minutes gratuites au total. Ensuite, 5 minutes gratuites chaque jour — les minutes non utilisées ne sont pas reportées au lendemain.",
  faqQ2: "Comment fonctionne l'essai gratuit ?",
  faqA2: "SubLive Pro commence par un essai gratuit de 3 jours. Ensuite, c'est $2.99 par mois ou $24.99 par an. Vous pouvez résilier à tout moment dans les réglages d'abonnement de votre iPhone.",
  faqQ3: "Est-ce que SubLive envoie mon audio quelque part ?",
  faqA3: "Non. La reconnaissance vocale et la traduction se font entièrement sur votre iPhone : votre audio ne quitte jamais l'appareil. System Audio ne capte que le son des autres apps ; votre écran n'est ni enregistré ni envoyé. Depuis la v1.5, vous pouvez basculer entre Apple Speech et le moteur Qwen sur l'appareil. Seule exception : les utilisateurs Pro qui ajoutent leur propre clé API Soniox envoient l'audio à Soniox dans ce mode cloud.",
  faqQ4: "Quelles langues sont prises en charge ?",
  faqA4: "La reconnaissance vocale couvre 11 langues et la traduction 21 langues. L'interface de l'app est disponible en 20 langues.",
  faqQ5: "Quel iPhone ou quelle version d'iOS faut-il ?",
  faqA5: "Il faut iOS 26.4 ou une version plus récente.",
  faqQ6: "Puis-je l'utiliser pour des réunions Zoom ou des mini-séries ?",
  faqA6: "Oui. Le mode System Audio fonctionne avec Zoom, Teams, Google Meet et d'autres apps de réunion, ainsi qu'avec les mini-séries et les vidéos d'autres apps. Pour une conversation en face à face dans la même pièce, utilisez le mode Microphone.",
  faqQ7: "Peut-il traduire les mangas ?",
  faqA7: "Oui. Depuis v1.6, la traduction d'écran propose un Mode Manga compatible avec le texte japonais vertical, pratique pour les mangas pas encore traduits.",
};

export type Dict = typeof dict;

export default dict;
