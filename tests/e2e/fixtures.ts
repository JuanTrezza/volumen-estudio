import { test as base, expect } from '@playwright/test';

/**
 * Igual que `test` de Playwright, pero con CPU_THROTTLE=<n> el navegador corre n veces más lento
 * (Emulation.setCPUThrottlingRate). Sirve para reproducir en local la lentitud del runner de CI:
 *   CPU_THROTTLE=6 npx playwright test navigation.spec --repeat-each=10 --workers=1
 */
export const test = base.extend({
  page: async ({ page, context }, use) => {
    const rate = Number(process.env.CPU_THROTTLE ?? 1);
    if (rate > 1) {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    }
    await use(page);
  },
});
export { expect };
