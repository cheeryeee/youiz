#!/usr/bin/env python3
"""检索 library/catalog.json。默认只列 status=ready 的组件。

    python3 scripts/catalog.py                         # 列出全部 ready 组件
    python3 scripts/catalog.py --query "三个步骤 流程"   # 按画面描述检索，给前 5 个
    python3 scripts/catalog.py --id UI-CameraFlight     # 看一条的完整信息
    python3 scripts/catalog.py --status all --query 价格  # 连 reference / external 一起查（只作参考）
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "library" / "catalog.json"


def load():
    data = json.loads(CATALOG.read_text(encoding="utf-8"))
    for cat in data["categories"]:
        for comp in cat["components"]:
            yield cat, comp


def text_of(cat, comp):
    parts = [comp.get("id", ""), comp.get("name") or comp.get("title", ""), comp.get("useWhen", ""),
             comp.get("description", ""), cat.get("name", ""), " ".join(comp.get("tags", []))]
    return " ".join(parts).lower()


def score(query, text):
    terms = [t for t in query.lower().split() if t]
    s = 0
    for t in terms:
        if t in text:
            s += 3
        else:  # 中文没有空格，退到按字匹配
            s += sum(1 for ch in t if ch in text) / max(len(t), 1)
    return s


def line(cat, comp):
    name = comp.get("name") or comp.get("title", "")
    return f"{comp['id']:<18} [{comp.get('status', '?')}] {cat['name']} · {name}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--query")
    ap.add_argument("--id")
    ap.add_argument("--status", default="ready", help="ready（默认）/ reference / external / all")
    ap.add_argument("--limit", type=int, default=5)
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")

    items = list(load())
    if a.id:
        for cat, comp in items:
            if comp["id"] == a.id:
                print(json.dumps(comp, ensure_ascii=False, indent=2))
                if comp.get("status") != "ready":
                    print("\n注意：这条不是 ready 组件，不能直接做进片子，只能参考手法。")
                return
        sys.exit(f"没有 {a.id}")

    if a.status != "all":
        items = [(c, x) for c, x in items if x.get("status") == a.status]
    if a.query:
        ranked = sorted(items, key=lambda cx: -score(a.query, text_of(*cx)))
        ranked = [cx for cx in ranked if score(a.query, text_of(*cx)) > 0][: a.limit]
        if not ranked:
            print("没有匹配。换个说法（拆成“对象 + 动作”）再查；仍然没有就在动作表里标“缺口”。")
        for cat, comp in ranked:
            print(line(cat, comp))
            if comp.get("useWhen"):
                print(f"{'':<18} 用在：{comp['useWhen']}")
        return
    for cat, comp in items:
        print(line(cat, comp))


if __name__ == "__main__":
    main()
