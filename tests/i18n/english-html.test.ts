import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it.each(['index.html', 'Demo-1.html', 'Demo-2.html'])('%s ships English markup before scripts run', (file) => {
  const html = readFileSync(file, 'utf8');
  expect(html).toContain('<html lang="en">');
  expect(html).toMatch(/<title>TimberGrid Studio v/i);
  expect(html).toContain('name="author" content="Brajesh Kumar"');
  expect(html).not.toMatch(/hreflang|data-language|data-i18n/);
});

it('publishes a single canonical editor URL', () => {
  const html = readFileSync('index.html', 'utf8');
  expect(html).toContain('rel="canonical" href="https://brajesh31-dev.github.io/timbergrid-studio/"');
  expect(html).toContain('Design timber-frame facades');
});
