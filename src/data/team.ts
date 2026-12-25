import { TeamMember } from '../types';

/**
 * Cei doi. Amândoi lucrează full-stack — nu există „ăla de front" și „ăla de back".
 * Diferă doar unde petrec mai mult timp.
 * Ce e marcat TODO încă nu e confirmat de ei.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Badea Ana-Maria',
    handle: '', // TODO: handle social, dacă vrei să apară
    role: 'Full-stack · Design',
    bio: 'Scrie cod peste tot, dar designul e teritoriul ei: identitate, tipografie, așezare în pagină și toate micile detalii după care ții minte un site. A venit din randări 3D și arhitectură, și se vede: pentru ea, un ecran e o cameră în care trebuie să-ți placă să stai.',
    favoriteStack: ['TypeScript', 'React', 'Node.js', 'Figma', '3D & Arch Viz'],
    spotifyTrack: {
      title: '', // TODO
      artist: '',
      isPhonk: false,
    },
    coffeePerDay: '', // TODO
    quote: 'Codul îl face să funcționeze. Detaliile îl fac imposibil de uitat.',
    en: {
      role: 'Full-stack · Design',
      bio: 'Writes code everywhere, but design is her territory: identity, typography, layout and all the small details that make a site memorable. She came from 3D renders and architecture, and it shows: for her, a screen is a room you should enjoy being in.',
      quote: 'Code makes it work. Details make it impossible to forget.',
    },
    avatarText: '01',
    avatarColor: '#E8503A',
    socials: {
      // TODO: link-urile reale
    },
  },
  {
    name: 'Done George',
    handle: '', // TODO: handle social, dacă vrei să apară
    role: 'Full-stack · Debugging',
    bio: 'Scrie cod peste tot, dar plăcerea lui e să strice lucrurile înaintea ta: arhitectură, baze de date, servere și bug-ul ăla pe care nu reușește nimeni să-l reproducă. În afară de el, evident.',
    favoriteStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    spotifyTrack: {
      title: '', // TODO
      artist: '',
      isPhonk: false,
    },
    coffeePerDay: '', // TODO
    quote: 'Cel mai bun bug e cel care n-a ajuns niciodată în producție.',
    en: {
      role: 'Full-stack · Debugging',
      bio: 'Writes code everywhere, but his pleasure is breaking things before you do: architecture, databases, servers and that one bug nobody can reproduce. Except him, of course.',
      quote: 'The best bug is the one that never reached production.',
    },
    avatarText: '02',
    avatarColor: '#12A05C',
    socials: {
      // TODO: link-urile reale
    },
  },
];
