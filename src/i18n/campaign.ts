// Copy for the /campaign/ page ("post your experience, get membership").
// One entry per site language; CampaignPage.astro renders it with the
// shared Layout and styles. Rules source:
// ~/workspace/goals/sublive-promotion/files/ugc-redeem-campaign-20261221.md
// Red lines: no prices, iOS 26.4+, offline claims carry the on-device-mode
// qualifier, no vertical-text/manga claims, rewards posting only — never
// ratings or positive reviews.

export const CAMPAIGN_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdyNsR4PsJmRB8NjrDlvEOYTW9VD0J58mgYHXYQUIzJqT4O2w/viewform';

export interface CampaignCopy {
  title: string;
  description: string;
  pill: string;
  h1: string;
  dek: string;
  tiersHeading: string;
  tiers: { big: string; label: string }[];
  tiersNote: string;
  howHeading: string;
  steps: { h: string; p: string }[];
  postHeading: string;
  postItems: string[];
  disclosureHeading: string;
  disclosureText: string;
  disclosureExample: string;
  submitHeading: string;
  submitText: string;
  /** Button label; empty string = no form button (DM submission). */
  submitButton: string;
  rulesHeading: string;
  rules: string[];
  note: string;
  ctaTitle: string;
  ctaText: string;
}

const en: CampaignCopy = {
  title: 'Post your experience, get membership — SubLive',
  description: 'Share an honest post about using SubLive: Live Video Subtitles and get membership free: 2 weeks for an approved post, +1 month at 20 likes, +1 year at 100 likes.',
  pill: 'Share & get membership',
  h1: 'Post your honest take. Get membership free.',
  dek: 'I built SubLive: Live Video Subtitles — live bilingual subtitles floating over livestreams and videos. Post how you actually use it, send me the link, and I will gift you membership. Criticism counts the same as praise.',
  tiersHeading: 'What you get',
  tiers: [
    { big: '2 weeks', label: 'Your post passes review' },
    { big: '+1 month', label: '20 natural likes within 14 days' },
    { big: '+1 year', label: '100 natural likes within 14 days' },
  ],
  tiersNote: 'The tiers stack: the 2 weeks come first, the rest are top-ups when your post reaches the like counts. First 100 posts. Auto-renewal is off on every code, so nothing is charged when the free period ends.',
  howHeading: 'How it works',
  steps: [
    { h: 'Use it for real', p: 'Watch something with SubLive — a livestream, a drama, a lecture, a meeting. Note your scene and your language pair, good or bad.' },
    { h: 'Post it', p: 'Post on X, TikTok, Instagram or wherever you usually post, with your own screenshot or screen recording and the disclosure line below at the start.' },
    { h: 'Send the link', p: 'Submit the form with your post link and email. I review within 48 hours and email your code. Hit 20 or 100 likes within 14 days? Submit the form again for the top-up.' },
  ],
  postHeading: 'What your post needs',
  postItems: [
    'Your own screenshot, screen recording or photo of SubLive in use — not the App Store page.',
    'The concrete scene: what you watched, which languages, what worked and what did not.',
    'The full app name, "SubLive: Live Video Subtitles", so readers can find it.',
    'The disclosure line below at the start, so readers know the post is part of this campaign.',
  ],
  disclosureHeading: 'Disclosure line (copy this, put it at the start)',
  disclosureText: 'Put this line at the start of your post. It keeps you and us on the right side of ad-disclosure rules, and readers trust the post more for it.',
  disclosureExample: "Posting as part of SubLive's share-your-experience campaign (the developer gifts membership for posts). This is my honest take.",
  submitHeading: 'Submit your post',
  submitText: 'One form per claim: first the 2 weeks, then again if you reach 20 or 100 likes within 14 days. Your code arrives by email; it is never posted in public comments.',
  submitButton: 'Submit your post link',
  rulesHeading: 'Ground rules',
  rules: [
    'This rewards posting, not positive reviews. Ratings and reviews play no part in it — write what you really think.',
    'One entry per person per tier. Posting on several platforms counts once, by your best post.',
    'Keep the post up for at least 30 days.',
    'Likes must be natural. Bought or exchanged likes get the base tier only.',
    'Copied text, stolen screenshots and bulk small-account posts are rejected. New accounts are welcome if the post is real.',
    'If a post does not pass, I will say which rule it missed; fix it and I will review once more.',
  ],
  note: 'SubLive needs iOS 26.4 or later. In on-device mode it runs offline and audio is not uploaded; the optional bring-your-own-key cloud mode is the exception. First use downloads the speech and language packs over the internet.',
  ctaTitle: 'Not using SubLive yet?',
  ctaText: 'Try it on the next livestream or episode you cannot follow, then post how it went.',
};

const zhCn: CampaignCopy = {
  title: '发帖换会员 — 随译 SubLive',
  description: '发一篇真实使用随译 SubLive 的笔记，审核通过送 2 周会员；14 天内点赞到 20 补送 1 个月，到 100 补送 1 年。吐槽也照样送。',
  pill: '发帖换会员',
  h1: '发篇真实体验，送会员',
  dek: '我是随译 SubLive 的开发者。它把直播、韩剧、油管、会议的声音实时翻成双语字幕，飘在画面上。发一篇你真实使用它的笔记，把链接私信我，审核通过就送会员。好用不好用都照实写，吐槽也照样送。',
  tiersHeading: '送什么',
  tiers: [
    { big: '2 周', label: '发帖审核通过' },
    { big: '+1 个月', label: '14 天内自然点赞到 20' },
    { big: '+1 年', label: '14 天内自然点赞到 100' },
  ],
  tiersNote: '三档是递进补送：先发 2 周，点赞达标再补。首期 100 个名额，发完为止。兑换码都关了自动续费，到期不扣款，放心兑换。',
  howHeading: '怎么参加',
  steps: [
    { h: '真用一次', p: '拿它看一场直播、一集剧、一节课或一次会议，记下你的场景和语言对，顺不顺手都行。' },
    { h: '发笔记', p: '在小红书发一篇，配你自己的使用画面。标题带场景词，比如 Weverse 直播、韩剧生肉；正文开头加上下面的披露句；再自己发一条首评「App Store 搜：随译 SubLive」。' },
    { h: '私信交链接', p: '私信我：帖子链接 + 你的邮箱。审核 48 小时内回复，通过后兑换码发到你邮箱。14 天内点赞到 20 或 100，再私信我补发。' },
  ],
  postHeading: '笔记要有什么',
  postItems: [
    '你自己的使用画面：录屏、截图或实拍，不要只贴商店页。',
    '具体场景：看什么、什么语言、哪里好用哪里不好用。',
    '正文写全名「随译 SubLive - 实时视频双语字幕离线翻译」，读者才搜得到。',
    '标题带场景词，首评自己发「App Store 搜：随译 SubLive」。',
    '正文开头加披露句（下面这句，照抄就行）。',
  ],
  disclosureHeading: '披露句（照抄这句，放正文开头）',
  disclosureText: '这句是让读者知道你参加了活动、有会员可领。写明了不算暗广，对你账号也安全。',
  disclosureExample: '参与随译 SubLive 发帖活动，开发者会送会员；下面是我自己的真实体验。',
  submitHeading: '怎么提交',
  submitText: '不用填表，两种方式任选：小红书私信「大脸猫🐱」（小红书号 7413978627，昵称有重名，认准小红书号）发「活动」两个字，附上帖子链接和邮箱；或者发邮件到 tiger00@muse.ai，标题写「发帖活动」，正文附上帖子链接和收码邮箱。顺带问一句：以后有新功能和活动，要不要邮件通知你？愿意就说一声，不愿意完全不影响领码。码一对一发到邮箱，不会贴在评论区。',
  submitButton: '',
  rulesHeading: '规则说清楚',
  rules: [
    '送的是发帖，不是好评。评分、评论跟活动无关，照实写就行。',
    '每人每档限领一次；多平台发帖只算最好的一篇。',
    '笔记至少保留 30 天。',
    '点赞要自然的。刷赞、互赞的只发基础档。',
    '盗图、复制文案、批量小号同文案直接拒。新号可以参加，质量标准不降。',
    '没通过我会说清哪条没过，改好可以重审一次。',
  ],
  note: '需要 iOS 26.4 或更高版本。端侧模式下离线运行、声音不上传；自带 key 的云端模式是例外。首次使用要先联网下好语音和语言包，之后端侧可离线。',
  ctaTitle: '还没用过随译 SubLive？',
  ctaText: '先拿它看一场听不懂的直播或一集生肉，再把体验写出来。',
};

const ja: CampaignCopy = {
  title: '投稿でメンバーシッププレゼント — SubLive',
  description: 'SubLive: リアルタイム動画字幕・同時翻訳を実際に使った感想を投稿すると、審査OKで2週間分のメンバーシップをプレゼント。14日以内にいいね20で+1か月、100で+1年。',
  pill: '投稿キャンペーン',
  h1: '使った感想を投稿して、メンバーシップをもらおう',
  dek: '「SubLive: リアルタイム動画字幕・同時翻訳」の開発者です。Weverseのライブやhololiveの生配信、韓国ドラマの音声を、その場で二言語字幕にして画面に浮かべます。実際に使った感想を投稿してリンクを送ってください。良い感想じゃなくても大丈夫です。',
  tiersHeading: 'プレゼント内容',
  tiers: [
    { big: '2週間', label: '投稿が審査OK' },
    { big: '+1か月', label: '14日以内にいいね20' },
    { big: '+1年', label: '14日以内にいいね100' },
  ],
  tiersNote: '特典は積み上がります。まず2週間、いいねが届いたら追加でお送りします。先着100件。コードは自動更新オフなので、期間が終わっても請求されません。',
  howHeading: '参加方法',
  steps: [
    { h: '実際に使ってみる', p: 'ライブ配信やドラマ、講義、会議など、字幕がほしい場面で使ってみてください。どの言語ペアで、どうだったかをメモしておくと書きやすいです。' },
    { h: '投稿する', p: 'XやInstagram、TikTokなど普段使っている場所に、自分のスクリーンショットや画面録画と一緒に投稿してください。冒頭に下のPR表記をお願いします。' },
    { h: 'リンクを送る', p: 'フォームに投稿リンクとメールアドレスを送ってください。48時間以内に審査して、コードをメールでお送りします。14日以内にいいね20／100に届いたら、もう一度フォームから申請してください。' },
  ],
  postHeading: '投稿に入れてほしいもの',
  postItems: [
    '自分の使用画面（スクリーンショット・画面録画・実写）。App Storeのページ画像だけはNGです。',
    '具体的なシーン：何を見て、どの言語で、どこが良くてどこがイマイチだったか。',
    'アプリ名は正式名「SubLive: リアルタイム動画字幕・同時翻訳」で。読んだ人が探せるように。',
    '投稿の冒頭に下のPR表記。',
  ],
  disclosureHeading: 'PR表記（冒頭にこのまま入れてください）',
  disclosureText: 'ステマ規制対応のため、キャンペーン参加であることを冒頭で分かるようにしてください。読む側の信頼にもつながります。',
  disclosureExample: '#PR 開発者からメンバーシップの提供を受けて投稿しています。感想は自分の実体験です。',
  submitHeading: '投稿リンクの送付',
  submitText: '申請は1回につき1フォームです。まず2週間分、いいね達成時にもう一度。コードはメールで一対一にお送りします。公開コメントに貼ることはありません。',
  submitButton: '投稿リンクを送る',
  rulesHeading: 'ルール',
  rules: [
    'お礼は投稿に対してで、良いレビューに対してではありません。評価やレビューは関係ありません。正直な感想で大丈夫です。',
    '1人1特典につき1回まで。複数プラットフォームに投稿した場合は一番良い投稿で数えます。',
    '投稿は30日以上残してください。',
    'いいねは自然なものだけが対象です。購入・交換したいいねは基本特典のみになります。',
    '画像の盗用、文章のコピー、量産アカウントの同一投稿は対象外です。新規アカウントでも、実体験なら参加できます。',
    '審査に通らなかった場合は理由をお伝えします。直していただければ再審査します。',
  ],
  note: 'iOS 26.4以降が必要です。端末内モードではオフラインで動き、音声はアップロードされません。自分のAPIキーを使うクラウドモードは例外です。初回は音声と言語パックのダウンロードにネット接続が必要です。',
  ctaTitle: 'まだ使ったことがない方へ',
  ctaText: '次のライブ配信や、字幕なしでは追えない動画で試してから、感想を書いてみてください。',
};

const ko: CampaignCopy = {
  title: '후기 올리고 멤버십 받기 — SubLive',
  description: 'SubLive: 실시간 영상 자막 & 동시 번역을 실제로 써본 후기를 올리면 심사 통과 시 2주 멤버십을 드립니다. 14일 안에 좋아요 20개면 1개월, 100개면 1년 추가.',
  pill: '후기 이벤트',
  h1: '솔직한 후기 올리고 멤버십 받아가세요',
  dek: 'SubLive: 실시간 영상 자막 & 동시 번역 개발자입니다. 일본 애니·버튜버 생방송이나 영어 강의 소리를 그 자리에서 이중 자막으로 띄워줍니다. 실제로 써본 후기를 올리고 링크를 보내주세요. 솔직한 후기면 비판도 괜찮아요.',
  tiersHeading: '드리는 혜택',
  tiers: [
    { big: '2주', label: '게시물 심사 통과' },
    { big: '+1개월', label: '14일 안에 좋아요 20개' },
    { big: '+1년', label: '14일 안에 좋아요 100개' },
  ],
  tiersNote: '혜택은 쌓입니다. 먼저 2주를 드리고, 좋아요가 닿으면 추가로 보내드립니다. 선착순 100명. 코드는 자동 갱신이 꺼져 있어 기간이 끝나도 결제되지 않습니다.',
  howHeading: '참여 방법',
  steps: [
    { h: '실제로 써보기', p: '생방송, 드라마, 강의, 회의처럼 자막이 필요한 장면에서 써보세요. 어떤 언어 쌍으로 어땠는지 메모해 두면 쓰기 편합니다.' },
    { h: '후기 올리기', p: 'X, 인스타그램, 틱톡 등 평소 쓰는 곳에 본인 스크린샷이나 화면 녹화와 함께 올려주세요. 맨 앞에 아래 광고 표기를 넣어주세요.' },
    { h: '링크 보내기', p: '폼에 게시물 링크와 이메일을 보내주세요. 48시간 안에 심사하고 코드를 이메일로 보내드립니다. 14일 안에 좋아요 20개/100개에 닿으면 폼을 다시 제출해 주세요.' },
  ],
  postHeading: '게시물에 들어가야 할 것',
  postItems: [
    '본인의 사용 화면(스크린샷·화면 녹화·실물 사진). App Store 페이지만 올리면 안 됩니다.',
    '구체적인 장면: 무엇을 봤고, 어떤 언어였고, 뭐가 좋고 뭐가 아쉬웠는지.',
    '앱 이름은 정식 명칭 "SubLive: 실시간 영상 자막 & 동시 번역"으로 써주세요. 읽는 사람이 찾을 수 있게요.',
    '게시물 맨 앞에 아래 광고 표기.',
  ],
  disclosureHeading: '광고 표기 (맨 앞에 그대로 넣어주세요)',
  disclosureText: '공정위 지침상 이벤트 참여 사실은 게시물 맨 앞에서 바로 보여야 합니다. 읽는 사람의 신뢰에도 도움이 됩니다.',
  disclosureExample: '#광고 개발자로부터 멤버십을 제공받아 작성한 후기입니다. 내용은 제 실제 사용 경험입니다.',
  submitHeading: '게시물 링크 제출',
  submitText: '신청 한 번에 폼 하나입니다. 먼저 2주분, 좋아요 달성 시 다시 제출해 주세요. 코드는 이메일로 일대일로 보내드리며, 공개 댓글에 올리지 않습니다.',
  submitButton: '게시물 링크 제출하기',
  rulesHeading: '규칙',
  rules: [
    '보상은 게시물에 대한 것이지, 좋은 리뷰에 대한 것이 아닙니다. 평점·리뷰와는 관계없으니 솔직하게 써주세요.',
    '1인당 혜택별 1회까지. 여러 플랫폼에 올리면 가장 좋은 게시물 하나로 셉니다.',
    '게시물은 30일 이상 유지해 주세요.',
    '좋아요는 자연스러운 것만 인정합니다. 구매·맞좋아요는 기본 혜택만 드립니다.',
    '이미지 도용, 글 복사, 양산 계정의 동일 게시물은 제외됩니다. 새 계정도 실제 후기면 참여할 수 있습니다.',
    '심사에 통과하지 못하면 이유를 알려드립니다. 수정해 주시면 다시 심사해 드릴게요.',
  ],
  note: 'iOS 26.4 이상이 필요합니다. 기기 내 모드에서는 오프라인으로 동작하고 음성은 업로드되지 않습니다. 본인 API 키를 쓰는 클라우드 모드는 예외입니다. 처음 쓸 때는 음성·언어 팩 다운로드에 인터넷이 필요합니다.',
  ctaTitle: '아직 안 써보셨다면',
  ctaText: '다음 생방송이나 자막 없이는 따라가기 힘든 영상에서 먼저 써보고 후기를 남겨주세요.',
};

const es: CampaignCopy = {
  title: 'Publica tu experiencia y consigue membresía — SubLive',
  description: 'Comparte una publicación honesta sobre SubLive: Subtítulos en Vivo y consigue membresía gratis: 2 semanas si pasa la revisión, +1 mes con 20 me gusta, +1 año con 100.',
  pill: 'Comparte y consigue membresía',
  h1: 'Publica tu opinión honesta. Membresía gratis.',
  dek: 'Soy el desarrollador de SubLive: Subtítulos en Vivo: subtítulos bilingües en directo flotando sobre vídeos y directos. Publica cómo lo usas de verdad, mándame el enlace y te regalo membresía. Las críticas valen igual que los elogios.',
  tiersHeading: 'Qué consigues',
  tiers: [
    { big: '2 semanas', label: 'Tu publicación pasa la revisión' },
    { big: '+1 mes', label: '20 me gusta naturales en 14 días' },
    { big: '+1 año', label: '100 me gusta naturales en 14 días' },
  ],
  tiersNote: 'Los niveles se suman: primero las 2 semanas y luego los extras al llegar a los me gusta. Primeras 100 publicaciones. Todos los códigos tienen la renovación automática desactivada: no se cobra nada al terminar el periodo gratuito.',
  howHeading: 'Cómo funciona',
  steps: [
    { h: 'Úsalo de verdad', p: 'Mira algo con SubLive: un directo, una serie, una clase, una reunión. Apunta tu escena y tu par de idiomas, salga bien o mal.' },
    { h: 'Publícalo', p: 'Publica en X, TikTok, Instagram o donde suelas publicar, con tu propia captura o grabación de pantalla y la línea de divulgación de abajo al principio.' },
    { h: 'Manda el enlace', p: 'Envía el formulario con el enlace y tu correo. Reviso en 48 horas y te mando el código por correo. ¿20 o 100 me gusta en 14 días? Envía el formulario otra vez para el extra.' },
  ],
  postHeading: 'Qué debe tener tu publicación',
  postItems: [
    'Tu propia captura, grabación o foto de SubLive en uso, no la página del App Store.',
    'La escena concreta: qué viste, qué idiomas, qué funcionó y qué no.',
    'El nombre completo, "SubLive: Subtítulos en Vivo", para que quien lo lea pueda encontrarlo.',
    'La línea de divulgación de abajo al principio, para que se sepa que participas en esta campaña.',
  ],
  disclosureHeading: 'Línea de divulgación (cópiala, ponla al principio)',
  disclosureText: 'Pon esta línea al principio de tu publicación. Cumple las normas de publicidad y quien te lee confía más en lo que cuentas.',
  disclosureExample: 'Publico como parte de la campaña de SubLive de compartir tu experiencia (el desarrollador regala membresía por publicar). Es mi opinión honesta.',
  submitHeading: 'Envía tu publicación',
  submitText: 'Un formulario por solicitud: primero las 2 semanas y otra vez si llegas a 20 o 100 me gusta en 14 días. El código llega por correo, nunca en comentarios públicos.',
  submitButton: 'Enviar el enlace de mi publicación',
  rulesHeading: 'Reglas claras',
  rules: [
    'Esto premia publicar, no las reseñas positivas. Las valoraciones no cuentan para nada: escribe lo que piensas de verdad.',
    'Una vez por persona y nivel. Publicar en varias plataformas cuenta una vez, por tu mejor publicación.',
    'Mantén la publicación al menos 30 días.',
    'Los me gusta deben ser naturales. Los comprados o intercambiados solo dan el nivel base.',
    'Texto copiado, capturas robadas y publicaciones en masa de cuentas pequeñas quedan fuera. Las cuentas nuevas pueden participar si la publicación es real.',
    'Si no pasa, te digo qué regla falló; lo corriges y lo reviso una vez más.',
  ],
  note: 'SubLive necesita iOS 26.4 o posterior. En modo en el dispositivo funciona sin conexión y el audio no se sube; el modo en la nube con tu propia clave es la excepción. El primer uso descarga los paquetes de voz e idioma por internet.',
  ctaTitle: '¿Aún no usas SubLive?',
  ctaText: 'Pruébalo en el próximo directo o episodio que no puedas seguir y luego cuenta cómo fue.',
};

const de: CampaignCopy = {
  title: 'Erfahrung posten, Mitgliedschaft bekommen — SubLive',
  description: 'Poste ehrlich, wie du SubLive: Live-Video-Untertitel nutzt, und bekomme Mitgliedschaft geschenkt: 2 Wochen nach Prüfung, +1 Monat ab 20 Likes, +1 Jahr ab 100 Likes.',
  pill: 'Posten & Mitgliedschaft bekommen',
  h1: 'Poste deine ehrliche Erfahrung. Mitgliedschaft gibt es gratis.',
  dek: 'Ich habe SubLive: Live-Video-Untertitel gebaut — zweisprachige Live-Untertitel, die über Livestreams und Videos schweben. Poste, wie du es wirklich nutzt, schick mir den Link, und ich schenke dir Mitgliedschaft. Kritik zählt genauso wie Lob.',
  tiersHeading: 'Das bekommst du',
  tiers: [
    { big: '2 Wochen', label: 'Dein Post besteht die Prüfung' },
    { big: '+1 Monat', label: '20 echte Likes innerhalb von 14 Tagen' },
    { big: '+1 Jahr', label: '100 echte Likes innerhalb von 14 Tagen' },
  ],
  tiersNote: 'Die Stufen addieren sich: erst die 2 Wochen, dann die Extras bei den Like-Zielen. Die ersten 100 Posts. Bei allen Codes ist die automatische Verlängerung aus — nach der Gratiszeit wird nichts abgebucht.',
  howHeading: 'So läuft es',
  steps: [
    { h: 'Wirklich benutzen', p: 'Schau dir etwas mit SubLive an: einen Livestream, eine Serie, eine Vorlesung, ein Meeting. Notiere deine Szene und dein Sprachpaar — ob es gut lief oder nicht.' },
    { h: 'Posten', p: 'Poste auf X, TikTok, Instagram oder wo du sonst postest, mit deinem eigenen Screenshot oder Screenrecording und der Kennzeichnung unten.' },
    { h: 'Link schicken', p: 'Schick das Formular mit Post-Link und E-Mail. Ich prüfe innerhalb von 48 Stunden und maile dir den Code. 20 oder 100 Likes in 14 Tagen? Formular einfach noch einmal schicken.' },
  ],
  postHeading: 'Das muss dein Post enthalten',
  postItems: [
    'Deinen eigenen Screenshot, dein Screenrecording oder Foto von SubLive im Einsatz — nicht die App-Store-Seite.',
    'Die konkrete Szene: was du geschaut hast, welche Sprachen, was funktioniert hat und was nicht.',
    'Den vollen App-Namen „SubLive: Live-Video-Untertitel“, damit Leser sie finden.',
    'Die Kennzeichnung unten, damit klar ist, dass der Post zu dieser Aktion gehört.',
  ],
  disclosureHeading: 'Kennzeichnung (einfach kopieren)',
  disclosureText: 'Setze diese Zeile in deinen Post. So ist die Werbung als solche erkennbar, und Leser vertrauen deinem Post mehr.',
  disclosureExample: 'Werbung: Ich poste im Rahmen der SubLive-Aktion „Erfahrung teilen“ (der Entwickler verschenkt Mitgliedschaft für Posts). Das ist meine ehrliche Meinung.',
  submitHeading: 'Post einreichen',
  submitText: 'Ein Formular pro Anspruch: erst die 2 Wochen, dann noch einmal bei 20 oder 100 Likes innerhalb von 14 Tagen. Der Code kommt per E-Mail, nie in öffentlichen Kommentaren.',
  submitButton: 'Post-Link einreichen',
  rulesHeading: 'Klare Regeln',
  rules: [
    'Belohnt wird das Posten, nicht positive Bewertungen. Sterne und Rezensionen spielen keine Rolle — schreib, was du wirklich denkst.',
    'Einmal pro Person und Stufe. Posts auf mehreren Plattformen zählen einmal, nach deinem besten Post.',
    'Lass den Post mindestens 30 Tage stehen.',
    'Likes müssen echt sein. Gekaufte oder getauschte Likes geben nur die Basisstufe.',
    'Kopierte Texte, geklaute Screenshots und Massenposts von Kleinkonten fallen raus. Neue Konten dürfen mitmachen, wenn der Post echt ist.',
    'Wenn ein Post nicht durchgeht, sage ich dir, welche Regel gefehlt hat; korrigiere sie, und ich prüfe noch einmal.',
  ],
  note: 'SubLive braucht iOS 26.4 oder neuer. Im Modus auf dem Gerät läuft es offline und Audio wird nicht hochgeladen; der optionale Cloud-Modus mit eigenem Schlüssel ist die Ausnahme. Beim ersten Start lädt die App Sprachpakete über das Internet.',
  ctaTitle: 'SubLive noch nicht ausprobiert?',
  ctaText: 'Teste es beim nächsten Livestream oder der nächsten Folge, der du nicht folgen kannst — und poste dann, wie es lief.',
};

const fr: CampaignCopy = {
  title: 'Publiez votre expérience, recevez l’abonnement — SubLive',
  description: 'Partagez un post honnête sur SubLive : Sous-titres en Direct et recevez l’abonnement gratuit : 2 semaines après validation, +1 mois à 20 mentions J’aime, +1 an à 100.',
  pill: 'Partagez et recevez l’abonnement',
  h1: 'Publiez votre avis honnête. Abonnement offert.',
  dek: 'J’ai créé SubLive : Sous-titres en Direct — des sous-titres bilingues en direct qui flottent sur les lives et les vidéos. Publiez comment vous l’utilisez vraiment, envoyez-moi le lien, et je vous offre l’abonnement. Les critiques comptent autant que les compliments.',
  tiersHeading: 'Ce que vous recevez',
  tiers: [
    { big: '2 semaines', label: 'Votre post passe la validation' },
    { big: '+1 mois', label: '20 mentions J’aime naturelles en 14 jours' },
    { big: '+1 an', label: '100 mentions J’aime naturelles en 14 jours' },
  ],
  tiersNote: 'Les paliers s’additionnent : d’abord les 2 semaines, puis les bonus aux seuils de mentions J’aime. 100 premiers posts. Le renouvellement automatique est désactivé sur tous les codes : rien n’est débité à la fin de la période offerte.',
  howHeading: 'Comment ça marche',
  steps: [
    { h: 'Utilisez-le pour de vrai', p: 'Regardez quelque chose avec SubLive : un live, une série, un cours, une réunion. Notez votre scène et votre paire de langues, que ça se passe bien ou non.' },
    { h: 'Publiez', p: 'Publiez sur X, TikTok, Instagram ou là où vous publiez d’habitude, avec votre propre capture ou enregistrement d’écran et la mention ci-dessous.' },
    { h: 'Envoyez le lien', p: 'Envoyez le formulaire avec le lien du post et votre e-mail. Je valide sous 48 heures et je vous envoie le code par e-mail. 20 ou 100 mentions J’aime en 14 jours ? Renvoyez le formulaire pour le bonus.' },
  ],
  postHeading: 'Ce que votre post doit contenir',
  postItems: [
    'Votre propre capture, enregistrement ou photo de SubLive en usage — pas la page de l’App Store.',
    'La scène concrète : ce que vous avez regardé, quelles langues, ce qui a marché et ce qui n’a pas marché.',
    'Le nom complet, « SubLive : Sous-titres en Direct », pour que vos lecteurs puissent la trouver.',
    'La mention ci-dessous, pour qu’on sache que le post fait partie de cette campagne.',
  ],
  disclosureHeading: 'Mention à copier',
  disclosureText: 'Mettez cette ligne dans votre post. Elle respecte les règles de transparence publicitaire, et vos lecteurs vous croiront davantage.',
  disclosureExample: 'Collaboration commerciale : je publie dans le cadre de la campagne SubLive « partagez votre expérience » (le développeur offre l’abonnement contre des posts). C’est mon avis honnête.',
  submitHeading: 'Envoyer votre post',
  submitText: 'Un formulaire par demande : d’abord les 2 semaines, puis à nouveau à 20 ou 100 mentions J’aime sous 14 jours. Le code arrive par e-mail, jamais en commentaire public.',
  submitButton: 'Envoyer le lien de mon post',
  rulesHeading: 'Les règles, en clair',
  rules: [
    'On récompense le post, pas les avis positifs. Les notes et les avis ne jouent aucun rôle : écrivez ce que vous pensez vraiment.',
    'Une fois par personne et par palier. Publier sur plusieurs plateformes compte une fois, selon votre meilleur post.',
    'Gardez le post en ligne au moins 30 jours.',
    'Les mentions J’aime doivent être naturelles. Achetées ou échangées, elles ne donnent que le palier de base.',
    'Texte copié, captures volées et posts en masse de petits comptes sont refusés. Les nouveaux comptes sont bienvenus si le post est réel.',
    'Si un post ne passe pas, je vous dirai quelle règle manquait ; corrigez-la et je revalide une fois.',
  ],
  note: 'SubLive demande iOS 26.4 ou plus récent. En mode sur l’appareil, il fonctionne hors ligne et l’audio n’est pas envoyé ; le mode cloud avec votre propre clé est l’exception. Au premier usage, les packs vocaux et de langue se téléchargent via internet.',
  ctaTitle: 'Vous n’utilisez pas encore SubLive ?',
  ctaText: 'Essayez-le sur le prochain live ou épisode que vous ne pouvez pas suivre, puis racontez comment ça s’est passé.',
};

const ptBr: CampaignCopy = {
  title: 'Poste sua experiência e ganhe assinatura — SubLive',
  description: 'Compartilhe um post honesto sobre o SubLive: Legendas ao Vivo e ganhe assinatura grátis: 2 semanas após a revisão, +1 mês com 20 curtidas, +1 ano com 100.',
  pill: 'Compartilhe e ganhe assinatura',
  h1: 'Poste sua opinião sincera. Assinatura grátis.',
  dek: 'Eu criei o SubLive: Legendas ao Vivo — legendas bilíngues em tempo real flutuando sobre lives e vídeos. Poste como você usa de verdade, me mande o link e eu te dou assinatura. Crítica vale o mesmo que elogio.',
  tiersHeading: 'O que você ganha',
  tiers: [
    { big: '2 semanas', label: 'Seu post passa na revisão' },
    { big: '+1 mês', label: '20 curtidas naturais em 14 dias' },
    { big: '+1 ano', label: '100 curtidas naturais em 14 dias' },
  ],
  tiersNote: 'Os níveis somam: primeiro as 2 semanas, depois os bônus ao bater as curtidas. Primeiros 100 posts. Todos os códigos têm a renovação automática desligada: nada é cobrado quando o período grátis acaba.',
  howHeading: 'Como funciona',
  steps: [
    { h: 'Use de verdade', p: 'Assista a algo com o SubLive: uma live, uma série, uma aula, uma reunião. Anote sua cena e seu par de idiomas, tenha dado certo ou não.' },
    { h: 'Poste', p: 'Poste no X, TikTok, Instagram ou onde você costuma postar, com sua própria captura ou gravação de tela e a linha de divulgação abaixo.' },
    { h: 'Mande o link', p: 'Envie o formulário com o link do post e seu e-mail. Reviso em até 48 horas e mando o código por e-mail. Bateu 20 ou 100 curtidas em 14 dias? Envie o formulário de novo para o bônus.' },
  ],
  postHeading: 'O que seu post precisa ter',
  postItems: [
    'Sua própria captura, gravação ou foto do SubLive em uso — não a página da App Store.',
    'A cena concreta: o que você assistiu, quais idiomas, o que funcionou e o que não funcionou.',
    'O nome completo, "SubLive: Legendas ao Vivo", para quem lê conseguir encontrar.',
    'A linha de divulgação abaixo, para ficar claro que o post faz parte desta campanha.',
  ],
  disclosureHeading: 'Linha de divulgação (copie esta)',
  disclosureText: 'Coloque esta linha no seu post. Ela cumpre as regras de publicidade e quem lê confia mais no que você conta.',
  disclosureExample: '#publi Postando como parte da campanha do SubLive de compartilhar sua experiência (o desenvolvedor dá assinatura por posts). Esta é minha opinião sincera.',
  submitHeading: 'Envie seu post',
  submitText: 'Um formulário por pedido: primeiro as 2 semanas, depois de novo ao bater 20 ou 100 curtidas em 14 dias. O código chega por e-mail, nunca em comentários públicos.',
  submitButton: 'Enviar o link do meu post',
  rulesHeading: 'Regras claras',
  rules: [
    'A recompensa é pelo post, não por avaliação positiva. Notas e avaliações não contam para nada: escreva o que você pensa de verdade.',
    'Uma vez por pessoa por nível. Postar em várias plataformas conta uma vez, pelo seu melhor post.',
    'Mantenha o post no ar por pelo menos 30 dias.',
    'As curtidas precisam ser naturais. Compradas ou trocadas só dão o nível base.',
    'Texto copiado, captura roubada e posts em massa de contas pequenas ficam de fora. Contas novas podem participar se o post for real.',
    'Se não passar, eu digo qual regra faltou; você corrige e eu reviso mais uma vez.',
  ],
  note: 'O SubLive precisa do iOS 26.4 ou posterior. No modo no aparelho, funciona offline e o áudio não é enviado; o modo na nuvem com sua própria chave é a exceção. No primeiro uso, os pacotes de voz e idioma são baixados pela internet.',
  ctaTitle: 'Ainda não usa o SubLive?',
  ctaText: 'Teste na próxima live ou episódio que você não consegue acompanhar e depois conte como foi.',
};

const zhTw: CampaignCopy = {
  title: '發文換會員 — 隨譯 SubLive',
  description: '發一篇真實使用隨譯 SubLive 的貼文，審核通過送 2 週會員；14 天內按讚到 20 補送 1 個月，到 100 補送 1 年。吐槽也照樣送。',
  pill: '發文換會員',
  h1: '發篇真實體驗，送會員',
  dek: '我是隨譯 SubLive 的開發者。它把直播、韓劇、YouTube、會議的聲音即時翻成雙語字幕，浮在畫面上。發一篇你真實使用它的貼文，把連結傳給我，審核通過就送會員。好不好用都照實寫，吐槽也照樣送。',
  tiersHeading: '送什麼',
  tiers: [
    { big: '2 週', label: '發文審核通過' },
    { big: '+1 個月', label: '14 天內自然按讚到 20' },
    { big: '+1 年', label: '14 天內自然按讚到 100' },
  ],
  tiersNote: '三檔是遞進補送：先發 2 週，按讚達標再補。首期 100 個名額，送完為止。兌換碼都關了自動續訂，到期不扣款，放心兌換。',
  howHeading: '怎麼參加',
  steps: [
    { h: '真用一次', p: '拿它看一場直播、一集劇、一堂課或一次會議，記下你的場景和語言組合，順不順手都行。' },
    { h: '發貼文', p: '在 Threads、IG、X 或你平常發文的地方發一篇，配你自己的使用畫面，標題帶上你的場景（例如 Weverse 直播、韓劇生肉），文首加上下面的揭露句。' },
    { h: '傳連結給我', p: '填表單附上貼文連結和你的信箱。審核 48 小時內回覆，通過後兌換碼寄到你信箱。14 天內按讚到 20 或 100，再填一次表單補發。' },
  ],
  postHeading: '貼文要有什麼',
  postItems: [
    '你自己的使用畫面：錄影、截圖或實拍，不要只貼商店頁。',
    '具體場景：看什麼、什麼語言、哪裡好用哪裡不好用。',
    '內文寫全名「隨譯 SubLive - 即時影片雙語字幕離線翻譯」，讀者才搜得到。',
    '文首加揭露句（下面這句，照抄就行）。',
  ],
  disclosureHeading: '揭露句（照抄這句，放文首）',
  disclosureText: '這句是讓讀者知道你參加了活動、有會員可領。寫明了不算業配暗廣，對你帳號也安全。',
  disclosureExample: '參與隨譯 SubLive 發文活動，開發者會送會員；下面是我自己的真實體驗。',
  submitHeading: '怎麼提交',
  submitText: '填表單附上貼文連結和信箱就好。領 2 週填一次，按讚達標補發再填一次。碼一對一寄到信箱，不會貼在公開留言區。',
  submitButton: '提交貼文連結',
  rulesHeading: '規則說清楚',
  rules: [
    '送的是發文，不是好評。評分、評論跟活動無關，照實寫就行。',
    '每人每檔限領一次；多平台發文只算最好的一篇。',
    '貼文至少保留 30 天。',
    '按讚要自然的。買讚、互讚的只發基礎檔。',
    '盜圖、複製文案、批量小帳號同文案直接拒。新帳號可以參加，品質標準不降。',
    '沒通過我會說清哪條沒過，改好可以重審一次。',
  ],
  note: '需要 iOS 26.4 或更高版本。裝置端模式下離線運行、聲音不上傳；自帶 key 的雲端模式是例外。首次使用要先連網下載語音和語言包，之後裝置端可離線。',
  ctaTitle: '還沒用過隨譯 SubLive？',
  ctaText: '先拿它看一場聽不懂的直播或一集生肉，再把體驗寫出來。',
};

const COPY: Record<string, CampaignCopy> = {
  en,
  ja,
  ko,
  es,
  de,
  fr,
  'pt-br': ptBr,
  'zh-tw': zhTw,
  'zh-cn': zhCn,
};

export function getCampaignCopy(lang: string): CampaignCopy {
  return COPY[lang] ?? en;
}

// Example post per language: a reference for participants, written like a
// real user post (scene-first title, one honest flaw, disclosure placed
// where that language's rules want it). Participants must write their own
// experience — copying the example is rejected under the ground rules.
export interface CampaignExample {
  heading: string;
  intro: string;
  /** Label shown before the example title, e.g. "Title". */
  titleLabel: string;
  postTitle: string;
  /** Example body paragraphs; disclosure line sits inside where required. */
  body: string[];
  /** Placement notes under the example (disclosure / first comment). */
  notes: string[];
}

const EXAMPLES: Record<string, CampaignExample> = {
  en: {
    heading: 'Example post',
    intro: 'This is just a reference for the shape of it — write your own experience in your own words. Copying this text gets rejected.',
    titleLabel: 'Hook',
    postTitle: 'Watched a Weverse live without waiting for translations for the first time',
    body: [
      "Posting as part of SubLive's share-your-experience campaign (the developer gifts membership for posts). This is my honest take.",
      'Usually I just guess through the whole live and catch up from fan translations the next day. Last night I turned subtitles on before it started: Korean audio with English underneath, floating over the video. When they started talking about the new song, I actually followed it in real time.',
      'Honest flaw: when they talk over each other fast, the subtitles lag a beat, and names sometimes come out weird. But not waiting a day for translations is enough for me.',
      'I use SubLive: Live Video Subtitles. In on-device mode the audio is not uploaded. Do you wait for translations or watch live?',
    ],
    notes: ['Disclosure line: at the start of the post, as shown.', 'First reply (yours): link the App Store page so people can find it.'],
  },
  'zh-cn': {
    heading: '参考范文',
    intro: '这是参考写法，照你的真实体验写，别复制原文——复制的会被拒。',
    titleLabel: '标题',
    postTitle: 'Weverse直播听不懂，昨晚终于跟上了',
    body: [
      '参与随译 SubLive 发帖活动，开发者会送会员；下面是我自己的真实体验。',
      '以前看直播全靠猜，大家都在笑我还在等切片翻译。昨晚开播前把字幕开好，韩语原声加中文翻译两行飘在画面下面，聊到新歌那段第一次实时跟上了。',
      '说下缺点：语速太快的时候字幕会慢半拍，专有名词偶尔翻得怪。但不用等事后翻译这点，对我够了。',
      '我用的是随译 SubLive - 实时视频双语字幕离线翻译，端侧模式下声音不上传。你们看直播是等切片还是实时翻？',
    ],
    notes: [
      '披露句（正文开头）：参与随译 SubLive 发帖活动，开发者会送会员；下面是我自己的真实体验。',
      '首评（自己发）：App Store 搜：随译 SubLive。iPhone 要 iOS 26.4 以上。',
    ],
  },
  ja: {
    heading: '投稿の参考例',
    intro: 'あくまで書き方の参考です。自分の実体験を自分の言葉で書いてください。この文章のコピーは対象外になります。',
    titleLabel: '見出し',
    postTitle: 'Weverseのライブ、翻訳を待たずに最後まで見られた',
    body: [
      '#PR 開発者からメンバーシップの提供を受けて投稿しています。感想は自分の実体験です。',
      'いつもは切り抜きの翻訳が出るまで内容が分からなかったけど、昨日のライブは開始前に字幕をオンにして、韓国語の音声に日本語字幕が重なって流れる形で最後まで追えました。雑談のオチで一緒に笑えたのが初めてで嬉しかったです。',
      '正直な不満：早口で被せてくると字幕が少し遅れます。固有名詞もたまに変です。それでも「待たなくていい」だけで十分でした。',
      '使っているのは「SubLive: リアルタイム動画字幕・同時翻訳」。端末内モードでは音声はアップロードされません。みなさんは切り抜き待ち派ですか、リアルタイム派ですか？',
    ],
    notes: ['PR表記：投稿の冒頭に置く（上の例のとおり）。', '自分の最初の返信にApp Storeへのリンクを付けると探してもらいやすいです。'],
  },
  ko: {
    heading: '게시물 예시',
    intro: '쓰는 방식만 참고하세요. 본인 경험을 본인 말로 써야 합니다. 이 글을 복사하면 제외됩니다.',
    titleLabel: '제목',
    postTitle: '일본 버튜버 생방송, 번역 기다리지 않고 끝까지 봤어요',
    body: [
      '#광고 개발자로부터 멤버십을 제공받아 작성한 후기입니다. 내용은 제 실제 사용 경험입니다.',
      '평소엔 번역 클립이 올라올 때까지 무슨 말인지 몰랐는데, 어제 생방송은 시작 전에 자막을 켜 두니 일본어 음성 아래 한국어 자막이 같이 떠서 끝까지 따라갔어요. 잡담 개그에 같이 웃은 건 처음이었어요.',
      '솔직한 단점: 말이 빨라지고 겹치면 자막이 반 박자 늦어요. 고유명사도 가끔 이상하게 나옵니다. 그래도 기다리지 않아도 된다는 것만으로 충분했어요.',
      '쓰는 앱은 "SubLive: 실시간 영상 자막 & 동시 번역"이에요. 기기 내 모드에서는 음성이 업로드되지 않습니다. 여러분은 번역 클립 기다리는 편인가요, 실시간으로 보는 편인가요?',
    ],
    notes: ['광고 표기: 게시물 맨 앞에 두기 (위 예시처럼).', '본인 첫 댓글에 App Store 링크를 달면 찾기 쉬워요.'],
  },
  es: {
    heading: 'Publicación de ejemplo',
    intro: 'Esto es solo una referencia de cómo escribirla: cuenta tu experiencia con tus palabras. Copiar este texto queda fuera.',
    titleLabel: 'Título',
    postTitle: 'Vi un directo en coreano sin esperar a las traducciones de fans',
    body: [
      'Publico como parte de la campaña de SubLive de compartir tu experiencia (el desarrollador regala membresía por publicar). Es mi opinión honesta.',
      'Normalmente veo los directos adivinando y al día siguiente busco la traducción. Anoche activé los subtítulos antes de empezar: audio en coreano con español debajo, flotando sobre el vídeo. Cuando hablaron de la canción nueva, lo seguí en directo por primera vez.',
      'Fallo honesto: si hablan muy rápido y a la vez, los subtítulos llegan un poco tarde, y los nombres a veces salen raros. Pero no esperar un día me compensa.',
      'Uso SubLive: Subtítulos en Vivo. En modo en el dispositivo el audio no se sube. ¿Vosotros esperáis la traducción o lo veis en directo?',
    ],
    notes: ['Línea de divulgación: al principio de la publicación, como en el ejemplo.', 'Tu primer comentario: enlace al App Store para que lo encuentren.'],
  },
  de: {
    heading: 'Beispiel-Post',
    intro: 'Nur eine Referenz für die Form — schreib deine eigene Erfahrung in deinen Worten. Diesen Text zu kopieren führt zum Ausschluss.',
    titleLabel: 'Titel',
    postTitle: 'Koreanischen Livestream geschaut, ohne auf Fan-Übersetzungen zu warten',
    body: [
      'Werbung: Ich poste im Rahmen der SubLive-Aktion „Erfahrung teilen“ (der Entwickler verschenkt Mitgliedschaft für Posts). Das ist meine ehrliche Meinung.',
      'Normalerweise rate ich mich durch den Stream und lese die Übersetzung am nächsten Tag. Gestern habe ich die Untertitel vor dem Start angemacht: koreanischer Ton mit Deutsch darunter, schwebend über dem Video. Als es um den neuen Song ging, war ich zum ersten Mal live dabei.',
      'Ehrlicher Nachteil: Wenn alle schnell durcheinanderreden, hinken die Untertitel einen Moment hinterher, und Namen kommen manchmal komisch raus. Aber nicht einen Tag warten zu müssen reicht mir.',
      'Ich nutze „SubLive: Live-Video-Untertitel“. Im Modus auf dem Gerät wird kein Audio hochgeladen. Wartet ihr auf Übersetzungen oder schaut ihr live?',
    ],
    notes: ['Kennzeichnung: am Anfang des Posts, wie im Beispiel.', 'Dein erster Kommentar: Link in den App Store, damit man die App findet.'],
  },
  fr: {
    heading: 'Exemple de post',
    intro: 'C’est juste une référence pour la forme : racontez votre expérience avec vos mots. Copier ce texte entraîne un refus.',
    titleLabel: 'Titre',
    postTitle: 'J’ai regardé un live coréen sans attendre les traductions de fans',
    body: [
      'Collaboration commerciale : je publie dans le cadre de la campagne SubLive « partagez votre expérience » (le développeur offre l’abonnement contre des posts). C’est mon avis honnête.',
      'D’habitude je devine pendant tout le live et je lis la traduction le lendemain. Hier soir j’ai activé les sous-titres avant le début : audio coréen avec le français en dessous, en surimpression sur la vidéo. Quand ils ont parlé de la nouvelle chanson, j’ai suivi en direct pour la première fois.',
      'Défaut honnête : quand ça parle vite et en même temps, les sous-titres ont un temps de retard, et les noms sortent parfois bizarrement. Mais ne pas attendre un jour me suffit.',
      'J’utilise « SubLive : Sous-titres en Direct ». En mode sur l’appareil, l’audio n’est pas envoyé. Vous attendez les traductions ou vous regardez en direct ?',
    ],
    notes: ['Mention : au début du post, comme dans l’exemple.', 'Votre premier commentaire : le lien App Store pour qu’on la trouve.'],
  },
  'pt-br': {
    heading: 'Post de exemplo',
    intro: 'Isto é só uma referência de como escrever: conte sua experiência com suas palavras. Copiar este texto fica de fora.',
    titleLabel: 'Título',
    postTitle: 'Assisti a uma live coreana sem esperar tradução de fã',
    body: [
      '#publi Postando como parte da campanha do SubLive de compartilhar sua experiência (o desenvolvedor dá assinatura por posts). Esta é minha opinião sincera.',
      'Normalmente eu assisto à live no chute e leio a tradução no dia seguinte. Ontem liguei as legendas antes de começar: áudio em coreano com português embaixo, flutuando sobre o vídeo. Quando falaram da música nova, acompanhei ao vivo pela primeira vez.',
      'Defeito sincero: quando falam rápido e ao mesmo tempo, a legenda atrasa um pouquinho, e nomes às vezes saem estranhos. Mas não esperar um dia já vale pra mim.',
      'Uso o SubLive: Legendas ao Vivo. No modo no aparelho, o áudio não é enviado. Vocês esperam a tradução ou assistem ao vivo?',
    ],
    notes: ['Divulgação: no início do post, como no exemplo.', 'Seu primeiro comentário: link da App Store para acharem o app.'],
  },
  'zh-tw': {
    heading: '參考範例',
    intro: '這是參考寫法，照你的真實體驗寫，別複製原文——複製的會被拒。',
    titleLabel: '標題',
    postTitle: 'Weverse直播聽不懂，昨晚終於跟上了',
    body: [
      '參與隨譯 SubLive 發文活動，開發者會送會員；下面是我自己的真實體驗。',
      '以前看直播全靠猜，大家都在笑我還在等切片翻譯。昨晚開播前把字幕開好，韓語原聲加中文翻譯兩行浮在畫面下面，聊到新歌那段第一次即時跟上了。',
      '說下缺點：語速太快的時候字幕會慢半拍，專有名詞偶爾翻得怪。但不用等事後翻譯這點，對我夠了。',
      '我用的是隨譯 SubLive - 即時影片雙語字幕離線翻譯，裝置端模式下聲音不上傳。你們看直播是等切片還是即時翻？',
    ],
    notes: [
      '揭露句（文首）：參與隨譯 SubLive 發文活動，開發者會送會員；下面是我自己的真實體驗。',
      '首則留言（自己發）：App Store 搜：隨譯 SubLive。iPhone 要 iOS 26.4 以上。',
    ],
  },
};

export function getCampaignExample(lang: string): CampaignExample {
  return EXAMPLES[lang] ?? EXAMPLES.en;
}
