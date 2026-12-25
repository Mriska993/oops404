import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Limba interfeței: română (implicit) sau engleză.
 *
 * Paginile sunt prerandate în română, pentru Google. Dacă cineva a ales engleza, o
 * aplicăm DUPĂ hidratare (într-un efect), nu la prima randare: altfel HTML-ul de pe
 * server și cel din browser ar diferi și React ar arunca o eroare de hidratare.
 *
 * Ce nu se traduce încă: articolele din blog și documentele legale (rămân în română).
 */
export type Lang = 'ro' | 'en';

const CHEIE = 'oops404-limba';

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: 'ro', setLang: () => undefined });

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>('ro');

  useEffect(() => {
    let salvata: string | null = null;
    try {
      salvata = localStorage.getItem(CHEIE);
    } catch {
      /* mod privat */
    }
    // fără alegere salvată rămâne româna, mereu: așa și Google vede aceeași limbă ca în HTML-ul prerandat
    const initiala: Lang = salvata === 'en' ? 'en' : 'ro';
    setLangState(initiala);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(CHEIE, l);
    } catch {
      /* nimic */
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);

/** `t('text în română', 'text in English')` */
export const useT = () => {
  const { lang } = useLang();
  return useCallback(<T extends React.ReactNode = string>(ro: T, en: T): T => (lang === 'en' ? en : ro), [lang]);
};

/** Aplică traducerea unui obiect de date care are câmpul `en`. */
export const loc = <T extends { en?: Partial<T> | object }>(item: T, lang: Lang): T =>
  lang === 'en' && item.en ? ({ ...item, ...(item.en as Partial<T>) } as T) : item;
