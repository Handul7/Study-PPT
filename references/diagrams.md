# 도식 10종과 아이콘

고르는 순서: 대본 문단이 무엇을 말하는지 먼저 한 단어로 정한 뒤 아래 표에서 고른다.

| 문단이 말하는 것 | 도식 |
|---|---|
| 발표 제목, 장 구분 | `title` |
| 여러 대상을 같은 기준으로 견줌 | `compare` |
| 순서대로 일어나는 일 | `flow` |
| 파일·화면·코드 하나를 보여줌 | `card` |
| 확인할 것, 할 일, 정리 | `checklist` |
| 양, 진척, 반복되는 낭비 | `progress` |
| 둘의 대비 (전/후, 나쁜 예/좋은 예) | `pair` |
| 종류, 구성 요소, 기준 나열 | `icons` |
| 되풀이되는 과정 | `cycle` |
| 영상을 함께 보기 | `video` |

아래에서 "클릭"은 헤드라인이 나온 뒤 필요한 클릭 수다. 글자 수 제한은 모두 공백 포함이며 빌드가 검사한다.

## 아이콘

글자만 있는 화면을 줄이려고 여러 도식에 아이콘을 붙일 수 있다. `icon`에는 다섯 가지를 쓸 수 있고, 없는 이름은 빌드가 막는다.

- 기본 아이콘 이름: `robot` (아래 뜻 표)
- 앱 이름: `muse` (아래 앱 목록)
- 직접 그린 SVG: `"./icons/ghost.svg"` (아래 "직접 그리는 재미있는 아이콘")
- 그림 파일: `"./logo.png"` (`scenes.json` 기준 경로. 가져온 그림이므로 `source`를 단다)
- 글자 배지: `"letter:퍼"` (실제 아이콘을 구할 수 없는 서비스)

| 어디에 | 쓰는 법 |
|---|---|
| `title` | `"icon": "robot"` 또는 여러 개면 `"icons": ["muse", "pickle"]` (제목 위에 크게, 최대 6개) |
| `compare`의 `columns` | `{ "text": "비서 A", "icon": "chat" }` |
| `flow`, `cycle`의 `nodes` | `{ "text": "요약", "icon": "robot" }` |
| `pair`의 `left`, `right` | `"icon": "clock"` (제목 위에) |
| `pair`와 `card`의 `lines`, `checklist`의 `items` | `{ "text": "피클", "icon": "pickle" }` (글자 앞에 작게) |
| `icons`의 `items` | `{ "icon": "memory", "label": "기억" }` (필수) |

글자만 쓴 항목과 `{ text, icon }` 항목을 한 목록에 섞어도 된다. 다만 한 도식 안에서는 모두 붙이거나 모두 빼는 편이 정돈돼 보인다.

| 뜻 | 아이콘 이름 |
|---|---|
| 사람, 조직 | `user` `team` `school` `building` `home` |
| 일, 도구 | `code` `doc` `folder` `settings` `pen` `book` `laptop` `phone` `cloud` `robot` |
| 소통, 매체 | `chat` `mail` `news` `mic` `video` `play` `image` `globe` `link` |
| 시간, 계획 | `clock` `calendar` `flag` `target` `rocket` `loop` |
| 돈, 수치 | `money` `chart` `trend` `cart` |
| 판단, 상태 | `check` `close` `plus` `arrow` `question` `warning` `idea` `star` `heart` `eye` |
| 보안, 데이터 | `lock` `shield` `memory` `search` `bolt` `download` `upload` `trash` `pin` |

뜻이 맞는 아이콘이 없으면 붙이지 않는다. 억지로 끼워 맞춘 아이콘은 글자보다 헷갈린다.

기본 아이콘은 입체 컬러 그림으로 나오고, 나타날 때 톡 튀어나온다. 차분한 선 아이콘을 원하면 덱 맨 위에 `"icons": "line"`을 쓴다.

### 누르는 항목

`compare`의 `columns`, `flow`와 `cycle`의 `nodes`, `card`와 `pair`의 `lines`, `checklist`와 `icons`의 `items`에는 `url`을 붙일 수 있다. 밑줄이 생기고 누르면 새 탭에서 열린다. `card`의 `pill`도 `{ "text": "영상 보기", "url": "..." }`로 쓰면 눌린다. 영상 주소에는 ▶, 나머지에는 ↗가 자동으로 붙는다. Threads, Instagram, X처럼 주소만으로 영상인지 알 수 없으면 `"video": true`를 함께 쓴다.

**"영상 보기"처럼 눌러야 할 것 같은 글자에는 반드시 `url`을 단다.** 없으면 빌드가 "주의"로 알려준다.

```json
{ "text": "데모 영상 보기", "icon": "play", "url": "https://www.youtube.com/watch?v=영상ID" }
```

### 서비스·회사 아이콘

**글자에 서비스 이름이 있으면 빌드가 실제 아이콘을 자동으로 붙인다.** `"12-02 ChatGPT Dots"`라고만 써도 ChatGPT 아이콘이 나온다. 한글 이름(클로드, 제미나이, 챗GPT)도 알아본다.

- 붙는 곳: `compare`의 대상, `flow`·`cycle`의 노드, `checklist`의 항목, `card`의 줄과 창 제목, `pair`의 양쪽 제목.
- 목록의 절반이 넘는 항목에 붙을 때만 붙인다. 남은 항목은 빌드가 "주의"로 알려주니 `icon`을 직접 채운다.
- 직접 쓴 `icon`이 우선이다. 붙이고 싶지 않은 항목은 `"icon": false`.
- `title`과 `icons` 도식은 직접 쓴다. 서비스를 다루는 덱이면 제목에 주인공들의 아이콘을 `icons`로 늘어놓는다.

쓸 수 있는 이름: `muse`(뮤즈) `pickle`(피클) `bird`(네이버 버드) `duet`(클로드 듀엣) `chatgpt`(ChatGPT) `claude`(Claude) `gemini`(Gemini) `perplexity`(Perplexity) `copilot`(Copilot) `grok`(Grok) `deepseek`(DeepSeek) `youtube`(YouTube) `kakaotalk`(카카오톡) `naver`(네이버) `navermap`(네이버 지도) `google`(Google) `gmail`(Gmail) `googlecalendar`(Google 캘린더) `googledrive`(Google 드라이브) `instagram`(Instagram) `threads`(Threads) `facebook`(Facebook) `whatsapp`(WhatsApp) `x`(X) `tiktok`(TikTok) `notion`(Notion) `slack`(Slack) `github`(GitHub) `teams`(Microsoft Teams) `zoom`(Zoom) `discord`(Discord) `telegram`(Telegram) `figma`(Figma) `canva`(Canva) `obsidian`(Obsidian) `coupang`(쿠팡) `musinsa`(무신사) `korail`(코레일+) `suno`(Suno) `notebooklm`(NotebookLM) `elevenlabs`(ElevenLabs) `genspark`(Genspark) `manus`(Manus) `runway`(Runway) `lovable`(Lovable) `gamma`(Gamma) `metaai`(Meta AI) `kling`(Kling) `wrtn`(뤼튼) `adot`(에이닷) `mistral`(Mistral) `luma`(Luma) `replit`(Replit) `linear`(Linear) `liner`(Liner) `clovanote`(클로바노트) `capcut`(CapCut) `cursor`(Cursor) `openai`(OpenAI) `anthropic`(Anthropic) `antigravity`(Antigravity) `n8n`(n8n) `vercel`(Vercel) `supabase`(Supabase)

스킬에는 로고 그림이 없고 이름과 공식 주소만 있다. **빌드가 이 덱에 필요한 로고만 인터넷에서 받아 `scenes.json` 옆 `icons/`에 저장한다.** 다음 빌드부터는 저장된 것을 쓴다. 인터넷이 안 되면 첫 글자 배지로 대신하고 "주의"로 알려준다.

목록에 없는 서비스는 만들기 전에 등록한다. 한 번 등록하면 다음 덱에서도 자동으로 붙는다. 순서대로 시도한다. 명령은 덱 폴더에서 실행한다.

```bash
# 1. 앱이 있는 서비스: 찾아서 개발사를 확인하고 등록한다
node "$SKILL_DIR/templates/html-deck/app-icon.mjs" "앱 이름"
node "$SKILL_DIR/templates/html-deck/app-icon.mjs" --id 번호 --name 영문이름 --label "표시 이름" --aka "한글 이름,다른 이름"
# 2. 앱이 없는 회사: 공식 홈페이지에 등록된 아이콘
node "$SKILL_DIR/templates/html-deck/app-icon.mjs" --site https://공식주소 --name 영문이름 --label "표시 이름" --aka "한글 이름"
```

- 한국 앱스토어에 없으면 미국 앱스토어에서도 찾는다. 다른 나라는 `--country jp`처럼 쓴다.
- 등록한 것은 그 덱(`icons/brands.json`)에서만 쓴다. 자주 쓰는 서비스는 `--global`을 붙이면 모든 덱에서 쓴다(`~/.config/study-ppt/brands.json`).
- 비슷한 이름의 사칭 앱이 많다. 개발사가 맞는지 꼭 본다.
- 둘 다 안 되면(홈페이지가 접속을 막는 Midjourney 등) 웹에서 공식 자료실을 찾아 로고를 `icons/이름.png`로 저장해 `"./icons/이름.png"`로 쓰거나 `"letter:첫글자"`를 쓴다.
- `--aka`에는 일상 낱말과 겹치는 이름을 넣지 않는다(Linear, Zoom은 그래서 자동으로 붙지 않는다. `icon`으로 직접 쓴다).
- 따로 아이콘이 없는 기능은 그 회사나 앱의 아이콘을 쓴다(예: 닷츠 → `chatgpt`).

### 직접 그리는 재미있는 아이콘

기본 아이콘이나 이모지에 딱 맞는 것이 없고 로고도 아니면(예: "환각", "야근하는 로봇", "회의 폭탄") 간단한 SVG를 직접 그려 `icons/이름.svg`로 저장하고 `"./icons/이름.svg"`로 쓴다. 덱마다 한두 개, 이야기의 주인공에게만 쓴다.

- `viewBox="0 0 100 100"`, 도형 3~10개. 작게 봐도 무엇인지 한눈에 보이는 모양 하나.
- 밝은 단색 면 2~4가지와 `#0F0F10` 선(굵기 4, 둥근 끝). 눈이나 입을 붙여 표정을 주면 재미있다.
- 글자, 그러데이션, 외부 그림을 넣지 않는다. 배경은 비워 둔다.
- **실제 회사 로고나 남의 캐릭터를 비슷하게 그리지 않는다.** 로고는 위의 방법으로 받는다.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke="#0F0F10" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M50 10C26 10 16 28 16 48v40l12-9 11 9 11-9 11 9 11-9 12 9V48C84 28 74 10 50 10Z" fill="#C9B8FF"/><circle cx="38" cy="44" r="8" fill="#fff"/><circle cx="63" cy="44" r="8" fill="#fff"/><path d="M40 45h.1M61 43h.1M42 64q8 8 17-1" fill="none"/></svg>
```

위 예시는 "환각"에 쓰는 어리둥절한 유령이다.

### 이모지

장면에 `"emoji": "rocket"`처럼 쓰면 헤드라인 끝에 입체형 이모지가 붙는다. 덱마다 서너 곳만 쓴다. 쓸 수 있는 이름: `alarm` `arrow` `bell` `bolt` `books` `brain` `bulb` `calendar` `camera` `cart` `chart` `check` `clap` `cloud` `coffee` `cross` `desktop` `envelope` `eye` `eyes` `fire` `flag` `folder` `gear` `gift` `globe` `heart` `hourglass` `house` `inbox` `key` `laptop` `link` `lock` `loop` `megaphone` `memo` `mic` `money` `movie` `newspaper` `office` `outbox` `page` `party` `pencil` `people` `person` `phone` `picture` `pin` `play` `plus` `puzzle` `question` `robot` `rocket` `school` `search` `seedling` `shield` `smile` `sparkles` `speech` `star` `surprised` `target` `telephone` `thinking` `thumbsup` `trash` `trend` `trophy` `warning` `wave`

## `title`
```json
{ "headline": "AI 비서, 어떻게 고를까", "diagram": "title", "data": { "sub": "스터디 3주차", "icon": "robot" } }
```
- `icon`(선택): 제목 위에 크게 나오는 아이콘. 헤드라인과 함께 나타난다.
- `sub`(선택): 헤드라인 아래 회색 한 줄(40자 이내). 발표 자리나 날짜처럼 대본에 있는 정보만 쓴다. 없으면 생략한다.
- 클릭: `sub`가 있으면 1, 없으면 0.

## `compare` — 비교표
```json
{ "diagram": "compare", "data": {
    "columns": [{ "text": "비서 A", "icon": "chat" }, "비서 B", "비서 C"],
    "rows": ["기억", "도구 연결", "자동 실행"],
    "cells": [["o", "o", "x"], ["o", "x", "o"], ["x", "o", "o"]],
    "badge": "?" } }
```
- `columns` 2~4개(대상), `rows` 1~4개(기준). 대상 이름은 12자 이내(8자를 넘으면 두 줄이 된다), 기준 이름은 8자 이내.
- `cells`(선택): `rows` × `columns` 크기의 표. `"o"`는 체크, `"x"`는 가위표, `""`는 빈 상자, 그 밖의 글자는 그대로 표시(6자 이내).
- 가능/불가, 있음/없음은 `"o"`/`"x"`로, 좋음/보통 같은 등급은 글자로 쓴다. 한 표에 섞어 써도 된다.
- `cells`를 생략하면 모든 칸이 빈 상자다. **값을 모를 때는 생략한다.**
- `badge`(선택): 각 카드 모서리에 붙는 한 글자. 결과를 아직 안 보여줄 때 `"?"`.
- 클릭: 카드 1 + 기준마다 1(그 줄의 칸이 함께 나타난다) + (`badge`가 있으면 1).

## `flow` — 흐름도
```json
{ "diagram": "flow", "data": {
    "nodes": [{ "text": "녹음 듣기", "icon": "mic" }, { "text": "받아 적기", "icon": "pen" }, { "text": "정리", "icon": "doc" }, { "text": "공유", "icon": "mail" }],
    "caption": "한 번에 30분" } }
```
- `nodes` 2~5개. 왼쪽에서 오른쪽으로 화살표로 이어진다. 노드 글자는 8자 이내. 아이콘을 붙이면 글자 위에 나온다.
- `caption`(선택): 흐름 아래 회색 한 줄(24자 이내). 흐름 전체에 걸리는 시간, 횟수, 한마디 결론처럼 노드에 넣을 수 없는 말을 쓴다. 대본에 있는 값만 쓴다.
- 클릭: 노드마다 1 + (`caption`이 있으면 1).

## `card` — 창 모양 카드
```json
{ "diagram": "card", "data": {
    "title": "permissions.md",
    "lines": ["읽기: 캘린더, 메일", "쓰기: 캘린더만", "결제: 항상 물어보기"],
    "pill": "어디까지?" } }
```
- `title`(필수): 창 위쪽의 파일명이나 화면 이름(32자 이내).
- `lines`: 글자 줄의 배열(최대 6줄, 줄당 30자 이내). 숫자를 쓰면 그 수만큼 막대 줄이 나온다(내용을 숨기고 "문서가 있다"만 보여줄 때).
- `pill`(선택): 카드 오른쪽 위에 걸치는 말풍선. 질문이나 한마디(10자 이내). `{ "text", "url" }`이면 누르는 버튼이 된다.
- 클릭: 카드 1 + 내용 1 + (`pill`이 있으면 1). 줄이 한꺼번에 나타나므로, 하나씩 짚으며 말할 내용이면 `checklist`를 쓴다.

## `checklist` — 체크리스트
```json
{ "diagram": "checklist", "data": {
    "title": "체크리스트",
    "items": [ { "text": "내가 자주 하는 일 세 가지", "checked": true }, { "text": "맡겨도 되는 범위" } ] } }
```
- `items` 1~4개. 문자열만 써도 된다. `checked: true`면 체크 표시가 그려지고, 아니면 빈 상자다. 항목은 18자 이내.
- `title`(선택): 카드 위쪽에 걸치는 검정 라벨(10자 이내).
- 뉴스나 용어 목록에도 쓴다. 영상이나 글이 있는 항목은 `{ "text": "12-02 ChatGPT Dots", "url": "...", "video": true }`로 이름 자체를 누르게 한다.
- 클릭: 카드 1 + 항목마다 1.

## `progress` — 진행바
```json
{ "diagram": "progress", "data": {
    "items": [ { "label": "\"내 일정 정리해줘\"", "percent": 20 }, { "label": "\"아까 말한 그 일정\"", "percent": 0 } ],
    "loop": "처음부터" } }
```
- `items` 1~4개. `label`(16자 이내)과 `percent`(0~100).
- `loop`(선택): 오른쪽에 원형 화살표와 함께 나오는 한마디(8자 이내). "되풀이된다"를 말할 때.
- **`percent`는 실제 수치일 때만 쓴다.** 느낌을 표현하려고 숫자를 지어내지 않는다. 예시처럼 "다시 0부터"를 보여주는 용도는 괜찮다.
- 클릭: 항목마다 1 + (`loop`가 있으면 1).

## `pair` — 카드 쌍
```json
{ "diagram": "pair", "data": {
    "left":  { "title": "기억 없음", "icon": "question", "lines": ["매번 배경 설명", "같은 질문 반복"], "badge": "×" },
    "right": { "title": "기억 있음", "lines": ["이전 대화 이어감", "내 방식에 맞춤"], "badge": "✓", "invert": true } } }
```
- `left`, `right` 각각 `title`(필수, 12자 이내), `lines`(선택, 최대 4줄, 줄당 14자 이내), `badge`(선택, `+` `✓` `×` `?` 중 한 글자), `icon`(선택, 제목 위), `invert`(선택, 글자색과 바탕색을 뒤집은 카드).
- 강조할 쪽 하나에만 `invert`를 쓴다.
- 클릭: 왼쪽 1 + 오른쪽 1 + (`badge`가 하나라도 있으면 1, 양쪽 배지가 함께 나타난다).

## `icons` — 아이콘 격자
```json
{ "diagram": "icons", "data": { "items": [ { "icon": "memory", "label": "기억" }, { "icon": "link", "label": "도구 연결" } ] } }
```
- `items` 2~6개. 3개까지는 한 줄, 4개는 2×2, 5~6개는 3×2. `label`은 8자 이내.
- `icon`은 위의 기본 아이콘이나 앱 아이콘에서 고른다.
- 뜻이 맞는 아이콘이 없으면 `icons` 대신 `flow`나 `checklist`를 쓴다. 억지로 끼워 맞추지 않는다.
- 클릭: 항목마다 1.

## `cycle` — 순환도
```json
{ "diagram": "cycle", "data": { "nodes": [{ "text": "맡긴다", "icon": "robot" }, { "text": "결과 확인", "icon": "search" }, { "text": "지침 수정", "icon": "pen" }], "center": "매주 반복" } }
```
- `nodes` 3~4개. 시계 방향으로 놓이고 마지막 노드에서 첫 노드로 화살표가 돌아온다. 노드 글자는 8자 이내. 아이콘은 글자 왼쪽에 나온다.
- `center`(선택): 가운데 작은 글자(8자 이내).
- 클릭: 노드마다 1 + 돌아오는 화살표 1.

## `video` — 영상
```json
{ "headline": "직접 보면, 더 빠르다", "diagram": "video",
  "data": { "src": "https://www.youtube.com/watch?v=영상ID", "start": "1:30", "caption": "데모 2분" },
  "source": { "label": "YouTube, 채널 이름", "url": "https://www.youtube.com/watch?v=영상ID" } }
```
- `src`(필수): 유튜브 주소(`youtube.com/watch`, `youtu.be`, `shorts`, `live`), 영상 파일(`.mp4` `.webm` `.mov` `.m4v`), 또는 그 밖의 영상 주소(Threads, Instagram, X, TikTok 등).
- 주소로 넣은 영상은 모두 누르면 새 창에서 열린다.
- 영상 파일은 덱에 넣지 않는다. `deck.html` 기준 경로(예: `clip.mp4`, `media/demo.mp4`)에 파일을 두고, 덱을 옮길 때 함께 옮긴다. 없으면 빌드가 "주의"로 알려준다.
- `start`(선택): 시작 위치. 초(`90`) 또는 `"1:30"`.
- `caption`(선택): 영상 아래 한 줄(30자 이내).
- `poster`(선택): 재생 전 보여줄 그림 주소나 경로(png, jpg, webp 등). `deck.html` 기준 경로다.
- 재생: 유튜브는 썸네일로 나오고(빌드할 때 받아 덱에 넣는다), 누르면 새 창에서 열린다. 영상 파일만 슬라이드 안에서 재생된다.
- 유튜브 영상을 인용하면 `source`도 함께 넣는다.
- 클릭: 영상 1 + (`caption`이 있으면 1).
