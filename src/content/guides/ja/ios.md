---
title: "iOS 26.4とiOS 27でのSystem Audioの違い"
scenario: "iOSのバージョン"
category: "help"
pair: "iOS 26.4+"
dek: "SubLiveの対応OSはiOS 26.4なので、どちらのバージョンでも動作します。ただし、System Audioを使い始めるときの手順がバージョンによって少し異なります。実質的な違いはこの1ステップだけです。"
meta:
  - "⏱ 約2分で読めます"
  - "iOS 26.4 と iOS 27 で変わること"
  - "iOS 26.4+"
cardTitle: "iOS 26.4とiOS 27でSystem Audioが変わる理由。"
cardDek: "iOSのバージョンで設定画面が違う理由と、変わらない部分を解説します。"
updated: "2026-12-01"
---

### ステップ0：iOS 26.4の場合

iOS 26.4では、始める前にシステムの選択画面でSubLiveを選ぶひと手間があります。

- SubLiveで<strong>“Start Translation”</strong>をタップします
- システムの選択画面で<strong>SubLive</strong>を選びます
- <strong>Start Broadcast</strong>をタップし、カウントダウンを待ちます
- ダイアログの外側をタップして閉じ、アプリを切り替えて音声を再生します

### ステップ1：iOS 27+の場合

iOS 27+では、システムの選択画面でSubLiveを選ぶだけで始められます。

- SubLiveで<strong>“Start Translation”</strong>をタップします
- システムの選択画面で<strong>SubLive</strong>を選びます
- アプリに切り替えて動画や音声を再生すると、字幕がPiPに表示されます

### ステップ2：どちらでも変わらないこと

それ以外はバージョンを問わず同じです。

- <strong>“Download Speech”</strong>と<strong>“Download Pack”</strong>がReadyにならないとStartは有効になりません
- 取得するのは<strong>音声のみ</strong>です — 画面の映像が保存・送信されることはありません
- Microphoneモードはどちらのバージョンでも<strong>共有の確認画面は出ません</strong>
- 制限も同じです。一時停止中の動画では字幕は出ず、DRMで共有がブロックされる場合があり、音声言語は一致させる必要があり、ペアは対応している組み合わせでなければなりません

> **自分のバージョンがわからない場合：** System Audioの開始時にシステムの選択画面が出て、SubLiveを選ぶ手順があればiOS 26.4方式です。SubLiveを選んで「ブロードキャストを開始」をタップしてください。選択画面が出ずに確認画面に直接進めばiOS 27+です。

## FAQ

### SubLiveを使うにはiOS 27が必要ですか？

いいえ。SubLiveの対応OSはiOS 26.4です。iOS 27で変わるのはSystem Audioの開始方法だけで、26.4の手順でも同じことができます。

### iOS 27の方式では画面が取り込まれますか？

SubLiveは音声のみに使います。どちらのバージョンでも、画面の映像がSubLiveによって保存・送信されることはありません。

### 料金はいくらですか？

SubLive Proは3日間無料トライアルから始まり、その後は$2.99/monthまたは$24.99/yearです。無料利用は合計10分、その後は1日5分（毎日リセット、繰り越しなし）です。
