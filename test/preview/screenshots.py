# Pratinjau tampilan tanpa Obsidian.
# 1) npx esbuild test/preview/entry.js --bundle --outfile=test/preview/bundle.js --alias:obsidian=./test/preview/obsidian-mock.js
# 2) pip install playwright && playwright install chromium
# 3) python test/preview/screenshots.py
import asyncio, pathlib
HERE = pathlib.Path(__file__).resolve().parent
from playwright.async_api import async_playwright
OUT = str(HERE / "shots")
async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox","--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width":1180,"height":900})
        errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((HERE / "index.html").as_uri())
        await pg.wait_for_function("window.ready === true")
        async def shot(name, js=None, wait=900, scroll=0):
            await pg.evaluate("document.getElementById('leaf').scrollTop = 0")
            if js: await pg.evaluate(js)
            await pg.wait_for_timeout(wait)
            if scroll: await pg.evaluate(f"document.getElementById('leaf').scrollTop = {scroll}"); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f"{OUT}/{name}.png")
        await shot("01-home-dark", "plugin.store.settings.format='itp'; view.go('home')", 1300)
        await shot("02-home-dark-2", None, 100, 560)
        await shot("03-ielts", "view.go('ielts', {})")
        await shot("04-schol", "view.go('scholarships', {})")
        await pg.evaluate("document.body.className='theme-light'")
        await shot("05-home-light", "view.go('home')", 1300)
        await shot("06-home-light-2", None, 100, 560)
        await shot("07-practice-light", "view.go('practice', {skill:'listening'})")
        await shot("08-runner-light", "view.go('runner', {title:'IELTS Reading', items: plugin.bank.groups.ieltsR[0].items, mode:'practice', type:'ieltsR'})")
        await pg.evaluate("[...document.querySelectorAll('.tsh-dock-pomo')].forEach(b=>b.click())")
        await shot("09-insights-light", "view.go('insights')", 900)
        await pg.evaluate("document.querySelector('.tsh-dock-pomo').click()")
        await pg.wait_for_timeout(2200)
        await pg.screenshot(path=f"{OUT}/10-pomo-running.png", clip={"x":0,"y":0,"width":200,"height":900})
        await pg.set_viewport_size({"width":400,"height":820})
        await shot("11-mobile-home", "view.go('home')", 1300)
        await shot("12-mobile-home-2", None, 100, 700)
        await pg.evaluate("document.body.className='theme-dark'")
        await pg.set_viewport_size({"width":1180,"height":900})
        await shot("13-classic", "plugin.store.settings.ui='classic'; view.go('home')", 1300)
        await pg.evaluate("plugin.store.settings.ui='medpro'")
        print("errors:", errs)
        await b.close()
asyncio.run(main())
