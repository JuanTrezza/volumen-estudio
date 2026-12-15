import { expect, test } from '@playwright/test';
import { go, PAGES, settle } from './helpers';

test.describe('Imágenes', () => {
  for (const p of PAGES.filter((x) => x.name === 'home' || x.name === 'estudio' || x.name.startsWith('obra:'))) {
    test(`${p.name}: ninguna imagen rota`, async ({ page }) => {
      const failed: string[] = [];
      page.on('response', (r) => {
        if (r.request().resourceType() === 'image' && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
      });
      await go(page, p.hash);
      await settle(page);
      // Recorre para forzar la carga de imágenes diferidas.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState('networkidle');
      const broken = await page.evaluate(async () => {
        const imgs = Array.from(document.images);
        await Promise.all(imgs.map((i) => (i.complete ? null : i.decode().catch(() => null))));
        return imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
      });
      const fallbacks = await page.locator('main [role="img"]:has(.blueprint-cross)').count();
      expect(failed).toEqual([]);
      expect(broken).toEqual([]);
      expect(fallbacks).toBe(0);
    });
  }

  test('todas las imágenes tienen texto alternativo', async ({ page }) => {
    await go(page);
    const missing = await page.evaluate(() => Array.from(document.images).filter((i) => !i.hasAttribute('alt')).length);
    expect(missing).toBe(0);
  });

  test('el fallback de una imagen rota no queda pegado al pasar a otra obra', async ({ page }) => {
    // Rompe solo la primera imagen que se pida de la obra A; la obra B carga normal.
    let blockedOnce = false;
    await page.route('**/images/**', (route) => {
      if (!blockedOnce) {
        blockedOnce = true;
        return route.abort();
      }
      return route.continue();
    });
    await go(page, '#/obras/pabellon-ribera');
    await settle(page);
    await expect(page.locator('main [role="img"]:has(.blueprint-cross)').first()).toBeVisible();
    await page.unroute('**/images/**');
    await page.goto('./#/obras/museo-del-sur');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main [role="img"]:has(.blueprint-cross)')).toHaveCount(0);
  });
});
