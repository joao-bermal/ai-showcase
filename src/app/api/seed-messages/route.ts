import { NextResponse } from 'next/server';

import { MESSAGES } from '@/data/horizonte';

/** Seeded messages for scripts/precompute-triage.mjs. Local development only. */
export function GET() {
  if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(MESSAGES);
}
