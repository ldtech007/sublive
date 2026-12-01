// SubLive 콘텐츠 사이트 한국어 문자열 (영어 원본 src/i18n/en.ts를 번역한 것).
//
// 값만 번역했어요. 키와 구조, export 형태는 영어 원본과 동일합니다.
// <strong> / <br/> 태그가 들어 있는 문자열은 set:html로 렌더링돼요 —
// 태그를 그대로 두고 태그 주변의 텍스트만 번역했어요.
// 제품·앱 용어와 요금은 모든 언어에서 정확히 그대로 유지해요:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation", "Start 3-Day Free Trial",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.

export const dict = {
  // 페이지 기본값 (페이지가 제목을 넘기지 않을 때 Layout이 이 값을 사용해요).
  defaultTitle: "SubLive - Live Video Subtitles",
  defaultDescription: "어떤 영상이나 음성도 실시간으로 자막과 번역을 제공합니다. 떠다니는 PiP(Picture-in-Picture) 창이 다른 앱으로 전환해도 계속 번역해 드려요!",

  // 헤더 내비게이션 + 푸터.
  navLogoAlt: "SubLive 앱 아이콘",
  navGuides: "가이드",
  navHow: "사용 방법",
  navPricing: "요금",
  navGetApp: "앱 다운로드",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 원본 언어 11개 → 번역 언어 21개 • 3-day free trial • $2.99/month • $24.99/year",
  footerDownload: "App Store에서 다운로드",

  // App Store 버튼 (히어로, 요금 패널, 가이드 CTA가 이 두 개를 공유해요).
  appStoreAria: "App Store에서 SubLive 다운로드",
  ctaDownloadSmall: "App Store에서",
  ctaDownloadStrong: "다운로드",

  // 히어로.
  heroIconAlt: "SubLive 앱 아이콘 — 흰색 파형과 마이크가 있는 파랑-보라 그라데이션",
  heroPill: "LIVE • iPhone용 PiP 자막",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "어떤 영상이나 음성도 실시간으로 자막과 번역을 제공합니다. 떠다니는 PiP(Picture-in-Picture) 창이 다른 앱으로 전환해도 계속 번역해 드려요!",
  heroCtaGuides: "가이드 보기 ↓",
  heroMetaTrial: "3-day free trial",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "떠다니는 PiP 창",
  heroMetaOnDevice: "온디바이스 Apple 번역",
  audioNoteBefore: "System Audio 모드에서는 SubLive가 ",
  audioNoteStrong: "어떤 앱의 오디오든",
  audioNoteAfter: " 가져와요 — 오디오만 가져옵니다. 화면은 저장하거나 전송하지 않아요. 일시 정지된 영상에서는 자막이 나오지 않고, 보호된(DRM) 콘텐츠는 오디오 공유를 막을 수 있어요.",

  // 휴대폰 데모 (라벨만 — 자막 문구는 데모 스크립트에 하드코딩돼 있어요).
  demoAriaLabel: "App Store 미리보기 스크린샷을 바탕으로 재현한 SubLive 데모",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time On-Device Speech & Neural Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #OnDevice #Tech",
  demoPrevHead: "자막이 오디오를 따라가요",
  demoPrevPill: "미리보기",
  demoPrevCap: "마이크 오디오 — 자막이 앱 안과 PiP에 표시돼요",
  demoSrcHead: "오디오 소스",
  demoSrcGuide: "System Audio 가이드",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "영상과 앱 오디오를 번역해요",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "주변 대화를 번역해요",
  // 앱 UI 언어 이름 — 정확히 그대로 유지해요. 번역하지 마세요.
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "화자에게 가까이 다가가면 실시간 번역을 볼 수 있어요",
  demoStart: "Start Translation",
  demoPause: "❚❚ 데모 일시 정지",
  demoPlay: "▶ 데모 재생",
  demoCaptionNote: "SubLive의 App Store 미리보기 스크린샷을 바탕으로 재현했어요. 개발자 키노트가 재생되고, 떠다니는 PiP 창에 이중 언어 자막이 나타나며, 창을 영상 위쪽으로 드래그할 수 있어요 — 어떤 앱 위에서도 화면에 계속 떠 있어요.",

  // 통계 스트립.
  stat1Value: "11 → 21",
  stat1Label: "인식하는 원본 언어 → 번역할 수 있는 언어",
  stat2Value: "3일",
  stat2Label: "SubLive Pro 무료 체험",
  stat3Value: "10분, 이후 하루 5분",
  stat3Label: "무료 이용 시간 — 매일 초기화되며 누적되지 않아요",
  stat4Value: "iOS 26.4+",
  stat4Label: "Broadcast 방식 • 네이티브 방식은 iOS 27+ 필요",

  // 사용 방법.
  howKicker: "사용 방법",
  howTitle: "한 번만 설정하세요.<br/>그다음엔 재생만 하면 돼요.",
  howSub: "“Start Translation”이 활성화되려면 먼저 iPhone에 Apple의 온디바이스 리소스가 필요해요. 두 가지 다운로드를 먼저 완료하세요. 처음 한 번은 인터넷이 필요하고, 그 뒤로는 오프라인으로 동작해요.",
  step1Title: "Download Speech",
  step1Text: "SubLive에서 <strong>“Download Speech”</strong>를 누르고 <strong>“Speech Ready”</strong>가 표시될 때까지 기다리세요. 원본 언어용 Apple 음성 인식 리소스가 설치돼요.",
  step2Title: "Download Pack",
  step2Text: "언어 쌍에 맞는 <strong>“Download Pack”</strong>(Check Pack)을 누르고 <strong>“Pack Ready”</strong>가 될 때까지 기다리세요. Apple 번역 언어 팩이에요. 준비가 끝나기 전에는 Start가 활성화되지 않아요.",
  step3Title: "Start Translation",
  step3Text: "아래에서 모드를 고르고 언어를 선택한 뒤 <strong>“Start Translation”</strong>을 누르세요. 떠다니는 <strong>“PiP”</strong> 창에 <strong>“Live Translation”</strong> 아래 자막이 나타나요.",
  modeCardSystemUi: "System Audio — 영상과 앱 오디오를 번역해요",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "다른 앱의 오디오를 가져와요. 오디오만 가져오고 화면은 절대 저장하거나 전송하지 않아요. iOS 26.4에서는 ReplayKit Broadcast 방식을, iOS 27+에서는 네이티브 ScreenCaptureKit 방식을 사용해요. 정확한 단계는 아래 영상 가이드마다 나와 있어요.",
  modeCardMicUi: "Microphone — 주변 대화를 번역해요",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "회의나 대면 대화에서 iPhone 마이크로 소리를 들어요. 시스템 공유 대화상자도, 브로드캐스트 선택 화면도 없어요. 마이크 접근만 허용하고 시작하면 돼요.",

  // System Audio 안내 박스.
  noteTitle: "System Audio가 할 수 있는 일과 없는 일 — 솔직하게 정리했어요",
  noteBullet1: "<strong>다른 앱의 오디오만</strong> 가져와요. 화면에 보이는 내용은 저장하거나 전송하지 않아요.",
  noteBullet2: "<strong>일시 정지된 영상에서는 자막이 나오지 않아요</strong> — 번역할 오디오가 없으니까요.",
  noteBullet3: "<strong>보호된(DRM) 콘텐츠는 오디오 공유를 막을 수 있어요</strong> — 그래서 일부 앱이나 영상에서는 자막이 나오지 않을 수 있어요.",
  noteBullet4: "선택한 <strong>원본 언어가 실제 말하는 언어와 일치해야 해요</strong>.",
  noteBullet5: "언어 쌍은 <strong>Apple이 지원하는 쌍</strong>이어야 해요. 지원하지 않는 조합은 실행할 수 없어요.",

  // 가이드 섹션.
  guidesKicker: "사용 가이드",
  guidesTitle: "실제 사용 방식에 맞는<br/>가이드",
  guidesSub: "Weverse, TikTok, YouTube 모두 같은 일반적인 System Audio 방식을 사용해요. SubLive에는 앱별 연동 기능이 없어요. 다른 가이드에서는 Microphone 모드, 오프라인 사용, 자막 스타일, 기록, 문제 해결, iOS 26.4와 iOS 27의 차이를 다뤄요.",
  filterAll: "전체 가이드",
  filterVideo: "영상 & LIVE",
  filterEveryday: "대화 & 오프라인",
  filterCustomise: "꾸미기 & 기록",
  filterHelp: "도움말",
  showMore: "가이드 더 보기",
  // {shown} / {total}은 가이드 스크립트가 실행 시점에 바꿔 넣어요.
  guideCountTemplate: "전체 {total}개 중 {shown}개 표시 중",
  guideCountEmpty: "이 카테고리에는 아직 가이드가 없어요.",
  newBadge: "신규",
  readGuide: "가이드 읽기 →",

  // 요금 섹션.
  pricingKicker: "언어, 체험 & 요금",
  pricingTitle: "숫자가<br/>실제로 의미하는 것",
  langPanelTitle: "언어, 정확하게 짚어볼게요",
  langPanelText: "“20개 언어”는 앱의 인터페이스 언어 목록이지 번역 개수가 아니에요. 음성 인식과 번역은 각각 다른 숫자를 가지고 있어요.",
  fact1Value: "11",
  fact1Label: "인식용 원본 언어 (고정 목록 — Apple이 실행 시점에 동적 목록을 제공할 수도 있어요)",
  fact2Value: "21",
  fact2Label: "번역할 수 있는 대상 언어",
  fact3Value: "20",
  fact3Label: "앱 자체 인터페이스 언어",
  recogLine: "인식하는 원본 언어: 중국어(zh_CN), 영어(미국)(en_US), 영어(영국)(en_GB), 일본어(ja_JP), 한국어(ko_KR), 프랑스어(fr_FR), 독일어(de_DE), 스페인어(es_ES), 이탈리아어(it_IT), 포르투갈어(브라질)(pt_BR), 힌디어(hi_IN).",
  langCheck1: "선택한 원본 언어가 실제 말하는 언어와 일치해야 해요",
  langCheck2: "언어 쌍은 Apple이 지원해야 해요",
  langCheck3: "시작하기 전에 해당 쌍의 음성 리소스와 팩을 다운로드하세요",
  tryPanelTitle: "SubLive Pro 체험하기",
  tryPanelText: "iOS 26.4 이상이 필요해요. 페이월에서 <strong>“Start 3-Day Free Trial”</strong>을 눌러 시작하거나, <strong>“Unlock SubLive Pro”</strong>를 눌러 구독하세요.",
  tryCheck1: "<strong>3-day free trial</strong> — 이후 <strong>$2.99/month</strong> 또는 <strong>$24.99/year</strong>",
  tryCheck2: "무료 이용 시간: 처음 <strong>총 10분</strong>, 이후 <strong>하루 5분</strong>",
  tryCheck3: "하루 5분은 <strong>매일 초기화되고 절대 누적되지 않아요</strong> — 쓰지 않은 시간은 이월되지 않아요",
  tryCheck4: "Pro가 아닌 사용자는 앱을 <strong>처음 실행할 때와 포그라운드로 돌아올 때마다 페이월이 다시 나타나요</strong>",
  tryCheck5: "iPhone 구독 설정에서 언제든 취소할 수 있어요",
  searchHint: "App Store에서 “SubLive - Live Video Subtitles” 검색 • sublive.ldtiger.com",

  // 온디바이스 안내 박스.
  deviceTitle: "온디바이스, 솔직한 부분까지",
  deviceBullet1: "Apple의 음성 인식과 번역은 <strong>온디바이스</strong>로 동작해요. 다만 처음 사용하는 음성·번역 리소스를 다운로드한 뒤부터이고, <strong>그 첫 다운로드는 인터넷이 필요해요</strong>.",
  deviceBullet2: "System Audio는 <strong>오디오만</strong> 가져와요. SubLive는 화면을 저장하거나 전송하지 않아요.",
  deviceBullet3: "선택 사항인 Qwen 로컬 모델은 <strong>앱 다운로드에 포함되어 있지 않아요</strong>. 별도로 사이드로드해야 하며 용량은 약 <strong>680 MB</strong>예요.",
  deviceBullet4: "앱에는 <strong>Firebase Analytics</strong>가 포함되어 있어요. 그래서 “휴대폰을 아무것도 떠나지 않는다”는 말은 정확하지 않아요. 번역 추론은 온디바이스에서 이루어지지만, 분석 기능은 들어 있어요.",

  // 가이드 페이지.
  guideBack: "← 전체 가이드",
  guideCtaTitle: "다음 라이브에서 바로 써 보세요",
  guideCtaText: "Start 3-Day Free Trial • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "계속 읽기",
};

export type Dict = typeof dict;

export default dict;
