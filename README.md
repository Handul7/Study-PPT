<p align="center"><img src="docs/images/banner.webp" alt="Study PPT: slides that explain, one click at a time" width="100%"></p>

<p align="center"><b>English</b> · <a href="README.ko.md">한국어</a></p>

<p align="center">
  <a href="https://handul7.github.io/Study-PPT/"><img alt="demo" src="https://img.shields.io/badge/demo-open-4c8a52?style=flat-square"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-4c8a52?style=flat-square"></a>
  <img alt="works with: Claude Code, Codex, Antigravity" src="https://img.shields.io/badge/works_with-Claude_Code_·_Codex_·_Antigravity-31405f?style=flat-square">
  <img alt="node: 18+" src="https://img.shields.io/badge/node-18+-31405f?style=flat-square">
  <img alt="packages: none" src="https://img.shields.io/badge/packages-none-31405f?style=flat-square">
</p>

# <img src="docs/images/icon.webp" width="40" align="top" alt=""> Study PPT

A skill for AI agents that turns a script or a topic into a slide deck for study groups. The result is one HTML file: double-click it and present. Diagrams appear step by step as you click, on soft pastel folded paper.

<p align="center"><img src="docs/images/slides.webp" alt="Four slides: a title with a paper island, a flow, a comparison table, and the magnifier and pen in use" width="100%"></p>

| Item | Details |
| --- | --- |
| Address | [Live demo](https://handul7.github.io/Study-PPT/): click through an example deck |
| Made with | JavaScript, HTML and CSS |
| Runs on | Claude Code, Codex and Antigravity (Gemini), with Node.js 18 or newer |
| Access | Public |

The skill's instructions and messages are in Korean. Decks can be in Korean or English; ask for "in English". Other languages are not supported yet.

## What it does

- **Ten diagrams.** Title, comparison, flow, card, checklist, progress, before and after, icons, cycle and video.
- **Real service icons.** Write "Claude" or "ChatGPT" and the build finds the official icon online. Only the ones your deck needs are downloaded, next to your deck.
- **Fun icons.** 75 colorful 3D pictures are built in. When none fits, the agent draws a simple one.
- **Magnifier and pen.** Enlarge a part of the slide in a circle, or write on it.
- **Made for a big screen.** It fills a TV or projector, and turns into a scrolling page on a phone.
- **No made-up facts.** Values that are not in your script stay blank.

## Get started

Clone it into the folder your agent reads:

```sh
# Claude Code
git clone https://github.com/Handul7/Study-PPT.git ~/.claude/skills/study-ppt

# Codex
git clone https://github.com/Handul7/Study-PPT.git ~/.agents/skills/study-ppt

# Antigravity (Gemini)
git clone https://github.com/Handul7/Study-PPT.git ~/.gemini/config/skills/study-ppt
```

Using all three? Clone it once anywhere as `study-ppt` and run `scripts/sync-skills.sh` (macOS or Linux) to link it to each of them.

Then open a new session and ask:

```text
Use study-ppt to make a 10-minute deck about choosing an AI assistant.
```

### Build the example without an agent

```sh
cd study-ppt
node templates/html-deck/build.mjs templates/html-deck/scenes.example.en.json deck.html
```

## Keys while presenting

| Key | Action |
| --- | --- |
| `→` `Space` or click | Next step |
| `←` | Previous step |
| `F` | Full screen |
| `M` | Magnifier; scroll to zoom |
| `P` | Pen; `Z` undoes a stroke, `X` clears the slide |
| `N` | Speaker notes |
| `I` | List of shortcuts, also under the `i` button at the top right |
| `A` | Show the whole slide |

## Documentation

All in Korean.

| Document | What it covers |
| --- | --- |
| [SKILL.md](SKILL.md) | The steps the agent follows |
| [Script template](references/script-template.md) | What to prepare, and a form to fill in |
| [Script examples](references/script-examples.md) | A full script and the slides it becomes |
| [Diagrams and icons](references/diagrams.md) | Fields and limits of each diagram |
| [Scene list](references/scene-list.md) | The format of `scenes.json` |
| [Feedback](references/lessons-learned.md) | Where to keep your own preferences |
| [Design rules](references/design-rules.md) | Colors, type and adding a diagram |

## Folders

| Path | What it holds |
| --- | --- |
| `references/` | Rules the agent reads |
| `templates/html-deck/` | The deck template and the build script |
| `scripts/` | Linking the skill to each agent, and rebuilding the demo |
| `tests/` | Checks for the build |
| `docs/` | The live demo and the pictures on this page |

## Thanks

The idea of explaining one step at a time was inspired by the videos of the [Indie Hacker Life (인디해커 라이프)](https://www.youtube.com/@jayychoii) channel. The design and code here are our own, and the channel is not affiliated with this project.

## License

| Part | Terms |
| --- | --- |
| Code, documents and pictures | [MIT](LICENSE) |
| Font and built-in icons | [Their own licenses](THIRD_PARTY.md) |
| Company logos | Not included. They [belong to their owners](THIRD_PARTY.md#logos) |
