// English strings for the SubLive content site (the source language).
//
// Every user-visible string from src/pages/index.astro, src/layouts/Layout.astro
// and src/pages/guides/[slug].astro lives here, keyed by short stable names.
// Translators copy this file to src/i18n/<lang>.ts and translate the VALUES
// only — same keys, same structure. See I18N_KEYS.md for the rules.
//
// Strings containing inline <strong> / <br/> markup are stored as HTML and
// rendered with set:html — keep the tags, translate the text around them.
// Product / app terms and prices must stay EXACTLY as-is in every language:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation", "Start 3-Day Free Trial",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.
//
// NOT in this dict (deliberately): the demo's PiP subtitle lines
// (EN_LONG / ZH_LONG / EN_LINE2 / ZH_LINE2 / ES_LINE2). Those are demo
// subtitle content, not UI strings, and stay hardcoded in the demo script
// in HomePage.astro. The four demo* keys below mirror those hardcoded
// lines exactly, so the English demo is unchanged — except the two
// preview-card slogans (demoPrevSrc / demoPrevTgt), which are fixed
// exactly as in the original app screenshot — top line English
// ("A little closer to the world.") and bottom line Chinese
// ("听见世界，理解彼此。") — and are never localized: every language
// shows the same two lines.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Live Video Subtitles",
  defaultDescription: "Live subtitles for any video or speech, translated into your language — on-device, nothing uploaded. Floating PiP keeps translating in other apps.",

  // Header nav + footer.
  navLogoAlt: "SubLive app icon",
  navGuides: "Guides",
  navHow: "How it works",
  navPricing: "Pricing",
  navGetApp: "Get the app",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerDownload: "Download on the App Store",
  footerPrivacy: "Privacy Policy",
  footerTerms: "Terms of Service",
  footerMoreApps: "More apps",
  footerAppTmirror: "TMirror — mirror your iPhone to the Tesla screen",
  footerAppSnapid: "SnapID — passport & ID photos",
  footerAppShrinkkit: "ShrinkKit — compress videos on iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — mirror iPhone to any browser",
  footerAppFinderx: "FinderX — right-click new file on Mac Finder",
  footerAppStudFinder: "Stud Finder — find studs & metal in walls",
  footerAppTools: "Subtitle tools — convert & merge SRT/VTT/ASS subtitles",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Download SubLive on the App Store",
  ctaDownloadSmall: "Download on the",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "SubLive app icon — blue-to-purple gradient with a white waveform and microphone",
  heroPill: "LIVE • PiP subtitles for iPhone",
  heroTitle: "SubLive — live subtitles for any video on iPhone",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "Live subtitles for any video or speech, translated into your language in real time — in on-device mode, recognition and translation both run on your iPhone and nothing is uploaded. The floating Picture-in-Picture window keeps translating even when you switch to other apps.",
  heroCtaGuides: "See the guides ↓",
  heroMetaTrial: "3-day free trial",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "Floating PiP window",
  heroMetaOnDevice: "Runs on your iPhone",
  audioNoteBefore: "In System Audio mode, SubLive captures ",
  audioNoteStrong: "any app's audio",
  audioNoteAfter: " — audio only. It never saves or transmits your screen visuals. Paused video produces no subtitles, and protected (DRM) content may block audio sharing.",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  // The four demo* keys mirror those hardcoded lines exactly.
  demoSubLong: "把语音识别和翻译完全放在手机本地运行 不仅离线也能照常使用，而且音频数据完全不会上传到云端服务器，真正做到零延迟。",
  demoSubLine2: "此功能可让您实时理解任何视频。",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",
  demoAriaLabel: "SubLive demo recreated from the App Store preview screenshots",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time Speech & Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #OnDevice #Tech",
  demoPrevHead: "Subtitles follow audio",
  demoPrevPill: "Preview",
  demoPrevCap: "Mic audio; subtitles appear in-app & PiP",
  demoSrcHead: "Audio Source",
  demoSrcGuide: "System Audio Guide",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "Translate video and app audio",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "Translate conversations around you",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "Get close to the speaker to see live translation",
  demoStart: "Start Translation",
  demoPause: "❚❚ Pause demo",
  demoPlay: "▶ Play demo",
  demoCaptionNote: "Recreated from SubLive's App Store preview screenshots: a developer keynote plays, bilingual subtitles appear in the floating PiP window, and the window drags to the top of the video — staying on screen over any app.",

  // Stats strip.

  // How it works.
  howKicker: "How it works",
  howTitle: "Set up once. Then press play.",
  howSub: "Before “Start Translation” is enabled, SubLive needs the speech and translation resources on your iPhone. Complete both downloads first — they need internet the first time, then work offline.",
  step1Title: "Download Speech",
  step1Text: "Tap <strong>“Download Speech”</strong> in SubLive and wait until it shows <strong>“Speech Ready”</strong>. This installs the speech-recognition resources for your source language.",
  step2Title: "Download Pack",
  step2Text: "Tap <strong>“Download Pack”</strong> (Check Pack) for your language pair and wait for <strong>“Pack Ready”</strong>. This is the language pack for your pair — Start stays disabled until it's ready.",
  step3Title: "Start Translation",
  step3Text: "Pick a mode below, choose your languages, and tap <strong>“Start Translation”</strong>. Subtitles appear in the floating <strong>“PiP”</strong> window under <strong>“Live Translation”</strong>.",
  resultTitle: "See it in action",
  resultPickerCaption: "Pick SubLive in the system menu — no extra setup.",
  resultLiveCaption: "Subtitles appear live, in-app and in Picture in Picture.",
  modeCardSystemUi: "System Audio — Translate video and app audio",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "Captures audio from other apps — audio only, never your screen visuals. Pick SubLive in the system picker, then tap Start Broadcast and wait for the countdown. The exact steps are in every video guide below.",
  modeCardMicUi: "Microphone — Translate conversations around you",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "Listens through your iPhone's microphone for meetings and face-to-face conversation. No system share dialog — just allow microphone access and start.",
  modeCardScreenUi: "Screen Translation — Manga Mode",
  modeCardScreenTitle: "Screen Translation",
  modeCardScreenText: "New in v1.6: Manga Mode in Screen Translation reads vertical Japanese text, so you can follow raw, untranslated manga page by page. It also handles on-screen text in games and foreign apps.",

  // System Audio note-box.
  noteTitle: "What System Audio can and can't do",
  noteBullet1: "It captures <strong>other apps' audio only</strong>. Nothing on your screen is saved or transmitted.",
  noteBullet2: "A <strong>paused video produces no subtitles</strong> — there's no audio to translate.",
  noteBullet3: "<strong>Protected (DRM) content may block audio sharing</strong>, so some apps and videos won't produce subtitles.",
  noteBullet4: "The <strong>source language you select must match</strong> what's actually being spoken.",
  noteBullet5: "The language pair must be one <strong>Apple supports</strong> — if a pair isn't supported, that combination can't run.",

  // Guides section.
  guidesKicker: "How-to guides",
  guidesTitle: "Guides for how you actually use it",
  guidesSub: "Weverse, TikTok and YouTube all use the same generic System Audio flow — SubLive has no per-app integration with any of them. The other guides cover Microphone mode, offline use, subtitle styling, history, and troubleshooting.",
  filterAll: "All guides",
  filterVideo: "Video & LIVE",
  filterEveryday: "Conversation & offline",
  filterCustomise: "Customise & history",
  filterHelp: "Help",
  showMore: "Show more guides",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "Showing {shown} of {total} guides",
  guideCountEmpty: "No guides in this category yet.",
  newBadge: "New",
  readGuide: "Read the guide →",

  // Pricing section.
  pricingKicker: "Languages, trial & pricing",
  pricingTitle: "What the numbers actually mean",
  langPanelTitle: "Languages, stated precisely",
  langPanelText: "“20 languages” is the app's interface language list — not the translation count. Speech recognition and translation have their own numbers:",
  fact1Value: "11",
  fact1Label: "source languages for recognition",
  fact2Value: "21",
  fact2Label: "target languages you can translate into",
  fact3Value: "20",
  fact3Label: "languages for the app's own interface",
  recogLine: "Recognised source languages: Chinese, English (US), English (UK), Japanese, Korean, French, German, Spanish, Italian, Portuguese (Brazil), Hindi.",
  langCheck1: "The source language you pick must match the speech",
  langCheck2: "Language pairs must be supported by Apple",
  langCheck3: "Download the speech resources and pack for your pair before starting",
  tryPanelTitle: "Try SubLive Pro",
  tryPanelText: "Requires iOS 26.4 or later. Tap <strong>“Start 3-Day Free Trial”</strong> on the paywall to begin, or <strong>“Unlock SubLive Pro”</strong> to subscribe.",
  tryCheck1: "<strong>3-day free trial</strong> of SubLive Pro — then <span style='white-space:nowrap'><strong>$2.99/month</strong> or <strong>$24.99/year</strong></span>",
  tryCheck2: "Free allowance: <strong>10 minutes total</strong> to start, then <strong>5 minutes per day</strong>",
  tryCheck3: "Unused minutes <strong>don't carry over</strong> to the next day",
  tryCheck5: "Cancel anytime in your iPhone's subscription settings",
  searchHint: "Search “SubLive - Live Video Subtitles” on the App Store • sublive.ldtiger.com",

  // Device note-box.

  // Guide page.
  guideBack: "← All guides",
  wechatTipTitle: "Open in Safari to download",
  wechatTipText: "WeChat can't open the App Store. Tap ··· at the top right, then “Open in Safari”, then tap Download.",
  wechatTipClose: "Got it",
  guideCtaTitle: "Try it on the next live",
  subscribeTitle: "One subtitle tip a week",
  subscribeText: "One email a week: one small idea that makes foreign shows easier to enjoy — which drama is worth the subtitles, how to follow a Weverse live, and iPhone subtitle tricks. No ads. Unsubscribe anytime.",
  subscribeEmailPlaceholder: "Your email address",
  subscribeButton: "Subscribe free",
  guideCtaText: "Start 3-Day Free Trial • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "Keep reading",

  // Homepage FAQ.
  faqTitle: "Frequently asked questions",
  faqQ1: "How much can I use for free?",
  faqA1: "You get 10 minutes free in total. After that, 5 minutes free every day — minutes you don't use don't carry over to the next day.",
  faqQ2: "How does the free trial work?",
  faqA2: "SubLive Pro starts with a 3-day free trial. After the trial it's $2.99/month or $24.99/year. You can cancel anytime in your iPhone's subscription settings.",
  faqQ3: "Does SubLive upload my audio?",
  faqA3: "No. Speech recognition and translation run entirely on your phone — your audio never leaves your device. System Audio only captures the sound of other apps; your screen is never saved or sent anywhere. Since v1.5 you can switch between Apple Speech and the on-device Qwen engine. The only exception: Pro users who add their own Soniox API key send audio to Soniox in that cloud mode.",
  faqQ4: "Which languages does it support?",
  faqA4: "It recognises speech in 11 languages and can translate into 21. The app's own interface is available in 20 languages.",
  faqQ5: "Which iPhone or iOS version do I need?",
  faqA5: "SubLive requires iOS 26.4 or later.",
  faqQ6: "Can I use it for Zoom meetings or short dramas?",
  faqA6: "Yes. System Audio mode works with Zoom, Teams, Google Meet and other meeting apps, as well as short dramas and videos in other apps. For a face-to-face conversation in the same room, use Microphone mode instead.",
  faqQ7: "Can it translate manga?",
  faqA7: "Yes. Since v1.6, Screen Translation has a Manga Mode that supports vertical Japanese text — handy for raw manga that has no translation yet.",
};

export type Dict = typeof dict;

export default dict;
