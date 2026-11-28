"""Makes the Page Header Code Injection for the new Home and Gallery pages on Squarespace.

The injected HTML lands at the top of <body> (the parser closes <head> at the first <div>),
so the page's own content, pre-rendered for search engines, comes first. Squarespace's header,
sections and footer are hidden; on Home, her newsletter block is moved into the design.
"""
import re
B = '/home/claude/sarah/live/build'
PAGES = 'https://oryxeleven.github.io/sarahnautics-stats/site'
V = open(f'{B}/version.txt').read().strip()

def css_of(head):
    return re.search(r'<style>(.*?)</style>', head, re.S).group(1)

FONTS = re.search(r'^(.*?)<style>', open(f'{B}/home-head.html').read(), re.S).group(1)

BASE_CSS = '''
#siteWrapper, .header-announcement-bar-wrapper { display: none !important; }
html, body { background: #0d0a1f !important; margin: 0; }
.sn-block { color: #ece8ff; font-family: Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; line-height: 1.5; }
.sn-block h1, .sn-block h2, .sn-block h3, .sn-block p { text-transform: none; letter-spacing: normal; }
.sn-block a { text-decoration: none; border: 0; }
.sn-block *, .sn-block *::before, .sn-block *::after { box-sizing: border-box; }
.sn-block img { max-width: 100%; }
.sn-block button { font-family: inherit; }
#sn-root [id] { scroll-margin-top: 80px; }
'''
NEWS_CSS = '''
#sn-news { max-width: 1280px; margin: 0 auto; padding: 8px 32px 56px; }
#sn-news:empty { display: none; }
#sn-news .sqs-block, #sn-news .sqs-block-content { padding: 0 !important; }
#sn-news .newsletter-form-wrapper { background: #171230 !important; border: 1px solid #251e44 !important; border-radius: 20px !important; padding: 28px 32px !important; max-width: none !important; margin: 0 !important; text-align: left !important; }
#sn-news .newsletter-form { display: flex !important; flex-wrap: wrap; gap: 16px 32px; align-items: center; justify-content: space-between; }
#sn-news .newsletter-form-header { flex: 1 1 320px; margin: 0 !important; text-align: left !important; }
#sn-news .newsletter-form-header-title { font-family: Unbounded, sans-serif !important; font-weight: 700 !important; font-size: 22px !important; line-height: 1.2 !important; color: #fff !important; margin: 0 0 6px !important; text-align: left !important; }
#sn-news .newsletter-form-header-description, #sn-news .newsletter-form-header-description p { color: #c9c1ea !important; font-size: 15px !important; margin: 0 !important; text-align: left !important; }
#sn-news .newsletter-form-body { display: flex !important; gap: 8px; flex: 1 1 360px; max-width: 520px; margin: 0 !important; align-items: center; }
#sn-news .newsletter-form-fields-wrapper { flex: 1 1 auto; margin: 0 !important; }
#sn-news .newsletter-form-field-wrapper { margin: 0 !important; padding: 0 !important; }
#sn-news .newsletter-form-field-label { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
#sn-news input.newsletter-form-field-element { height: 48px !important; padding: 0 18px !important; border-radius: 999px !important; border: 1px solid #352b5e !important; background: #0d0a1f !important; color: #fff !important; font: 15px Inter, sans-serif !important; width: 100% !important; margin: 0 !important; }
#sn-news .newsletter-form-button-wrapper { margin: 0 !important; flex: none; }
#sn-news .newsletter-form-button-wrapper button { height: 48px !important; padding: 0 22px !important; border-radius: 999px !important; border: 0 !important; background: #ff4fa3 !important; color: #1a0612 !important; font: 700 15px Inter, sans-serif !important; width: auto !important; text-transform: none !important; letter-spacing: normal !important; }
#sn-news .newsletter-form-footnote, #sn-news .newsletter-form-footnote p { color: #8a80b5 !important; font-size: 12px !important; width: 100%; margin: 0 !important; text-align: left !important; }
#sn-news .form-submission-text, #sn-news .newsletter-form-success { color: #7ef0c0 !important; }
@media (max-width: 760px) { #sn-news { padding: 8px 18px 40px; } #sn-news .newsletter-form-wrapper { padding: 22px 18px !important; } #sn-news .newsletter-form-body { flex-wrap: wrap; } #sn-news .newsletter-form-button-wrapper, #sn-news .newsletter-form-button-wrapper button { width: 100% !important; } }
#sn-news .newsletter-form-fields-wrapper { display: block !important; width: auto !important; flex: 1 1 auto !important; min-width: 0; padding: 0 !important; margin: 0 !important; }
#sn-news .newsletter-form-field-wrapper { display: block !important; width: 100% !important; padding: 0 !important; margin: 0 !important; max-width: none !important; }
#sn-news .newsletter-form-body { justify-content: flex-end; }
#sn-news input.newsletter-form-field-element::placeholder { color: #8a80b5 !important; opacity: 1 !important; }
@media (max-width: 760px) { #sn-news .newsletter-form-fields-wrapper { flex: 1 1 100% !important; } }
#sn-news .newsletter-form-body { flex-direction: row !important; align-items: center !important; }
@media (max-width: 760px) { #sn-news .newsletter-form-body { flex-direction: column !important; align-items: stretch !important; max-width: none !important; } }
'''
MOVE_NEWS = '''<script>
document.addEventListener('DOMContentLoaded', function () {
  var nb = document.querySelector('#siteWrapper .newsletter-block, #siteWrapper .sqs-block-newsletter');
  var slot = document.getElementById('sn-news');
  if (!nb || !slot) return;
  slot.appendChild(nb);
  var t = nb.querySelector('.newsletter-form-header-title'); if (t) t.textContent = 'Flight updates by email';
  var d = nb.querySelector('.newsletter-form-header-description'); if (d) d.innerHTML = '<p>New airports and landing videos, straight to your inbox.</p>';
});
</script>'''

def make(name, extra_css='', news=False):
    head = open(f'{B}/{name}-head.html').read()
    page_css = css_of(head)
    pre = open(f'{B}/{name}-prerender.html').read()
    footer = ''
    if news:
        footer = re.sub(r'^<div class="sn-block">|</div>$', '', open(f'{B}/home-footer-block.html').read())
    html = (FONTS + '\n<style>' + BASE_CSS + extra_css + page_css + '</style>\n'
            + '<div class="sn-block" id="sn-page"><div id="sn-root">' + pre + '</div>'
            + ('<div id="sn-news"></div>' + footer if news else '') + '</div>\n'
            + f'<script src="{PAGES}/content.js?v={V}" defer></script>\n'
            + f'<script src="{PAGES}/{name}.js?v={V}" defer></script>\n' + (MOVE_NEWS if news else ''))
    open(f'{B}/{name}-injection.html', 'w').write(html)
    print(name, len(html))

make('home', NEWS_CSS, news=True)
make('gallery')
