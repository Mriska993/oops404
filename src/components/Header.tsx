import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../data/site';
import { Logo } from './Logo';
import { Scramble } from './fx/Scramble';
import { useLang, useT } from '../lib/lang';

/** RO | EN, în bară și în meniul de telefon. */
export const LangSwitch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center gap-2 text-[0.78rem] font-bold tracking-wider2 ${className}`} role="group" aria-label="Limba / Language">
      {(['ro', 'en'] as const).map((l, i) => (
        <React.Fragment key={l}>
          {i > 0 && <span className="text-dim" aria-hidden="true">/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            lang={l}
            className={`uppercase transition-colors ${lang === l ? 'text-white' : 'text-dim hover:text-white'}`}
          >
            {l}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

export const Header: React.FC<{ onOpenTerminal: () => void }> = ({ onOpenTerminal }) => {
  const t = useT();
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // inaltimea header-ului, masurata la deschidere: panoul incepe exact sub el
  const [headerH, setHeaderH] = useState(0);

  useEffect(() => {
    if (open && headerRef.current) setHeaderH(headerRef.current.offsetHeight);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="shell flex items-center justify-between py-5">
        {/* logo */}
        <Link to="/" className="logo-link" aria-label="OOPS404 — acasă">
          <Logo className="logo-nav h-12 w-auto sm:h-14" />
        </Link>

        {/* nav */}
        <nav className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.id}
              to={l.href}
              aria-label={lang === 'en' ? l.en : l.label}
              className="text-[0.95rem] text-muted transition-colors hover:text-white"
            >
              <Scramble text={lang === 'en' ? l.en : l.label} />
            </Link>
          ))}
          <button
            onClick={onOpenTerminal}
            data-cursor="RUN"
            className="text-[0.95rem] text-muted transition-colors hover:text-white"
          >
            Terminal
          </button>
        </nav>

        {/* limba + disponibilitate */}
        <div className="hidden items-center gap-6 md:flex">
          <div className="hidden items-center gap-2.5 xl:flex">
            <span className="size-1.5 rounded-full bg-signal" />
            <span className="meta">
              {t(`Liberi pentru ${SITE.slots} proiecte`, `Open for ${SITE.slots} projects`)}
            </span>
          </div>
          <LangSwitch />
        </div>

        {/* burger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t('Închide meniul', 'Close menu') : t('Deschide meniul', 'Open menu')}
          aria-expanded={open}
          className="flex flex-col gap-[5px] lg:hidden"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform duration-300 ${
              open ? 'translate-y-[6px] rotate-45' : ''
            }`}
          />
          <span className={`block h-px w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span
            className={`block h-px w-6 bg-white transition-transform duration-300 ${
              open ? '-translate-y-[6px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* meniu mobil — randat in <body>, NU in header: `backdrop-filter` face din
          header containing block pentru `position: fixed`, asa ca panoul ramanea
          inchis in cei 85px ai header-ului si nu se vedea deloc. */}
      {open && createPortal(
        <div
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto overscroll-contain bg-bg lg:hidden"
          style={{ top: headerH }}
        >
          <div className="shell py-8">
            {NAV_LINKS.map((l, i) => (
              <Link
                key={l.id}
                to={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line-soft py-5"
              >
                <span className="text-[1.15rem] text-white">{lang === 'en' ? l.en : l.label}</span>
                <span className="meta">0{i + 1}</span>
              </Link>
            ))}

            <button
              onClick={() => {
                setOpen(false);
                onOpenTerminal();
              }}
              className="flex w-full items-baseline justify-between border-b border-line-soft py-5"
            >
              <span className="text-[1.15rem] text-white">Terminal</span>
              <span className="meta">0{NAV_LINKS.length + 1}</span>
            </button>

            <LangSwitch className="mt-8" />

            <a href={`mailto:${SITE.email}`} className="btn btn--ember mt-6 w-full">
              {t('Hai să vorbim', "Let's talk")}
            </a>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
};
