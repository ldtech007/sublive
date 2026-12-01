---
title: "How to translate a Weverse live on iPhone in real time"
scenario: "Weverse • K-pop LIVE"
category: "video"
pair: "KO → your language"
dek: "SubLive has no special Weverse integration — and doesn't need one. It translates the live's audio using the same generic System Audio flow as every other app. Here are the exact steps."
meta:
  - "⏱ 2 min read"
  - "3 steps"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "No subtitles on the live? Use System Audio."
cardDek: "Translate a Weverse live's audio in real time with the generic System Audio flow — the same flow as every other app."
updated: "2026-12-01"
---

### Step 0: Before Start: finish the downloads

“Start Translation” stays disabled until the on-device resources are ready. Do this once, on Wi-Fi if you can:

* Tap **“Download Speech”** → wait for **“Speech Ready”**
* Tap **“Download Pack”** for Korean → your language → wait for **“Pack Ready”**

### Step 1: Choose Languages & Start

In SubLive, choose **“System Audio — Translate video and app audio”** , set the source language to Korean and the target to your language, then tap **“Start Translation”**.

* The source language must match what's actually spoken — pick Korean for a Korean live
* The pair must be supported by Apple

### Step 2: Confirm in System Dialog

iOS shows its system sharing dialog. Confirm sharing, tap **Start Broadcast** , and wait for the countdown to finish.

* On iOS 26.4 this is the ReplayKit Broadcast picker — pick **SubLive** in the picker
* On iOS 27+, the native ScreenCaptureKit flow handles this step
* SubLive receives audio only — your screen visuals are never saved or transmitted

### Step 3: Dismiss & Play Audio

Tap outside the dialog to dismiss it, switch to Weverse, and play the live. Subtitles float over it in the **“PiP”** window under **“Live Translation”**.

* A paused live produces no subtitles — there's no audio
* Protected (DRM) content may block audio sharing

> **Good to know:** This is the identical flow used for TikTok and YouTube. Learn it once and it works for any app's audio.

## FAQ

### Does this work if the Weverse live has no subtitles at all?

Yes. SubLive translates the audio itself with Apple's on-device speech and translation, so it doesn't depend on Weverse providing captions.

### Is my screen recorded or uploaded?

No. System Audio captures audio only — screen visuals are never saved or transmitted. Translation inference runs on-device after the first resource download; the app does include Firebase Analytics.

### Which iPhones does it need?

iOS 26.4 or later. On iOS 26.4, System Audio uses the ReplayKit Broadcast flow; the native ScreenCaptureKit flow needs iOS 27 or later.

### How much does it cost?

SubLive Pro starts with a 3-day free trial, then $2.99/month or $24.99/year. Free use is 10 minutes total, then 5 minutes per day (resets daily, never accumulates).
