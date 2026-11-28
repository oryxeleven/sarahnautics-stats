"""Builds Sarah's actor site (sarahdaniels.com) from the mockup (Actor.dc.html).

Outputs:
  site/actor.js                 page app: template + logic + tiny renderer, renders into #sd-root
  site/inject/actor.html        Page Header Code Injection for the Squarespace page (pre-rendered
                                content first, for search engines; content.js and actor.js after)
Run:  python3 actor_build.py   (needs the local server on :8765 for the pre-render)
"""
import re, json, os, asyncio

PROJ = '/home/claude/sarah/canvas/project'
REPO = '/home/claude/sarahnautics-stats'
PAGES = 'https://oryxeleven.github.io/sarahnautics-stats/site'

prev = open('/home/claude/sarah/preview/actor_preview.py').read()
M = dict(re.findall(r"'([0-9a-f]{32})':'([\w-]+)'", prev))
L = json.load(open('/home/claude/sarah/actor/raw/list.json'))
URL = {}
for b, n in M.items():
    if n.startswith('yt_'):
        URL[b] = f'https://i.ytimg.com/vi/{n[3:]}/hqdefault.jpg'
    else:
        URL[b] = L[int(n[1:])][1] + '?format=1500w'

pv = open('/home/claude/sarah/preview/build.py').read()
RUNTIME = re.search(r"RUNTIME = r'''(.*?)'''", pv, re.S).group(1)
RUNTIME = RUNTIME.replace("const TPL = document.getElementById('tpl').content;",
                          "const TPLE = document.createElement('template'); TPLE.innerHTML = TEMPLATE; const TPL = TPLE.content;")
RUNTIME = RUNTIME.replace("const ROOT = document.getElementById('root');", "const ROOT = document.getElementById('sd-root');")
RUNTIME = RUNTIME.replace('ROOT.replaceChildren(frag);', 'ROOT.replaceChildren(frag);\n  if (window.SiteContent) window.SiteContent.patch(ROOT);')
assert 'TEMPLATE' in RUNTIME and 'sd-root' in RUNTIME and 'SiteContent.patch' in RUNTIME
RUNTIME += '\nif (window.SiteContent) window.SiteContent.onChange(function () { render(); });\n'
BASE = 'class DCLogic { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, p); render(); } }'

s = open(f'{PROJ}/Actor.dc.html').read()
for b, u in URL.items():
    s = s.replace(f'/_blob/{b}', u)
s = s.replace("const B = (id) => '/_blob/' + id;", 'const B = (id) => BLOB[id];')
s = s.replace("const DEFAULTS = ", 'const BLOB = ' + json.dumps(URL) + ';\nconst DEFAULTS = ', 1)
assert '/_blob/' not in s, re.findall(r'/_blob/\w+', s)[:5]
helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
body = re.search(r'</helmet>(.*?)</x-dc>', s, re.S).group(1)
logic = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S).group(1)
fonts = re.search(r'^(.*?)<style>', helmet.strip(), re.S).group(1).strip()
style = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1).replace('body{margin:0;background:#fbf7f2}', '')

logic = logic.encode('ascii', 'backslashreplace').decode().replace('\\x', '\\u00')
js = ('/* sarahdaniels.com (built from the redesign mockup; content from her Site Text and Site Photos pages). */\n(function () {\n'
      + 'const TEMPLATE = ' + json.dumps(body) + ';\n' + BASE + '\n' + logic + '\n' + RUNTIME + '\n})();\n')
open(f'{REPO}/site/actor.js', 'w').write(js)
V = str(int(os.path.getmtime(f'{REPO}/site/actor.js')))

CHROME = '''
#siteWrapper, .header-announcement-bar-wrapper, #sqs-cart-root { display: none !important; }
html, body { background: #fbf7f2 !important; margin: 0; }
#sd-page { color: #2b2225; font-family: Figtree, system-ui, sans-serif; -webkit-font-smoothing: antialiased; line-height: 1.5; }
#sd-page h1, #sd-page h2, #sd-page h3, #sd-page p, #sd-page blockquote { text-transform: none; letter-spacing: normal; }
#sd-page *, #sd-page *::before, #sd-page *::after { box-sizing: border-box; }
#sd-page img { max-width: 100%; }
#sd-page button { font-family: inherit; }
#sd-root [id] { scroll-margin-top: 80px; }
'''
head = fonts + '\n<style>' + CHROME + style + '</style>'


async def prerender():
    from playwright.async_api import async_playwright
    harness = (f'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">{head}</head>'
               '<body><div id="sd-page"><div id="sd-root"></div></div><script src="/site/actor.js"></script></body></html>')
    open(f'{REPO}/site/_harness-actor.html', 'w').write(harness)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8765/site/_harness-actor.html', wait_until='networkidle'); await pg.wait_for_timeout(1500)
        inner = await pg.evaluate("document.getElementById('sd-root').innerHTML")
        await b.close()
    os.remove(f'{REPO}/site/_harness-actor.html')
    assert not errs, errs
    return inner

pre = asyncio.run(prerender())
html = (head + '\n<div id="sd-page"><div id="sd-root">' + pre + '</div></div>\n'
        + '<script>window.SC_PAGES = { photos: "/site-photos", text: "/site-text" };</script>\n'
        + f'<script src="{PAGES}/content.js?v={V}" defer></script>\n'
        + f'<script src="{PAGES}/actor.js?v={V}" defer></script>\n')
os.makedirs(f'{REPO}/site/inject', exist_ok=True)
open(f'{REPO}/site/inject/actor.html', 'w').write(html)
print('actor.js', len(js), 'injection', len(html))
