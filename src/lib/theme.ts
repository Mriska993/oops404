/**
 * Tema site-ului: dark (identitatea de bază) sau light (aceeași pagină, pe hârtie).
 *
 * Starea stă pe `<html data-theme>`, nu în React: așa o vede și CSS-ul, și
 * scriptul din index.html care o pune înainte de prima pictare (altfel o pagină
 * prerandată ar clipi întâi întunecată, apoi luminoasă). Aici doar o schimbăm,
 * o ținem minte și anunțăm componentele interesate (sfoara, terminalul).
 */
export type Tema = 'dark' | 'light';

/** Aceeași cheie o citește scriptul din `index.html`. */
const CHEIE = 'oops404-tema';
const CULOARE_BARA: Record<Tema, string> = { dark: '#0E0E11', light: '#F4F2ED' };

type Ascultator = (tema: Tema) => void;
const ascultatori = new Set<Ascultator>();

export const temaCurenta = (): Tema => {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
};

export const ascultaTema = (fn: Ascultator) => {
  ascultatori.add(fn);
  return () => {
    ascultatori.delete(fn);
  };
};

const aplica = (tema: Tema) => {
  const root = document.documentElement;
  root.dataset.theme = tema;
  root.style.colorScheme = tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CULOARE_BARA[tema]);
  try {
    localStorage.setItem(CHEIE, tema);
  } catch {
    /* mod privat: tema merge, doar că nu o ținem minte */
  }
  ascultatori.forEach((fn) => fn(tema));
};

type CuTranzitie = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

/**
 * Comută tema. `origine` e punctul de pe ecran din care se întinde tema nouă,
 * ca un cerc (nodul sforii, de obicei). Unde nu există View Transitions,
 * culorile doar curg dintr-una în alta.
 */
export const schimbaTema = (origine?: { x: number; y: number }) => {
  const urmatoarea: Tema = temaCurenta() === 'dark' ? 'light' : 'dark';
  const root = document.documentElement;
  const doc = document as CuTranzitie;
  const fara = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (fara) {
    aplica(urmatoarea);
    return;
  }

  if (!doc.startViewTransition) {
    root.classList.add('tema-tranzitie');
    aplica(urmatoarea);
    window.setTimeout(() => root.classList.remove('tema-tranzitie'), 550);
    return;
  }

  const x = origine?.x ?? window.innerWidth - 24;
  const y = origine?.y ?? 120;
  const raza = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const tranzitie = doc.startViewTransition(() => aplica(urmatoarea));
  tranzitie.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raza}px at ${x}px ${y}px)`] },
        {
          duration: 820,
          easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      /* tranziția a fost sărită (tab ascuns etc.) — tema e deja aplicată */
    });
};
