---
title: "在 iPhone 上即時翻譯 Weverse 直播"
scenario: "Weverse • K-pop 直播"
category: "video"
pair: "韓文 → 你的語言"
dek: "SubLive 沒有 Weverse 專屬整合——也不需要。它用與其他 App 完全相同的通用 System Audio 流程來翻譯直播音訊。以下是確切步驟。"
meta:
  - "⏱ 2 分鐘閱讀"
  - "3 個步驟"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "直播沒有字幕？用 System Audio。"
cardDek: "用通用 System Audio 流程即時翻譯 Weverse 直播的音訊——與其他 App 的流程完全相同。"
updated: "2026-12-01"
---

### Step 0: 開始之前：先完成下載

在「Start Translation」啟用之前，裝置端資源必須先就緒。做一次就好，有 Wi-Fi 時做最方便：

* 點按 **「Download Speech」** → 等待顯示 **「Speech Ready」**
* 點按 **「Download Pack」**，選擇韓文 → 你的語言 → 等待顯示 **「Pack Ready」**

### Step 1: 選擇語言並開始

在 SubLive 選擇 **「System Audio — Translate video and app audio」**，來源語言設為韓文、目標語言設為你的語言，再點按 **「Start Translation」**。

* 來源語言必須與實際說的語言相符——韓文直播就選韓文
* 語言組合必須是 Apple 支援的組合

### Step 2: 在系統對話框中確認

iOS 會顯示系統分享對話框。確認分享，點按 **Start Broadcast**，等待倒數結束。

* iOS 26.4 是 ReplayKit 廣播選擇器——在選擇器中選擇 **SubLive**
* iOS 27+ 則由原生 ScreenCaptureKit 流程處理這個步驟
* SubLive 只接收音訊——你的畫面絕不會被儲存或傳送

### Step 3: 關閉對話框並播放音訊

點按對話框外側將其關閉，切換到 Weverse 播放直播。字幕會浮現在 **「PiP」** 視窗的 **「Live Translation」** 下方。

* 暫停的直播不會產生字幕——沒有音訊
* 受保護（DRM）的內容可能會阻擋音訊分享

> **小提醒：** TikTok 與 YouTube 用的也是完全相同的流程。學會一次，任何 App 的音訊都適用。

## FAQ

### Weverse 直播完全沒有字幕，也能用嗎？

可以。SubLive 是用 Apple 的裝置端語音與翻譯直接翻譯音訊，不依賴 Weverse 提供字幕。

### 我的畫面會被錄製或上傳嗎？

不會。System Audio 只擷取音訊——畫面絕不會被儲存或傳送。第一次下載資源後，翻譯推論在裝置端執行；App 內含 Firebase Analytics。

### 需要哪種 iPhone？

iOS 26.4 或以上版本。iOS 26.4 的 System Audio 使用 ReplayKit 廣播流程；原生 ScreenCaptureKit 流程需要 iOS 27 或以上版本。

### 費用是多少？

SubLive Pro 先有 3 天免費試用，之後是 $2.99/month 或 $24.99/year。免費額度是 10 分鐘，之後每天 5 分鐘（每天重設，絕不累積）。
