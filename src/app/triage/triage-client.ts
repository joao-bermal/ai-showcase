import type { InboundMessage } from '@/data/horizonte';
import type { Lang } from '@/lib/i18n-core';
import type { TriageResult } from '@/lib/triage-schema';

/** Calls the server route that runs the Claude triage for one message in one language. */
export async function requestTriage(message: Omit<InboundMessage, 'id'>, lang: Lang): Promise<TriageResult> {
  const res = await fetch('/api/triage', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...message, lang }),
  });
  const data = (await res.json().catch(() => ({}))) as TriageResult & { error?: string };
  if (!res.ok) throw new Error(data.error ?? (lang === 'pt' ? `Falha na triagem (${res.status}).` : `Triage failed (${res.status}).`));
  return data;
}
