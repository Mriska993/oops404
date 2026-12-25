import React, { useEffect, useRef, useState } from 'react';

/*
  Ciornele. Orice proiect începe cu o grămadă de foi mototolite, așa că în
  subsol stau câteva. Le prinzi, le arunci, se lovesc între ele și de pereți.
  Dacă nimerești coșul, se numără.

  Fizică simplă, desenată pe canvas: gravitație, ricoșeu, frecare pe podea,
  ciocniri între bile. Fiecare bilă e „mototolită" o singură dată, la pornire,
  într-un canvas separat (contur neregulat, fețe umbrite, cute), apoi doar se
  rotește. Bucla se oprește când totul stă pe loc sau când banda nu se vede.
*/

import { useT } from '../../lib/lang';

type Bila = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  va: number;
  sprite: HTMLCanvasElement;
  tinut: boolean;
  intrat: number; // >0: tocmai a intrat la coș, se stinge
};

const MESAJE_EN: Record<number, string> = {
  1: 'First draft. This is how every project starts.',
  3: 'Three. One more and we have an idea.',
  5: 'Five! We almost know what we are doing.',
  8: 'Eight drafts. That is already a meeting.',
  12: 'Twelve. No clue, but somehow it works.',
  20: 'Twenty. Hired. When can you start?',
};

const MESAJE: Record<number, string> = {
  1: 'Prima ciornă. Așa începe orice proiect.',
  3: 'Trei. Încă una și avem o idee.',
  5: 'Cinci! Aproape că știm ce facem.',
  8: 'Opt ciorne. Asta e deja o ședință.',
  12: 'Doisprezece. No clue, but somehow it works.',
  20: 'Douăzeci. Angajat. Când poți începe?',
};

/** un generator determinist, ca bilele să arate la fel la fiecare vizită */
const aleator = (samanta: number) => {
  let s = samanta >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

const HARTII = [
  { baza: '#F3F0E9', umbra: '#B8B1A3', tus: null },
  { baza: '#FBFAF6', umbra: '#BDB8AE', tus: 'linii' },
  { baza: '#EFEBE2', umbra: '#ADA595', tus: 'ember' },
  { baza: '#F6F3EC', umbra: '#B3AC9E', tus: 'text' },
  { baza: '#E9E4D9', umbra: '#A39B8A', tus: 'ember' },
] as const;

const mototoleste = (r: number, samanta: number, dpr: number): HTMLCanvasElement => {
  const rnd = aleator(samanta * 9973 + 17);
  const hartie = HARTII[samanta % HARTII.length];
  const marime = Math.ceil((r * 2 + 6) * dpr);
  const c = document.createElement('canvas');
  c.width = marime;
  c.height = marime;
  const ctx = c.getContext('2d')!;
  ctx.scale(dpr, dpr);
  ctx.translate(r + 3, r + 3);

  // conturul: un poligon strâmb
  const n = 13 + Math.floor(rnd() * 6);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const u = (i / n) * Math.PI * 2 + (rnd() - 0.5) * 0.35;
    const rr = r * (0.84 + rnd() * 0.17);
    pts.push([Math.cos(u) * rr, Math.sin(u) * rr]);
  }
  const contur = () => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  };

  // baza: lumină din stânga-sus
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.45, hartie.baza);
  g.addColorStop(1, hartie.umbra);
  contur();
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  contur();
  ctx.clip();

  // tușul de pe foaie, înainte de cute: rânduri, text, o pată ember
  if (hartie.tus === 'linii') {
    ctx.strokeStyle = 'rgba(70,90,120,0.22)';
    ctx.lineWidth = 0.8;
    const unghi = rnd() * Math.PI;
    for (let k = -4; k <= 4; k++) {
      ctx.beginPath();
      const o = k * r * 0.24;
      ctx.moveTo(Math.cos(unghi) * -r + Math.sin(unghi) * o, Math.sin(unghi) * -r - Math.cos(unghi) * o);
      ctx.lineTo(Math.cos(unghi) * r + Math.sin(unghi) * o, Math.sin(unghi) * r - Math.cos(unghi) * o);
      ctx.stroke();
    }
  } else if (hartie.tus === 'text') {
    ctx.fillStyle = 'rgba(27,25,23,0.28)';
    for (let k = 0; k < 6; k++) {
      const w = r * (0.5 + rnd() * 0.9);
      ctx.fillRect(-r * 0.7 + rnd() * r * 0.2, -r * 0.6 + k * r * 0.22, w, r * 0.06);
    }
  } else if (hartie.tus === 'ember') {
    ctx.strokeStyle = 'rgba(228,80,31,0.75)';
    ctx.lineWidth = Math.max(1, r * 0.05);
    ctx.beginPath();
    const ox = (rnd() - 0.5) * r * 0.6;
    const oy = (rnd() - 0.5) * r * 0.6;
    ctx.moveTo(ox - r * 0.5, oy);
    for (let k = 0; k < 5; k++) {
      ctx.quadraticCurveTo(ox - r * 0.4 + k * r * 0.25, oy + (k % 2 ? -1 : 1) * r * 0.3, ox - r * 0.3 + k * r * 0.25, oy);
    }
    ctx.stroke();
  }

  // fețele: evantaie din câteva puncte interioare, fiecare felie umbrită altfel
  for (let k = 0; k < 3; k++) {
    const cx = (rnd() - 0.5) * r * 0.9;
    const cy = (rnd() - 0.5) * r * 0.9;
    for (let i = 0; i < n; i++) {
      if (rnd() < 0.35) continue;
      const [ax, ay] = pts[i];
      const [bx, by] = pts[(i + 1) % n];
      const mijloc = Math.atan2((ay + by) / 2 - cy, (ax + bx) / 2 - cx);
      // fața întoarsă spre lumină (stânga-sus) se luminează, cealaltă se umbrește
      const lum = Math.cos(mijloc - (-Math.PI * 0.75));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.closePath();
      ctx.fillStyle = lum > 0 ? `rgba(255,255,255,${(lum * 0.28).toFixed(3)})` : `rgba(40,32,24,${(-lum * 0.2).toFixed(3)})`;
      ctx.fill();
    }
  }

  // cutele: linii frânte, cu o margine de lumină lângă fiecare
  for (let k = 0; k < 7; k++) {
    let x = (rnd() - 0.5) * r * 1.6;
    let y = (rnd() - 0.5) * r * 1.6;
    const segmente: [number, number][] = [[x, y]];
    for (let j = 0; j < 3; j++) {
      x += (rnd() - 0.5) * r * 0.9;
      y += (rnd() - 0.5) * r * 0.9;
      segmente.push([x, y]);
    }
    ctx.beginPath();
    segmente.forEach(([sx, sy], i) => (i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy)));
    ctx.strokeStyle = 'rgba(30,24,18,0.22)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.beginPath();
    segmente.forEach(([sx, sy], i) => (i ? ctx.lineTo(sx + 0.9, sy + 0.9) : ctx.moveTo(sx + 0.9, sy + 0.9)));
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  // umbra proprie, pe marginea din dreapta-jos
  const u = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.5, 0, 0, r * 1.1);
  u.addColorStop(0, 'rgba(0,0,0,0)');
  u.addColorStop(1, 'rgba(30,22,14,0.32)');
  ctx.fillStyle = u;
  ctx.fillRect(-r - 3, -r - 3, r * 2 + 6, r * 2 + 6);
  ctx.restore();

  contur();
  ctx.strokeStyle = 'rgba(40,32,24,0.28)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  return c;
};

export const PaperToss: React.FC = () => {
  const banda = useRef<HTMLDivElement>(null);
  const panza = useRef<HTMLCanvasElement>(null);
  const cos = useRef<HTMLDivElement>(null);
  const [scor, setScor] = useState(0);
  const t = useT();
  const [mesaj, setMesaj] = useState<number | null>(null);

  useEffect(() => {
    const el = banda.current!;
    const canvas = panza.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const fara = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let bile: Bila[] = [];
    let raf = 0;
    let ultim = 0;
    let vizibil = false;
    let pornit = false;
    let puncte = 0;
    let tinuta: { b: Bila; id: number; ox: number; oy: number; px: number; py: number; t: number } | null = null;

    // coșul: dreptunghi în dreapta-jos, cu gura deschisă în sus
    const gura = { x: 0, y: 0, w: 0, h: 0 };

    const masoara = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      const cr = cos.current?.getBoundingClientRect();
      if (cr) {
        gura.x = cr.left - r.left;
        gura.y = cr.top - r.top;
        gura.w = cr.width;
        gura.h = cr.height;
      }
    };

    const creeaza = () => {
      const mic = W < 640;
      const n = mic ? 5 : 8;
      const rnd = aleator(404);
      const baza = Math.max(18, Math.min(32, W / 40));
      bile = Array.from({ length: n }, (_, i) => {
        const r = baza * (0.8 + rnd() * 0.45);
        return {
          x: r + rnd() * (W * 0.62 - 2 * r),
          y: fara ? H - r : -r - rnd() * H * 0.9,
          vx: (rnd() - 0.5) * 120,
          vy: 0,
          r,
          a: rnd() * Math.PI * 2,
          va: (rnd() - 0.5) * 4,
          sprite: mototoleste(r, i + 1, dpr),
          tinut: false,
          intrat: 0,
        };
      });
    };

    const deseneaza = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const b of bile) {
        // umbra de pe podea: mai mică și mai ștearsă cu cât bila e mai sus
        const sus = Math.max(0, H - b.y - b.r);
        const f = Math.max(0, 1 - sus / (H * 0.8));
        if (f > 0.02 && !b.intrat) {
          ctx.fillStyle = `rgba(0,0,0,${(0.22 * f).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(b.x + 4, H - 3, b.r * (0.5 + 0.5 * f), b.r * 0.16 * (0.5 + 0.5 * f), 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (const b of bile) {
        ctx.save();
        if (b.intrat) ctx.globalAlpha = Math.max(0, b.intrat);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.a);
        const s = b.sprite.width / dpr;
        ctx.drawImage(b.sprite, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
    };

    const respawn = (b: Bila) => {
      b.x = b.r + Math.random() * W * 0.4;
      b.y = -b.r * 2;
      b.vx = 60 + Math.random() * 160;
      b.vy = 0;
      b.intrat = 0;
    };

    const inscrie = () => {
      puncte += 1;
      setScor(puncte);
      if (MESAJE[puncte]) setMesaj(puncte);
    };

    const pas = (dt: number) => {
      const G = 2300;
      for (const b of bile) {
        if (b.intrat) {
          b.intrat -= dt * 3;
          b.y += 140 * dt;
          if (b.intrat <= 0) respawn(b);
          continue;
        }
        if (b.tinut) continue;
        const yAnterior = b.y;
        b.vy += G * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt;

        if (gura.w) {
          const stanga = gura.x;
          const dreapta = gura.x + gura.w;

          // a intrat: centrul bilei trece prin linia gurii, între cele două margini
          if (b.vy > 0 && yAnterior < gura.y && b.y >= gura.y && b.x > stanga && b.x < dreapta) {
            b.intrat = 1;
            inscrie();
            continue;
          }

          // marginile gurii sunt două colțuri: bila ricoșează de ele, nu le traversează
          for (const cx of [stanga, dreapta]) {
            const dx = b.x - cx;
            const dy = b.y - gura.y;
            const d = Math.hypot(dx, dy);
            if (d > 0 && d < b.r * 0.9) {
              const nx = dx / d;
              const ny = dy / d;
              b.x = cx + nx * b.r * 0.9;
              b.y = gura.y + ny * b.r * 0.9;
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) {
                b.vx -= 1.5 * vn * nx;
                b.vy -= 1.5 * vn * ny;
              }
            }
          }

          // în afara coșului, pereții lui laterali sunt solizi
          if (b.y > gura.y) {
            if (b.x > stanga - b.r && b.x <= stanga) {
              b.x = stanga - b.r;
              b.vx = -Math.abs(b.vx) * 0.5;
            } else if (b.x < dreapta + b.r && b.x >= dreapta) {
              b.x = dreapta + b.r;
              b.vx = Math.abs(b.vx) * 0.5;
            }
          }
        }

        // pereți și podea
        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx = Math.abs(b.vx) * 0.55;
        } else if (b.x + b.r > W) {
          b.x = W - b.r;
          b.vx = -Math.abs(b.vx) * 0.55;
        }
        if (b.y + b.r > H) {
          b.y = H - b.r;
          b.vy = -Math.abs(b.vy) * 0.42;
          if (Math.abs(b.vy) < 40) b.vy = 0;
          b.vx *= 0.97;
          b.va = b.vx / b.r;
        }
        if (b.y - b.r < -H) {
          b.y = -H + b.r;
          b.vy = Math.abs(b.vy) * 0.3;
        }
      }

      // ciocniri între bile
      for (let i = 0; i < bile.length; i++) {
        const a = bile[i];
        if (a.intrat) continue;
        for (let j = i + 1; j < bile.length; j++) {
          const b = bile[j];
          if (b.intrat) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const min = (a.r + b.r) * 0.92;
          const d2 = dx * dx + dy * dy;
          if (d2 === 0 || d2 > min * min) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const suprapus = min - d;
          const ma = a.tinut ? 0 : a.r * a.r;
          const mb = b.tinut ? 0 : b.r * b.r;
          const tot = ma + mb || 1;
          a.x -= nx * suprapus * (ma / tot);
          a.y -= ny * suprapus * (ma / tot);
          b.x += nx * suprapus * (mb / tot);
          b.y += ny * suprapus * (mb / tot);
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rel < 0) {
            const imp = (-(1 + 0.45) * rel) / ((ma ? 1 / ma : 0) + (mb ? 1 / mb : 0) || 1);
            if (ma) {
              a.vx -= (imp / ma) * nx;
              a.vy -= (imp / ma) * ny;
              a.va -= rel * 0.004;
            }
            if (mb) {
              b.vx += (imp / mb) * nx;
              b.vy += (imp / mb) * ny;
              b.va += rel * 0.004;
            }
          }
        }
      }
    };

    const linistit = () =>
      !tinuta && bile.every((b) => !b.intrat && Math.abs(b.vx) < 6 && Math.abs(b.vy) < 6 && b.y + b.r >= H - 1);

    const bucla = (t: number) => {
      const dt = Math.min(0.025, (t - (ultim || t)) / 1000 || 0.016);
      ultim = t;
      // două sub-pași: la aruncări rapide, bilele nu trec una prin alta
      pas(dt / 2);
      pas(dt / 2);
      deseneaza();
      if ((!vizibil && !tinuta) || linistit()) {
        raf = 0;
        ultim = 0;
        return;
      }
      raf = requestAnimationFrame(bucla);
    };

    const trezeste = () => {
      if (!raf && !fara) raf = requestAnimationFrame(bucla);
    };

    /* ---- prinde și aruncă ---- */
    const local = (e: { clientX: number; clientY: number }) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const subPunct = (x: number, y: number) => {
      for (let i = bile.length - 1; i >= 0; i--) {
        const b = bile[i];
        if (!b.intrat && Math.hypot(b.x - x, b.y - y) < b.r * 1.1) return b;
      }
      return null;
    };

    const jos = (e: PointerEvent) => {
      const { x, y } = local(e);
      const b = subPunct(x, y);
      if (!b) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      b.tinut = true;
      b.vx = 0;
      b.vy = 0;
      tinuta = { b, id: e.pointerId, ox: b.x - x, oy: b.y - y, px: x, py: y, t: performance.now() };
      canvas.classList.add('is-grabbing');
      trezeste();
    };

    const misca = (e: PointerEvent) => {
      const { x, y } = local(e);
      if (!tinuta) {
        if (e.pointerType === 'mouse') {
          const peste = !!subPunct(x, y);
          canvas.classList.toggle('is-over', peste);
          if (peste) canvas.dataset.cursor = 'PRINDE';
          else delete canvas.dataset.cursor;
        }
        return;
      }
      if (e.pointerId !== tinuta.id) return;
      const acum = performance.now();
      const dt = Math.max(0.008, (acum - tinuta.t) / 1000);
      const b = tinuta.b;
      const nx = Math.max(b.r, Math.min(W - b.r, x + tinuta.ox));
      const ny = Math.max(-H, Math.min(H - b.r, y + tinuta.oy));
      b.vx = b.vx * 0.4 + ((nx - b.x) / dt) * 0.6;
      b.vy = b.vy * 0.4 + ((ny - b.y) / dt) * 0.6;
      b.va = b.vx / b.r;
      b.x = nx;
      b.y = ny;
      tinuta.t = acum;
      if (fara) deseneaza();
    };

    const sus = (e: PointerEvent) => {
      if (!tinuta || e.pointerId !== tinuta.id) return;
      const b = tinuta.b;
      b.tinut = false;
      const v = Math.hypot(b.vx, b.vy);
      if (v > 3600) {
        b.vx *= 3600 / v;
        b.vy *= 3600 / v;
      }
      tinuta = null;
      canvas.classList.remove('is-grabbing');
      trezeste();
    };

    // pe telefon: atingerea pe o bilă nu derulează pagina; în rest, da
    const atinge = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const { x, y } = local(t);
      if (subPunct(x, y)) e.preventDefault();
    };

    const io = new IntersectionObserver(
      ([intrare]) => {
        vizibil = intrare.isIntersecting;
        if (vizibil && !pornit) {
          pornit = true;
          masoara();
          creeaza();
          deseneaza();
        }
        if (vizibil) trezeste();
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    const ro = new ResizeObserver(() => {
      if (!pornit) return;
      masoara();
      for (const b of bile) {
        b.x = Math.min(Math.max(b.x, b.r), W - b.r);
        b.y = Math.min(b.y, H - b.r);
      }
      deseneaza();
      trezeste();
    });
    ro.observe(el);

    canvas.addEventListener('pointerdown', jos);
    canvas.addEventListener('pointermove', misca);
    canvas.addEventListener('pointerup', sus);
    canvas.addEventListener('pointercancel', sus);
    canvas.addEventListener('touchstart', atinge, { passive: false });

    return () => {
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', jos);
      canvas.removeEventListener('pointermove', misca);
      canvas.removeEventListener('pointerup', sus);
      canvas.removeEventListener('pointercancel', sus);
      canvas.removeEventListener('touchstart', atinge);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={banda} className="toss">
      <p className="toss__word display" aria-hidden="true">
        <em>Oops.</em>
      </p>

      <div className="toss__hud">
        <div>
          <span className="eyebrow block">{t('Pauză de ciorne', 'Draft break')}</span>
          <span className="meta mt-2 block">
            {t('La coș', 'In the bin')}: <span className="text-white">{scor}</span>
          </span>
        </div>
        <p className="toss__msg" aria-live="polite">
          {mesaj !== null
            ? t(MESAJE[mesaj], MESAJE_EN[mesaj])
            : t('Prinde o ciornă și arunc-o la coș.', 'Grab a draft and toss it in the bin.')}
        </p>
      </div>

      <div ref={cos} className="toss__bin" aria-hidden="true">
        <svg viewBox="0 0 100 120" preserveAspectRatio="none">
          <path d="M4 4 L14 116 L86 116 L96 4" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d="M1 4 L99 4" fill="none" stroke="currentColor" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
          {[26, 42, 58, 74].map((x) => (
            <path
              key={x}
              d={`M${x} 14 L${x + (x - 50) * -0.08} 106`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="toss__binlabel">{t('coș', 'bin')}</span>
      </div>

      <canvas ref={panza} className="toss__canvas" aria-label={t('Joc: ciorne mototolite pe care le poți arunca la coș', 'Game: crumpled drafts you can toss into the bin')} role="img" />
    </div>
  );
};
