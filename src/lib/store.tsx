'use client';

// Inbox state lives in the browser (localStorage): the seeded messages with their
// precomputed triage in each language, plus whatever the visitor pastes, edits, approves
// or forwards. "Restore demo" clears it.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import type { DepartmentId, InboundMessage } from '@/data/horizonte';
import { seededMessages } from '@/data/horizonte';
import seededEn from '@/data/triaged.en.json';
import seededPt from '@/data/triaged.pt.json';
import type { L, Lang } from '@/lib/i18n-core';
import type { TriageFields, TriageResult } from '@/lib/triage-schema';

import { useLang } from './i18n';

export type TicketStatus = 'new' | 'in_review' | 'answered' | 'forwarded';

export const STATUS_LABELS: Record<TicketStatus, L> = {
  new: { pt: 'Novo', en: 'New' },
  in_review: { pt: 'Em revisão', en: 'In review' },
  answered: { pt: 'Respondido', en: 'Answered' },
  forwarded: { pt: 'Encaminhado', en: 'Forwarded' },
};

export type TicketState = {
  status: TicketStatus;
  reply?: string;
  fields?: TriageFields;
  forwardedTo?: DepartmentId;
  replyEdited?: boolean;
  fieldsEdited?: boolean;
  resolvedAt?: string;
};

export type Ticket = InboundMessage & { triage?: TriageResult; state: TicketState; custom?: boolean };

type Persisted = {
  custom: InboundMessage[];
  /** Keyed by `${lang}:${id}`. */
  triage: Record<string, TriageResult>;
  /** Review state per language, keyed by `${lang}:${id}`, since replies are language specific. */
  states: Record<string, TicketState>;
};

const KEY = 'ai-showcase:triage:v2';
const EMPTY: Persisted = { custom: [], triage: {}, states: {} };
const SEEDED: Record<Lang, Record<string, TriageResult>> = {
  pt: seededPt as Record<string, TriageResult>,
  en: seededEn as Record<string, TriageResult>,
};

type Store = {
  ready: boolean;
  tickets: Ticket[];
  get: (id: string) => Ticket | undefined;
  update: (id: string, patch: Partial<TicketState>) => void;
  setTriage: (id: string, triage: TriageResult) => void;
  addMessage: (message: InboundMessage, triage: TriageResult) => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function TriageStoreProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const [data, setData] = useState<Persisted>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // Reading localStorage after mount keeps the server render and hydration identical.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setData({ ...EMPTY, ...(JSON.parse(raw) as Persisted) });
    } catch {
      localStorage.removeItem(KEY);
    }
    setReady(true);
  }, []);

  const save = useCallback((fn: (d: Persisted) => Persisted) => {
    setData((prev) => {
      const next = fn(prev);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const tickets = useMemo<Ticket[]>(() => {
    const seeded = seededMessages(lang).map((m) => ({ ...m, triage: SEEDED[lang][m.id] }));
    const custom = data.custom.map((m) => ({ ...m, custom: true, triage: undefined }));
    return [...seeded, ...custom].map((m) => ({
      ...m,
      triage: data.triage[`${lang}:${m.id}`] ?? m.triage,
      state: data.states[`${lang}:${m.id}`] ?? { status: 'new' as const },
    }));
  }, [data, lang]);

  const store = useMemo<Store>(
    () => ({
      ready,
      tickets,
      get: (id) => tickets.find((t) => t.id === id),
      update: (id, patch) =>
        save((d) => {
          const key = `${lang}:${id}`;
          return { ...d, states: { ...d.states, [key]: { ...(d.states[key] ?? { status: 'new' }), ...patch } } };
        }),
      setTriage: (id, triage) => save((d) => ({ ...d, triage: { ...d.triage, [`${lang}:${id}`]: triage } })),
      addMessage: (message, triage) =>
        save((d) => ({ ...d, custom: [...d.custom, message], triage: { ...d.triage, [`${lang}:${message.id}`]: triage } })),
      reset: () => {
        localStorage.removeItem(KEY);
        setData(EMPTY);
      },
    }),
    [ready, tickets, save, lang],
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useTriageStore(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error('useTriageStore must be used inside TriageStoreProvider');
  return store;
}
