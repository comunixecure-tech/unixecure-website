#!/bin/bash
# 把 UI Kit 的 tokens.css 複製進官網（ds/tokens.css）
# 用法：bash tools/sync-kit-tokens.sh [kit 資料夾，預設 ~/Projects/unixecure-ui-kit]
# 官網只改 ds/site-tokens.css，不要直接改 ds/tokens.css，改了下次同步會被蓋掉
set -e
KIT_DIR="${1:-$HOME/Projects/unixecure-ui-kit}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$KIT_DIR/tokens.css"
[[ -f "$SRC" ]] || { echo "找不到 $SRC"; exit 1; }
REV=$(git -C "$KIT_DIR" rev-parse --short HEAD 2>/dev/null || echo unknown)
{
  echo "/* 由 tools/sync-kit-tokens.sh 從 unixecure-ui-kit（$REV）複製，請勿直接修改 */"
  cat "$SRC"
} > "$HERE/ds/tokens.css"
echo "已同步 ds/tokens.css（kit $REV）"
