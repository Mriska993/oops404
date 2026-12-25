import { useEffect, useRef, useState } from 'react';

/**
 * Observă toate elementele .reveal și le pornește animația de intrare
 * când ajung în viewport. O singură dată per element.
 */
export const useRevealObserver = () => {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      // rootMargin pozitiv: elementul începe să apară ÎNAINTE să intre în ecran,
      // așa că la sărituri între secțiuni nu apar zone goale
      { rootMargin: '0px 0px 25% 0px', threshold: 0 }
    );

    const scan = () => {
      document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => observer.observe(el));
    };

    scan();
    const mutation = new MutationObserver(scan);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);
};

/** Konami code → easter egg. */
export const useKonami = (onUnlock: () => void) => {
  useEffect(() => {
    const seq = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a',
    ];
    let idx = 0;

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === seq[idx]) {
        idx += 1;
        if (idx === seq.length) {
          idx = 0;
          onUnlock();
        }
      } else {
        idx = key === seq[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onUnlock]);
};

/**
 * Efectele care urmăresc cursorul, legate o singură dată pe document:
 *  - `.btn` și `[data-magnetic]`: butonul e tras ușor spre cursor;
 *  - `[data-spot]`: o lumină caldă care urmărește cursorul pe card (--mx, --my);
 *  - `[data-tilt]`: cardul se înclină puțin spre cursor.
 * Doar cu mouse și doar dacă omul n-a cerut mai puțină mișcare.
 */
export const usePointerFx = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const elibereaza = (el: HTMLElement | null) => {
      if (el) el.style.transform = '';
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const tinta = e.target as Element | null;
      if (!tinta || !(tinta instanceof Element)) return;

      const m = tinta.closest<HTMLElement>('[data-magnetic], .btn');
      if (m !== magnet) {
        elibereaza(magnet);
        magnet = m;
      }
      if (m && !m.classList.contains('pointer-events-none')) {
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        m.style.transform = `translate(${(dx * 7).toFixed(2)}px, ${(dy * 5).toFixed(2)}px)`;
      }

      const s = tinta.closest<HTMLElement>('[data-spot]');
      if (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty('--mx', `${e.clientX - r.left}px`);
        s.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      const t = tinta.closest<HTMLElement>('[data-tilt]');
      if (t !== tilt) {
        elibereaza(tilt);
        tilt = t;
      }
      if (t) {
        const r = t.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(1200px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
      }
    };

    const onLeave = () => {
      elibereaza(magnet);
      elibereaza(tilt);
      magnet = null;
      tilt = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);
};

/** Un număr care „se derulează" până la valoarea nouă, în loc să sară. */
export const useAnimatedNumber = (valoare: number, durata = 650) => {
  const [afisat, setAfisat] = useState(valoare);
  const dela = useRef(valoare);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dela.current = valoare;
      setAfisat(valoare);
      return;
    }
    const start = performance.now();
    const din = dela.current;
    let raf = 0;
    const cadru = (t: number) => {
      const p = Math.min(1, (t - start) / durata);
      const e = 1 - Math.pow(1 - p, 3);
      const v = din + (valoare - din) * e;
      dela.current = v;
      setAfisat(v);
      if (p < 1) raf = requestAnimationFrame(cadru);
    };
    raf = requestAnimationFrame(cadru);
    return () => cancelAnimationFrame(raf);
  }, [valoare, durata]);

  return afisat;
};
