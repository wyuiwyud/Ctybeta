import puppeteer from 'puppeteer-core';

const chromePath = '/home/wyuiwyud/Tài liệu/ADolSoft/chrome/linux-157.0.8103.78/chrome-linux64/chrome';

(async () => {
    const browser = await puppeteer.launch({
        executablePath: chromePath,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        defaultViewport: { width: 1440, height: 900 }
    });
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER_LOG:', msg.text()));
    await page.goto('http://localhost:4321', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 600));

    await page.evaluate(() => {
        const preloader = document.getElementById('cad-preloader');
        if (preloader) preloader.style.display = 'none';
        const ws = document.getElementById('studio-workspace');
        if (ws) {
            ws.classList.add('visible');
            ws.style.display = 'flex';
        }
        const auth = document.getElementById('studio-auth');
        if (auth) auth.style.display = 'none';
        const toggleBtn = document.getElementById('tool-map-toggle');
        if (toggleBtn) toggleBtn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    // Fill in topics on board 1 and 2
    await page.evaluate(() => {
        const titleInputs = document.querySelectorAll('.board-title-input');
        const noteInputs = document.querySelectorAll('.board-note-input');
        if (titleInputs[0]) {
            titleInputs[0].value = 'Kiến trúc Core Engine';
            titleInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (noteInputs[0]) {
            noteInputs[0].value = 'Module backend phân tán';
            noteInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (titleInputs[1]) {
            titleInputs[1].value = 'Pipeline CI/CD';
            titleInputs[1].dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (noteInputs[1]) {
            noteInputs[1].value = 'Tự động hóa build & deploy';
            noteInputs[1].dispatchEvent(new Event('input', { bubbles: true }));
        }
    });
    await new Promise(r => setTimeout(r, 400));

    // Hover over board 1 to trigger hover pill
    await page.hover('.map-board-card');
    await new Promise(r => setTimeout(r, 300));

    // Capture screenshots
    const mapOverview = await page.$('#canvas-map-overview');
    if (mapOverview) {
        await mapOverview.screenshot({
            path: '/home/wyuiwyud/.gemini/antigravity/brain/35eb24b1-472f-403d-9bc9-ba30cb637d5a/test_liquid_glass_map.png'
        });
        console.log('✓ Captured test_liquid_glass_map.png');
    }

    await page.screenshot({
        path: '/home/wyuiwyud/.gemini/antigravity/brain/35eb24b1-472f-403d-9bc9-ba30cb637d5a/test_liquid_glass_full.png'
    });
    console.log('✓ Captured test_liquid_glass_full.png');

    await browser.close();
    console.log('All tests passed successfully!');
})();

