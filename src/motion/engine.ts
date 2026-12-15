/**
 * Motor de movimiento de VOLUMEN: GSAP + ScrollTrigger + SplitText + Lenis.
 *
 * Los componentes no contienen lógica de animación: solo declaran atributos
 *   data-m-title     titular grande → SplitText por líneas con máscara
 *   data-m-reveal    bloque que entra con fade + desplazamiento (con stagger)
 *   data-m-img       <img> con revelado por clip-path + escala (en su contenedor)
 *   data-m-parallax  <img> con parallax leve (±4 %, rango total 8 %)
 *   data-m-count     contador numérico (valor final), formato es-AR
 * y este módulo los lee en cada cambio de ruta (`scan`) y los limpia al salir.
 *
 * Reglas de robustez:
 *  - El estado inicial "oculto" lo aplica este módulo, nunca el CSS: si el motor no
 *    arranca, el contenido se ve completo.
 *  - Cada elemento tiene un ScrollTrigger (entrada / salida / reingreso) y además una
 *    red de seguridad por intervalo: si un elemento ya está a la vista y no se animó, se anima.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

export interface ScanOptions {
  /** true cuando se llega por navegación entre rutas (no en la carga inicial). */
  transition: boolean;
}

export interface Engine {
  scrollTo(target: number | HTMLElement, options?: { immediate?: boolean }): void;
  scan(options: ScanOptions): () => void;
  onLangChange(): void;
  /** Pausa/reanuda el scroll suave (modales abiertos). */
  setLocked(locked: boolean): void;
  stats(): { triggers: number; splits: number; lenis: boolean; scrolling: boolean };
  destroy(): void;
}

interface Unit {
  el: Element;
  started: () => boolean;
  play: () => void;
}

/** Padding vertical de cada máscara de línea: protege tildes y la cola de la Q sin tocar el line-height. */
const MASK_PAD = '0.22em';
const PARALLAX_SCALE = 1.12;

export function createEngine(): Engine {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on('scroll', ScrollTrigger.update);
  // ScrollTrigger recuerda la restauración de scroll que había al cargar ("auto") y la repone en
  // cada refresh; aquí el scroll de cada ruta lo decide el módulo (ver MotionController).
  ScrollTrigger.clearScrollMemory('manual');
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const splits = new Set<SplitText>();
  let refreshTimer = 0;
  const scheduleRefresh = () => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  // Las fuentes web cambian las alturas: se recalculan las posiciones cuando llegan.
  void document.fonts?.ready.then(scheduleRefresh);
  const root = document.documentElement;
  let scanCount = 0;
  if (document.readyState !== 'complete') window.addEventListener('load', scheduleRefresh, { once: true });

  return {
    scrollTo(target, options = {}) {
      const immediate = !!options.immediate;
      // Lenis guarda el largo de la página (limit) y lo actualiza con un ResizeObserver. Tras cambiar de
      // ruta ese valor puede ser el de la página anterior (más corta): el destino se recortaba a ese límite
      // y el scroll quedaba a mitad de camino. Se recalcula siempre justo antes de desplazar.
      lenis.resize();
      const go = (retry: boolean) =>
        lenis.scrollTo(target, {
          immediate,
          force: true,
          duration: 1.2,
          offset: 0,
          onComplete: () => {
            if (!retry || immediate || typeof target === 'number') return;
            // Si el layout cambió mientras se desplazaba (imágenes, fuentes), se corrige una vez.
            lenis.resize();
            if (Math.abs(target.getBoundingClientRect().top) > 4 && lenis.scroll < lenis.limit - 1) go(false);
          },
        });
      go(true);
    },

    scan({ transition }) {
      const main = document.getElementById('main-content');
      if (!main) {
        root.classList.remove('m-pending');
        return () => {};
      }
      // El primer scan llega después del primer render: lo que ya se ve no se vuelve a ocultar.
      const late = scanCount++ === 0 && !transition;

      const units: Unit[] = [];
      const restore: Array<() => void> = [];
      let disposed = false;
      let ctx!: gsap.Context;

      // Los callbacks de ScrollTrigger pueden dispararse durante su creación: se difiere
      // todo trabajo de animación a un frame posterior, ya dentro del contexto.
      const later = (fn: () => void) => {
        requestAnimationFrame(() => {
          if (!disposed) ctx.add(fn);
        });
      };

      const watch = (el: Element, play: () => void, start = 'top 90%'): Unit => {
        let fired = false;
        let st: ScrollTrigger | undefined;
        const go = () => {
          if (fired) return;
          fired = true;
          st?.kill();
          later(play);
        };
        st = ScrollTrigger.create({
          trigger: el,
          start,
          end: 'bottom top',
          onEnter: go,
          onLeave: go,
          onEnterBack: go,
        });
        if (fired) st.kill();
        const unit = { el, started: () => fired, play: go };
        units.push(unit);
        return unit;
      };

      // Cola de revelados: lo que entra en el mismo frame se escalona.
      const queue: HTMLElement[] = [];
      let queueRaf = 0;
      const enqueue = (el: HTMLElement) => {
        queue.push(el);
        if (queueRaf) return;
        queueRaf = requestAnimationFrame(() => {
          queueRaf = 0;
          if (disposed) return;
          const batch = queue.splice(0);
          ctx.add(() => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              clearProps: 'opacity,transform',
            });
          });
        });
      };

      ctx = gsap.context(() => {
        // 0. Transición de página: fundido corto con leve ascenso (≤ 600 ms).
        if (transition) {
          gsap.fromTo(
            main,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'opacity,transform',
              onComplete: scheduleRefresh,
            },
          );
        }

        // 1. Titulares: SplitText por líneas con máscara.
        main.querySelectorAll<HTMLElement>('[data-m-title]').forEach((el) => {
          const inView = el.getBoundingClientRect().top < window.innerHeight * 0.9;
          let anim: gsap.core.Tween | undefined;
          let started = inView;
          // SplitText arma el aria-label con textContent y pega las palabras separadas por <br>.
          const clone = el.cloneNode(true) as HTMLElement;
          clone.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
          const label = (clone.textContent ?? '').replace(/\s+/g, ' ').trim();
          // aria-label solo es válido en titulares; en un <p> sería una violación (aria-prohibited-attr),
          // así que ahí el texto de las líneas queda expuesto tal cual.
          const isHeading = /^H[1-6]$/.test(el.tagName);
          const split = SplitText.create(el, {
            aria: isHeading ? 'auto' : 'none',
            type: 'lines',
            mask: 'lines',
            linesClass: 'm-line',
            autoSplit: true,
            onSplit(self) {
              if (isHeading) el.setAttribute('aria-label', label);
              self.masks.forEach((m) => {
                const mask = m as HTMLElement;
                mask.style.paddingBlock = MASK_PAD;
                mask.style.marginBlock = `-${MASK_PAD}`;
              });
              anim = gsap.from(self.lines, {
                yPercent: 120,
                duration: 1.05,
                ease: 'expo.out',
                stagger: 0.09,
                delay: inView ? (transition ? 0.2 : 0.1) : 0,
                scrollTrigger: inView ? undefined : { trigger: el, start: 'top 88%', once: true },
                onStart: () => {
                  started = true;
                },
                onComplete: () => {
                  // En reposo no queda ninguna máscara recortando.
                  self.masks.forEach((m) => {
                    (m as HTMLElement).style.overflow = 'visible';
                  });
                },
              });
              return anim;
            },
          });
          splits.add(split);
          units.push({
            el,
            started: () => started,
            play: () => {
              started = true;
              anim?.scrollTrigger?.kill();
              anim?.play();
            },
          });
        });

        // 2. Imágenes: revelado por clip-path en el contenedor + escala suave; parallax opcional.
        main.querySelectorAll<HTMLImageElement>('img[data-m-img]').forEach((img) => {
          const wrap = img.parentElement;
          if (!wrap) return;
          const parallax = img.hasAttribute('data-m-parallax');
          const base = parallax ? PARALLAX_SCALE : 1;
          if (late && wrap.getBoundingClientRect().top < window.innerHeight) {
            // Ya está pintada (probablemente es el LCP): sin clip-path, solo escala suave si hay parallax.
            if (parallax) gsap.fromTo(img, { '--m-sc': 1 }, { '--m-sc': base, duration: 0.9, ease: 'power2.out' });
          } else {
            gsap.set(wrap, { clipPath: 'inset(0 0 100% 0)' });
            gsap.set(img, { '--m-sc': base + 0.2 });
            watch(
              wrap,
              () => {
                gsap
                  .timeline()
                  .to(wrap, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' }, 0)
                  .to(img, { '--m-sc': base, duration: 1.4, ease: 'power3.out' }, 0);
              },
              'top 92%',
            );
          }
          if (parallax) {
            gsap.set(img, { '--m-py': '-4%' });
            gsap.to(img, {
              '--m-py': '4%',
              ease: 'none',
              scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          }
        });

        // 3. Revelado de bloques.
        const reveals = Array.from(main.querySelectorAll<HTMLElement>('[data-m-reveal]'));
        gsap.set(reveals, { opacity: 0, y: 28 });
        reveals.forEach((el) => watch(el, () => enqueue(el)));

        // 4. Contadores (formato de miles es-AR).
        const fmt = new Intl.NumberFormat('es-AR');
        main.querySelectorAll<HTMLElement>('[data-m-count]').forEach((el) => {
          const target = Number(el.dataset.mCount);
          const node = el.firstChild;
          if (!Number.isFinite(target) || !node) return;
          const original = node.nodeValue;
          node.nodeValue = fmt.format(0);
          restore.push(() => {
            node.nodeValue = original;
          });
          const state = { v: 0 };
          watch(el, () => {
            gsap.to(state, {
              v: target,
              duration: 1.8,
              ease: 'power2.out',
              onUpdate: () => {
                node.nodeValue = fmt.format(Math.round(state.v));
              },
              onComplete: () => {
                node.nodeValue = fmt.format(target);
              },
            });
          });
        });
      }, main);

      // Red de seguridad: lo que ya está a la vista y no arrancó, arranca.
      const safety = window.setInterval(() => {
        const pending = units.filter((u) => !u.started());
        if (pending.length === 0) {
          window.clearInterval(safety);
          return;
        }
        pending.forEach((u) => {
          if (u.el.getBoundingClientRect().top < window.innerHeight * 0.98) u.play();
        });
      }, 1000);

      // Los estados iniciales ya están aplicados: se suelta el guard anti-parpadeo.
      root.classList.remove('m-pending');

      return () => {
        disposed = true;
        window.clearInterval(safety);
        cancelAnimationFrame(queueRaf);
        splits.forEach((s) => s.revert());
        splits.clear();
        ctx.revert();
        restore.forEach((fn) => fn());
      };
    },

    onLangChange() {
      // Los titulares se remontan por `key={lang}`: los splits del DOM viejo ya no sirven.
      splits.forEach((s) => {
        if (s.elements.some((el) => !el.isConnected)) {
          s.revert();
          splits.delete(s);
        }
      });
      scheduleRefresh();
    },

    setLocked(locked) {
      if (locked) lenis.stop();
      else lenis.start();
    },
    stats() {
      return { triggers: ScrollTrigger.getAll().length, splits: splits.size, lenis: true, scrolling: !!lenis.isScrolling };
    },

    destroy() {
      window.clearTimeout(refreshTimer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    },
  };
}
