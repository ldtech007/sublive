---
title: "iOS 26.4와 iOS 27의 System Audio"
scenario: "iOS 버전"
category: "help"
pair: "iOS 26.4+"
dek: "SubLive의 지원 시작 버전은 iOS 26.4라서 둘 다에서 동작해요. 다만 System Audio가 다른 앱의 오디오에 접근하는 iOS 방식이 버전마다 달라요. 그 한 단계가 유일한 실질적인 차이예요."
meta:
  - "⏱ 2분 분량"
  - "Broadcast vs ScreenCaptureKit"
  - "iOS 26.4+"
cardTitle: "iOS 26.4와 iOS 27의 System Audio."
cardDek: "iOS 버전에 따라 설정이 왜 다르게 보이는지, 그리고 무엇이 그대로인지 알려드릴게요."
updated: "2026-12-01"
---

### Step 0: iOS 26.4에서는 ReplayKit Broadcast 방식

26.4에서는 네이티브 방식을 아직 쓸 수 없어서 System Audio가 iOS 브로드캐스트를 거쳐요.

* SubLive에서 **“Start Translation”**을 누르세요
* 브로드캐스트 선택 화면에서 **SubLive**를 고르세요
* **Start Broadcast**를 누르고 카운트다운을 기다리세요
* 대화상자 바깥을 눌러 닫고, 앱을 전환한 뒤 오디오를 재생하세요

### Step 1: iOS 27+에서는 네이티브 ScreenCaptureKit 방식

iOS 27부터는 네이티브 ScreenCaptureKit 방식이 추가돼서, 공유 단계를 시스템 흐름 안에서 처리해요. 브로드캐스트 선택 화면을 거치지 않아요.

* SubLive에서 **“Start Translation”**을 누르세요
* 시스템 대화상자에서 공유를 확인하세요
* 앱으로 전환해 영상이나 오디오를 재생하세요. 자막이 PiP에 떠요

### Step 2: 두 버전에서 똑같이 유지되는 것

그 외의 모든 것은 버전과 관계없이 동일해요.

* Start가 활성화되려면 **“Download Speech”**와 **“Download Pack”**이 Ready 상태여야 해요
* 가져오는 것은 **오디오뿐**이에요. 화면은 절대 저장하거나 전송하지 않아요
* Microphone 모드는 두 버전 모두 **시스템 공유 대화상자가 필요 없어요**
* 제한도 같아요. 일시 정지된 영상에서는 자막이 나오지 않고, DRM이 공유를 막을 수 있으며, 원본 언어가 일치해야 하고, 언어 쌍은 Apple이 지원해야 해요

> **내 버전이 뭔지 모르겠다고요?** System Audio를 시작할 때 브로드캐스트 선택 화면이 뜨면 iOS 26.4 방식이에요. SubLive를 고르고 Start Broadcast를 누르세요. 시스템 확인 화면으로 바로 넘어가면 iOS 27+예요.

## FAQ

### SubLive를 쓰려면 iOS 27이 필요한가요?

아니요. SubLive의 지원 시작 버전은 iOS 26.4예요. iOS 27이 바꾸는 것은 System Audio의 시작 방식뿐이고, 26.4의 Broadcast 방식도 같은 일을 해요.

### iOS 27 방식이 제 화면을 가져가나요?

SubLive는 오디오만 가져와요. 어느 버전에서도 화면은 SubLive가 저장하거나 전송하지 않아요.

### 요금은 얼마인가요?

SubLive Pro는 3-day free trial로 시작하고, 이후 $2.99/month 또는 $24.99/year예요. 무료 이용은 총 10분, 이후 하루 5분이에요(매일 초기화되며 누적되지 않아요).
