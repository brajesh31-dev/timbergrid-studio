import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('valid imports retain custom paint and camera without adding resize observers', async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    let count = 0;
    const Original = window.ResizeObserver;
    window.ResizeObserver = class extends Original {
      constructor(callback: ResizeObserverCallback) {
        super(callback);
        count += 1;
      }
    };
    Object.defineProperty(window, 'timberObserverCount', {get: () => count});
  });
  const count = () => page.evaluate(() => Reflect.get(window, 'timberObserverCount'));
  await page.goto('./');
  await expect(page.locator('#paramRows')).toHaveValue('2');
  const observersBefore = await count();
  const design = { rows: '4', cols: '8', thick: '6', timberPreset: 'custom', timberColor: '#864a29',
    cam: { zoom: 2.1, panX: 50, panY: -25 } };
  await page.locator('#btnImport').focus();
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.keyboard.press('Space')]);
  await chooser.setFiles({ name: 'design.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(design)) });
  await expect(page.locator('#paramRows')).toHaveValue('4');
  await expect(page.locator('#customTimber')).toHaveValue(design.timberColor);
  await expect(page.locator('#camZoomSlider')).toHaveValue('2.1');
  await expect(page.locator('#camPanXSlider')).toHaveValue('50');
  await expect(page.locator('#camPanYSlider')).toHaveValue('-25');
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#btnExport').click()]);
  const jsonPath = testInfo.outputPath('roundtrip.json');
  await download.saveAs(jsonPath);
  const roundtrip = JSON.parse(await readFile(jsonPath, 'utf8'));
  expect(roundtrip).toMatchObject(design);
  await page.locator('#paramRows').fill('6');
  await page.locator('#btnImport').setInputFiles(jsonPath);
  await expect(page.locator('#paramRows')).toHaveValue('4');
  expect(await count()).toBe(observersBefore);
  await page.locator('#btnImport').setInputFiles([]);
  const shown = page.waitForEvent('dialog');
  const importTask = page.locator('#btnImport').setInputFiles({
    name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{"floors":[null]}')
  });
  const warning = await shown;
  expect(warning.message()).toContain('valid TimberGrid JSON');
  await warning.accept();
  await importTask;
  await expect(page.locator('#paramRows')).toHaveValue('4');
  await expect(page.locator('#customTimber')).toHaveValue(design.timberColor);
});

test('390px reduced-motion touch editor exports a nonempty bounded PNG', async ({ browser, baseURL }, testInfo) => {
  const context = await browser.newContext({
    baseURL, viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true,
    reducedMotion: 'reduce', acceptDownloads: true,
  });
  try {
    const page = await context.newPage();
    await page.goto('./');
    await expect(page.locator('#timberGridCanvas')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('#btnExportImg').evaluate(element => getComputedStyle(element).transitionDuration)).toBe('0s');
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#btnExportImg').tap()]);
    const path = testInfo.outputPath('mobile-facade.png');
    await download.saveAs(path);
    const png = await readFile(path);
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(png.length).toBeGreaterThan(10000);
    expect(Math.max(png.readUInt32BE(16), png.readUInt32BE(20))).toBeLessThanOrEqual(4096);
    const pixels = await page.evaluate(async bytes => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + bytes;
      await img.decode();
      const c=document.createElement('canvas'); c.width=96; c.height=96;
      const ctx=c.getContext('2d')!;
      ctx.drawImage(img,0,0,96,96);
      const {data}=ctx.getImageData(0,0,96,96);
      let different=0;
      for(let i=0;i<data.length;i+=4) if(data[i+3]===255 && (data[i]!==241||data[i+1]!==245||data[i+2]!==249)) different++;
      return different;
    },png.toString('base64'));
    expect(pixels).toBeGreaterThan(100);
    await page.screenshot({path:testInfo.outputPath('timbergrid-390.png'),fullPage:true});
  } finally { await context.close(); }
});
