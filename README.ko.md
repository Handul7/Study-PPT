<p align="center"><img src="docs/images/banner.ko.webp" alt="스터디 PPT: 클릭할 때마다 하나씩, 스터디 발표 자료" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>한국어</b></p>

<p align="center">
  <a href="https://handul7.github.io/Study-PPT/ko/"><img alt="demo" src="https://img.shields.io/badge/demo-open-4c8a52?style=flat-square"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-4c8a52?style=flat-square"></a>
  <img alt="works with: Claude Code, Codex, Antigravity" src="https://img.shields.io/badge/works_with-Claude_Code_·_Codex_·_Antigravity-31405f?style=flat-square">
  <img alt="node: 18+" src="https://img.shields.io/badge/node-18+-31405f?style=flat-square">
  <img alt="packages: none" src="https://img.shields.io/badge/packages-none-31405f?style=flat-square">
</p>

# <img src="docs/images/icon.webp" width="40" align="top" alt=""> 스터디 PPT

대본이나 주제를 스터디 발표 자료로 바꿔 주는 AI 에이전트용 스킬입니다. 결과물은 HTML 파일 하나라서 더블클릭하면 바로 발표할 수 있습니다. 연한 파스텔 색종이 위에 도식이 클릭할 때마다 한 단계씩 나타납니다.

<p align="center"><img src="docs/images/slides.webp" alt="슬라이드 네 장: 종이 섬이 있는 제목, 흐름도, 비교표, 돋보기와 펜을 쓰는 모습" width="100%"></p>

| 항목 | 내용 |
| --- | --- |
| 주소 | [예시 덱 열어 보기](https://handul7.github.io/Study-PPT/ko/) |
| 만든 방법 | JavaScript, HTML, CSS |
| 실행 환경 | Claude Code, Codex, Antigravity(Gemini)와 Node.js 18 이상 |
| 공개 범위 | 공개 |

한국어와 영어 덱을 만들 수 있습니다. 다른 언어는 아직 지원하지 않습니다.

## 하는 일

- **도식 열 가지.** 제목, 비교표, 흐름도, 카드, 체크리스트, 진행바, 전후 비교, 아이콘, 순환도, 영상.
- **실제 서비스 아이콘.** "클로드", "챗GPT"라고 쓰면 공식 아이콘을 인터넷에서 찾아 붙입니다. 그 덱에 필요한 것만 덱 폴더에 받습니다.
- **재미있는 아이콘.** 입체 그림 75개가 들어 있고, 맞는 것이 없으면 에이전트가 간단히 그립니다.
- **돋보기와 펜.** 화면 일부를 동그랗게 확대하거나 슬라이드 위에 씁니다.
- **큰 화면용.** TV나 프로젝터를 꽉 채우고, 휴대폰에서는 스크롤 페이지로 바뀝니다.
- **지어내지 않습니다.** 대본에 없는 값은 빈칸으로 둡니다.

## 시작하기

쓰는 에이전트가 읽는 폴더에 받습니다.

```sh
# Claude Code
git clone https://github.com/Handul7/Study-PPT.git ~/.claude/skills/study-ppt

# Codex
git clone https://github.com/Handul7/Study-PPT.git ~/.agents/skills/study-ppt

# Antigravity (Gemini)
git clone https://github.com/Handul7/Study-PPT.git ~/.gemini/config/skills/study-ppt
```

셋 다 쓴다면 아무 곳에나 `study-ppt`라는 이름으로 한 번만 받고 `scripts/sync-skills.sh`를 실행하세요(macOS, Linux). 세 곳에 모두 연결됩니다.

새 대화를 열고 이렇게 말합니다.

```text
study-ppt로 "AI 비서 고르는 법" 10분짜리 스터디 자료 만들어줘.
```

### 에이전트 없이 예시 만들어 보기

```sh
cd study-ppt
node templates/html-deck/build.mjs templates/html-deck/scenes.example.json deck.html
```

## 발표할 때 쓰는 키

| 키 | 동작 |
| --- | --- |
| `→` `Space` 클릭 | 다음 단계 |
| `←` | 이전 단계 |
| `F` | 전체 화면 |
| `M` | 돋보기. 스크롤로 배율 조절 |
| `P` | 펜. `Z` 한 획 지우기, `X` 이 장 모두 지우기 |
| `N` | 발표자 메모 |
| `I` | 단축키 안내. 오른쪽 위 `i` 버튼으로도 열립니다 |
| `A` | 이 장 전부 보기 |

## 문서

| 문서 | 내용 |
| --- | --- |
| [SKILL.md](SKILL.md) | 에이전트가 따르는 순서 |
| [대본 양식](references/script-template.md) | 준비할 정보와 빈칸 양식 |
| [대본 예시](references/script-examples.md) | 대본 전문과 그 결과 |
| [도식과 아이콘](references/diagrams.md) | 도식마다 쓰는 법과 제한 |
| [장면 목록](references/scene-list.md) | `scenes.json` 형식 |
| [피드백](references/lessons-learned.md) | 내 취향을 적어 두는 곳 |
| [디자인 규칙](references/design-rules.md) | 색, 글자, 도식 추가 |

## 폴더

| 경로 | 내용 |
| --- | --- |
| `references/` | 에이전트가 읽는 규칙 |
| `templates/html-deck/` | 덱 템플릿과 빌드 코드 |
| `scripts/` | 에이전트마다 스킬 연결, 데모 다시 만들기 |
| `tests/` | 빌드 점검 |
| `docs/` | 예시 덱과 이 페이지의 그림 |

## 감사한 분

한 단계씩 보여주며 설명하는 방식은 [인디해커 라이프](https://www.youtube.com/@jayychoii) 채널의 설명 영상에서 영감을 받았습니다. 디자인과 코드는 직접 만들었으며, 채널과 제휴한 프로젝트는 아닙니다.

## 라이선스

| 대상 | 권한 |
| --- | --- |
| 코드, 문서, 그림 | [MIT](LICENSE) |
| 글꼴과 내장 아이콘 | [각자의 라이선스](THIRD_PARTY.md) |
| 회사 로고 | 들어 있지 않음. [각 회사의 것](THIRD_PARTY.md#logos) |
