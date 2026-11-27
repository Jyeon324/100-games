#!/usr/bin/env python3
"""index.html 안의 오프라인 사본(<script id="projects-data">)을 projects.json 으로 다시 채웁니다.

    python3 tools/sync_fallback.py

배포 사이트는 항상 projects.json 을 읽으므로, 이 작업은 index.html 을 파일로 직접 열 때
(file://) 목록이 비어 보이지 않게 하는 용도입니다.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OPEN_TAG = '<script id="projects-data" type="application/json">'


def main() -> int:
    data = json.loads((ROOT / "projects.json").read_text(encoding="utf-8"))
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    if OPEN_TAG not in html:
        print("projects-data 블록을 찾지 못했습니다.", file=sys.stderr)
        return 1
    start = html.index(OPEN_TAG) + len(OPEN_TAG)
    end = html.index("</script>", start)

    payload = {
        "goal": data.get("goal", 100),
        "projects": data.get("projects", []),
    }
    compact = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    html = html[:start] + "\n" + compact + "\n" + html[end:]
    (ROOT / "index.html").write_text(html, encoding="utf-8")

    print(f"동기화 완료: {len(payload['projects'])}개 / 목표 {payload['goal']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
