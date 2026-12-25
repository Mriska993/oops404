import { PROJECTS_DATA } from './portfolioData';

/**
 * Datele reale ale studioului. Ce e marcat TODO încă nu e stabilit.
 */
export const SITE = {
  name: 'OOPS404',
  domain: 'oops404.ro',
  slogan: 'No clue, but somehow it works.',
  tagline: 'Web & App Development',
  volume: 'Volumul 2026',
  availability: 'Liberi pentru 2 proiecte',

  // redirecționată către căsuțele celor doi
  email: 'contact@oops404.ro',

  /** Ambele numere. TODO: dacă vrei să apară cui aparține fiecare, spune-mi. */
  phones: [
    { display: '+40 761 355 449', wa: '40761355449' },
    { display: '+40 771 072 316', wa: '40771072316' },
  ],

  location: 'România · remote-first',
} as const;

/** WhatsApp pe primul număr. */
export const whatsappLink = (msg = 'Salut Oops404! As vrea sa vorbim despre un proiect.') =>
  `https://wa.me/${SITE.phones[0].wa}?text=${encodeURIComponent(msg)}`;

export const NAV_LINKS = [
  // Caile sunt absolute (/#work, nu #work): din /blog sau /termeni, un hash simplu
  // n-ar duce nicaieri. ScrollManager din App.tsx face derularea dupa schimbarea rutei.
  { label: `Work [0${PROJECTS_DATA.length}]`, href: '/#work', id: 'work' },
  { label: 'Demo', href: '/#demo', id: 'demo' },
  { label: 'Ce facem', href: '/#services', id: 'services' },
  { label: 'Proces', href: '/#process', id: 'process' },
  { label: 'Duo', href: '/#duo', id: 'duo' },
  { label: 'Buget', href: '/#budget', id: 'budget' },
  { label: 'Blog', href: '/blog', id: 'blog' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];
