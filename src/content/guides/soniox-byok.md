---
title: "Bring your own Soniox key to SubLive (Pro)"
scenario: "Cloud engine option"
category: "everyday"
pair: "Soniox"
dek: "SubLive's on-device engines stay offline. Pro users can optionally plug in their own Soniox API key for cloud recognition — audio then goes to Soniox, so this mode is not offline."
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "Your key, your cloud engine — only if you want it."
cardDek: "Optional Pro feature: use your own Soniox key for cloud speech recognition. The on-device Qwen and Apple Speech engines remain fully offline."
updated: "2026-12-18"
---

SubLive has two kinds of speech engine. The **on-device engines** — Apple Speech and the new local **Qwen** engine in v1.5, which you can switch between for higher multilingual accuracy, token-level streaming and lower latency — run entirely on your iPhone. Nothing is uploaded.

Separately, **Pro users can bring their own Soniox API key**. In that cloud mode your audio is sent to Soniox for recognition. That is the one mode where audio leaves your phone, and it only happens if you add your own key and choose it. If you never add a key, SubLive stays fully offline.

### Step 1: Get a Soniox API key

**1. Sign up.** Go to [console.soniox.com/signup](https://console.soniox.com/signup) and create an account with your email, or continue with Google or GitHub.

![Illustration of the Soniox sign-up page](/soniox-byok-1-signup.png)

**2. Create the key.** Sign in to the console and open the default project (**My First Project**). In the left sidebar choose **API Keys → Create API key**, give it a name you'll recognize (for example `SubLive`), turn on **Full access**, and create it.

![Illustration of creating an API key in the Soniox console](/soniox-byok-2-create-key.png)

**3. Copy it right away.** The full key is shown **only once**. Copy it and save it somewhere safe before you close that screen — and never send it to anyone. Anyone with your key can spend your balance.

![Illustration reminding you to copy the key, shown only once](/soniox-byok-3-copy-key.png)

**4. Add funds.** Under **Add Funds / Billing**, add a card and top up. Soniox is prepaid: the minimum top-up is $10, fees are non-refundable, and bilingual real-time use costs roughly $0.18 per hour (checked 2026-12-13), so $10 covers roughly 55 hours. **Start with the minimum** until you know how much you'll use. Auto-pay is off by default — leave it off.

![Illustration of adding $10 of funds in the Soniox console](/soniox-byok-4-add-funds.png)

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
