import { Service, FAQItem, EstimatorOption } from '../types';

// Proiectele stau in projects.ts; le reexportam ca importurile existente sa mearga.
export { PROJECTS_DATA } from './projects';

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-os',
    number: '01',
    title: 'Site-uri de prezentare',
    tagline: 'Omul care intră își face o părere în câteva secunde. Ne ocupăm să fie una bună.',
    description: 'Pornim de la ce faci tu, nu de la un șablon. Desenăm totul de la zero, îl facem să se încarce repede pe orice telefon și îl construim așa încât cine intră să aibă chef să citească până jos și să-ți scrie.',
    deliverables: [
      'Design gândit întâi pe telefon, apoi pe restul ecranelor',
      'Rapid și ușor de găsit pe Google',
      'Animații care nu sacadează și nu te enervează',
      'Un panou din care schimbi singur textele și pozele'
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    iconName: 'Layout'
  },
  {
    id: 'app-os',
    number: '02',
    title: 'Aplicații web și platforme',
    tagline: 'Ai o idee schițată pe un șervețel? Perfect, de acolo pornim.',
    description: 'Conturi, plăți, rapoarte, panouri de administrare. Le construim să țină pasul cu tine când crești, cu un cod destul de curat încât să-l înțeleagă oricine peste doi ani. Inclusiv noi.',
    deliverables: [
      'Login cu parolă, cu Google, cu link pe email sau cu passkey',
      'Baze de date care nu încetinesc când vin de zece ori mai mulți oameni',
      'Un panou în care vezi dintr-o privire tot ce contează',
      'Servere care nu cad fix în ziua cu cele mai multe comenzi'
    ],
    techStack: ['Node.js', 'PostgreSQL', 'Supabase', 'React', 'Docker'],
    iconName: 'Code2'
  },
  {
    id: 'commerce-os',
    number: '03',
    title: 'Magazine online',
    tagline: 'Tu vinzi. Partea plictisitoare o lași pe seama codului.',
    description: 'Un magazin rapid, în care clientul plătește din două click-uri cu cardul, cu Apple Pay sau cu Google Pay. Comanda intră, AWB-ul se face singur, iar tu te ocupi de produse și de oameni.',
    deliverables: [
      'Checkout în 1–2 pași, fără cont obligatoriu',
      'Card, Apple Pay și Google Pay (Stripe, Netopia, PayU)',
      'Produse, stocuri, promoții și cupoane, toate într-un singur loc',
      'AWB-ul se generează singur când vine comanda'
    ],
    techStack: ['Next.js', 'Stripe', 'Tailwind', 'Webhook Engine', 'Analytics'],
    iconName: 'ShoppingBag'
  },
  {
    id: 'experience-os',
    number: '04',
    title: 'Site-ul tău, adus la zi',
    tagline: 'Ai deja un site, dar ți-e cam rușine să dai linkul? Se rezolvă.',
    description: 'Ne uităm la ce ai, vedem unde pleacă oamenii și reparăm exact acolo. Nu o luăm de la zero dacă nu e cazul și avem grijă să nu pierzi locul pe care îl ai deja în Google.',
    deliverables: [
      'Un audit pe față: unde se blochează vizitatorii și de ce pleacă',
      'Un prototip pe care îl încerci înainte de prima linie de cod',
      'Cod curățat și imagini mai ușoare, deci mai multă viteză',
      'Testat pe telefoane adevărate, nu doar în simulator'
    ],
    techStack: ['Figma', 'Modern CSS', 'Performance Profiling', 'A/B Testing'],
    iconName: 'Sparkles'
  }
];

// TODO: înlocuiește numele, handle-urile, bio-urile și link-urile cu datele voastre reale.
// Echipa sta in team.ts.
export { TEAM_MEMBERS } from './team';

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'De ce „No clue, but somehow it works”?',
    answer: 'Pentru că e adevărat și pentru că ne place să râdem de noi. N-avem răspunsuri gata ambalate pentru orice. Avem în schimb încăpățânare: nu ne lăsăm până nu merge exact ce ți-am promis. Sloganul e varianta sinceră a lui „lasă, că ne ocupăm noi”.',
    tag: 'Despre noi'
  },
  {
    id: 'faq-2',
    question: 'Cât durează să-mi faceți un site?',
    answer: 'Un site de prezentare iese de obicei în una-două săptămâni. O aplicație web sau un magazin online, în trei-cinci. Lucrăm în pași mici și ai un link unde vezi progresul zi de zi, deci n-ai nicio surpriză la final.',
    tag: 'Timp'
  },
  {
    id: 'faq-3',
    question: 'Lucrați pe teme de WordPress?',
    answer: 'Nu. Scriem fiecare linie de cod noi, pentru proiectul tău. O temă cumpărată arată ca alte zece mii de site-uri și de obicei cedează fix când ai mai mare nevoie de ea. Ce facem noi înțelegem până la ultima virgulă, așa că îl putem schimba oricând.',
    tag: 'Cod'
  },
  {
    id: 'faq-4',
    question: 'Pot să schimb singur textele după lansare?',
    answer: 'Da. Primești un panou simplu din care schimbi texte, poze sau produse, plus un video de cinci minute în care îți arătăm tot. Dacă te încurci, ne scrii. Nu ne evaporăm după lansare.',
    tag: 'După'
  },
  {
    id: 'faq-5',
    question: 'Bun, și cum începem?',
    answer: 'Ne scrii pe WhatsApp sau din formularul de mai jos, exact cum i-ai povesti unui prieten: ce faci, ce nu-ți place la ce ai acum, ce ți-ar plăcea să ai. Vorbim o jumătate de oră, apoi primești o propunere clară, cu pași și bani. Nu te obligă la nimic.',
    tag: 'Start'
  }
];

export const ESTIMATOR_PROJECT_TYPES: EstimatorOption[] = [
  {
    id: 'presentation',
    label: 'Site de prezentare sau portofoliu',
    description: 'Făcut de la zero pentru tine, rapid și ușor de găsit pe Google',
    basePrice: 600,
    durationWeeks: 1.5,
  },
  {
    id: 'webapp',
    label: 'Aplicație web sau platformă',
    description: 'Conturi, date, panou de administrare și rapoarte',
    basePrice: 1400,
    durationWeeks: 3.5,
  },
  {
    id: 'ecommerce',
    label: 'Magazin online',
    description: 'Catalog, coș, plată cu cardul și AWB direct la curier',
    basePrice: 1000,
    durationWeeks: 2.5,
  },
  {
    id: 'revamp',
    label: 'Redesign pentru site-ul actual',
    description: 'Același site, dar unul pe care îl arăți cu drag',
    basePrice: 450,
    durationWeeks: 1,
  }
];

export const ESTIMATOR_ADDONS: { id: string; label: string; price: number; timeDays: number }[] = [
  { id: 'cms', label: 'Un panou din care îți schimbi singur textele și pozele', price: 150, timeDays: 3 },
  { id: 'auth', label: 'Conturi pentru utilizatori, cu login sigur', price: 200, timeDays: 4 },
  { id: 'payments', label: 'Plăți online și facturi care se emit singure', price: 250, timeDays: 4 },
  { id: 'custom-animations', label: 'Animații și efecte, de genul celor de pe pagina asta', price: 180, timeDays: 3 },
  { id: 'seo-boost', label: 'SEO, ca să te găsească Google mai repede', price: 120, timeDays: 2 }
];
