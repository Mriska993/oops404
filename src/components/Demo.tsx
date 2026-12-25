import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Images, Pause, Play, X } from 'lucide-react';
import { SITE } from '../data/site';
import { FrameBar } from './SiteFrame';

interface DemoItem {
  id: string;
  index: string;
  category: string;
  title: React.ReactNode;
  ariaTitle: string;
  description: string;
  path: string;
  tint: string;
  duration: string;
  collageAlt: string;
  collageW: number;
  collageH: number;
  cta: string;
}

const DEMOS: DemoItem[] = [
  {
    id: 'fracture',
    index: '01',
    category: 'Parfumerie de nișă',
    title: (
      <>
        FRACTURE<sup className="align-super text-[0.35em]">®</sup>
      </>
    ),
    ariaTitle: 'FRACTURE',
    description:
      'Un parfum inventat de noi, ascuns după un portret de sticlă. Spargi geamul, învârți flaconul în mână și dai de note de piper negru, trandafir și ambră.',
    path: '/demo/fracture/',
    tint: '#7c1828',
    duration: '0:15',
    collageAlt: 'FRACTURE — flaconul, portretul cu sticla spartă și cele trei straturi de note olfactive',
    collageW: 1440,
    collageH: 1800,
    cta: 'Sparge sticla',
  },
  {
    id: 'rha-01',
    index: '02',
    category: 'Hypercar electric · 3D & WebGL',
    title: 'RHA / 01',
    ariaTitle: 'RHA / 01',
    description:
      'O mașină electrică inventată, cu o lume întreagă în jurul ei. Intri printr-un labirint de beton, ieși prin parbriz direct în showroom, te uiți prin caroserie cu raze X și la final îi alegi culoarea.',
    path: '/demo/rha-01/',
    tint: '#8f1320',
    duration: '0:15',
    collageAlt: 'RHA / 01 — labirintul WebGL, galeria exterioară, vederea X-ray și configuratorul de culori',
    collageW: 1440,
    collageH: 1800,
    cta: 'Intră în showroom',
  },
];

const DemoCard: React.FC<{ item: DemoItem }> = ({ item }) => {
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.intersectionRatio >= 0.45;
        setVisible(inView);
        if (!inView) setManual(null);
      },
      { threshold: [0, 0.45] }
    );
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
    <>
      <article className="reveal grid items-center gap-8 lg:grid-cols-[1.75fr_1fr] lg:gap-[6%]">
        <div className="min-w-0" onMouseLeave={() => setHover(false)}>
          <a
            className="rise-3d block"
            href={item.path}
            target="_blank"
            rel="noopener"
            aria-label={`Deschide demo-ul ${item.ariaTitle} într-o filă nouă`}
            data-cursor="DEMO ↗"
            onMouseEnter={() => setHover(true)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
          >
            <div className="frame" data-tilt style={{ '--shot-tint': item.tint } as React.CSSProperties}>
              <FrameBar host={SITE.domain + item.path.slice(0, -1)} status="Demo" />
              <video
                ref={clip}
                className="block aspect-video w-full bg-black"
                muted
                loop
                playsInline
                preload="none"
                width={1280}
                height={720}
                poster={item.path + 'coperta.webp'}
                src={item.path + 'preview.mp4'}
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
              {playing ? 'Pauză' : 'Vezi clipul'} · {item.duration}
            </button>
            <button
              type="button"
              className="flex items-center gap-2 py-2 hover:text-white"
              onClick={() => {
                setShowCollage(true);
                gallery.current?.showModal();
              }}
            >
              <Images size={16} /> Vezi colajul
            </button>
          </div>
        </div>

        <div className="lg:pb-10">
          <p className="meta">
            <span className="gilt">{item.index}</span> &nbsp; / &nbsp; {item.category}
          </p>
          <h3 className="display mt-4 text-[clamp(1.87rem,4.2vw,3.28rem)] text-white">{item.title}</h3>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">{item.description}</p>
          <a href={item.path} target="_blank" rel="noopener" className="btn btn--solid mt-8">
            {item.cta} <ArrowUpRight size={17} />
          </a>
        </div>
      </article>

      <dialog
        ref={gallery}
        aria-label={`Colaj ${item.ariaTitle}`}
        className="force-dark m-auto max-h-[94dvh] max-w-[94vw] bg-bg p-0 text-white backdrop:bg-black/90"
        onClose={() => setShowCollage(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) gallery.current?.close();
        }}
      >
        {showCollage && (
          <img
            className="h-auto max-h-[94dvh] w-auto max-w-[94vw] object-contain"
            width={item.collageW}
            height={item.collageH}
            src={item.path + 'colaj.webp'}
            alt={item.collageAlt}
          />
        )}
        <button
          type="button"
          onClick={() => gallery.current?.close()}
          aria-label="Închide colajul"
          className="absolute right-2 top-2 grid size-10 place-items-center border border-white/30 bg-black/80"
        >
          <X size={20} />
        </button>
      </dialog>
    </>
  );
};

export const Demo: React.FC = () => (
  <section id="demo" aria-labelledby="demo-heading" className="scroll-mt-20 border-t border-line-soft py-20 sm:py-24">
    <div className="shell">
      <div className="reveal mb-14 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <span className="eyebrow">Laboratorul creativ</span>
          <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]" id="demo-heading">
            Rules Are Optional.
            <br />
            <em>Quality Isn&apos;t.</em>
          </h2>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Explorăm limitele tehnologiei web prin efecte cinematice, medii 3D, interacțiuni
          neconvenționale și tranziții imersive.
        </p>
      </div>

      <div className="space-y-16 lg:space-y-24">
        {DEMOS.map((item) => (
          <DemoCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  </section>
);
