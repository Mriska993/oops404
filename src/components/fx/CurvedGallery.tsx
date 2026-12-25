import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../types';
import { useT } from '../../lib/lang';

/*
  Peretele curb.

  Stai în mijlocul unui cilindru și ai poze cu proiectele pe pereți: 10 coloane
  de câte 3, de jur împrejur. Tragi și cilindrul se rotește în jurul tău; mouse-ul
  te face să te uiți puțin în sus, în jos și în lateral. Un click pe o poză
  deschide studiul de caz al proiectului.

  Geometria e toată în CSS (vezi `.cg` în index.css): camera stă exact în
  centrul cilindrului, deci ce vezi depinde doar de unghiuri, nu de rază. De
  aceea totul se calculează din lățimea ecranului, fără să măsurăm nimic în JS.
  JS-ul doar rotește (`--spin`, `--tilt`) și ascunde coloanele din spatele
  camerei, care altfel s-ar desena răsturnate.
*/

const COLOANE = 10;
const RANDURI = 3;
const PAS = 360 / COLOANE;
const UNGHI_RAND = 22;
/** peste unghiul ăsta, o coloană e în spatele camerei și se ascunde */
const CULL = 80;

type Placa = { project: Project; index: number; delay: number };

const normalizeaza = (a: number) => {
  let x = ((a + 180) % 360 + 360) % 360 - 180;
  if (x === -180) x = 180;
  return x;
};

/** proiectul de pe rândul din mijloc al coloanei `c` */
const proiectDin = (c: number, P: number) => (c + 2) % P;

const ascunsaLaStart = (c: number) => Math.abs(normalizeaza(c * PAS)) > CULL;

export const CurvedGallery: React.FC<{
  projects: Project[];
  onOpenProject: (p: Project) => void;
}> = ({ projects, onOpenProject }) => {
  const t = useT();
  const P = projects.length;
  const scena = useRef<HTMLDivElement>(null);
  const inel = useRef<HTMLDivElement>(null);
  const motor = useRef<{ mergiLa: (k: number) => void; pas: (dir: 1 | -1) => void } | null>(null);
  const [fata, setFata] = useState(0);

  const coloane: Placa[][] = useMemo(
    () =>
      Array.from({ length: COLOANE }, (_, c) =>
        Array.from({ length: RANDURI }, (_, r) => {
          const index = (c + r * 2) % P;
          const project = projects[index];
          // fiecare placă începe derularea din alt punct, ca să nu meargă toate la unison
          return { project, index, delay: (c * 7 + r * 5) % 18 };
        })
      ),
    [projects, P]
  );

  useEffect(() => {
    const st = scena.current!;
    const ring = inel.current!;
    const cols = Array.from(ring.querySelectorAll<HTMLElement>('[data-col]'));
    const fara = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let spin = 0;
    let vel = 0;
    let tinta: number | null = null;
    let tilt = 0;
    let tiltT = 0;
    let yaw = 0;
    let yawT = 0;
    let trage = false;
    let capturat = false;
    let mutat = 0;
    let xAnterior = 0;
    let yAnterior = 0;
    let pauza = 0;
    let vizibil = false;
    let raf = 0;
    let ultim = 0;
    let fataCurenta = 0;

    const gradePePx = () => {
      const w = st.clientWidth || window.innerWidth;
      const jumatate = w >= 1024 ? 45 : w >= 640 ? 35 : 25;
      return ((2 * jumatate) / w) * 0.9;
    };

    const celMaiAproape = (s: number) => Math.round(s / PAS) * PAS;

    const aplica = () => {
      const s = spin + yaw;
      ring.style.setProperty('--spin', `${s.toFixed(3)}deg`);
      ring.style.setProperty('--tilt', `${tilt.toFixed(3)}deg`);
      let best = 0;
      let bestD = 999;
      for (let c = 0; c < cols.length; c++) {
        const e = normalizeaza(c * PAS + s);
        const ascunsa = Math.abs(e) > CULL;
        const el = cols[c];
        if (ascunsa !== (el.style.visibility === 'hidden')) el.style.visibility = ascunsa ? 'hidden' : '';
        const d = Math.abs(normalizeaza(c * PAS + spin));
        if (d < bestD) {
          bestD = d;
          best = c;
        }
      }
      if (best !== fataCurenta) {
        fataCurenta = best;
        setFata(best);
      }
    };

    const bucla = (t: number) => {
      const dt = Math.min(0.05, (t - (ultim || t)) / 1000);
      ultim = t;

      if (!trage) {
        if (tinta !== null) {
          const d = tinta - spin;
          spin += d * Math.min(1, dt * 7);
          if (Math.abs(d) < 0.03) {
            spin = tinta;
            tinta = null;
          }
        } else if (Math.abs(vel) > 0.02) {
          spin += vel;
          vel *= 0.94;
          if (Math.abs(vel) < 0.12) {
            vel = 0;
            tinta = celMaiAproape(spin);
          }
        } else if (!fara && performance.now() > pauza) {
          // se învârte singur, încet, cât nu-l atinge nimeni
          spin -= 3.2 * dt;
        }
      }
      tilt += (tiltT - tilt) * Math.min(1, dt * 5);
      yaw += (yawT - yaw) * Math.min(1, dt * 5);

      aplica();
      raf = vizibil ? requestAnimationFrame(bucla) : 0;
    };

    const trezeste = () => {
      if (!raf && vizibil) {
        ultim = 0;
        raf = requestAnimationFrame(bucla);
      }
    };

    /* ---- tras ---- */
    const jos = (e: PointerEvent) => {
      if (e.button > 0) return;
      trage = true;
      capturat = false;
      mutat = 0;
      xAnterior = e.clientX;
      yAnterior = e.clientY;
      vel = 0;
      tinta = null;
      trezeste();
    };

    const misca = (e: PointerEvent) => {
      if (!trage) {
        if (e.pointerType !== 'mouse') return;
        const r = st.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        yawT = nx * -7;
        tiltT = ny * 7;
        trezeste();
        return;
      }
      const dx = e.clientX - xAnterior;
      const dy = e.clientY - yAnterior;
      xAnterior = e.clientX;
      yAnterior = e.clientY;
      mutat += Math.abs(dx) + Math.abs(dy);
      if (mutat > 6 && !capturat) {
        capturat = true;
        st.setPointerCapture(e.pointerId);
        st.classList.add('is-dragging');
      }
      // peretele urmează degetul: tras spre dreapta, fețele se duc spre dreapta
      const d = -dx * gradePePx();
      spin += d;
      vel = vel * 0.4 + d * 0.6;
      trezeste();
    };

    const sus = () => {
      if (!trage) return;
      trage = false;
      st.classList.remove('is-dragging');
      pauza = performance.now() + 3500;
      if (Math.abs(vel) < 0.12) tinta = celMaiAproape(spin);
      trezeste();
    };

    const iese = () => {
      yawT = 0;
      tiltT = 0;
      trezeste();
    };

    const rotita = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      spin += e.deltaX * gradePePx() * 0.6;
      vel = 0;
      tinta = null;
      pauza = performance.now() + 3500;
      window.clearTimeout(snapRotita);
      snapRotita = window.setTimeout(() => {
        tinta = celMaiAproape(spin);
        trezeste();
      }, 160);
      trezeste();
    };
    let snapRotita = 0;

    // click fără tras: îl lăsăm să ajungă la placă. După un tras: nu.
    const clickCapturat = (e: MouseEvent) => {
      if (mutat > 6) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    motor.current = {
      mergiLa: (k: number) => {
        let best = spin;
        let bestD = Infinity;
        for (let c = 0; c < COLOANE; c++) {
          if (proiectDin(c, P) !== k) continue;
          const baza = -c * PAS;
          const t = baza + Math.round((spin - baza) / 360) * 360;
          if (Math.abs(t - spin) < bestD) {
            bestD = Math.abs(t - spin);
            best = t;
          }
        }
        tinta = best;
        vel = 0;
        pauza = performance.now() + 5000;
        trezeste();
      },
      pas: (dir) => {
        tinta = celMaiAproape(tinta ?? spin) - dir * PAS;
        vel = 0;
        pauza = performance.now() + 5000;
        trezeste();
      },
    };

    const io = new IntersectionObserver(([intrare]) => {
      vizibil = intrare.isIntersecting;
      st.classList.toggle('is-paused', !vizibil);
      trezeste();
    });
    io.observe(st);

    st.addEventListener('pointerdown', jos);
    st.addEventListener('pointermove', misca);
    st.addEventListener('pointerup', sus);
    st.addEventListener('pointercancel', sus);
    st.addEventListener('pointerleave', iese);
    st.addEventListener('wheel', rotita, { passive: false });
    st.addEventListener('click', clickCapturat, true);

    aplica();

    return () => {
      io.disconnect();
      st.removeEventListener('pointerdown', jos);
      st.removeEventListener('pointermove', misca);
      st.removeEventListener('pointerup', sus);
      st.removeEventListener('pointercancel', sus);
      st.removeEventListener('pointerleave', iese);
      st.removeEventListener('wheel', rotita);
      st.removeEventListener('click', clickCapturat, true);
      window.clearTimeout(snapRotita);
      if (raf) cancelAnimationFrame(raf);
      motor.current = null;
    };
  }, [P]);

  const curent = projects[proiectDin(fata, P)];
  const indexCurent = proiectDin(fata, P);

  const tasta = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      motor.current?.pas(-1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      motor.current?.pas(1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenProject(curent);
    }
  };

  return (
    <div className="cg">
      <div
        ref={scena}
        className="cg__stage"
        tabIndex={0}
        role="group"
        aria-roledescription="galerie 3D"
        aria-label={t(
          `Galerie de proiecte. Acum în față: ${curent.title}. Săgețile stânga și dreapta o rotesc, Enter deschide proiectul.`,
          `Project gallery. Now in front: ${curent.title}. Left and right arrows rotate it, Enter opens the project.`
        )}
        data-cursor="TRAGE"
        onKeyDown={tasta}
      >
        <div ref={inel} className="cg__ring">
          {coloane.map((col, c) => (
            <div
              key={c}
              data-col={c}
              className={`cg__col ${c === fata ? 'is-front' : ''}`}
              style={
                {
                  '--a': `${c * PAS}deg`,
                  visibility: ascunsaLaStart(c) ? 'hidden' : undefined,
                } as React.CSSProperties
              }
            >
              {col.map((pl, r) => (
                <button
                  key={r}
                  type="button"
                  tabIndex={-1}
                  className="cg__tile"
                  style={{ '--b': `${(r - 1) * UNGHI_RAND}deg`, '--d': pl.delay } as React.CSSProperties}
                  onClick={() => onOpenProject(pl.project)}
                  data-cursor="DESCHIDE"
                  aria-label={t(`Studiul de caz ${pl.project.title}`, `Case study ${pl.project.title}`)}
                >
                  {pl.project.shot && (
                    <img
                      src={pl.project.shot.replace(/\.webp$/, '-640.webp')}
                      srcSet={`${pl.project.shot.replace(/\.webp$/, '-640.webp')} 640w, ${pl.project.shot} 1200w`}
                      sizes="(min-width: 1024px) 560px, 420px"
                      alt=""
                      width={1200}
                      height={3833}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  )}
                  <span className="cg__tag">{pl.project.title}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="cg__vignette" aria-hidden="true" />

        <div className="cg__hud" aria-hidden="true">
          <span className="meta">{t('Trage ca să te uiți în jur', 'Drag to look around')} ↔</span>
          <span className="meta">
            <span className="gilt">{String(indexCurent + 1).padStart(2, '0')}</span> / {String(P).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="shell">
        <div className="cg__caption">
          <div key={curent.id} className="cg__now">
            <p className="meta">
              <span className="gilt">{String(indexCurent + 1).padStart(2, '0')}</span> &nbsp;/&nbsp;{' '}
              {curent.categoryLabel}
              {curent.status === 'in_progress' && t(' · în lucru', ' · in progress')}
            </p>
            <h3 className="display mt-3 text-[clamp(1.64rem,4.8vw,2.96rem)] text-white">{curent.title}</h3>
            <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-muted">{curent.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <button type="button" onClick={() => onOpenProject(curent)} className="btn btn--solid">
              {t('Povestea proiectului', 'The project story')}
            </button>
            {curent.liveUrl && (
              <a href={curent.liveUrl} target="_blank" rel="noreferrer" className="btn" data-cursor="DESCHIDE ↗">
                {curent.liveUrl.replace(/^https?:\/\//, '')} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <ol className="cg__index" aria-label={t('Toate proiectele', 'All projects')}>
          {projects.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => motor.current?.mergiLa(i)}
                className={`cg__pick ${i === indexCurent ? 'is-active' : ''}`}
                aria-current={i === indexCurent ? 'true' : undefined}
              >
                <span className="meta gilt">{String(i + 1).padStart(2, '0')}</span>
                <span>{p.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
