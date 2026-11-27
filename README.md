# 100개 만들기 챌린지 · 게임 프로토타입

아이디어를 하나씩 게임으로 만들어 **100번째 칸**까지 채우는 챌린지 저장소입니다.
모든 게임은 단일 HTML 파일이라 설치 없이 링크만 누르면 브라우저(스마트폰 포함)에서 바로 실행됩니다.

- 쇼케이스 페이지: <https://jyeon324.github.io/100-games/>
- #001 회귀 도박판: <https://jyeon324.github.io/100-games/001-gamble-loop/>
- #002 곡괭이신 · 흑묵 결투: <https://jyeon324.github.io/100-games/002-pickaxe-boss/>
- #003 심연의 던전: <https://jyeon324.github.io/100-games/003-soul-shooter/>

## 구조

```
index.html            쇼케이스(런처) 페이지 — 진행률 3/100, 게임 카드, 빈 칸 슬롯
projects.json         전체 목록 (유일한 원본 데이터)
assets/thumbs/        카드 썸네일 (16:9, 880×495 JPEG 권장)
001-gamble-loop/      각 프로젝트는 번호 폴더 + index.html
002-pickaxe-boss/
003-soul-shooter/
tools/add_project.py   새 프로젝트 추가 도우미
tools/sync_fallback.py   index.html 안의 오프라인 사본 동기화
tools/deploy.sh          커밋·푸시 + Pages 활성화 + 배포 확인
tools/verify.sh          배포된 URL 응답(200) 검사
.nojekyll             GitHub Pages 에서 Jekyll 처리 생략
```

## 새 게임 추가하기

### 방법 1 — 한 줄 명령

```bash
python3 tools/add_project.py \
  --file ../prototypes/new-game.html \
  --slug climb-clock \
  --title "시계 오르기" \
  --subtitle "Climb Clock" \
  --tags "퍼즐,액션" \
  --desc "한 줄 설명" \
  --thumb path/to/screenshot.png
```

번호(`004-…`)는 자동으로 매겨지고, `projects.json` 갱신과 `index.html` 동기화까지 끝납니다.
그다음 `git add -A && git commit -m "add: #004 …" && git push` 하면 1~2분 뒤 배포됩니다.

### 방법 2 — 손으로

1. `004-my-game/index.html` 처럼 번호 폴더를 만들고 게임 HTML을 넣습니다.
2. `projects.json` 의 `projects` 배열에 항목을 추가합니다.
   ```json
   {
     "id": 4,
     "slug": "004-my-game",
     "title": "내 게임",
     "subtitle": "My Game",
     "tags": ["퍼즐"],
     "desc": "카드에 보일 한 줄 설명",
     "thumb": "assets/thumbs/004.jpg",
     "status": "done",
     "date": "2026-11-28"
   }
   ```
3. 썸네일을 `assets/thumbs/004.jpg` 로 넣습니다(없어도 카드가 깨지지는 않습니다).
4. `python3 tools/sync_fallback.py` 로 `index.html` 오프라인 사본을 갱신합니다.

`status` 를 `"wip"` 로 두면 목록에서 숨겨집니다(준비 중인 칸으로 남음).

## 운영 메모

- GitHub Pages: `main` 브랜치 `/` 루트, 빌드 방식 legacy. `.nojekyll` 이 있어 파일이 그대로 올라갑니다.
- 배포 사이트는 `projects.json` 을 읽어 목록을 그립니다. `index.html` 안의 `projects-data` 블록은 `file://` 로 열었을 때만 쓰는 사본이라, 손으로 고쳤다면 `tools/sync_fallback.py` 를 한 번 돌려 주세요.
- 모든 게임은 외부 CDN 의존성이 없는 단일 파일이어야 오프라인과 카톡 인앱 브라우저에서도 안전합니다.
