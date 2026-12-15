import { expect, test } from '@playwright/test';
import { go, settle } from './helpers';

test.describe('Lightbox de la galería', () => {
  async function open(page: import('@playwright/test').Page) {
    await go(page, '#/obras/pabellon-ribera');
    await settle(page);
    const trigger = page.getByRole('button', { name: /Ampliar imagen/ }).first();
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    return { trigger, dialog };
  }

  test('abre como diálogo modal con nombre accesible y bloquea el scroll de fondo', async ({ page }) => {
    const { dialog } = await open(page);
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toHaveAttribute('aria-label', /.+/);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
    const y = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  });

  test('atrapa el foco con Tab y Shift+Tab', async ({ page }) => {
    const { dialog } = await open(page);
    const inside = () => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'));
    expect(await inside()).toBe(true);
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press('Tab');
      expect(await inside()).toBe(true);
    }
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press('Shift+Tab');
      expect(await inside()).toBe(true);
    }
    await expect(dialog.getByRole('button')).toBeFocused();
  });

  test('cierra con Escape y devuelve el foco al elemento que lo abrió', async ({ page }) => {
    const { trigger, dialog } = await open(page);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('el botón Cerrar y el clic en el fondo también cierran', async ({ page }) => {
    const { dialog } = await open(page);
    await dialog.getByRole('button').click();
    await expect(dialog).toBeHidden();
    const again = page.getByRole('button', { name: /Ampliar imagen/ }).first();
    await again.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});
