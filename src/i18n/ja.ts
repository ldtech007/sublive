// SubLive コンテンツサイトの日本語文字列。
//
// src/i18n/en.ts をコピーし、値（VALUES）のみを翻訳したものです。
// キーと構造は英語版と同一です。詳しくは I18N_KEYS.md を参照してください。
//
// <strong> / <br/> を含む文字列は HTML として描画されます
// （set:html）。タグはそのまま残し、周りのテキストだけを翻訳してください。
// 製品名・アプリ用語・価格はすべての言語でそのままにします：
// SubLive、PiP、System Audio、Microphone、"Download Speech"、"Speech Ready"、
// "Download Pack"、"Pack Ready"、"Start Translation"、"Start 3-Day Free Trial"、
// "Unlock SubLive Pro"、"Live Translation"、App Store、iOS 26.4+、
// $2.99/month、$24.99/year。

export const dict = {
  // ページ既定値（ページがタイトルを渡さない場合、Layout がこれを使います）。
  defaultTitle: "SubLive - ライブ動画字幕",
  defaultDescription: "あらゆる動画や音声をリアルタイムで字幕表示・翻訳します。フローティングPiPウィンドウが、他のアプリに切り替えても翻訳を続けます！",

  // ヘッダーナビ + フッター。
  navLogoAlt: "SubLiveアプリアイコン",
  navGuides: "ガイド",
  navHow: "使い方",
  navPricing: "料金",
  navGetApp: "アプリを入手",
  footerTagline: "SubLive - ライブ動画字幕 • PiPオーディオ＆音声翻訳 • sublive.ldtiger.com",
  footerLine2: "iOS 26.4+ • 11言語の音声 → 21言語に翻訳 • 3-day free trial • $2.99/month • $24.99/year",
  footerDownload: "App Storeでダウンロード",

  // App Store ボタン（ヒーロー、料金パネル、ガイド CTA で共通）。
  appStoreAria: "App StoreでSubLiveをダウンロード",
  ctaDownloadSmall: "App Storeで",
  ctaDownloadStrong: "ダウンロード",

  // ヒーロー。
  heroIconAlt: "SubLiveアプリアイコン — 青から紫へのグラデーションに白い波形とマイク",
  heroPill: "LIVE • iPhone向けPiP字幕",
  heroTitle: "SubLive",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiPオーディオ＆音声翻訳",
  heroLead: "あらゆる動画や音声をリアルタイムで字幕表示・翻訳します。フローティングPiPウィンドウが、他のアプリに切り替えても翻訳を続けます！",
  heroCtaGuides: "ガイドを見る ↓",
  heroMetaTrial: "3-day free trial",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "フローティングPiPウィンドウ",
  heroMetaOnDevice: "Appleのオンデバイス翻訳",
  audioNoteBefore: "System Audioモードでは、SubLiveは",
  audioNoteStrong: "あらゆるアプリの音声",
  audioNoteAfter: "を取得します — 音声のみです。画面の映像を保存したり送信したりすることはありません。一時停止中の動画では字幕は出ず、保護された（DRM）コンテンツでは音声共有がブロックされる場合があります。",

  // スマホデモ（ラベルのみ — 字幕の文言はデモスクリプト内にハードコードされています）。
  demoAriaLabel: "App Storeのプレビュー画面をもとに再現したSubLiveデモ",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "開発者基調講演：リアルタイム・オンデバイス音声認識とニューラル翻訳",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #OnDevice #Tech",
  demoPrevHead: "字幕は音声に追従します",
  demoPrevPill: "プレビュー",
  demoPrevCap: "マイク音声。字幕はアプリ内とPiPに表示されます",
  demoSrcHead: "音声ソース",
  demoSrcGuide: "System Audioガイド",
  demoModeSystemName: "System Audio",
  demoModeSystemDesc: "動画やアプリの音声を翻訳",
  demoModeMicName: "Microphone",
  demoModeMicDesc: "周りの会話を翻訳",
  // アプリ内言語名 — そのままにし、翻訳しないこと。
  demoLangMandarin: "Mandarin (Simplified)",
  demoLangEnglish: "English (US)",
  demoLangSpanish: "Spanish (ES)",
  demoHint: "話者に近づくとライブ翻訳が表示されます",
  demoStart: "Start Translation",
  demoPause: "❚❚ デモを一時停止",
  demoPlay: "▶ デモを再生",
  demoCaptionNote: "App Storeのプレビュー画面をもとに再現したものです。開発者基調講演が再生され、バイリンガル字幕がフローティングPiPウィンドウに表示され、ウィンドウを動画の上部へドラッグできます — どのアプリの上にでも表示されたままになります。",

  // 統計ストリップ。
  stat1Value: "11 → 21",
  stat1Label: "認識できる音声言語 → 翻訳先言語",
  stat2Value: "3日間",
  stat2Label: "SubLive Proの無料トライアル",
  stat3Value: "10分、その後1日5分",
  stat3Label: "無料枠 — 毎日リセット、繰り越しなし",
  stat4Value: "iOS 26.4+",
  stat4Label: "ブロードキャスト方式 • ネイティブ方式はiOS 27+が必要",
  // 使い方。
  howKicker: "使い方",
  howTitle: "一度設定すれば、<br/>あとは再生するだけ。",
  howSub: "“Start Translation”が有効になるには、iPhoneにAppleのオンデバイスリソースが必要です。2つのダウンロードを先に済ませてください。初回はインターネットが必要ですが、その後はオフラインで使えます。",
  step1Title: "Download Speech",
  step1Text: "SubLiveで<strong>“Download Speech”</strong>をタップし、<strong>“Speech Ready”</strong>と表示されるまで待ちます。音声言語用のApple音声認識リソースがインストールされます。",
  step2Title: "Download Pack",
  step2Text: "言語ペアの<strong>“Download Pack”</strong>（Check Pack）をタップし、<strong>“Pack Ready”</strong>になるまで待ちます。これはApple翻訳の言語パックです。準備が整うまでStartは有効になりません。",
  step3Title: "Start Translation",
  step3Text: "下のモードを選び、言語を設定して<strong>“Start Translation”</strong>をタップします。字幕はフローティング<strong>“PiP”</strong>ウィンドウの<strong>“Live Translation”</strong>に表示されます。",
  modeCardSystemUi: "System Audio — 動画やアプリの音声を翻訳",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "他のアプリの音声を取得します — 音声のみで、画面の映像が保存・送信されることはありません。iOS 26.4ではReplayKitブロードキャスト方式、iOS 27+ではネイティブのScreenCaptureKit方式を使います。詳しい手順は下の各動画ガイドにあります。",
  modeCardMicUi: "Microphone — 周りの会話を翻訳",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "iPhoneのマイクで会議や対面の会話を聞き取ります。システム共有ダイアログもブロードキャスト選択もありません。マイクへのアクセスを許可して開始するだけです。",

  // System Audio 注意ボックス。
  noteTitle: "System Audioのできること・できないこと — ざっくり解説",
  noteBullet1: "<strong>他のアプリの音声のみ</strong>を取得します。画面の内容が保存・送信されることはありません。",
  noteBullet2: "<strong>一時停止中の動画では字幕は出ません</strong> — 翻訳する音声がないからです。",
  noteBullet3: "<strong>保護された（DRM）コンテンツでは音声共有がブロックされる場合があります</strong>。そのため、一部のアプリや動画では字幕が出ません。",
  noteBullet4: "選択した<strong>音声言語は、実際に話されている言語と一致している必要があります</strong>。",
  noteBullet5: "言語ペアは<strong>Appleが対応している組み合わせ</strong>でなければなりません。対応していない組み合わせは使えません。",

  // ガイドセクション。
  guidesKicker: "使い方ガイド",
  guidesTitle: "実際の使い方に<br/>合わせたガイド",
  guidesSub: "Weverse、TikTok、YouTubeはすべて同じ汎用のSystem Audioフローを使います。SubLiveにアプリごとの連携はありません。その他のガイドでは、Microphoneモード、オフライン利用、字幕のスタイル、履歴、トラブルシューティング、iOS 26.4とiOS 27の違いを解説します。",
  filterAll: "すべてのガイド",
  filterVideo: "動画・LIVE",
  filterEveryday: "会話・オフライン",
  filterCustomise: "カスタマイズ・履歴",
  filterHelp: "ヘルプ",
  showMore: "ガイドをもっと見る",
  // {shown} / {total} はガイドスクリプトが実行時に置き換えます。
  guideCountTemplate: "{total}件中{shown}件のガイドを表示しています",
  guideCountEmpty: "このカテゴリのガイドはまだありません。",
  newBadge: "新着",
  readGuide: "ガイドを読む →",
  // 料金セクション。
  pricingKicker: "言語・トライアル・料金",
  pricingTitle: "数字の意味を<br/>正確に解説します",
  langPanelTitle: "言語について、正確に",
  langPanelText: "「20言語」とは、アプリの表示言語の一覧です — 翻訳できる言語数ではありません。音声認識と翻訳には、それぞれ別の数字があります。",
  fact1Value: "11",
  fact1Label: "認識用の音声言語（ハードコード）。実行時にAppleが動的な一覧を提示する場合もあります",
  fact2Value: "21",
  fact2Label: "翻訳先として選べる言語",
  fact3Value: "20",
  fact3Label: "アプリ自体の表示言語",
  recogLine: "認識できる音声言語：中国語 (zh_CN)、英語（米国）(en_US)、英語（英国）(en_GB)、日本語 (ja_JP)、韓国語 (ko_KR)、フランス語 (fr_FR)、ドイツ語 (de_DE)、スペイン語 (es_ES)、イタリア語 (it_IT)、ポルトガル語（ブラジル）(pt_BR)、ヒンディー語 (hi_IN)。",
  langCheck1: "選んだ音声言語は、話されている言語と一致させる必要があります",
  langCheck2: "言語ペアはAppleが対応している組み合わせでなければなりません",
  langCheck3: "開始前に、ペア用の音声リソースとパックをダウンロードしてください",
  tryPanelTitle: "SubLive Proを試す",
  tryPanelText: "iOS 26.4以降が必要です。ペイウォールで<strong>“Start 3-Day Free Trial”</strong>をタップして開始するか、<strong>“Unlock SubLive Pro”</strong>をタップして登録します。",
  tryCheck1: "SubLive Proの<strong>3-day free trial</strong> — その後は<strong>$2.99/month</strong>または<strong>$24.99/year</strong>",
  tryCheck2: "無料枠：最初は<strong>合計10分</strong>、その後は<strong>1日5分</strong>",
  tryCheck3: "1日5分は<strong>毎日リセットされ、繰り越しはできません</strong> — 使わなかった分は翌日に持ち越せません",
  tryCheck4: "Pro以外のユーザーは、アプリを<strong>コールドスタートしたときやフォアグラウンドに戻ったときにペイウォールが再表示されます</strong>",
  tryCheck5: "iPhoneのサブスクリプション設定からいつでもキャンセルできます",
  searchHint: "App Storeで「SubLive - Live Video Subtitles」を検索 • sublive.ldtiger.com",

  // オンデバイス注意ボックス。
  deviceTitle: "オンデバイス — 正直な注意点も含めて",
  deviceBullet1: "Appleの音声認識と翻訳は<strong>オンデバイス</strong>で動作します — ただし、初回使用時に音声リソースと翻訳リソースをダウンロードする必要があり、<strong>その初回ダウンロードにはインターネットが必要です</strong>。",
  deviceBullet2: "System Audioは<strong>音声のみ</strong>です。SubLiveが画面の映像を保存・送信することはありません。",
  deviceBullet3: "オプションのQwenローカルモデルは<strong>アプリのダウンロードには含まれていません</strong> — 別途サイドロードする必要があり、容量はおよそ<strong>680 MB</strong>です。",
  deviceBullet4: "このアプリには<strong>Firebase Analytics</strong>が含まれています。そのため「何も外部に出ない」という表現は正確ではありません — 翻訳の推論はオンデバイスですが、アナリティクスは存在します。",

  // ガイドページ。
  guideBack: "← すべてのガイド",
  guideCtaTitle: "次のライブで試してみましょう",
  guideCtaText: "Start 3-Day Free Trial • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "続きを読む",
};

export type Dict = typeof dict;

export default dict;
