import { NextResponse } from 'next/server';

import { companyFor } from '@/data/company';
import { isLang } from '@/lib/i18n-core';

/** Seeded messages in one language, for scripts/precompute-triage.mjs. Local development only. */
export function GET(request: Request) {
  if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const lang = new URL(request.url).searchParams.get('lang');
  return NextResponse.json(companyFor(isLang(lang) ? lang : 'en').messages);
}
