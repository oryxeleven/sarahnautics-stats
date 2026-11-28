/* Sarahnautics site (built from the redesign mockup). */
(function () {
const TEMPLATE = "\n\n<div style=\"min-height:100vh;background:#0d0a1f;color:#ece8ff;font-family:Inter,system-ui,sans-serif\">\n<header style=\"position:sticky;top:0;z-index:5;background:rgba(13,10,31,.92);border-bottom:1px solid #251e44\">\n<div class=\"wrap hdr\" style=\"max-width:1280px;margin:0 auto;padding:14px 32px;display:flex;align-items:center;gap:32px\">\n<a href=\"/\" class=\"brand\" style=\"display:inline-flex;align-items:center;gap:10px;font-family:Unbounded,sans-serif;font-weight:800;font-size:18px;letter-spacing:.06em;color:#fff;white-space:nowrap\"><img src=\"https://oryxeleven.github.io/sarahnautics-stats/site/img/sd-mark.png\" alt=\"\" style=\"height:30px;width:auto;display:block\">SARAHNAUTICS</a>\n<nav class=\"only-wide\" style=\"display:flex;gap:26px;font-size:14px;font-weight:500\">\n<a href=\"/#map\" style=\"color:#c9c1ea\">Flight map</a><a href=\"/#kit\" style=\"color:#c9c1ea\">Media kit</a><a href=\"/#about\" style=\"color:#c9c1ea\">About</a><a href=\"/gallery\" style=\"color:#c9c1ea\">Gallery</a><a href=\"https://sarahnautics.myspreadshop.com/\" style=\"color:#c9c1ea\">Merch</a>\n</nav>\n<div style=\"flex:1\"></div>\n<a href=\"/#contact\" class=\"cta\" style=\"display:inline-flex;align-items:center;height:42px;padding:0 18px;border-radius:999px;background:#ff4fa3;color:#1a0612;font-weight:700;font-size:14px;white-space:nowrap\">Work with Sarah</a>\n<button class=\"only-phone menu-btn\" aria-label=\"Menu\" onClick=\"{{toggleMenu}}\" style=\"width:42px;height:42px;align-items:center;justify-content:center;border:1px solid #352b5e;border-radius:999px;background:none;color:#ece8ff;flex:none\"><sc-if value=\"{{menuOpen}}\" hint-placeholder-val=\"{{ false }}\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg></sc-if><sc-if value=\"{{menuClosed}}\" hint-placeholder-val=\"{{ true }}\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"></path></svg></sc-if></button>\n</div>\n<sc-if value=\"{{menuOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<nav class=\"only-phone\" style=\"flex-direction:column;padding:4px 18px 20px;background:#0d0a1f\">\n<a href=\"/#map\" onClick=\"{{closeMenu}}\" style=\"display:block;padding:14px 4px;border-bottom:1px solid #251e44;color:#ece8ff;font-weight:600;font-size:16px\">Flight map</a>\n<a href=\"/#kit\" onClick=\"{{closeMenu}}\" style=\"display:block;padding:14px 4px;border-bottom:1px solid #251e44;color:#ece8ff;font-weight:600;font-size:16px\">Media kit</a>\n<a href=\"/#about\" onClick=\"{{closeMenu}}\" style=\"display:block;padding:14px 4px;border-bottom:1px solid #251e44;color:#ece8ff;font-weight:600;font-size:16px\">About</a>\n<a href=\"/gallery\" onClick=\"{{closeMenu}}\" style=\"display:block;padding:14px 4px;border-bottom:1px solid #251e44;color:#ece8ff;font-weight:600;font-size:16px\">Gallery</a>\n<a href=\"https://sarahnautics.myspreadshop.com/\" style=\"display:block;padding:14px 4px;border-bottom:1px solid #251e44;color:#ece8ff;font-weight:600;font-size:16px\">Merch</a>\n<a href=\"/#contact\" onClick=\"{{closeMenu}}\" style=\"display:flex;align-items:center;justify-content:center;margin-top:16px;height:48px;border-radius:999px;background:#ff4fa3;color:#1a0612;font-weight:700\">Work with Sarah</a>\n</nav>\n</sc-if>\n</header>\n<main>\n<section class=\"wrap\" style=\"max-width:1280px;margin:0 auto;padding:64px 32px 8px\">\n<a href=\"/#gallery\" style=\"font-size:14px;color:#a99fd0\">&larr; Back to home</a>\n<div style=\"font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.12em;color:#ff8cc6;margin:22px 0 10px\">GALLERY</div>\n<h1 class=\"sec-h\" style=\"margin:0 0 14px;font-family:Unbounded,sans-serif;font-weight:800;font-size:44px;color:#fff\">Photos of Sarah</h1>\n<p style=\"margin:0;max-width:620px;font-size:16px;line-height:1.6;color:#c9c1ea\">Headshots, her Cirrus SR22 N89SN, and aviation events. Tap any photo to see it larger. For press photos, contact Scott Kaufman at Buchwald.</p>\n</section>\n<sc-for list=\"{{sections}}\" as=\"sec\" hint-placeholder-count=\"2\">\n<section class=\"wrap\" style=\"max-width:1280px;margin:0 auto;padding:40px 32px 8px\">\n<div style=\"display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:18px\">\n<h2 style=\"margin:0;font-family:Unbounded,sans-serif;font-weight:700;font-size:26px;color:#fff\">{{sec.title}}</h2>\n<span style=\"font-family:'JetBrains Mono',monospace;font-size:12px;color:#a99fd0\">{{sec.note}}</span>\n</div>\n<div class=\"masonry\" style=\"columns:3 260px;column-gap:12px\">\n<sc-for list=\"{{sec.items}}\" as=\"g\" hint-placeholder-count=\"6\"><button onClick=\"{{g.open}}\" aria-label=\"View larger: {{g.alt}}\" style=\"display:block;width:100%;margin:0 0 12px;padding:0;border:0;background:#171230;cursor:zoom-in;break-inside:avoid;border-radius:14px;overflow:hidden\"><img src=\"{{g.src}}\" alt=\"{{g.alt}}\" loading=\"lazy\" style=\"width:100%;height:auto;display:block;aspect-ratio:{{g.ar}}\"></button></sc-for>\n</div>\n</section>\n</sc-for>\n<section class=\"wrap\" style=\"max-width:1280px;margin:0 auto;padding:40px 32px 72px;text-align:center\">\n<a href=\"/#contact\" style=\"display:inline-flex;align-items:center;height:52px;padding:0 26px;border-radius:999px;background:#ff4fa3;color:#1a0612;font-weight:700\">Work with Sarah</a>\n</section>\n</main>\n<footer style=\"border-top:1px solid #251e44\">\n<div class=\"wrap\" style=\"max-width:1280px;margin:0 auto;padding:36px 32px;display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:center\">\n<span></span>\n<span style=\"display:inline-flex;align-items:center;gap:10px;font-size:13px;color:#8a80b5\"><img src=\"https://oryxeleven.github.io/sarahnautics-stats/site/img/sd-mark.png\" alt=\"\" style=\"height:22px;width:auto;display:block\">\u00a9 2026 Sarahnautics</span>\n</div>\n</footer>\n<sc-if value=\"{{lb}}\" hint-placeholder-val=\"{{ false }}\">\n<div onClick=\"{{lbClose}}\" onPointerDown=\"{{lbDown}}\" onPointerUp=\"{{lbUp}}\" role=\"dialog\" aria-label=\"Photo viewer\" style=\"position:fixed;inset:0;z-index:50;background:rgba(8,6,20,.95);display:flex;align-items:center;justify-content:center;padding:64px 12px 56px;touch-action:pan-y\">\n<img src=\"{{lb.src}}\" alt=\"{{lb.alt}}\" style=\"max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;user-select:none\" draggable=\"false\">\n<button onClick=\"{{lbClose}}\" aria-label=\"Close\" style=\"width:46px;height:46px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(13,10,31,.6);color:#fff;font:500 22px/1 Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;position:absolute;top:12px;right:12px\">&times;</button>\n<button onClick=\"{{lbPrev}}\" aria-label=\"Previous photo\" class=\"lb-arrow\" style=\"width:46px;height:46px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(13,10,31,.6);color:#fff;font:500 22px/1 Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;position:absolute;left:12px;top:50%;margin-top:-23px\">&lsaquo;</button>\n<button onClick=\"{{lbNext}}\" aria-label=\"Next photo\" class=\"lb-arrow\" style=\"width:46px;height:46px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(13,10,31,.6);color:#fff;font:500 22px/1 Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;position:absolute;right:12px;top:50%;margin-top:-23px\">&rsaquo;</button>\n<div style=\"position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:13px;color:#c9c1ea;padding:0 16px\">{{lb.caption}}</div>\n</div>\n</sc-if>\n</div>\n\n";
class DCLogic { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, p); render(); } }


class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    const G0 = [{"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/38e2a03e-71d9-4e8d-94e7-4904443dc979/SarahDaniels_1.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1845248f-50b0-439c-a0a9-f38ce94bf09e/SarahDaniels_4.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/4b2446c9-884c-47c4-86cb-e1b55eee7d25/SarahDaniels_4.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/f65f1bcc-113a-48a8-8ec9-96da79b86f8b/SarahDaniels_2.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/a971f813-87c2-4265-997e-7ef57795eb10/SarahDaniels_5.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/8c5c6df8-5fc7-40bc-b1dd-edfdc359f3ba/SarahDaniels_3.jpg?format=1500w", "alt": "Headshot of Sarah Daniels", "ar": "1500 / 2250", "sec": 0}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/5b3b8c2c-3968-40b4-9709-12e2e2ca63fa/compressedImage-3.jpeg?format=1500w", "alt": "Sarah beside her Cirrus SR22 N89SN with the doors open, in a purple-lit hangar", "ar": "1500 / 2250", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/37fdefba-4cce-43a0-a05f-2cbfaff99b10/compressedImage-2.jpeg?format=1500w", "alt": "Sarah seated on the wing of N89SN in the hangar", "ar": "1500 / 2250", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/386c7c28-1f67-4f2b-8a1e-9ed83bb4cc8d/compressedImage-4.jpeg?format=1500w", "alt": "Sarah with her pink and purple Cirrus SR22, N89SN", "ar": "1500 / 844", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/22eabf73-5eec-4bf3-89e0-99931f775edd/compressedImage.jpeg?format=1500w", "alt": "Sarah sitting on the wing of N89SN", "ar": "1500 / 844", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786347-0F4PZBBT80C2X9WSNQ20/SignatureAviationFOB-01690.jpg?format=1500w", "alt": "Sarah on the wing of a teal Cirrus", "ar": "1500 / 2250", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786409-E5DE58Q9PVK5IBZLMQX4/SignatureAviationVIP-00514.jpg?format=1500w", "alt": "Sarah with friends at a Signature Aviation event", "ar": "1024 / 683", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786362-66O9084HL8TAU0GEYQ92/SignatureAviationD2Selects-00672.jpg?format=1500w", "alt": "Sarah and friends in front of a private jet at Signature Aviation", "ar": "1024 / 683", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786316-SIHJM4Z1HC4DFDLTI6Z6/SignatureAviationD1Selects-00503.jpg?format=1500w", "alt": "Raising a toast at a Signature Aviation event", "ar": "1024 / 683", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786424-QFK0PYQCGTYVQYHLH8SB/SignatureAviationFOB-01696.jpg?format=1500w", "alt": "Sarah sitting on the wing of a teal Cirrus", "ar": "1500 / 2250", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786377-NTCFJL4WBEYWMXJXF2IO/SignatureAviationFOB-00549.jpg?format=1500w", "alt": "Sarah and a friend with a pink and purple plane on the ramp", "ar": "1024 / 1536", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786469-DT9DK0US9I1Q654IHTQ3/SignatureAviationFOB-01682.jpg?format=1500w", "alt": "Sarah on the ramp beside a teal Cirrus", "ar": "1024 / 1536", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786331-H8FF3XILS7U5SRBO5UB7/SignatureAviationD2Selects-02843.jpg?format=1500w", "alt": "Sarah at a Signature Aviation event", "ar": "1024 / 683", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786439-1CRND7F52YFZV5EIDEVX/SignatureAviationD2Selects-03152.jpg?format=1500w", "alt": "Sarah speaking on a panel at Signature Aviation", "ar": "1024 / 683", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786300-2YJYB63QNO290LX4BMWN/casual1.jpg?format=1500w", "alt": "Sarah in a black leather jacket", "ar": "700 / 467", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786455-ZY62JRVMIG9XETF6PG72/56641415_10158087646912289_163504586005413888_n.jpg?format=1500w", "alt": "Sarah getting ready backstage", "ar": "640 / 855", "sec": 1}, {"src": "https://images.squarespace-cdn.com/content/v1/69022349beca2d76f47d36f9/1761747786393-6B8TK5GWPX2CKMYUZJBY/SDtwitch.jpg?format=1500w", "alt": "Sarah during her Twitch streaming years", "ar": "700 / 875", "sec": 1}];

    const SCD = window.SiteContent;
    const hs = SCD && SCD.photos('Gallery page: Headshots'), cs = SCD && SCD.photos('Gallery page: Candids');
    const fromSC = (l, sec, alt) => (l || []).map((p) => ({ src: SCD.url(p, 1500), alt: p.alt || alt, ar: (p.w && p.h) ? p.w + ' / ' + p.h : '2 / 3', pos: Math.round(p.fx * 100) + '% ' + Math.round(p.fy * 100) + '%', sec }));
    const G = (hs || cs) ? fromSC(hs, 0, 'Headshot of Sarah Daniels').concat(fromSC(cs, 1, 'Sarah Daniels')) : G0;
    const n = G.length;
    this._n = n;
    if (!this._keys) {
      this._keys = true;
      document.addEventListener('keydown', (e) => {
        const cur = this.state && this.state.lb;
        if (cur == null) return;
        if (e.key === 'Escape') this.setState({ lb: null });
        if (e.key === 'ArrowRight') this.setState({ lb: (cur + 1) % this._n });
        if (e.key === 'ArrowLeft') this.setState({ lb: (cur + this._n - 1) % this._n });
      });
    }
    const stop = (e) => { if (e && e.stopPropagation) e.stopPropagation(); };
    const items = G.map((g, i) => Object.assign({}, g, { open: () => this.setState({ lb: i }) }));
    const titles = [['Headshots', 'Shani Hadjian Photography'], ['Candids', 'Flying, hangars and events']];
    const sections = titles.map(([title, note], k) => ({ title, note, items: items.filter((g) => g.sec === k) }));
    let lb = false;
    if (s.lb != null) { const g = G[s.lb]; lb = { src: g.src, alt: g.alt, caption: g.alt + '  \u00b7  ' + (s.lb + 1) + ' of ' + n }; }
    return {
      sections, lb,
      lbClose: (e) => { if (this._swiped) { this._swiped = false; return; } this.setState({ lb: null }); },
      lbPrev: (e) => { stop(e); this.setState({ lb: (s.lb + n - 1) % n }); },
      lbNext: (e) => { stop(e); this.setState({ lb: (s.lb + 1) % n }); },
      lbDown: (e) => { this._sx = e.clientX; },
      lbUp: (e) => { const dx = e.clientX - (this._sx || e.clientX); if (Math.abs(dx) > 50) { this._swiped = true; this.setState({ lb: (s.lb + (dx < 0 ? 1 : n - 1)) % n }); } },
      menuOpen: !!s.menu, menuClosed: !s.menu,
      toggleMenu: () => this.setState({ menu: !s.menu }),
      closeMenu: () => setTimeout(() => this.setState({ menu: false }), 0),
      noop: (e) => e && e.preventDefault && e.preventDefault()
    };
  }
}



const TPLE = document.createElement('template'); TPLE.innerHTML = TEMPLATE; const TPL = TPLE.content;
const ROOT = document.getElementById('sn-root');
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
  if (window.SiteContent) window.SiteContent.patch(ROOT);
  window.scrollTo(0, y);
}
render();

if (window.SiteContent) window.SiteContent.onChange(function () { render(); });

})();
