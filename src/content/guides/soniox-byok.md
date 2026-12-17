---
title: "Bring your own Soniox key to SubLive (Pro)"
scenario: "Cloud engine option"
category: "everyday"
pair: "Soniox"
dek: "SubLive's on-device engines stay offline. Pro users can optionally plug in their own Soniox API key for cloud recognition — audio then goes to Soniox, so this mode is not offline."
meta:
  - "⏱ 2 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Your key, your cloud engine — only if you want it."
cardDek: "Optional Pro feature: use your own Soniox key for cloud speech recognition. The on-device Qwen and Apple Speech engines remain fully offline."
updated: "2026-12-17"
---

SubLive has two kinds of speech engine. The **on-device engines** — Apple Speech and the new local **Qwen** engine in v1.5, which you can switch between for higher multilingual accuracy, token-level streaming and lower latency — run entirely on your iPhone. Nothing is uploaded.

Separately, **Pro users can bring their own Soniox API key**. In that cloud mode your audio is sent to Soniox for recognition. That is the one mode where audio leaves your phone, and it only happens if you add your own key and choose it. If you never add a key, SubLive stays fully offline.

### Step 1: Get a Soniox API key

Create a Soniox account, add billing, and create an API key in their console. Soniox is prepaid: the minimum top-up is $10, fees are non-refundable, and bilingual real-time use costs roughly $0.18 per hour (checked 2026-12-13). **Start with the minimum top-up** until you know how much you'll use.

### Step 2: Add the key in SubLive

In SubLive's settings, choose the Soniox engine and paste your API key. This is a Pro feature, available in the China build as well.

### Step 3: Know what happens on disconnect

If the connection drops, SubLive tries to reconnect to Soniox. It does **not** automatically switch to a local engine — if you want offline recognition, switch back to Qwen or Apple Speech yourself.

> **Privacy in one line:** Qwen / Apple Speech = on-device, no upload. Your Soniox key = audio goes to Soniox under your own account and billing.

## FAQ

### Does SubLive upload my audio?

Not in the on-device modes. Only if you add your own Soniox key and use that cloud engine is audio sent to Soniox.

### Who pays Soniox?

You do, directly, through your own prepaid Soniox balance. Start with the $10 minimum; fees are non-refundable.
