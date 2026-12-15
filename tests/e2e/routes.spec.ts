import { expect, test } from '@playwright/test';
import { collectErrors, go, PAGES, settle, WORK_SLUGS } from './helpers';

test.describe('Rutas', () => {
  for (const p of PAGES.filter((x) => x.name !== '404')) {
    test(`carga ${p.name} con un h1 y sin errores de consola`, async ({ page }) => {
      const errors = collectErrors(page);
      await go(page, p.hash);
      await settle(page);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      await page.waitForTimeout(300);
      expect(errors).toEqual([]);
    });
  }

  test('una ruta inexistente muestra la 404', async ({ page }) => {
    const errors = collectErrors(page);
    await go(page, '#/ruta-inexistente');
    await expect(page.getByText('404').first()).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test('una obra inexistente muestra la 404 (y no propiedades del prototipo)', async ({ page }) => {
    await go(page, '#/obras/constructor');
    await expect(page.getByText('404').first()).toBeVisible();
  });

  test('los enlaces de la home llevan a las obras', async ({ page }) => {
    await go(page);
    await settle(page);
    await page.locator(`a[href="#/obras/${WORK_SLUGS[1]}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`#/obras/${WORK_SLUGS[1]}$`));
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('Recarga directa', () => {
  for (const hash of ['#/estudio', '#/obras/museo-del-sur']) {
    test(`recargar ${hash} sigue en la misma página`, async ({ page }) => {
      await go(page, hash);
      const h1 = (await page.locator('h1').innerText()).trim();
      await page.reload();
      await expect(page.locator('main#main-content')).toBeVisible();
      expect(page.url()).toContain(hash);
      expect((await page.locator('h1').innerText()).trim()).toBe(h1);
    });
  }
});
