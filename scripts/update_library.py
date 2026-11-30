#!/usr/bin/env python3
"""
柚子 youiz - 素材库自动更新工具

用法：
  python3 scripts/update_library.py add --video "分析结果目录路径"
  python3 scripts/update_library.py push --message "新增 3 个组件：T01x, T03y, T05z"
  python3 scripts/update_library.py full --video "分析结果目录路径"

功能：
  add   - 把分析结果整理到 library/ 目录，更新 catalog.json
  push  - 提交并推送到 GitHub
  full  - add + push 一步完成
"""

import json
import shutil
import sys
import os
import subprocess
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "library" / "catalog.json"
REFERENCES_DIR = ROOT / "library" / "references"


def load_catalog():
    with open(CATALOG_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def save_catalog(catalog):
    with open(CATALOG_PATH, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, indent=2)
    print(f"[OK] catalog.json 已更新")


def add_components(analysis_dir):
    analysis_path = Path(analysis_dir)

    report_file = analysis_path / "components.json"
    if not report_file.exists():
        print(f"[ERR] 找不到 {report_file}")
        print("       Claude 分析完后应该生成 .analysis/components.json")
        sys.exit(1)

    with open(report_file, "r", encoding="utf-8") as f:
        new_components = json.load(f)

    catalog = load_catalog()

    REFERENCES_DIR.mkdir(parents=True, exist_ok=True)

    added = []
    for comp in new_components:
        cat_id = comp.get("categoryId", "explain")
        category = next((c for c in catalog["categories"] if c["id"] == cat_id), None)

        if category is None:
            category = next((c for c in catalog["categories"] if c["id"] == "T01"), catalog["categories"][0])

        existing_ids = [c["id"] for c in category.get("components", [])]
        if comp["id"] in existing_ids:
            print(f"[SKIP] {comp['id']} 已存在，跳过")
            continue

        comp["addedAt"] = datetime.now(timezone.utc).isoformat()
        category.setdefault("components", []).append(comp)

        if "keyframes" in comp.get("source", {}):
            for kf in comp["source"]["keyframes"]:
                kf_path = Path(kf)
                if kf_path.exists():
                    dest = REFERENCES_DIR / f"{comp['id']}_{kf_path.name}"
                    shutil.copy2(kf_path, dest)
                    print(f"  [CP] {kf_path.name} → {dest.name}")

        added.append(comp["id"])
        print(f"[ADD] {comp['id']}: {comp.get('title', '')}")

    if added:
        save_catalog(catalog)
        print(f"\n共新增 {len(added)} 个组件: {', '.join(added)}")
    else:
        print("没有新组件需要添加")

    return added


def git_push(message=None):
    os.chdir(ROOT)

    status = subprocess.run(["git", "status", "--porcelain"], capture_output=True, text=True)
    if not status.stdout.strip():
        print("[OK] 没有需要提交的更改")
        return

    print("\n[GIT] 当前更改：")
    print(status.stdout)

    subprocess.run(["git", "add", "library/"], check=True)
    subprocess.run(["git", "add", "library/references/"], check=True)

    if message is None:
        message = f"update: 素材库更新 {datetime.now().strftime('%Y-%m-%d %H:%M')}"

    subprocess.run(["git", "commit", "-m", message], check=True)
    print(f"[GIT] 已提交: {message}")

    subprocess.run(["git", "push"], check=True)
    print("[GIT] 已推送到 GitHub")


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    cmd = sys.argv[1]

    if cmd == "add":
        if len(sys.argv) < 4 or sys.argv[2] != "--video":
            print("用法: python3 scripts/update_library.py add --video <分析结果目录>")
            sys.exit(1)
        add_components(sys.argv[3])

    elif cmd == "push":
        msg = None
        if "--message" in sys.argv:
            idx = sys.argv.index("--message")
            if idx + 1 < len(sys.argv):
                msg = sys.argv[idx + 1]
        git_push(msg)

    elif cmd == "full":
        if len(sys.argv) < 4 or sys.argv[2] != "--video":
            print("用法: python3 scripts/update_library.py full --video <分析结果目录>")
            sys.exit(1)
        added = add_components(sys.argv[3])
        if added:
            git_push(f"add: {', '.join(added)}")

    else:
        print(f"未知命令: {cmd}")
        print(__doc__)
        sys.exit(1)


if __name__ == "__main__":
    main()
