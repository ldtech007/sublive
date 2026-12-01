---
title: "No subtitles appearing? Five checks, in order"
scenario: "Troubleshooting"
category: "help"
pair: "Pack & quota"
dek: "Almost every “it's not working” case is one of these five: the video is paused, the content is DRM-protected, the source language is wrong, the pack isn't ready, or the free quota is used up."
meta:
  - "⏱ 2 min read"
  - "5 checks"
  - "iOS 26.4+"
cardTitle: "No subtitles appearing? Work through this."
cardDek: "Paused video, DRM blocks, wrong source language, pack not ready, or quota used up — the five usual causes."
updated: "2026-12-01"
---

### Step 0: Is the video actually playing?

SubLive translates audio. A paused video, a muted stream, or a silent scene produces no subtitles — there's nothing to translate.

- Press play and turn the volume up
- Wait for actual speech — music-only stretches produce nothing

### Step 1: Is the content DRM-protected?

Protected (DRM) content may block audio sharing at the iOS level. If one app or video never produces subtitles while others do, this is the likely cause — and no setting in SubLive can override it.

- Test with an unprotected video to confirm SubLive itself works

### Step 2: Does the source language match?

Recognition follows the source language you selected. Korean speech with the source set to Japanese will produce nothing useful.

- Set the source to the language actually being spoken
- SubLive doesn't auto-detect the source language — you choose it
- Check the pair is one Apple supports

### Step 3: Is the pack ready?

If speech or translation resources aren't downloaded, Start is disabled or the pair can't run.

- Confirm **“Speech Ready”** after **“Download Speech”**
- Confirm **“Pack Ready”** after **“Download Pack”** / Check Pack
- The first download needs internet — reconnect and finish it

### Step 4: Is your free quota used up?

Free use is 10 minutes total, then 5 minutes per day. When the day's 5 minutes are gone, subtitles stop until the quota resets the next day — unused minutes never accumulate, so they can't be saved up either.

- SubLive Pro removes the minute limit: tap **“Unlock SubLive Pro”** or **“Start 3-Day Free Trial”**
- For non-Pro users the paywall reappears on cold start and when the app returns to the foreground

> **Still nothing?** Restart the session: stop translation, confirm Speech Ready and Pack Ready, re-select the language pair, tap “Start Translation”, and redo the system dialog step — on iOS 26.4, pick SubLive in the system picker and tap Start Broadcast; on iOS 27+, pick SubLive in the system picker.

## FAQ

### Subtitles worked yesterday in the same app but not today. Why?

Most likely the daily free quota ran out (5 minutes per day after the first 10 minutes total), or today's content is DRM-protected while yesterday's wasn't. Check quota first.

### The Start button is greyed out.

The resources for your pair aren't ready yet. Run “Download Speech” and “Download Pack” and wait for “Speech Ready” and “Pack Ready”.

### Subtitles appear but in the wrong language or as nonsense.

The selected source language doesn't match the speech. Change it to the language actually being spoken and make sure the pair is Apple-supported.
