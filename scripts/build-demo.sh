#!/bin/bash
# GitHub Pages에 올리는 예시 덱을 다시 만든다. 템플릿이나 예시를 고친 뒤에 실행한다.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p docs/ko
node templates/html-deck/build.mjs templates/html-deck/scenes.example.en.json docs/index.html
node templates/html-deck/build.mjs templates/html-deck/scenes.example.json docs/ko/index.html
