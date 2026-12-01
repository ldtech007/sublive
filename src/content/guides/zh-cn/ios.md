---
title: "iOS 26.4 与 iOS 27 上的 System Audio"
scenario: "iOS 版本"
category: "help"
pair: "iOS 26.4+"
dek: "SubLive 最低支持 iOS 26.4，两个版本都能跑——但 System Audio 获取其他 App 音频的方式，在每个版本上走的 iOS 机制不同。这一步是唯一真正的区别。"
meta:
  - "⏱ 约 2 分钟"
  - "Broadcast 与 ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "iOS 26.4 与 iOS 27 上的 System Audio。"
cardDek: "为什么设置步骤会因 iOS 版本而不同——以及哪些地方完全一样。"
updated: "2026-12-01"
---

### Step 0: iOS 26.4：走 ReplayKit Broadcast

26.4 上还没有原生流程，所以 System Audio 要走 iOS 广播：

* 在 SubLive 里点 **“Start Translation”**
* 在广播选择器里选 **SubLive**
* 点 **Start Broadcast**，等待倒计时
* 点对话框外面把它关掉，切换到其他 App，播放音频

### Step 1: iOS 27+：原生 ScreenCaptureKit 流程

iOS 27 新增了原生 ScreenCaptureKit 路径，共享步骤直接在系统流程里完成——不用绕到广播选择器：

* 在 SubLive 里点 **“Start Translation”**
* 在系统弹窗里确认共享
* 切换到你的 App，播放视频或音频；字幕会悬浮显示在 PiP 窗口里

### Step 2: 两个版本都一样的地方

其余一切在两个版本上完全相同：

* 开始之前，**“Download Speech”** 和 **“Download Pack”** 都必须显示 Ready
* 采集的是**纯音频**——画面从不保存或传输
* Microphone 模式在两个版本上都**不需要系统共享弹窗**
* 同样的限制：视频暂停不出字幕，DRM 内容可能阻止共享，源语言必须和实际说的语言一致，语言对必须受 Apple 支持

> **不知道自己是哪个版本？** 启动 System Audio 时如果出现了广播选择器，你走的就是 iOS 26.4 的路径——选 SubLive，再点 Start Broadcast。如果直接跳到系统确认，那就是 iOS 27+。

## FAQ

### 一定要 iOS 27 才能用 SubLive 吗？

不用。SubLive 最低支持 iOS 26.4。iOS 27 只改变了 System Audio 的启动方式——26.4 上的 Broadcast 路径同样能完成这件事。

### iOS 27 的流程会录下我的屏幕吗？

SubLive 只用它来取音频。无论哪个版本，SubLive 都不会保存或传输你的画面。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。
