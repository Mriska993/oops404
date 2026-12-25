import React, { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Cursor } from './components/Cursor';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { TerminalModal } from './components/Terminal';
import { ThemeCord } from './components/fx/ThemeCord';
import { RouteCurtain } from './components/fx/RouteCurtain';
import { ScrollProgress } from './components/fx/ScrollProgress';

import { Home } from './pages/Home';
import { BlogIndex } from './pages/BlogIndex';
import { BlogPost } from './pages/BlogPost';
import { LegalPage } from './pages/LegalPage';
import { NotFound } from './pages/NotFound';

import { LEGAL_DOCS } from './lib/legal';
import { useHead } from './lib/head';
import { initConsimtamant, trimitePagina } from './lib/consent';
import { useKonami, usePointerFx, useRevealObserver } from './utils/hooks';
import { LangProvider, useT } from './lib/lang';

/**
 * Derularea la schimbarea rutei.
 *
 * Fără asta, un click pe un articol te lasă la mijlocul paginii anterioare. Cazul
 * cu `hash` contează pentru link-urile de tip `/#work` din antet: venind de pe blog,
 * trebuie mai întâi să ajungem pe pagina principală și abia apoi la secțiune.
 */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  /**
   * La o săritură spre o secțiune (meniu, butoane cu #ancoră), derularea trece peste toate
   * cele dintre ele. Dacă acelea apar abia când le ajunge ochiul, pe drum se văd ecrane goale.
   * Așa că, înainte de săritură, le arătăm pe toate (apariția durează oricum doar o jumătate de secundă).
   */
  useEffect(() => {
    const arataTot = () => document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      const href = a?.getAttribute('href') ?? '';
      if (href.startsWith('#') || href.startsWith('/#')) arataTot();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (hash) {
      document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));
      // elementul există abia după ce React a desenat noua rută
      const tinta = document.getElementById(hash.slice(1));
      if (tinta) {
        tinta.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const t = useT();
  const [terminal, setTerminal] = useState(false);

  useRevealObserver();
  usePointerFx();
  useKonami(useCallback(() => setTerminal(true), []));
  useHead(pathname);

  useEffect(() => {
    initConsimtamant();
  }, []);

  // o afișare de pagină per navigare; nu face nimic fără acord
  useEffect(() => {
    trimitePagina(pathname);
  }, [pathname]);

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <ThemeCord />
      <RouteCurtain />

      <a
        href="#continut"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-bg"
      >
        {t('Sari la conținut', 'Skip to content')}
      </a>

      <Header onOpenTerminal={() => setTerminal(true)} />

      <main id="continut">{children}</main>

      <Footer />

      <CookieBanner />
      <TerminalModal isOpen={terminal} onClose={() => setTerminal(false)} />
    </>
  );
};

export const App: React.FC = () => (
  <LangProvider>
    <ScrollManager />
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        {/* câte o rută pentru fiecare document din `src/content/legal/` */}
        {LEGAL_DOCS.map((doc) => (
          <Route key={doc.slug} path={`/${doc.slug}`} element={<LegalPage slug={doc.slug} />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  </LangProvider>
);

export default App;
