import React, { useEffect, useRef, useState } from 'react';
import { ascultaTema, schimbaTema, temaCurenta, Tema } from '../../lib/theme';

/** Ține minte că omul a descoperit sfoara, ca indiciul să nu mai apară. */
const CHEIE_INDICIU = 'oops404-sfoara';

const lungime = () => (window.innerWidth < 768 ? 112 : 132);
const limita = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Sfoara din dreapta: tragi de ea și se aprinde (sau se stinge) lumina.
 *
 * E o mică simulare: nodul e legat de un arc care îl readuce la locul lui, iar
 * mijlocul sforii are arcul lui, mai moale, care rămâne puțin în urmă. De aici
 * curba când o legeni. Derularea paginii îi dă un mic impuls, ca un curent de aer.
 *
 * Tragi în jos peste un prag și dai drumul → se schimbă tema. Un click simplu
 * (sau Enter / Space de pe tastatură) face același lucru, cu o smucitură scurtă.
 * Bucla de animație rulează doar cât sfoara se mișcă.
 */
export const ThemeCord: React.FC = () => {
  const [tema, setTema] = useState<Tema>('dark');
  const [gata, setGata] = useState(false);
  const [indiciu, setIndiciu] = useState(false);

  const rope = useRef<SVGPathElement>(null);
  const twist = useRef<SVGPathElement>(null);
  const knob = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTema(temaCurenta());
    return ascultaTema(setTema);
  }, []);

  useEffect(() => {
    const nod = knob.current!;
    const linie = rope.current!;
    const impletit = twist.current!;
    const fara = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let L = lungime();
    const s = { x: 0, y: L, vx: 0, vy: 0, mx: 0, my: L / 2, mvx: 0, mvy: 0 };
    let trage: null | { id: number; sx: number; sy: number; ox: number; oy: number; t: number; mutat: boolean } =
      null;
    let tocmaiTras = false;
    let raf = 0;
    let ultim = 0;

    const deseneaza = () => {
      const capat = s.y - 16;
      const d = `M0 0 Q${s.mx.toFixed(1)} ${s.my.toFixed(1)} ${s.x.toFixed(1)} ${capat.toFixed(1)}`;
      linie.setAttribute('d', d);
      impletit.setAttribute('d', d);
      // nodul se aliniază cu direcția sforii din dreptul lui
      const unghi = (Math.atan2(s.x - s.mx, s.y - s.my) * 180) / Math.PI;
      nod.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -50%) rotate(${(-unghi).toFixed(1)}deg)`;
    };

    const pas = (dt: number) => {
      if (!trage) {
        const K = 170;
        const C = 7.5;
        s.vx += (-K * s.x - C * s.vx) * dt;
        s.vy += (-K * (s.y - L) - C * s.vy) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      // mijlocul sforii: urmărește jumătatea drumului, cu întârziere; când sfoara
      // e mai scurtă decât lungimea ei (nodul împins în sus) face burtă
      const lung = Math.hypot(s.x, s.y - 16);
      const slab = Math.max(0, L - 16 - lung);
      const tx = s.x / 2 + slab * 0.35;
      const ty = (s.y - 16) / 2 + slab * 0.4;
      s.mvx += (-260 * (s.mx - tx) - 15 * s.mvx) * dt;
      s.mvy += (-260 * (s.my - ty) - 15 * s.mvy) * dt;
      s.mx += s.mvx * dt;
      s.my += s.mvy * dt;
    };

    const inRepaus = () =>
      !trage &&
      Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.mvx) + Math.abs(s.mvy) < 3 &&
      Math.abs(s.x) < 0.4 &&
      Math.abs(s.y - L) < 0.4;

    const bucla = (t: number) => {
      const dt = Math.min(0.033, (t - (ultim || t)) / 1000 || 0.016);
      ultim = t;
      pas(dt);
      deseneaza();
      if (inRepaus()) {
        s.x = 0;
        s.y = L;
        deseneaza();
        raf = 0;
        ultim = 0;
        return;
      }
      raf = requestAnimationFrame(bucla);
    };

    const trezeste = () => {
      if (!raf && !fara) raf = requestAnimationFrame(bucla);
    };

    const ascundeIndiciul = () => {
      setIndiciu(false);
      try {
        localStorage.setItem(CHEIE_INDICIU, '1');
      } catch {
        /* nimic */
      }
    };

    const comuta = () => {
      const r = nod.getBoundingClientRect();
      schimbaTema({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      ascundeIndiciul();
    };

    /* ---- tras cu mâna ---- */
    const jos = (e: PointerEvent) => {
      if (e.button > 0) return;
      tocmaiTras = false;
      nod.setPointerCapture(e.pointerId);
      trage = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: s.x, oy: s.y, t: performance.now(), mutat: false };
      s.vx = 0;
      s.vy = 0;
      trezeste();
    };

    const muta = (e: PointerEvent) => {
      if (!trage || e.pointerId !== trage.id) return;
      const dx = e.clientX - trage.sx;
      const dy = e.clientY - trage.sy;
      if (Math.hypot(dx, dy) > 4) trage.mutat = true;
      const acum = performance.now();
      const dt = Math.max(0.008, (acum - trage.t) / 1000);
      const nx = limita(trage.ox + dx, -90, 90);
      const ny = limita(trage.oy + dy, L - 40, L + 190);
      s.vx = (nx - s.x) / dt;
      s.vy = (ny - s.y) / dt;
      s.x = nx;
      s.y = ny;
      trage.t = acum;
      if (fara) {
        s.mx = s.x / 2;
        s.my = (s.y - 16) / 2;
        deseneaza();
      }
      trezeste();
    };

    const sus = (e: PointerEvent) => {
      if (!trage || e.pointerId !== trage.id) return;
      const mutat = trage.mutat;
      trage = null;
      s.vx = limita(s.vx, -900, 900);
      s.vy = limita(s.vy, -900, 900);
      if (mutat) {
        tocmaiTras = true;
        if (s.y - L > 56) comuta();
      }
      if (fara) {
        s.x = 0;
        s.y = L;
        s.mx = 0;
        s.my = (L - 16) / 2;
        deseneaza();
      }
      trezeste();
    };

    /* ---- click sau tastatură: o smucitură scurtă ---- */
    const click = () => {
      if (tocmaiTras) {
        tocmaiTras = false;
        return;
      }
      if (fara) {
        comuta();
        return;
      }
      s.vy = 820;
      trezeste();
      window.setTimeout(comuta, 150);
    };

    /* ---- curentul de aer de la derulare ---- */
    let yAnterior = window.scrollY;
    const deruleaza = () => {
      const d = window.scrollY - yAnterior;
      yAnterior = window.scrollY;
      if (trage || fara) return;
      s.vx = limita(s.vx - limita(d * 1.2, -160, 160), -320, 320);
      trezeste();
    };

    const redimensioneaza = () => {
      L = lungime();
      trezeste();
      if (fara) {
        s.y = L;
        deseneaza();
      }
    };

    nod.addEventListener('pointerdown', jos);
    nod.addEventListener('pointermove', muta);
    nod.addEventListener('pointerup', sus);
    nod.addEventListener('pointercancel', sus);
    nod.addEventListener('click', click);
    window.addEventListener('scroll', deruleaza, { passive: true });
    window.addEventListener('resize', redimensioneaza);

    s.y = L;
    s.my = (L - 16) / 2;
    deseneaza();
    setGata(true);

    // o legănare mică la intrare, ca să se vadă că e vie
    const salut = window.setTimeout(() => {
      s.vx = 240;
      trezeste();
    }, 1400);

    let vazut = false;
    try {
      vazut = localStorage.getItem(CHEIE_INDICIU) === '1';
    } catch {
      vazut = true;
    }
    const arata = vazut ? 0 : window.setTimeout(() => setIndiciu(true), 3200);
    const ascunde = vazut ? 0 : window.setTimeout(() => setIndiciu(false), 12000);

    return () => {
      nod.removeEventListener('pointerdown', jos);
      nod.removeEventListener('pointermove', muta);
      nod.removeEventListener('pointerup', sus);
      nod.removeEventListener('pointercancel', sus);
      nod.removeEventListener('click', click);
      window.removeEventListener('scroll', deruleaza);
      window.removeEventListener('resize', redimensioneaza);
      window.clearTimeout(salut);
      window.clearTimeout(arata);
      window.clearTimeout(ascunde);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const luminos = tema === 'light';

  return (
    <div className={`cord ${gata ? 'is-ready' : ''}`}>
      <svg className="cord__svg" viewBox="-160 0 320 440" width="320" height="440" aria-hidden="true">
        <path ref={rope} className="cord__rope" d="M0 0 Q0 58 0 116" />
        <path ref={twist} className="cord__rope cord__rope--twist" d="M0 0 Q0 58 0 116" />
      </svg>

      <button
        ref={knob}
        type="button"
        role="switch"
        aria-checked={luminos}
        aria-label="Mod luminos"
        title={luminos ? 'Trage ca să stingi lumina' : 'Trage ca să aprinzi lumina'}
        data-cursor={luminos ? 'STINGE' : 'APRINDE'}
        className="cord__knob"
      >
        <span className="cord__bead" />
      </button>

      <span className={`cord__hint ${indiciu ? 'is-on' : ''}`} aria-hidden="true">
        trage de sfoară
        <svg viewBox="0 0 40 20" width="34" height="17">
          <path d="M2 4 C 14 18, 26 18, 36 10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M31 7 L37 10 L32 14" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
    </div>
  );
};
