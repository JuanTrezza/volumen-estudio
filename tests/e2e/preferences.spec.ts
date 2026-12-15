import { expect, test } from '@playwright/test';
import { go, setLang, setTheme, settle } from './helpers';

test.describe('Idioma y tema', () => {
  test('el idioma cambia ES→EN→ES y se mantiene al navegar', async ({ page }) => {
    await go(page);
    await settle(page);
    const h1Es = (await page.locator('h1').innerText()).replace(/\s+/g, ' ');
    await setLang(page, 'en');
    await expect(page.locator('header nav').first().getByRole('link', { name: 'WORKS' })).toBeVisible();
    const h1En = (await page.locator('h1').innerText()).replace(/\s+/g, ' ');
    expect(h1En).not.toBe(h1Es);

    await page.locator('header nav').first().getByRole('link', { name: 'STUDIO' }).click();
    await expect(page).toHaveURL(/#\/estudio$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.locator('a[href="#/"]').first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await setLang(page, 'es');
    await expect(page.locator('header nav').first().getByRole('link', { name: 'OBRAS' })).toBeVisible();
  });

  test('el tema alterna claro/oscuro y se mantiene al navegar', async ({ page }) => {
    await go(page);
    await expect(page.locator('html')).toHaveClass(/dark/);
    await setTheme(page, 'light');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.locator('header nav').first().getByRole('link', { name: 'ESTUDIO' }).click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(bg);
    await go(page, '#/obras/pabellon-ribera').catch(() => undefined);
    await setTheme(page, 'dark');
    await expect(page.locator('html')).toHaveClass(/dark/);
  });

  test('cambiar de idioma no duplica los títulos animados', async ({ page }) => {
    await go(page);
    await settle(page);
    await setLang(page, 'en');
    await setLang(page, 'es');
    await setLang(page, 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    const text = (await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim();
    expect(text.split(' ').filter((w) => w === 'ARCHITECTURE').length).toBe(1);
  });
});
