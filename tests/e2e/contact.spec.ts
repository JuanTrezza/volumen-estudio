import { expect, test } from '@playwright/test';
import { go, settle } from './helpers';

test.describe('Formulario de contacto', () => {
  test('valida campos vacíos y email inválido', async ({ page }) => {
    await go(page);
    await settle(page);
    const submit = page.locator('form button[type="submit"]');
    await submit.scrollIntoViewIfNeeded();
    await submit.click();
    await expect(page.locator('#f-name-error')).toBeVisible();
    await expect(page.locator('#f-email-error')).toBeVisible();
    await expect(page.locator('#f-msg-error')).toBeVisible();
    await expect(page.locator('[role="status"]')).toHaveCount(0);

    await page.locator('#f-name').fill('Ana Pérez');
    await page.locator('#f-email').fill('no-es-un-mail');
    await page.locator('#f-msg').fill('Quiero consultar por una vivienda en el Delta.');
    await submit.click();
    await expect(page.locator('#f-email-error')).toBeVisible();
    await expect(page.locator('#f-name-error')).toHaveCount(0);
    await expect(page.locator('#f-msg-error')).toHaveCount(0);
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'true');
  });

  test('con datos válidos confirma con código de referencia y sin requests a otro origen', async ({ page }) => {
    await go(page);
    await settle(page);
    const origin = new URL(page.url()).origin;
    const sent: Array<{ url: string; method: string }> = [];
    page.on('request', (r) => {
      if (['xhr', 'fetch', 'document', 'ping', 'other'].includes(r.resourceType()) || r.method() !== 'GET') {
        sent.push({ url: r.url(), method: r.method() });
      }
    });
    // Cualquier request a otro origen se bloquea y se registra.
    const blocked: string[] = [];
    await page.route((url) => url.origin !== origin, (route) => {
      blocked.push(route.request().url());
      return route.abort();
    });
    sent.length = 0;

    await page.locator('#f-name').fill('Ana Pérez');
    await page.locator('#f-email').fill('ana@ejemplo.com');
    await page.locator('#f-msg').fill('Quiero consultar por una vivienda en el Delta.');
    await page.locator('form button[type="submit"]').click();

    const status = page.locator('[role="status"]');
    await expect(status).toBeVisible();
    await expect(status).toContainText(/VOL-2026-[A-Z2-9]{4}/);
    await page.waitForTimeout(500);
    expect(blocked).toEqual([]);
    expect(sent.filter((r) => r.method !== 'GET' || new URL(r.url).origin !== origin)).toEqual([]);
    // Los campos se vacían tras confirmar.
    await expect(page.locator('#f-name')).toHaveValue('');
  });
});
