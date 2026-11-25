import { test, expect } from '@playwright/test';
import { PAGES } from './pages';

for (const path of PAGES) {
  test(`${path} loads with no console errors and a single h1`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Arsum Javaid/);
    expect(errors).toEqual([]);
  });
}

test('internal links resolve', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
    hrefs.forEach((h) => seen.add(h.split('#')[0]));
  }
  for (const href of seen) {
    if (!href) continue;
    const res = await request.get(href);
    expect(res.status(), href).toBeLessThan(400);
  }
});

test('unknown route serves the 404 page', async ({ page }) => {
  await page.goto('/definitely-not-a-page/');
  await expect(page.locator('h1')).toContainText("doesn't exist");
});

test('rss, sitemap, robots and social image are served', async ({ request }) => {
  for (const p of ['/rss.xml', '/sitemap-index.xml', '/robots.txt', '/og-default.png']) {
    expect((await request.get(p)).status(), p).toBe(200);
  }
});
