#!/usr/bin/env python3
"""Build public/llms-full.txt: llms.txt + the full text of all English guides.

Run once after editing guides:  python3 scripts/build-llms-full.py
Not part of the Astro build; the generated file is committed alongside the site.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
GUIDES = ROOT / 'src' / 'content' / 'guides'
SITE = 'https://sublive.ldtiger.com'


def strip_frontmatter(text: str) -> tuple[dict, str]:
    """Return (frontmatter dict, body). Frontmatter is the leading --- block."""
    m = re.match(r'^---\n(.*?)\n---\n', text, re.DOTALL)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        if ':' in line and not line.startswith(' '):
            k, v = line.split(':', 1)
            fm[k.strip()] = v.strip().strip('"')
    return fm, text[m.end():].lstrip('\n')


def main() -> None:
    parts = [(ROOT / 'public' / 'llms.txt').read_text().rstrip('\n')]
    parts.append('\n\n---\n\n# Full guide texts\n')
    for md in sorted(GUIDES.glob('*.md')):
        fm, body = strip_frontmatter(md.read_text())
        title = fm.get('title', md.stem)
        parts.append(f'\n## {title}\n\n{SITE}/guides/{md.stem}/\n\n{body.rstrip()}\n')
    out = ROOT / 'public' / 'llms-full.txt'
    out.write_text('\n'.join(parts).rstrip() + '\n')
    print(f'wrote {out} ({out.stat().st_size} bytes)')


if __name__ == '__main__':
    main()
