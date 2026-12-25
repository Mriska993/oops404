import React from 'react';
import { SERVICES_DATA } from '../data/portfolioData';
import { whatsappLink } from '../data/site';
import { loc, useLang, useT } from '../lib/lang';

/** Tabelul editorial din template („RECOGNITION"), refolosit pentru servicii. */
export const Services: React.FC = () => {
  const t = useT();
  const { lang } = useLang();

  return (
    <section id="services" className="scroll-mt-20 border-t border-line-soft bg-alt py-24 sm:py-28">
      <div className="shell">
        <div className="reveal mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">{t('Servicii', 'Services')}</span>
            <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]">
              Beyond the
              <br />
              <em>Interface.</em>
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted">
            {t(
              'De la identitate vizuală și dezvoltare web până la aplicații complexe, animații 3D și experiențe interactive, construim soluții adaptate fiecărui proiect.',
              'From visual identity and web development to complex applications, 3D animation and interactive experiences, we build solutions tailored to each project.'
            )}
          </p>
        </div>

        <div className="border-t border-line-soft">
          {SERVICES_DATA.map((raw, i) => {
            const s = loc(raw, lang);
            return (
              <div key={s.id} className="row reveal group" data-spot style={{ transitionDelay: `${Math.min(i, 3) * 70}ms` }}>
                <span className="meta gilt">{s.number}</span>

                <div>
                  <h3 className="display text-[1.3rem] leading-tight text-white sm:text-[1.5rem]">{s.title}</h3>
                  <p className="display italic mt-2 text-[1.05rem] leading-snug text-muted">{s.tagline}</p>
                </div>

                <div>
                  <p className="text-[0.92rem] leading-relaxed text-muted">{s.description}</p>

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2 text-[0.83rem] leading-snug text-muted">
                        <span className="text-white/40">/</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {s.techStack.map((tech) => (
                      <span key={tech} className="text-[0.7rem] font-bold uppercase tracking-wider2 text-dim">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* serviciul care aduce clienți noi: oameni care au deja un site și nu-s mulțumiți de el */}
        <div className="reveal mt-14 grid gap-8 border border-line p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center" data-spot>
          <div>
            <span className="eyebrow">Audit</span>
            <h3 className="display mt-3 text-[clamp(1.5rem,3.6vw,2.4rem)] text-white">
              Your Website Needs
              <br />
              <em>an Intervention.</em>
            </h3>
            <p className="mt-4 max-w-xl text-[0.93rem] leading-relaxed text-muted">
              {t(
                'Ai deja un website, dar simți că nu mai reprezintă afacerea ta? Analizăm designul, funcționalitatea, performanța și experiența utilizatorilor și îți propunem direcții concrete de îmbunătățire.',
                'You already have a website, but feel it no longer represents your business? We analyse design, functionality, performance and user experience and propose concrete directions for improvement.'
              )}
            </p>
          </div>
          <div className="lg:text-right">
            <a
              href={whatsappLink(
                t(
                  'Salut Oops404! Aș vrea o evaluare pentru site-ul meu: ',
                  'Hi Oops404! I would like an evaluation of my website: '
                )
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn--ember"
            >
              {t('Solicită o evaluare a site-ului', 'Request a website evaluation')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
