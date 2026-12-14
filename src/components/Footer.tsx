import { Link, useLocation } from 'react-router-dom';
import { Language, UI_COPY } from '../data/volumenData';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const location = useLocation();
  const isStudio = location.pathname === '/estudio';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-md md:px-page-x pt-xl pb-lg flex flex-wrap items-center justify-between gap-md">
        <div className="flex flex-col gap-xs">
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {UI_COPY.footer.copyright[lang]}
          </span>
          <span className="font-label text-label-sm uppercase text-amber">
            {UI_COPY.footer.disclaimer}
          </span>
        </div>

        <nav aria-label="Navegación de pie de página" className="flex flex-wrap items-center gap-lg">
          <Link
            to="/"
            state={{ scrollTo: 'obras' }}
            className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap"
          >
            {UI_COPY.nav.works[lang]}
          </Link>
          <Link
            to="/estudio"
            className={`font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
              isStudio
                ? 'text-amber'
                : 'text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber'
            }`}
          >
            {UI_COPY.nav.studio[lang]}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: 'proceso' }}
            className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap"
          >
            {UI_COPY.nav.process[lang]}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: 'faq' }}
            className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap"
          >
            {UI_COPY.nav.faq[lang]}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: 'contacto' }}
            className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap"
          >
            {UI_COPY.nav.contact[lang]}
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="font-label text-label-sm uppercase text-amber hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            {UI_COPY.footer.backToTop[lang]}
          </button>
        </nav>
      </div>

      {/* Large Outlined Wordmark Cropped Only at Bottom Edge (Fits 100% Grid Width) */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-7xl px-md md:px-page-x pt-md overflow-hidden select-none text-light-on-surface dark:text-dark-on-surface"
      >
        <svg viewBox="0 0 1200 112" className="w-full h-auto block translate-y-3" role="img" aria-label="VOLUMEN">
          <text
            x="600"
            y="102"
            textAnchor="middle"
            textLength="1180"
            lengthAdjust="spacing"
            fontFamily="Syne, sans-serif"
            fontWeight="800"
            fontSize="118"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            VOLUMEN
          </text>
        </svg>
      </div>
    </footer>
  );
}
