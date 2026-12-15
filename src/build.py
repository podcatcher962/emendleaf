import io, os, re, json, sys

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
OUT = os.path.join(ROOT, 'Emendleaf.html')

def read(p):
    return io.open(p, encoding='utf-8', newline='').read()

def parse_demo():
    raw = read(os.path.join(SRC, 'demo_book.txt'))
    raw = raw.replace('\r\n', '\n')
    chapters = []
    cur_title = None
    buf = []
    for line in raw.split('\n'):
        m = re.match(r'^##\s+(.*)$', line)
        if m:
            if cur_title is not None or buf:
                text = '\n'.join(x.strip() for x in buf if x.strip())
                chapters.append({'title': cur_title or '正文', 'text': text})
            cur_title = m.group(1).strip()
            buf = []
        else:
            buf.append(line)
    if cur_title is not None or buf:
        text = '\n'.join(x.strip() for x in buf if x.strip())
        chapters.append({'title': cur_title or '正文', 'text': text})
    return {
        'title': '雾川夜航',
        'author': '雾川客（示例）',
        'chapters': chapters,
    }

def main():
    demo = parse_demo()
    demo_js = 'window.__DEMO_BOOK__ = ' + json.dumps(demo, ensure_ascii=False) + ';'
    css = read(os.path.join(SRC, 'style.css'))
    app = read(os.path.join(SRC, 'app.js'))
    shell = read(os.path.join(SRC, 'shell.html'))
    for token in ('/*__CSS__*/', '/*__DEMO__*/', '/*__APP__*/'):
        assert shell.count(token) == 1, token
    assert '</script' not in app.lower(), 'app.js contains </script'
    assert '</script' not in demo_js.lower(), 'demo contains </script'
    out = shell.replace('/*__CSS__*/', css).replace('/*__DEMO__*/', demo_js).replace('/*__APP__*/', app)
    if not re.search(r'[\r\n]', '\n'.join([shell[:0]])):
        pass
    io.open(OUT, 'w', encoding='utf-8', newline='').write(out)
    size = os.path.getsize(OUT)
    print('built', OUT)
    print('size', size, 'bytes =', round(size / 1024, 1), 'KB')
    print('demo chapters', len(demo['chapters']), 'chars', sum(len(c['text']) for c in demo['chapters']))
    if size > 1.5 * 1024 * 1024:
        print('!! over 1.5MB red line'); sys.exit(1)

if __name__ == '__main__':
    main()
