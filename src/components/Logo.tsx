import React from 'react';

/**
 * Logoul OOPS404, în cele două variante originale, randate 1:1 cu fundal transparent:
 *  - `logo.*`       — din „LOGO OOPS404 ERROR.pdf”, pentru fundal închis („O” și sloganul albe);
 *  - `logo-light.*` — varianta inițială, pentru hârtie („O” cărbune, gradientul cărămiziu).
 * CSS-ul arată una sau alta după temă (`.logo-dark` / `.logo-light`). Cea luminoasă e
 * `loading="lazy"`: cât stă ascunsă pe dark, browserul nici n-o descarcă.
 * Nu le redesenăm și nu le recolorăm.
 */
export const Logo: React.FC<{ className?: string; title?: string }> = ({
  className,
  title = 'OOPS404 — No clue, but somehow it works.',
}) => (
  <>
    <picture className="logo-dark">
      {/* 960px ajunge pentru header (se afișează la ~250px); 2400px doar când e lat, în subsol */}
      <source srcSet="/brand/logo-960.webp 960w, /brand/logo.webp 2400w" sizes="(min-width: 640px) 440px, 320px" type="image/webp" />
      <img
        src="/brand/logo.png"
        alt={title}
        width={2400}
        height={752}
        decoding="async"
        className={className}
        draggable={false}
      />
    </picture>
    <picture className="logo-light">
      <source
        srcSet="/brand/logo-light-960.webp 960w, /brand/logo-light.webp 2400w"
        sizes="(min-width: 640px) 440px, 320px"
        type="image/webp"
      />
      <img
        src="/brand/logo-light.png"
        alt={title}
        width={2400}
        height={752}
        loading="lazy"
        decoding="async"
        className={className}
        draggable={false}
      />
    </picture>
  </>
);
