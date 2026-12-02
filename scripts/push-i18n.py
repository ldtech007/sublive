#!/usr/bin/env python3
"""Push changed files from ~/workspace/sublive-astro to the i18n branch of
ldtech007/sublive via the GitHub Contents API (custom.github gh.py helper).

Only files that differ from the branch are uploaded (compared by git blob
sha from the recursive tree). One commit per changed file. Never touches
main, never merges anything.

Usage: python3 scripts/push-i18n.py
"""
import base64
import hashlib
import json
import pathlib
import subprocess
import sys

REPO = 'ldtech007/sublive'
BRANCH = 'i18n'
LOCAL = pathlib.Path(__file__).resolve().parent.parent
GH = pathlib.Path.home() / 'workspace/custom-connectors/custom.github/bin/gh.py'

# Files that belong in the repo. Everything else (node_modules, dist, .astro,
# this helper itself) is never uploaded.
ROOT_FILES = {
    'astro.config.mjs', 'package.json', 'package-lock.json',
    'tsconfig.json', 'README.md', 'I18N_KEYS.md', '.gitignore',
}
DIRS = {'src', 'public', 'scripts'}
EXCLUDE = {'scripts/push-i18n.py'}  # helper, not site code


def gh(method: str, path: str, body: dict | None = None) -> dict:
    # Body goes via stdin ('-'): a single argv element is capped at 128KB,
    # and base64 of package-lock.json exceeds that. stdin via subprocess
    # closes properly; the earlier hang was from '-' with no stdin attached.
    args = ['python3', str(GH), method, path]
    inp = None
    if body is not None:
        args.append('-')
        inp = json.dumps(body)
    out = subprocess.run(args, input=inp, capture_output=True, text=True, timeout=120)
    try:
        return json.loads(out.stdout)
    except json.JSONDecodeError:
        raise RuntimeError(f'gh.py {method} {path} failed: {out.stdout} {out.stderr}')


def blob_sha(data: bytes) -> str:
    h = hashlib.sha1()
    h.update(f'blob {len(data)}\0'.encode())
    h.update(data)
    return h.hexdigest()


def candidates() -> list[pathlib.Path]:
    files = []
    for root in DIRS:
        files.extend((LOCAL / root).rglob('*'))
    files.extend(LOCAL / f for f in ROOT_FILES)
    return sorted(
        p for p in files
        if p.is_file() and p.relative_to(LOCAL).as_posix() not in EXCLUDE
    )


def main() -> None:
    tree = gh('GET', f'/repos/{REPO}/git/trees/{BRANCH}?recursive=1')
    remote = {t['path']: t['sha'] for t in tree.get('tree', []) if t['type'] == 'blob'}
    changed = []
    for p in candidates():
        rel = p.relative_to(LOCAL).as_posix()
        data = p.read_bytes()
        if remote.get(rel) != blob_sha(data):
            changed.append((rel, data, remote.get(rel)))
    for rel, data, sha in changed:
        body = {
            'message': f'Update {rel}',
            'content': base64.b64encode(data).decode(),
            'branch': BRANCH,
        }
        if sha:
            body['sha'] = sha
        res = gh('PUT', f'/repos/{REPO}/contents/{rel}', body)
        if 'content' not in res:
            raise RuntimeError(f'PUT {rel} failed: {res}')
        print(f'uploaded {rel}')
    print(f'uploaded changed files: {len(changed)}')


if __name__ == '__main__':
    try:
        main()
    except Exception as e:  # noqa: BLE001 - surface and exit nonzero
        print(f'ERROR: {e}', file=sys.stderr)
        sys.exit(1)
