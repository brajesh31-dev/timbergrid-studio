import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('English entry point, exports and dynamic controls preserve state', async ({ page }, testInfo) => {
  const consoleMessages: string[] = [];
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      consoleMessages.push(`${message.type()}: ${message.text()}`);
    }
  });

  await page.goto('./');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/TimberGrid Studio/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /timber-frame facades/i);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://brajesh31-dev.github.io/timbergrid-studio/');
  await expect(page.locator('#paramCornice option')).not.toContainText(['Grotesque heads']);

  await page.locator('#paramCornice').selectOption('carved_cove');
  await expect(page.locator('#paramCornice')).toHaveValue('carved_cove');
  await expect(page.locator('#paramCornice option:checked')).toHaveText('Carved cove');

  await page.locator('#btnAddFloorTop').click();
  await expect(page.locator('#paramRows')).toHaveValue('3');
  await expect(page.locator('.floor-config:not(.gable-config)')).toContainText(['Upper storey 2']);

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#btnExport').click();
  const download = await downloadPromise;
  const exportPath = testInfo.outputPath('english-state-export.json');
  await download.saveAs(exportPath);
  const exported = JSON.parse(await readFile(exportPath, 'utf8'));
  expect(exported.rows).toBe('3');
  expect(exported.cornice).toBe('carved_cove');
  expect(JSON.stringify(exported)).not.toContain('Carved cove');

  await page.locator('#btnOpenInfo').click();
  await expect(page.locator('#infoModal')).toBeVisible();
  await expect(page.locator('#infoModal')).toHaveAttribute('role', 'dialog');
  await expect(page.locator('#infoModal')).toHaveAttribute('aria-modal', 'true');
  await expect(page.locator('#btnCloseInfo')).toHaveAttribute('aria-label', 'Close project information');
  await expect(page.locator('#btnCloseInfo')).toBeFocused();
  await expect(page.locator('#btnOpenInfo')).toHaveAttribute('title', 'Project information');
  await expect(page.locator('#infoModalContent')).toContainText('Brajesh Kumar');
  await expect(page.locator('#infoModalContent')).toContainText('through GitHub Issues and include reproduction steps.');
  await page.waitForTimeout(350);
  await page.screenshot({ path: testInfo.outputPath('english-desktop-modal.png'), fullPage: true });
  await page.locator('#infoModalContent a').last().focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#infoModalContent button').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#infoModal')).toBeHidden();
  await expect(page.locator('#btnOpenInfo')).toBeFocused();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  expect(relevantConsoleMessages(consoleMessages)).toEqual([]);
});

test('mobile shows the English editor', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('TimberGrid Studio');
  await expect(page.locator('#btnOpenInfo')).toBeVisible();
});

function relevantConsoleMessages(messages: readonly string[]): string[] {
  return messages.filter((entry) =>
    !entry.includes('cdn.tailwindcss.com') &&
    !entry.includes('willReadFrequently')
  );
}
