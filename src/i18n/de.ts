// German strings for the SubLive content site.
//
// Translated from src/i18n/en.ts — same keys, same structure, VALUES only.
// See I18N_KEYS.md for the rules.
//
// Strings containing inline <strong> / <br/> markup are stored as HTML and
// rendered with set:html — keep the tags, translate the text around them.
// Product / app terms and prices stay EXACTLY as-is in every language:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.
// The trial is NOT one of those fixed terms: it is always translated as
// "3-tägige kostenlose Testphase" (button: "3-tägige kostenlose Testphase starten").
//
// The demo subtitle lines ARE in this dict now (demoSubLong, demoSubLine2,
// demoPrevSrc, demoPrevTgt) — the German subtitle lines shown under the
// English demo video and on the preview card. They are NOT yet wired into
// HomePage.astro, which still hardcodes the English/Chinese lines.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Live Video Subtitles",
  defaultDescription: "Live-Untertitel und Übersetzung in Echtzeit für jedes Video und jede Sprache. Das schwebende Bild-in-Bild-Fenster übersetzt weiter, auch wenn Sie zu anderen Apps wechseln!",

  // Header nav + footer.
  navLogoAlt: "SubLive-App-Symbol",
  navGuides: "Anleitungen",
  navHow: "So funktioniert's",
  navPricing: "Preise",
  navGetApp: "App laden",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 11 Ausgangssprachen → 21 Zielsprachen • 3-tägige kostenlose Testphase • $2.99/month • $24.99/year",
  footerDownload: "Im App Store laden",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "SubLive im App Store laden",
  ctaDownloadSmall: "Laden im",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "SubLive-App-Symbol — Verlauf von Blau zu Violett mit weißer Wellenform und Mikrofon",
  heroPill: "LIVE • PiP-Untertitel für iPhone",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Live-Untertitel und Übersetzung in Echtzeit für jedes Video und jede Sprache. Das schwebende Bild-in-Bild-Fenster übersetzt weiter, auch wenn Sie zu anderen Apps wechseln!",
  heroCtaGuides: "Zu den Anleitungen ↓",
  heroMetaTrial: "3-tägige kostenlose Testphase",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Schwebendes PiP-Fenster",
  heroMetaOnDevice: "Erkennung & Übersetzung auf dem iPhone",
  audioNoteBefore: "Im System-Audio-Modus erfasst SubLive ",
  audioNoteStrong: "den Ton jeder App",
  audioNoteAfter: " — nur den Ton. Ihr Bildschirm wird weder gespeichert noch übertragen. Ein pausiertes Video erzeugt keine Untertitel, und geschützte (DRM-)Inhalte können die Tonfreigabe blockieren.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "SubLive-Demo, nachgebaut anhand der App-Store-Vorschaubilder",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time Speech & Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
  demoPrevHead: "Untertitel folgen dem Ton",
  demoPrevPill: "Vorschau",
  demoPrevCap: "Mikrofon-Ton; Untertitel erscheinen in der App und im PiP",
  demoSrcHead: "Audioquelle",
  demoSrcGuide: "System-Audio-Anleitung",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "Videos und App-Audio übersetzen",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "Gespräche um Sie herum übersetzen",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "Gehen Sie nah an den Sprecher heran, um die Live-Übersetzung zu sehen",
  demoStart: "Start Translation",
  demoPause: "❚❚ Demo pausieren",
  demoPlay: "▶ Demo abspielen",
  demoCaptionNote: "Nachgebaut anhand der App-Store-Vorschaubilder von SubLive: Eine Entwickler-Keynote läuft, zweisprachige Untertitel erscheinen im schwebenden PiP-Fenster, und das Fenster lässt sich an den oberen Rand des Videos ziehen — es bleibt über jeder App sichtbar.",
  // Demo subtitle lines (German lines shown under the English demo video).
  demoSubLong: "Spracherkennung und Übersetzung laufen direkt auf Ihrem iPhone — sie funktionieren auch offline, und Ihr Ton verlässt Ihr Gerät nie.",
  demoSubLine2: "Mit dieser Funktion verstehen Sie jedes Video in Echtzeit.",
  demoPrevSrc: "Der Welt ein Stück näher.",
  demoPrevTgt: "Die Welt hören, einander verstehen.",

  // Stats strip.
  stat1Value: "11 → 21",
  stat1Label: "erkannte Ausgangssprachen → Zielsprachen",
  stat2Value: "3 Tage",
  stat2Label: "kostenlose Testphase von SubLive Pro",
  stat3Value: "10 Min., danach 5/Tag",
  stat3Label: "kostenloses Kontingent — wird täglich zurückgesetzt, nie angesammelt",
  stat4Value: "iOS 26.4+",
  stat4Label: "Ein zusätzlicher Auswahlschritt unter iOS 26.4 • ab iOS 27 direkt",

  // How it works.
  howKicker: "So funktioniert's",
  howTitle: "Einmal einrichten.<br/>Dann auf Play drücken.",
  howSub: "Bevor „Start Translation“ aktiviert wird, braucht SubLive die Sprach- und Übersetzungsressourcen von Apple auf Ihrem iPhone. Laden Sie beides zuerst herunter — für den ersten Download brauchen Sie Internet, danach funktioniert es offline.",
  step1Title: "Download Speech",
  step1Text: "Tippen Sie in SubLive auf <strong>„Download Speech“</strong> und warten Sie, bis <strong>„Speech Ready“</strong> angezeigt wird. Damit werden Apples Spracherkennungsressourcen für Ihre Ausgangssprache installiert.",
  step2Title: "Download Pack",
  step2Text: "Tippen Sie auf <strong>„Download Pack“</strong> (Check Pack) für Ihr Sprachenpaar und warten Sie auf <strong>„Pack Ready“</strong>. Das ist Apples Übersetzungssprachpaket — Start bleibt deaktiviert, bis es bereit ist.",
  step3Title: "Start Translation",
  step3Text: "Wählen Sie unten einen Modus, wählen Sie Ihre Sprachen und tippen Sie auf <strong>„Start Translation“</strong>. Die Untertitel erscheinen im schwebenden <strong>„PiP“</strong>-Fenster unter <strong>„Live Translation“</strong>.",
  modeCardSystemUi: "System Audio — Videos und App-Audio übersetzen",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Erfasst den Ton anderer Apps — nur den Ton, niemals Ihren Bildschirm. Unter iOS 26.4 wählen Sie SubLive in der Systemauswahl und tippen auf „Übertragung starten“; ab iOS 27 bestätigen Sie die Freigabe direkt im Systemdialog. Die genauen Schritte stehen in jeder Video-Anleitung unten.",
  modeCardMicUi: "Microphone — Gespräche um Sie herum übersetzen",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Hört über das Mikrofon Ihres iPhones bei Meetings und Gesprächen von Angesicht zu Angesicht zu. Kein System-Freigabedialog, keine zusätzliche Auswahl — einfach Mikrofonzugriff erlauben und loslegen.",

  // System Audio note-box.
  noteTitle: "Was System Audio kann — und was nicht, ganz offen",
  noteBullet1: "Es erfasst <strong>nur den Ton anderer Apps</strong>. Nichts auf Ihrem Bildschirm wird gespeichert oder übertragen.",
  noteBullet2: "Ein <strong>pausiertes Video erzeugt keine Untertitel</strong> — es gibt keinen Ton zu übersetzen.",
  noteBullet3: "<strong>Geschützte (DRM-)Inhalte können die Tonfreigabe blockieren</strong>, sodass manche Apps und Videos keine Untertitel liefern.",
  noteBullet4: "Die <strong>ausgewählte Ausgangssprache muss übereinstimmen</strong> mit dem, was tatsächlich gesprochen wird.",
  noteBullet5: "Das Sprachenpaar muss eines sein, das <strong>Apple unterstützt</strong> — wird ein Paar nicht unterstützt, kann diese Kombination nicht laufen.",

  // Guides section.
  guidesKicker: "Anleitungen",
  guidesTitle: "Anleitungen für<br/>die echte Nutzung",
  guidesSub: "Weverse, TikTok und YouTube nutzen alle denselben allgemeinen System-Audio-Ablauf — SubLive hat keine eigene Integration für eine dieser Apps. Die anderen Anleitungen behandeln den Microphone-Modus, die Offline-Nutzung, Untertitel-Styling, den Verlauf, die Fehlerbehebung und den Unterschied zwischen iOS 26.4 und iOS 27.",
  filterAll: "Alle Anleitungen",
  filterVideo: "Video & LIVE",
  filterEveryday: "Gespräch & offline",
  filterCustomise: "Anpassen & Verlauf",
  filterHelp: "Hilfe",
  showMore: "Mehr Anleitungen anzeigen",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "{shown} von {total} Anleitungen angezeigt",
  guideCountEmpty: "In dieser Kategorie gibt es noch keine Anleitungen.",
  newBadge: "Neu",
  readGuide: "Anleitung lesen →",

  // Pricing section.
  pricingKicker: "Sprachen, Testphase & Preise",
  pricingTitle: "Was die Zahlen<br/>wirklich bedeuten",
  langPanelTitle: "Sprachen, genau gesagt",
  langPanelText: "„20 Sprachen“ ist die Liste der Oberflächensprachen der App — nicht die Anzahl der Übersetzungen. Spracherkennung und Übersetzung haben eigene Zahlen:",
  fact1Value: "11",
  fact1Label: "fest hinterlegte Ausgangssprachen für die Erkennung (Apple zeigt Ihnen in der App eventuell weitere Sprachen an)",
  fact2Value: "21",
  fact2Label: "Zielsprachen, in die Sie übersetzen können",
  fact3Value: "20",
  fact3Label: "Sprachen für die eigene Oberfläche der App",
  recogLine: "Erkannte Ausgangssprachen: Chinesisch (zh_CN), Englisch US (en_US), Englisch UK (en_GB), Japanisch (ja_JP), Koreanisch (ko_KR), Französisch (fr_FR), Deutsch (de_DE), Spanisch (es_ES), Italienisch (it_IT), Portugiesisch Brasilien (pt_BR), Hindi (hi_IN).",
  langCheck1: "Die gewählte Ausgangssprache muss mit dem Gesprochenen übereinstimmen",
  langCheck2: "Sprachenpaare müssen von Apple unterstützt werden",
  langCheck3: "Laden Sie vor dem Start die Spracherkennungsressourcen und das Paket für Ihr Paar herunter",
  tryPanelTitle: "SubLive Pro ausprobieren",
  tryPanelText: "Erfordert iOS 26.4 oder neuer. Tippen Sie auf der Bezahlseite auf <strong>„3-tägige kostenlose Testphase starten“</strong>, um zu beginnen, oder auf <strong>„Unlock SubLive Pro“</strong>, um zu abonnieren.",
  tryCheck1: "<strong>3-tägige kostenlose Testphase</strong> von SubLive Pro — danach <strong>$2.99/month</strong> oder <strong>$24.99/year</strong>",
  tryCheck2: "Kostenloses Kontingent: <strong>insgesamt 10 Minuten</strong> zum Start, danach <strong>5 Minuten pro Tag</strong>",
  tryCheck3: "Die täglichen 5 Minuten <strong>werden jeden Tag zurückgesetzt und nie angesammelt</strong> — ungenutzte Minuten verfallen",
  tryCheck4: "Für Nutzer ohne Pro erscheint die Bezahlseite <strong>bei jedem Kaltstart und wenn die App wieder in den Vordergrund kommt</strong> erneut",
  tryCheck5: "Jederzeit in den Abonnement-Einstellungen Ihres iPhones kündbar",
  searchHint: "Suchen Sie im App Store nach „SubLive - Live Video Subtitles“ • sublive.ldtiger.com",

  // Offline note-box.
  deviceTitle: "So läuft die Übersetzung — mit den ehrlichen Details",
  deviceBullet1: "Apples Spracherkennung und Übersetzung laufen <strong>direkt auf Ihrem iPhone</strong> — aber erst, nachdem die Sprach- und Übersetzungsressourcen für die erste Nutzung heruntergeladen wurden, und <strong>dieser erste Download braucht Internet</strong>.",
  deviceBullet2: "System Audio ist <strong>nur Ton</strong>: SubLive speichert oder überträgt niemals Ihren Bildschirm.",

  // Guide page.
  guideBack: "← Alle Anleitungen",
  guideCtaTitle: "Probieren Sie es beim nächsten Live aus",
  guideCtaText: "3-tägige kostenlose Testphase starten • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Weiterlesen",
};

export type Dict = typeof dict;

export default dict;
