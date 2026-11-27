"""Builds the live sarahnautics.com pages for Squarespace from the mockup (*.dc.html).

Outputs to the stats repo's site/ folder (served by GitHub Pages):
  site/home.js, site/gallery.js   page app: template + logic + tiny renderer, renders into #sn-root
  site/img/                       the two files not already on her Squarespace (map, logo mark)
  build/                          (not published) code-block HTML and page CSS to paste into Squarespace
"""
import re, json, shutil, os

PROJ = '/home/claude/sarah/canvas/project'
REPO = '/home/claude/sarahnautics-stats'
PAGES = 'https://oryxeleven.github.io/sarahnautics-stats/site'
CDN = 'https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/'
os.makedirs(f'{REPO}/site/img', exist_ok=True)
os.makedirs('/home/claude/sarah/live/build', exist_ok=True)

home_cdn = json.load(open('/home/claude/sarah/gallery/cdn-home.json'))
MAP = {
    'd09a55b4d5ff9a7b2130e02c5da96e08': CDN + '38800146-b0ba-4364-a982-fe4b7b89d3d5/compressedImage.jpeg?format=2500w',
    '42a7bc60102f4add53bef150c59ffbfb': home_cdn['portrait'] + '?format=1500w',
    'bafb48bcd78c41043e2d943976bf8914': home_cdn['teal-wing'] + '?format=1000w',
    'fba955ae7cf95e37a34f912e2203907b': home_cdn['ramp'] + '?format=1000w',
    '1df734d43b2aa4c9549c2df14ba02bc2': CDN + '372c0c2f-82ea-42d2-bcde-22b1426392a4/compressedImage-3.jpg?format=750w',
    '188413f2f9b5aaf5fb0cd9fd597af5a3': home_cdn['event'] + '?format=750w',
    '91c7e319bd2bd1a7cb2edd425e034dda': home_cdn['panel'] + '?format=750w',
    'ea0459d925c88abeaa571202686fa5ed': home_cdn['n89sn'] + '?format=750w',
    '6b1b478a1a3a972eab620057767cce5a': CDN + '89c478d3-f548-47ae-b27b-e92775097b4a/sarahnautics_logo.png?format=500w',
    '761072002e4d90e502e5af7f6aa0b68e': PAGES + '/img/basemap.svg',
    '2351e3be07141dafff371b7967e75046': PAGES + '/img/sd-mark.png',
}
L = json.load(open('/home/claude/sarah/gallery/list.json'))
for f, bid in json.load(open('/home/claude/sarah/gallery/blobs.json')).items():
    src = next(x['src'] for x in L if x['f'] == f)
    MAP[bid] = src + '?format=1500w'
shutil.copy('/home/claude/sarah/basemap.svg', f'{REPO}/site/img/basemap.svg')
shutil.copy('/home/claude/sarah/logo/sd-mark-128.png', f'{REPO}/site/img/sd-mark.png')

pv = open('/home/claude/sarah/preview/build.py').read()
RUNTIME = re.search(r"RUNTIME = r'''(.*?)'''", pv, re.S).group(1)
RUNTIME = RUNTIME.replace("const TPL = document.getElementById('tpl').content;",
                          "const TPLE = document.createElement('template'); TPLE.innerHTML = TEMPLATE; const TPL = TPLE.content;")
RUNTIME = RUNTIME.replace("const ROOT = document.getElementById('root');", "const ROOT = document.getElementById('sn-root');")
assert 'TEMPLATE' in RUNTIME and 'sn-root' in RUNTIME
BASE = 'class DCLogic { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, p); render(); } }'

def links(s):
    s = s.replace('href="gallery.html"', 'href="/gallery"')
    s = re.sub(r'href="index\.html(#[\w-]+)?"', lambda m: f'href="/{m.group(1) or ""}"', s)
    s = s.replace('<a href="#" class="brand"', '<a href="/" class="brand"')
    return s

def page(src_name, out_js, drop_footer):
    s = open(f'{PROJ}/{src_name}').read()
    for bid, url in MAP.items():
        s = s.replace(f'/_blob/{bid}', url)
    assert '/_blob/' not in s, re.findall(r'/_blob/\w+', s)
    s = links(s)
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
    body = re.search(r'</helmet>(.*?)</x-dc>', s, re.S).group(1)
    footer = re.search(r'<footer.*?</footer>', body, re.S).group(0)
    footer_static = re.sub(r'<form.*?</form>', '<span></span>', footer, flags=re.S)
    body = body.replace(footer, '' if drop_footer else footer_static)
    logic = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S).group(1)
    style = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1)
    style = style.replace('body{margin:0;background:#0d0a1f}', '')
    style = re.sub(r'(^|\})\s*a\{', r'\1#sn-root a{', style)
    js = ('/* Sarahnautics site (built from the redesign mockup). */\n(function () {\n'
          + 'const TEMPLATE = ' + json.dumps(body) + ';\n' + BASE + '\n' + logic + '\n' + RUNTIME + '\n})();\n')
    open(f'{REPO}/site/{out_js}', 'w').write(js)
    return style, footer_static

home_style, home_footer = page('Main.dc.html', 'home.js', drop_footer=True)
gal_style, _ = page('Gallery.dc.html', 'gallery.js', drop_footer=False)

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">'
CHROME = '''
/* Squarespace's own header/footer are replaced by the page's own */
#header, header.header, #footer-sections, footer.sections { display: none !important; }
html, body { background: #0d0a1f !important; }
.page-section:has(.sn-block) { padding: 0 !important; min-height: 0 !important; background: #0d0a1f !important; }
.page-section:has(.sn-block) .section-background { display: none !important; }
.page-section:has(.sn-block) .content-wrapper, .page-section:has(.sn-block) .content { padding: 0 !important; max-width: none !important; width: 100% !important; }
.page-section:has(.sn-block) .sqs-layout, .page-section:has(.sn-block) .sqs-row, .page-section:has(.sn-block) .row, .page-section:has(.sn-block) .col { margin: 0 !important; padding: 0 !important; width: 100% !important; }
.page-section:has(.sn-block) .sqs-block { padding: 0 !important; }
#siteWrapper, #page, #sections, .page-section:has(.sn-block), .page-section:has(.sn-block) * { overflow: visible; }
.sn-block { color: #ece8ff; font-family: Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.sn-block h1, .sn-block h2, .sn-block h3, .sn-block p { text-transform: none; letter-spacing: normal; }
.sn-block a { text-decoration: none; border: 0; }
.sn-block *, .sn-block *::before, .sn-block *::after { box-sizing: border-box; }
.sn-block img { max-width: 100%; }
#sn-root [id] { scroll-margin-top: 80px; }
'''

def head(style):
    return FONTS + '\n<style>' + CHROME + style + '</style>'

open('/home/claude/sarah/live/build/home-head.html', 'w').write(head(home_style))
open('/home/claude/sarah/live/build/gallery-head.html', 'w').write(head(gal_style))
open('/home/claude/sarah/live/build/home-footer-block.html', 'w').write('<div class="sn-block">' + home_footer + '</div>')
open('/home/claude/sarah/live/build/version.txt', 'w').write(str(int(os.path.getmtime(f'{REPO}/site/home.js'))))
print('ok', os.path.getsize(f'{REPO}/site/home.js'), os.path.getsize(f'{REPO}/site/gallery.js'))
