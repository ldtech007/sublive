---
title: "在 SubLive 裡填自己的 Soniox key（Pro）"
scenario: "雲端引擎選項"
category: "everyday"
pair: "Soniox"
dek: "SubLive 的端側引擎保持離線。Pro 使用者可選填自己的 Soniox API key 走雲端辨識——那種模式音訊會傳給 Soniox，不算離線。"
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "自己的 key，自己的雲端引擎——想用才用。"
cardDek: "可選 Pro 功能：用自己的 Soniox key 做雲端語音辨識。端側 Qwen 與 Apple 語音引擎仍然完全離線。"
updated: "2026-12-18"
---

SubLive 有兩類語音引擎。**端側引擎**——Apple 語音和 v1.5 新增的本地 **Qwen** 引擎，兩者可切換，Qwen 多語種辨識精度更高、Token 級串流出字、延遲更低——全部在你的 iPhone 上執行，不上傳任何音訊。

另外，**Pro 使用者可以填自己的 Soniox API key**。這種雲端模式下，你的音訊會傳送給 Soniox 做辨識。這是唯一音訊會離開手機的模式，而且只有你主動填了 key 並選擇它才會發生。不填 key，SubLive 就一直完全離線。

### 第 1 步：拿到 Soniox API key

**1. 註冊。**開啟 [console.soniox.com/signup](https://console.soniox.com/signup)，用電子郵件註冊，或直接用 Google / GitHub 登入。

![Soniox 註冊頁示意圖](/soniox-byok-1-signup.png)

**2. 建立 key。**登入控制台，進預設專案（**My First Project**），左側選 **API Keys → Create API key**，取個好認的名字（例如 `SubLive`），權限開啟 **Full access**，點建立。

![在 Soniox 控制台建立 API key 示意圖](/soniox-byok-2-create-key.png)

**3. 當場複製。**完整 key **只顯示一次**，關掉頁面前先複製保存好。也不要把 key 傳給任何人——拿到你 key 的人能花你的餘額。

![key 只顯示一次、請當場複製的示意圖](/soniox-byok-3-copy-key.png)

**4. 儲值。**在 **Add Funds / Billing** 裡綁卡儲值。Soniox 是預付費：最低儲值 $10，費用不可退，雙語即時使用約 $0.18/小時（2026-12-13 核實），$10 大約夠用 55 小時。**先只儲最低額**，摸清用量再說。autopay 預設不開，不用開。

![在 Soniox 控制台儲值 $10 示意圖](/soniox-byok-4-add-funds.png)

### 第 2 步：在 SubLive 裡填 key

在 SubLive 設定裡選擇 Soniox 引擎，貼上你的 API key。這是 Pro 功能，中國區版本也有。

### 第 3 步：斷線時會發生什麼

連線中斷時，SubLive 會嘗試重新連接 Soniox。它**不會**自動切換到本地引擎——想用離線辨識，需要你自己切回 Qwen 或 Apple 語音。

> **隱私一句話：** Qwen / Apple 語音 = 端側執行、不上傳。自己的 Soniox key = 音訊傳給 Soniox，走你自己的帳號和餘額。

## 常見問題

### SubLive 會上傳我的音訊嗎？

端側模式不會。只有你填了自己的 Soniox key 並使用雲端引擎時，音訊才會傳給 Soniox。

### Soniox 的費用誰付？

你自己付，直接從你的 Soniox 預付餘額扣。先儲 $10 最低額，費用不可退。
