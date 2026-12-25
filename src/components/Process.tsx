import React from 'react';
import { whatsappLink } from '../data/site';
import { useT } from '../lib/lang';

const STEPS = [
  {
    n: '01',
    title: { ro: 'O cafea (sau un call)', en: 'A coffee (or a call)' },
    time: { ro: '30 min', en: '30 min' },
    text: {
      ro: 'Ne povestești ce ai în cap, chiar dacă deocamdată sună a „ceva de genul…”. Noi întrebăm, tăiem ce nu-și are rostul și îți spunem pe față dacă merită banii. Uneori nu merită, și-ți spunem și asta.',
      en: 'You tell us what is in your head, even if for now it sounds like “something like…”. We ask questions, cut what makes no sense and tell you straight whether it is worth the money. Sometimes it is not, and we say that too.',
    },
    out: { ro: 'Ce facem, cât costă și cât durează, scris clar', en: 'What we do, what it costs and how long it takes, in writing' },
  },
  {
    n: '02',
    title: { ro: 'Vezi cum arată', en: 'See how it looks' },
    time: { ro: '2–4 zile', en: '2–4 days' },
    text: {
      ro: 'Primești designul pe telefon, ca pe un site adevărat. Îl arăți cui vrei, îl critici cât vrei, iar noi îl schimbăm până zici „da, asta e”. Abia atunci scriem cod.',
      en: 'You get the design on your phone, like a real site. Show it to anyone, criticise it as much as you like, and we change it until you say “yes, that is it”. Only then do we write code.',
    },
    out: { ro: 'Design pe care dai click, cu link de preview', en: 'A design you can click through, with a preview link' },
  },
  {
    n: '03',
    title: { ro: 'Construim, tu te uiți', en: 'We build, you watch' },
    time: { ro: '1–4 săptămâni', en: '1–4 weeks' },
    text: {
      ro: 'Scriem codul bucată cu bucată și ai un link unde vezi în fiecare zi ce s-a mai schimbat. N-o să auzi de la noi „mai durează o săptămână” în ultima zi.',
      en: 'We write the code piece by piece and you get a link where you see what changed every day. You will not hear “one more week” from us on the last day.',
    },
    out: { ro: 'Site funcțional, testat pe toate ecranele', en: 'A working site, tested on every screen' },
  },
  {
    n: '04',
    title: { ro: 'Lansăm. Și nu dispărem.', en: 'We launch. And we stay.' },
    time: { ro: 'și după', en: 'and after' },
    text: {
      ro: 'Punem site-ul pe servere rapide, legăm domeniul, Google și statisticile, apoi îți facem un video de cinci minute cu tot ce trebuie să știi. Dacă peste două luni se strică ceva, tot pe noi ne suni.',
      en: 'We put the site on fast servers, connect the domain, Google and analytics, then record a five-minute video with everything you need to know. If something breaks two months later, you still call us.',
    },
    out: { ro: 'Site live, acces la tot, suport după lansare', en: 'A live site, access to everything, support after launch' },
  },
];

/**
 * Secțiune inversată, „pe hârtie”: pe dark e hârtie, pe light e cărbune (vezi
 * `.on-paper` în index.css). Rupe pagina în două și intră îngustă, ca o foaie
 * care se întinde (`.sheet-in`).
 */
export const Process: React.FC = () => {
  const t = useT();
  return (
  <section id="process" className="on-paper sheet-in scroll-mt-20 bg-paper py-24 text-ink sm:py-28">
    <div className="shell">
      <div className="reveal mb-14 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <span className="eyebrow">{t('Cum lucrăm', 'How we work')}</span>
          <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)] text-ink">
            {t('De la „am o idee vagă”', 'From “I have a vague idea”')}
            <br />
            {t('la', 'to')} <em>{t('„trimite-mi linkul!”', '“send me the link!”')}</em>
          </h2>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-ink/60">
          {t(
            'Patru pași. După fiecare ai ceva concret în mână, iar dacă te întrebi ceva pe drum, ne suni. Chiar răspundem.',
            'Four steps. After each one you have something concrete in hand, and if you wonder anything along the way, you call us. We really answer.'
          )}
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
              <h3 className="display text-[1.4rem] leading-tight text-ink">{t(s.title.ro, s.title.en)}</h3>
              <span className="mt-1.5 inline-block text-[0.72rem] font-bold uppercase tracking-wider2 text-ink/45">
                {t(s.time.ro, s.time.en)}
              </span>
            </div>

            <div>
              <p className="text-[0.93rem] leading-relaxed text-ink/65">{t(s.text.ro, s.text.en)}</p>
              <p className="mt-3 text-[0.83rem] font-semibold text-ink">
                <span className="text-ember">→</span> {t(s.out.ro, s.out.en)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="reveal mt-12 flex flex-wrap items-center gap-4">
        <a href="#budget" className="btn btn--ink">
          {t('Vezi cât te costă', 'See what it costs')}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="text-[0.8rem] font-bold uppercase tracking-wider2 text-ink/55 underline-offset-4 hover:underline"
        >
          {t('sau scrie-ne pe WhatsApp, e mai rapid', 'or write to us on WhatsApp, it is faster')}
        </a>
      </div>
    </div>
  </section>
);
};
