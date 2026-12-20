import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Images, Pause, Play, X } from 'lucide-react';
import { SITE } from '../data/site';
import { FrameBar } from './SiteFrame';

const path = '/demo/fracture/';

export const Demo: React.FC = () => {
  const clip = useRef<HTMLVideoElement>(null);
  const gallery = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState<boolean | null>(null);
  const [showCollage, setShowCollage] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.5;
      setVisible(inView);
      if (!inView) setManual(null);
    }, { threshold: [0, 0.5] });
    observer.observe(clip.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = clip.current!;
    const allowMotion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const auto = allowMotion && (hover || matchMedia('(hover: none)').matches);
    if (visible && !showCollage && (manual ?? auto)) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [visible, hover, manual, showCollage]);

  return (
    <section id="demo" aria-labelledby="demo-heading" className="scroll-mt-20 border-t border-line-soft py-20 sm:py-24">
      <div className="shell">
        <div className="reveal mb-9 flex items-baseline justify-between gap-4 border-b border-line-soft pb-5">
          <h2 className="eyebrow" id="demo-heading">Demo</h2>
          <span className="meta">Concepte interactive</span>
        </div>

        <article className="reveal grid items-center gap-8 lg:grid-cols-[1.75fr_1fr] lg:gap-[6%]">
          <div className="min-w-0" onMouseLeave={() => setHover(false)}>
            <a
              className="block"
              href={path}
              target="_blank"
              rel="noopener"
              aria-label="Deschide demo-ul FRACTURE într-o filă nouă"
              data-cursor="DEMO ↗"
              onMouseEnter={() => setHover(true)}
              onFocus={() => setHover(true)}
              onBlur={() => setHover(false)}
            >
              <div className="frame" style={{ '--shot-tint': '#7c1828' } as React.CSSProperties}>
                <FrameBar host={SITE.domain + path.slice(0, -1)} status="Demo" />
                <video
                  ref={clip}
                  className="block aspect-video w-full bg-black"
                  muted loop playsInline preload="none"
                  width={1280} height={720}
                  poster={path + 'coperta.webp'}
                  src={path + 'preview.mp4'}
                  onPlaying={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  aria-hidden="true"
                />
              </div>
            </a>
            <div className="mt-3 flex items-center justify-between gap-3 text-[0.8rem] text-muted">
              <button
                type="button"
                className="flex items-center gap-2 py-2 hover:text-white"
                onClick={() => setManual(!playing)}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                {playing ? 'Pauză' : 'Vezi clipul'} · 0:15
              </button>
              <button
                type="button"
                className="flex items-center gap-2 py-2 hover:text-white"
                onClick={() => { setShowCollage(true); gallery.current?.showModal(); }}
              >
                <Images size={16} /> Vezi colajul
              </button>
            </div>
          </div>

          <div className="lg:pb-10">
            <p className="meta"><span className="gilt">01</span> &nbsp; / &nbsp; Parfumerie de nișă</p>
            <h3 className="display mt-4 text-[clamp(2.4rem,4.2vw,4.2rem)] text-white">
              FRACTURE<sup className="align-super text-[0.35em]">®</sup>
            </h3>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">
              Am inventat un parfum și l-am ascuns în spatele unui portret. Sparge sticla,
              rotește flaconul la 360° și descoperă notele de piper negru, trandafir și ambră.
            </p>
            <a href={path} target="_blank" rel="noopener" className="btn btn--solid mt-8">
              Încearcă demo-ul <ArrowUpRight size={17} />
            </a>
          </div>
        </article>

        <dialog
          ref={gallery}
          aria-label="Colaj FRACTURE"
          className="m-auto max-h-[94dvh] max-w-[94vw] bg-bg p-0 text-white backdrop:bg-black/90"
          onClose={() => setShowCollage(false)}
          onClick={(event) => { if (event.target === event.currentTarget) gallery.current?.close(); }}
        >
          {showCollage && (
            <img className="h-auto max-h-[94dvh] w-auto max-w-[94vw] object-contain" width={1440} height={1800}
              src={path + 'colaj.webp'} alt="FRACTURE — flaconul, portretul cu sticla spartă și cele trei straturi de note olfactive" />
          )}
          <button type="button" onClick={() => gallery.current?.close()} aria-label="Închide colajul"
            className="absolute right-2 top-2 grid size-10 place-items-center border border-white/30 bg-black/80">
            <X size={20} />
          </button>
        </dialog>
      </div>
    </section>
  );
};
