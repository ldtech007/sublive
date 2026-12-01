---
title: "iPhone에서 Weverse 라이브를 실시간으로 번역하는 방법"
scenario: "Weverse • K-pop LIVE"
category: "video"
pair: "KO → 내 언어"
dek: "SubLive에는 Weverse 전용 연동 기능이 없어요. 그리고 필요하지도 않아요. 다른 모든 앱과 똑같은 일반적인 System Audio 방식으로 라이브 오디오를 번역해요. 정확한 단계를 알려드릴게요."
meta:
  - "⏱ 2분 분량"
  - "3단계"
  - "iOS 26.4+"
  - "System Audio"
cardTitle: "라이브에 자막이 없나요? System Audio를 쓰세요."
cardDek: "Weverse 라이브의 오디오를 일반적인 System Audio 방식으로 실시간 번역하세요. 다른 모든 앱과 같은 방식이에요."
updated: "2026-12-01"
---

### Step 0: 시작하기 전에 다운로드를 끝내세요

온디바이스 리소스가 준비되기 전에는 “Start Translation”이 비활성화돼 있어요. 한 번만 하면 되고, 가능하면 Wi-Fi에서 하세요.

* **“Download Speech”**를 누르고 **“Speech Ready”**가 될 때까지 기다리세요
* 한국어 → 내 언어 순서로 **“Download Pack”**을 누르고 **“Pack Ready”**가 될 때까지 기다리세요

### Step 1: 언어를 고르고 시작하세요

SubLive에서 **“System Audio — Translate video and app audio”**를 고르고, 원본 언어는 한국어, 대상 언어는 내 언어로 설정한 뒤 **“Start Translation”**을 누르세요.

* 원본 언어가 실제로 말하는 언어와 일치해야 해요. 한국어 라이브라면 한국어를 고르세요
* 언어 쌍은 Apple이 지원해야 해요

### Step 2: 시스템 대화상자에서 확인하세요

iOS 시스템 공유 대화상자가 나타나요. 공유를 확인하고 **Start Broadcast**를 누른 뒤 카운트다운이 끝날 때까지 기다리세요.

* iOS 26.4에서는 ReplayKit Broadcast 선택 화면이에요. 선택 화면에서 **SubLive**를 고르세요
* iOS 27+에서는 네이티브 ScreenCaptureKit 방식이 이 단계를 처리해요
* SubLive는 오디오만 받아요. 화면은 절대 저장하거나 전송하지 않아요

### Step 3: 닫고 오디오를 재생하세요

대화상자 바깥을 눌러 닫고, Weverse로 전환해 라이브를 재생하세요. **“PiP”** 창에 **“Live Translation”** 아래 자막이 라이브 위에 떠요.

* 일시 정지된 라이브에서는 자막이 나오지 않아요. 오디오가 없으니까요
* 보호된(DRM) 콘텐츠는 오디오 공유를 막을 수 있어요

> **알아두세요:** TikTok과 YouTube도 똑같은 방식이에요. 한 번만 익히면 어떤 앱의 오디오에도 쓸 수 있어요.

## FAQ

### Weverse 라이브에 자막이 전혀 없어도 동작하나요?

네. SubLive는 Apple의 온디바이스 음성·번역으로 오디오 자체를 번역하기 때문에 Weverse가 자막을 제공하는지 여부와 무관해요.

### 제 화면이 녹화되거나 업로드되나요?

아니요. System Audio는 오디오만 가져와요. 화면은 절대 저장하거나 전송하지 않아요. 번역 추론은 첫 리소스 다운로드 이후 온디바이스에서 동작해요. 앱에는 Firebase Analytics가 포함되어 있어요.

### 어떤 iPhone이 필요한가요?

iOS 26.4 이상이에요. iOS 26.4에서는 System Audio가 ReplayKit Broadcast 방식을 쓰고, 네이티브 ScreenCaptureKit 방식은 iOS 27 이상이 필요해요.

### 요금은 얼마인가요?

SubLive Pro는 3-day free trial로 시작하고, 이후 $2.99/month 또는 $24.99/year예요. 무료 이용은 총 10분, 이후 하루 5분이에요(매일 초기화되며 누적되지 않아요).
