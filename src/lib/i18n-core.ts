// Shared by server and client code: the two languages and a localized string.

export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export type L = { pt: string; en: string };

export const pick = (value: L, lang: Lang): string => value[lang];

export const isLang = (value: unknown): value is Lang => value === 'pt' || value === 'en';

export const LOCALE: Record<Lang, string> = { pt: 'pt-BR', en: 'en-US' };
