import React, { useMemo, useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectArt } from './ProjectArt';
import { SiteFrame } from './SiteFrame';
import { CurvedGallery } from './fx/CurvedGallery';
import { loc, useLang, useT } from '../lib/lang';

const FILTERS = [
  { id: 'all', label: 'Toate', en: 'All' },
  { id: 'web', label: 'Site-uri', en: 'Sites' },
  { id: 'app', label: 'Aplicații', en: 'Apps' },
];

const VEDERI = [
  { id: 'curba', label: 'Perete 3D', en: '3D wall' },
  { id: 'grila', label: 'Grilă', en: 'Grid' },
] as const;

type Vedere = (typeof VEDERI)[number]['id'];

export const Work: React.FC<{ onOpenProject: (p: Project) => void }> = ({ onOpenProject }) => {
  const t = useT();
  const { lang } = useLang();
  const [filter, setFilter] = useState('all');
  const [vedere, setVedere] = useState<Vedere>('curba');

  const visible = useMemo(
    () =>
      (filter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter)).map((p) =>
        loc(p, lang)
      ),
    [filter, lang]
  );

  return (
    <section id="work" className="scroll-mt-20 py-24 sm:py-28">
      <div className="shell">
        <div className="reveal mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">{t('Portofoliu', 'Portfolio')}</span>
            <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]">
              Proof of
              <br />
              <em>Imagination.</em>
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted">
            {t(
              'Proiecte reale, concepte experimentale și idei transformate în experiențe digitale.',
              'Real projects, experimental concepts and ideas turned into digital experiences.'
            )}
          </p>
        </div>

        {/* controls */}
        <div className="reveal mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-line-soft pb-5">
          <span className="eyebrow">{t('Ce-am construit', 'What we built')}</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`tab ${filter === f.id ? 'is-active' : ''}`}
              >
                {lang === 'en' ? f.en : f.label}
              </button>
            ))}
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            {VEDERI.map((v) => (
              <button
                key={v.id}
                onClick={() => setVedere(v.id)}
                aria-pressed={vedere === v.id}
                className={`tab ${vedere === v.id ? 'is-active' : ''}`}
              >
                {lang === 'en' ? v.en : v.label}
              </button>
            ))}
          </div>
        </div>

        <p className="reveal mb-8 text-[0.78rem] text-dim">
          {vedere === 'curba'
            ? t(
                'Trage de perete ca să-l învârți. Click pe o poză și îți povestim proiectul.',
                'Drag the wall to spin it. Click a picture and we will tell you the story.'
              )
            : t(
                'Ține mouse-ul pe o fereastră și pagina se derulează singură. Un click te duce pe site-ul adevărat.',
                'Hold the mouse over a window and the page scrolls by itself. A click takes you to the real site.'
              )}
        </p>
      </div>

      {vedere === 'curba' ? (
        // la schimbarea filtrului peretele se construiește din nou, cu alt număr de proiecte
        <div className="reveal">
          <CurvedGallery key={filter} projects={visible} onOpenProject={onOpenProject} />
        </div>
      ) : (
        <div className="shell">
          {/* doua ferestre pe rand pe desktop, una pe mobil */}
          <div className="grid gap-x-6 gap-y-12 lg:grid-cols-2">
            {visible.map((project, i) => (
              <article
                key={project.id}
                className="reveal min-w-0"
                style={{ transitionDelay: `${Math.min(i, 4) * 70}ms` }}
              >
                {/*
                  Poza duce la site-ul real. Cat timp `liveUrl` lipseste din date,
                  cade inapoi pe case study ca sa nu ramana un click mort.
                */}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="DESCHIDE ↗"
                    aria-label={t(`Deschide ${project.title} într-o filă nouă`, `Open ${project.title} in a new tab`)}
                    className="block"
                  >
                    <Preview project={project} index={i} />
                  </a>
                ) : (
                  <div onClick={() => onOpenProject(project)} data-cursor="POVESTEA">
                    <Preview project={project} index={i} />
                  </div>
                )}

                {/* legenda sub fereastra, ca la o plansa dintr-o revista */}
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-line-soft pt-3">
                  <div className="min-w-0">
                    <h3 className="display truncate text-[1.35rem] leading-tight text-white">
                      {project.title}
                    </h3>
                    <p className="meta mt-1">
                      {project.categoryLabel}
                      {project.status === 'in_progress' && ' · în lucru'}
                    </p>
                    <p className="mt-2 line-clamp-2 text-[0.82rem] text-muted">{project.tagline}</p>
                  </div>

                  <div className="flex shrink-0 items-baseline gap-4">
                    <button
                      onClick={() => onOpenProject(project)}
                      className="link-draw text-[0.72rem] font-bold uppercase tracking-wider2"
                    >
                      {t('Povestea', 'The story')}
                    </button>
                    <span className="meta gilt">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* nota despre ce urmează */}
      <div className="shell">
        <p className="reveal mt-12 border-t border-line-soft pt-6 text-[0.85rem] leading-relaxed text-muted">
          {t(
            <>
              <span className="text-white">Toate cele {PROJECTS_DATA.length} sunt produsele noastre.</span> Le-am
              dus de la idee până la lansare pe banii și pe nopțile noastre, tocmai ca să ai ce verifica
              înainte să ne încredințezi un proiect.
            </>,
            <>
              <span className="text-white">All {PROJECTS_DATA.length} are our own products.</span> We took them from
              idea to launch with our own money and our own nights, precisely so you have something to check
              before trusting us with a project.
            </>
          )}
        </p>
      </div>
    </section>
  );
};

/**
 * Cu o captura a site-ului live arata fereastra de browser care se deruleaza.
 * Fara ea (proiect nou, inca necapturat) ramane placa editoriala de dinainte.
 */
const Preview: React.FC<{ project: Project; index: number }> = ({ project, index }) =>
  project.shot ? (
    <SiteFrame project={project} />
  ) : (
    <div className="tile aspect-[21/9] w-full">
      <ProjectArt project={project} index={index} src={project.cover ?? project.image} />
      <div className="tile__overlay">
        <p className="text-[0.85rem] leading-relaxed text-[rgba(255,255,255,0.8)]">{project.tagline}</p>
      </div>
    </div>
  );
