import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import type { Language } from '../data/volumenData';
import type { Engine } from './engine';
import { scrollToId, scrollToTop, setActiveEngine } from './scroll';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const FINE_POINTER = '(hover: hover) and (pointer: fine)';

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

interface RouteState {
  scrollTo?: string;
}

interface MotionDebug {
  triggers: number;
  splits: number;
  lenis: boolean;
  reducedMotion: boolean;
  /** true mientras Lenis desplaza (scroll programático o inercia). */
  scrolling: boolean;
  /** Cantidad de scrolls a sección disparados por navegación (para que los tests esperen a que ocurran). */
  navScrolls: number;
}

/**
 * Único punto de conexión entre React y el motor de movimiento. No renderiza nada:
 *  - crea/destruye el motor (sin motor con prefers-reduced-motion),
 *  - escanea la vista en cada cambio de ruta y limpia al salir,
 *  - resuelve el scroll de cada navegación (arriba instantáneo, o a una sección),
 *  - carga el módulo de puntero solo con mouse.
 */
export function MotionController({ lang }: { lang: Language }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const reduced = useMediaQuery(REDUCED_MOTION);
  const finePointer = useMediaQuery(FINE_POINTER);

  const engineRef = useRef<Engine | null>(null);
  const [engineReady, setEngineReady] = useState(false);
  const lastPath = useRef(location.pathname);
  const routeChanged = useRef(false);

  // 0. El scroll de cada ruta lo decide este módulo (siempre arriba, o a una sección):
  //    se desactiva la restauración del navegador para que no compita con él al usar Atrás.
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  // 1. Ciclo de vida del motor. GSAP/ScrollTrigger/SplitText/Lenis se cargan de forma diferida
  //    (chunk aparte, después del primer render) y nunca con prefers-reduced-motion.
  useEffect(() => {
    if (reduced) {
      document.documentElement.classList.remove('m-pending');
      return;
    }
    let cancelled = false;
    let engine: Engine | null = null;
    void import('./engine')
      .then((m) => {
        if (cancelled) return;
        engine = m.createEngine();
        engineRef.current = engine;
        setActiveEngine(engine);
        setEngineReady(true);
      })
      .catch(() => {
        // Si el chunk no carga, el sitio queda completo y sin movimiento.
        document.documentElement.classList.remove('m-pending');
      });
    return () => {
      cancelled = true;
      engine?.destroy();
      engineRef.current = null;
      setActiveEngine(null);
      setEngineReady(false);
    };
  }, [reduced]);

  const navScrolls = useRef(0);

  // 2. Scroll de cada navegación.
  useLayoutEffect(() => {
    const changed = lastPath.current !== location.pathname;
    lastPath.current = location.pathname;
    if (changed) routeChanged.current = true;

    const target = (location.state as RouteState | null)?.scrollTo;
    if (navigationType === 'POP' || !target) {
      scrollToTop({ immediate: true });
      return;
    }
    if (changed) scrollToTop({ immediate: true });
    // Si cambió la ruta se espera a que termine la transición de página.
    const timer = window.setTimeout(() => {
      scrollToId(target);
      navScrolls.current += 1;
    }, changed ? 450 : 50);
    return () => window.clearTimeout(timer);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  // 3. Escaneo de la vista (solo al cambiar de ruta o al activar/desactivar el motor).
  useLayoutEffect(() => {
    const engine = engineRef.current;
    const transition = routeChanged.current;
    routeChanged.current = false;
    if (!engine) return;
    return engine.scan({ transition });
  }, [location.pathname, reduced, engineReady]);

  // 4. Cambio de idioma: no se re-escanea (evita duplicar animaciones), solo se limpian splits huérfanos.
  const firstLang = useRef(true);
  useEffect(() => {
    if (firstLang.current) {
      firstLang.current = false;
      return;
    }
    engineRef.current?.onLangChange();
  }, [lang]);

  // 5. Cursor personalizado y magnético: solo puntero fino y sin reduced-motion.
  useEffect(() => {
    if (reduced || !finePointer) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import('./pointer').then((m) => {
      if (!cancelled) dispose = m.initPointer();
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reduced, finePointer]);

  // 6. ?debug-motion expone el estado en window.__motion.
  useEffect(() => {
    const enabled = window.location.search.includes('debug-motion') || window.location.hash.includes('debug-motion');
    if (!enabled) return;
    const w = window as unknown as { __motion?: MotionDebug };
    Object.defineProperty(w, '__motion', {
      configurable: true,
      get: (): MotionDebug => {
        const stats = engineRef.current?.stats();
        return {
          triggers: stats?.triggers ?? 0,
          splits: stats?.splits ?? 0,
          lenis: stats?.lenis ?? false,
          reducedMotion: reduced,
          scrolling: stats?.scrolling ?? false,
          navScrolls: navScrolls.current,
        };
      },
    });
    return () => {
      delete w.__motion;
    };
  }, [reduced]);

  return null;
}
