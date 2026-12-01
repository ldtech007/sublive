---
title: "在 iPhone 上实时翻译 Weverse 直播"
scenario: "Weverse • K-pop 直播"
category: "video"
pair: "韩语 → 你的语言"
dek: "SubLive 没有专门针对 Weverse 的集成——也不需要。它用和其他 App 一样的通用 System Audio 流程来翻译直播的音频。具体步骤如下。"
meta:
  - "⏱ 约 2 分钟"
  - "3 个步骤"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "直播没有字幕？用 System Audio。"
cardDek: "用通用 System Audio 流程实时翻译 Weverse 直播的音频——和其他 App 用的流程一样。"
updated: "2026-12-01"
---

### Step 0: 开始之前：先完成下载

“Start Translation” 在端侧资源就绪之前一直是灰的。做一次就行，有 Wi-Fi 时做最好：

* 点 **“Download Speech”** → 等待 **“Speech Ready”**
* 点 **“Download Pack”**，语言对为韩语 → 你的语言 → 等待 **“Pack Ready”**

### Step 1: 选语言，开始

在 SubLive 里选择 **“System Audio——翻译视频和 App 音频”**，把源语言设为韩语，目标语言设为你的语言，然后点 **“Start Translation”**。

* 源语言必须和实际说的语言一致——韩语直播就选韩语
* 语言对必须受 Apple 支持

### Step 2: 在系统弹窗里确认

iOS 会弹出系统共享弹窗。确认共享，点 **Start Broadcast**，等待倒计时结束。

* iOS 26.4 上这是 ReplayKit Broadcast 选择器——在选择器里选 **SubLive**
* iOS 27+ 上，原生 ScreenCaptureKit 流程会处理这一步
* SubLive 只接收音频——你的画面从不保存或传输

### Step 3: 关掉弹窗，播放音频

点对话框外面把它关掉，切换到 Weverse，播放直播。字幕会悬浮在 **“PiP”** 窗口里，位于 **“Live Translation”** 下方。

* 暂停的直播不会出字幕——没有音频
* 受保护（DRM）的内容可能会阻止音频共享

> **顺便一提：** TikTok 和 YouTube 用的也是完全相同的流程。学会一次，任何 App 的音频都适用。

## FAQ

### Weverse 直播完全没有字幕，也能用吗？

可以。SubLive 用 Apple 的端侧语音和翻译直接翻译音频，不依赖 Weverse 提供字幕。

### 我的屏幕会被录下来或上传吗？

不会。System Audio 只采集音频——画面从不保存或传输。首次下载资源之后，翻译推理在设备端侧运行；App 内确实包含 Firebase Analytics。

### 需要什么样的 iPhone？

iOS 26.4 或更高版本。iOS 26.4 上 System Audio 走 ReplayKit Broadcast 流程；原生 ScreenCaptureKit 流程需要 iOS 27 或更高版本。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。
