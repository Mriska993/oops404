import { Service, FAQItem, EstimatorOption, EstimatorAddon } from '../types';

// Proiectele stau in projects.ts; le reexportam ca importurile existente sa mearga.
export { PROJECTS_DATA } from './projects';

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-design-dev',
    number: '01',
    title: 'Web Design & Development',
    tagline: 'Omul care intră își face o părere în câteva secunde. Ne ocupăm să fie una bună.',
    description: 'Site-uri de prezentare și portofolii desenate de la zero, pornind de la ce faci tu, nu de la un șablon. Rapide pe orice telefon, ușor de găsit pe Google și construite așa încât cine intră să citească până jos.',
    deliverables: [
      'Design gândit întâi pe telefon, apoi pe restul ecranelor',
      'Rapid și ușor de găsit pe Google (Core Web Vitals pe verde)',
      'Animații fine, care nu sacadează și nu te enervează',
      'Pregătit pentru un panou de administrare (opțional, îl găsești în calculator)'
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    iconName: 'Layout',
    en: {
      tagline: 'Visitors form an opinion in seconds. We make sure it is a good one.',
      description: 'Presentation sites and portfolios drawn from scratch, starting from what you do, not from a template. Fast on any phone, easy to find on Google, and built so people actually read to the bottom.',
      deliverables: [
        'Designed for phones first, then for every other screen',
        'Fast and easy to find on Google (Core Web Vitals in the green)',
        'Fine animations that do not stutter and do not annoy',
        'Ready for an admin panel (optional, you will find it in the calculator)'
      ]
    }
  },
  {
    id: 'web-apps-saas',
    number: '02',
    title: 'Web Applications & SaaS',
    tagline: 'Ai o idee schițată pe un șervețel? Perfect, de acolo pornim.',
    description: 'Conturi, plăți, rapoarte, panouri de administrare. Le construim să țină pasul cu tine când crești, cu un cod destul de curat încât să-l înțeleagă oricine peste doi ani. Inclusiv noi.',
    deliverables: [
      'Login cu parolă, cu Google, cu link pe email sau cu passkey',
      'Baze de date care nu încetinesc când vin de zece ori mai mulți oameni',
      'Un panou în care vezi dintr-o privire tot ce contează',
      'Servere care nu cad fix în ziua cu cele mai multe comenzi'
    ],
    techStack: ['Node.js', 'PostgreSQL', 'Supabase', 'React', 'Docker'],
    iconName: 'Code2',
    en: {
      tagline: 'An idea sketched on a napkin? Perfect, that is where we start.',
      description: 'Accounts, payments, reports, admin dashboards. We build them to keep up when you grow, with code clean enough that anyone can read it two years from now. Including us.',
      deliverables: [
        'Login with password, Google, email link or passkey',
        'Databases that stay fast when ten times more people show up',
        'A dashboard where you see everything that matters at a glance',
        'Servers that do not fall over on your busiest day'
      ]
    }
  },
  {
    id: 'ecommerce',
    number: '03',
    title: 'E-commerce',
    tagline: 'Tu vinzi. Partea plictisitoare o lași pe seama codului.',
    description: 'Un magazin rapid, în care clientul plătește din două click-uri cu cardul, cu Apple Pay sau cu Google Pay. Comanda intră, AWB-ul se face singur, iar tu te ocupi de produse și de oameni.',
    deliverables: [
      'Checkout în 1–2 pași, fără cont obligatoriu',
      'Card, Apple Pay și Google Pay (Stripe, Netopia, PayU)',
      'Produse, stocuri, promoții și cupoane, toate într-un singur loc',
      'AWB-ul se generează singur când vine comanda'
    ],
    techStack: ['Next.js', 'Stripe', 'Tailwind', 'Webhook Engine', 'Analytics'],
    iconName: 'ShoppingBag',
    en: {
      tagline: 'You sell. Leave the boring part to the code.',
      description: 'A fast store where customers pay in two clicks with a card, Apple Pay or Google Pay. The order comes in, the shipping label creates itself, and you take care of products and people.',
      deliverables: [
        'Checkout in 1–2 steps, no mandatory account',
        'Card, Apple Pay and Google Pay (Stripe, Netopia, PayU)',
        'Products, stock, promotions and coupons, all in one place',
        'The courier label is generated automatically when an order arrives'
      ]
    }
  },
  {
    id: 'creative-webgl',
    number: '04',
    title: 'Creative Development & WebGL',
    tagline: 'Site-uri pe care oamenii le explorează, nu doar le derulează.',
    description: 'Interacțiuni experimentale, medii 3D în timp real, tranziții cinematice și produse pe care le poți roti în mână. Ce vezi în Lab, aplicat pe brandul tău.',
    deliverables: [
      'Scene 3D în timp real (WebGL / Three.js)',
      'Animații la scroll și tranziții cinematice',
      'Revelări de produs interactive',
      'Optimizat ca să ruleze fluid și pe telefoane mai vechi'
    ],
    techStack: ['Three.js', 'WebGL', 'GSAP', 'React Three Fiber', 'Shaders'],
    iconName: 'Sparkles',
    en: {
      tagline: 'Sites people explore, not just scroll.',
      description: 'Experimental interactions, real-time 3D environments, cinematic transitions and products you can turn in your hand. What you see in the Lab, applied to your brand.',
      deliverables: [
        'Real-time 3D scenes (WebGL / Three.js)',
        'Scroll-driven animation and cinematic transitions',
        'Interactive product reveals',
        'Optimised to run smoothly on older phones too'
      ]
    }
  },
  {
    id: 'branding',
    number: '05',
    title: 'Branding & Visual Identity',
    tagline: 'Un brand care se recunoaște și fără logo.',
    description: 'Sisteme vizuale construite în jurul personalității și scopului tău: logo, culori, tipografie și regulile după care le folosești, ca tot ce publici să pară făcut de aceeași mână.',
    deliverables: [
      'Logo, cu variante pentru fundal deschis și închis',
      'Paletă, tipografie și reguli de folosire',
      'Elemente grafice și șabloane pentru social media',
      'Un manual de brand pe care îl înțelege și un coleg nou'
    ],
    techStack: ['Figma', 'Illustrator', 'Brand Guidelines', 'Motion'],
    iconName: 'Layout',
    en: {
      tagline: 'A brand people recognise even without the logo.',
      description: 'Visual systems built around your personality and purpose: logo, colours, typography and the rules for using them, so everything you publish looks made by the same hand.',
      deliverables: [
        'Logo, with variants for light and dark backgrounds',
        'Palette, typography and usage rules',
        'Graphic elements and templates for social media',
        'A brand guide a new colleague can actually follow'
      ]
    }
  },
  {
    id: 'ui-ux',
    number: '06',
    title: 'UI/UX Design',
    tagline: 'Interfețe care se simt la fel de bine pe cât arată.',
    description: 'Vedem cum folosesc oamenii produsul, desenăm fluxurile și abia apoi ecranele. Prototipul îl încerci înainte să scriem cod, deci greșelile le găsim când sunt încă ieftine.',
    deliverables: [
      'Fluxuri de utilizator și wireframe-uri',
      'Ecrane și un sistem de componente',
      'Prototip interactiv pe care îl încerci pe telefon',
      'Teste cu oameni adevărați, nu doar păreri interne'
    ],
    techStack: ['Figma', 'Prototyping', 'Design Systems', 'User Testing'],
    iconName: 'Code2',
    en: {
      tagline: 'Interfaces that feel as good as they look.',
      description: 'We watch how people use the product, draw the flows and only then the screens. You try the prototype before we write code, so mistakes are found while they are still cheap.',
      deliverables: [
        'User flows and wireframes',
        'Screens and a component system',
        'An interactive prototype you can try on your phone',
        'Tests with real people, not just internal opinions'
      ]
    }
  },
  {
    id: 'redesign',
    number: '07',
    title: 'Website Redesign & Optimization',
    tagline: 'Ai deja un site, dar ți-e cam rușine să dai linkul? Se rezolvă.',
    description: 'Ne uităm la ce ai, vedem unde pleacă oamenii și reparăm exact acolo. Nu o luăm de la zero dacă nu e cazul și avem grijă să nu pierzi locul pe care îl ai deja în Google.',
    deliverables: [
      'Un audit pe față: unde se blochează vizitatorii și de ce pleacă',
      'Un prototip pe care îl încerci înainte de prima linie de cod',
      'Cod curățat și imagini mai ușoare, deci mai multă viteză',
      'Testat pe telefoane adevărate, nu doar în simulator'
    ],
    techStack: ['Figma', 'Modern CSS', 'Performance Profiling', 'A/B Testing'],
    iconName: 'Sparkles',
    en: {
      tagline: 'You already have a site, but you hesitate to share the link? Fixable.',
      description: 'We look at what you have, see where people leave, and fix exactly there. We do not start from zero unless we must, and we make sure you keep the Google ranking you already earned.',
      deliverables: [
        'An honest audit: where visitors get stuck and why they leave',
        'A prototype you can try before the first line of code',
        'Cleaner code and lighter images, so more speed',
        'Tested on real phones, not just in a simulator'
      ]
    }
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
    tag: 'Despre noi',
    en: {
      question: 'Why “No clue, but somehow it works”?',
      answer: 'Because it is true, and because we like laughing at ourselves. We do not have canned answers for everything. What we do have is stubbornness: we do not stop until what we promised actually works. The slogan is the honest version of “don’t worry, we’ve got this”.',
      tag: 'About us'
    }
  },
  {
    id: 'faq-2',
    question: 'Cât durează să-mi faceți un site?',
    answer: 'Un site de prezentare iese de obicei în una-două săptămâni. O aplicație web sau un magazin online, în trei-cinci. O experiență cinematică, cu 3D și WebGL, se stabilește după ce vedem ideea. Lucrăm în pași mici și ai un link unde vezi progresul zi de zi, deci n-ai nicio surpriză la final.',
    tag: 'Timp',
    en: {
      question: 'How long does a site take?',
      answer: 'A presentation site is usually ready in one to two weeks. A web app or an online store takes three to five. A cinematic experience, with 3D and WebGL, is scoped once we see the idea. We work in small steps and you get a link to follow progress day by day, so there are no surprises at the end.',
      tag: 'Time'
    }
  },
  {
    id: 'faq-3',
    question: 'Lucrați pe teme de WordPress?',
    answer: 'Nu. Scriem fiecare linie de cod noi, pentru proiectul tău. O temă cumpărată arată ca alte zece mii de site-uri și de obicei cedează fix când ai mai mare nevoie de ea. Ce facem noi înțelegem până la ultima virgulă, așa că îl putem schimba oricând.',
    tag: 'Cod',
    en: {
      question: 'Do you build on WordPress themes?',
      answer: 'No. We write every line of code ourselves, for your project. A bought theme looks like ten thousand other sites and usually breaks exactly when you need it most. We understand what we build down to the last comma, so we can change it anytime.',
      tag: 'Code'
    }
  },
  {
    id: 'faq-4',
    question: 'Pot să schimb singur textele după lansare?',
    answer: 'Da, dacă îți adăugăm un panou de administrare. Nu e inclus în prețul de bază, dar îl găsești în calculator ca opțiune (+150 €). Cu el schimbi singur texte, poze sau produse, iar noi îți facem un video de cinci minute în care îți arătăm tot. Dacă te încurci, ne scrii.',
    tag: 'După',
    en: {
      question: 'Can I edit the text myself after launch?',
      answer: 'Yes, if we add an admin panel. It is not part of the base price, but you will find it in the calculator as an option (+€150). With it you change text, photos or products yourself, and we record a five-minute video showing you everything. If you get stuck, write to us.',
      tag: 'After'
    }
  },
  {
    id: 'faq-5',
    question: 'Bun, și cum începem?',
    answer: 'Ne scrii pe WhatsApp sau din formularul de mai jos, exact cum i-ai povesti unui prieten: ce faci, ce nu-ți place la ce ai acum, ce ți-ar plăcea să ai. Vorbim o jumătate de oră, apoi primești o propunere clară, cu pași și bani. Nu te obligă la nimic.',
    tag: 'Start',
    en: {
      question: 'Fine, so how do we start?',
      answer: 'Write to us on WhatsApp or through the form below, exactly as you would tell a friend: what you do, what you dislike about what you have now, what you would like to have. We talk for half an hour, then you get a clear proposal with steps and costs. No obligations.',
      tag: 'Start'
    }
  }
];

export const ESTIMATOR_PROJECT_TYPES: EstimatorOption[] = [
  {
    id: 'presentation',
    label: 'Site de prezentare sau portofoliu',
    description: 'Făcut de la zero pentru tine, rapid și ușor de găsit pe Google',
    basePrice: 600,
    durationWeeks: 1.5,
    included: [
      'Design făcut pentru tine, pe telefon și pe desktop',
      'Formular de contact și butoane către WhatsApp / email',
      'Viteză optimizată și SEO tehnic de bază',
      'Animații discrete de apariție la scroll',
      'Publicare pe domeniul tău și configurare Google'
    ],
    en: {
      label: 'Presentation site or portfolio',
      description: 'Built from scratch for you, fast and easy to find on Google',
      included: [
        'Design made for you, on phone and desktop',
        'Contact form and WhatsApp / email buttons',
        'Speed optimisation and basic technical SEO',
        'Subtle scroll reveal animations',
        'Launch on your domain and Google setup'
      ]
    }
  },
  {
    id: 'webapp',
    label: 'Aplicație web sau platformă',
    description: 'Conturi, date, panou de administrare și rapoarte',
    basePrice: 1400,
    durationWeeks: 3.5,
    included: [
      'Arhitectura aplicației și baza de date',
      'Conturi de utilizator cu login sigur',
      'Panou de administrare de bază',
      'Design de interfață pentru fluxurile principale',
      'Publicare pe server și backup-uri'
    ],
    en: {
      label: 'Web app or platform',
      description: 'Accounts, data, admin dashboard and reports',
      included: [
        'Application architecture and database',
        'User accounts with secure login',
        'Basic admin dashboard',
        'Interface design for the main flows',
        'Server launch and backups'
      ]
    }
  },
  {
    id: 'ecommerce',
    label: 'Magazin online',
    description: 'Catalog, coș, plată cu cardul și AWB direct la curier',
    basePrice: 1000,
    durationWeeks: 2.5,
    included: [
      'Catalog de produse, coș și checkout în 1–2 pași',
      'Plată cu cardul (un procesator la alegere)',
      'Gestionarea produselor și a stocurilor',
      'Emailuri de confirmare a comenzii',
      'Publicare și configurare Google'
    ],
    en: {
      label: 'Online store',
      description: 'Catalogue, cart, card payments and courier labels',
      included: [
        'Product catalogue, cart and 1–2 step checkout',
        'Card payments (one processor of your choice)',
        'Product and stock management',
        'Order confirmation emails',
        'Launch and Google setup'
      ]
    }
  },
  {
    id: 'revamp',
    label: 'Redesign pentru site-ul actual',
    description: 'Același site, dar unul pe care îl arăți cu drag',
    basePrice: 450,
    durationWeeks: 1,
    included: [
      'Audit al site-ului actual',
      'Design nou pe structura existentă',
      'Cod curățat și imagini optimizate',
      'Redirecționări, ca să nu pierzi locul din Google',
      'Testare pe telefoane adevărate'
    ],
    en: {
      label: 'Redesign of your current site',
      description: 'The same site, but one you are happy to show',
      included: [
        'Audit of your current site',
        'New design on the existing structure',
        'Cleaned-up code and optimised images',
        'Redirects, so you keep your Google ranking',
        'Testing on real phones'
      ]
    }
  }
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  {
    id: 'cms',
    label: 'Panou de administrare, ca să-ți schimbi singur textele și pozele',
    price: 150,
    timeDays: 3,
    en: { label: 'Admin panel, so you can change text and photos yourself' }
  },
  {
    id: 'auth',
    label: 'Conturi pentru utilizatori, cu login sigur',
    price: 200,
    timeDays: 4,
    en: { label: 'User accounts with secure login' }
  },
  {
    id: 'payments',
    label: 'Plăți online și facturi care se emit singure',
    price: 250,
    timeDays: 4,
    en: { label: 'Online payments and invoices that issue themselves' }
  },
  {
    id: 'seo-boost',
    label: 'SEO, ca să te găsească Google mai repede',
    price: 120,
    timeDays: 2,
    en: { label: 'SEO, so Google finds you faster' }
  },
  {
    id: 'animations',
    label: 'Animații și micro-interacțiuni (apariții, hover, tranziții între pagini)',
    price: 120,
    timeDays: 2,
    group: 'efecte',
    en: { label: 'Animations and micro-interactions (reveals, hover, page transitions)' }
  },
  {
    id: 'cinematic',
    label: 'Experiență cinematică: scene 3D / WebGL, scroll complex, efecte ca cele din Lab',
    price: 700,
    timeDays: 8,
    group: 'efecte',
    from: true,
    en: { label: 'Cinematic experience: 3D / WebGL scenes, complex scroll, effects like the ones in the Lab' }
  }
];
