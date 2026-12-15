import { Link } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { AWARDS, CASE_STUDIES, Language, TEAM_MEMBERS, UI_COPY } from '../data/volumenData';

interface StudioViewProps {
  lang: Language;
}

export function StudioView({ lang }: StudioViewProps) {
  const findProjectSlugByTitle = (projectEs: string): string | null => {
    const match = Object.values(CASE_STUDIES).find(
      (p) => p.title.es.toUpperCase() === projectEs.toUpperCase()
    );
    return match ? match.slug : null;
  };

  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
      {/* STUDIO HERO + STORY */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x pt-2xl pb-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.studioPage.kicker[lang]}
            </span>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.studioPage.region[lang]}
          </span>
        </div>

        <h1 key={lang} data-m-title className="title-fit [--fit:13] font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface dark:text-dark-on-surface mb-2xl text-balance">
          {UI_COPY.studioPage.titleLine1[lang]}
          <br />
          {UI_COPY.studioPage.titleLine2[lang]}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl border-t border-light-outline-strong dark:border-dark-outline-strong pt-2xl">
          <div className="lg:col-span-4">
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.studioPage.storyLabel[lang]}
            </span>
          </div>
          <div data-m-reveal
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-xl">
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
              {UI_COPY.studioPage.storyLeft[lang]}
            </p>
            <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              {UI_COPY.studioPage.storyRight[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* TEAM GRID (4 PEOPLE IN GRAYSCALE) */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center justify-between gap-md mb-2xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.studioPage.teamTitle[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.studioPage.teamMeta[lang]}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.number}
              data-m-reveal
              className="border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface p-md flex flex-col gap-md"
            >
              <div className="aspect-[3/4] overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
                <ArchitecturalImage
                  src={member.image}
                  alt={member.alt}
                  className="w-full h-full object-cover grayscale"
                  fallbackLabel={member.name}
                />
              </div>
              <div className="flex flex-col gap-xs pt-sm border-t border-light-outline dark:border-dark-outline">
                <span className="font-label text-label-sm text-amber tabular-nums">
                  {member.number}
                </span>
                <h3 className="font-headline font-bold text-title-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {member.name}
                </h3>
                <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {member.role[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PUBLICACIONES Y PREMIOS */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-3xl">
        <div className="flex items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.studioPage.awardsTitle[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.studioPage.awardsMeta[lang]}
          </span>
        </div>

        <div className="border-t border-light-outline-strong dark:border-dark-outline-strong">
          {AWARDS.map((award) => {
            const targetSlug = findProjectSlugByTitle(award.project.es);
            return (
              <div
                key={`${award.year}-${award.title.es}`}
                data-m-reveal
                className="grid grid-cols-1 md:grid-cols-12 gap-md py-lg border-b border-light-outline-strong dark:border-dark-outline-strong items-center"
              >
                <span className="md:col-span-2 font-label text-label-md text-amber tabular-nums">
                  {award.year}
                </span>
                <span className="md:col-span-5 font-headline font-bold text-title-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {award.title[lang]}
                </span>
                {targetSlug ? (
                  <Link
                    to={`/obras/${targetSlug}`}
                    className="md:col-span-3 text-left font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-amber transition-colors duration-state-change"
                  >
                    {award.project[lang]} ↗
                  </Link>
                ) : (
                  <span className="md:col-span-3 font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {award.project[lang]}
                  </span>
                )}
                <span
                  className={`md:col-span-2 font-label text-label-sm uppercase md:text-right ${
                    award.kind.es === 'PREMIO'
                      ? 'text-amber'
                      : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
                  }`}
                >
                  {award.kind[lang]}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
