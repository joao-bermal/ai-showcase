import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

import type { Channel } from '@/data/company';
import { isLang, type Lang } from '@/lib/i18n-core';
import { triageMessage } from '@/lib/triage';

export const maxDuration = 60;

// Per-instance guards so a shared link cannot drain the API budget. The workspace spend
// limit in the Claude Console is the real ceiling.
const MAX_BODY = 6000;
const DAILY_LIMIT = Number(process.env.LIVE_TRIAGE_DAILY_LIMIT ?? 60);
let windowStart = Date.now();
let used = 0;

const MSG = {
  pt: {
    limit: 'Limite diário de triagens ao vivo atingido. Tente amanhã.',
    empty: 'Mensagem vazia.',
    long: `Mensagem longa demais (máximo ${MAX_BODY} caracteres).`,
    busy: 'A API está ocupada. Tente de novo em alguns segundos.',
    key: 'Chave da API ausente ou inválida no servidor.',
    api: 'Erro da API',
    unknown: 'Erro inesperado.',
    missing: 'não informado',
  },
  en: {
    limit: 'Daily limit of live triages reached. Try again tomorrow.',
    empty: 'Empty message.',
    long: `Message too long (maximum ${MAX_BODY} characters).`,
    busy: 'The API is busy. Try again in a few seconds.',
    key: 'API key missing or invalid on the server.',
    api: 'API error',
    unknown: 'Unexpected error.',
    missing: 'not provided',
  },
} satisfies Record<Lang, Record<string, string>>;

export async function POST(request: Request) {
  const input = (await request.json().catch(() => null)) as {
    lang?: string; channel?: string; from?: string; fromName?: string; subject?: string; body?: string; receivedAt?: string;
  } | null;
  const lang: Lang = isLang(input?.lang) ? input.lang : 'pt';
  const m = MSG[lang];

  if (Date.now() - windowStart > 24 * 60 * 60 * 1000) {
    windowStart = Date.now();
    used = 0;
  }
  if (used >= DAILY_LIMIT) return NextResponse.json({ error: m.limit }, { status: 429 });

  const body = input?.body?.trim();
  if (!input || !body) return NextResponse.json({ error: m.empty }, { status: 400 });
  if (body.length > MAX_BODY) return NextResponse.json({ error: m.long }, { status: 400 });
  const channel = (input.channel && ['whatsapp', 'email', 'form'].includes(input.channel) ? input.channel : 'email') as Channel;

  used += 1;
  try {
    const result = await triageMessage(
      {
        channel,
        from: (input.from ?? '').slice(0, 200) || m.missing,
        fromName: (input.fromName ?? '').slice(0, 200) || m.missing,
        subject: input.subject?.slice(0, 300) || undefined,
        body,
        receivedAt: input.receivedAt ?? new Date().toISOString(),
      },
      lang,
    );
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return NextResponse.json({ error: m.busy }, { status: 429 });
    if (error instanceof Anthropic.AuthenticationError) return NextResponse.json({ error: m.key }, { status: 500 });
    if (error instanceof Anthropic.APIError) return NextResponse.json({ error: `${m.api} (${error.status}).` }, { status: 502 });
    return NextResponse.json({ error: error instanceof Error ? error.message : m.unknown }, { status: 500 });
  }
}
