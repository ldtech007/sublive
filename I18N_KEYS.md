# SubLive content site — i18n keys & translator guide

The site is English-first with 9 languages routed by URL prefix:
`en` (no prefix), `ja`, `ko`, `es`, `de`, `fr`, `pt-br`, `zh-tw`, `zh-cn`.
The language registry lives in `src/i18n/langs.ts`. Only the English dictionary
(`src/i18n/en.ts`) exists so far; every other language falls back to English
at build time (with a console warning, never a build failure) until its files land.

## What a translator delivers for one language `<lang>`

1. **Dictionary file — `src/i18n/<lang>.ts`.** Copy `src/i18n/en.ts`, translate
   the VALUES only. Same keys, same structure, same export shape
   (`export const dict = {...}` + `export type Dict = typeof dict` +
   `export default dict`). Then wire it in with a one-line change each in
   `src/i18n/index.ts`: uncomment/add the import and add the entry to `dicts`.
   The key list with English values is at the bottom of this file (generated
   from `en.ts` — if a value here and in `en.ts` ever disagree, `en.ts` wins).
2. **Guide files — `src/content/guides/<lang>/<slug>.md`, one per English guide.**
   All 10 slugs: `history`, `ios`, `meeting`, `offline`, `style`, `tiktok`,
   `troubleshooting`, `weverse`, `youtube`, `zoom`. Same frontmatter keys
   (`title`, `scenario`, `category`, `pair`, `dek`, `meta[]`, `cardTitle`,
   `cardDek`, `updated`), translated values, and the **same `updated` dates**
   as the English originals (the "New" badge and newest-first sort depend on
   them). Translate the Markdown body the same way. Do NOT change `category`
   (it drives the filters: `video`, `everyday`, `customise`, `help`) and do NOT
   rename the file — the slug must match the English one.
3. **Verify:** `npm run build` must pass, and `dist/<lang>/index.html` and
   `dist/<lang>/guides/<slug>/index.html` must exist for all 10 guides.

## Translation rules

- **Natural local phrasing, not word-for-word.** Translate meaning and tone
  for a real reader of your language; do not transliterate English sentences.
- **Product / app terms stay EXACTLY as-is in every language:** SubLive, PiP,
  System Audio, Microphone, "Download Speech", "Speech Ready", "Download Pack",
  "Pack Ready", "Start Translation", "Start 3-Day Free Trial",
  "Unlock SubLive Pro", "Live Translation", App Store, iOS 26.4+,
  and the prices **$2.99/month** and **$24.99/year**.
- **Facts stay exactly as-is:** 11 source languages, 21 target languages,
  20 interface languages, 10 minutes then 5/day free allowance, 3-day trial,
  680 MB Qwen models, the recognised-language codes (`zh_CN`, `en_US`, …).
- **Keep the inline HTML tags.** Values containing `<strong>…</strong>` or
  `<br/>` are rendered with `set:html` — keep the tags in place and translate
  the text around them. Never add other tags.
- **Keep the placeholders.** `guideCountTemplate` must keep `{shown}` and
  `{total}` exactly (they are replaced at runtime).
- **App UI language names stay as-is:** `demoLangMandarin`
  ("Mandarin (Simplified)"), `demoLangEnglish` ("English (US)"),
  `demoLangSpanish` ("Spanish (ES)") — these are the names shown inside the
  app's own language picker, not site copy.
- **Do NOT translate the demo subtitle lines.** The PiP demo lines
  (`EN_LONG` / `ZH_LONG` / `EN_LINE2` / `ZH_LINE2` / `ES_LINE2`) and the
  preview-card lines ("A little closer to the world." / "听见世界，理解彼此。")
  are demo content hardcoded in `src/components/HomePage.astro`, not dict keys.
- **No Simplified Chinese in `zh-tw`.** Traditional characters only, and no
  Simplified-only vocabulary.
- **zh-cn is translated by a separate translator agent** (not the zh-tw one).
  It is aimed at **overseas Chinese users** — use natural overseas-Chinese
  phrasing, not mainland marketing speak. SubLive is **not listed in the
  mainland China App Store**, so zh-cn copy must never imply a mainland
  listing or mainland availability.

## How the pieces fit (for the implementing agent)

- `src/i18n/langs.ts` — language list, URL segments, labels, `htmlLang` /
  `hreflang`, and `mapBrowserLang()` (browser tag → language code).
  The first-visit redirect script in `src/layouts/Layout.astro` replicates
  that mapping inline (it cannot import the TS module).
- `src/i18n/en.ts` — the English dict (source of truth for keys/values).
- `src/i18n/index.ts` — `getDict(lang)`; unknown languages fall back to `en`.
- `src/components/HomePage.astro` — the whole homepage, props
  `{ lang, dict, guides }`. Guides arrive normalized as
  `{ slug, data, isNew }` with the `<lang>/` prefix already stripped.
- `src/components/GuidePage.astro` — one guide page, props
  `{ lang, dict, guide, related }`. Related guides are normalized the same way.
- `src/pages/index.astro` / `src/pages/guides/[slug].astro` — thin English wrappers.
- `src/pages/[lang]/index.astro` / `src/pages/[lang]/guides/[slug].astro` —
  thin wrappers for the 8 non-English languages. Homepages render with an
  empty guides list until translated guides exist; guide pages fall back to
  English related guides when fewer than 3 exist in that language.
- `src/layouts/Layout.astro` — props `{ lang, title, description, alternates }`;
  renders `<html lang>`, canonical + hreflang links (including `x-default` →
  English), the header language switcher (sets `localStorage 'sublive-lang'`
  on click), and the first-visit detection script. The switcher is styled in
  `src/styles.css` (`.lang-switcher`, `.lang-menu`).

## Dictionary keys (English values)


### Page defaults (Layout falls back to these when a page passes no title).

- `defaultTitle` — "SubLive - Live Video Subtitles"
- `defaultDescription` — "Real-time live subtitles & translation for any video or speech. Floating Picture-in-Picture window keeps translating even when you switch to other apps!"

### Header nav + footer.

- `navLogoAlt` — "SubLive app icon"
- `navGuides` — "Guides"
- `navHow` — "How it works"
- `navPricing` — "Pricing"
- `navGetApp` — "Get the app"
- `footerTagline` — "SubLive - Live Video Subtitles • PiP Audio & Speech Translator • sublive.ldtiger.com"
- `footerLine2` — "iOS 26.4+ • 11 source → 21 target languages • 3-day free trial • $2.99/month • $24.99/year"
- `footerDownload` — "Download on the App Store"

### App Store buttons (hero, pricing panel, guide CTA) share these two.

- `appStoreAria` — "Download SubLive on the App Store"
- `ctaDownloadSmall` — "Download on the"
- `ctaDownloadStrong` — "App Store"

### Hero.

- `heroIconAlt` — "SubLive app icon — blue-to-purple gradient with a white waveform and microphone"
- `heroPill` — "LIVE • PiP subtitles for iPhone"
- `heroTitle` — "SubLive"
- `heroAppStoreName` — "App Store: “SubLive - Live Video Subtitles” • PiP Audio & Speech Translator"
- `heroLead` — "Real-time live subtitles & translation for any video or speech. Floating Picture-in-Picture window keeps translating even when you switch to other apps!"
- `heroCtaGuides` — "See the guides ↓"
- `heroMetaTrial` — "3-day free trial"
- `heroMetaIos` — "iOS 26.4+"
- `heroMetaPip` — "Floating PiP window"
- `heroMetaOnDevice` — "On-device Apple translation"
- `audioNoteBefore` — "In System Audio mode, SubLive captures "
- `audioNoteStrong` — "any app's audio"
- `audioNoteAfter` — " — audio only. It never saves or transmits your screen visuals. Paused video produces no subtitles, and protected (DRM) content may block audio sharing."

### Phone demo (labels only — subtitle lines stay hardcoded in the demo script).

- `demoAriaLabel` — "SubLive demo recreated from the App Store preview screenshots"
- `demoPipPairZh` — "EN → ZH • Live Translation • PiP"
- `demoPipPairEs` — "EN → ES • Live Translation • PiP"
- `demoVidTitle` — "Developer Keynote: Real-Time On-Device Speech & Neural Translation"
- `demoVidChan` — "DevTalks Live"
- `demoVidTags` — "#AI #OnDevice #Tech"
- `demoPrevHead` — "Subtitles follow audio"
- `demoPrevPill` — "Preview"
- `demoPrevCap` — "Mic audio; subtitles appear in-app & PiP"
- `demoSrcHead` — "Audio Source"
- `demoSrcGuide` — "System Audio Guide"
- `demoModeSystemName` — "System Audio"
- `demoModeSystemDesc` — "Translate video and app audio"
- `demoModeMicName` — "Microphone"
- `demoModeMicDesc` — "Translate conversations around you"

### App UI language names — keep EXACTLY as-is, do not translate.

- `demoLangMandarin` — "Mandarin (Simplified)"
- `demoLangEnglish` — "English (US)"
- `demoLangSpanish` — "Spanish (ES)"
- `demoHint` — "Get close to the speaker to see live translation"
- `demoStart` — "Start Translation"
- `demoPause` — "❚❚ Pause demo"
- `demoPlay` — "▶ Play demo"
- `demoCaptionNote` — "Recreated from SubLive's App Store preview screenshots: a developer keynote plays, bilingual subtitles appear in the floating PiP window, and the window drags to the top of the video — staying on screen over any app."

### Stats strip.

- `stat1Value` — "11 → 21"
- `stat1Label` — "source languages recognised → target languages"
- `stat2Value` — "3 days"
- `stat2Label` — "free trial of SubLive Pro"
- `stat3Value` — "10 min, then 5/day"
- `stat3Label` — "free allowance — resets daily, never accumulates"
- `stat4Value` — "iOS 26.4+"
- `stat4Label` — "Broadcast flow • native flow needs iOS 27+"

### How it works.

- `howKicker` — "How it works"
- `howTitle` — "Set up once.<br/>Then press play."
- `howSub` — "Before “Start Translation” is enabled, SubLive needs Apple's on-device resources on your iPhone. Complete both downloads first — they need internet the first time, then work offline."
- `step1Title` — "Download Speech"
- `step1Text` — "Tap <strong>“Download Speech”</strong> in SubLive and wait until it shows <strong>“Speech Ready”</strong>. This installs Apple's speech-recognition resources for your source language."
- `step2Title` — "Download Pack"
- `step2Text` — "Tap <strong>“Download Pack”</strong> (Check Pack) for your language pair and wait for <strong>“Pack Ready”</strong>. This is the Apple Translation language pack — Start stays disabled until it's ready."
- `step3Title` — "Start Translation"
- `step3Text` — "Pick a mode below, choose your languages, and tap <strong>“Start Translation”</strong>. Subtitles appear in the floating <strong>“PiP”</strong> window under <strong>“Live Translation”</strong>."
- `modeCardSystemUi` — "System Audio — Translate video and app audio"
- `modeCardSystemTitle` — "System Audio"
- `modeCardSystemText` — "Captures audio from other apps — audio only, never your screen visuals. On iOS 26.4 it uses the ReplayKit Broadcast flow; on iOS 27+ it uses the native ScreenCaptureKit flow. The exact steps are in every video guide below."
- `modeCardMicUi` — "Microphone — Translate conversations around you"
- `modeCardMicTitle` — "Microphone"
- `modeCardMicText` — "Listens through your iPhone's microphone for meetings and face-to-face conversation. No system share dialog, no broadcast picker — just allow microphone access and start."

### System Audio note-box.

- `noteTitle` — "What System Audio can and can't do — plainly"
- `noteBullet1` — "It captures <strong>other apps' audio only</strong>. Nothing on your screen is saved or transmitted."
- `noteBullet2` — "A <strong>paused video produces no subtitles</strong> — there's no audio to translate."
- `noteBullet3` — "<strong>Protected (DRM) content may block audio sharing</strong>, so some apps and videos won't produce subtitles."
- `noteBullet4` — "The <strong>source language you select must match</strong> what's actually being spoken."
- `noteBullet5` — "The language pair must be one <strong>Apple supports</strong> — if a pair isn't supported, that combination can't run."

### Guides section.

- `guidesKicker` — "How-to guides"
- `guidesTitle` — "Guides for how<br/>you actually use it"
- `guidesSub` — "Weverse, TikTok and YouTube all use the same generic System Audio flow — SubLive has no per-app integration with any of them. The other guides cover Microphone mode, offline use, subtitle styling, history, troubleshooting, and the iOS 26.4 vs iOS 27 difference."
- `filterAll` — "All guides"
- `filterVideo` — "Video & LIVE"
- `filterEveryday` — "Conversation & offline"
- `filterCustomise` — "Customise & history"
- `filterHelp` — "Help"
- `showMore` — "Show more guides"

### {shown} / {total} are replaced at runtime by the guides script.

- `guideCountTemplate` — "Showing {shown} of {total} guides"
- `guideCountEmpty` — "No guides in this category yet."
- `newBadge` — "New"
- `readGuide` — "Read the guide →"

### Pricing section.

- `pricingKicker` — "Languages, trial & pricing"
- `pricingTitle` — "What the numbers<br/>actually mean"
- `langPanelTitle` — "Languages, stated precisely"
- `langPanelText` — "“20 languages” is the app's interface language list — not the translation count. Speech recognition and translation have their own numbers:"
- `fact1Value` — "11"
- `fact1Label` — "hardcoded source languages for recognition (Apple may offer a dynamic list at runtime)"
- `fact2Value` — "21"
- `fact2Label` — "target languages you can translate into"
- `fact3Value` — "20"
- `fact3Label` — "languages for the app's own interface"
- `recogLine` — "Recognised source languages: Chinese (zh_CN), English US (en_US), English UK (en_GB), Japanese (ja_JP), Korean (ko_KR), French (fr_FR), German (de_DE), Spanish (es_ES), Italian (it_IT), Portuguese Brazil (pt_BR), Hindi (hi_IN)."
- `langCheck1` — "The source language you pick must match the speech"
- `langCheck2` — "Language pairs must be supported by Apple"
- `langCheck3` — "Download the speech resources and pack for your pair before starting"
- `tryPanelTitle` — "Try SubLive Pro"
- `tryPanelText` — "Requires iOS 26.4 or later. Tap <strong>“Start 3-Day Free Trial”</strong> on the paywall to begin, or <strong>“Unlock SubLive Pro”</strong> to subscribe."
- `tryCheck1` — "<strong>3-day free trial</strong> of SubLive Pro — then <strong>$2.99/month</strong> or <strong>$24.99/year</strong>"
- `tryCheck2` — "Free allowance: <strong>10 minutes total</strong> to start, then <strong>5 minutes per day</strong>"
- `tryCheck3` — "The daily 5 minutes <strong>resets each day and never accumulates</strong> — unused minutes don't roll over"
- `tryCheck4` — "For non-Pro users, the paywall <strong>reappears on cold start and when the app returns to the foreground</strong>"
- `tryCheck5` — "Cancel anytime in your iPhone's subscription settings"
- `searchHint` — "Search “SubLive - Live Video Subtitles” on the App Store • sublive.ldtiger.com"

### On-device note-box.

- `deviceTitle` — "On-device, with the honest details"
- `deviceBullet1` — "Apple's speech recognition and translation run <strong>on-device</strong> — but only after the first-use speech and translation resources are downloaded, and <strong>that first download needs internet</strong>."
- `deviceBullet2` — "System Audio is <strong>audio-only</strong>: SubLive never saves or transmits your screen visuals."
- `deviceBullet3` — "Optional Qwen local models are <strong>not included in the app download</strong> — they must be sideloaded separately and are roughly <strong>680 MB</strong>."
- `deviceBullet4` — "The app includes <strong>Firebase Analytics</strong>, so “nothing leaves the phone” would not be accurate — translation inference is on-device; analytics is present."

### Guide page.

- `guideBack` — "← All guides"
- `guideCtaTitle` — "Try it on the next live"
- `guideCtaText` — "Start 3-Day Free Trial • Unlock SubLive Pro • iOS 26.4+"
- `guideKeepReading` — "Keep reading"

### Homepage FAQ.

- `faqTitle` — "Frequently asked questions"
- `faqQ1` — "How much can I use for free?"
- `faqA1` — "You get 10 minutes free in total. After that, 5 minutes free every day — minutes you don't use don't carry over to the next day."
- `faqQ2` — "How does the free trial work?"
- `faqA2` — "SubLive Pro starts with a 3-day free trial. After the trial it's $2.99/month or $24.99/year. You can cancel anytime in your iPhone's subscription settings."
- `faqQ3` — "Does SubLive upload my audio?"
- `faqA3` — "No. Speech recognition and translation run entirely on your phone — your audio never leaves your device. System Audio only captures the sound of other apps; your screen is never saved or sent anywhere."
- `faqQ4` — "Which languages does it support?"
- `faqA4` — "It recognises speech in 11 languages and can translate into 21. The app's own interface is available in 20 languages."
- `faqQ5` — "Which iPhone or iOS version do I need?"
- `faqA5` — "SubLive requires iOS 26.4 or later."
- `faqQ6` — "Can I use it for Zoom meetings or short dramas?"
- `faqA6` — "Yes. System Audio mode works with Zoom, Teams, Google Meet and other meeting apps, as well as short dramas and videos in other apps. For a face-to-face conversation in the same room, use Microphone mode instead."
