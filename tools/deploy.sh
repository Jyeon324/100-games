#!/usr/bin/env bash
# 100-games 저장소에 지금 내용을 커밋·푸시하고 GitHub Pages 를 켭니다.
#   ./tools/deploy.sh "커밋 메시지"
set -euo pipefail
cd "$(dirname "$0")/.."

REPO_URL="https://github.com/Jyeon324/100-games.git"
OWNER_REPO="Jyeon324/100-games"
MSG="${1:-update: 100-games}"

git add -A
if git diff --cached --quiet; then
  echo "변경 없음 — 커밋 생략"
else
  git -c user.name="Jyeon324" -c user.email="jyeon324@users.noreply.github.com" commit -m "$MSG"
fi

git push -u origin main

# Pages 가 아직 없으면 켭니다(main / 루트, legacy 빌드).
if gh api "repos/$OWNER_REPO/pages" >/dev/null 2>&1; then
  echo "GitHub Pages 이미 활성화됨"
else
  gh api -X POST "repos/$OWNER_REPO/pages" \
    -f build_type=legacy \
    -f 'source[branch]=main' \
    -f 'source[path]=/' >/dev/null
  echo "GitHub Pages 활성화 요청 완료"
fi

echo "배포 대기 중…"
for i in $(seq 1 24); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://jyeon324.github.io/100-games/" || true)
  echo "  [$i] /100-games/ → $code"
  [ "$code" = "200" ] && break
  sleep 10
done

./tools/verify.sh
