import { expect, test } from '@playwright/test';
import { collectExternal, go, PAGES, settle } from './helpers';

test.describe('Sin requests externos', () => {
  for (const p of PAGES) {
    test(`${p.name}: todos los requests son del propio origen (fuentes e imágenes incluidas)`, async ({ page }) => {
      const external = collectExternal(page);
      const all: string[] = [];
      page.on('request', (r) => all.push(r.url()));
      await go(page, p.hash);
      await settle(page);
      // Recorre la página para disparar imágenes diferidas y chunks.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
      });
      await page.waitForLoadState('networkidle');
      expect(external).toEqual([]);
      expect(all.every((u) => u.startsWith('http://localhost:4173/volumen-estudio/'))).toBe(true);
    });
  }

  test('las fuentes se sirven desde el propio sitio (woff2) y no desde Google', async ({ page }) => {
    const fonts: string[] = [];
    page.on('response', (r) => {
      if (r.request().resourceType() === 'font') fonts.push(r.url());
    });
    await go(page);
    await settle(page);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.length).toBeGreaterThan(0);
    for (const f of fonts) {
      expect(f).toMatch(/^http:\/\/localhost:4173\/volumen-estudio\/assets\/.+\.woff2$/);
    }
    const loaded = await page.evaluate(() =>
      Array.from(document.fonts).filter((f) => f.status === 'loaded').map((f) => `${f.family}:${f.weight}`),
    );
    expect(loaded.join(' ')).toMatch(/Syne/);
    expect(loaded.join(' ')).toMatch(/DM Sans/);
    expect(loaded.join(' ')).toMatch(/JetBrains Mono/);
  });

  test('index.html no referencia dominios externos', async ({ request }) => {
    const html = await (await request.get('./')).text();
    expect(html).not.toMatch(/googleapis|gstatic|googleusercontent/);
    expect(html.match(/(?:src|href)="https?:\/\/[^"]+"/g)?.filter((m) => !/juantrezza\.github\.io/.test(m)) ?? []).toEqual([]);
  });
});
