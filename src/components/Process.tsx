import React from 'react';
import { whatsappLink } from '../data/site';

const STEPS = [
  {
    n: '01',
    title: 'O cafea (sau un call)',
    time: '30 min',
    text: 'Ne povestești ce ai în cap, chiar dacă deocamdată sună a „ceva de genul…”. Noi întrebăm, tăiem ce nu-și are rostul și îți spunem pe față dacă merită banii. Uneori nu merită, și-ți spunem și asta.',
    out: 'Ce facem, cât costă și cât durează, scris clar',
  },
  {
    n: '02',
    title: 'Vezi cum arată',
    time: '2–4 zile',
    text: 'Primești designul pe telefon, ca pe un site adevărat. Îl arăți cui vrei, îl critici cât vrei, iar noi îl schimbăm până zici „da, asta e”. Abia atunci scriem cod.',
    out: 'Design pe care dai click, cu link de preview',
  },
  {
    n: '03',
    title: 'Construim, tu te uiți',
    time: '1–4 săptămâni',
    text: 'Scriem codul bucată cu bucată și ai un link unde vezi în fiecare zi ce s-a mai schimbat. N-o să auzi de la noi „mai durează o săptămână” în ultima zi.',
    out: 'Site funcțional, testat pe toate ecranele',
  },
  {
    n: '04',
    title: 'Lansăm. Și nu dispărem.',
    time: 'și după',
    text: 'Punem site-ul pe servere rapide, legăm domeniul, Google și statisticile, apoi îți facem un video de cinci minute cu tot ce trebuie să știi. Dacă peste două luni se strică ceva, tot pe noi ne suni.',
    out: 'Site live, acces la tot, suport după lansare',
  },
];

/**
 * Secțiune inversată, „pe hârtie”: pe dark e hârtie, pe light e cărbune (vezi
 * `.on-paper` în index.css). Rupe pagina în două și intră îngustă, ca o foaie
 * care se întinde (`.sheet-in`).
 */
export const Process: React.FC = () => (
  <section id="process" className="on-paper sheet-in scroll-mt-20 bg-paper py-24 text-ink sm:py-28">
    <div className="shell">
      <div className="reveal mb-14 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <span className="eyebrow">Cum lucrăm</span>
          <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)] text-ink">
            De la „am o idee vagă”
            <br />
            la <em>„trimite-mi linkul!”</em>
          </h2>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-ink/60">
          Patru pași. După fiecare ai ceva concret în mână, iar dacă te întrebi ceva pe drum, ne suni.
          Chiar răspundem.
        </p>
      </div>

      <div className="border-t border-ink/15">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className="reveal grid gap-3 border-b border-ink/15 py-8 md:grid-cols-[110px_1fr_1.1fr] md:gap-8"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div>
              <span className="gilt text-[0.72rem] font-bold uppercase tracking-widest2">{s.n}</span>
            </div>

            <div>
              <h3 className="display text-[1.4rem] leading-tight text-ink">{s.title}</h3>
              <span className="mt-1.5 inline-block text-[0.72rem] font-bold uppercase tracking-wider2 text-ink/45">
                {s.time}
              </span>
            </div>

            <div>
              <p className="text-[0.93rem] leading-relaxed text-ink/65">{s.text}</p>
              <p className="mt-3 text-[0.83rem] font-semibold text-ink">
                <span className="text-ember">→</span> {s.out}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="reveal mt-12 flex flex-wrap items-center gap-4">
        <a href="#budget" className="btn btn--ink">
          Vezi cât te costă
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="text-[0.8rem] font-bold uppercase tracking-wider2 text-ink/55 underline-offset-4 hover:underline"
        >
          sau scrie-ne pe WhatsApp, e mai rapid
        </a>
      </div>
    </div>
  </section>
);
