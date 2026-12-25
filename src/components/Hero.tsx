import React from 'react';
import { SITE } from '../data/site';
import { TEAM_MEMBERS } from '../data/portfolioData';

export const Hero: React.FC = () => (
  <section id="top" className="pb-16 pt-14 sm:pt-20">
    <div className="shell">
      {/* meta row */}
      <div className="reveal mb-7 flex flex-wrap justify-between gap-3">
        <span className="meta">{SITE.tagline}</span>
        <span className="meta">{SITE.volume}</span>
      </div>

      {/* titlu */}
      <h1 className="reveal display mb-8 max-w-5xl text-[clamp(1.79rem,6vw,3.98rem)]">
        Ordinary <em>Not Found.</em>
      </h1>

      {/* subtitlu + slogan, pe două coloane ca într-o revistă */}
      <div className="reveal rule-gilt mb-12 grid gap-8 pt-7 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="max-w-2xl text-[0.98rem] leading-relaxed text-muted">
            Internetul e plin de site-uri făcute pe aceleași teme, cu aceleași idei reciclate. Noi nu mai
            adăugăm unul. Ne interesează ce iese când creativitatea și tehnologia nu mai respectă
            regulile, iar de obicei, cumva, merge.{' '}
            <span className="text-white">
              Ana-Maria desenează, George strică și repară, amândoi scriem codul.
            </span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn btn--ember">
              Explorează proiectele
            </a>
            <a href="#contact" className="btn">
              Hai să discutăm
            </a>
          </div>
        </div>

        <div className="md:text-right">
          <span className="eyebrow block">Motto</span>
          <p className="display mt-2 text-[1.5rem] leading-tight text-white">„{SITE.slogan}”</p>
        </div>
      </div>

      {/*
        Portretul nostru, pe tot cadrul. 16:9 (nu 21:9 ca in template) pentru ca
        la 21:9 nu incap ambele fete fara sa taie barbia.
      */}
      <figure className="tile reveal aspect-[16/9] w-full">
        {/* e elementul LCP: se încarcă primul, iar pe telefon vine varianta de 1000px */}
        <img
          src="/work/duo.webp"
          srcSet="/work/duo-1000.webp 1000w, /work/duo.webp 2000w"
          sizes="(min-width: 1400px) 1288px, 92vw"
          alt="Ana-Maria și George, cei doi fondatori Oops404"
          width={2000}
          height={1334}
          fetchPriority="high"
          decoding="async"
          className="tile__art size-full object-cover"
        />
      </figure>

      {/* legenda de sub imagine, ca într-o revistă */}
      <div className="reveal mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-line-soft pt-4">
        <span className="meta">
          {TEAM_MEMBERS.map((m) => m.name).join(' & ')} · {SITE.location}
        </span>
        <a href="#duo" className="link-draw text-[0.78rem] font-bold uppercase tracking-wider2">
          Fă cunoștință cu noi ↓
        </a>
      </div>
    </div>
  </section>
);
