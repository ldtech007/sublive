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
// demoPrevSrc, demoPrevTgt) — shown under the English demo video and on the
// preview card, and wired into HomePage.astro. The two preview-card slogans
// (demoPrevSrc / demoPrevTgt) are fixed exactly as in the original app
// screenshot — top line English ("A little closer to the world.") and
// bottom line Chinese ("听见世界，理解彼此。") — and are never localized.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Live Video Subtitles",
  defaultDescription: "Live-Untertitel und Übersetzung in Echtzeit für jedes Video und jede Sprache. Das Bild-in-Bild-Fenster übersetzt weiter, auch in anderen Apps.",

  // Header nav + footer.
  navLogoAlt: "SubLive-App-Symbol",
  navGuides: "Anleitungen",
  navHow: "So funktioniert's",
  navPricing: "Preise",
  navGetApp: "App laden",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerDownload: "Im App Store laden",
  footerPrivacy: "Datenschutz",
  footerTerms: "Nutzungsbedingungen",
  footerMoreApps: "Weitere Apps",
  footerAppTmirror: "TMirror — iPhone auf den Tesla-Bildschirm spiegeln",
  footerAppSnapid: "SnapID — Pass- & Ausweisfotos",
  footerAppShrinkkit: "ShrinkKit — Videos auf dem iPhone komprimieren",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhone in jeden Browser spiegeln",
  footerAppFinderx: "FinderX — neue Datei per Rechtsklick im Mac Finder",
  footerAppStudFinder: "Stud Finder — Ständer & Metall in Wänden finden",
  footerAppTools: "Untertitel-Tools — SRT/VTT/ASS-Untertitel konvertieren & zusammenführen",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "SubLive im App Store laden",
  ctaDownloadSmall: "Laden im",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "SubLive-App-Symbol — Verlauf von Blau zu Violett mit weißer Wellenform und Mikrofon",
  heroPill: "LIVE • PiP-Untertitel für iPhone",
  heroTitle: "SubLive — Live-Untertitel für jedes Video auf dem iPhone",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Live-Untertitel für jedes Video und jede Sprache – in Echtzeit in Ihre Sprache übersetzt. Im On-Device-Modus laufen Erkennung und Übersetzung auf Ihrem iPhone, nichts wird hochgeladen. Das schwebende Bild-in-Bild-Fenster übersetzt weiter, auch wenn Sie zu anderen Apps wechseln!",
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
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // Stats strip.

  // How it works.
  howKicker: "So funktioniert's",
  howTitle: "Einmal einrichten. Dann auf Play drücken.",
  howSub: "Bevor „Start Translation“ aktiviert wird, braucht SubLive die Sprach- und Übersetzungsressourcen von Apple auf Ihrem iPhone. Laden Sie beides zuerst herunter — für den ersten Download brauchen Sie Internet, danach funktioniert es offline.",
  step1Title: "Download Speech",
  step1Text: "Tippen Sie in SubLive auf <strong>„Download Speech“</strong> und warten Sie, bis <strong>„Speech Ready“</strong> angezeigt wird. Damit werden Apples Spracherkennungsressourcen für Ihre Ausgangssprache installiert.",
  step2Title: "Download Pack",
  step2Text: "Tippen Sie auf <strong>„Download Pack“</strong> (Check Pack) für Ihr Sprachenpaar und warten Sie auf <strong>„Pack Ready“</strong>. Das ist Apples Übersetzungssprachpaket — Start bleibt deaktiviert, bis es bereit ist.",
  step3Title: "Start Translation",
  step3Text: "Wählen Sie unten einen Modus, wählen Sie Ihre Sprachen und tippen Sie auf <strong>„Start Translation“</strong>. Die Untertitel erscheinen im schwebenden <strong>„PiP“</strong>-Fenster unter <strong>„Live Translation“</strong>.",
  resultTitle: "So sieht es in Aktion aus",
  resultPickerCaption: "Wähle SubLive im Systemmenü – keine weitere Einrichtung nötig.",
  resultLiveCaption: "Untertitel erscheinen live – in der App und im Bild-im-Bild-Fenster.",
  modeCardSystemUi: "System Audio — Videos und App-Audio übersetzen",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Erfasst den Ton anderer Apps — nur den Ton, niemals Ihren Bildschirm. Wählen Sie SubLive in der Systemauswahl und tippen Sie auf „Übertragung starten“, dann warten Sie den Countdown ab. Die genauen Schritte stehen in jeder Video-Anleitung unten.",
  modeCardMicUi: "Microphone — Gespräche um Sie herum übersetzen",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Hört über das Mikrofon Ihres iPhones bei Meetings und Gesprächen von Angesicht zu Angesicht zu. Kein System-Freigabedialog, keine zusätzliche Auswahl — einfach Mikrofonzugriff erlauben und loslegen.",
  modeCardScreenUi: "Bildschirmübersetzung — Manga-Modus",
  modeCardScreenTitle: "Bildschirmübersetzung",
  modeCardScreenText: "Neu in v1.6: Der Manga-Modus der Bildschirmübersetzung liest vertikalen japanischen Text, sodass Sie unübersetzte Manga Seite für Seite lesen können. Auch Text in Spielen und fremdsprachigen Apps wird übersetzt.",

  // System Audio note-box.
  noteTitle: "Was System Audio kann — und was nicht",
  noteBullet1: "Es erfasst <strong>nur den Ton anderer Apps</strong>. Nichts auf Ihrem Bildschirm wird gespeichert oder übertragen.",
  noteBullet2: "Ein <strong>pausiertes Video erzeugt keine Untertitel</strong> — es gibt keinen Ton zu übersetzen.",
  noteBullet3: "<strong>Geschützte (DRM-)Inhalte können die Tonfreigabe blockieren</strong>, sodass manche Apps und Videos keine Untertitel liefern.",
  noteBullet4: "Die <strong>ausgewählte Ausgangssprache muss übereinstimmen</strong> mit dem, was tatsächlich gesprochen wird.",
  noteBullet5: "Das Sprachenpaar muss eines sein, das <strong>Apple unterstützt</strong> — wird ein Paar nicht unterstützt, kann diese Kombination nicht laufen.",

  // Guides section.
  guidesKicker: "Anleitungen",
  guidesTitle: "Anleitungen für die echte Nutzung",
  guidesSub: "Weverse, TikTok und YouTube nutzen alle denselben allgemeinen System-Audio-Ablauf — SubLive hat keine eigene Integration für eine dieser Apps. Die anderen Anleitungen behandeln den Microphone-Modus, die Offline-Nutzung, Untertitel-Styling, den Verlauf und die Fehlerbehebung.",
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
  pricingTitle: "Was die Zahlen wirklich bedeuten",
  langPanelTitle: "Sprachen, genau gesagt",
  langPanelText: "„20 Sprachen“ ist die Liste der Oberflächensprachen der App — nicht die Anzahl der Übersetzungen. Spracherkennung und Übersetzung haben eigene Zahlen:",
  fact1Value: "11",
  fact1Label: "Ausgangssprachen für die Erkennung",
  fact2Value: "21",
  fact2Label: "Zielsprachen, in die Sie übersetzen können",
  fact3Value: "20",
  fact3Label: "Sprachen für die eigene Oberfläche der App",
  recogLine: "Erkannte Ausgangssprachen: Chinesisch, Englisch US, Englisch UK, Japanisch, Koreanisch, Französisch, Deutsch, Spanisch, Italienisch, Portugiesisch Brasilien, Hindi.",
  langCheck1: "Die gewählte Ausgangssprache muss mit dem Gesprochenen übereinstimmen",
  langCheck2: "Sprachenpaare müssen von Apple unterstützt werden",
  langCheck3: "Laden Sie vor dem Start die Spracherkennungsressourcen und das Paket für Ihr Paar herunter",
  tryPanelTitle: "SubLive Pro ausprobieren",
  tryPanelText: "Erfordert iOS 26.4 oder neuer. Tippen Sie auf der Bezahlseite auf <strong>„3-tägige kostenlose Testphase starten“</strong>, um zu beginnen, oder auf <strong>„Unlock SubLive Pro“</strong>, um zu abonnieren.",
  tryCheck1: "<strong>3-tägige kostenlose Testphase</strong> von SubLive Pro — danach <span style='white-space:nowrap'><strong>$2.99/month</strong> oder <strong>$24.99/year</strong></span>",
  tryCheck2: "Kostenloses Kontingent: <strong>insgesamt 10 Minuten</strong> zum Start, danach <strong>5 Minuten pro Tag</strong>",
  tryCheck3: "Ungenutzte Minuten <strong>verfallen</strong> — sie werden nicht auf den nächsten Tag übertragen",
  tryCheck5: "Jederzeit in den Abonnement-Einstellungen Ihres iPhones kündbar",
  searchHint: "Suchen Sie im App Store nach „SubLive - Live Video Subtitles“ • sublive.ldtiger.com",

  // Offline note-box.

  // Guide page.
  guideBack: "← Alle Anleitungen",
  wechatTipTitle: "Zum Laden in Safari öffnen",
  wechatTipText: "WeChat kann den App Store nicht öffnen. Tippe oben rechts auf ···, wähle „In Safari öffnen“ und tippe dann auf Laden.",
  wechatTipClose: "Verstanden",
  guideCtaTitle: "Probieren Sie es beim nächsten Live aus",
  subscribeTitle: "One subtitle tip a week",
  subscribeText: "One email a week: one small idea that makes foreign shows easier to enjoy — which drama is worth the subtitles, how to follow a Weverse live, and iPhone subtitle tricks. No ads. Unsubscribe anytime.",
  subscribeEmailPlaceholder: "Your email address",
  subscribeButton: "Subscribe free",
  guideCtaText: "3-tägige kostenlose Testphase starten • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Weiterlesen",

  // Homepage FAQ.
  faqTitle: "Häufige Fragen",
  faqQ1: "Wie viel kann ich kostenlos nutzen?",
  faqA1: "Du bekommst insgesamt 10 Minuten gratis. Danach sind es 5 Minuten gratis pro Tag — ungenutzte Minuten verfallen und werden nicht auf den nächsten Tag übertragen.",
  faqQ2: "Wie funktioniert die kostenlose Testphase?",
  faqA2: "SubLive Pro startet mit einer kostenlosen 3-Tage-Testphase. Danach kostet es $2.99 pro Monat oder $24.99 pro Jahr. Du kannst jederzeit in den Abo-Einstellungen deines iPhones kündigen.",
  faqQ3: "Wird mein Audio hochgeladen?",
  faqA3: "Nein. Spracherkennung und Übersetzung laufen komplett auf deinem iPhone — dein Audio verlässt das Gerät nie. System Audio nimmt nur den Ton anderer Apps auf; dein Bildschirm wird weder gespeichert noch versendet. Seit v1.5 kannst du zwischen Apple Speech und der On-Device-Qwen-Engine wechseln. Einzige Ausnahme: Pro-Nutzer mit eigenem Soniox-API-Key senden in diesem Cloud-Modus Audio an Soniox.",
  faqQ4: "Welche Sprachen werden unterstützt?",
  faqA4: "Sprache wird in 11 Sprachen erkannt, übersetzt werden kann in 21 Sprachen. Die Oberfläche der App gibt es in 20 Sprachen.",
  faqQ5: "Welches iPhone bzw. welche iOS-Version brauche ich?",
  faqA5: "SubLive braucht iOS 26.4 oder neuer.",
  faqQ6: "Kann ich es für Zoom-Meetings oder Kurzdramen nutzen?",
  faqA6: "Ja. Der System-Audio-Modus funktioniert mit Zoom, Teams, Google Meet und anderen Meeting-Apps sowie mit Kurzdramen und Videos aus anderen Apps. Für ein Gespräch von Angesicht zu Angesicht im selben Raum nimmst du den Microphone-Modus.",
  faqQ7: "Kann es Manga übersetzen?",
  faqA7: "Ja. Seit v1.6 hat die Bildschirmübersetzung einen Manga-Modus mit Unterstützung für vertikalen japanischen Text — praktisch für Manga ohne Übersetzung.",
};

export type Dict = typeof dict;

export default dict;
