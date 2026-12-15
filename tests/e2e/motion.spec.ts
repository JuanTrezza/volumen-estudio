import { expect, test } from './fixtures';
import { afterSectionScroll, expectSectionReached, go, goDebug, PAGES, settle } from './helpers';

type MotionStats = { triggers: number; splits: number; lenis: boolean; reducedMotion: boolean };
const stats = (page: import('@playwright/test').Page) =>
  page.evaluate(() => (window as unknown as { __motion: MotionStats }).__motion);

test.describe('prefers-reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const p of PAGES) {
    test(`${p.name}: contenido visible de inmediato y sin chunks de GSAP/Lenis`, async ({ page }) => {
      const scripts: string[] = [];
      page.on('request', (r) => {
        if (r.resourceType() === 'script') scripts.push(r.url());
      });
      await go(page, p.hash + (p.hash ? '' : ''));
      // Sin esperas de animación: todo debe estar visible ya.
      const hidden = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('[data-m-title],[data-m-reveal],[data-m-img]')).filter((el) => {
          const s = getComputedStyle(el);
          return s.opacity === '0' || s.visibility === 'hidden';
        }).length,
      );
      expect(hidden).toBe(0);
      expect(await page.evaluate(() => document.documentElement.classList.contains('m-pending'))).toBe(false);
      expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false);
      await page.waitForLoadState('networkidle');
      expect(scripts.filter((u) => /engine|gsap|lenis|pointer/i.test(u))).toEqual([]);
    });
  }

  test('home: contadores finales, sin líneas separadas por SplitText y sin cursor personalizado', async ({ page }) => {
    await go(page);
    const counters = await page.evaluate(() => Array.from(document.querySelectorAll('[data-m-count]')).map((e) => e.textContent?.trim()));
    expect(counters).toEqual(['14', '62', '9', '48.000']);
    expect(await page.locator('.m-cursor-dot').count()).toBe(0);
    expect(await page.locator('[data-m-title] div, [data-m-title][aria-label]').count()).toBe(0);
  });

  test('la navegación y el scroll a secciones son instantáneos', async ({ page }) => {
    await goDebug(page);
    expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false);
    await afterSectionScroll(page, () => page.locator('header nav').first().getByRole('link', { name: 'PROCESO' }).click());
    // Sin Lenis el salto es nativo e instantáneo: ya terminó cuando el scroll de navegación se disparó.
    await expectSectionReached(page, 'proceso');
  });
});

test.describe('ScrollTriggers', () => {
  test('con movimiento normal el motor se activa y ?debug-motion expone el conteo', async ({ page }) => {
    await page.goto('./?debug-motion');
    await settle(page);
    await expect.poll(async () => (await stats(page)).triggers).toBeGreaterThan(5);
    expect((await stats(page)).lenis).toBe(true);
  });

  test('ir y volver entre rutas no acumula ScrollTriggers', async ({ page }) => {
    await page.goto('./?debug-motion');
    await settle(page);
    const routes = ['#/', '#/estudio', '#/obras/pabellon-ribera', '#/obras/museo-del-sur', '#/ruta-inexistente'];
    const read = async (): Promise<number> => {
      await page.waitForTimeout(700);
      return (await stats(page)).triggers;
    };
    const baseline: Record<string, number> = {};
    for (const r of routes) {
      await page.evaluate((h) => { window.location.hash = h; }, r);
      baseline[r] = await read();
    }
    for (let lap = 0; lap < 3; lap += 1) {
      for (const r of routes) {
        await page.evaluate((h) => { window.location.hash = h; }, r);
        expect(await read(), `vuelta ${lap + 1} en ${r}`).toBe(baseline[r]);
      }
    }
    // Atrás ×2 tampoco acumula.
    await page.goBack();
    await page.goBack();
    const hash = await page.evaluate(() => window.location.hash);
    expect(await read()).toBe(baseline[hash]);
  });

  test('cambiar idioma y tema no acumula ScrollTriggers', async ({ page }) => {
    await page.goto('./?debug-motion');
    await settle(page);
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Cambiar idioma ES/EN' }).click();
    await page.waitForTimeout(700);
    const afterFirst = (await stats(page)).triggers;
    for (let i = 0; i < 3; i += 1) {
      await page.getByRole('button', { name: 'Cambiar idioma ES/EN' }).click();
      await page.getByRole('button', { name: /Cambiar a modo/ }).click();
      await page.waitForTimeout(500);
    }
    expect((await stats(page)).triggers).toBeLessThanOrEqual(afterFirst);
  });
});

test.describe('Puntero táctil', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test('no existe ni se carga el cursor personalizado', async ({ page }) => {
    const chunks: string[] = [];
    page.on('request', (r) => { if (/pointer-/.test(r.url())) chunks.push(r.url()); });
    await go(page);
    await settle(page);
    await page.waitForLoadState('networkidle');
    expect(chunks).toEqual([]);
    expect(await page.locator('.m-cursor-dot').count()).toBe(0);
  });
});
