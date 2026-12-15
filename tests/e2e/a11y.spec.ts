import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { go, setLang, setTheme, settle } from './helpers';

const TARGETS = [
  { name: 'home', hash: '' },
  { name: 'estudio', hash: '#/estudio' },
  { name: 'obra', hash: '#/obras/pabellon-ribera' },
  { name: '404', hash: '#/ruta-inexistente' },
];

test.describe('axe: 0 violaciones serious/critical', () => {
  for (const t of TARGETS) {
    for (const theme of ['dark', 'light'] as const) {
      for (const lang of ['es', 'en'] as const) {
        test(`${t.name} · ${theme} · ${lang}`, async ({ page }) => {
          await go(page, t.hash);
          await settle(page);
          await setTheme(page, theme);
          await setLang(page, lang);
          // Recorre la página para que todo el contenido revelado esté en su estado final.
          await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 500) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 60));
            }
            window.scrollTo(0, 0);
          });
          await page.waitForTimeout(2500);
          const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
          const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(
            bad.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 4).map((n) => n.target.join(' ')).join(' | ')}`),
          ).toEqual([]);
        });
      }
    }
  }

  test('el menú mobile abierto y el lightbox tampoco tienen violaciones', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await go(page);
    await settle(page);
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.getByRole('dialog').waitFor();
    const r1 = await new AxeBuilder({ page }).analyze();
    expect(r1.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
    await page.keyboard.press('Escape');

    await go(page, '#/obras/pabellon-ribera');
    await settle(page);
    const trigger = page.getByRole('button', { name: /Ampliar imagen/ }).first();
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    await page.getByRole('dialog').waitFor();
    const r2 = await new AxeBuilder({ page }).analyze();
    expect(r2.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
  });
});
