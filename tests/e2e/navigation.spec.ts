import { expect, test } from '@playwright/test';
import { go, settle } from './helpers';

/** Distancia de la sección al borde superior; si la página ya llegó al final (CONTACTO), cuenta como llegada. */
async function topOf(page: import('@playwright/test').Page, id: string): Promise<number> {
  return page.evaluate((i) => {
    const top = Math.round(document.getElementById(i)!.getBoundingClientRect().top);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
    return atBottom && top > 0 && top < window.innerHeight ? 0 : top;
  }, id);
}

test.describe('Navegación de escritorio (1440 px)', () => {
  test('el menú lleva a Estudio y a Obras', async ({ page }) => {
    await go(page);
    await settle(page);
    const nav = page.locator('header nav').first();
    await nav.getByRole('link', { name: 'ESTUDIO' }).click();
    await expect(page).toHaveURL(/#\/estudio$/);
    await expect(page.locator('h1')).toBeVisible();
    await nav.getByRole('link', { name: 'OBRAS' }).click();
    await expect(page).toHaveURL(/#\/$/);
    await expect.poll(() => topOf(page, 'obras'), { timeout: 6000 }).toBeLessThan(160);
  });

  for (const [label, id] of [['PROCESO', 'proceso'], ['FAQ', 'faq'], ['CONTACTO', 'contacto']] as const) {
    test(`el link de sección ${label} lleva a #${id}`, async ({ page }) => {
      await go(page);
      await settle(page);
      await page.locator('header nav').first().getByRole('link', { name: label }).click();
      await expect.poll(() => topOf(page, id), { timeout: 6000 }).toBeLessThan(200);
    });
  }

  test('desde otra página, un link de sección vuelve a la home y baja a la sección', async ({ page }) => {
    await go(page, '#/estudio');
    await settle(page);
    await page.locator('header nav').first().getByRole('link', { name: 'FAQ' }).click();
    await expect(page).toHaveURL(/#\/$/);
    await expect.poll(() => topOf(page, 'faq'), { timeout: 8000 }).toBeLessThan(200);
  });

  test('"volver arriba" vuelve al inicio', async ({ page }) => {
    await go(page);
    await settle(page);
    await page.locator('header nav').first().getByRole('link', { name: 'CONTACTO' }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 6000 }).toBeGreaterThan(1000);
    await page.getByRole('button', { name: /VOLVER ARRIBA/ }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 6000 }).toBeLessThan(5);
  });

  test('el skip-link aparece con Tab, mueve el foco al contenido y Atrás/Adelante funcionan', async ({ page }) => {
    await go(page);
    await settle(page);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('button', { name: 'SALTAR AL CONTENIDO PRINCIPAL' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe('main-content');

    await page.locator('header nav').first().getByRole('link', { name: 'ESTUDIO' }).click();
    await expect(page).toHaveURL(/#\/estudio$/);
    await page.goBack();
    await expect(page).not.toHaveURL(/#\/estudio/);
    await expect(page.locator('h1')).toContainText('ARQUITECTURA');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  });
});

test.describe('Navegación mobile (390 px)', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('el menú mobile abre, navega y se cierra', async ({ page }) => {
    await go(page);
    await settle(page);
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    const menu = page.getByRole('dialog', { name: 'Menú móvil' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: /ESTUDIO/ }).click();
    await expect(page).toHaveURL(/#\/estudio$/);
    await expect(menu).toBeHidden();
    await expect(page.locator('h1')).toBeVisible();
  });

  test('el menú mobile lleva a una sección de la home', async ({ page }) => {
    await go(page, '#/estudio');
    await settle(page);
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.getByRole('dialog', { name: 'Menú móvil' }).getByRole('link', { name: /PROCESO/ }).click();
    await expect(page).toHaveURL(/#\/$/);
    await expect.poll(() => topOf(page, 'proceso'), { timeout: 8000 }).toBeLessThan(200);
  });

  test('el menú mobile cierra con Escape y devuelve el foco al botón', async ({ page }) => {
    await go(page);
    await settle(page);
    const open = page.getByRole('button', { name: 'Abrir menú' });
    await open.click();
    await expect(page.getByRole('dialog', { name: 'Menú móvil' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Menú móvil' })).toBeHidden();
    await expect(open).toBeFocused();
  });
});
