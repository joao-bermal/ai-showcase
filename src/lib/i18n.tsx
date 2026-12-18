'use client';

// Language selection for the whole showcase. The choice is kept in localStorage; the
// first render is always Portuguese so server and client markup match.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { isLang, LOCALE, type L, type Lang } from './i18n-core';

const KEY = 'ai-showcase:lang';

type LangCtx = { lang: Lang; setLang: (lang: Lang) => void; t: (value: L) => string; locale: string };

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    const initial = isLang(stored) ? stored : navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    // Reading the stored choice after mount keeps hydration identical to the server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(initial);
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

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-lg border border-stone-300 bg-white p-0.5 text-xs font-semibold ${className}`} role="group" aria-label="Idioma / Language">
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
