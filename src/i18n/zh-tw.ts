// Traditional Chinese (Taiwan / Hong Kong usage) strings for the SubLive content site.
//
// Translated from src/i18n/en.ts — same keys, same structure, VALUES only.
// Product / app terms, prices, numbers and inline <strong> / <br/> tags stay
// exactly as in English. See I18N_KEYS.md for the rules.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "SubLive - Live Video Subtitles",
  defaultDescription: "任何影片或語音，即時字幕與翻譯。浮動子母畫面（PiP）視窗讓你切換到其他 App 時仍持續翻譯！",

  // Header nav + footer.
  navLogoAlt: "SubLive App 圖示",
  navGuides: "指南",
  navHow: "使用方式",
  navPricing: "價格",
  navGetApp: "下載 App",
  footerTagline: "SubLive - Live Video Subtitles • PiP 音訊與語音翻譯 • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 11 種來源語言 → 21 種目標語言 • 3 天免費試用 • $2.99/month • $24.99/year",
  footerDownload: "在 App Store 下載",

  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "在 App Store 下載 SubLive",
  ctaDownloadSmall: "在以下平台下載",
  ctaDownloadStrong: "App Store",

  // Hero.
  heroIconAlt: "SubLive App 圖示——藍紫漸層，白色聲波與麥克風",
  heroPill: "LIVE • iPhone 浮動 PiP 字幕",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store：「SubLive - Live Video Subtitles」• PiP 音訊與語音翻譯",
  heroLead: "任何影片或語音，即時字幕與翻譯。浮動子母畫面（PiP）視窗讓你切換到其他 App 時仍持續翻譯！",
  heroCtaGuides: "查看指南 ↓",
  heroMetaTrial: "3 天免費試用",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "浮動 PiP 視窗",
  heroMetaOnDevice: "手機上直接翻譯",
  audioNoteBefore: "使用 System Audio 模式時，SubLive 會擷取",
  audioNoteStrong: "任何 App 的音訊",
  audioNoteAfter: "——僅限音訊，絕不會儲存或傳送你的畫面。影片暫停時不會產生字幕，受保護（DRM）的內容可能會阻擋音訊分享。",

  // Phone demo (labels only — subtitle lines stay hardcoded in the demo script).
  demoAriaLabel: "SubLive 示範，根據 App Store 預覽截圖重現",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "開發者主題演講：即時語音翻譯",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
  demoPrevHead: "字幕跟著聲音走",
  demoPrevPill: "預覽",
  demoPrevCap: "麥克風音訊；字幕同時出現在 App 內與 PiP 視窗",
  demoSrcHead: "音訊來源",
  demoSrcGuide: "System Audio 指南",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "翻譯影片與 App 音訊",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "翻譯身邊的對話",
  // App UI language names — keep EXACTLY as-is, do not translate.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "靠近講者，即可看到即時翻譯",
  demoStart: "Start Translation",
  demoPause: "❚❚ 暫停示範",
  demoPlay: "▶ 播放示範",
  demoCaptionNote: "根據 SubLive 的 App Store 預覽截圖重現：開發者主題演講播放中，雙語字幕出現在浮動 PiP 視窗，視窗可拖到影片上方——在任何 App 上方都能停留。",
  // Demo subtitle lines (Traditional Chinese subtitles shown under the demo video).
  demoSubLong: "語音辨識和翻譯都在你的手機上完成——離線也能用，音訊絕不會離開你的裝置。",
  demoSubLine2: "有了它，任何影片都能即時聽懂。",
  demoPrevSrc: "離世界，再近一點。",
  demoPrevTgt: "聽見世界,理解彼此。",

  // Stats strip.
  stat1Value: "11 → 21",
  stat1Label: "可辨識的來源語言 → 可翻譯的目標語言",
  stat2Value: "3 天",
  stat2Label: "SubLive Pro 免費試用",
  stat3Value: "10 分鐘，之後每天 5 分鐘",
  stat3Label: "免費額度——每天重設，絕不累積",
  stat4Value: "iOS 26.4+",
  stat4Label: "iOS 26.4 多一個選擇步驟 • iOS 27+ 更直接",

  // How it works.
  howKicker: "使用方式",
  howTitle: "設定一次。<br/>之後按播放就好。",
  howSub: "在「Start Translation」啟用之前，SubLive 需要先在你的 iPhone 上下載好語音與翻譯資源。請先完成兩項下載——第一次下載需要連網，之後就能離線使用。",
  step1Title: "Download Speech",
  step1Text: "在 SubLive 點按<strong>「Download Speech」</strong>，等它顯示<strong>「Speech Ready」</strong>。這會安裝針對你的來源語言的語音辨識資源。",
  step2Title: "Download Pack",
  step2Text: "針對你的語言組合點按<strong>「Download Pack」</strong>（Check Pack），等它顯示<strong>「Pack Ready」</strong>。這是翻譯語言包——在它就緒之前，開始按鈕會維持停用。",
  step3Title: "Start Translation",
  step3Text: "在下方選擇一種模式、選好語言，再點按<strong>「Start Translation」</strong>。字幕會出現在浮動<strong>「PiP」</strong>視窗的<strong>「Live Translation」</strong>下方。",
  modeCardSystemUi: "System Audio — 翻譯影片與 App 音訊",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "擷取其他 App 的音訊——僅限音訊，絕不會擷取你的畫面。iOS 26.4 開始時要在系統選單中選擇 SubLive，再點「開始直播」；iOS 27+ 則在系統選單中選擇 SubLive 就好。確切步驟請見下方的每篇影片指南。",
  modeCardMicUi: "Microphone — 翻譯身邊的對話",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "透過 iPhone 麥克風收聽會議與面對面對話。沒有系統分享對話框——只要允許麥克風存取就能開始。",

  // System Audio note-box.
  noteTitle: "System Audio 做得到什麼、做不到什麼——說清楚",
  noteBullet1: "它只擷取<strong>其他 App 的音訊</strong>，畫面上的任何內容都不會被儲存或傳送。",
  noteBullet2: "<strong>暫停的影片不會產生字幕</strong>——沒有音訊就沒東西可翻譯。",
  noteBullet3: "<strong>受保護（DRM）的內容可能會阻擋音訊分享</strong>，因此部分 App 與影片不會產生字幕。",
  noteBullet4: "你選的<strong>來源語言必須與實際說的語言相符</strong>。",
  noteBullet5: "語言組合必須是 <strong>Apple 支援的組合</strong>——不支援的組合就無法使用。",

  // Guides section.
  guidesKicker: "操作指南",
  guidesTitle: "真正用得上的<br/>使用指南",
  guidesSub: "Weverse、TikTok 與 YouTube 都使用同一套通用 System Audio 流程——SubLive 沒有針對其中任何一個 App 做專屬整合。其他指南涵蓋麥克風模式、離線使用、字幕樣式、翻譯紀錄、疑難排解，以及 iOS 26.4 與 iOS 27 的差異。",
  filterAll: "全部指南",
  filterVideo: "影片與直播",
  filterEveryday: "對話與離線",
  filterCustomise: "自訂與紀錄",
  filterHelp: "說明",
  showMore: "顯示更多指南",
  // {shown} / {total} are replaced at runtime by the guides script.
  guideCountTemplate: "共 {total} 篇指南，顯示 {shown} 篇",
  guideCountEmpty: "這個分類還沒有指南。",
  newBadge: "最新",
  readGuide: "閱讀指南 →",

  // Pricing section.
  pricingKicker: "語言、試用與價格",
  pricingTitle: "這些數字<br/>真正的意思",
  langPanelTitle: "語言，說得精確一點",
  langPanelText: "「20 種語言」指的是 App 的介面語言清單——不是翻譯數量。語音辨識與翻譯各有自己的數字：",
  fact1Value: "11",
  fact1Label: "語音辨識的來源語言",
  fact2Value: "21",
  fact2Label: "可以翻譯成的目標語言",
  fact3Value: "20",
  fact3Label: "App 本身介面的語言",
  recogLine: "可辨識的來源語言：中文（zh_CN）、美式英文（en_US）、英式英文（en_GB）、日文（ja_JP）、韓文（ko_KR）、法文（fr_FR）、德文（de_DE）、西班牙文（es_ES）、義大利文（it_IT）、巴西葡萄牙文（pt_BR）、印地文（hi_IN）。",
  langCheck1: "你選的來源語言必須與說話內容相符",
  langCheck2: "語言組合必須是 Apple 支援的組合",
  langCheck3: "開始前，先下載該語言組合的語音資源與語言包",
  tryPanelTitle: "試用 SubLive Pro",
  tryPanelText: "需要 iOS 26.4 或以上版本。點按付費牆上的 <strong>「開始 3 天免費試用」</strong>即可開始，或點按 <strong>「Unlock SubLive Pro」</strong>直接訂閱。",
  tryCheck1: "<strong>3 天免費試用</strong> SubLive Pro——之後 <strong>$2.99/month</strong> 或 <strong>$24.99/year</strong>",
  tryCheck2: "免費額度：先給 <strong>10 分鐘</strong>，之後<strong>每天 5 分鐘</strong>",
  tryCheck3: "每天 5 分鐘<strong>每天重設、絕不累積</strong>——沒用完的分數不會留到隔天",
  tryCheck4: "非 Pro 使用者每次冷啟動、以及 App 回到前景時，付費牆會<strong>再次出現</strong>",
  tryCheck5: "隨時可以在 iPhone 的訂閱設定中取消",
  searchHint: "在 App Store 搜尋「SubLive - Live Video Subtitles」• sublive.ldtiger.com",

  // Device note-box.
  deviceTitle: "都在手機上完成，老實說清楚",
  deviceBullet1: "語音辨識與翻譯都在你的手機上完成——但第一次使用的語音與翻譯資源必須先下載，而且<strong>第一次下載需要連網</strong>。",
  deviceBullet2: "System Audio 是<strong>僅限音訊</strong>：SubLive 絕不會儲存或傳送你的畫面。",

  // Guide page.
  guideBack: "← 全部指南",
  guideCtaTitle: "下一場直播就來試試",
  guideCtaText: "開始 3 天免費試用 • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "繼續閱讀",
};

export type Dict = typeof dict;

export default dict;
