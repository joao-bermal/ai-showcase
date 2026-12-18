'use client';

// Language selection for the whole showcase. Portuguese is the default, since the consultancy
// starts in Brazil; a visitor who picks English keeps that choice in localStorage. The first
// render is always Portuguese so server and client markup match.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { companyFor, type Company } from '@/data/company';

import { isLang, LOCALE, type L, type Lang } from './i18n-core';

const KEY = 'ai-showcase:lang';

type LangCtx = { lang: Lang; setLang: (lang: Lang) => void; t: (value: L) => string; locale: string };

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    // A ?lang= link (for example /?lang=pt) wins and is remembered; otherwise an explicit
    // earlier choice. Reading both after mount keeps hydration identical to the server render.
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLang(fromUrl)) localStorage.setItem(KEY, fromUrl);
    const stored = localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isLang(stored) && stored !== 'pt') setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = LOCALE[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(KEY, next);
    setLangState(next);
  }, []);

  const value = useMemo<LangCtx>(() => ({ lang, setLang, t: (v) => v[lang], locale: LOCALE[lang] }), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

/** The fictional company for the current language: Brazilian in Portuguese, American in English. */
export function useCompany(): Company {
  return companyFor(useLang().lang);
}

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-lg border border-stone-300 bg-white p-0.5 text-xs font-semibold ${className}`} role="group" aria-label="Language / Idioma">
      {(['pt', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-md px-2 py-1 ${lang === l ? 'bg-stone-900 text-white' : 'text-stone-500 hover:text-stone-900'}`}
        >
          {l === 'pt' ? 'PT' : 'EN'}
        </button>
      ))}
    </div>
  );
}
