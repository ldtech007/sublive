---
title: "在 SubLive 里填自己的 Soniox key（Pro）"
scenario: "云端引擎选项"
category: "everyday"
pair: "Soniox"
dek: "SubLive 的端侧引擎保持离线。Pro 用户可选填自己的 Soniox API key 走云端识别——那种模式音频会发给 Soniox，不算离线。"
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "自己的 key，自己的云端引擎——想用才用。"
cardDek: "可选 Pro 功能：用自己的 Soniox key 做云端语音识别。端侧 Qwen 与 Apple 语音引擎仍然完全离线。"
updated: "2026-12-18"
---

SubLive 有两类语音引擎。**端侧引擎**——Apple 语音和 v1.5 新增的本地 **Qwen** 引擎，两者可切换，Qwen 多语种识别精度更高、Token 级流式出字、延迟更低——全部在你的 iPhone 上运行，不上传任何音频。

另外，**Pro 用户可以填自己的 Soniox API key**。这种云端模式下，你的音频会发送给 Soniox 做识别。这是唯一音频会离开手机的模式，而且只有你主动填了 key 并选择它才会发生。不填 key，SubLive 就一直完全离线。

### 第 1 步：拿到 Soniox API key

**1. 注册。**打开 [console.soniox.com/signup](https://console.soniox.com/signup)，用邮箱注册，或直接用 Google / GitHub 登录。

![Soniox 注册页示意图](/soniox-byok-1-signup.png)

**2. 创建 key。**登录控制台，进默认项目（**My First Project**），左侧选 **API Keys → Create API key**，起个好认的名字（比如 `SubLive`），权限打开 **Full access**，点创建。

![在 Soniox 控制台创建 API key 示意图](/soniox-byok-2-create-key.png)

**3. 当场复制。**完整 key **只显示一次**，关掉页面前先复制保存好。也不要把 key 发给任何人——拿到你 key 的人能花你的余额。

![key 只显示一次、请当场复制的示意图](/soniox-byok-3-copy-key.png)

**4. 充值。**在 **Add Funds / Billing** 里绑卡充值。Soniox 是预付费：最低充值 $10，费用不可退，双语实时使用约 $0.18/小时（2026-12-13 核实），$10 大约够用 55 小时。**先只充最低额**，摸清用量再说。autopay 默认不开，不用开。

![在 Soniox 控制台充值 $10 示意图](/soniox-byok-4-add-funds.png)

### 第 2 步：在 SubLive 里填 key

在 SubLive 设置里选择 Soniox 引擎，粘贴你的 API key。这是 Pro 功能，中国区版本也有。

### 第 3 步：断线时会发生什么

连接断开时，SubLive 会尝试重新连接 Soniox。它**不会**自动切换到本地引擎——想用离线识别，需要你自己切回 Qwen 或 Apple 语音。

> **隐私一句话：** Qwen / Apple 语音 = 端侧运行、不上传。自己的 Soniox key = 音频发给 Soniox，走你自己的账号和余额。

## 常见问题

### SubLive 会上传我的音频吗？

端侧模式不会。只有你填了自己的 Soniox key 并使用云端引擎时，音频才会发给 Soniox。

### Soniox 的费用谁付？

你自己付，直接从你的 Soniox 预付余额扣。先充 $10 最低额，费用不可退。
