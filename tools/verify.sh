#!/usr/bin/env bash
# 배포된 GitHub Pages URL 들이 실제로 응답하는지 확인합니다.
#   ./tools/verify.sh
set -uo pipefail

BASE="https://jyeon324.github.io/100-games"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

fail=0
URLS=(
  "$BASE/"
  "$BASE/projects.json"
  "$BASE/001-gamble-loop/"
  "$BASE/002-pickaxe-boss/"
  "$BASE/003-soul-shooter/"
)

for u in "${URLS[@]}"; do
  f="$TMP/$(echo "$u" | tr '/:' '__')"
  code=$(curl -s -o "$f" -w '%{http_code}' "$u")
  size=$(wc -c < "$f" | tr -d ' ')
  printf '%-58s %s (%s bytes)\n' "$u" "$code" "$size"
  [ "$code" = "200" ] || fail=1
done

# 각 게임 페이지가 실제로 그 게임 HTML 인지(<title> 확인)
check_title() {
  local path="$1" expect="$2" f="$TMP/title_check"
  curl -s -o "$f" "$BASE/$path/"
  if grep -qF "$expect" "$f"; then
    echo "  ✓ $path  <title> 에 '$expect' 포함"
  else
    echo "  ✗ $path  에서 '$expect' 을 찾지 못함"
    fail=1
  fi
}

check_title "001-gamble-loop" "회귀 도박판"
check_title "002-pickaxe-boss" "곡괭이신"
check_title "003-soul-shooter" "SOUL SHOOTER"

# 썸네일 3장
for t in 001 002 003; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/assets/thumbs/$t.jpg")
  printf '  thumb %s.jpg → %s\n' "$t" "$code"
  [ "$code" = "200" ] || fail=1
done

if [ "$fail" = "0" ]; then echo "전부 정상 ✅"; else echo "확인 필요 ❌"; fi
exit $fail
