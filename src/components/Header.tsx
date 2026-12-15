import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Language, UI_COPY } from '../data/volumenData';
import { useModal } from '../lib/useModal';

// Íconos propios (SVG en línea): evitan cargar la fuente Material Symbols desde Google.
function Icon({ name }: { name: 'light_mode' | 'dark_mode' | 'menu' }) {
  const common = { width: '1em', height: '1em', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, focusable: false, className: 'inline-block align-middle shrink-0' };
  if (name === 'menu') return (<svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
  if (name === 'dark_mode') return (<svg {...common}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>);
  return (<svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
}

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

function formatBuenosAiresClock(): string {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
    return `BUENOS AIRES ${parts} ART (UTC-3)`;
  } catch {
    return 'BUENOS AIRES 17:55 ART (UTC-3)';
  }
}

export function Header({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const location = useLocation();
  const [clockText, setClockText] = useState<string>(() => formatBuenosAiresClock());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isStudio = location.pathname === '/estudio';
  const isWork = location.pathname.startsWith('/obras/');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockText(formatBuenosAiresClock());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.key]);

  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  useModal(mobileMenuOpen, closeMenu, menuRef);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-light-surface dark:bg-dark-surface border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="mx-auto max-w-7xl px-md md:px-page-x py-md flex items-center justify-between gap-md">
          {/* Brand + Live Buenos Aires Clock Chip */}
          <div className="flex items-center gap-lg">
            <Link
              to="/"
              className="inline-flex items-center gap-sm font-display text-title-md uppercase tracking-tight text-light-on-surface dark:text-dark-on-surface hover:text-amber transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="inline-block w-3 h-3 border-2 border-amber" aria-hidden="true" />
              <span>VOLUMEN</span>
            </Link>

            <div className="hidden xl:inline-flex items-center gap-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-strong dark:border-dark-outline-strong px-sm py-xs">
              <span className="w-2 h-2 rounded-full bg-status-active inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
                {clockText}
              </span>
            </div>
          </div>

          {/* Desktop Mono Navigation */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-lg">
            <Link
              to="/"
              state={{ scrollTo: 'obras' }}
              className={`font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                isWork
                  ? 'text-amber'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber'
              }`}
            >
              {UI_COPY.nav.works[lang]}
            </Link>
            <Link
              to="/estudio"
              className={`font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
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
              className="font-label text-label-md uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.process[lang]}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: 'faq' }}
              className="font-label text-label-md uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.faq[lang]}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: 'contacto' }}
              className="font-label text-label-md uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.contact[lang]}
            </Link>
          </nav>

          {/* Controls: Language Toggle, Theme Toggle, Primary Amber CTA / Mobile Menu */}
          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Cambiar idioma ES/EN"
              className="hidden sm:inline-flex items-center gap-xs bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface px-sm py-sm border border-light-outline-strong dark:border-dark-outline-strong font-label text-label-md uppercase transition-colors duration-state-change hover:border-amber hover:text-amber whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className={lang === 'es' ? 'text-amber' : ''}>ES</span>
              <span className="text-light-on-surface-muted dark:text-dark-on-surface-muted">/</span>
              <span className={lang === 'en' ? 'text-amber' : ''}>EN</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex items-center justify-center bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface p-sm border border-light-outline-strong dark:border-dark-outline-strong transition-colors duration-state-change hover:border-amber hover:text-amber min-w-11 min-h-11 lg:min-w-0 lg:min-h-0 cursor-pointer"
            >
              <span className="text-body-lg inline-flex" aria-hidden="true">
                <Icon name={isDark ? 'light_mode' : 'dark_mode'} />
              </span>
            </button>

            <Link
              to="/"
              state={{ scrollTo: 'contacto' }}
              data-m-magnetic
              className="hidden lg:inline-flex items-center gap-sm bg-amber text-on-amber px-md py-sm border border-amber font-label text-label-md uppercase transition-colors duration-state-change hover:bg-light-on-surface hover:text-light-surface dark:hover:bg-bone dark:hover:text-graphite hover:border-light-on-surface dark:hover:border-bone whitespace-nowrap shrink-0"
            >
              <span>{UI_COPY.nav.startProject[lang]}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden inline-flex items-center gap-xs bg-amber text-on-amber px-md py-sm border border-amber font-label text-label-md uppercase min-h-11 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="text-body-lg inline-flex" aria-hidden="true">
                <Icon name="menu" />
              </span>
              <span>{UI_COPY.nav.menu[lang]}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          aria-label="Menú móvil"
          className="fixed inset-0 z-50 bg-light-surface dark:bg-dark-surface flex flex-col justify-between p-md overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between border-b border-light-outline-strong dark:border-dark-outline-strong pb-md mb-lg">
              <div className="inline-flex items-center gap-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-strong dark:border-dark-outline-strong px-sm py-xs">
                <span className="w-2 h-2 rounded-full bg-status-active inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tabular-nums">{clockText}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex items-center gap-xs border border-light-outline-strong dark:border-dark-outline-strong px-md py-sm font-label text-label-md uppercase text-amber min-h-11 cursor-pointer"
              >
                <span>{UI_COPY.nav.closeMenu[lang]}</span>
              </button>
            </div>

            <nav aria-label="Menú móvil" className="flex flex-col border-t border-light-outline-strong dark:border-dark-outline-strong">
              <Link
                to="/"
                state={{ scrollTo: 'obras' }}
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.works[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">01</span>
              </Link>
              <Link
                to="/estudio"
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.studio[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">02</span>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: 'capacidades' }}
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.capabilities[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">03</span>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: 'proceso' }}
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.process[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">04</span>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: 'faq' }}
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.faq[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">05</span>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: 'contacto' }}
                onClick={() => setMobileMenuOpen(false)}
                className="py-lg border-b border-light-outline-strong dark:border-dark-outline-strong flex items-center justify-between font-display text-headline-lg-mobile uppercase hover:text-amber"
              >
                <span>{UI_COPY.nav.contact[lang]}</span>
                <span className="font-label text-label-md text-amber tabular-nums">06</span>
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-md pt-xl">
            <div className="flex items-center justify-between gap-md">
              <button
                type="button"
                onClick={onToggleLang}
                className="border border-light-outline-strong dark:border-dark-outline-strong px-md py-sm font-label text-label-md uppercase min-h-11 cursor-pointer"
              >
                <span className={lang === 'es' ? 'text-amber' : ''}>ES</span> /{' '}
                <span className={lang === 'en' ? 'text-amber' : ''}>EN</span>
              </button>
              <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                34°36&apos;S 58°22&apos;W
              </span>
            </div>
            <Link
              to="/"
              state={{ scrollTo: 'contacto' }}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center bg-amber text-on-amber px-md py-md border border-amber font-label text-label-md uppercase min-h-12"
            >
              {UI_COPY.nav.startProject[lang]}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
