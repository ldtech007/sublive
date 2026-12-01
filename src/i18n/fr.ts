// Chaînes françaises du site de contenu SubLive.
// Traduction de src/i18n/en.ts — mêmes clés, même structure, valeurs en français.
// Termes produit et prix conservés EXACTEMENT comme en anglais :
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation", "Start 3-Day Free Trial",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year, "3-day free trial".

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive – Sous-titres vidéo en direct",
  defaultDescription: "Sous-titres en direct et traduction en temps réel pour toutes les vidéos et tous les discours. La fenêtre flottante Picture-in-Picture continue de traduire même quand vous passez à une autre app !",

  // Header nav + footer.
  navLogoAlt: "Icône de l'app SubLive",
  navGuides: "Guides",
  navHow: "Fonctionnement",
  navPricing: "Tarifs",
  navGetApp: "Télécharger l'app",
  footerTagline: "SubLive – Sous-titres vidéo en direct • Traducteur audio et vocal PiP • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 11 langues sources → 21 langues cibles • 3-day free trial • $2.99/month • $24.99/year",
  footerDownload: "Télécharger sur l'App Store",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Télécharger SubLive sur l'App Store",
  ctaDownloadSmall: "Télécharger sur l'",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "Icône de l'app SubLive — dégradé bleu-violet avec une forme d'onde blanche et un microphone",
  heroPill: "EN DIRECT • Sous-titres PiP pour iPhone",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store : “SubLive - Live Video Subtitles” • Traducteur audio et vocal PiP",
  heroLead: "Sous-titres en direct et traduction en temps réel pour toutes les vidéos et tous les discours. La fenêtre flottante Picture-in-Picture continue de traduire même quand vous passez à une autre app !",
  heroCtaGuides: "Voir les guides ↓",
  heroMetaTrial: "3-day free trial",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Fenêtre PiP flottante",
  heroMetaOnDevice: "Traduction Apple sur l'appareil",
  audioNoteBefore: "En mode System Audio, SubLive capte ",
  audioNoteStrong: "l'audio de n'importe quelle app",
  audioNoteAfter: " — l'audio uniquement. L'app n'enregistre ni ne transmet jamais l'image de votre écran. Une vidéo en pause ne produit aucun sous-titre, et les contenus protégés (DRM) peuvent bloquer le partage audio.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "Démo SubLive recréée à partir des captures d'aperçu de l'App Store",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time On-Device Speech & Neural Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #OnDevice #Tech",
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

  // Stats strip.
  stat1Value: "11 → 21",
  stat1Label: "langues sources reconnues → langues cibles",
  stat2Value: "3 jours",
  stat2Label: "d'essai gratuit de SubLive Pro",
  stat3Value: "10 min, puis 5/jour",
  stat3Label: "quota gratuit — se réinitialise chaque jour, ne s'accumule jamais",
  stat4Value: "iOS 26.4+",
  stat4Label: "Flux Broadcast • le flux natif exige iOS 27+",

  // How it works.
  howKicker: "Fonctionnement",
  howTitle: "Configurez une fois.<br/>Puis appuyez sur lecture.",
  howSub: "Avant que “Start Translation” soit activé, SubLive a besoin des ressources Apple sur l'appareil installées sur votre iPhone. Terminez d'abord les deux téléchargements — ils nécessitent Internet la première fois, puis fonctionnent hors ligne.",
  step1Title: "Download Speech",
  step1Text: "Touchez <strong>“Download Speech”</strong> dans SubLive et attendez que <strong>“Speech Ready”</strong> s'affiche. Cela installe les ressources de reconnaissance vocale d'Apple pour votre langue source.",
  step2Title: "Download Pack",
  step2Text: "Touchez <strong>“Download Pack”</strong> (Check Pack) pour votre paire de langues et attendez <strong>“Pack Ready”</strong>. C'est le pack de langues Apple Translation — le bouton Démarrer reste désactivé tant qu'il n'est pas prêt.",
  step3Title: "Start Translation",
  step3Text: "Choisissez un mode ci-dessous, sélectionnez vos langues, puis touchez <strong>“Start Translation”</strong>. Les sous-titres apparaissent dans la fenêtre flottante <strong>“PiP”</strong>, sous <strong>“Live Translation”</strong>.",
  modeCardSystemUi: "System Audio — Traduire l'audio des vidéos et des apps",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Capte l'audio des autres apps — l'audio uniquement, jamais l'image de votre écran. Sous iOS 26.4, il utilise le flux Broadcast de ReplayKit ; sous iOS 27+, il utilise le flux natif ScreenCaptureKit. Les étapes exactes figurent dans chaque guide vidéo ci-dessous.",
  modeCardMicUi: "Microphone — Traduire les conversations autour de vous",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Écoute via le microphone de votre iPhone pour les réunions et les conversations en face à face. Aucune boîte de dialogue de partage système, aucun sélecteur de diffusion — autorisez simplement l'accès au microphone et lancez la traduction.",

  // System Audio note-box.
  noteTitle: "Ce que System Audio peut et ne peut pas faire — en toute clarté",
  noteBullet1: "Il capte <strong>uniquement l'audio des autres apps</strong>. Rien de ce qui s'affiche à l'écran n'est enregistré ni transmis.",
  noteBullet2: "Une <strong>vidéo en pause ne produit aucun sous-titre</strong> — il n'y a pas d'audio à traduire.",
  noteBullet3: "Les <strong>contenus protégés (DRM) peuvent bloquer le partage audio</strong> : certaines apps et vidéos ne produiront donc pas de sous-titres.",
  noteBullet4: "La <strong>langue source sélectionnée doit correspondre</strong> à ce qui est réellement parlé.",
  noteBullet5: "La paire de langues doit être <strong>prise en charge par Apple</strong> — si une paire n'est pas prise en charge, cette combinaison ne peut pas fonctionner.",

  // Guides section.
  guidesKicker: "Guides pratiques",
  guidesTitle: "Des guides pour<br/>vos usages réels",
  guidesSub: "Weverse, TikTok et YouTube utilisent tous le même flux System Audio générique — SubLive n'a aucune intégration propre à l'une de ces apps. Les autres guides couvrent le mode Microphone, l'utilisation hors ligne, la mise en forme des sous-titres, l'historique, le dépannage et la différence entre iOS 26.4 et iOS 27.",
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
  pricingTitle: "Ce que les chiffres<br/>signifient vraiment",
  langPanelTitle: "Les langues, en toute précision",
  langPanelText: "“20 langues”, c'est la liste des langues d'interface de l'app — pas le nombre de langues de traduction. La reconnaissance vocale et la traduction ont chacune leurs propres chiffres :",
  fact1Value: "11",
  fact1Label: "langues sources codées en dur pour la reconnaissance (Apple peut proposer une liste dynamique à l'exécution)",
  fact2Value: "21",
  fact2Label: "langues cibles vers lesquelles vous pouvez traduire",
  fact3Value: "20",
  fact3Label: "langues de l'interface de l'app",
  recogLine: "Langues sources reconnues : chinois (zh_CN), anglais américain (en_US), anglais britannique (en_GB), japonais (ja_JP), coréen (ko_KR), français (fr_FR), allemand (de_DE), espagnol (es_ES), italien (it_IT), portugais du Brésil (pt_BR), hindi (hi_IN).",
  langCheck1: "La langue source choisie doit correspondre à ce qui est parlé",
  langCheck2: "Les paires de langues doivent être prises en charge par Apple",
  langCheck3: "Téléchargez les ressources vocales et le pack pour votre paire avant de commencer",
  tryPanelTitle: "Essayer SubLive Pro",
  tryPanelText: "Nécessite iOS 26.4 ou version ultérieure. Touchez <strong>“Start 3-Day Free Trial”</strong> sur l'écran de paiement pour commencer, ou <strong>“Unlock SubLive Pro”</strong> pour vous abonner.",
  tryCheck1: "<strong>3-day free trial</strong> de SubLive Pro — puis <strong>$2.99/month</strong> ou <strong>$24.99/year</strong>",
  tryCheck2: "Quota gratuit : <strong>10 minutes au total</strong> pour commencer, puis <strong>5 minutes par jour</strong>",
  tryCheck3: "Les 5 minutes quotidiennes <strong>se réinitialisent chaque jour et ne s'accumulent jamais</strong> — les minutes non utilisées ne sont pas reportées",
  tryCheck4: "Pour les utilisateurs non Pro, l'écran de paiement <strong>réapparaît au lancement à froid et quand l'app revient au premier plan</strong>",
  tryCheck5: "Résiliez à tout moment dans les réglages d'abonnement de votre iPhone",
  searchHint: "Recherchez “SubLive - Live Video Subtitles” sur l'App Store • sublive.ldtiger.com",

  // On-device note-box.
  deviceTitle: "Sur l'appareil, en toute honnêteté",
  deviceBullet1: "La reconnaissance vocale et la traduction d'Apple s'exécutent <strong>sur l'appareil</strong> — mais seulement après le téléchargement des ressources vocales et de traduction de la première utilisation, et <strong>ce premier téléchargement nécessite Internet</strong>.",
  deviceBullet2: "System Audio est <strong>audio uniquement</strong> : SubLive n'enregistre ni ne transmet jamais l'image de votre écran.",
  deviceBullet3: "Les modèles locaux Qwen optionnels ne sont <strong>pas inclus dans le téléchargement de l'app</strong> — ils doivent être installés séparément (sideload) et pèsent environ <strong>680 Mo</strong>.",
  deviceBullet4: "L'app inclut <strong>Firebase Analytics</strong> : “rien ne quitte le téléphone” ne serait donc pas exact — l'inférence de traduction est sur l'appareil ; les analyses sont présentes.",

  // Guide page.
  guideBack: "← Tous les guides",
  guideCtaTitle: "Essayez-le au prochain live",
  guideCtaText: "Start 3-Day Free Trial • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Continuer la lecture",
};

export type Dict = typeof dict;

export default dict;
