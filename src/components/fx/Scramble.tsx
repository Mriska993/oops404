import React, { useEffect, useRef } from 'react';

const SEMNE = '!<>-_\\/[]{}—=+*^?#Ø404';

/**
 * Text care se „decodează" când treci cu mouse-ul peste părinte: literele trec
 * prin semne aleatorii și se așază de la stânga la dreapta, ca un 404 care se
 * repară singur.
 *
 * Numele accesibil trebuie pus pe părinte (aria-label): în timpul animației,
 * textul din span e o ciornă.
 */
export const Scramble: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parinte = el?.parentElement;
    if (!el || !parinte) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover)').matches) return;

    let raf = 0;
    let start = 0;

    const cadru = (t: number) => {
      if (!start) start = t;
      const p = (t - start) / 420;
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const prag = i / text.length;
        if (text[i] === ' ' || p > prag + 0.25) out += text[i];
        else out += SEMNE[Math.floor(Math.random() * SEMNE.length)];
      }
      el.textContent = out;
      if (p < 1.25) {
        raf = requestAnimationFrame(cadru);
      } else {
        el.textContent = text;
        el.style.width = '';
        raf = 0;
      }
    };

    const porneste = () => {
      if (raf) return;
      el.style.width = `${el.offsetWidth}px`;
      start = 0;
      raf = requestAnimationFrame(cadru);
    };

    parinte.addEventListener('mouseenter', porneste);
    return () => {
      parinte.removeEventListener('mouseenter', porneste);
      if (raf) cancelAnimationFrame(raf);
      el.textContent = text;
      el.style.width = '';
    };
  }, [text]);

  return (
    // key: la schimbarea textului (ex.: RO → EN) elementul se recreează; altfel textContent-ul
    // scris de efect ar rămâne în urma nodului de text pe care îl actualizează React
    <span key={text} ref={ref} className={`scramble ${className ?? ''}`}>
      {text}
    </span>
  );
};
