"""Builds a standalone, login-free preview of the Sarahnautics mockup pages (*.dc.html)."""
import re, shutil, os, json
from PIL import Image

PROJ = '/home/claude/sarah/canvas/project'
OUT = '/home/claude/sarahnautics-stats/preview'
os.makedirs(OUT + '/img/gallery', exist_ok=True)

BLOBS = {
    'd09a55b4d5ff9a7b2130e02c5da96e08': ('/home/claude/sarah/img/hero-2500.jpg', 'hero.jpg', None),
    '42a7bc60102f4add53bef150c59ffbfb': ('/home/claude/sarah/img/s04.jpg', 'portrait.jpg', None),
    'bafb48bcd78c41043e2d943976bf8914': ('/home/claude/sarah/img/s12.jpg', 'teal-wing.jpg', None),
    'fba955ae7cf95e37a34f912e2203907b': ('/home/claude/sarah/img/s17.jpg', 'ramp.jpg', None),
    '1df734d43b2aa4c9549c2df14ba02bc2': ('/home/claude/sarah/img/s01.jpg', 'hangar.jpg', None),
    '188413f2f9b5aaf5fb0cd9fd597af5a3': ('/home/claude/sarah/img/s14.jpg', 'event.jpg', None),
    '91c7e319bd2bd1a7cb2edd425e034dda': ('/home/claude/sarah/img/s20.jpg', 'panel.jpg', None),
    'ea0459d925c88abeaa571202686fa5ed': ('/home/claude/sarah/img/s10.jpg', 'n89sn.jpg', None),
    '761072002e4d90e502e5af7f6aa0b68e': ('/home/claude/sarah/basemap.svg', 'basemap.svg', None),
    '2351e3be07141dafff371b7967e75046': ('/home/claude/sarah/logo/sd-mark-128.png', 'sd-mark.png', None),
    '6b1b478a1a3a972eab620057767cce5a': ('/home/claude/sarah/logo/sarahnautics_logo.png', 'sarahnautics-logo.png', 360),
}

for f, bid in json.load(open('/home/claude/sarah/gallery/blobs.json')).items():
    BLOBS[bid] = ('/home/claude/sarah/gallery/' + f, 'gallery/' + f, None)

for bid, (src, name, w) in BLOBS.items():
    dst = f'{OUT}/img/{name}'
    if w:
        im = Image.open(src); im.thumbnail((w, w * 4))
        im.save(dst, optimize=True) if name.endswith('.png') else im.convert('RGB').save(dst, quality=84, optimize=True, progressive=True)
    else:
        shutil.copy(src, dst)

BASE = 'class DCLogic { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, p); render(); } }'
RUNTIME = r'''
const TPL = document.getElementById('tpl').content;
const ROOT = document.getElementById('root');
const fnCache = {};
function ev(expr, scope) {
  const f = fnCache[expr] || (fnCache[expr] = new Function('scope', 'with (scope) { return (' + expr + '); }'));
  try { return f(scope); } catch (e) { return undefined; }
}
const ONE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
function interp(str, scope) { return str.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (m, e) => { const v = ev(e, scope); return v == null ? '' : v; }); }
function walk(src, out, scope) {
  for (const n of src.childNodes) {
    if (n.nodeType === 3) { out.appendChild(document.createTextNode(interp(n.nodeValue, scope))); continue; }
    if (n.nodeType !== 1) continue;
    const tag = n.localName;
    if (tag === 'sc-for') {
      const list = ev(n.getAttribute('list').match(ONE)[1], scope) || [];
      const as = n.getAttribute('as');
      list.forEach((item) => walk(n, out, Object.assign(Object.create(scope), { [as]: item })));
      continue;
    }
    if (tag === 'sc-if') {
      if (ev(n.getAttribute('value').match(ONE)[1], scope)) walk(n, out, scope);
      continue;
    }
    const el = n.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(n.namespaceURI, tag) : document.createElement(tag);
    for (const a of n.attributes) {
      if (a.name.startsWith('hint-')) continue;
      const one = a.value.match(ONE);
      if (a.name.startsWith('on') && one) {
        const fn = ev(one[1], scope);
        const evn = { doubleclick: 'dblclick' }[a.name.slice(2)] || a.name.slice(2);
        if (typeof fn === 'function') el.addEventListener(evn, fn);
        continue;
      }
      el.setAttribute(a.name, interp(a.value, scope));
    }
    walk(n, el, scope);
    out.appendChild(el);
  }
}
const app = new Component();
function render() {
  const y = window.scrollY;
  const frag = document.createDocumentFragment();
  walk(TPL, frag, app.renderVals());
  ROOT.replaceChildren(frag);
  window.scrollTo(0, y);
}
render();
'''


def build(src_name, out_name, title):
    s = open(f'{PROJ}/{src_name}').read()
    for bid, (src, name, w) in BLOBS.items():
        s = s.replace(f'/_blob/{bid}', f'img/{name}')
    assert '/_blob/' not in s, re.findall(r'/_blob/\\w+', s)
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
    body = re.search(r'</helmet>(.*?)</x-dc>', s, re.S).group(1)
    logic = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', s, re.S).group(1)
    html = f'''<!doctype html>
    <html lang="en">
    <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>{title}</title>
    <link rel="icon" href="img/sd-mark.png">
    {helmet}
    <style>
    .preview-bar{{font:500 12px/1.4 Inter,system-ui,sans-serif;background:#ff4fa3;color:#1a0612;text-align:center;padding:7px 12px}}
    </style>
    </head>
    <body>
    <div class="preview-bar">Design preview of a new sarahnautics.com — not the live site</div>
    <div id="root"></div>
    <template id="tpl">{body}</template>
    <script>
    {BASE}
    {logic}
    {RUNTIME}
    </script>
    </body>
    </html>
    '''
    
    open(f'{OUT}/{out_name}', 'w').write(html)
    print('built', out_name, len(html))

build('Main.dc.html', 'index.html', 'Sarahnautics — website redesign preview')
build('Gallery.dc.html', 'gallery.html', 'Gallery — Sarahnautics redesign preview')
