import base64, json, subprocess, sys

GH = ['python3', '/home/hatch/workspace/custom-connectors/custom.github/bin/gh.py']
BRANCH = 'demo-slogans-original'
FILES = ['src/i18n/en.ts', 'src/i18n/de.ts', 'src/i18n/es.ts', 'src/i18n/fr.ts',
         'src/i18n/ja.ts', 'src/i18n/ko.ts', 'src/i18n/pt-br.ts', 'src/i18n/zh-tw.ts']

def gh(method, path, body=None):
    cmd = GH + [method, path]
    if body is not None:
        cmd.append('-')
        p = subprocess.run(cmd, input=json.dumps(body).encode(), capture_output=True)
    else:
        p = subprocess.run(cmd, capture_output=True)
    out = p.stdout.decode()
    try:
        return json.loads(out)
    except json.JSONDecodeError:
        print('NON-JSON from', method, path, ':', p.returncode, out[:500], p.stderr.decode()[:500])
        sys.exit(1)

for f in FILES:
    cur = gh('GET', f'/repos/ldtech007/sublive/contents/{f}?ref=main')
    sha = cur['sha']
    content = base64.b64encode(open(f, 'rb').read()).decode()
    body = {'message': f'Keep demo preview slogans in original Chinese ({f})',
            'content': content, 'sha': sha, 'branch': BRANCH}
    res = gh('PUT', f'/repos/ldtech007/sublive/contents/{f}', body)
    commit = res.get('commit', {})
    print(f, '->', commit.get('sha'), commit.get('message', '')[:60])
print('ALL PUSHED')
