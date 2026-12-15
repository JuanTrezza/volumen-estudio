/**
 * Scroll programático centralizado. Ningún componente llama a scrollTo/scrollIntoView:
 * usan estas funciones, que delegan en Lenis cuando el motor de movimiento está activo
 * y caen a scroll nativo cuando no (reduced-motion, JS del motor sin cargar).
 */
import type { Engine } from './engine';

let engine: Engine | null = null;

export function setActiveEngine(next: Engine | null): void {
  engine = next;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface ScrollOptions {
  immediate?: boolean;
}

function nativeBehavior(immediate?: boolean): ScrollBehavior {
  return immediate || prefersReducedMotion() ? 'instant' : 'smooth';
}

export function scrollToTop(options: ScrollOptions = {}): void {
  if (engine) {
    engine.scrollTo(0, options);
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: nativeBehavior(options.immediate) });
}

export function scrollToElement(el: HTMLElement | null, options: ScrollOptions = {}): void {
  if (!el) return;
  if (engine) {
    engine.scrollTo(el, options);
    return;
  }
  el.scrollIntoView({ behavior: nativeBehavior(options.immediate), block: 'start' });
}

let lockCount = 0;

/** Bloquea el scroll de fondo (modales). Admite varios bloqueos anidados. */
export function lockScroll(locked: boolean): void {
  lockCount = Math.max(0, lockCount + (locked ? 1 : -1));
  const on = lockCount > 0;
  document.documentElement.style.overflow = on ? 'hidden' : '';
  engine?.setLocked(on);
}

export function scrollToId(id: string, options: ScrollOptions = {}): void {
  const el = document.getElementById(id);
  if (el) {
    scrollToElement(el, options);
  } else {
    scrollToTop({ immediate: true });
  }
}
