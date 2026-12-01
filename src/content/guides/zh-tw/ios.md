---
title: "iOS 26.4 與 iOS 27 的 System Audio"
scenario: "iOS 版本"
category: "help"
pair: "iOS 26.4+"
dek: "SubLive 的最低支援版本是 iOS 26.4，兩個版本都能跑——但 System Audio 在各版本上是透過不同的 iOS 機制取得其他 App 的音訊。只有這個步驟真的不一樣。"
meta:
  - "⏱ 2 分鐘閱讀"
  - "廣播 vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "iOS 26.4 與 iOS 27 的 System Audio。"
cardDek: "為什麼設定步驟會因 iOS 版本而不同——以及哪些部分完全一樣。"
updated: "2026-12-01"
---

### Step 0: iOS 26.4：ReplayKit 廣播流程

26.4 還沒有原生流程，因此 System Audio 要透過 iOS 廣播來進行：

* 在 SubLive 點按 **「Start Translation」**
* 在廣播選擇器中選擇 **SubLive**
* 點按 **Start Broadcast**，等待倒數結束
* 點按對話框外側將其關閉，切換 App 並播放音訊

### Step 1: iOS 27+：原生 ScreenCaptureKit 流程

iOS 27 加入了原生 ScreenCaptureKit 流程，分享步驟直接在系統流程內完成——不需要再繞到廣播選擇器：

* 在 SubLive 點按 **「Start Translation」**
* 在系統對話框中確認分享
* 切換到你的 App 並播放影片或音訊，字幕會浮現在 PiP 視窗

### Step 2: 兩個版本相同的地方

其他部分在兩個版本上完全一樣：

* 開始之前，**「Download Speech」** 與 **「Download Pack」** 都必須顯示 Ready
* 擷取內容**僅限音訊**——畫面絕不會被儲存或傳送
* 麥克風模式在兩個版本上都**不需要系統分享對話框**
* 限制也相同：暫停的影片不會產生字幕、DRM 可能阻擋分享、來源語言必須相符、語言組合必須是 Apple 支援的組合

> **不確定自己是哪個版本？** 如果啟動 System Audio 時出現廣播選擇器，你走的是 iOS 26.4 的流程——選擇 SubLive 再點按 Start Broadcast。如果直接出現系統確認畫面，你就是 iOS 27+。

## FAQ

### 一定要 iOS 27 才能用 SubLive 嗎？

不用。SubLive 的最低支援版本是 iOS 26.4。iOS 27 只改變 System Audio 的啟動方式——26.4 的廣播流程一樣能完成同樣的事。

### iOS 27 的流程會擷取我的畫面嗎？

SubLive 只用它來取音訊。無論哪個版本，SubLive 都不會儲存或傳送你的畫面。

### 費用是多少？

SubLive Pro 先有 3 天免費試用，之後是 $2.99/month 或 $24.99/year。免費額度是 10 分鐘，之後每天 5 分鐘（每天重設，絕不累積）。
