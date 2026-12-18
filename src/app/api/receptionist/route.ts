import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

import type { AgendaState } from '@/lib/agenda';
import { isLang, type Lang } from '@/lib/i18n-core';
import { receptionistTurn } from '@/lib/receptionist';

export const maxDuration = 60;

// Per-instance guards so a shared link cannot drain the API budget. Each patient message is
// one turn (one to a few model calls). The workspace spend limit is the real ceiling.
const MAX_MESSAGE = 1000;
const MAX_HISTORY_CHARS = 120_000;
const DAILY_LIMIT = Number(process.env.RECEPTIONIST_DAILY_LIMIT ?? 120);
let windowStart = Date.now();
let used = 0;

const MSG = {
  pt: {
    limit: 'Limite diário de mensagens da demo atingido. Tente amanhã.',
    empty: 'Mensagem vazia.',
    long: `Mensagem longa demais (máximo ${MAX_MESSAGE} caracteres).`,
    history: 'Conversa longa demais. Comece uma nova.',
    state: 'Agenda inválida. Restaure a demo.',
    busy: 'A API está ocupada. Tente de novo em alguns segundos.',
    key: 'Chave da API ausente ou inválida no servidor.',
    api: 'Erro da API',
    unknown: 'Erro inesperado.',
  },
  en: {
    limit: 'Daily message limit for the demo reached. Try again tomorrow.',
    empty: 'Empty message.',
    long: `Message too long (maximum ${MAX_MESSAGE} characters).`,
    history: 'Conversation too long. Start a new one.',
    state: 'Invalid agenda. Restore the demo.',
    busy: 'The API is busy. Try again in a few seconds.',
    key: 'API key missing or invalid on the server.',
    api: 'API error',
    unknown: 'Unexpected error.',
  },
} satisfies Record<Lang, Record<string, string>>;

const validState = (s: unknown): s is AgendaState => {
  const v = s as AgendaState;
  return !!v && Array.isArray(v.appointments) && Array.isArray(v.patients) && Array.isArray(v.handoffs) && v.appointments.length < 1000 && v.patients.length < 500;
};

export async function POST(request: Request) {
  const input = (await request.json().catch(() => null)) as {
    lang?: string; state?: unknown; history?: unknown; message?: string; phone?: string; profileName?: string | null; opening?: string | null;
  } | null;
  const lang: Lang = isLang(input?.lang) ? input.lang : 'pt';
  const m = MSG[lang];

  if (Date.now() - windowStart > 24 * 60 * 60 * 1000) {
    windowStart = Date.now();
    used = 0;
  }
  if (used >= DAILY_LIMIT) return NextResponse.json({ error: m.limit }, { status: 429 });

  const message = input?.message?.trim();
  if (!input || !message) return NextResponse.json({ error: m.empty }, { status: 400 });
  if (message.length > MAX_MESSAGE) return NextResponse.json({ error: m.long }, { status: 400 });
  if (!validState(input.state)) return NextResponse.json({ error: m.state }, { status: 400 });
  const history = Array.isArray(input.history) ? input.history : [];
  if (JSON.stringify(history).length > MAX_HISTORY_CHARS || history.some((h) => h?.role !== 'user' && h?.role !== 'assistant')) {
    return NextResponse.json({ error: m.history }, { status: 400 });
  }

  used += 1;
  try {
    const turn = await receptionistTurn({
      lang,
      state: input.state,
      history,
      message,
      phone: String(input.phone ?? '').slice(0, 40),
      profileName: input.profileName ? String(input.profileName).slice(0, 80) : null,
      opening: input.opening ? String(input.opening).slice(0, 600) : null,
    });
    return NextResponse.json(turn);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return NextResponse.json({ error: m.busy }, { status: 429 });
    if (error instanceof Anthropic.AuthenticationError) return NextResponse.json({ error: m.key }, { status: 500 });
    if (error instanceof Anthropic.APIError) return NextResponse.json({ error: `${m.api} (${error.status}): ${error.message}` }, { status: 502 });
    return NextResponse.json({ error: error instanceof Error ? error.message : m.unknown }, { status: 500 });
  }
}
