---
layout: default
title: AI 설정
description: iScript의 AI 해설을 쓰는 방법입니다. iPhone의 AI를 쓸 수 있는 기기에서는 따로 설정할 것이 없고, 그 밖의 기기에서는 Gemini 키를 넣으면 문장 해설을 볼 수 있습니다.
permalink: /api/
locale: ko_KR
page_id: api
---

> 듣기, 연습, 복습, 단어장은 AI 없이도 쓸 수 있습니다. 내장 대본에는 해설도 미리 들어 있습니다.

## AI로 할 수 있는 것

- 문장 해설 (단어, 문법, 쓰이는 상황)
- 비슷한 예문 만들기, 존댓말·반말로 바꿔 보기
- 문장에 대해 질문하기
- 대본 속 상황에서 AI와 대화하고 교정받기
- 가져온 대본의 번역 채우기

## AI를 쓰는 방법은 두 가지입니다

| | iPhone의 AI | Gemini 키 |
| :-- | :-- | :-- |
| 준비할 것 | 없음 | 키를 받아 넣기 |
| 문장 해설 | ○ | ○ |
| Gemini 음성으로 듣기 | - | ○ |
| 예문, 말투 바꾸기, 질문 | ○ | × |
| AI와 대화 | ○ | × |

### iPhone의 AI

Apple Intelligence를 지원하는 iPhone(iOS 27 이상)이면 됩니다. iOS 27부터 Apple Intelligence는 늘 켜져 있어 따로 켤 필요가 없고, 앱에서 설정할 것도, 넣을 키도 없습니다.

하루에 쓸 수 있는 양은 Apple이 정합니다. 다 쓰면 다시 쓸 수 있는 시각을 앱이 알려 줍니다.

### Gemini 키

Gemini 키는 선택 사항입니다. 키를 연결하면 두 가지가 달라집니다.

- 문장을 기기 음성보다 자연스러운 Gemini 음성으로 읽어 줍니다.
- iPhone의 AI를 쓸 수 없을 때(iPhone이 AI를 지원하지 않거나 하루 사용량을 다 썼을 때)는 Gemini가 문장 해설을 만듭니다.

## Gemini 키 받기 (선택)

1. [Google AI Studio](https://aistudio.google.com/app/apikey)에 Google 계정으로 로그인합니다.
2. **Create API key**를 눌러 키를 만듭니다.
3. 만들어진 키를 복사합니다.
4. iScript의 **설정** → **Gemini 키**에 붙여 넣고 저장합니다.

저장한 키는 iPhone의 키체인에만 보관됩니다. 백업 파일이나 문의 메일에 들어가지 않고, 운영자에게도 전달되지 않습니다. 키를 지우면 문장이 더는 Google로 전송되지 않습니다.

## 자주 묻는 질문

### Gemini 키는 무료인가요?

Google AI Studio에는 무료로 쓸 수 있는 등급이 있습니다. 한도와 요금은 Google의 정책을 따르니, 키를 만들 때 Google의 안내를 확인해 주세요.

### 키를 넣었는데 해설이 나오지 않아요.

키를 복사할 때 앞뒤에 공백이 들어가지 않았는지 확인하고, 그래도 안 되면 키를 새로 만들어 넣어 보세요. 설정의 Gemini 키에 “연결됨”이 보이면 정상입니다.

### 문장이 어디로 전송되나요?

iPhone의 AI를 쓰면 Apple의 서버로, Gemini 키를 쓰면 Google로 해당 문장이 전송됩니다. 자세한 내용은 [개인정보 처리방침](/privacy/)에 있습니다.
