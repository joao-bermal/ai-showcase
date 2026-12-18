'use client';

// Inbox state lives in the browser (localStorage): the seeded messages with their
// precomputed triage, plus whatever the visitor pastes, edits, approves or forwards.
// "Restore demo" clears it.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import type { DepartmentId, InboundMessage } from '@/data/horizonte';
import { MESSAGES } from '@/data/horizonte';
import seededTriage from '@/data/triaged.json';
import type { TriageFields, TriageResult } from '@/lib/triage-schema';

export type TicketStatus = 'new' | 'in_review' | 'answered' | 'forwarded';

export const STATUS_LABELS: Record<TicketStatus, string> = {
  new: 'Novo',
  in_review: 'Em revisão',
  answered: 'Respondido',
  forwarded: 'Encaminhado',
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
  custom: (InboundMessage & { triage?: TriageResult })[];
  triage: Record<string, TriageResult>;
  states: Record<string, TicketState>;
};

const KEY = 'ai-showcase:triage:v1';
const EMPTY: Persisted = { custom: [], triage: {}, states: {} };
const SEEDED = seededTriage as Record<string, TriageResult>;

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
    const base = [...MESSAGES.map((m) => ({ ...m, triage: SEEDED[m.id] })), ...data.custom.map((m) => ({ ...m, custom: true }))];
    return base.map((m) => ({
      ...m,
      triage: data.triage[m.id] ?? m.triage,
      state: data.states[m.id] ?? { status: 'new' as const },
    }));
  }, [data]);

  const store = useMemo<Store>(
    () => ({
      ready,
      tickets,
      get: (id) => tickets.find((t) => t.id === id),
      update: (id, patch) =>
        save((d) => ({ ...d, states: { ...d.states, [id]: { ...(d.states[id] ?? { status: 'new' }), ...patch } } })),
      setTriage: (id, triage) => save((d) => ({ ...d, triage: { ...d.triage, [id]: triage } })),
      addMessage: (message, triage) => save((d) => ({ ...d, custom: [...d.custom, { ...message, triage }] })),
      reset: () => {
        localStorage.removeItem(KEY);
        setData(EMPTY);
      },
    }),
    [ready, tickets, save],
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useTriageStore(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error('useTriageStore must be used inside TriageStoreProvider');
  return store;
}
