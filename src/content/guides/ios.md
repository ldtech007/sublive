---
title: "System Audio on iOS 26.4 vs iOS 27"
scenario: "iOS versions"
category: "help"
pair: "iOS 26.4+"
dek: "SubLive's deployment target is iOS 26.4, so it runs on both — but System Audio reaches other apps' audio through a different iOS mechanism on each version. That one step is the only real difference."
meta:
  - "⏱ 2 min read"
  - "Broadcast vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "System Audio on iOS 26.4 vs iOS 27."
cardDek: "Why the setup looks different depending on your iOS version — and what stays the same."
updated: "2026-12-01"
---

### Step 0: On iOS 26.4: the ReplayKit Broadcast path

The native flow isn't available yet on 26.4, so System Audio goes through an iOS broadcast:

* Tap **“Start Translation”** in SubLive
* In the broadcast picker, pick **SubLive**
* Tap **Start Broadcast** and wait for the countdown
* Tap outside the dialog to dismiss it, switch apps, and play audio

### Step 1: On iOS 27+: the native ScreenCaptureKit flow

iOS 27 adds the native ScreenCaptureKit path, which handles the sharing step inside the system flow — no broadcast picker detour:

* Tap **“Start Translation”** in SubLive
* Confirm sharing in the system dialog
* Switch to your app and play video or audio; subtitles float in PiP

### Step 2: What stays the same on both

Everything else is identical across versions:

* **“Download Speech”** and **“Download Pack”** must be Ready before Start is enabled
* Capture is **audio-only** — screen visuals are never saved or transmitted
* Microphone mode needs **no system share dialog** on either version
* Same limits: paused video gives no subtitles, DRM may block sharing, source language must match, pairs must be Apple-supported

> **Not sure which you have?** If starting System Audio shows a broadcast picker, you're on the iOS 26.4 path — pick SubLive and tap Start Broadcast. If it goes straight to a system confirmation, you're on iOS 27+.

## FAQ

### Do I need iOS 27 to use SubLive?

No. SubLive's deployment target is iOS 26.4. iOS 27 only changes how System Audio starts — the Broadcast path on 26.4 does the same job.

### Does the iOS 27 flow capture my screen?

SubLive uses it for audio. Screen visuals are never saved or transmitted by SubLive, on either version.

### How much does it cost?

SubLive Pro starts with a 3-day free trial, then $2.99/month or $24.99/year. Free use is 10 minutes total, then 5 minutes per day (resets daily, never accumulates).
