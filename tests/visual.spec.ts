import { test, expect } from '@playwright/test';

/**
 * Screenshot comparison in both themes. Baselines are OS-specific, so this
 * only runs when VISUAL=1 (the CI "visual" job on Linux). After an intended
 * design change, refresh baselines from the Actions tab ("Visual baselines"
 * workflow) or locally on Linux with:
 *   VISUAL=1 npx playwright test visual --update-snapshots
 */
test.skip(!process.env.VISUAL, 'set VISUAL=1 to run visual regression');

for (const theme of ['light', 'dark'] as const) {
  for (const path of ['/', '/about/']) {
    test(`visual ${path} ${theme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot({ fullPage: true, maxDiffPixelRatio: 0.01 });
    });
  }
}
