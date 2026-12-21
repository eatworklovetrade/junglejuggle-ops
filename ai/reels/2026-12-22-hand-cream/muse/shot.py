import sys,asyncio
from playwright.async_api import async_playwright
async def m(src,out,omit):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1920})
        import os; await pg.goto('file://'+os.path.abspath(src)); await pg.wait_for_timeout(800)
        await pg.screenshot(path=out,omit_background=omit,type='png' if out.endswith('png') else 'jpeg',**({} if out.endswith('png') else {'quality':92}))
        await b.close()
asyncio.run(m(sys.argv[1],sys.argv[2],sys.argv[3]=='1'))
