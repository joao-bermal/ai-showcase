import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

import { CHANNELS, type Channel } from '@/data/horizonte';
import { triageMessage } from '@/lib/triage';

export const maxDuration = 60;

// Per-instance guards so a shared link cannot drain the API budget. The workspace spend
// limit in the Claude Console is the real ceiling.
const MAX_BODY = 6000;
const DAILY_LIMIT = Number(process.env.LIVE_TRIAGE_DAILY_LIMIT ?? 60);
let windowStart = Date.now();
let used = 0;

export async function POST(request: Request) {
  if (Date.now() - windowStart > 24 * 60 * 60 * 1000) {
    windowStart = Date.now();
    used = 0;
  }
  if (used >= DAILY_LIMIT) {
    return NextResponse.json({ error: 'Limite diário de triagens ao vivo atingido. Tente amanhã.' }, { status: 429 });
  }

  const input = (await request.json().catch(() => null)) as {
    channel?: string; from?: string; fromName?: string; subject?: string; body?: string; receivedAt?: string;
  } | null;
  const body = input?.body?.trim();
  if (!input || !body) return NextResponse.json({ error: 'Mensagem vazia.' }, { status: 400 });
  if (body.length > MAX_BODY) return NextResponse.json({ error: `Mensagem longa demais (máximo ${MAX_BODY} caracteres).` }, { status: 400 });
  const channel = (input.channel && input.channel in CHANNELS ? input.channel : 'email') as Channel;

  used += 1;
  try {
    const result = await triageMessage({
      channel,
      from: (input.from ?? '').slice(0, 200) || 'não informado',
      fromName: (input.fromName ?? '').slice(0, 200) || 'não informado',
      subject: input.subject?.slice(0, 300) || undefined,
      body,
      receivedAt: input.receivedAt ?? new Date().toISOString(),
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ error: 'A API está ocupada. Tente de novo em alguns segundos.' }, { status: 429 });
    }
    if (error instanceof Anthropic.AuthenticationError) {
      return NextResponse.json({ error: 'Chave da API ausente ou inválida no servidor.' }, { status: 500 });
    }
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json({ error: `Erro da API (${error.status}).` }, { status: 502 });
    }
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Erro inesperado.' }, { status: 500 });
  }
}
