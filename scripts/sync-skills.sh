#!/bin/bash
# 이 스킬을 Claude Code, Codex, Antigravity 세 도구가 읽는 위치에 연결한다.
# 사용: scripts/sync-skills.sh          심볼릭 링크로 연결 (기본)
#       scripts/sync-skills.sh --copy   링크를 못 읽는 도구가 있을 때 복사로 대체
#       scripts/sync-skills.sh --remove 연결 해제
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd -P)"
NAME="study-ppt" # 받은 폴더 이름과 상관없이 SKILL.md의 name과 같아야 한다.
MODE="${1:-link}"
TARGETS=("$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.gemini/config/skills")

for dir in "${TARGETS[@]}"; do
  dest="$dir/$NAME"
  if [ ! -d "$dir" ]; then echo "건너뜀 (폴더 없음): $dir"; continue; fi
  # 우리가 만든 링크나 복사본만 지운다. 다른 것이 있으면 손대지 않는다.
  if [ -L "$dest" ]; then rm "$dest"
  elif [ -e "$dest" ]; then
    if [ -f "$dest/.synced-from" ]; then rm -rf "$dest"
    else echo "건너뜀 (직접 만든 폴더가 있음): $dest"; continue; fi
  fi
  case "$MODE" in
    --remove) echo "해제: $dest" ;;
    --copy)
      mkdir -p "$dest"
      (cd "$SRC" && tar cf - SKILL.md LICENSE THIRD_PARTY.md references templates) | (cd "$dest" && tar xf -)
      echo "$SRC" > "$dest/.synced-from"
      echo "복사: $dest" ;;
    *) ln -s "$SRC" "$dest"; echo "연결: $dest -> $SRC" ;;
  esac
done
