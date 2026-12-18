import type { InboundMessage } from '@/data/horizonte';
import type { TriageResult } from '@/lib/triage-schema';

/** Calls the server route that runs the Claude triage for one message. */
export async function requestTriage(message: Omit<InboundMessage, 'id'>): Promise<TriageResult> {
  const res = await fetch('/api/triage', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(message),
  });
  const data = (await res.json().catch(() => ({}))) as TriageResult & { error?: string };
  if (!res.ok) throw new Error(data.error ?? `Falha na triagem (${res.status}).`);
  return data;
}
