"""Render the YAM workcell into text frames; prepare the model and serve localhost:5191 first."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src' / 'art'
EVIDENCE = ROOT / 'work' / 'yam-tasks'
OUT.mkdir(exist_ok=True)
EVIDENCE.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=r'C:\Users\dunli\AppData\Local\ms-playwright\chromium-1248\chrome-win64\chrome.exe',
        args=['--enable-unsafe-swiftshader'],
    )
    page = browser.new_page(viewport={'width': 1360, 'height': 1250})
    page.goto('http://127.0.0.1:5191/scripts/ascii-yam-render.html', wait_until='networkidle')
    page.wait_for_function('window.renderFrame !== undefined')
    settings = page.evaluate('window.armSettings')
    frames = {view: [page.evaluate('([n, compact]) => window.renderFrame(n, compact)', [n, view == 'compact'])
                    for n in range(settings['count'])] for view in ['wide', 'compact']}
    report = page.evaluate('window.taskReport()')
    (EVIDENCE / 'motion-report.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
    if max(task['maxTipError'] for task in report) > .006:
        raise RuntimeError('A gripper missed its intended path; inspect motion-report.json before exporting.')
    (OUT / 'ascii-yam-frames.json').write_text(json.dumps(frames, separators=(',', ':')), encoding='utf-8')
    (OUT / 'ascii-yam-still.json').write_text(json.dumps({**settings, 'wide': frames['wide'][0], 'compact': frames['compact'][0]}, separators=(',', ':')), encoding='utf-8')
    page.evaluate('window.renderFrame(0)')
    page.screenshot(path=str(EVIDENCE / 'yam-render.png'))
    print(json.dumps({**settings, 'bytes': (OUT / 'ascii-yam-frames.json').stat().st_size}))
    browser.close()
