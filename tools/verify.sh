#!/usr/bin/env bash
# 배포된 GitHub Pages URL 들이 실제로 응답하는지 확인합니다.
set -uo pipefail

BASE="https://jyeon324.github.io/100-games"
URLS=(
  "$BASE/"
  "$BASE/projects.json"
  "$BASE/001-gamble-loop/"
  "$BASE/002-pickaxe-boss/"
  "$BASE/003-soul-shooter/"
)

fail=0
for u in "${URLS[@]}"; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$u")
  size=$(curl -s "$u" | wc -c)
  printf '%-60s %s (%s bytes)\n' "$u" "$code" "$size"
  [ "$code" = "200" ] || fail=1
done

# 각 게임 페이지가 실제로 게임 HTML 인지(제목 확인) 검사
for pair in "001-gamble-loop:회귀 도박판" "002-pickaxe-boss:곡괭이신" "003-soul-shooter:SOUL SHOOTER"; do
  path="${pair%%:*}"; title="${pair#*:}"
  if curl -s "$BASE/$path/" | grep -q "$title"; then
    echo "  ✓ $path 페이지에 '$title' 포함"
  else
    echo "  ✗ $path 페이지에서 '$title' 을 찾지 못함"; fail=1
  fi
done

exit $fail
