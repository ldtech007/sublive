// Spanish strings for the SubLive content site (neutral Latin American Spanish).
//
// Translated from src/i18n/en.ts — same keys, same structure, VALUES only.
// Product / app terms and prices stay EXACTLY as-is in every language:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation",
// "Empezar prueba gratis de 3 días", "Unlock SubLive Pro", "Live Translation",
// App Store, iOS 26.4+, $2.99/month, $24.99/year, prueba gratis de 3 días.
//
// Strings containing inline <strong> / <br/> markup are stored as HTML and
// rendered with set:html — tags kept, text around them translated.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Subtítulos de video en vivo",
  defaultDescription: "Subtítulos en vivo y traducción en tiempo real para cualquier video o voz. La ventana flotante PiP sigue traduciendo aunque cambies de app.",

  // Header nav + footer.
  navLogoAlt: "Ícono de la app SubLive",
  navGuides: "Guías",
  navHow: "Cómo funciona",
  navPricing: "Precios",
  navGetApp: "Descargar la app",
  footerTagline: "SubLive - Subtítulos de video en vivo • Traductor de audio y voz con PiP • sublive.ldtiger.com",
  footerDownload: "Descargar en App Store",
  footerPrivacy: "Privacidad",
  footerTerms: "Términos",
  footerMoreApps: "Más apps",
  footerAppTmirror: "TMirror — refleja tu iPhone en la pantalla del Tesla",
  footerAppSnapid: "SnapID — fotos de pasaporte e identificación",
  footerAppShrinkkit: "ShrinkKit — comprime videos en el iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — refleja el iPhone en cualquier navegador",
  footerAppFinderx: "FinderX — archivo nuevo con clic derecho en Finder",
  footerAppStudFinder: "Stud Finder — encuentra montantes y metal en paredes",
  footerAppTools: "Herramientas de subtítulos — convierte y une subtítulos SRT/VTT/ASS",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Descargar SubLive en App Store",
  ctaDownloadSmall: "Descargar en",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "Ícono de la app SubLive: degradado de azul a morado con una onda de sonido blanca y un micrófono",
  heroPill: "EN VIVO • Subtítulos PiP para iPhone",
  heroTitle: "SubLive — subtítulos en vivo para cualquier vídeo en iPhone",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Subtítulos en vivo para cualquier video o voz, traducidos a tu idioma en tiempo real: en modo local, el reconocimiento y la traducción se hacen en tu iPhone, sin subir nada. La ventana flotante de Picture-in-Picture sigue traduciendo aunque cambies a otras apps.",
  heroCtaGuides: "Ver las guías ↓",
  heroMetaTrial: "prueba gratis de 3 días",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Ventana flotante PiP",
  heroMetaOnDevice: "Traducción de Apple en el dispositivo",
  audioNoteBefore: "En el modo System Audio, SubLive capta ",
  audioNoteStrong: "el audio de cualquier app",
  audioNoteAfter: " — solo audio. Nunca guarda ni transmite lo que ves en pantalla. Un video en pausa no genera subtítulos, y el contenido protegido (DRM) puede bloquear el uso compartido de audio.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "Demo de SubLive recreada a partir de las capturas de vista previa de App Store",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time Speech & Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
  demoPrevHead: "Los subtítulos siguen al audio",
  demoPrevPill: "Vista previa",
  demoPrevCap: "Audio del micrófono; los subtítulos aparecen en la app y en PiP",
  demoSrcHead: "Fuente de audio",
  demoSrcGuide: "Guía de System Audio",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "Traduce el audio de videos y apps",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "Traduce las conversaciones a tu alrededor",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "Acércate a la persona que habla para ver la traducción en vivo",
  demoStart: "Start Translation",
  demoPause: "❚❚ Pausar demo",
  demoPlay: "▶ Reproducir demo",
  demoCaptionNote: "Recreado a partir de las capturas de vista previa de SubLive en App Store: se reproduce la keynote de un desarrollador, aparecen subtítulos bilingües en la ventana flotante PiP y la ventana se puede arrastrar hasta la parte superior del video, manteniéndose en pantalla sobre cualquier app.",
  // Demo subtitle lines (Spanish subtitles shown under the English demo video).
  demoSubLong: "El reconocimiento de voz y la traducción funcionan directamente en tu teléfono: siguen funcionando sin conexión y tu audio nunca sale del dispositivo.",
  demoSubLine2: "Con esto puedes entender cualquier video en tiempo real.",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // Stats strip.

  // How it works.
  howKicker: "Cómo funciona",
  howTitle: "Configúralo una vez. Luego dale play.",
  howSub: "Antes de que se active “Start Translation”, SubLive necesita los recursos en el dispositivo de Apple en tu iPhone. Completa primero las dos descargas: necesitan internet la primera vez y después funcionan sin conexión.",
  step1Title: "Download Speech",
  step1Text: "Toca <strong>“Download Speech”</strong> en SubLive y espera a que aparezca <strong>“Speech Ready”</strong>. Esto instala los recursos de reconocimiento de voz de Apple para tu idioma de origen.",
  step2Title: "Download Pack",
  step2Text: "Toca <strong>“Download Pack”</strong> (Check Pack) para tu par de idiomas y espera a que aparezca <strong>“Pack Ready”</strong>. Es el paquete de idiomas de tu par: Start seguirá desactivado hasta que esté listo.",
  step3Title: "Start Translation",
  step3Text: "Elige un modo abajo, selecciona tus idiomas y toca <strong>“Start Translation”</strong>. Los subtítulos aparecen en la ventana flotante <strong>“PiP”</strong>, bajo <strong>“Live Translation”</strong>.",
  resultTitle: "Míralo en acción",
  resultPickerCaption: "Elige SubLive en el menú del sistema, sin ajustes extra.",
  resultLiveCaption: "Los subtítulos aparecen en vivo, en la app y en Picture in Picture.",
  modeCardSystemUi: "System Audio — Traduce el audio de videos y apps",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Capta el audio de otras apps — solo audio, nunca lo que ves en pantalla. Elige SubLive en el selector del sistema y toca Iniciar transmisión. Los pasos exactos están en cada guía de video más abajo.",
  modeCardMicUi: "Microphone — Traduce las conversaciones a tu alrededor",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Escucha a través del micrófono de tu iPhone en reuniones y conversaciones cara a cara. Sin diálogo de uso compartido del sistema ni selector de transmisión: solo permite el acceso al micrófono y empieza.",
  modeCardScreenUi: "Traducción de pantalla — Modo Manga",
  modeCardScreenTitle: "Traducción de pantalla",
  modeCardScreenText: "Nuevo en v1.6: el Modo Manga de la traducción de pantalla lee texto japonés vertical, para seguir manga sin traducir página a página. También sirve para el texto en pantalla de juegos y apps en otros idiomas.",

  // System Audio note-box.
  noteTitle: "Qué puede y qué no puede hacer System Audio",
  noteBullet1: "Capta <strong>solo el audio de otras apps</strong>. Nada de lo que aparece en tu pantalla se guarda ni se transmite.",
  noteBullet2: "Un <strong>video en pausa no genera subtítulos</strong>: no hay audio que traducir.",
  noteBullet3: "El <strong>contenido protegido (DRM) puede bloquear el uso compartido de audio</strong>, así que algunas apps y videos no generarán subtítulos.",
  noteBullet4: "El <strong>idioma de origen que elijas debe coincidir</strong> con lo que realmente se está hablando.",
  noteBullet5: "El par de idiomas debe ser uno <strong>compatible con Apple</strong>: si un par no es compatible, esa combinación no puede funcionar.",

  // Guides section.
  guidesKicker: "Guías paso a paso",
  guidesTitle: "Guías para usarlo de verdad",
  guidesSub: "Weverse, TikTok y YouTube usan el mismo flujo genérico de System Audio: SubLive no tiene integración propia con ninguna de estas apps. Las demás guías cubren el modo Microphone, el uso sin conexión, el estilo de los subtítulos, el historial y la solución de problemas.",
  filterAll: "Todas las guías",
  filterVideo: "Video y EN VIVO",
  filterEveryday: "Conversación y sin conexión",
  filterCustomise: "Personalizar e historial",
  filterHelp: "Ayuda",
  showMore: "Ver más guías",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "Mostrando {shown} de {total} guías",
  guideCountEmpty: "Todavía no hay guías en esta categoría.",
  newBadge: "Nuevo",
  readGuide: "Leer la guía →",

  // Pricing section.
  pricingKicker: "Idiomas, prueba y precios",
  pricingTitle: "Qué significan los números en realidad",
  langPanelTitle: "Idiomas, con precisión",
  langPanelText: "“20 idiomas” es la lista de idiomas de la interfaz de la app, no la cantidad de idiomas de traducción. El reconocimiento de voz y la traducción tienen sus propios números:",
  fact1Value: "11",
  fact1Label: "idiomas de origen para el reconocimiento",
  fact2Value: "21",
  fact2Label: "idiomas de destino a los que puedes traducir",
  fact3Value: "20",
  fact3Label: "idiomas de la interfaz de la app",
  recogLine: "Idiomas de origen reconocidos: chino, inglés de EE. UU., inglés del Reino Unido, japonés, coreano, francés, alemán, español, italiano, portugués de Brasil, hindi.",
  langCheck1: "El idioma de origen que elijas debe coincidir con lo que se habla",
  langCheck2: "Los pares de idiomas deben ser compatibles con Apple",
  langCheck3: "Descarga los recursos de voz y el paquete de tu par antes de empezar",
  tryPanelTitle: "Prueba SubLive Pro",
  tryPanelText: "Requiere iOS 26.4 o posterior. Toca <strong>“Empezar prueba gratis de 3 días”</strong> en la pantalla de pago para empezar, o <strong>“Unlock SubLive Pro”</strong> para suscribirte.",
  tryCheck1: "<strong>prueba gratis de 3 días</strong> de SubLive Pro, luego <span style='white-space:nowrap'><strong>$2.99/month</strong> o <strong>$24.99/year</strong></span>",
  tryCheck2: "Uso gratis: <strong>10 minutos en total</strong> para empezar, luego <strong>5 minutos por día</strong>",
  tryCheck3: "Los minutos no usados <strong>no se pasan</strong> al día siguiente",
  tryCheck5: "Cancela cuando quieras en los ajustes de suscripción de tu iPhone",
  searchHint: "Busca “SubLive - Live Video Subtitles” en App Store • sublive.ldtiger.com",

  // Device note-box.

  // Guide page.
  guideBack: "← Todas las guías",
  wechatTipTitle: "Abre en Safari para descargar",
  wechatTipText: "WeChat no puede abrir App Store. Toca ··· arriba a la derecha, elige «Abrir en Safari» y luego descarga.",
  wechatTipClose: "Entendido",
  guideCtaTitle: "Pruébalo en el próximo en vivo",
  subscribeTitle: "One subtitle tip a week",
  subscribeText: "One email a week: one small idea that makes foreign shows easier to enjoy — which drama is worth the subtitles, how to follow a Weverse live, and iPhone subtitle tricks. No ads. Unsubscribe anytime.",
  subscribeEmailPlaceholder: "Your email address",
  subscribeButton: "Subscribe free",
  guideCtaText: "Empezar prueba gratis de 3 días • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Seguir leyendo",

  // Homepage FAQ.
  faqTitle: "Preguntas frecuentes",
  faqQ1: "¿Cuánto puedo usar gratis?",
  faqA1: "Tienes 10 minutos gratis en total. Después, 5 minutos gratis cada día; los minutos que no uses no se acumulan para el día siguiente.",
  faqQ2: "¿Cómo funciona la prueba gratuita?",
  faqA2: "SubLive Pro empieza con una prueba gratuita de 3 días. Después cuesta $2.99 al mes o $24.99 al año. Puedes cancelar cuando quieras desde los ajustes de suscripción de tu iPhone.",
  faqQ3: "¿SubLive sube mi audio a algún servidor?",
  faqA3: "No. El reconocimiento de voz y la traducción se hacen por completo en tu iPhone: tu audio nunca sale del dispositivo. System Audio solo capta el sonido de otras apps; tu pantalla nunca se guarda ni se envía a ningún sitio. Desde la v1.5 puedes cambiar entre Apple Speech y el motor Qwen en el dispositivo. La única excepción: los usuarios Pro que añaden su propia clave API de Soniox envían el audio a Soniox en ese modo en la nube.",
  faqQ4: "¿Qué idiomas admite?",
  faqA4: "Reconoce voz en 11 idiomas y puede traducir a 21. La interfaz de la app está disponible en 20 idiomas.",
  faqQ5: "¿Qué iPhone o versión de iOS necesito?",
  faqA5: "Necesitas iOS 26.4 o posterior.",
  faqQ6: "¿Puedo usarlo en reuniones de Zoom o para ver dramas cortos?",
  faqA6: "Sí. El modo System Audio funciona con Zoom, Teams, Google Meet y otras apps de reuniones, y también con dramas cortos y vídeos de otras apps. Para una conversación cara a cara en la misma habitación, usa el modo Microphone.",
  faqQ7: "¿Puede traducir manga?",
  faqA7: "Sí. Desde v1.6, la traducción de pantalla tiene un Modo Manga compatible con texto japonés vertical, útil para manga que aún no tiene traducción.",
};

export type Dict = typeof dict;

export default dict;
