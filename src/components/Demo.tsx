import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Images, Pause, Play, X } from 'lucide-react';
import { SITE } from '../data/site';
import { FrameBar } from './SiteFrame';
import { useT } from '../lib/lang';

type Bi = { ro: string; en: string };

interface DemoItem {
  id: string;
  index: string;
  category: Bi;
  title: React.ReactNode;
  ariaTitle: string;
  description: Bi;
  /** Ce tehnici arată demo-ul. Rămân în engleză: așa se numesc și în industrie. */
  effects: string[];
  /** Lipsește la un demo care nu e gata încă. */
  path?: string;
  tint?: string;
  duration?: string;
  collageAlt?: Bi;
  collageW?: number;
  collageH?: number;
  cta?: Bi;
}

const DEMOS: DemoItem[] = [
  {
    id: 'fracture',
    index: '01',
    category: { ro: 'Parfumerie de nișă', en: 'Niche perfumery' },
    title: (
      <>
        FRACTURE<sup className="align-super text-[0.35em]">®</sup>
      </>
    ),
    ariaTitle: 'FRACTURE',
    description: {
      ro: 'Un parfum inventat de noi, ascuns după un portret de sticlă. Spargi geamul, învârți flaconul în mână și dai de note de piper negru, trandafir și ambră.',
      en: 'A perfume we invented, hidden behind a glass portrait. You shatter the pane, turn the bottle in your hand and find notes of black pepper, rose and amber.',
    },
    effects: ['Glass Shatter', 'Interactive 3D Product Reveal'],
    path: '/demo/fracture/',
    tint: '#7c1828',
    duration: '0:15',
    collageAlt: {
      ro: 'FRACTURE — flaconul, portretul cu sticla spartă și cele trei straturi de note olfactive',
      en: 'FRACTURE — the bottle, the portrait with shattered glass and the three layers of olfactive notes',
    },
    collageW: 1440,
    collageH: 1800,
    cta: { ro: 'Sparge sticla', en: 'Shatter the glass' },
  },
  {
    id: 'rha-01',
    index: '02',
    category: { ro: 'Hypercar electric · 3D & WebGL', en: 'Electric hypercar · 3D & WebGL' },
    title: 'RHA / 01',
    ariaTitle: 'RHA / 01',
    description: {
      ro: 'O mașină electrică inventată, cu o lume întreagă în jurul ei. Intri printr-un labirint de beton, ieși prin parbriz direct în showroom, te uiți prin caroserie cu raze X și la final îi alegi culoarea.',
      en: 'An invented electric car with a whole world around it. You enter through a concrete maze, exit through the windshield straight into the showroom, look through the body with X-rays and finally pick its colour.',
    },
    effects: ['WebGL Immersive Navigation', 'X-Ray', 'Speed Transition'],
    path: '/demo/rha-01/',
    tint: '#8f1320',
    duration: '0:15',
    collageAlt: {
      ro: 'RHA / 01 — labirintul WebGL, galeria exterioară, vederea X-ray și configuratorul de culori',
      en: 'RHA / 01 — the WebGL maze, the exterior gallery, the X-ray view and the colour configurator',
    },
    collageW: 1440,
    collageH: 1800,
    cta: { ro: 'Intră în showroom', en: 'Enter the showroom' },
  },
  {
    id: 'the-art-of-time',
    index: '03',
    category: { ro: 'Whiskey de colecție · film CGI la scroll', en: 'Collector whiskey · scroll-driven CGI film' },
    title: (
      <>
        The Art <em>of</em> Time
      </>
    ),
    ariaTitle: 'The Art of Time',
    description: {
      ro: 'O colecție de whiskey inventată, spusă printr-un film pe care îl conduci cu scroll-ul. O picătură cade în întuneric, se sparge într-o coroană, apoi apar pe rând cele cinci sticle. Dai înapoi și timpul curge invers.',
      en: 'An invented whiskey collection, told through a film you steer with the scroll. A drop falls in the dark, breaks into a crown, then the five decanters appear one by one. Scroll back and time runs in reverse.',
    },
    effects: ['Scroll-Directed CGI Film', 'Reverse Time on Scroll', 'Interactive Light Sweep'],
    path: '/demo/the-art-of-time/',
    tint: '#8a4f17',
    duration: '0:15',
    collageAlt: {
      ro: 'The Art of Time — picătura care se sparge, turnarea, cele cinci sticle și colecția din site',
      en: 'The Art of Time — the breaking drop, the pour, the five decanters and the collection on the site',
    },
    collageW: 1440,
    collageH: 1800,
    cta: { ro: 'Pornește filmul', en: 'Start the film' },
  },
  {
    id: 'momo',
    index: '04',
    category: { ro: 'Studio creativ · personaj 3D interactiv', en: 'Creative studio · interactive 3D character' },
    title: 'MOMO',
    ariaTitle: 'MOMO',
    description: {
      ro: 'Un studio creativ inventat, cu o gazdă care are nervi. MOMO te urmărește cu privirea, comentează când îl atingi și își pierde răbdarea la fiecare clic. Dacă exagerezi, îți întoarce spatele până îl împaci.',
      en: 'An invented creative studio with a moody host. MOMO follows you with his eyes, comments when you touch him and loses patience with every click. Push it too far and he turns away until you make peace.',
    },
    effects: ['Real-Time 3D Character', 'Mood Engine', 'Cursor-Aware Gaze'],
    path: '/demo/momo/',
    tint: '#6b3a6e',
    duration: '0:15',
    collageAlt: {
      ro: 'MOMO — prima pagină, cele patru stări ale personajului, manifestul și lucrările din site',
      en: 'MOMO — the home page, the character’s four moods, the manifesto and the work section',
    },
    collageW: 1440,
    collageH: 1800,
    cta: { ro: 'Enervează-l', en: 'Annoy him' },
  },
];

/** Lista de efecte de sub fiecare demo: ce poți primi și tu pe brandul tău. */
const Effects: React.FC<{ effects: string[] }> = ({ effects }) => {
  const t = useT();
  return (
    <div className="mt-6 border-t border-line-soft pt-4">
      <span className="meta">{t('Efecte demonstrate', 'Effects on show')}</span>
      <ul className="mt-3 flex flex-wrap gap-2">
        {effects.map((e) => (
          <li
            key={e}
            className="border border-line px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider2 text-white"
          >
            {e}
          </li>
        ))}
      </ul>
      <a href="#contact" className="link-draw mt-4 inline-block text-[0.72rem] font-bold uppercase tracking-wider2">
        {t('Vrei așa ceva pe brandul tău?', 'Want this for your brand?')} →
      </a>
    </div>
  );
};

const DemoCard: React.FC<{ item: DemoItem }> = ({ item }) => {
  const t = useT();
  const clip = useRef<HTMLVideoElement>(null);
  const gallery = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState<boolean | null>(null);
  const [showCollage, setShowCollage] = useState(false);
  const ready = !!item.path;

  useEffect(() => {
    if (!ready) return;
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
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const video = clip.current!;
    const allowMotion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const auto = allowMotion && (hover || matchMedia('(hover: none)').matches);
    if (visible && !showCollage && (manual ?? auto)) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [ready, visible, hover, manual, showCollage]);

  const text = (b: Bi) => t(b.ro, b.en);

  return (
    <>
      <article className="reveal grid items-center gap-8 lg:grid-cols-[1.75fr_1fr] lg:gap-[6%]">
        {ready ? (
          <div className="min-w-0" onMouseLeave={() => setHover(false)}>
            <a
              className="rise-3d block"
              href={item.path}
              target="_blank"
              rel="noopener"
              aria-label={t(
                `Deschide demo-ul ${item.ariaTitle} într-o filă nouă`,
                `Open the ${item.ariaTitle} demo in a new tab`
              )}
              data-cursor="DEMO ↗"
              onMouseEnter={() => setHover(true)}
              onFocus={() => setHover(true)}
              onBlur={() => setHover(false)}
            >
              <div className="frame" data-tilt style={{ '--shot-tint': item.tint } as React.CSSProperties}>
                <FrameBar host={SITE.domain + item.path!.slice(0, -1)} status="Demo" />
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
                {playing ? t('Pauză', 'Pause') : t('Vezi clipul', 'Watch the clip')} · {item.duration}
              </button>
              <button
                type="button"
                className="flex items-center gap-2 py-2 hover:text-white"
                onClick={() => {
                  setShowCollage(true);
                  gallery.current?.showModal();
                }}
              >
                <Images size={16} /> {t('Vezi colajul', 'See the collage')}
              </button>
            </div>
          </div>
        ) : (
          // demo-ul care nu e gata: un cadru gol, cu un semn clar că vine
          <div className="frame cursor-default" aria-hidden="true">
            <FrameBar host={`${SITE.domain}/demo/${item.id}`} status="Demo" />
            <div className="grid aspect-video w-full place-items-center bg-surface">
              <span className="display text-[clamp(1.6rem,4vw,3rem)] text-muted">
                <em>{t('În curând', 'Coming soon')}</em>
              </span>
            </div>
          </div>
        )}

        <div className="lg:pb-10">
          <p className="meta">
            <span className="gilt">{item.index}</span> &nbsp; / &nbsp; {text(item.category)}
          </p>
          <h3 className="display mt-4 text-[clamp(1.87rem,4.2vw,3.28rem)] text-white">{item.title}</h3>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">{text(item.description)}</p>
          {ready && item.cta && (
            <a href={item.path} target="_blank" rel="noopener" className="btn btn--solid mt-8">
              {text(item.cta)} <ArrowUpRight size={17} />
            </a>
          )}
          <Effects effects={item.effects} />
        </div>
      </article>

      {ready && (
        <dialog
          ref={gallery}
          aria-label={t(`Colaj ${item.ariaTitle}`, `${item.ariaTitle} collage`)}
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
              alt={text(item.collageAlt!)}
            />
          )}
          <button
            type="button"
            onClick={() => gallery.current?.close()}
            aria-label={t('Închide colajul', 'Close the collage')}
            className="absolute right-2 top-2 grid size-10 place-items-center border border-white/30 bg-black/80"
          >
            <X size={20} />
          </button>
        </dialog>
      )}
    </>
  );
};

export const Demo: React.FC = () => {
  const t = useT();
  return (
    <section id="demo" aria-labelledby="demo-heading" className="scroll-mt-20 border-t border-line-soft py-20 sm:py-24">
      <div className="shell">
        <div className="reveal mb-14 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">Lab</span>
            <h2 className="display mt-3 text-[clamp(1.72rem,5.4vw,3.12rem)]" id="demo-heading">
              Rules Are Optional.
              <br />
              <em>Quality Isn&apos;t.</em>
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted">
            {t(
              'Explorăm limitele tehnologiei web prin efecte cinematice, medii 3D, interacțiuni neconvenționale și tranziții imersive. Sub fiecare demo vezi ce tehnici arată, ca să știi ce poți avea și pe brandul tău.',
              'We explore the limits of web technology through cinematic effects, 3D environments, unconventional interactions and immersive transitions. Under each demo you see which techniques it shows, so you know what you can have for your own brand.'
            )}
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
};
