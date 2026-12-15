/**
 * Cursor personalizado ("VER" sobre las tarjetas de obras) y hover magnético.
 *
 * Solo se importa en dispositivos con puntero fino y sin reduced-motion (ver MotionController):
 * en táctil este módulo no se descarga ni crea ningún nodo. Usa delegación de eventos en
 * `document`, así que no hay nada que re-enlazar al cambiar de ruta.
 *
 *   data-cursor="TEXTO"   el cursor crece y muestra TEXTO sobre ese elemento
 *   data-m-magnetic       el elemento se desplaza levemente hacia el puntero (máx. 8 px)
 */
import gsap from 'gsap';

const MAGNET_STRENGTH = 0.25;
const MAGNET_MAX = 8;

export function initPointer(): () => void {
  const html = document.documentElement;
  const dot = document.createElement('div');
  dot.className = 'm-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  dot.appendChild(label);
  document.body.appendChild(dot);
  html.classList.add('m-cursor-on');

  gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
  const moveX = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const moveY = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });

  let current: Element | null = null;
  let magnet: HTMLElement | null = null;

  const showDot = (e: PointerEvent, text: string) => {
    label.textContent = text;
    if (gsap.getProperty(dot, 'scale') === 0) gsap.set(dot, { x: e.clientX, y: e.clientY });
    gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
  };
  const hideDot = () => {
    current = null;
    gsap.to(dot, { scale: 0, opacity: 0, duration: 0.25, ease: 'power3.out', overwrite: 'auto' });
  };
  const release = (el: HTMLElement) => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', clearProps: 'transform', overwrite: 'auto' });
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    moveX(e.clientX);
    moveY(e.clientY);
    const target = e.target instanceof Element ? e.target : null;

    const withCursor = target?.closest('[data-cursor]') ?? null;
    if (withCursor !== current) {
      current = withCursor;
      if (withCursor) showDot(e, withCursor.getAttribute('data-cursor') ?? '');
      else hideDot();
    }

    const mag = target?.closest<HTMLElement>('[data-m-magnetic]') ?? null;
    if (mag !== magnet) {
      if (magnet) release(magnet);
      magnet = mag;
    }
    if (mag) {
      const r = mag.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, v));
      gsap.to(mag, {
        x: clamp((e.clientX - (r.left + r.width / 2)) * MAGNET_STRENGTH),
        y: clamp((e.clientY - (r.top + r.height / 2)) * MAGNET_STRENGTH),
        duration: 0.3,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const onLeaveWindow = () => {
    hideDot();
    if (magnet) {
      release(magnet);
      magnet = null;
    }
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeaveWindow);
  window.addEventListener('blur', onLeaveWindow);

  return () => {
    document.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
    window.removeEventListener('blur', onLeaveWindow);
    if (magnet) release(magnet);
    gsap.killTweensOf(dot);
    dot.remove();
    html.classList.remove('m-cursor-on');
  };
}
