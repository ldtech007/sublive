// SubLive コンテンツサイトの日本語文字列。
//
// src/i18n/en.ts をコピーし、値（VALUES）のみを翻訳したものです。
// キーと構造は英語版と同一です。詳しくは I18N_KEYS.md を参照してください。
//
// <strong> / <br/> を含む文字列は HTML として描画されます
// （set:html）。タグはそのまま残し、周りのテキストだけを翻訳してください。
// 製品名・アプリ用語・価格はすべての言語でそのままにします：
// SubLive、PiP、System Audio、Microphone、"Download Speech"、"Speech Ready"、
// "Download Pack"、"Pack Ready"、"Start Translation"、
// "Unlock SubLive Pro"、"Live Translation"、App Store、iOS 26.4+、
// トライアルのボタンは日本語に訳します：「3日間無料トライアルを開始」。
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
  footerDownload: "App Storeでダウンロード",
  footerPrivacy: "プライバシーポリシー",
  footerTerms: "利用規約",
  footerMoreApps: "その他のアプリ",
  footerAppTmirror: "TMirror — iPhoneをテスラの画面にミラーリング",
  footerAppSnapid: "SnapID — パスポート・証明写真",
  footerAppShrinkkit: "ShrinkKit — iPhoneで動画を圧縮",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhoneをブラウザにミラーリング",
  footerAppFinderx: "FinderX — MacのFinderで右クリック新規ファイル",
  footerAppStudFinder: "Stud Finder — 壁の中の柱・金属を探す",
  footerAppTools: "字幕ツール — SRT/VTT/ASS字幕の変換・結合",

  // App Store ボタン（ヒーロー、料金パネル、ガイド CTA で共通）。
  appStoreAria: "App StoreでSubLiveをダウンロード",
  ctaDownloadSmall: "App Storeで",
  ctaDownloadStrong: "ダウンロード",

  // ヒーロー。
  heroIconAlt: "SubLiveアプリアイコン — 青から紫へのグラデーションに白い波形とマイク",
  heroPill: "LIVE • iPhone向けPiP字幕",
  heroTitle: "SubLive — iPhoneのあらゆる動画にライブ字幕",
  heroAppStoreName: "App Store: “SubLive - Live Video Subtitles” • PiPオーディオ＆音声翻訳",
  heroLead: "あらゆる動画や音声にライブ字幕を表示し、あなたの言語へリアルタイムで翻訳します。端末内モードでは認識も翻訳もiPhone上で処理し、アップロードは一切しません。フローティングPiPウィンドウが、他のアプリに切り替えても翻訳を続けます。",
  heroCtaGuides: "ガイドを見る ↓",
  heroMetaTrial: "3日間無料トライアル",
  heroMetaIos: "iOS 26.4+",
  heroMetaPip: "フローティングPiPウィンドウ",
  heroMetaOnDevice: "オフラインでも使える",
  audioNoteBefore: "System Audioモードでは、SubLiveは",
  audioNoteStrong: "あらゆるアプリの音声",
  audioNoteAfter: "を取得します — 音声のみです。画面の映像を保存したり送信したりすることはありません。一時停止中の動画では字幕は出ず、保護された（DRM）コンテンツでは音声共有がブロックされる場合があります。",

  // スマホデモ（ラベルのみ — 字幕の文言はデモスクリプト内に直接書かれています）。
  demoAriaLabel: "App Storeのプレビュー画面をもとに再現したSubLiveデモ",
  demoPipPairZh: "EN → ZH • Live Translation • PiP",
  demoPipPairEs: "EN → ES • Live Translation • PiP",
  demoVidTitle: "開発者基調講演：リアルタイムの音声認識と翻訳",
  demoVidChan: "DevTalks Live",
  demoVidTags: "#AI #Tech",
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
  // デモ動画の下に表示する日本語字幕（デモ動画自体は英語音声です）。
  demoSubLong: "音声認識も翻訳も、あなたのスマホの中で行われます。オフラインでも使えて、音声がスマホの外に出ることはありません。",
  demoSubLine2: "この機能があれば、どんな動画もリアルタイムで理解できます。",
  demoPrevSrc: "A little closer to the world.",
  demoPrevTgt: "听见世界，理解彼此。",

  // 統計ストリップ。
  // 使い方。
  howKicker: "使い方",
  howTitle: "一度設定すれば、あとは再生するだけ。",
  howSub: "“Start Translation”が有効になるには、iPhoneに音声認識と翻訳の準備が必要です。2つのダウンロードを先に済ませてください。初回はインターネットが必要ですが、その後はオフラインで使えます。",
  step1Title: "Download Speech",
  step1Text: "SubLiveで<strong>“Download Speech”</strong>をタップし、<strong>“Speech Ready”</strong>と表示されるまで待ちます。音声言語の認識に必要なデータがインストールされます。",
  step2Title: "Download Pack",
  step2Text: "言語ペアの<strong>“Download Pack”</strong>（Check Pack）をタップし、<strong>“Pack Ready”</strong>になるまで待ちます。これは翻訳に必要な言語パックです。準備が整うまでStartは有効になりません。",
  step3Title: "Start Translation",
  step3Text: "下のモードを選び、言語を設定して<strong>“Start Translation”</strong>をタップします。字幕はフローティング<strong>“PiP”</strong>ウィンドウの<strong>“Live Translation”</strong>に表示されます。",
  resultTitle: "実際の画面",
  resultPickerCaption: "システムメニューでSubLiveを選ぶだけ。特別な設定は不要です。",
  resultLiveCaption: "字幕はアプリ内とピクチャインピクチャにリアルタイムで表示されます。",
  modeCardSystemUi: "System Audio — 動画やアプリの音声を翻訳",
  modeCardSystemTitle: "System Audio",
  modeCardSystemText: "他のアプリの音声を取得します — 音声のみで、画面の映像が保存・送信されることはありません。システムの選択画面でSubLiveを選び、「ブロードキャストを開始」をタップして、カウントダウンを待ちます。詳しい手順は下の各動画ガイドにあります。",
  modeCardMicUi: "Microphone — 周りの会話を翻訳",
  modeCardMicTitle: "Microphone",
  modeCardMicText: "iPhoneのマイクで会議や対面の会話を聞き取ります。共有の確認画面は出ません。マイクへのアクセスを許可して開始するだけです。",
  modeCardScreenUi: "画面翻訳 — 漫画モード",
  modeCardScreenTitle: "画面翻訳",
  modeCardScreenText: "v1.6で追加：画面翻訳の漫画モードは縦書きの日本語に対応し、未翻訳の漫画もページごとに読めます。ゲームや外国語アプリの画面文字にも使えます。",

  // System Audio 注意ボックス。
  noteTitle: "System Audioのできること・できないこと",
  noteBullet1: "<strong>他のアプリの音声のみ</strong>を取得します。画面の内容が保存・送信されることはありません。",
  noteBullet2: "<strong>一時停止中の動画では字幕は出ません</strong> — 翻訳する音声がないからです。",
  noteBullet3: "<strong>保護された（DRM）コンテンツでは音声共有がブロックされる場合があります</strong>。そのため、一部のアプリや動画では字幕が出ません。",
  noteBullet4: "選択した<strong>音声言語は、実際に話されている言語と一致している必要があります</strong>。",
  noteBullet5: "言語ペアは<strong>対応している組み合わせ</strong>でなければなりません。対応していない組み合わせは使えません。",

  // ガイドセクション。
  guidesKicker: "使い方ガイド",
  guidesTitle: "実際の使い方に合わせたガイド",
  guidesSub: "Weverse、TikTok、YouTubeはすべて同じ汎用のSystem Audioフローを使います。SubLiveにアプリごとの連携はありません。その他のガイドでは、Microphoneモード、オフライン利用、字幕のスタイル、履歴、トラブルシューティングを解説します。",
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
  pricingTitle: "数字の意味を正確に解説します",
  langPanelTitle: "言語について、正確に",
  langPanelText: "「20言語」とは、アプリの表示言語の一覧です — 翻訳できる言語数ではありません。音声認識と翻訳には、それぞれ別の数字があります。",
  fact1Value: "11",
  fact1Label: "認識用の音声言語",
  fact2Value: "21",
  fact2Label: "翻訳先として選べる言語",
  fact3Value: "20",
  fact3Label: "アプリ自体の表示言語",
  recogLine: "認識できる音声言語：中国語、英語（米国）、英語（英国）、日本語、韓国語、フランス語、ドイツ語、スペイン語、イタリア語、ポルトガル語（ブラジル）、ヒンディー語。",
  langCheck1: "選んだ音声言語は、話されている言語と一致させる必要があります",
  langCheck2: "言語ペアは対応している組み合わせでなければなりません",
  langCheck3: "開始前に、ペア用の音声リソースとパックをダウンロードしてください",
  tryPanelTitle: "SubLive Proを試す",
  tryPanelText: "iOS 26.4以降が必要です。ペイウォールで<strong>「3日間無料トライアルを開始」</strong>をタップして開始するか、<strong>“Unlock SubLive Pro”</strong>をタップして登録します。",
  tryCheck1: "SubLive Proの<strong>3日間無料トライアル</strong> — その後は<span style='white-space:nowrap'><strong>$2.99/month</strong>または<strong>$24.99/year</strong></span>",
  tryCheck2: "無料枠：最初は<strong>合計10分</strong>、その後は<strong>1日5分</strong>",
  tryCheck3: "使わなかった分は<strong>翌日に持ち越せません</strong>",
  tryCheck5: "iPhoneのサブスクリプション設定からいつでもキャンセルできます",
  searchHint: "App Storeで「SubLive - Live Video Subtitles」を検索 • sublive.ldtiger.com",

  // オフライン利用の注意ボックス。

  // ガイドページ。
  guideBack: "← すべてのガイド",
  wechatTipTitle: "Safari で開いてダウンロード",
  wechatTipText: "WeChat 内では App Store を開けません。右上の ··· をタップし、「Safari で開く」を選んでからダウンロードしてください。",
  wechatTipClose: "了解",
  guideCtaTitle: "次のライブで試してみましょう",
  subscribeTitle: "週1回の字幕のコツ",
  subscribeText: "週に1通、外国の番組をもっと楽しむための小さなコツをお届けします。字幕で見るべきドラマ、Weverseライブの追い方、iPhoneの字幕の裏ワザ。広告なし。いつでも解除できます。",
  subscribeEmailPlaceholder: "メールアドレス",
  subscribeButton: "無料で登録",
  guideCtaText: "3日間無料トライアルを開始 • Unlock SubLive Pro • iOS 26.4+",
  guideKeepReading: "続きを読む",

  // Homepage FAQ.
  faqTitle: "よくある質問",
  faqQ1: "無料でどのくらい使えますか？",
  faqA1: "最初に合計10分間、無料で使えます。その後は毎日5分間無料です。使い切れなかった分は翌日に繰り越されません。",
  faqQ2: "無料トライアルはどうなっていますか？",
  faqA2: "SubLive Proは3日間の無料トライアルから始まります。トライアル終了後は月額$2.99または年額$24.99です。解約はいつでもiPhoneの設定のサブスクリプションからできます。",
  faqQ3: "音声はアップロードされますか？",
  faqA3: "いいえ。音声認識も翻訳も、すべてお使いのiPhoneの中で行われます。音声が端末の外に出ることはありません。System Audioは他のアプリの音声だけを取得します。画面が保存・送信されることはありません。v1.5からはApple Speechと端末内Qwenエンジンを切り替えられます。唯一の例外は、Proユーザーが自分のSoniox APIキーを入れた場合で、そのクラウドモードでは音声がSonioxへ送られます。",
  faqQ4: "対応している言語を教えてください。",
  faqA4: "音声認識は11言語、翻訳先は21言語に対応しています。アプリの表示言語は20言語から選べます。",
  faqQ5: "どのiPhone・iOSバージョンが必要ですか？",
  faqA5: "iOS 26.4以降が必要です。",
  faqQ6: "Zoom会議やショートドラマでも使えますか？",
  faqA6: "はい。System AudioモードはZoom、Teams、Google Meetなどの会議アプリや、他のアプリのショートドラマ・動画にも使えます。同じ部屋での対面の会話にはMicrophoneモードを使ってください。",
  faqQ7: "漫画も翻訳できますか？",
  faqA7: "はい。v1.6から画面翻訳に漫画モードが加わり、縦書きの日本語に対応しました。まだ翻訳されていない漫画を読むときに便利です。",
};

export type Dict = typeof dict;

export default dict;
