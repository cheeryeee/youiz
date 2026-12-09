"""Preflight source text; visual review is still required for font/layout/mojibake."""
import argparse
from pathlib import Path
import re
import sys

ATTR = re.compile(r'''\b(?:title|text|subtitle|english|label|description|highlight)\s*=\s*(["'])(.*?)\1''', re.S)
TAG_START = re.compile(r"<[A-Za-z][\w.:-]*(?=[\s/>])")


def jsx_attributes(text):
    # Only inspect the literal portion of JSX opening tags. JavaScript defaults
    # and expressions such as title={'\u4eca'} correctly decode their escapes.
    for start in TAG_START.finditer(text):
        quote = None
        depth = 0
        literal = []
        for index in range(start.end(), len(text)):
            char = text[index]
            if quote:
                if depth == 0:
                    literal.append((index, char))
                if char == quote and (depth == 0 or text[index-1] != "\\"):
                    quote = None
            elif char in "\"'":
                quote = char
                if depth == 0:
                    literal.append((index, char))
            elif char == "{":
                depth += 1
                literal.append((index, " "))
            elif char == "}":
                depth = max(0, depth-1)
                literal.append((index, " "))
            elif char == ">" and depth == 0:
                break
            elif depth == 0:
                literal.append((index, char))
        if literal:
            yield literal


def check(path):
    try:
        text = path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError as error:
        return [f"{path}: invalid UTF-8: {error}"]
    errors = []
    for match in re.finditer("\ufffd", text):
        errors.append(f"{path}:{text.count(chr(10), 0, match.start()) + 1}: replacement character")
    for positions in jsx_attributes(text):
        for match in ATTR.finditer("".join(char for _, char in positions)):
            if re.search(r"\\u(?:[0-9a-fA-F]{4}|\{[0-9a-fA-F]+\})", match[2]):
                offset = positions[match.start()][0]
                errors.append(f"{path}:{text.count(chr(10), 0, offset) + 1}: literal Unicode escape in visible JSX attribute")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", nargs="+")
    args = parser.parse_args()
    files = set()
    for value in args.paths:
        path = Path(value)
        if not path.exists():
            parser.error(f"missing path: {path}")
        files.update(p for p in path.rglob("*") if p.suffix in {".tsx", ".jsx"} and "node_modules" not in p.parts) if path.is_dir() else files.add(path)
    if not files:
        parser.error("no source files found")
    errors = [error for path in sorted(files) for error in check(path)]
    print("\n".join(errors) if errors else f"Checked {len(files)} files: no invalid UTF-8, replacement characters or visible JSX Unicode escapes.")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
