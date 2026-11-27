import asyncio, os
from playwright.async_api import async_playwright
B='/home/claude/sarah/live/build'; R='/home/claude/sarahnautics-stats/site'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for name in ['home','gallery']:
            head=open(f'{B}/{name}-head.html').read()
            harness=f'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">{head}</head><body><div class="sn-block"><div id="sn-root"></div></div><script src="/site/{name}.js"></script></body></html>'
            open(f'{R}/_harness-{name}.html','w').write(harness)
            pg = await b.new_page(viewport={'width':1440,'height':900}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(f'http://localhost:8765/site/_harness-{name}.html', wait_until='networkidle'); await pg.wait_for_timeout(1500)
            inner = await pg.evaluate("document.getElementById('sn-root').innerHTML")
            open(f'{B}/{name}-prerender.html','w').write(inner)
            print(name, len(inner), errs)
            os.remove(f'{R}/_harness-{name}.html')
        await b.close()
asyncio.run(main())
