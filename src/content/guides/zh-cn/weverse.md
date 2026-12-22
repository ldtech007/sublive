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
updated: "2026-12-22"
---

可以。SubLive 能在 iPhone 上给任何一场 Weverse 直播实时加上翻译字幕：它通过 System Audio 收听直播音频，在手机本地识别语音并翻译，不需要接入 Weverse，也不需要会员。Weverse 自己的直播字幕是付费 Digital Membership 的权益，每个艺人要单独开会员（Weverse 公告，2025 年 1 月 16 日）。

### Step 0: 开始之前：先完成下载

“Start Translation” 在资源就绪之前一直是灰的。做一次就行，有 Wi-Fi 时做最好：

- 点 **“Download Speech”** → 等待 **“Speech Ready”**
- 点 <strong>“Download Pack”</strong>，语言对为韩语 → 你的语言 → 等待 **“Pack Ready”**

### Step 1: 选语言，开始

在 SubLive 里选择 <strong>“System Audio——翻译视频和 App 音频”</strong>，把源语言设为韩语，目标语言设为你的语言，然后点 **“Start Translation”**。

- 源语言必须和实际说的语言一致——韩语直播就选韩语
- 语言对必须是支持的组合

### Step 2: 在系统弹窗里确认

iOS 会弹出系统共享弹窗。确认共享，点 <strong>Start Broadcast</strong>，等待倒计时结束。

- 在系统菜单里选 <strong>SubLive</strong>，再点「开始直播」
- SubLive 只接收音频——你的画面从不保存或传输

### Step 3: 关掉弹窗，播放音频

点对话框外面把它关掉，切换到 Weverse，播放直播。字幕会悬浮在 **“PiP”** 窗口里，位于 **“Live Translation”** 下方。

- 暂停的直播不会出字幕——没有音频
- 受保护（DRM）的内容可能会阻止音频共享

> **顺便一提：** TikTok 和 YouTube 用的也是完全相同的流程。学会一次，任何 App 的音频都适用。

## FAQ

### Weverse 自己有直播字幕吗？

有，但那是付费 Digital Membership 的权益，每个艺人要单独开会员（Weverse 公告，2025 年 1 月 16 日）。如果你没有该艺人的会员，或者这场直播没有可用的字幕，Weverse 播放器里根本没得开——SubLive 是直接翻译音频本身。

### Weverse 直播完全没有字幕，也能用吗？

可以。SubLive 直接翻译音频，不依赖 Weverse 提供字幕。

### 我的屏幕会被录下来或上传吗？

不会。System Audio 只采集音频——画面从不保存或传输。首次下载好资源之后，翻译就在你的手机上完成，离线也能用。

### 需要什么样的 iPhone？

iOS 26.4 或更高版本。开始 System Audio 时，在系统菜单里选 SubLive、再点「开始直播」，等待倒计时结束。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。

### SubLive v1.5 有什么变化？

v1.5 新增了端侧 Qwen 语音引擎（与 Apple Speech 并列），Pro 用户还可以自带 Soniox 密钥（BYOK）使用云端引擎。端侧模式下不上传任何内容，首次下载资源后可离线翻译。BYOK 模式下音频会发送给 Soniox 识别——该模式不是离线模式，且只有你自己添加密钥并主动选择时才会启用。详见 [Soniox BYOK 指南](/zh-cn/guides/soniox-byok/)。

### 能翻译画面上的文字吗？

本指南讲的是直播音频。屏幕 OCR 对部分画面文字有帮助，但不支持竖排文字，生肉漫画翻译也不是支持的用途——不要指望 SubLive 做这些。

### 直播说的是日语不是韩语怎么办？

开始前把源语言设成实际说的语言。SubLive 不会自动检测源语言，设错会导致字幕很差或没有字幕。

## 相关指南

- [在 iPhone 上翻译 Twitch 直播](/zh-cn/guides/twitch/)
- [在 iPhone 上翻译 VTuber 直播](/zh-cn/guides/vtuber/)
- [在 iPhone 上翻译播客](/zh-cn/guides/podcast/)

核查日期 2026-12-22。
