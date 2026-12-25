import React, { useMemo, useState } from 'react';
import { ESTIMATOR_PROJECT_TYPES, ESTIMATOR_ADDONS } from '../data/portfolioData';
import { whatsappLink } from '../data/site';
import { loc, useLang, useT } from '../lib/lang';
import { useAnimatedNumber } from '../utils/hooks';

const fmt = (n: number) => new Intl.NumberFormat('ro-RO').format(Math.round(n));

export const Budget: React.FC = () => {
  const t = useT();
  const { lang } = useLang();
  const [typeId, setTypeId] = useState<string | null>(null);
  const [addons, setAddons] = useState<string[]>([]);

  const types = useMemo(() => ESTIMATOR_PROJECT_TYPES.map((o) => loc(o, lang)), [lang]);
  const extras = useMemo(
    () => ESTIMATOR_ADDONS.map((a) => ({ ...a, label: lang === 'en' && a.en ? a.en.label : a.label })),
    [lang]
  );

  const type = types.find((o) => o.id === typeId) ?? null;
  const picked = extras.filter((a) => addons.includes(a.id));

  const result = useMemo(() => {
    if (!type) return null;
    const base = type.basePrice + picked.reduce((s, a) => s + a.price, 0);
    const weeks = type.durationWeeks + picked.reduce((s, a) => s + a.timeDays, 0) / 5;
    const weeksMin = Math.max(1, Math.round(weeks));
    return {
      min: base,
      max: Math.round(base * 1.35),
      // mereu un interval real: „2–3”, nu „2–2”
      weeksMin,
      weeksMax: Math.max(weeksMin + 1, Math.round(weeks * 1.4)),
      open: picked.some((a) => a.from),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, addons, lang]);

  const minAnim = useAnimatedNumber(result?.min ?? 0);
  const maxAnim = useAnimatedNumber(result?.max ?? 0);

  /** Un extra dintr-un grup (ex.: animații) îl scoate pe celălalt din același grup. */
  const toggle = (id: string) =>
    setAddons((prev) => {
      if (prev.includes(id)) return prev.filter((a) => a !== id);
      const grup = ESTIMATOR_ADDONS.find((a) => a.id === id)?.group;
      const fara = grup
        ? prev.filter((x) => ESTIMATOR_ADDONS.find((a) => a.id === x)?.group !== grup)
        : prev;
      return [...fara, id];
    });

  const range = result ? `${fmt(result.min)}-${fmt(result.max)}${result.open ? '+' : ''} EUR` : '';
  const message = type
    ? t(
        `Salut Oops404! Am încercat calculatorul de pe site.\n\nTip proiect: ${type.label}\n${
          picked.length ? `Extra: ${picked.map((a) => a.label).join(', ')}\n` : ''
        }Estimare afisata: ${range}\n\nPutem vorbi?`,
        `Hi Oops404! I tried the calculator on your site.\n\nProject type: ${type.label}\n${
          picked.length ? `Extras: ${picked.map((a) => a.label).join(', ')}\n` : ''
        }Estimate shown: ${range}\n\nCan we talk?`
      )
    : undefined;

  return (
    <section id="budget" className="scroll-mt-20 border-t border-line-soft bg-alt py-24 sm:py-28">
      <div className="shell">
        <div className="reveal mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">{t('Buget', 'Budget')}</span>
            <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]">
              {t('Cât costă? Poți afla', 'How much does it cost? Find out')}
              <br />
              <em>{t('fără să ne suni.', 'without calling us.')}</em>
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted">
            {t(
              'Alegi ce vrei și vezi pe loc un interval, plus ce e inclus în preț. Nu e o ofertă, e un punct de plecare sincer. Calculul se face în browserul tău, nu trimitem nimic nicăieri.',
              'Pick what you want and see a range instantly, plus what the price includes. It is not an offer, it is an honest starting point. The calculation happens in your browser, nothing is sent anywhere.'
            )}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <div>
            {/* tip proiect */}
            <span className="eyebrow">{t('01 — Ce construim', '01 — What we build')}</span>
            <div className="mt-4 border-t border-line-soft">
              {types.map((o) => {
                const on = typeId === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => setTypeId(o.id)}
                    aria-pressed={on}
                    className={`flex w-full items-center gap-5 border-b border-line-soft py-5 text-left transition-colors ${
                      on ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <span
                      className={`size-3 shrink-0 rounded-full border transition-colors ${
                        on ? 'border-white bg-white' : 'border-white/30'
                      }`}
                    />
                    <span className="flex-1">
                      <span className={`block text-[1.05rem] ${on ? 'text-white' : 'text-white/85'}`}>
                        {o.label}
                      </span>
                      <span className="mt-0.5 block text-[0.82rem] text-muted">{o.description}</span>
                    </span>
                    <span className="shrink-0 text-[0.8rem] font-bold uppercase tracking-wider2 text-muted">
                      {t('de la', 'from')} {fmt(o.basePrice)} €
                    </span>
                  </button>
                );
              })}
            </div>

            {/* extra */}
            <span className={`eyebrow mt-10 block ${typeId ? '' : 'opacity-60'}`}>
              {t('02 — Ai nevoie și de (nu intră în prețul de bază)', '02 — You also need (not in the base price)')}
            </span>
            <div className={`mt-4 border-t border-line-soft ${typeId ? '' : 'opacity-60'}`}>
              {extras.map((a) => {
                const on = addons.includes(a.id);
                return (
                  <button
                    key={a.id}
                    disabled={!typeId}
                    onClick={() => toggle(a.id)}
                    aria-pressed={on}
                    className={`flex w-full items-center gap-5 border-b border-line-soft py-4 text-left transition-colors disabled:cursor-not-allowed ${
                      on ? 'bg-white/[0.04]' : 'enabled:hover:bg-white/[0.02]'
                    }`}
                  >
                    <span
                      className={`grid size-3.5 shrink-0 place-items-center border text-[8px] text-bg transition-colors ${
                        on ? 'border-white bg-white' : 'border-white/30'
                      } ${a.group ? 'rounded-full' : ''}`}
                    >
                      {on ? '✓' : ''}
                    </span>
                    <span className="flex-1 text-[0.92rem] text-white/85">{a.label}</span>
                    <span className="shrink-0 text-[0.8rem] font-bold tracking-wider2 text-muted">
                      {a.from ? `${t('de la', 'from')} ` : ''}+{fmt(a.price)} €
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* rezultat */}
          <aside className="lg:sticky lg:top-24">
            <div className="border border-line p-7">
              <span className="eyebrow">{t('Estimare', 'Estimate')}</span>

              {result && type ? (
                <>
                  <div className="display mt-4 text-[clamp(1.72rem,6vw,2.5rem)] leading-none text-white">
                    {fmt(minAnim)}–{fmt(maxAnim)}
                    {result.open ? '+' : ''}
                    <span className="ml-2 text-[0.45em] align-middle">EUR</span>
                  </div>
                  <div className="meta mt-3">
                    ~{result.weeksMin}–{result.weeksMax} {t('săptămâni', 'weeks')}
                  </div>
                  {result.open && (
                    <p className="mt-3 text-[0.78rem] leading-snug text-muted">
                      {t(
                        'O experiență cinematică se prețuiește după ce vedem ideea, deci cifra e un minim.',
                        'A cinematic experience is priced once we see the idea, so the figure is a minimum.'
                      )}
                    </p>
                  )}

                  <div className="mt-7 border-t border-line-soft pt-5">
                    <div className="flex items-baseline justify-between gap-3 py-1 text-[0.85rem]">
                      <span className="text-muted">{type.label}</span>
                      <span className="shrink-0 text-white">{fmt(type.basePrice)} €</span>
                    </div>
                    {picked.map((a) => (
                      <div key={a.id} className="flex items-baseline justify-between gap-3 py-1 text-[0.85rem]">
                        <span className="text-muted">{a.label}</span>
                        <span className="shrink-0 text-white">
                          +{fmt(a.price)} €{a.from ? '+' : ''}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-line-soft pt-5">
                    <span className="meta">{t('Ce e inclus în prețul de bază', 'Included in the base price')}</span>
                    <ul className="mt-3 space-y-1.5">
                      {type.included.map((item) => (
                        <li key={item} className="flex gap-2 text-[0.82rem] leading-snug text-muted">
                          <span className="text-ember">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[0.78rem] leading-snug text-dim">
                      {t(
                        'Tot ce nu e în listă (panou de administrare, conturi, plăți, efecte avansate) se adaugă din „Ai nevoie și de”.',
                        'Anything not listed (admin panel, accounts, payments, advanced effects) is added from “You also need”.'
                      )}
                    </p>
                  </div>
                </>
              ) : (
                <p className="display italic mt-4 text-[1.4rem] leading-snug text-muted">
                  {t('Alege ce vrei să construim și apar cifrele.', 'Choose what we build and the numbers appear.')}
                </p>
              )}

              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                className={`btn btn--ember mt-7 w-full ${type ? '' : 'pointer-events-none opacity-50'}`}
              >
                {t('Trimite pe WhatsApp', 'Send on WhatsApp')}
              </a>

              <p className="meta mt-4 text-center">
                {t('Fără obligații · răspundem în aceeași zi', 'No obligations · we reply the same day')}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
