import { expect, Page } from '@playwright/test';

export const WORK_SLUGS = [
  'casa-en-el-delta',
  'pabellon-ribera',
  'casa-barrancas',
  'museo-del-sur',
  'pasarela-humedal',
  'edificio-gorriti',
  'oratorio-pampa',
] as const;

/** Todas las páginas del sitio (hash de HashRouter). */
export const PAGES: Array<{ name: string; hash: string }> = [
  { name: 'home', hash: '' },
  { name: 'estudio', hash: '#/estudio' },
  ...WORK_SLUGS.map((s) => ({ name: `obra:${s}`, hash: `#/obras/${s}` })),
  { name: '404', hash: '#/ruta-inexistente' },
];

export const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

/** Registra errores de consola y de página. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  return errors;
}

/** Registra requests a orígenes distintos del propio. */
export function collectExternal(page: Page): string[] {
  const external: string[] = [];
  page.on('request', (req) => {
    const url = req.url();
    if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) return;
    if (new URL(url).origin !== new URL(page.url() === 'about:blank' ? 'http://localhost:4173' : page.url()).origin) {
      external.push(url);
    }
  });
  return external;
}

export async function go(page: Page, hash = ''): Promise<void> {
  await page.goto(`./${hash}`);
  await expect(page.locator('main#main-content')).toBeVisible();
}

/** Espera a que el motor de movimiento termine de inicializar (o sepa que no va a hacerlo). */
export async function settle(page: Page): Promise<void> {
  await page.waitForFunction(() => !document.documentElement.classList.contains('m-pending'));
}

export async function setTheme(page: Page, theme: 'light' | 'dark'): Promise<void> {
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  if ((theme === 'dark') !== isDark) {
    await page.getByRole('button', { name: /Cambiar a modo (claro|oscuro)/ }).click();
  }
  await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark).*$/);
}

export async function setLang(page: Page, lang: 'es' | 'en'): Promise<void> {
  const current = await page.evaluate(() => document.documentElement.lang);
  if (current !== lang) {
    await page.getByRole('button', { name: 'Cambiar idioma ES/EN' }).click();
  }
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
}
