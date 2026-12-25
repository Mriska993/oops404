export interface Project {
  id: string;
  title: string;
  category: 'web' | 'app';
  categoryLabel: string;
  /** Propoziția-cheie, de obicei chiar headline-ul de pe site. */
  tagline: string;
  description: string;
  fullStory: string;
  /** Anul. Optional — daca nu il stim, celula nu se afiseaza deloc. */
  year?: string;
  tags: string[];
  features: string[];
  /** Cifre. Doar valori reale — dacă nu le ai, lasă câmpul gol. */
  metrics?: { label: string; value: string }[];
  /** Fonturile folosite, ex: 'Syne / Inter'. Optional — apare doar daca il completezi. */
  fontPairing?: string;
  liveUrl?: string;
  /** Captura reală a produsului, din public/work/. Apare in case study. */
  image?: string;
  /** Coperta generata, din public/work/covers/. Fundal de rezerva. */
  cover?: string;
  /**
   * Captura full-page a site-ului live, din public/work/shots/ (1200x3833).
   * Asta e ce se vede in grila: se deruleaza in cadrul de browser la hover.
   */
  shot?: string;
  status: 'live' | 'in_progress';
  /** Culoarea dominantă a proiectului, citită din site-ul live. */
  color: string;
  paletteSwatches: string[];
  /** Traducerea în engleză; câmpurile lipsă cad pe română. */
  en?: Partial<Pick<Project, 'categoryLabel' | 'tagline' | 'description' | 'fullStory' | 'features' | 'metrics'>>;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  iconName: string;
  en?: Partial<Pick<Service, 'title' | 'tagline' | 'description' | 'deliverables'>>;
}

export interface TeamMember {
  name: string;
  handle: string;
  role: string;
  bio: string;
  favoriteStack: string[];
  spotifyTrack: {
    title: string;
    artist: string;
    isPhonk: boolean;
  };
  coffeePerDay: string;
  quote: string;
  avatarText: string;
  avatarColor: string;
  socials: {
    github?: string;
    linkedin?: string;
  };
  en?: Partial<Pick<TeamMember, 'role' | 'bio' | 'quote'>>;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
  en?: Partial<Pick<FAQItem, 'question' | 'answer' | 'tag'>>;
}

export interface EstimatorOption {
  id: string;
  label: string;
  description: string;
  basePrice: number;
  durationWeeks: number;
  /** Ce intră în prețul de bază. Tot ce nu e aici se adaugă din lista de extra. */
  included: string[];
  en?: Partial<Pick<EstimatorOption, 'label' | 'description' | 'included'>>;
}

export interface EstimatorAddon {
  id: string;
  label: string;
  price: number;
  timeDays: number;
  /** Opțiunile din același grup se exclud (ex.: animații simple vs. experiență cinematică). */
  group?: string;
  /** Prețul e „de la”: se stabilește final după ce vedem ideea. */
  from?: boolean;
  en?: { label: string };
}
