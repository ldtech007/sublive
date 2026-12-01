---
title: "How to translate a YouTube video with no captions on iPhone"
scenario: "YouTube • No captions"
category: "video"
pair: "Works without CC"
dek: "YouTube auto-translate needs a caption track. SubLive doesn't — it translates the video's audio with the same generic System Audio flow used for every app. There is no YouTube-specific integration."
meta:
  - "⏱ 2 min read"
  - "3 steps"
  - "iOS 26.4+"
  - "Works without CC"
cardTitle: "No CC? SubLive works from the audio."
cardDek: "Translate a YouTube video with no captions by translating its audio with System Audio."
updated: "2026-12-01"
---

### Step 0: Before Start: finish the downloads

“Start Translation” is enabled only after the resources for your pair are on the phone:

* Tap **“Download Speech”** → wait for **“Speech Ready”**
* Tap **“Download Pack”** → wait for **“Pack Ready”**

### Step 1: Choose Languages & Start

Choose **“System Audio — Translate video and app audio”** , set the source to the video's spoken language and the target to yours, then tap **“Start Translation”**.

* Example: a Korean cooking video → Korean → English
* The source language must match the audio, and the pair must be Apple-supported

### Step 2: Confirm in System Dialog

Confirm sharing in the iOS dialog, tap **Start Broadcast** , and wait for the countdown.

* iOS 26.4: pick **SubLive** in the ReplayKit Broadcast picker
* iOS 27+: the native ScreenCaptureKit flow handles it
* Only audio is captured — never your screen visuals

### Step 3: Dismiss & Play Audio

Tap outside the dialog to dismiss it, switch to YouTube, and play the video. Subtitles float in the **“PiP”** window.

* Pause the video and subtitles pause too — no audio, no subtitles
* Rewind and SubLive re-translates that part as it plays again
* Protected (DRM) videos may block audio sharing entirely

> **Why this works when auto-translate doesn't:** YouTube translates caption files; SubLive translates the sound itself, so a missing CC track doesn't matter.

## FAQ

### Does it work on live streams and Shorts too?

Yes, as long as iOS shares the audio. The same System Audio steps apply — premieres, live streams, Shorts and regular videos all play audio the same way. DRM-protected content may block sharing.

### Is anything sent to a server to translate?

Translation inference is on-device, after the first-use speech and translation resources are downloaded (that download needs internet). The app includes Firebase Analytics.

### How much does it cost?

SubLive Pro starts with a 3-day free trial, then $2.99/month or $24.99/year. Free use is 10 minutes total, then 5 minutes per day (resets daily, never accumulates). Requires iOS 26.4 or later.
