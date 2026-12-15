import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { CASE_STUDIES, GalleryItem, Language, UI_COPY } from '../data/volumenData';
import { NotFoundView } from './NotFoundView';

interface CaseStudyViewProps {
  lang: Language;
}

export function CaseStudyView({ lang }: CaseStudyViewProps) {
  const { slug } = useParams<{ slug: string }>();
  // hasOwn: evita que /obras/constructor resuelva a una propiedad del prototipo.
  const project = slug && Object.hasOwn(CASE_STUDIES, slug) ? CASE_STUDIES[slug] : undefined;
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    setLightboxItem(null);
  }, [slug]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  if (!project) {
    return <NotFoundView lang={lang} />;
  }

  const nextProject = CASE_STUDIES[project.nextSlug] || CASE_STUDIES['pabellon-ribera'];

  return (
    <main key={slug} id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
      {/* CASE STUDY HERO */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x pt-2xl pb-2xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center justify-between gap-md mb-lg">
          <Link
            to="/"
            state={{ scrollTo: 'obras' }}
            className="font-label text-label-md uppercase text-amber hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            {UI_COPY.caseStudy.backToWorks[lang]}
          </Link>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.caseStudy.casePrefix[lang]} {project.indexLabel}
          </span>
        </div>

        <h1 key={lang} data-m-title className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface dark:text-dark-on-surface mb-xl text-balance">
          {project.title[lang]}
        </h1>

        <figure className="border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface-container dark:bg-dark-surface-container">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <ArchitecturalImage
              src={project.heroImage}
              parallax
              alt={project.heroAlt}
              className="w-full h-full object-cover"
              fallbackLabel={project.title[lang]}
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-md px-md py-sm border-t border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface">
            <span className="font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {project.heroCaption[lang]}
            </span>
            <span className="font-label text-label-sm uppercase text-amber tabular-nums">
              {project.areaLabel}
            </span>
          </figcaption>
        </figure>
      </section>

      {/* TECHNICAL SHEET IN MONO */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-2xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center gap-md mb-lg">
          <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          <h2 className="font-label text-label-md uppercase text-amber">
            {UI_COPY.caseStudy.techSheet[lang]}
          </h2>
        </div>

        <div data-m-reveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-light-outline-strong dark:border-dark-outline-strong">
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.client[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface">
              {project.client[lang]}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.location[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface">
              {project.fullLocation[lang]}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.surface[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {project.surface[lang]}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.year[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {project.year}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.program[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface">
              {project.program[lang]}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs sm:col-span-2">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.materials[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface">
              {project.materials[lang]}
            </span>
          </div>
          <div className="p-lg border-r border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-xs">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.caseStudy.status[lang]}
            </span>
            <span className="font-label text-label-md uppercase text-amber">
              {project.status[lang]}
            </span>
          </div>
        </div>
      </section>

      {/* 2-COLUMN PROJECT NARRATIVE */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center gap-md mb-xl">
          <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          <h2 className="font-label text-label-md uppercase text-amber">
            {UI_COPY.caseStudy.narrative[lang]}
          </h2>
        </div>

        <div data-m-reveal
          className="grid grid-cols-1 md:grid-cols-2 gap-2xl">
          <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
            {project.narrativeLeft[lang]}
          </p>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
            {project.narrativeRight[lang]}
          </p>
        </div>
      </section>

      {/* ASYMMETRIC PHOTO GALLERY */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.caseStudy.gallery[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {String(project.gallery.length).padStart(2, '0')} {UI_COPY.caseStudy.plates[lang]}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {project.gallery.map((item, idx) => (
            <figure
              key={`${project.slug}-gal-${idx}`}
              data-m-reveal
              className={`${item.spanClass} border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface-container dark:bg-dark-surface-container flex flex-col justify-between`}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative w-full ${item.aspectClass} overflow-hidden text-left cursor-pointer`}
                aria-label={`Ampliar imagen: ${item.alt}`}
              >
                <ArchitecturalImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-image-reveal group-hover:scale-[1.03]"
                  fallbackLabel={item.caption[lang]}
                />
              </button>
              <figcaption className="px-md py-sm border-t border-light-outline-strong dark:border-dark-outline-strong font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {item.caption[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* BLUEPRINT PLAN / SECTION DRAWING */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.caseStudy.planimetry[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.caseStudy.scale[lang]}
          </span>
        </div>

        <div data-m-reveal
          className="border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface-container dark:bg-dark-surface-container p-md md:p-xl">
          <svg
            viewBox="0 0 1120 420"
            className="w-full h-auto text-light-on-surface dark:text-dark-on-surface"
            role="img"
            aria-label={`Plano de planta y corte arquitectónico de ${project.title.es}`}
          >
            {/* Structural Grid Axes */}
            <g stroke="#494741" strokeWidth="1" strokeDasharray="4 4">
              <line x1="80" y1="20" x2="80" y2="390" />
              <line x1="360" y1="20" x2="360" y2="390" />
              <line x1="640" y1="20" x2="640" y2="390" />
              <line x1="920" y1="20" x2="920" y2="390" />
              <line x1="40" y1="80" x2="1080" y2="80" />
              <line x1="40" y1="220" x2="1080" y2="220" />
              <line x1="40" y1="340" x2="1080" y2="340" />
            </g>
            {/* Axis Labels */}
            <g fill="#FFB020" fontFamily="JetBrains Mono, monospace" fontSize="11">
              <text x="76" y="14">A</text>
              <text x="356" y="14">B</text>
              <text x="636" y="14">C</text>
              <text x="916" y="14">D</text>
              <text x="16" y="84">01</text>
              <text x="16" y="224">02</text>
              <text x="16" y="344">03</text>
            </g>
            {/* Floor Plan Outline */}
            <rect x="80" y="80" width="840" height="140" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="640" y="120" width="280" height="100" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="360" y1="80" x2="360" y2="220" stroke="currentColor" strokeWidth="1.5" />
            <line x1="500" y1="80" x2="500" y2="160" stroke="#FFB020" strokeWidth="1.5" />
            {/* Longitudinal Section */}
            <line x1="40" y1="340" x2="1080" y2="340" stroke="#FFB020" strokeWidth="1.5" />
            <rect x="140" y="260" width="720" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="200" y1="320" x2="200" y2="380" stroke="currentColor" strokeWidth="3" />
            <line x1="500" y1="320" x2="500" y2="380" stroke="currentColor" strokeWidth="3" />
            <line x1="800" y1="320" x2="800" y2="380" stroke="currentColor" strokeWidth="3" />
            {/* Room & Section Callouts */}
            <g fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="11">
              <text x="100" y="110">{project.blueprintCallouts.planLabels[0]}</text>
              <text x="380" y="110">{project.blueprintCallouts.planLabels[1]}</text>
              <text x="660" y="150">{project.blueprintCallouts.planLabels[2]}</text>
              <text x="155" y="295">{project.blueprintCallouts.sectionLabel[lang]}</text>
            </g>
          </svg>
        </div>
      </section>

      {/* PULL QUOTE IN AMBER */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-4xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <blockquote className="max-w-5xl">
          <p key={lang} data-m-title className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-amber text-balance">
            {project.quote[lang]}
          </p>
          <footer className="mt-lg font-label text-label-md uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {project.quoteAuthor[lang]}
          </footer>
        </blockquote>
      </section>

      {/* NEXT PROJECT LINK */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl">
        <div className="flex flex-wrap items-center justify-between gap-lg">
          <div>
            <span className="block font-label text-label-sm uppercase text-amber mb-xs">
              {UI_COPY.caseStudy.nextProject[lang]}
            </span>
            <h2 key={lang} data-m-title className="font-display text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface dark:text-dark-on-surface">
              {nextProject.title[lang]}
            </h2>
          </div>
          <Link
            to={`/obras/${nextProject.slug}`}
            data-m-magnetic
            className="inline-flex items-center gap-sm bg-amber text-on-amber px-lg py-md border border-amber font-label text-label-md uppercase transition-colors duration-state-change hover:bg-light-on-surface hover:text-light-surface dark:hover:bg-bone dark:hover:text-graphite"
          >
            <span>{UI_COPY.caseStudy.nextProjectBtn[lang]}</span>
          </Link>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption[lang]}
          data-lenis-prevent
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-graphite/95 flex flex-col justify-between p-md md:p-xl"
        >
          <div
            className="flex items-center justify-between gap-md border-b border-dark-outline-strong pb-md"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-label text-label-sm uppercase text-bone">
              {lightboxItem.caption[lang]}
            </span>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="border border-dark-outline-strong px-md py-xs font-label text-label-md uppercase text-amber hover:border-amber cursor-pointer"
            >
              {UI_COPY.nav.closeMenu[lang]}
            </button>
          </div>
          <div
            className="flex-1 flex items-center justify-center py-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] max-w-full object-contain border border-dark-outline-strong"
            />
          </div>
        </div>
      )}
    </main>
  );
}
