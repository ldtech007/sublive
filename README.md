# SubLive content site — Astro + Markdown

Static content site for **SubLive - Live Video Subtitles** (PiP Audio & Speech Translator).
Deployed to https://sublive.ldtiger.com via Cloudflare Pages, from the `main` branch of
https://github.com/ldtech007/sublive.

Verified facts baked into the site (from the real SubLive 1.3 app and App Store listing):
icon is the real App Store icon (`public/app-icon.png`, blue-purple gradient
`#0190fe → #2e80fc → #865ef5`); pricing $2.99/month, $24.99/year, 3-day free trial;
free quota 10 minutes total, then 5 minutes/day; iOS 26.4+ (native ScreenCaptureKit
flow needs iOS 27+, ReplayKit Broadcast on 26.4); 20 UI languages, 11 recognition
languages, 21 target languages; App Store link https://apps.apple.com/us/app/sublive-live-video-subtitles/id6836255871.

## Develop

```bash
npm install
npm run dev     # local preview
npm run build   # outputs static site to dist/
```

## Add a new guide (daily articles)

1. Copy an existing file in `src/content/guides/`, e.g. `weverse.md`, to a new
   slug, e.g. `src/content/guides/kdrama.md`.
2. Fill in the frontmatter at the top:

```yaml
---
title: "How to translate a K-drama live on iPhone in real time"
scenario: "K-drama • LIVE"
category: "video"        # video | everyday | customise | help
pair: "KO → your language"
dek: "One short sentence: the pain point this guide solves."
meta: ["3 steps", "System Audio", "iOS 26.4+"]
cardTitle: "K-drama • LIVE"
cardDek: "No subtitles on the live? Use System Audio."
updated: "2026-12-02"
---
```

3. Write the body in Markdown: a short intro, `### Step 1/2/3` headings with
   the exact in-app button names in **bold**, a `> Good to know:` tip, and
   `###` FAQ questions. Keep every claim to what the app actually does:
   System Audio captures other apps' **audio only**; paused video produces no
   subtitles; DRM content may block audio sharing; source language must match.
   Do **not** claim Screen OCR, speaker labels, or automatic source-language
   detection — the 1.3 app does not have them.
4. Commit and push to `main` (or open a PR branch and merge). The new guide
   appears automatically on the homepage guides list and at
   `/guides/<slug>/` — no code changes needed.

## Cloudflare Pages settings

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Production branch: `main`
- Custom domain: `sublive.ldtiger.com`

Every push to `main` rebuilds and redeploys; every pull request gets a
preview deployment link automatically.
