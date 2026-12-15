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

type MotionDebug = { scrolling: boolean; navScrolls: number; lenis: boolean };
const motion = (page: Page) => page.evaluate(() => (window as unknown as { __motion: MotionDebug }).__motion);

/** Abre una ruta con ?debug-motion (expone el estado del scroll) y espera a que el motor esté listo. */
export async function goDebug(page: Page, hash = ''): Promise<void> {
  await page.goto(`./?debug-motion${hash}`);
  await expect(page.locator('main#main-content')).toBeVisible();
  await settle(page);
  // El motor se carga diferido: se espera a que Lenis esté activo (salvo en reduced-motion).
  const reduced = await page.evaluate(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!reduced) await expect.poll(async () => (await motion(page)).lenis).toBe(true);
}

/** Hace una acción que dispara un scroll a sección y espera, sin timeouts fijos, a que ese scroll ocurra y termine. */
export async function afterSectionScroll(page: Page, action: () => Promise<void>): Promise<void> {
  const before = (await motion(page)).navScrolls;
  await action();
  // 1. El scroll de la navegación se disparó (pasó el cambio de ruta y la transición).
  await expect.poll(async () => (await motion(page)).navScrolls, { timeout: 20_000 }).toBeGreaterThan(before);
  await scrollIdle(page);
}

/** Espera a que no haya scroll en curso: Lenis quieto y la posición idéntica en 8 frames seguidos. */
export async function scrollIdle(page: Page): Promise<void> {
  await page.waitForFunction(
    () => {
      const w = window as unknown as { __motion?: MotionDebug; __idle?: { y: number; n: number } };
      const y = Math.round(window.scrollY * 10) / 10;
      const st = (w.__idle ??= { y, n: 0 });
      const quiet = !w.__motion?.scrolling && y === st.y;
      st.n = quiet ? st.n + 1 : 0;
      st.y = y;
      return st.n >= 8;
    },
    undefined,
    { polling: 'raf', timeout: 20_000 },
  );
}

/**
 * La sección quedó donde debe: arriba del viewport (< 200 px). Si la página llegó al final del scroll
 * y no puede subir más, alcanza con que esté completamente a la vista.
 */
export async function expectSectionReached(page: Page, id: string): Promise<void> {
  const r = await page.evaluate((i) => {
    const top = document.getElementById(i)!.getBoundingClientRect().top;
    const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    return { top: Math.round(top), atBottom: remaining <= 40, vh: window.innerHeight };
  }, id);
  const ok = r.top >= -4 && (r.top < 200 || (r.atBottom && r.top < r.vh * 0.6));
  expect(ok, `#${id} quedó a ${r.top}px del borde superior (final de página: ${r.atBottom})`).toBe(true);
}
