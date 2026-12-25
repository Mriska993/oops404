import React from 'react';
import { TEAM_MEMBERS } from '../data/portfolioData';
import { SITE } from '../data/site';

export const Duo: React.FC = () => (
  <section id="duo" className="scroll-mt-20 border-t border-line-soft py-24 sm:py-28">
    <div className="shell">
      <div className="reveal mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <span className="eyebrow">Cine suntem</span>
          <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]">
            Different Is
            <br />
            <em>Our Default.</em>
          </h2>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Două minți creative, perspective diferite și aceeași obsesie pentru detalii.{' '}
          <span className="text-white">
            Îmbinăm designul, tehnologia și experimentarea pentru a transforma ideile ambițioase în
            produse digitale funcționale.
          </span>
        </p>
      </div>

      <div className="grid gap-px border border-line bg-line md:grid-cols-2">
        {TEAM_MEMBERS.map((m, i) => (
          <article key={m.name} className="reveal bg-bg p-7 sm:p-9" data-spot style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="flex items-start justify-between gap-4 border-b border-line-soft pb-6">
              <div>
                <span className="meta gilt">{m.avatarText}</span>
                <h3 className="display mt-2 text-[1.6rem] leading-none">{m.name}</h3>
                <p className="mt-2 text-[0.8rem] font-bold uppercase tracking-wider2 text-muted">
                  {m.role}
                </p>
              </div>

            </div>

            <p className="mt-6 text-[0.93rem] leading-relaxed text-muted">{m.bio}</p>

            <p className="display italic mt-6 text-[1.35rem] leading-snug text-white">„{m.quote}”</p>

            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2 border-t border-line-soft pt-5">
              {m.favoriteStack.map((t) => (
                <span key={t} className="text-[0.72rem] font-bold uppercase tracking-wider2 text-dim">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="reveal mt-5 grid gap-px border border-line bg-line sm:grid-cols-3">
        {[
          { t: 'Ne suni, răspundem', d: 'Ai numerele noastre. Nu dai de robot și nici de „apăsați tasta 2”.' },
          { t: 'Scris de mână', d: 'Nicio temă cumpărată, niciun plugin lipit cu scotch. Știm fiecare linie.' },
          { t: 'Și după lansare', d: 'Dacă peste două luni ceva nu merge, ne scrii nouă. Tot noi răspundem.' },
        ].map((p) => (
          <div key={p.t} className="bg-bg p-6" data-spot>
            <h4 className="display text-[1.25rem] text-white">{p.t}</h4>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{p.d}</p>
          </div>
        ))}
      </div>

      <p className="reveal mt-8 text-center meta">{SITE.location}</p>
    </div>
  </section>
);
