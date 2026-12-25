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
  /** Câte proiecte noi mai putem lua. Singura sursă: header, footer și restul o folosesc. */
  slots: 2,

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

type NavLink = { label: string; en: string; href: string; id: string };

/**
 * Meniul de sus: doar ce contează la prima vizită. Procesul și bugetul rămân pe pagină
 * (și în subsol), nu în bară.
 */
export const NAV_LINKS: NavLink[] = [
  // Caile sunt absolute (/#work, nu #work): din /blog sau /termeni, un hash simplu
  // n-ar duce nicaieri. ScrollManager din App.tsx face derularea dupa schimbarea rutei.
  { label: `Work [0${PROJECTS_DATA.length}]`, en: `Work [0${PROJECTS_DATA.length}]`, href: '/#work', id: 'work' },
  { label: 'Lab', en: 'Lab', href: '/#demo', id: 'demo' },
  { label: 'Servicii', en: 'Services', href: '/#services', id: 'services' },
  { label: 'Duo', en: 'Duo', href: '/#duo', id: 'duo' },
  { label: 'Blog', en: 'Blog', href: '/blog', id: 'blog' },
  { label: 'Contact', en: 'Contact', href: '/#contact', id: 'contact' },
];

/** Subsolul păstrează și restul secțiunilor. */
export const FOOTER_LINKS: NavLink[] = [
  ...NAV_LINKS.slice(0, 3),
  { label: 'Proces', en: 'Process', href: '/#process', id: 'process' },
  NAV_LINKS[3],
  { label: 'Buget', en: 'Budget', href: '/#budget', id: 'budget' },
  ...NAV_LINKS.slice(4),
];
