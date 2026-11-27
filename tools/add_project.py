#!/usr/bin/env python3
"""100개 챌린지에 새 게임/아이디어를 추가합니다.

    python3 tools/add_project.py \
      --file ../prototypes/new-game.html \
      --slug climb-clock \
      --title "시계 오르기" \
      --subtitle "Climb Clock" \
      --tags "퍼즐,액션" \
      --desc "한 줄 설명" \
      [--thumb path/to/screenshot.png] \
      [--date 2026-11-28]

하는 일
 1. 다음 번호 폴더(예: 004-climb-clock)를 만들고 게임 HTML 을 index.html 로 복사
 2. (선택) 썸네일을 assets/thumbs/NNN.<ext> 로 복사
 3. projects.json 끝에 항목 추가
 4. tools/sync_fallback.py 로 index.html 오프라인 사본 동기화
"""
import argparse
import datetime as dt
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--file", required=True, help="게임 HTML 경로")
    ap.add_argument("--title", required=True)
    ap.add_argument("--slug", default="game", help="영문 폴더 슬러그 (예: climb-clock)")
    ap.add_argument("--subtitle", default=None)
    ap.add_argument("--tags", default="", help="쉼표로 구분 (예: 퍼즐,액션)")
    ap.add_argument("--desc", default="", help="카드에 보일 한 줄 설명")
    ap.add_argument("--thumb", default=None, help="16:9 스크린샷 (880x495 JPEG 권장)")
    ap.add_argument("--date", default=dt.date.today().isoformat())
    args = ap.parse_args()

    src = pathlib.Path(args.file)
    if not src.is_file():
        print(f"파일이 없습니다: {src}", file=sys.stderr)
        return 1

    data_path = ROOT / "projects.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    projects = data.setdefault("projects", [])
    goal = int(data.get("goal", 100))

    next_id = max((int(p.get("id", 0)) for p in projects), default=0) + 1
    if next_id > goal:
        print(f"이미 {goal}개를 채웠습니다. projects.json 의 goal 을 늘린 뒤 다시 실행하세요.", file=sys.stderr)
        return 1

    slug = re.sub(r"[^a-z0-9-]+", "-", (args.slug or "game").lower()).strip("-") or "game"
    folder = f"{next_id:03d}-{slug}"
    target = ROOT / folder
    target.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, target / "index.html")

    thumb_rel = None
    if args.thumb:
        thumb_src = pathlib.Path(args.thumb)
        if not thumb_src.is_file():
            print(f"썸네일이 없습니다: {thumb_src}", file=sys.stderr)
            return 1
        thumb_rel = f"assets/thumbs/{next_id:03d}{thumb_src.suffix.lower() or '.png'}"
        (ROOT / "assets" / "thumbs").mkdir(parents=True, exist_ok=True)
        shutil.copyfile(thumb_src, ROOT / thumb_rel)

    entry = {
        "id": next_id,
        "slug": folder,
        "title": args.title,
        "tags": [t.strip() for t in args.tags.split(",") if t.strip()],
        "desc": args.desc,
        "status": "done",
        "date": args.date,
    }
    if args.subtitle:
        entry["subtitle"] = args.subtitle
    if thumb_rel:
        entry["thumb"] = thumb_rel
    projects.append(entry)

    data_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, str(ROOT / "tools" / "sync_fallback.py")], check=False)

    print(f"추가 완료: #{next_id:03d} {args.title} → {folder}/index.html")
    print(f'다음: git add -A && git commit -m "add: #{next_id:03d} {args.title}" && git push')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
