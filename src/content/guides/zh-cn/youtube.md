---
title: "在 iPhone 上翻译没有字幕的 YouTube 视频"
scenario: "YouTube • 无字幕"
category: "video"
pair: "无需字幕"
dek: "YouTube 的自动翻译需要字幕轨道。SubLive 不需要——它用和其他 App 一样的通用 System Audio 流程，直接翻译视频的音频。没有针对 YouTube 的专门集成。"
meta:
  - "⏱ 约 2 分钟"
  - "3 个步骤"
  - "iOS 26.4+"
  - "无需字幕"
cardTitle: "没有 CC？SubLive 直接翻译音频。"
cardDek: "用 System Audio 翻译音频，翻译没有字幕的 YouTube 视频。"
updated: "2026-12-01"
---

可以。SubLive 会把 YouTube 视频的音频翻成实时双语字幕，即使视频没有字幕也一样。在 SubLive 启动 System Audio，再播放视频，字幕就会以画中画窗口悬浮在 YouTube 上方。

### Step 0: 开始之前：先完成下载

“Start Translation” 只有在语言对的资源已经装到手机上之后才会启用：

- 点 **“Download Speech”** → 等待 **“Speech Ready”**
- 点 **“Download Pack”** → 等待 **“Pack Ready”**

### Step 1: 选语言，开始

选择 <strong>“System Audio——翻译视频和 App 音频”</strong>，把源语言设为视频里说的语言，目标语言设为你的语言，然后点 **“Start Translation”**。

- 例如：韩语烹饪视频 → 韩语 → 英语
- 源语言必须和音频一致，语言对必须是支持的组合

### Step 2: 在系统弹窗里确认

在 iOS 弹窗里确认共享，点 <strong>Start Broadcast</strong>，等待倒计时。

- 在系统菜单里选 <strong>SubLive</strong>，再点「开始直播」
- 只采集音频——画面从不保存或传输

### Step 3: 关掉弹窗，播放音频

点对话框外面把它关掉，切换到 YouTube，播放视频。字幕会悬浮在 **“PiP”** 窗口里。

- 视频暂停，字幕也跟着停——没有音频，就没有字幕
- 倒回去重播，SubLive 会把那一段重新翻译一遍
- 受保护（DRM）的视频可能会完全阻止音频共享

> **为什么自动翻译不行、这个可以：** YouTube 翻译的是字幕文件；SubLive 翻译的是声音本身，所以没有 CC 轨道也没关系。

## FAQ

### 直播和 Shorts 也能用吗？

可以，只要 iOS 会共享音频。步骤和 System Audio 完全一样——首播、直播、Shorts 和普通视频播放音频的方式都一样。受 DRM 保护的内容可能会阻止共享。

### 翻译会把内容发到服务器吗？

不会。首次下载好语音和翻译资源之后，翻译就在你的手机上完成，离线也能用（那次下载需要联网）。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。需要 iOS 26.4 或更高版本。
