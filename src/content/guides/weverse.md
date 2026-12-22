---
title: "Translate a Weverse live on iPhone"
scenario: "Weverse • K-pop LIVE"
category: "video"
pair: "KO → your language"
dek: "No subtitles on a Weverse live? Translate the audio in real time with SubLive's System Audio flow — no special integration needed."
meta:
  - "⏱ 2 min read"
  - "3 steps"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "No subtitles on the live? Use System Audio."
cardDek: "Translate a Weverse live's audio in real time with the generic System Audio flow — the same flow as every other app."
updated: "2026-12-22"
---

Yes — SubLive puts live translated subtitles over any Weverse live on iPhone. It listens to the live's audio through System Audio, recognizes the speech and translates it on-device, with no Weverse integration and no membership needed. Weverse's own live subtitles are a paid Digital Membership benefit, one membership per artist (Weverse notice, January 16, 2025).

### Step 0: Before Start: finish the downloads

“Start Translation” stays disabled until the on-device resources are ready. Do this once, on Wi-Fi if you can:

- Tap **“Download Speech”** → wait for **“Speech Ready”**
- Tap **“Download Pack”** for Korean → your language → wait for **“Pack Ready”**

### Step 1: Choose Languages & Start

In SubLive, choose **“System Audio — Translate video and app audio”** , set the source language to Korean and the target to your language, then tap **“Start Translation”**.

- The source language must match what's actually spoken — pick Korean for a Korean live
- The pair must be supported by Apple

### Step 2: Confirm in System Dialog

iOS shows its system sharing dialog. Confirm sharing, tap **Start Broadcast** , and wait for the countdown to finish.

- Pick **SubLive** in the system picker, then tap **Start Broadcast**
- SubLive receives audio only — your screen visuals are never saved or transmitted

### Step 3: Dismiss & Play Audio

Tap outside the dialog to dismiss it, switch to Weverse, and play the live. Subtitles float over it in the **“PiP”** window under **“Live Translation”**.

- A paused live produces no subtitles — there's no audio
- Protected (DRM) content may block audio sharing

> **Good to know:** This is the identical flow used for TikTok and YouTube. Learn it once and it works for any app's audio.

## FAQ

### Does Weverse have its own live subtitles?

Yes — but only as a paid Digital Membership benefit, one membership per artist (Weverse notice, January 16, 2025). If you don't have the membership for that artist, or the live has no usable captions, there is nothing to switch on in the Weverse player — SubLive translates the audio itself instead.

### Does this work if the Weverse live has no subtitles at all?

Yes. SubLive translates the audio itself with speech recognition and translation on your iPhone, so it doesn't depend on Weverse providing captions.

### Is my screen recorded or uploaded?

No. System Audio captures audio only — screen visuals are never saved or transmitted. Translation runs on your iPhone after the first-use resources are downloaded (that first download needs internet).

### Which iPhones does it need?

iOS 26.4 or later. To start System Audio, pick SubLive in the system picker, then tap Start Broadcast and wait for the countdown — the same steps on every supported version.

### How much does it cost?

SubLive Pro starts with a 3-day free trial, then $2.99/month or $24.99/year. Free use is 10 minutes total, then 5 minutes per day (resets daily, never accumulates).

### What changed in SubLive v1.5?

v1.5 added an on-device Qwen speech engine alongside Apple Speech, plus an optional Soniox bring-your-own-key (BYOK) cloud engine for Pro users. In on-device mode nothing is uploaded and translation works offline after the first download. In BYOK mode your audio is sent to Soniox for recognition — that mode is not offline, and it only runs if you add your own key and choose it. See the [Soniox BYOK guide](/guides/soniox-byok/).

### Does it translate text shown on screen?

This guide is about the live's audio. Screen OCR can help with some on-screen text, but vertical text is not supported and raw manga translation is not a supported use — don't rely on SubLive for those.

### What if the live is in Japanese, not Korean?

Set the source language to whatever is actually spoken before you start. SubLive doesn't auto-detect the source language, so a mismatch means poor or no subtitles.

## Related guides

- [Translate a Twitch stream on iPhone](/guides/twitch/)
- [Translate a VTuber stream on iPhone](/guides/vtuber/)
- [Translate a podcast on iPhone](/guides/podcast/)

Checked 2026-12-22.
