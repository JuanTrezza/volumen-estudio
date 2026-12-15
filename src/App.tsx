import { useEffect, useState } from 'react';
import {
  HashRouter,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { BlueprintGridOverlay } from './components/BlueprintGridOverlay';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Language, UI_COPY } from './data/volumenData';
import { CaseStudyView } from './views/CaseStudyView';
import { HomeView } from './views/HomeView';
import { NotFoundView } from './views/NotFoundView';
import { StudioView } from './views/StudioView';

interface RouteLocationState {
  scrollTo?: string;
}

function ScrollManager() {
  const { pathname, state, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const scrollTarget = (state as RouteLocationState | null)?.scrollTo;

    if (navigationType === 'POP' || !scrollTarget) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(scrollTarget);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    }, 50);

    return () => window.clearTimeout(timer);
  }, [pathname, state, key, navigationType]);

  return null;
}

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSkipToMain = () => {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus();
      mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollManager />
      <div className="relative min-h-screen w-full overflow-x-hidden bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
        {/* Accessible Skip-Link Button (safe with HashRouter) */}
        <button
          type="button"
          onClick={handleSkipToMain}
          className="sr-only focus:not-sr-only focus:fixed focus:top-md focus:left-md focus:z-[100] focus:px-md focus:py-sm bg-amber text-on-amber border-2 border-light-on-surface dark:border-bone px-md py-sm font-label text-label-md uppercase cursor-pointer"
        >
          {UI_COPY.skipLink[lang]}
        </button>

        <BlueprintGridOverlay />

        <Header
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <Routes>
          <Route path="/" element={<HomeView lang={lang} />} />
          <Route path="/estudio" element={<StudioView lang={lang} />} />
          <Route path="/obras/:slug" element={<CaseStudyView lang={lang} />} />
          <Route path="*" element={<NotFoundView lang={lang} />} />
        </Routes>

        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
}
