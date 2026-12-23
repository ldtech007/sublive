// SubLive 콘텐츠 사이트 한국어 문자열 (영어 원본 src/i18n/en.ts를 번역한 것).
//
// 값만 번역했어요. 키와 구조, export 형태는 영어 원본과 동일합니다.
// <strong> / <br/> 태그가 들어 있는 문자열은 set:html로 렌더링돼요 —
// 태그를 그대로 두고 태그 주변의 텍스트만 번역했어요.
// 제품·앱 용어와 요금은 모든 언어에서 정확히 그대로 유지해요:
// SubLive, PiP, System Audio, Microphone, "Download Speech", "Speech Ready",
// "Download Pack", "Pack Ready", "Start Translation",
// "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
// $2.99/month, $24.99/year.

export const dict = {
  // 페이지 기본값 (페이지가 제목을 넘기지 않을 때 Layout이 이 값을 사용해요).
  defaultTitle: "SubLive - 실시간 비디오 자막",
  defaultDescription: "어떤 영상이나 음성도 실시간으로 자막과 번역을 제공합니다. 떠다니는 PiP(Picture-in-Picture) 창이 다른 앱으로 전환해도 계속 번역해 드려요!",

  // 헤더 내비게이션 + 푸터.
  navLogoAlt: "SubLive 앱 아이콘",
  navGuides: "가이드",
  navHow: "사용 방법",
  navPricing: "요금",
  navGetApp: "앱 다운로드",
  footerTagline: "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com",
  footerDownload: "App Store에서 다운로드",
  footerPrivacy: "개인정보처리방침",
  footerTerms: "이용약관",
  footerMoreApps: "다른 앱",
  footerAppTmirror: "TMirror — iPhone을 테슬라 화면에 미러링",
  footerAppSnapid: "SnapID — 여권·증명사진",
  footerAppShrinkkit: "ShrinkKit — iPhone에서 동영상 압축",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhone을 브라우저에 미러링",
  footerAppFinderx: "FinderX — Mac Finder 우클릭 새 파일",
  footerAppStudFinder: "Stud Finder — 벽 속 기둥·금속 찾기",
  footerAppTools: "자막 도구 — SRT/VTT/ASS 자막 변환·병합",

  // App Store 버튼 (히어로, 요금 패널, 가이드 CTA가 이 두 개를 공유해요).
  appStoreAria: "App Store에서 SubLive 다운로드",
  ctaDownloadSmall: "App Store에서",
  ctaDownloadStrong: "다운로드",

  // 히어로.
  heroIconAlt: "SubLive 앱 아이콘 — 흰색 파형과 마이크가 있는 파랑-보라 그라데이션",
  heroPill: "LIVE • iPhone용 PiP 자막",
  heroTitle: "SubLive — iPhone의 모든 동영상에 실시간 자막",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator",
  heroLead: "어떤 영상이나 음성도 실시간 자막으로 보여주고, 내 언어로 바로 번역해요. 온디바이스 모드에서는 인식과 번역 모두 iPhone에서 처리되고, 업로드는 없어요. 떠다니는 PiP(Picture-in-Picture) 창이 다른 앱으로 전환해도 계속 번역해 드려요!",
  heroCtaGuides: "가이드 보기 ↓",
  heroMetaTrial: "3일 무료 체험",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "떠다니는 PiP 창",
  heroMetaOnDevice: "휴대폰 안에서 번역",
  audioNoteBefore: "System Audio 모드에서는 SubLive가 ",
  audioNoteStrong: "어떤 앱의 오디오든",
  audioNoteAfter: " 가져와요 — 오디오만 가져옵니다. 화면은 저장하거나 전송하지 않아요. 일시 정지된 영상에서는 자막이 나오지 않고, 보호된(DRM) 콘텐츠는 오디오 공유를 막을 수 있어요.",

  // 휴대폰 데모 (라벨만 — 자막 문구는 데모 스크립트에 하드코딩돼 있어요).
  demoAriaLabel: "App Store 미리보기 스크린샷을 바탕으로 재현한 SubLive 데모",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "Developer Keynote: Real-Time Speech & Translation",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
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
  // 데모 자막 (데모 영상은 영어예요. 아래는 영상 아래에 표시되는 한국어 자막 문구예요).
  demoSubLong: "음성 인식과 번역은 휴대폰 안에서 바로 이뤄져요. 오프라인에서도 되고, 내 목소리는 휴대폰 밖으로 나가지 않아요.",
  demoSubLine2: "이 기능으로 어떤 영상이든 실시간으로 이해할 수 있어요.",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // 통계 스트립.

  // 사용 방법.
  howKicker: "사용 방법",
  howTitle: "한 번만 설정하세요. 그다음엔 재생만 하면 돼요.",
  howSub: "“Start Translation”이 활성화되려면 먼저 iPhone에 음성·번역 리소스를 받아둬야 해요. 두 가지 다운로드를 먼저 완료하세요. 처음 한 번은 인터넷이 필요하고, 그 뒤로는 오프라인으로 동작해요.",
  step1Title: "Download Speech",
  step1Text: "SubLive에서 <strong>“Download Speech”</strong>를 누르고 <strong>“Speech Ready”</strong>가 표시될 때까지 기다리세요. 원본 언어의 음성 인식 리소스가 설치돼요.",
  step2Title: "Download Pack",
  step2Text: "언어 쌍에 맞는 <strong>“Download Pack”</strong>(Check Pack)을 누르고 <strong>“Pack Ready”</strong>가 될 때까지 기다리세요. 번역 언어 팩이에요. 준비가 끝나기 전에는 Start가 활성화되지 않아요.",
  step3Title: "Start Translation",
  step3Text: "아래에서 모드를 고르고 언어를 선택한 뒤 <strong>“Start Translation”</strong>을 누르세요. 떠다니는 <strong>“PiP”</strong> 창에 <strong>“Live Translation”</strong> 아래 자막이 나타나요.",
  resultTitle: "실제 사용 화면",
  resultPickerCaption: "시스템 메뉴에서 SubLive를 선택하세요. 별도 설정은 필요 없습니다.",
  resultLiveCaption: "자막이 앱 안과 Picture in Picture 창에 실시간으로 표시됩니다.",
  modeCardSystemUi: "System Audio — 영상과 앱 오디오를 번역해요",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "다른 앱의 오디오를 가져와요. 오디오만 가져오고 화면은 절대 저장하거나 전송하지 않아요. 시스템 선택 화면에서 SubLive를 고르고 「브로드캐스트 시작」을 누른 뒤 카운트다운을 기다리면 돼요. 정확한 단계는 아래 영상 가이드마다 나와 있어요.",
  modeCardMicUi: "Microphone — 주변 대화를 번역해요",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "회의나 대면 대화에서 iPhone 마이크로 소리를 들어요. 따로 선택하는 화면 없이, 마이크 접근만 허용하고 시작하면 돼요.",
  modeCardScreenUi: "화면 번역 — 만화 모드",
  modeCardScreenTitle: "화면 번역",
  modeCardScreenText: "v1.6 신규: 화면 번역의 만화 모드는 세로로 쓴 일본어를 지원해, 아직 번역되지 않은 원서 만화도 페이지별로 읽을 수 있습니다. 게임이나 외국어 앱의 화면 텍스트도 번역합니다.",

  // System Audio 안내 박스.
  noteTitle: "System Audio가 할 수 있는 일과 없는 일",
  noteBullet1: "<strong>다른 앱의 오디오만</strong> 가져와요. 화면에 보이는 내용은 저장하거나 전송하지 않아요.",
  noteBullet2: "<strong>일시 정지된 영상에서는 자막이 나오지 않아요</strong> — 번역할 오디오가 없으니까요.",
  noteBullet3: "<strong>보호된(DRM) 콘텐츠는 오디오 공유를 막을 수 있어요</strong> — 그래서 일부 앱이나 영상에서는 자막이 나오지 않을 수 있어요.",
  noteBullet4: "선택한 <strong>원본 언어가 실제 말하는 언어와 일치해야 해요</strong>.",
  noteBullet5: "언어 쌍은 <strong>지원되는 조합</strong>이어야 해요. 지원하지 않는 조합은 실행할 수 없어요.",

  // 가이드 섹션.
  guidesKicker: "사용 가이드",
  guidesTitle: "실제 사용 방식에 맞는 가이드",
  guidesSub: "Weverse, TikTok, YouTube 모두 같은 일반적인 System Audio 방식을 사용해요. SubLive에는 앱별 연동 기능이 없어요. 다른 가이드에서는 Microphone 모드, 오프라인 사용, 자막 스타일, 기록, 문제 해결을 다뤄요.",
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
  pricingTitle: "숫자가 실제로 의미하는 것",
  langPanelTitle: "언어, 정확하게 짚어볼게요",
  langPanelText: "“20개 언어”는 앱의 인터페이스 언어 목록이지 번역 개수가 아니에요. 음성 인식과 번역은 각각 다른 숫자를 가지고 있어요.",
  fact1Value: "11",
  fact1Label: "인식용 원본 언어",
  fact2Value: "21",
  fact2Label: "번역할 수 있는 대상 언어",
  fact3Value: "20",
  fact3Label: "앱 자체 인터페이스 언어",
  recogLine: "인식하는 원본 언어: 중국어, 영어(미국), 영어(영국), 일본어, 한국어, 프랑스어, 독일어, 스페인어, 이탈리아어, 포르투갈어(브라질), 힌디어.",
  langCheck1: "선택한 원본 언어가 실제 말하는 언어와 일치해야 해요",
  langCheck2: "언어 쌍이 지원되는 조합이어야 해요",
  langCheck3: "시작하기 전에 해당 쌍의 음성 리소스와 팩을 다운로드하세요",
  tryPanelTitle: "SubLive Pro 체험하기",
  tryPanelText: "iOS 26.4 이상이 필요해요. 페이월에서 <strong>“3일 무료 체험 시작”</strong>을 눌러 시작하거나, <strong>“Unlock SubLive Pro”</strong>를 눌러 구독하세요.",
  tryCheck1: "<strong>3일 무료 체험</strong> — 이후 <span style='white-space:nowrap'><strong>$2.99/month</strong> 또는 <strong>$24.99/year</strong></span>",
  tryCheck2: "무료 이용 시간: 처음 <strong>총 10분</strong>, 이후 <strong>하루 5분</strong>",
  tryCheck3: "쓰지 않은 시간은 <strong>다음 날로 이월되지 않아요</strong>",
  tryCheck5: "iPhone 구독 설정에서 언제든 취소할 수 있어요",
  searchHint: "App Store에서 “SubLive - Live Video Subtitles” 검색 • sublive.ldtiger.com",

  // 휴대폰 안에서 처리되는 방식 안내 박스.

  // 가이드 페이지.
  guideBack: "← 전체 가이드",
  wechatTipTitle: "Safari에서 열어 다운로드",
  wechatTipText: "위챗에서는 App Store를 열 수 없습니다. 오른쪽 위의 ···를 탭한 뒤 “Safari에서 열기”를 선택하고 다운로드하세요.",
  wechatTipClose: "확인",
  guideCtaTitle: "다음 라이브에서 바로 써 보세요",
  subscribeTitle: "일주일에 한 번, 자막 꿀팁",
  subscribeText: "일주일에 한 통, 외국 영상을 더 재미있게 보는 작은 팁을 보내드립니다. 자막으로 볼 만한 드라마, Weverse 라이브 따라가는 법, 아이폰 자막 활용법. 광고 없음. 언제든 구독 해지 가능.",
  subscribeEmailPlaceholder: "이메일 주소",
  subscribeButton: "무료 구독",
  guideCtaText: "3일 무료 체험 시작 • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "계속 읽기",

  // Homepage FAQ.
  faqTitle: "자주 묻는 질문",
  faqQ1: "무료로 얼마나 사용할 수 있나요?",
  faqA1: "처음에 총 10분을 무료로 사용할 수 있습니다. 그 뒤로는 매일 5분씩 무료로 제공됩니다. 쓰지 않은 시간은 다음 날로 이월되지 않습니다.",
  faqQ2: "무료 체험은 어떻게 되나요?",
  faqA2: "SubLive Pro는 3일 무료 체험으로 시작합니다. 체험이 끝나면 월 $2.99 또는 연 $24.99입니다. 해지는 iPhone 설정의 구독 메뉴에서 언제든 할 수 있습니다.",
  faqQ3: "음성이 업로드되나요?",
  faqA3: "아니요. 음성 인식과 번역은 모두 사용자의 iPhone 안에서 처리됩니다. 음성이 기기 밖으로 나가지 않습니다. System Audio는 다른 앱의 소리만 가져오며, 화면이 저장되거나 전송되지 않습니다.v1.5부터 Apple Speech와 기기 내 Qwen 엔진을 전환할 수 있습니다. 유일한 예외는 Pro 사용자가 본인의 Soniox API 키를 입력한 경우로, 그 클라우드 모드에서는 오디오가 Soniox로 전송됩니다.",
  faqQ4: "어떤 언어를 지원하나요?",
  faqA4: "음성 인식은 11개 언어, 번역은 21개 언어를 지원합니다. 앱 화면 언어는 20개 언어 중에서 고를 수 있습니다.",
  faqQ5: "어떤 iPhone·iOS 버전이 필요한가요?",
  faqA5: "iOS 26.4 이상이 필요합니다.",
  faqQ6: "Zoom 회의나 숏드라마에도 사용할 수 있나요?",
  faqA6: "네. System Audio 모드는 Zoom, Teams, Google Meet 같은 회의 앱은 물론, 다른 앱의 숏드라마나 동영상에도 사용할 수 있습니다. 같은 방에서 직접 대화할 때는 Microphone 모드를 사용하세요.",
  faqQ7: "만화도 번역할 수 있나요?",
  faqA7: "네. v1.6부터 화면 번역에 만화 모드가 추가되어 세로 일본어 텍스트를 지원합니다. 아직 번역본이 없는 원서 만화를 볼 때 유용합니다.",
};

export type Dict = typeof dict;

export default dict;
