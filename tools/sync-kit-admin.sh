#!/bin/bash
# 把 UI Kit 的後台樣式與互動（kit.css、kit.js、shell.js）複製進 admin/vendor/
# 用法：bash tools/sync-kit-admin.sh [kit 資料夾，預設 ~/Projects/unixecure-ui-kit]
# 後台頁面讀這裡的固定版本，不再讀產品 Demo 站。不要直接改 admin/vendor 的檔案，改了下次同步會被蓋掉
# tokens.css 另外用 tools/sync-kit-tokens.sh 同步到 ds/tokens.css，後台共用同一份
set -e
KIT_DIR="${1:-$HOME/Projects/unixecure-ui-kit}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$KIT_DIR/examples/assets"
[[ -d "$SRC" ]] || { echo "找不到 $SRC"; exit 1; }
REV=$(git -C "$KIT_DIR" rev-parse --short HEAD 2>/dev/null || echo unknown)
mkdir -p "$HERE/admin/vendor"
for f in kit.css kit.js shell.js; do
  { echo "/* 由 tools/sync-kit-admin.sh 從 unixecure-ui-kit（$REV）複製，請勿直接修改 */"; cat "$SRC/$f"; } > "$HERE/admin/vendor/$f"
done
echo "已同步 admin/vendor（kit $REV）"
