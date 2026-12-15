import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import {
  CAPABILITIES,
  CASE_STUDIES,
  FAQS,
  HERO_PROJECT_SLUG,
  Language,
  PROCESS_PHASES,
  SELECTED_WORK_SLUGS,
  STUDIO_NODES,
  UI_COPY,
} from '../data/volumenData';

interface HomeViewProps {
  lang: Language;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function createReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `VOL-2026-${suffix}`;
}

export function HomeView({ lang }: HomeViewProps) {
  const heroProject = CASE_STUDIES[HERO_PROJECT_SLUG];
  const [openCapabilities, setOpenCapabilities] = useState<Record<string, boolean>>({
    '01': true,
  });
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({});

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const toggleCapability = (num: string) => {
    setOpenCapabilities((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const toggleFaq = (num: string) => {
    setOpenFaqs((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = UI_COPY.sections.formErrorName[lang];
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = UI_COPY.sections.formErrorEmail[lang];
    }
    if (message.trim().length < 10) {
      nextErrors.message = UI_COPY.sections.formErrorMsg[lang];
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReferenceCode(null);
      return;
    }

    // Validación estrictamente local: no se ejecuta ninguna solicitud de red.
    setErrors({});
    setReferenceCode(createReferenceCode());
    setName('');
    setEmail('');
    setMessage('');
  };

  const marqueeProjects = SELECTED_WORK_SLUGS.map((slug) => CASE_STUDIES[slug]);

  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
      {/* SECTION 1: HERO */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x pt-2xl pb-3xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        {/* Registration Crosses Row */}
        <div className="flex items-center justify-between mb-xl text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tabular-nums">
              {UI_COPY.hero.monograph[lang]}
            </span>
          </div>
          <div className="flex items-center gap-md">
            <span className="font-label text-label-sm uppercase tabular-nums">
              34°36&apos;S 58°22&apos;W
            </span>
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          </div>
        </div>

        {/* Monumental Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-xl items-end">
          <div className="lg:col-span-9">
            <h1 key={lang} data-m-title className="title-fit [--fit:13.7] font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface dark:text-dark-on-surface text-balance">
              {UI_COPY.hero.titleLine1[lang]}
              <br />
              {UI_COPY.hero.titleLine2[lang]}
              <br />
              <span className="inline-block border-b-2 border-amber pb-xs">
                {UI_COPY.hero.titleLine3[lang]}
              </span>
            </h1>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-end gap-sm border-l border-light-outline-strong dark:border-dark-outline-strong pl-md">
            <span className="font-label text-label-sm uppercase text-amber">
              {UI_COPY.hero.kicker[lang]}
            </span>
            <p className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              {UI_COPY.hero.sub[lang]}
            </p>
          </div>
        </div>

        {/* Full-Bleed Architectural Photograph with Figure Caption */}
        <Link
          to={`/obras/${HERO_PROJECT_SLUG}`}
          data-cursor={UI_COPY.sections.view[lang]}
          className="group block w-full text-left border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface-container dark:bg-dark-surface-container hover:border-amber transition-colors duration-state-change"
        >
          <figure>
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <ArchitecturalImage
                src={heroProject.heroImage}
                parallax
                alt={heroProject.heroAlt}
                className="w-full h-full object-cover transition-transform duration-image-reveal group-hover:scale-[1.02]"
                fallbackLabel={heroProject.title[lang]}
              />
              <div className="m-view-badge pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-state-change absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-amber text-on-amber flex items-center justify-center font-label text-label-md uppercase">
                  {UI_COPY.sections.view[lang]}
                </span>
              </div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-md px-md py-sm border-t border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface">
              <span className="font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums group-hover:text-amber transition-colors duration-state-change">
                {heroProject.heroCaption[lang]}
              </span>
              <span className="font-label text-label-sm uppercase text-amber tabular-nums">
                {heroProject.areaLabel}
              </span>
            </figcaption>
          </figure>
        </Link>
      </section>

      {/* SECTION 2: SELECTED WORKS (6 Asymmetric Cards) */}
      <section
        id="obras"
        className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong"
      >
        <div data-m-reveal
          className="flex flex-wrap items-center justify-between gap-md mb-2xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber tabular-nums">
              {UI_COPY.sections.works[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.sections.worksArchive[lang]}
          </span>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
          {SELECTED_WORK_SLUGS.map((slug) => {
            const work = CASE_STUDIES[slug];
            return (
              <Link
                key={slug}
                to={`/obras/${slug}`}
                data-m-reveal
                data-cursor={UI_COPY.sections.view[lang]}
                className={`group ${work.cardColSpanClass || 'lg:col-span-6'} flex flex-col justify-between text-left bg-light-surface dark:bg-dark-surface border border-light-outline-strong dark:border-dark-outline-strong p-md transition-colors duration-state-change hover:border-amber`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-light-surface-container dark:bg-dark-surface-container mb-md ${
                    work.cardAspectClass || 'aspect-[16/10]'
                  }`}
                >
                  <ArchitecturalImage
                    src={work.heroImage}
                    alt={work.heroAlt}
                    className="w-full h-full object-cover transition-transform duration-image-reveal group-hover:scale-105"
                    fallbackLabel={work.title[lang]}
                  />
                  <div className="m-view-badge pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-state-change absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-amber text-on-amber flex items-center justify-center font-label text-label-md uppercase">
                      {UI_COPY.sections.view[lang]}
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-between gap-sm mb-sm">
                    <span className="font-label text-label-sm text-amber tabular-nums">
                      {work.indexLabel}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums uppercase">
                      {work.locationYear[lang]}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface mb-md group-hover:text-amber transition-colors duration-state-change">
                    {work.title[lang]}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-sm pt-sm border-t border-light-outline dark:border-dark-outline">
                    <div className="flex items-center gap-xs">
                      {work.tags.map((tag) => (
                        <span
                          key={tag.es}
                          className="font-label text-label-sm uppercase px-sm py-xs border border-light-outline-strong dark:border-dark-outline-strong text-light-on-surface-muted dark:text-dark-on-surface-muted"
                        >
                          {tag[lang]}
                        </span>
                      ))}
                    </div>
                    <span className="font-label text-label-md uppercase text-amber">
                      {UI_COPY.sections.viewCase[lang]}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SLOW MARQUEE STRIP (Outlined Project Names) */}
      <div
        aria-label="Índice de obras"
        className="w-full overflow-hidden border-b border-light-outline-strong dark:border-dark-outline-strong py-lg bg-light-surface dark:bg-dark-surface"
      >
        <div className="animate-marquee-slow items-center gap-2xl">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center gap-2xl shrink-0"
            >
              {marqueeProjects.map((project) => (
                <div key={`${dupIndex}-${project.slug}`} className="flex items-center gap-2xl">
                  <Link
                    to={`/obras/${project.slug}`}
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    className="font-display text-headline-lg-mobile md:text-headline-lg uppercase text-outline-bone hover:text-amber transition-colors duration-state-change"
                  >
                    {project.title[lang]}
                  </Link>
                  <span className="font-label text-label-md text-amber">/</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: MANIFESTO */}
      <section
        id="estudio"
        className="mx-auto max-w-7xl px-md md:px-page-x py-4xl border-b border-light-outline-strong dark:border-dark-outline-strong"
      >
        <div data-m-reveal
          className="flex flex-wrap items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.manifesto[lang]}
            </h2>
          </div>
          <Link
            to="/estudio"
            className="font-label text-label-sm uppercase text-amber hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            {lang === 'es' ? 'VER PERFIL DEL ESTUDIO ↗' : 'VIEW STUDIO PROFILE ↗'}
          </Link>
        </div>

        <p key={lang} data-m-title className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface dark:text-dark-on-surface text-balance max-w-6xl">
          {lang === 'es' ? (
            <>
              PROYECTAMOS <span className="text-amber">ESTRUCTURAS SILENCIOSAS</span> DONDE EL HORMIGÓN VISTO, LA LUZ NATURAL Y EL TERRITORIO DIALOGAN SIN ARTIFICIO. CADA OBRA ES UNA{' '}
              <span className="text-amber">PIEZA TÉCNICA</span> PENSADA PARA RESISTIR LA MODA Y{' '}
              <span className="text-amber">HABITAR EL TIEMPO</span>.
            </>
          ) : (
            <>
              WE DESIGN <span className="text-amber">SILENT STRUCTURES</span> WHERE EXPOSED CONCRETE, DAYLIGHT, AND TERRITORY CONVERSE WITHOUT ARTIFICE. EVERY WORK IS A{' '}
              <span className="text-amber">TECHNICAL ARTIFACT</span> BUILT TO OUTLAST TRENDS AND{' '}
              <span className="text-amber">INHABIT TIME</span>.
            </>
          )}
        </p>
      </section>

      {/* METRICS BAND */}
      <section className="w-full border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="mx-auto max-w-7xl px-md md:px-page-x pt-2xl pb-lg flex items-center gap-md">
          <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          <h2 className="font-label text-label-md uppercase text-amber">
            {UI_COPY.sections.metrics[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-light-outline-strong dark:border-dark-outline-strong">
          <div className="py-3xl px-md md:px-page-x border-b md:border-r border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-md">
            <span className="font-display font-extrabold metric-giant metric-fit text-light-on-surface dark:text-dark-on-surface tabular-nums" data-m-count="14">
              14
            </span>
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.metricYears[lang]}
            </span>
          </div>
          <div className="py-3xl px-md md:px-page-x border-b border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-md">
            <span className="font-display font-extrabold metric-giant metric-fit text-light-on-surface dark:text-dark-on-surface tabular-nums" data-m-count="62">
              62
            </span>
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.metricWorks[lang]}
            </span>
          </div>
          <div className="py-3xl px-md md:px-page-x border-b md:border-b-0 md:border-r border-light-outline-strong dark:border-dark-outline-strong flex flex-col gap-md">
            <span className="font-display font-extrabold metric-giant metric-fit text-light-on-surface dark:text-dark-on-surface tabular-nums" data-m-count="9">
              9
            </span>
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.metricAwards[lang]}
            </span>
          </div>
          <div className="py-3xl px-md md:px-page-x flex flex-col gap-md">
            <span className="font-display font-extrabold metric-giant metric-fit text-light-on-surface dark:text-dark-on-surface tabular-nums" data-m-count="48000">
              48.000
            </span>
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.metricArea[lang]}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 4: CAPABILITIES (4 Numbered Expandable Rows) */}
      <section
        id="capacidades"
        className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong"
      >
        <div data-m-reveal
          className="flex flex-wrap items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.capabilities[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {UI_COPY.sections.disciplines[lang]}
          </span>
        </div>

        <div data-m-reveal className="border-t border-light-outline-strong dark:border-dark-outline-strong">
          {CAPABILITIES.map((cap) => {
            const isOpen = !!openCapabilities[cap.number];
            return (
              <div
                key={cap.number}
                className="border-b border-light-outline-strong dark:border-dark-outline-strong"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleCapability(cap.number)}
                  className="w-full flex flex-wrap items-center justify-between gap-md py-lg text-left transition-colors duration-state-change hover:text-amber group cursor-pointer"
                >
                  <div className="flex items-baseline gap-lg">
                    <span className="font-label text-label-md text-amber tabular-nums">
                      {cap.number}
                    </span>
                    <span className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface group-hover:text-amber transition-colors duration-state-change">
                      {cap.title[lang]}
                    </span>
                  </div>
                  <span className="font-label text-label-md uppercase text-amber">
                    {isOpen ? UI_COPY.sections.collapse[lang] : UI_COPY.sections.expand[lang]}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-lg pl-2xl pr-xl max-w-prose">
                    <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                      {cap.description[lang]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: STUDIO NODES STRIP */}
      <section className="mx-auto max-w-7xl px-md md:px-page-x py-2xl border-b border-light-outline-strong dark:border-dark-outline-strong">
        <div className="flex items-center gap-md mb-lg">
          <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          <h2 className="font-label text-label-md uppercase text-amber">
            {UI_COPY.sections.nodes[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {STUDIO_NODES.map((node) => (
            <div
              key={node.city}
              data-m-reveal
              className="border border-light-outline-strong dark:border-dark-outline-strong bg-light-surface dark:bg-dark-surface p-md flex flex-col gap-sm"
            >
              <div className="flex items-center justify-between gap-sm">
                <span className="font-headline text-title-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {node.city}
                </span>
                <span className="inline-flex items-center gap-xs font-label text-label-sm uppercase text-amber">
                  <span
                    className="w-2 h-2 rounded-full bg-status-active inline-block"
                    aria-hidden="true"
                  />
                  {node.status[lang]}
                </span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                {node.coords[lang]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESO SECTION (Horizontal 4-Step Timeline before FAQ) */}
      <section
        id="proceso"
        className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong"
      >
        <div data-m-reveal
          className="flex flex-wrap items-center justify-between gap-md mb-2xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.process[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.sections.phases[lang]}
          </span>
        </div>

        <div className="relative">
          {/* Thin Horizontal Timeline Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-3 left-0 right-0 border-t border-light-outline-strong dark:border-dark-outline-strong"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl">
            {PROCESS_PHASES.map((phase) => (
              <div key={phase.number} data-m-reveal className="relative flex flex-col gap-md pt-xs">
                <div className="flex items-center gap-sm">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-amber inline-block relative z-10"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-md text-amber tabular-nums">
                    {phase.number}
                  </span>
                </div>
                <h3 key={lang} data-m-title className="font-headline font-bold text-title-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {phase.title[lang]}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  {phase.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQ ACCORDION (6 Questions) */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-md md:px-page-x py-3xl border-b border-light-outline-strong dark:border-dark-outline-strong"
      >
        <div data-m-reveal
          className="flex flex-wrap items-center justify-between gap-md mb-xl">
          <div className="flex items-center gap-md">
            <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
            <h2 className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.faq[lang]}
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {UI_COPY.sections.faqMeta[lang]}
          </span>
        </div>

        <div data-m-reveal className="border-t border-light-outline-strong dark:border-dark-outline-strong">
          {FAQS.map((faq) => {
            const isOpen = !!openFaqs[faq.number];
            return (
              <div
                key={faq.number}
                className="border-b border-light-outline-strong dark:border-dark-outline-strong"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(faq.number)}
                  className="w-full flex flex-wrap items-center justify-between gap-md py-lg text-left transition-colors duration-state-change hover:text-amber group cursor-pointer"
                >
                  <div className="flex items-baseline gap-lg">
                    <span className="font-label text-label-md text-amber tabular-nums">
                      {faq.number}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface group-hover:text-amber transition-colors duration-state-change">
                      {faq.question[lang]}
                    </span>
                  </div>
                  <div className="flex items-center gap-lg shrink-0">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {faq.category[lang]}
                    </span>
                    <span className="font-label text-label-md uppercase text-amber">
                      {isOpen ? UI_COPY.sections.collapse[lang] : UI_COPY.sections.expand[lang]}
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="pb-lg pl-2xl pr-xl max-w-prose">
                    <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                      {faq.answer[lang]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: CONTACT (Client-side validation only, zero network requests) */}
      <section id="contacto" className="mx-auto max-w-7xl px-md md:px-page-x pt-3xl pb-2xl">
        <div className="flex items-center gap-md mb-lg">
          <span className="blueprint-cross w-4 h-4 inline-block text-amber" aria-hidden="true" />
          <h2 className="font-label text-label-md uppercase text-amber">
            {UI_COPY.sections.contact[lang]}
          </h2>
        </div>

        {/* Giant Fictional Email as Headline */}
        <a
          href="mailto:estudio@volumen.example"
          data-m-reveal
          className="block font-display text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface dark:text-dark-on-surface hover:text-amber transition-colors duration-state-change mb-2xl break-all"
        >
          ESTUDIO@VOLUMEN.EXAMPLE
        </a>

        {/* Short Architectural Inquiry Form */}
        <div data-m-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-xl border-t border-light-outline-strong dark:border-dark-outline-strong pt-2xl">
          <div className="lg:col-span-4 flex flex-col gap-md">
            <span className="font-label text-label-md uppercase text-amber">
              {UI_COPY.sections.commissions[lang]}
            </span>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              {UI_COPY.sections.address[lang]}
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleContactSubmit}
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-md"
          >
            <div>
              <label
                htmlFor="f-name"
                className="block font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-xs"
              >
                {UI_COPY.sections.formName[lang]}
              </label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'f-name-error' : undefined}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  if (referenceCode) setReferenceCode(null);
                }}
                placeholder={UI_COPY.sections.formNamePlaceholder[lang]}
                className="w-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-strong dark:border-dark-outline-strong px-md py-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-amber"
              />
              {errors.name && (
                <p id="f-name-error" role="alert" className="mt-xs font-label text-label-sm text-amber">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="f-email"
                className="block font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-xs"
              >
                {UI_COPY.sections.formEmail[lang]}
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'f-email-error' : undefined}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  if (referenceCode) setReferenceCode(null);
                }}
                placeholder="nombre@dominio.example"
                className="w-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-strong dark:border-dark-outline-strong px-md py-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-amber"
              />
              {errors.email && (
                <p id="f-email-error" role="alert" className="mt-xs font-label text-label-sm text-amber">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="f-msg"
                className="block font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-xs"
              >
                {UI_COPY.sections.formMsg[lang]}
              </label>
              <textarea
                id="f-msg"
                name="message"
                rows={3}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'f-msg-error' : undefined}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  if (referenceCode) setReferenceCode(null);
                }}
                placeholder={UI_COPY.sections.formMsgPlaceholder[lang]}
                className="w-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-strong dark:border-dark-outline-strong px-md py-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:border-amber"
              />
              {errors.message && (
                <p id="f-msg-error" role="alert" className="mt-xs font-label text-label-sm text-amber">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="md:col-span-2 flex flex-col gap-md pt-sm">
              <div>
                <button
                  type="submit"
                  data-m-magnetic
                  className="inline-flex items-center gap-sm bg-amber text-on-amber px-lg py-sm border border-amber font-label text-label-md uppercase transition-colors duration-state-change hover:bg-light-on-surface hover:text-light-surface dark:hover:bg-bone dark:hover:text-graphite hover:border-light-on-surface dark:hover:border-bone cursor-pointer"
                >
                  <span>{UI_COPY.sections.formSubmit[lang]}</span>
                </button>
              </div>

              {referenceCode && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-amber bg-light-surface-container dark:bg-dark-surface-container p-md flex flex-col gap-xs"
                >
                  <span className="font-label text-label-sm uppercase text-amber">
                    {UI_COPY.sections.formConfirmedTitle[lang]}
                  </span>
                  <span className="font-label text-label-md uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {UI_COPY.sections.formRefLabel[lang]}: {referenceCode}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {UI_COPY.sections.formNoNetworkNote[lang]}
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
