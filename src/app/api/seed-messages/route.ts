import { NextResponse } from 'next/server';

import { seededMessages } from '@/data/horizonte';
import { isLang } from '@/lib/i18n-core';

/** Seeded messages in one language, for scripts/precompute-triage.mjs. Local development only. */
export function GET(request: Request) {
  if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const lang = new URL(request.url).searchParams.get('lang');
  return NextResponse.json(seededMessages(isLang(lang) ? lang : 'pt'));
}
