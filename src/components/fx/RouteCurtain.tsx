import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { LEGAL_DOCS } from '../../lib/legal';

const eticheta = (pathname: string) => {
  if (pathname === '/') return 'acasă';
  if (pathname === '/blog') return 'blog';
  if (pathname.startsWith('/blog/')) return 'de citit';
  if (LEGAL_DOCS.some((d) => `/${d.slug}` === pathname)) return 'legal';
  return '404';
};

/**
 * Perdeaua dintre pagini. La schimbarea rutei, pagina nouă e deja desenată sub
 * o perdea întunecată, care urcă și o descoperă, cu o dungă ember în urmă.
 *
 * Perdeaua apare în ACEEAȘI randare cu pagina nouă (starea se schimbă chiar în
 * timpul randării, nu într-un efect): dacă ar apărea un cadru mai târziu, ai
 * vedea pagina nouă o clipă, apoi perdeaua peste ea. La prima încărcare nu
 * apare deloc, iar schimbările doar de #ancoră nu o declanșează.
 */
export const RouteCurtain: React.FC = () => {
  const { pathname } = useLocation();
  const [anterior, setAnterior] = useState(pathname);
  const [runda, setRunda] = useState(0);
  const [activ, setActiv] = useState(false);

  if (anterior !== pathname) {
    setAnterior(pathname);
    setRunda((n) => n + 1);
    setActiv(true);
  }

  if (!activ) return null;

  return (
    <div key={runda} className="curtain" aria-hidden="true" onAnimationEnd={(e) => {
      if (e.target === e.currentTarget) setActiv(false);
    }}>
      <div className="curtain__ember" />
      <div className="curtain__panel">
        <span className="curtain__label display">
          <em>{eticheta(pathname)}</em>
        </span>
      </div>
    </div>
  );
};
