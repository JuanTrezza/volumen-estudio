import { expect, test } from '@playwright/test';
import { go, PAGES, settle, VIEWPORTS } from './helpers';

/** Desborde por elemento: el wrapper raíz tiene overflow-x-hidden y taparía un desborde real en el body. */
async function overflowing(page: import('@playwright/test').Page): Promise<string[]> {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const out: string[] = [];
    // Un desborde dentro de un contenedor que recorta a propósito (marquee, imágenes) no cuenta.
    // El wrapper raíz (min-h-screen) se excluye: es justamente el que taparía un desborde real.
    const inClipped = (el: Element): boolean => {
      for (let n: Element | null = el.parentElement; n && n !== document.body; n = n.parentElement) {
        if (n.classList.contains('min-h-screen')) return false;
        const ox = getComputedStyle(n).overflowX;
        if (ox === 'hidden' || ox === 'clip' || ox === 'auto' || ox === 'scroll') {
          const r = n.getBoundingClientRect();
          if (r.right <= vw + 0.5 && r.left >= -0.5) return true;
        }
      }
      return false;
    };
    const check = (el: Element, rect: DOMRect, label: string) => {
      if (rect.width === 0 && rect.height === 0) return;
      if (rect.right > vw + 0.5 || rect.left < -0.5) {
        if (!inClipped(el)) out.push(`${label} right=${Math.round(rect.right)} left=${Math.round(rect.left)}`);
      }
    };
    document.querySelectorAll('body *').forEach((el) => {
      const style = getComputedStyle(el);
      if (style.position === 'fixed' || style.display === 'none' || style.visibility === 'hidden') return;
      if (el.closest('.sr-only')) return;
      check(el, el.getBoundingClientRect(), `${el.tagName.toLowerCase()}.${(el.getAttribute('class') ?? '').split(' ').slice(0, 3).join('.')}`);
      // Texto que se sale de su caja: se mide el rango de cada nodo de texto.
      el.childNodes.forEach((n) => {
        if (n.nodeType === 3 && n.textContent?.trim()) {
          const r = document.createRange();
          r.selectNodeContents(n);
          check(el, r.getBoundingClientRect(), `text "${n.textContent.trim().slice(0, 24)}"`);
        }
      });
    });
    return out;
  });
}

test.describe('Sin desborde horizontal por elemento', () => {
  for (const vp of VIEWPORTS) {
    test.describe(`${vp.width}px`, () => {
      test.use({ viewport: vp });
      for (const p of PAGES) {
        test(p.name, async ({ page }) => {
          await go(page, p.hash);
          await settle(page);
          await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 600) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 30));
            }
            window.scrollTo(0, 0);
          });
          await page.waitForTimeout(1500);
          expect(await overflowing(page)).toEqual([]);
        });
      }
    });
  }
});
