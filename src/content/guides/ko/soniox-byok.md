---
title: "SubLive에 내 Soniox 키 입력하기 (Pro)"
scenario: "클라우드 엔진 옵션"
category: "everyday"
pair: "Soniox"
dek: "기기 내 엔진은 오프라인 그대로입니다. Pro 사용자는 선택적으로 본인의 Soniox API 키를 쓸 수 있으며, 그 경우 오디오는 Soniox로 전송되어 오프라인이 아닙니다."
meta:
  - "⏱ 5 min"
  - "3 steps"
  - "iOS 26.4+"
  - "Pro"
cardTitle: "내 키, 내 클라우드 엔진 — 원할 때만."
cardDek: "선택형 Pro 기능: 본인의 Soniox 키로 클라우드 음성 인식. 기기 내 Qwen과 Apple Speech는 완전히 오프라인으로 유지됩니다."
updated: "2026-12-18"
---

SubLive에는 두 종류의 음성 엔진이 있습니다. **기기 내 엔진** — Apple Speech와 v1.5에 추가된 로컬 **Qwen** 엔진(전환 가능, 다국어 정확도가 높고 토큰 단위 스트리밍으로 지연이 낮음) — 은 모두 iPhone 안에서 동작하며 오디오가 업로드되지 않습니다.

별도로 **Pro 사용자는 본인의 Soniox API 키를 입력할 수 있습니다**. 이 클라우드 모드에서는 인식용 오디오가 Soniox로 전송됩니다. 오디오가 기기를 떠나는 경우는 이 모드뿐이며, 직접 키를 넣고 선택했을 때만 일어납니다. 키를 넣지 않으면 SubLive는 완전히 오프라인으로 유지됩니다.

### 1단계: Soniox API 키 받기

**1. 가입.** [console.soniox.com/signup](https://console.soniox.com/signup) 에서 이메일로 가입하거나 Google / GitHub로 로그인하세요.

![Soniox 가입 페이지 일러스트](/soniox-byok-1-signup.png)

**2. 키 만들기.** 콘솔에 로그인해 기본 프로젝트(**My First Project**)를 열고, 왼쪽에서 **API Keys → Create API key**를 선택하세요. 알아보기 쉬운 이름(예: `SubLive`)을 짓고 **Full access**를 켠 뒤 만드세요.

![Soniox 콘솔에서 API 키를 만드는 일러스트](/soniox-byok-2-create-key.png)

**3. 바로 복사.** 전체 키는 **한 번만** 표시됩니다. 화면을 닫기 전에 복사해 안전한 곳에 저장하세요. 키를 누구에게도 보내지 마세요. 키를 아는 사람은 잔액을 쓸 수 있습니다.

![키는 한 번만 표시되니 바로 복사하라는 일러스트](/soniox-byok-3-copy-key.png)

**4. 충전.** **Add Funds / Billing**에서 카드를 등록하고 충전하세요. Soniox는 선불제이며 최소 충전은 $10, 요금은 환불 불가, 이중 언어 실시간 사용은 시간당 약 $0.18입니다(2026-12-13 확인). $10이면 약 55시간 쓸 수 있습니다. **먼저 최소 금액만** 충전하세요. autopay는 기본으로 꺼져 있으니 켜지 않아도 됩니다.

![Soniox 콘솔에서 $10 충전하는 일러스트](/soniox-byok-4-add-funds.png)

### 2단계: SubLive에 키 입력

SubLive 설정에서 Soniox 엔진을 선택하고 API 키를 붙여 넣으세요. Pro 기능이며 중국 빌드에서도 사용할 수 있습니다.

### 3단계: 연결이 끊기면

연결이 끊기면 SubLive는 Soniox 재연결을 시도합니다. 로컬 엔진으로 **자동 전환되지는 않습니다**. 오프라인 인식을 원하면 직접 Qwen이나 Apple Speech로 되돌리세요.

> **개인정보 한 줄 요약:** Qwen / Apple Speech = 기기 내 처리, 업로드 없음. 내 Soniox 키 = 오디오가 본인 계정과 잔액으로 Soniox에 전송됨.

## 자주 묻는 질문

### SubLive가 오디오를 업로드하나요?

기기 내 모드에서는 아닙니다. 본인의 Soniox 키를 넣고 클라우드 엔진을 쓸 때만 오디오가 Soniox로 전송됩니다.

### Soniox 요금은 누가 내나요?

본인이 선불 잔액에서 직접 냅니다. 최소 $10부터 시작하고, 환불 불가임을 기억하세요.
