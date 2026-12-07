import asyncio
import base64
import os
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent


async def main():
    font = base64.b64encode((ROOT / 'public/fonts/manrope-latin.woff2').read_bytes()).decode()
    mark = base64.b64encode((ROOT / 'public/brand/kinex-black.svg').read_bytes()).decode()
    html = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Kinex Machines</title>
<style>
@font-face {{
  font-family: Manrope;
  src: url(data:font/woff2;base64,{font}) format('woff2');
  font-weight: 200 800;
}}
* {{ box-sizing: border-box; }}
body {{
  margin: 0; width: 1200px; height: 630px;
  display: grid; place-items: center;
  background: #f7f8f7; color: #222522;
}}
main {{ display: flex; align-items: center; gap: 34px; }}
img {{ display: block; width: 84px; height: auto; }}
h1 {{
  margin: 0; font-family: Manrope, sans-serif;
  font-size: 76px; line-height: 1.2; font-weight: 500;
  letter-spacing: -0.055em;
}}
</style></head><body>
<main><img src="data:image/svg+xml;base64,{mark}" alt=""><h1>Kinex Machines</h1></main>
</body></html>'''
    options = {'headless': True}
    if os.getenv('CHROMIUM_PATH'):
        options['executable_path'] = os.environ['CHROMIUM_PATH']
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(**options)
        page = await browser.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        await page.set_content(html)
        await page.evaluate('document.fonts.ready')
        await page.locator('img').evaluate('(image) => image.decode()')
        await page.screenshot(path=str(ROOT / 'public/media/kinex-social-preview.png'))
        await browser.close()
    print('Rendered 1200 × 630 social preview from the approved mark and local Manrope font.')


asyncio.run(main())
