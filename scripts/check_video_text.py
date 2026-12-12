"""Preflight source text; visual review is still required for font/layout/mojibake."""
import argparse
from pathlib import Path
import re
import sys

ATTR = re.compile(r'''\b(?:title|text|subtitle|english|label|description|highlight)\s*=\s*(["'])(.*?)\1''', re.S)
TAG_START = re.compile(r"<[A-Za-z][\w.:-]*(?=[\s/>])")
# Old project copies can still bundle the retired badge after its removal from the catalog.
RETIRED_BADGE = re.compile(
    r"""<\s*(?:\w+\.)?ChapterTitle\b|\bUI-ChapterTitle\b"""
    r"""|(?:^|[/\\'"\x60])ChapterTitle(?=[.'"\x60/\\])"""
    r"""|ui-kit[/\\]chapter-title[/\\]"""
    r"""|\b(?:import|export)\s*\{[^}]*\bChapterTitle\b[^}]*\}"""
)
SOURCE_EXTENSIONS = {".tsx", ".jsx", ".ts", ".js", ".mjs", ".cjs"}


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
    if path.suffix.lower() in SOURCE_EXTENSIONS:
        if path.stem == "ChapterTitle":
            errors.append(f"{path}: retired corner badge component")
        for match in RETIRED_BADGE.finditer(text):
            line = text.count("\n", 0, match.start()) + 1
            errors.append(f"{path}:{line}: retired corner badge; remove the component and plate references")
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
        if path.is_dir():
            files.update(p for p in path.rglob("*") if p.suffix.lower() in SOURCE_EXTENSIONS and "node_modules" not in p.parts)
        else:
            files.add(path)
    if not files:
        parser.error("no source files found")
    errors = [error for path in sorted(files) for error in check(path)]
    print("\n".join(errors) if errors else f"Checked {len(files)} files: source text and retired badge checks passed.")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
