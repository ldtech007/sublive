---
title: "在 SubLive 里填自己的 Soniox key（Pro）"
scenario: "云端引擎选项"
category: "everyday"
pair: "Soniox"
dek: "SubLive 的端侧引擎保持离线。Pro 用户可选填自己的 Soniox API key 走云端识别——那种模式音频会发给 Soniox，不算离线。"
meta:
  - "⏱ 2 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "自己的 key，自己的云端引擎——想用才用。"
cardDek: "可选 Pro 功能：用自己的 Soniox key 做云端语音识别。端侧 Qwen 与 Apple 语音引擎仍然完全离线。"
updated: "2026-12-17"
---

SubLive 有两类语音引擎。**端侧引擎**——Apple 语音和 v1.5 新增的本地 **Qwen** 引擎，两者可切换，Qwen 多语种识别精度更高、Token 级流式出字、延迟更低——全部在你的 iPhone 上运行，不上传任何音频。

另外，**Pro 用户可以填自己的 Soniox API key**。这种云端模式下，你的音频会发送给 Soniox 做识别。这是唯一音频会离开手机的模式，而且只有你主动填了 key 并选择它才会发生。不填 key，SubLive 就一直完全离线。

### 第 1 步：拿到 Soniox API key

注册 Soniox 账号、绑好付款，在控制台创建 API key。Soniox 是预付费：最低充值 $10，费用不可退，双语实时使用约 $0.18/小时（2026-12-13 核实）。**先只充最低额**，摸清用量再说。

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
