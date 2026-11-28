/* Site content from Squarespace pages the owner edits herself.
 *
 *   /site-photos  a heading per slot ("Main photo", "About photos", ...), each followed by a gallery
 *                 section. The order of the photos in a gallery is the order on the site; the first is
 *                 the main one. Each photo's title is its alt text, its focal point where it's cropped.
 *   /site-text    a heading per field ("Headline", "About", ...), each followed by its text. Every
 *                 paragraph (or list item, or line break) is one line: one paragraph, one badge,
 *                 one credit.
 *
 * Headings are matched loosely (case, spaces and punctuation are ignored), so "Main Photo" and
 * "main photo:" both work. A slot or field that's missing or empty keeps the built-in content.
 *
 * In the page:  elements carry data-sc-* attributes and are patched after each render:
 *   data-sc-img="slot:index"   src, alt and focal point from a photo (data-sc-w sets the width)
 *   data-sc-text="field"       the field's text (lines joined with spaces)
 *   data-sc-each="field"       one copy of the element's children per line (child i, or the last)
 *   data-sc-href="field"       href from the field, through data-sc-fmt ("mailto:{}", ...)
 */
(function () {
  var PAGES = window.SC_PAGES || { photos: '/site-photos', text: '/site-text' };
  var KEY = 'sc:' + location.hostname + ':v2';
  var listeners = [];
  var SC = window.SiteContent = { data: null, onChange: onChange, patch: patch, links: function (f) { return linksOf(f); }, photo: photo, photos: photos, text: text, lines: lines, url: url };

  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  function clean(src) { return String(src || '').split('?')[0]; }

  function parsePhotos(doc) {
    var out = {}, cur = null, seen = {};
    var sel = 'h1,h2,h3,h4,figure.gallery-grid-item img,figure.gallery-masonry-item img,.gallery-strips-item img,'
      + '.gallery-slideshow-item img,.gallery-reel-item img,.gallery-fullscreen-slideshow-item img,.sqs-block-image img';
    var root = doc.querySelector('main') || doc.body;
    root.querySelectorAll(sel).forEach(function (n) {
      if (/^H\d$/.test(n.tagName)) { cur = norm(n.textContent); if (cur) { out[cur] = out[cur] || []; seen[cur] = seen[cur] || {}; } return; }
      if (!cur) return;
      var src = clean(n.getAttribute('data-image') || n.getAttribute('data-src') || n.getAttribute('src'));
      if (!src || seen[cur][src]) return;
      seen[cur][src] = 1;
      var fp = (n.getAttribute('data-image-focal-point') || '0.5,0.5').split(',');
      var dim = (n.getAttribute('data-image-dimensions') || '').split('x');
      out[cur].push({ src: src, alt: n.getAttribute('alt') || '', fx: +fp[0] || 0.5, fy: +fp[1] || 0.5, w: +dim[0] || 0, h: +dim[1] || 0 });
    });
    return out;
  }

  function parseText(doc) {
    var out = {}, links = {}, cur = null;
    var root = doc.querySelector('main') || doc.body;
    root.querySelectorAll('h1,h2,h3,h4,p,li').forEach(function (n) {
      if (/^H\d$/.test(n.tagName)) { cur = norm(n.textContent); if (cur) { out[cur] = out[cur] || []; links[cur] = links[cur] || []; } return; }
      if (!cur) return;
      if (n.tagName === 'P' && n.closest('li')) return;
      n.querySelectorAll('a[href]').forEach(function (a) { links[cur].push(a.getAttribute('href')); });
      if (n.tagName === 'LI' && n.querySelector('li')) return;
      n.innerHTML.split(/<br\s*\/?>/i).forEach(function (part) {
        var d = doc.createElement('div'); d.innerHTML = part;
        // the editor's italic and bold buttons come through as *italic* and **bold**
        d.querySelectorAll('strong,b').forEach(function (e) { if (e.textContent.trim()) e.textContent = '**' + e.textContent + '**'; });
        d.querySelectorAll('em,i').forEach(function (e) { if (e.textContent.trim()) e.textContent = '*' + e.textContent + '*'; });
        var t = d.textContent.replace(/\s+/g, ' ').trim();
        if (t) out[cur].push(t);
      });
    });
    out.__links = links;
    return out;
  }

  function get(path, parse) {
    return fetch(path + (path.indexOf('?') < 0 ? '?' : '&') + 'sc=' + Date.now(), { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .then(function (h) { return h ? parse(new DOMParser().parseFromString(h, 'text/html')) : null; })
      .catch(function () { return null; });
  }

  function photos(slot) { var d = SC.data; var l = d && d.photos[norm(slot)]; return l && l.length ? l : null; }
  function photo(slot, i) { var l = photos(slot); return l ? l[Math.min(i || 0, l.length - 1)] : null; }
  function lines(field) { var d = SC.data; var l = d && d.text[norm(field)]; return l && l.length ? l : null; }
  function linksOf(field) { var d = SC.data; var l = d && d.text.__links && d.text.__links[norm(field)]; return l && l.length ? l : null; }
  function text(field) { var l = lines(field); return l ? l.join(' ') : null; }
  function url(p, w) { return p.src + '?format=' + (w || 1500) + 'w'; }

  function patch(root) {
    if (!SC.data || !root) return;
    root.querySelectorAll('[data-sc-img]').forEach(function (el) {
      var a = el.getAttribute('data-sc-img').split(':');
      var l = photos(a[0]); var p = l && l[+a[1] || 0];
      if (!p) return;
      var u = url(p, el.getAttribute('data-sc-w'));
      if (el.getAttribute('src') !== u) el.setAttribute('src', u);
      if (p.alt) el.setAttribute('alt', p.alt);
      el.style.objectPosition = Math.round(p.fx * 100) + '% ' + Math.round(p.fy * 100) + '%';
    });
    root.querySelectorAll('[data-sc-text]').forEach(function (el) {
      var t = text(el.getAttribute('data-sc-text'));
      if (t != null && el.textContent !== t) el.textContent = t;
    });
    root.querySelectorAll('[data-sc-each]').forEach(function (el) {
      var l = lines(el.getAttribute('data-sc-each'));
      if (!l) return;
      var kids = el.__scKids || (el.__scKids = Array.prototype.slice.call(el.children).map(function (k) { return k.cloneNode(true); }));
      if (!kids.length) return;
      var frag = document.createDocumentFragment();
      l.forEach(function (t, i) { var c = kids[Math.min(i, kids.length - 1)].cloneNode(true); c.textContent = t; frag.appendChild(c); });
      el.replaceChildren(frag);
    });
    root.querySelectorAll('[data-sc-href]').forEach(function (el) {
      var t = text(el.getAttribute('data-sc-href'));
      if (t == null) return;
      el.setAttribute('href', (el.getAttribute('data-sc-fmt') || '{}').replace('{}', t.trim()));
    });
  }

  function set(d, save) {
    var same = SC.data && JSON.stringify(SC.data) === JSON.stringify(d);
    SC.data = d;
    if (save) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
    if (!same) listeners.forEach(function (f) { try { f(d); } catch (e) {} });
  }
  function onChange(f) { listeners.push(f); if (SC.data) f(SC.data); }

  try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c && c.photos && c.text) SC.data = c; } catch (e) {}
  Promise.all([get(PAGES.photos, parsePhotos), get(PAGES.text, parseText)]).then(function (r) {
    var old = SC.data || { photos: {}, text: {} };
    if (!r[0] && !r[1]) return;
    set({ photos: r[0] || old.photos, text: r[1] || old.text }, true);
  });
})();
