import { Link } from 'react-router-dom';
import { CASE_STUDIES, Language, SELECTED_WORK_SLUGS, UI_COPY } from '../data/volumenData';

interface NotFoundViewProps {
  lang: Language;
}

export function NotFoundView({ lang }: NotFoundViewProps) {
  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-4xl">
        <div className="flex items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.notFound.kicker[lang]}
            </span>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            HTTP 404
          </span>
        </div>

        <div className="border-t border-b border-light-outline-strong dark:border-dark-outline-strong py-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
          <div className="lg:col-span-5 min-w-0">
            <span className="font-display font-extrabold metric-giant text-amber tabular-nums block whitespace-nowrap">
              404
            </span>
          </div>
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-lg">
            <h1 key={lang} data-m-title className="title-fit-mobile font-display text-display-lg-mobile md:text-headline-lg uppercase text-light-on-surface dark:text-dark-on-surface text-balance">
              {UI_COPY.notFound.title[lang]}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
              {UI_COPY.notFound.description[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-md pt-sm">
              <Link
                to="/"
                data-m-magnetic
                className="inline-flex items-center gap-sm bg-amber text-on-amber px-lg py-sm border border-amber font-label text-label-md uppercase transition-colors duration-state-change hover:bg-light-on-surface hover:text-light-surface dark:hover:bg-bone dark:hover:text-graphite"
              >
                {UI_COPY.notFound.backHome[lang]}
              </Link>
              <Link
                to="/estudio"
                data-m-magnetic
                className="inline-flex items-center gap-sm bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface px-lg py-sm border border-light-outline-strong dark:border-dark-outline-strong font-label text-label-md uppercase transition-colors duration-state-change hover:border-amber hover:text-amber"
              >
                {UI_COPY.notFound.viewStudio[lang]}
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-2xl">
          <span className="block font-label text-label-sm uppercase text-amber mb-md">
            {UI_COPY.sections.works[lang]}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
            {SELECTED_WORK_SLUGS.map((slug) => {
              const work = CASE_STUDIES[slug];
              return (
                <Link
                  key={slug}
                  to={`/obras/${slug}`}
                  data-m-reveal
                  data-cursor={UI_COPY.sections.view[lang]}
                  className="border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface p-md flex items-center justify-between gap-sm hover:border-amber transition-colors duration-state-change group"
                >
                  <div>
                    <span className="block font-label text-label-sm text-amber tabular-nums">
                      {work.indexLabel}
                    </span>
                    <span className="font-headline font-bold text-title-md uppercase text-light-on-surface dark:text-dark-on-surface group-hover:text-amber transition-colors duration-state-change">
                      {work.title[lang]}
                    </span>
                  </div>
                  <span className="font-label text-label-md text-amber" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
