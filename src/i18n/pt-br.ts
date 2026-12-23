// Brazilian Portuguese strings for the SubLive content site.
//
// Translated from src/i18n/en.ts — same keys, same structure, values only.
// Product / app terms and prices stay EXACTLY as-is:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.
// The free trial is translated: "teste grátis de 3 dias" (button:
// "Começar o teste grátis de 3 dias"). No English trial wording
// remains in this file.
//
// Strings containing inline <strong> / <br/> markup are stored as HTML and
// rendered with set:html — the tags are kept, the text around them translated.
// Demo subtitle lines are dict keys (demoSubLong, demoSubLine2, demoPrevSrc,
// demoPrevTgt), wired into HomePage.astro. The two preview-card slogans
// (demoPrevSrc / demoPrevTgt) are fixed exactly as in the original app
// screenshot — top line English ("A little closer to the world.") and
// bottom line Chinese ("听见世界，理解彼此。") — and are never localized.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Legendas ao vivo",
  defaultDescription: "Legendas ao vivo e tradução em tempo real para qualquer vídeo ou fala. A janela PiP continua traduzindo mesmo quando você troca de app!",

  // Header nav + footer.
  navLogoAlt: "Ícone do app SubLive",
  navGuides: "Guias",
  navHow: "Como funciona",
  navPricing: "Preços",
  navGetApp: "Baixar o app",
  footerTagline: "SubLive - Legendas ao vivo • Tradutor de áudio e fala com PiP • sublive.ldtiger.com",
  footerDownload: "Baixar na App Store",
  footerPrivacy: "Privacidade",
  footerTerms: "Termos",
  footerMoreApps: "Outros apps",
  footerAppTmirror: "TMirror — espelhe o iPhone na tela do Tesla",
  footerAppSnapid: "SnapID — fotos de passaporte e documentos",
  footerAppShrinkkit: "ShrinkKit — comprima vídeos no iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — espelhe o iPhone em qualquer navegador",
  footerAppFinderx: "FinderX — novo arquivo com clique direito no Finder",
  footerAppStudFinder: "Stud Finder — encontre montantes e metal nas paredes",
  footerAppTools: "Ferramentas de legendas — converta e una legendas SRT/VTT/ASS",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Baixar o SubLive na App Store",
  ctaDownloadSmall: "Baixar na",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "Ícone do app SubLive — gradiente do azul ao roxo com uma onda sonora branca e um microfone",
  heroPill: "AO VIVO • Legendas PiP para iPhone",
  heroTitle: "SubLive — legendas ao vivo para qualquer vídeo no iPhone",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Legendas ao vivo para qualquer vídeo ou fala, traduzidas para o seu idioma em tempo real: no modo no aparelho, o reconhecimento e a tradução acontecem no seu iPhone, sem enviar nada. A janela flutuante Picture-in-Picture continua traduzindo mesmo quando você troca de app!",
  heroCtaGuides: "Ver os guias ↓",
  heroMetaTrial: "Teste grátis de 3 dias",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Janela PiP flutuante",
  heroMetaOnDevice: "Funciona offline",
  audioNoteBefore: "No modo System Audio, o SubLive captura ",
  audioNoteStrong: "o áudio de qualquer app",
  audioNoteAfter: " — só o áudio. Ele nunca salva nem transmite a imagem da sua tela. Vídeo pausado não gera legendas, e conteúdo protegido (DRM) pode bloquear o compartilhamento de áudio.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "Demonstração do SubLive recriada a partir das capturas de prévia da App Store",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Keynote para desenvolvedores: reconhecimento de fala e tradução em tempo real no iPhone",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#LegendasAoVivo #Tradução #Tecnologia",
  demoPrevHead: "As legendas acompanham o áudio",
  demoPrevPill: "Prévia",
  demoPrevCap: "Áudio do microfone; as legendas aparecem no app e no PiP",
  demoSrcHead: "Fonte de áudio",
  demoSrcGuide: "Guia do System Audio",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "Traduzir áudio de vídeos e apps",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "Traduzir conversas ao seu redor",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "Chegue perto de quem fala para ver a tradução ao vivo",
  demoStart: "Start Translation",
  demoPause: "❚❚ Pausar demonstração",
  demoPlay: "▶ Reproduzir demonstração",
  demoCaptionNote: "Recriado a partir das capturas de prévia do SubLive na App Store: uma keynote de desenvolvedores toca, as legendas bilíngues aparecem na janela PiP flutuante, e a janela pode ser arrastada para o topo do vídeo — ficando na tela por cima de qualquer app.",
  // Demo subtitle lines (Portuguese subtitles shown under the English demo video).
  demoSubLong: "O reconhecimento de fala e a tradução rodam direto no seu celular — funcionam até sem internet, e o seu áudio nunca sai do aparelho.",
  demoSubLine2: "Com isso, você entende qualquer vídeo em tempo real.",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // Stats strip.

  // How it works.
  howKicker: "Como funciona",
  howTitle: "Configure uma vez. Depois é só dar play.",
  howSub: "Antes de “Start Translation” ser liberado, o SubLive precisa baixar os recursos de fala e tradução no seu iPhone. Faça os dois downloads primeiro — eles precisam de internet na primeira vez e depois funcionam offline.",
  step1Title: "Download Speech",
  step1Text: "Toque em <strong>“Download Speech”</strong> no SubLive e aguarde até aparecer <strong>“Speech Ready”</strong>. Isso baixa os recursos de reconhecimento de fala para o seu idioma de origem.",
  step2Title: "Download Pack",
  step2Text: "Toque em <strong>“Download Pack”</strong> (Check Pack) para o seu par de idiomas e aguarde <strong>“Pack Ready”</strong>. É o pacote de idiomas do seu par — o botão Start fica desativado até ele estar pronto.",
  step3Title: "Start Translation",
  step3Text: "Escolha um modo abaixo, selecione os idiomas e toque em <strong>“Start Translation”</strong>. As legendas aparecem na janela flutuante <strong>“PiP”</strong>, em <strong>“Live Translation”</strong>.",
  resultTitle: "Veja em ação",
  resultPickerCaption: "Escolha o SubLive no menu do sistema, sem configuração extra.",
  resultLiveCaption: "As legendas aparecem ao vivo, no app e em Picture in Picture.",
  modeCardSystemUi: "System Audio — Traduzir áudio de vídeos e apps",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Captura o áudio de outros apps — só o áudio, nunca a imagem da sua tela. Para começar, escolha o SubLive no seletor do sistema e toque em «Iniciar transmissão». Os passos exatos estão em cada guia de vídeo abaixo.",
  modeCardMicUi: "Microphone — Traduzir conversas ao seu redor",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Escuta pelo microfone do iPhone para reuniões e conversas presenciais. Sem diálogo de compartilhamento do sistema, sem seletor de transmissão — basta permitir o acesso ao microfone e começar.",
  modeCardScreenUi: "Tradução de tela — Modo Mangá",
  modeCardScreenTitle: "Tradução de tela",
  modeCardScreenText: "Novo na v1.6: o Modo Mangá da tradução de tela lê texto japonês vertical, para acompanhar mangá sem tradução página por página. Também traduz texto na tela de jogos e apps em outros idiomas.",

  // System Audio note-box.
  noteTitle: "O que o System Audio pode e não pode fazer",
  noteBullet1: "Ele captura <strong>só o áudio de outros apps</strong>. Nada do que está na sua tela é salvo ou transmitido.",
  noteBullet2: "Um <strong>vídeo pausado não gera legendas</strong> — não há áudio para traduzir.",
  noteBullet3: "<strong>Conteúdo protegido (DRM) pode bloquear o compartilhamento de áudio</strong>, então alguns apps e vídeos não vão gerar legendas.",
  noteBullet4: "O <strong>idioma de origem que você escolhe precisa ser</strong> o que está sendo falado de fato.",
  noteBullet5: "O par de idiomas precisa ser um dos <strong>suportados</strong> — se não for, essa combinação não funciona.",

  // Guides section.
  guidesKicker: "Guias práticos",
  guidesTitle: "Guias para o jeito que você realmente usa",
  guidesSub: "Weverse, TikTok e YouTube usam o mesmo fluxo genérico de System Audio — o SubLive não tem integração própria com nenhum deles. Os outros guias tratam do modo Microphone, do uso offline, da personalização das legendas, do histórico e da solução de problemas.",
  filterAll: "Todos os guias",
  filterVideo: "Vídeo e AO VIVO",
  filterEveryday: "Conversa e offline",
  filterCustomise: "Personalizar e histórico",
  filterHelp: "Ajuda",
  showMore: "Mostrar mais guias",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "Mostrando {shown} de {total} guias",
  guideCountEmpty: "Ainda não há guias nesta categoria.",
  newBadge: "Novo",
  readGuide: "Ler o guia →",

  // Pricing section.
  pricingKicker: "Idiomas, teste e preços",
  pricingTitle: "O que os números realmente significam",
  langPanelTitle: "Idiomas, com precisão",
  langPanelText: "“20 idiomas” é a lista de idiomas da interface do app — não é a contagem de tradução. Reconhecimento de fala e tradução têm números próprios:",
  fact1Value: "11",
  fact1Label: "idiomas de origem para reconhecimento",
  fact2Value: "21",
  fact2Label: "idiomas de destino para os quais você pode traduzir",
  fact3Value: "20",
  fact3Label: "idiomas da interface do próprio app",
  recogLine: "Idiomas de origem reconhecidos: chinês, inglês EUA, inglês Reino Unido, japonês, coreano, francês, alemão, espanhol, italiano, português do Brasil, hindi.",
  langCheck1: "O idioma de origem escolhido precisa ser o da fala",
  langCheck2: "Os pares de idiomas precisam estar entre os suportados",
  langCheck3: "Baixe os recursos de fala e o pacote do seu par antes de começar",
  tryPanelTitle: "Experimente o SubLive Pro",
  tryPanelText: "Requer iOS 26.4 ou posterior. Toque em <strong>“Começar o teste grátis de 3 dias”</strong> no paywall para começar, ou em <strong>“Unlock SubLive Pro”</strong> para assinar.",
  tryCheck1: "<strong>Teste grátis de 3 dias</strong> do SubLive Pro — depois <span style='white-space:nowrap'><strong>$2.99/month</strong> ou <strong>$24.99/year</strong></span>",
  tryCheck2: "Cota grátis: <strong>10 minutos no total</strong> para começar, depois <strong>5 minutos por dia</strong>",
  tryCheck3: "Os minutos não usados <strong>não passam</strong> para o dia seguinte",
  tryCheck5: "Cancele quando quiser nas configurações de assinatura do iPhone",
  searchHint: "Busque “SubLive - Live Video Subtitles” na App Store • sublive.ldtiger.com",

  // Offline note-box.

  // Guide page.
  guideBack: "← Todos os guias",
  wechatTipTitle: "Abra no Safari para baixar",
  wechatTipText: "O WeChat não consegue abrir a App Store. Toque em ··· no canto superior direito, escolha “Abrir no Safari” e baixe.",
  wechatTipClose: "Entendi",
  guideCtaTitle: "Teste na próxima live",
  subscribeTitle: "One subtitle tip a week",
  subscribeText: "One email a week: one small idea that makes foreign shows easier to enjoy — which drama is worth the subtitles, how to follow a Weverse live, and iPhone subtitle tricks. No ads. Unsubscribe anytime.",
  subscribeEmailPlaceholder: "Your email address",
  subscribeButton: "Subscribe free",
  guideCtaText: "Começar o teste grátis de 3 dias • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Continue lendo",

  // Homepage FAQ.
  faqTitle: "Perguntas frequentes",
  faqQ1: "Quanto posso usar de graça?",
  faqA1: "Você tem 10 minutos grátis no total. Depois disso, são 5 minutos grátis por dia — os minutos não usados não acumulam para o dia seguinte.",
  faqQ2: "Como funciona o teste grátis?",
  faqA2: "O SubLive Pro começa com um teste grátis de 3 dias. Depois, custa $2.99 por mês ou $24.99 por ano. Você pode cancelar quando quiser nos ajustes de assinatura do iPhone.",
  faqQ3: "O SubLive envia meu áudio para algum lugar?",
  faqA3: "Não. O reconhecimento de voz e a tradução acontecem por completo no seu iPhone — seu áudio nunca sai do aparelho. O System Audio capta apenas o som de outros apps; sua tela nunca é gravada nem enviada. Desde a v1.5 você pode alternar entre Apple Speech e o motor Qwen no aparelho. Única exceção: usuários Pro que adicionam a própria chave API da Soniox enviam o áudio à Soniox nesse modo na nuvem.",
  faqQ4: "Quais idiomas são suportados?",
  faqA4: "O reconhecimento de voz cobre 11 idiomas, e a tradução, 21. A interface do app está disponível em 20 idiomas.",
  faqQ5: "Qual iPhone ou versão do iOS eu preciso?",
  faqA5: "É preciso ter o iOS 26.4 ou mais recente.",
  faqQ6: "Dá para usar em reuniões no Zoom ou para assistir a minisséries?",
  faqA6: "Sim. O modo System Audio funciona com Zoom, Teams, Google Meet e outros apps de reunião, e também com minisséries e vídeos de outros apps. Para uma conversa cara a cara no mesmo ambiente, use o modo Microphone.",
  faqQ7: "Ele traduz mangá?",
  faqA7: "Sim. Desde a v1.6, a tradução de tela tem um Modo Mangá com suporte a texto japonês vertical, útil para mangá que ainda não tem tradução.",
};

export type Dict = typeof dict;

export default dict;
