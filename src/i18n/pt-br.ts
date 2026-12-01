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
// demoPrevTgt); HomePage.astro still hardcodes the English/Chinese demo lines
// and needs wiring to use them.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Legendas ao vivo",
  defaultDescription: "Legendas ao vivo e tradução em tempo real para qualquer vídeo ou fala. A janela flutuante Picture-in-Picture continua traduzindo mesmo quando você troca de app!",

  // Header nav + footer.
  navLogoAlt: "Ícone do app SubLive",
  navGuides: "Guias",
  navHow: "Como funciona",
  navPricing: "Preços",
  navGetApp: "Baixar o app",
  footerTagline: "SubLive - Legendas ao vivo • Tradutor de áudio e fala com PiP • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 11 idiomas de origem → 21 de destino • teste grátis de 3 dias • $2.99/month • $24.99/year",
  footerDownload: "Baixar na App Store",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Baixar o SubLive na App Store",
  ctaDownloadSmall: "Baixar na",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "Ícone do app SubLive — gradiente do azul ao roxo com uma onda sonora branca e um microfone",
  heroPill: "AO VIVO • Legendas PiP para iPhone",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Legendas ao vivo e tradução em tempo real para qualquer vídeo ou fala. A janela flutuante Picture-in-Picture continua traduzindo mesmo quando você troca de app!",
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
  demoPrevSrc: "Um pouco mais perto do mundo.",
  demoPrevTgt: "Ouvir o mundo, entender uns aos outros.",

  // Stats strip.
  stat1Value: "11 → 21",
  stat1Label: "idiomas de origem reconhecidos → idiomas de destino",
  stat2Value: "3 dias",
  stat2Label: "de teste grátis do SubLive Pro",
  stat3Value: "10 min, depois 5/dia",
  stat3Label: "cota grátis — zera todo dia, nunca acumula",
  stat4Value: "iOS 26.4+",
  stat4Label: "No iOS 26.4, um passo a mais para começar • no iOS 27+, direto",

  // How it works.
  howKicker: "Como funciona",
  howTitle: "Configure uma vez.<br/>Depois é só dar play.",
  howSub: "Antes de “Start Translation” ser liberado, o SubLive precisa baixar os recursos de fala e tradução no seu iPhone. Faça os dois downloads primeiro — eles precisam de internet na primeira vez e depois funcionam offline.",
  step1Title: "Download Speech",
  step1Text: "Toque em <strong>“Download Speech”</strong> no SubLive e aguarde até aparecer <strong>“Speech Ready”</strong>. Isso baixa os recursos de reconhecimento de fala para o seu idioma de origem.",
  step2Title: "Download Pack",
  step2Text: "Toque em <strong>“Download Pack”</strong> (Check Pack) para o seu par de idiomas e aguarde <strong>“Pack Ready”</strong>. É o pacote de idiomas do seu par — o botão Start fica desativado até ele estar pronto.",
  step3Title: "Start Translation",
  step3Text: "Escolha um modo abaixo, selecione os idiomas e toque em <strong>“Start Translation”</strong>. As legendas aparecem na janela flutuante <strong>“PiP”</strong>, em <strong>“Live Translation”</strong>.",
  modeCardSystemUi: "System Audio — Traduzir áudio de vídeos e apps",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Captura o áudio de outros apps — só o áudio, nunca a imagem da sua tela. No iOS 26.4, você escolhe o SubLive no seletor do sistema e toca em Iniciar transmissão; no iOS 27+, é só confirmar no diálogo do sistema. Os passos exatos estão em cada guia de vídeo abaixo.",
  modeCardMicUi: "Microphone — Traduzir conversas ao seu redor",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Escuta pelo microfone do iPhone para reuniões e conversas presenciais. Sem diálogo de compartilhamento do sistema, sem seletor de transmissão — basta permitir o acesso ao microfone e começar.",

  // System Audio note-box.
  noteTitle: "O que o System Audio pode e não pode fazer — sem rodeios",
  noteBullet1: "Ele captura <strong>só o áudio de outros apps</strong>. Nada do que está na sua tela é salvo ou transmitido.",
  noteBullet2: "Um <strong>vídeo pausado não gera legendas</strong> — não há áudio para traduzir.",
  noteBullet3: "<strong>Conteúdo protegido (DRM) pode bloquear o compartilhamento de áudio</strong>, então alguns apps e vídeos não vão gerar legendas.",
  noteBullet4: "O <strong>idioma de origem que você escolhe precisa ser</strong> o que está sendo falado de fato.",
  noteBullet5: "O par de idiomas precisa ser um dos <strong>suportados</strong> — se não for, essa combinação não funciona.",

  // Guides section.
  guidesKicker: "Guias práticos",
  guidesTitle: "Guias para o jeito<br/>que você realmente usa",
  guidesSub: "Weverse, TikTok e YouTube usam o mesmo fluxo genérico de System Audio — o SubLive não tem integração própria com nenhum deles. Os outros guias tratam do modo Microphone, do uso offline, da personalização das legendas, do histórico, da solução de problemas e da diferença entre iOS 26.4 e iOS 27.",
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
  pricingTitle: "O que os números<br/>realmente significam",
  langPanelTitle: "Idiomas, com precisão",
  langPanelText: "“20 idiomas” é a lista de idiomas da interface do app — não é a contagem de tradução. Reconhecimento de fala e tradução têm números próprios:",
  fact1Value: "11",
  fact1Label: "idiomas de origem fixos para reconhecimento (a lista pode variar de um iPhone para outro)",
  fact2Value: "21",
  fact2Label: "idiomas de destino para os quais você pode traduzir",
  fact3Value: "20",
  fact3Label: "idiomas da interface do próprio app",
  recogLine: "Idiomas de origem reconhecidos: chinês (zh_CN), inglês EUA (en_US), inglês Reino Unido (en_GB), japonês (ja_JP), coreano (ko_KR), francês (fr_FR), alemão (de_DE), espanhol (es_ES), italiano (it_IT), português do Brasil (pt_BR), hindi (hi_IN).",
  langCheck1: "O idioma de origem escolhido precisa ser o da fala",
  langCheck2: "Os pares de idiomas precisam estar entre os suportados",
  langCheck3: "Baixe os recursos de fala e o pacote do seu par antes de começar",
  tryPanelTitle: "Experimente o SubLive Pro",
  tryPanelText: "Requer iOS 26.4 ou posterior. Toque em <strong>“Começar o teste grátis de 3 dias”</strong> no paywall para começar, ou em <strong>“Unlock SubLive Pro”</strong> para assinar.",
  tryCheck1: "<strong>Teste grátis de 3 dias</strong> do SubLive Pro — depois <strong>$2.99/month</strong> ou <strong>$24.99/year</strong>",
  tryCheck2: "Cota grátis: <strong>10 minutos no total</strong> para começar, depois <strong>5 minutos por dia</strong>",
  tryCheck3: "Os 5 minutos diários <strong>zeram todo dia e nunca acumulam</strong> — os minutos não usados não passam para o dia seguinte",
  tryCheck4: "Para quem não é Pro, o paywall <strong>reaparece ao abrir o app e quando ele volta para o primeiro plano</strong>",
  tryCheck5: "Cancele quando quiser nas configurações de assinatura do iPhone",
  searchHint: "Busque “SubLive - Live Video Subtitles” na App Store • sublive.ldtiger.com",

  // Offline note-box.
  deviceTitle: "No aparelho, com os detalhes honestos",
  deviceBullet1: "O reconhecimento de fala e a tradução rodam <strong>no aparelho</strong> — mas só depois que os recursos de fala e tradução do primeiro uso são baixados, e <strong>esse primeiro download precisa de internet</strong>.",
  deviceBullet2: "O System Audio é <strong>só áudio</strong>: o SubLive nunca salva nem transmite a imagem da sua tela.",

  // Guide page.
  guideBack: "← Todos os guias",
  guideCtaTitle: "Teste na próxima live",
  guideCtaText: "Começar o teste grátis de 3 dias • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Continue lendo",
};

export type Dict = typeof dict;

export default dict;
