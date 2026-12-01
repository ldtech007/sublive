---
title: "Zoom 会议的实时字幕"
scenario: "System Audio 模式"
category: "everyday"
pair: "英语 → 中文"
dek: "要参加一场语言不完全跟得上的 Zoom 会议？用 System Audio 模式——SubLive 会采集 Zoom 的音频，在悬浮 PiP 窗口里显示实时字幕；即使你切换到笔记 App，它也会继续翻译。"
meta:
  - "⏱ 约 2 分钟"
  - "3 个步骤"
  - "iOS 26.4+"
  - "悬浮 PiP"
cardTitle: "用实时字幕跟上 Zoom 会议。"
cardDek: "System Audio 采集 Zoom 的音频——切到其他 App 记笔记时，字幕仍在 PiP 窗口里继续跑。"
updated: "2026-12-02"
---

### Step 0: 开始之前：先完成下载

语言对的资源装好之后，开始按钮才会启用：

* 点 **“Download Speech”** → 等待 **“Speech Ready”**
* 点 **“Download Pack”** → 等待 **“Pack Ready”**

开会之前用 Wi-Fi 先下载好——首次下载需要联网。

### Step 1: 选择 System Audio 模式

选择 **“System Audio——翻译视频和 App 音频”**。这和 Weverse、TikTok、YouTube 用的模式一样：它采集另一个 App 的音频，只采集音频，从不保存或传输你的画面。

* iOS 27+：在系统 ScreenCaptureKit 选择器里选 SubLive
* iOS 26.4：在 ReplayKit Broadcast 选择器里选 SubLive，再点 Start Broadcast

### Step 2: 设好语言，再加入会议

把源语言设为会议里说的语言，目标语言设为你的语言——例如 English (US) → Chinese (Simplified)。然后打开 Zoom，加入会议。

* 源语言必须和实际说的语言一致——Apple 引擎不会自动识别
* 会议中途换了语言，就跟着换源语言
* 说话的人暂停或静音时不会出字幕——字幕只跟着实时音频走

### Step 3: 点“开始翻译”，跟着会议走

点 **“Start Translation”**。字幕会显示在 **“Live Translation”** 下方和悬浮 **“PiP”** 窗口里；切换到备忘录、邮件或日历时，窗口仍会留在屏幕上。

* PiP 窗口可以拖到任意位置——不会一直挡住发言人的画面
* 说过的内容会保存在翻译记录里（最近 500 条），会后可以回顾

> **顺便一提：** 这篇指南讲的是收听 Zoom 会议。如果是你自己要在会议里发言，或者和人在同一个房间面对面交谈，请改用 Microphone 模式——见会议指南。

## FAQ

### 其他会议 App 也能用吗？

同样的 System Audio 流程适用于任何 SubLive 能采集到音频的 App——Teams、Google Meet、Webex 等都一样。步骤完全相同，变的只是你加入的 App。

### 能把我说的话反向翻译给对方吗？

不能——SubLive 只给“你听到的内容”加字幕。它不会替你说话，也不会把翻译好的音频发进会议里。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。30 分钟的会议会超过每天的免费额度——长会之前先开始试用。
