---
title: "Zoom 會議即時字幕"
scenario: "System Audio 模式"
category: "everyday"
pair: "英文 → 中文"
dek: "參加一場聽不太懂的語言的 Zoom 會議？請用 System Audio 模式——SubLive 擷取 Zoom 的音訊，在浮動 PiP 視窗顯示即時字幕，切換到筆記 App 時仍持續翻譯。"
meta:
  - "⏱ 2 分鐘閱讀"
  - "3 個步驟"
  - "iOS 26.4+"
  - "浮動 PiP"
cardTitle: "用即時字幕跟上 Zoom 會議。"
cardDek: "System Audio 擷取 Zoom 的音訊——在另一個 App 做筆記時，字幕仍在 PiP 視窗中持續顯示。"
updated: "2026-12-02"
---

### Step 0: 開始之前：先完成下載

語言組合的資源安裝完成後，開始按鈕才會啟用：

* 點按 **"Download Speech"** → 等待顯示 **"Speech Ready"**
* 點按 **"Download Pack"** → 等待顯示 **"Pack Ready"**

開會前先用 Wi-Fi 完成——第一次下載需要連網。

### Step 1: 選擇 System Audio 模式

選擇 **"System Audio — Translate video and app audio"**。這與 Weverse、TikTok、YouTube 用的模式相同：擷取另一個 App 的音訊，僅限音訊，絕不會儲存或傳送你的畫面。

* iOS 27+：在系統 ScreenCaptureKit 選擇器中選擇 SubLive
* iOS 26.4：在 ReplayKit 廣播選擇器中選擇 SubLive，再點按 Start Broadcast

### Step 2: 設定語言，再加入通話

來源語言設為會議中說的語言，目標語言設為你的語言——例如 English (US) → Chinese (Simplified)。再開啟 Zoom 加入通話。

* 來源語言必須與說話內容相符——Apple 引擎不會自動偵測
* 會議中途換語言時，請跟著切換來源語言
* 講者暫停或靜音時不會產生字幕——字幕只跟著即時音訊走

### Step 3: 點按 Start Translation，跟著會議進行

點按 **"Start Translation"**。字幕會出現在 **"Live Translation"** 下方，以及浮動的 **"PiP"** 視窗中；切換到備忘錄、郵件或行事曆時，視窗仍會停留在螢幕上。

* PiP 視窗可以拖到任何位置——不會長時間遮住講者的畫面
* 說過的內容會保留在翻譯紀錄中（最近 500 則），會後可以再回顧

> **小提醒：** 本指南講的是收聽 Zoom 通話。如果是你自己要在會議中說話，或是同一空間裡的面對面對話，請改用麥克風模式——請見會議指南。

## FAQ

### 其他會議 App 也適用嗎？

同一套 System Audio 流程適用於任何 SubLive 能擷取音訊的 App——Teams、Google Meet、Webex 等都一樣。步驟完全相同，只差在加入的 App 不同。

### 可以把我說的話翻譯回去給對方嗎？

不行——SubLive 是把你聽到的內容加上字幕。它不會替你說話，也不會把翻譯過的音訊傳進通話。

### 費用是多少？

SubLive Pro 先有 3 天免費試用，之後是 $2.99/month 或 $24.99/year。免費額度是 10 分鐘，之後每天 5 分鐘（每天重設，絕不累積）。一場 30 分鐘的會議會超過每天的免費額度——長時間通話前請先開始試用。
