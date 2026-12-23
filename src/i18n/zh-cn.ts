// SubLive 内容站简体中文（zh-CN）字符串，面向简体中文用户（含中国大陆）。
//
// 由 src/i18n/en.ts 翻译而来，只翻译 VALUES——键、结构、导出形式与英文版完全一致。
// 详见 I18N_KEYS.md 的翻译规则。
//
// 保持原样、不翻译：SubLive、PiP、System Audio、Microphone、"Download Speech"、
// "Speech Ready"、"Download Pack"、"Pack Ready"、"Start Translation"、
// "Start Translation"、"Unlock SubLive Pro"、"Live Translation"、App Store、
// iOS 26.4+、$2.99/month、$24.99/year，以及 <strong> / <br/> 标签和
// guideCountTemplate 里的 {shown} / {total} 占位符。
// 试用按钮不保留英文：一律译作「开始 3 天免费试用」。
// App 内语言选择器里显示的语言名（Mandarin (Simplified) 等）也保持英文原样。
//
// 注意：SubLive 已在中国大陆 App Store 上架（随译 SubLive），简体中文页的
// 下载链接指向中国区 App Store（见 src/lib/appStore.ts）。

export const dict = {
  // 页面默认值（页面未传标题时 Layout 回退到这里）。
  defaultTitle: "随译 SubLive - 实时视频字幕",
  defaultDescription: "任何视频或语音，都能实时出字幕、实时翻译。悬浮画中画窗口让你切换到其他 App 时也能继续翻译！",

  // 顶部导航 + 页脚。
  navLogoAlt: "SubLive App 图标",
  navGuides: "指南",
  navHow: "使用方法",
  navPricing: "价格",
  navGetApp: "下载 App",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerDownload: "在 App Store 下载",
  footerPrivacy: "隐私政策",
  footerTerms: "服务条款",
  footerMoreApps: "其他 App",
  footerAppTmirror: "TMirror — 把 iPhone 投到特斯拉屏幕",
  footerAppSnapid: "SnapID — 护照与证件照",
  footerAppShrinkkit: "ShrinkKit — 在 iPhone 上压缩视频",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — 把 iPhone 投到浏览器",
  footerAppFinderx: "FinderX — Mac Finder 右键新建文件",
  footerAppStudFinder: "Stud Finder — 找墙内的立柱与金属",
  footerAppTools: "字幕工具 — SRT/VTT/ASS 字幕转换与合并",

  // App Store 按钮（首屏、价格区、指南 CTA 共用这两项）。
  appStoreAria: "在 App Store 下载 SubLive",
  ctaDownloadSmall: "在 App Store",
  ctaDownloadStrong: "下载",

  // 首屏。
  heroIconAlt: "SubLive App 图标——蓝紫渐变，带白色声波条和麦克风",
  heroPill: "LIVE • iPhone 悬浮 PiP 字幕",
  heroTitle: "随译 SubLive — 为 iPhone 上的任何视频提供实时字幕",
  heroAppStoreName: "App Store：“SubLive - Live Video Subtitles”• PiP Audio & Speech Translator",
  heroLead: "任何视频或语音，都能实时出字幕，并实时翻译成你的语言——端侧模式下识别和翻译都在 iPhone 本地完成，不上传任何数据。悬浮画中画窗口让你切换到其他 App 时也能继续翻译！",
  heroCtaGuides: "查看指南 ↓",
  heroMetaTrial: "3 天免费试用",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "悬浮 PiP 窗口",
  heroMetaOnDevice: "翻译在手机上完成",
  audioNoteBefore: "在 System Audio 模式下，SubLive 会采集",
  audioNoteStrong: "任意 App 的音频",
  audioNoteAfter: "——仅音频，不会保存或传输你的画面。视频暂停时不会出字幕，受保护（DRM）内容可能会阻止音频共享。",

  // 手机演示（仅标签——字幕行仍硬编码在演示脚本里）。
  demoAriaLabel: "根据 App Store 预览截图还原的 SubLive 演示",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "开发者主题演讲：实时语音翻译演示",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#实时翻译 #字幕",
  demoPrevHead: "字幕跟着声音走",
  demoPrevPill: "预览",
  demoPrevCap: "麦克风音频；字幕同时出现在 App 内和 PiP 窗口",
  demoSrcHead: "音频来源",
  demoSrcGuide: "System Audio 指南",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "翻译视频和 App 音频",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "翻译身边的对话",
  // App 内语言名——保持英文原样，不翻译。
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "靠近说话的人，即可看到实时翻译",
  demoStart: "Start Translation",
  demoPause: "❚❚ 暂停演示",
  demoPlay: "▶ 播放演示",
  demoCaptionNote: "根据 SubLive 的 App Store 预览截图还原：开发者主题演讲正在播放，双语字幕出现在悬浮 PiP 窗口中，窗口可以拖到视频上方——切换到任何 App 都一直显示。",
  // 演示视频下方的简体中文字幕行（视频本身是英文原声）。
  demoSubLong: "语音识别和翻译都在你的手机上完成——离线也能用，你的声音不会离开手机。",
  demoSubLine2: "有了它，任何视频都能实时看懂。",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // 数据条。

  // 使用方法。
  howKicker: "使用方法",
  howTitle: "设置一次。之后按播放就行。",
  howSub: "在 “Start Translation” 可用之前，需要先下载好语音和翻译资源。请先完成下面两项下载——首次下载需要联网，之后离线也能用。",
  step1Title: "Download Speech",
  step1Text: "在 SubLive 里点 <strong>“Download Speech”</strong>，等它显示 <strong>“Speech Ready”</strong>。这一步会下载你源语言的语音识别资源。",
  step2Title: "Download Pack",
  step2Text: "点 <strong>“Download Pack”</strong>（Check Pack），为你的语言对下载语言包，等它显示 <strong>“Pack Ready”</strong>。这是你这个语言对的翻译语言包——没就绪之前，开始按钮一直是灰的。",
  step3Title: "Start Translation",
  step3Text: "在下面选一种模式，选好语言，再点 <strong>“Start Translation”</strong>。字幕会出现在悬浮 <strong>“PiP”</strong> 窗口里，位于 <strong>“Live Translation”</strong> 下方。",
  resultTitle: "实际用起来是这样",
  resultPickerCaption: "在系统菜单里选 SubLive，不用另外设置",
  resultLiveCaption: "字幕实时出现，在 App 里和悬浮窗口都能看到",
  modeCardSystemUi: "System Audio——翻译视频和 App 音频",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "采集其他 App 的音频——仅音频，绝不保存或传输你的画面。在系统菜单里选 SubLive，再点「开始直播」，等倒计时结束。具体步骤见下方每个视频指南。",
  modeCardMicUi: "Microphone——翻译身边的对话",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "通过 iPhone 麦克风收听会议和面对面交谈。不需要系统共享弹窗，也不用在系统菜单里选——允许麦克风权限后直接开始。",
  modeCardScreenUi: "看画面 — 漫画模式",
  modeCardScreenTitle: "看画面",
  modeCardScreenText: "v1.6 新增：看画面的漫画模式支持竖排日文，生肉漫画也能一页页跟着看。游戏和外语 App 里的画面文字同样能翻。",

  // System Audio 说明框。
  noteTitle: "System Audio 能做什么、不能做什么",
  noteBullet1: "它只采集<strong>其他 App 的音频</strong>。屏幕上的内容不会被保存或传输。",
  noteBullet2: "<strong>暂停的视频不会出字幕</strong>——没有音频，就没东西可翻译。",
  noteBullet3: "<strong>受保护（DRM）的内容可能会阻止音频共享</strong>，所以有些 App 和视频出不了字幕。",
  noteBullet4: "你选的<strong>源语言必须和实际说的语言一致</strong>。",
  noteBullet5: "语言对必须是 <strong>支持的组合</strong>——不支持的组合用不了。",

  // 指南区。
  guidesKicker: "使用指南",
  guidesTitle: "按你真实的使用场景写的指南",
  guidesSub: "Weverse、TikTok 和 YouTube 用的都是同一套通用 System Audio 流程——SubLive 没有针对其中任何一个 App 的专门集成。其他指南讲 Microphone 模式、离线使用、字幕样式、历史记录和故障排查。",
  filterAll: "全部指南",
  filterVideo: "视频与直播",
  filterEveryday: "对话与离线",
  filterCustomise: "自定义与历史记录",
  filterHelp: "帮助",
  showMore: "显示更多指南",
  // {shown} / {total} 由指南脚本在运行时替换。
  guideCountTemplate: "已显示 {shown} 篇，共 {total} 篇指南",
  guideCountEmpty: "这个分类下还没有指南。",
  newBadge: "最新",
  readGuide: "阅读指南 →",

  // 价格区。
  pricingKicker: "语言、试用与价格",
  pricingTitle: "这些数字到底是什么意思",
  langPanelTitle: "语言数量，说准确一点",
  langPanelText: "“20 种语言”指的是 App 的界面语言数量，不是翻译语种数。语音识别和翻译各有自己的数字：",
  fact1Value: "11",
  fact1Label: "内置的识别源语言",
  fact2Value: "21",
  fact2Label: "可以翻译成的目标语言",
  fact3Value: "20",
  fact3Label: "App 自身界面的语言",
  recogLine: "可识别的源语言：中文、美式英语、英式英语、日语、韩语、法语、德语、西班牙语、意大利语、巴西葡萄牙语、印地语。",
  langCheck1: "你选的源语言必须和实际说的语言一致",
  langCheck2: "语言对必须是支持的组合",
  langCheck3: "开始之前，先为你的语言对下载好语音资源和语言包",
  tryPanelTitle: "试用 SubLive Pro",
  tryPanelText: "需要 iOS 26.4 或更高版本。在付费墙上点 <strong>「开始 3 天免费试用」</strong>开始试用，或点 <strong>“Unlock SubLive Pro”</strong> 直接订阅。",
  tryCheck1: "<strong>3 天免费试用</strong>：SubLive Pro 免费试用 3 天，之后 <span style='white-space:nowrap'><strong>$2.99/month</strong> 或 <strong>$24.99/year</strong></span>",
  tryCheck2: "免费额度：先给 <strong>10 分钟</strong>，之后<strong>每天 5 分钟</strong>",
  tryCheck3: "没用完的分钟<strong>不会留到第二天</strong>",
  tryCheck5: "随时可以在 iPhone 的订阅设置里取消",
  searchHint: "在 App Store 搜索 “随译 SubLive” • sublive.ldtiger.com",

  // 在手机上运行的说明框。

  // 指南页。
  guideBack: "← 所有指南",
  wechatTipTitle: "请在 Safari 中打开下载",
  wechatTipText: "微信里打不开 App Store。点右上角 ···，选“在 Safari 中打开”，再点下载。",
  wechatTipClose: "知道了",
  guideCtaTitle: "下一场直播就试试",
  subscribeTitle: "每周一个追剧小技巧",
  subscribeText: "每周一封，讲一个让外剧更好看的小办法：哪部剧值得开字幕、Weverse 直播怎么跟、iPhone 字幕小技巧。不发广告，随时退订。",
  subscribeEmailPlaceholder: "你的邮箱地址",
  subscribeButton: "免费订阅",
  guideCtaText: "开始 3 天免费试用 • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "继续阅读",

  // Homepage FAQ.
  faqTitle: "常见问题",
  faqQ1: "免费能用多久？",
  faqA1: "一开始总共有 10 分钟免费，之后每天有 5 分钟免费，没用完的分钟数不会累积到第二天。",
  faqQ2: "免费试用是怎么算的？",
  faqA2: "SubLive Pro 一开始有 3 天免费试用，试用结束后是每月 $2.99 或每年 $24.99，随时都可以在 iPhone 的订阅设置里取消。",
  faqQ3: "SubLive 会上传我的声音吗？",
  faqA3: "不会。语音识别和翻译都在你的 iPhone 上完成，声音不会离开设备。System Audio 只抓其他 App 的声音，不会保存或传送你的画面。v1.5 起可在 Apple 语音与端侧 Qwen 引擎之间切换。唯一例外：Pro 用户填自己的 Soniox API key 时，该云端模式会把音频发给 Soniox。",
  faqQ4: "支持哪些语言？",
  faqA4: "语音识别支持 11 种语言，翻译目标有 21 种，App 界面有 20 种语言可选。",
  faqQ5: "需要哪款 iPhone 或哪个 iOS 版本？",
  faqA5: "需要 iOS 26.4 或以上版本。",
  faqQ6: "Zoom 开会或追短剧也能用吗？",
  faqA6: "可以。System Audio 模式适用于 Zoom、Teams、Google Meet 等会议 App，也适用于其他 App 里的短剧和视频；如果是在同一个房间面对面说话，改用 Microphone 模式。",
  faqQ7: "能翻漫画吗？",
  faqA7: "能。v1.6 起看画面新增漫画模式，支持竖排日文，还没出汉化的生肉漫画也能看。",
};

export type Dict = typeof dict;

export default dict;
