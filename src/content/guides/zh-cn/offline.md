---
title: "下载好语言包之后，离线使用 SubLive"
scenario: "离线使用"
category: "everyday"
pair: "Download Pack"
dek: "Apple 的语音识别和翻译在你的 iPhone 上运行——前提是先把它们的资源下载下来。首次下载需要联网；之后翻译就不需要联网了。"
meta:
  - "⏱ 约 2 分钟"
  - "3 个步骤"
  - "iOS 26.4+"
  - "首次下载需要联网"
cardTitle: "语言包下载一次，之后离线翻译。"
cardDek: "首次下载之后，Apple 的语音和翻译都在设备端侧运行——翻译时不需要联网。"
updated: "2026-12-01"
---

### Step 0: 联网时：Download Speech

在有网的时候，为每个会用到的源语言点 **“Download Speech”**，等它显示 **“Speech Ready”**。

* 每个源语言都要做一次，不只一个
* 大文件用 Wi-Fi 下载更快

### Step 1: 联网时：Download Pack

为每个会用到的语言对点 **“Download Pack”**（Check Pack），等它显示 **“Pack Ready”**。

* 一个语言包只覆盖一个语言对的一个方向——如果会来回切换，两个方向都要下载
* 语言包没就绪的语言对，“Start Translation” 一直是灰的

### Step 2: 离线，继续翻译

开飞行模式或没信号也没关系——只要语言包已经在手机上，SubLive 在 System Audio 和 Microphone 两种模式下都能继续翻译。

* 新的语言或语言对要等联网后才能下载
* 可选的 Qwen 本地模型是另外的：它们不在 App 下载里，需要另外侧载（约 680 MB）

> **坐飞机或出门之前：** 前一晚打开 SubLive，为你的语言对跑一遍 Download Speech 和 Download Pack，确认两项都显示 Ready。离线设置就这么多。

## FAQ

### SubLive 从第一次打开就能完全离线吗？

不能。首次使用的语音和翻译资源必须先下载一次，这需要联网。下载好之后，翻译就在设备端侧离线运行。

### Qwen 模型包含在下载里吗？

不包含。Qwen 本地模型不属于 App Store 下载的一部分——需要另外侧载，大约占用 680 MB。

### 多少钱？

SubLive Pro 先有 3 天免费试用，之后 $2.99/月或 $24.99/年。免费额度是总共 10 分钟，之后每天 5 分钟（每天重置，不累计）。
