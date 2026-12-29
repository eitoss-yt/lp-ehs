import asyncio, os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in ['ra','rac','ram','rar','ras']:
            for kind,w,h in [('eye',1280,720),('bnr',1080,300)]:
                pg=await b.new_page(viewport={'width':w,'height':h})
                await pg.goto('file://'+os.path.abspath(f'{k}-{kind}.html')); await pg.wait_for_timeout(300)
                await pg.screenshot(path=f'{k}-{kind}.jpg',type='jpeg',quality=90); await pg.close()
        await b.close()
asyncio.run(main())
