'use client';

import Link from 'next/link';

import { Brand } from '@/components/brand';
import { clinicFor } from '@/data/clinic';
import { LangToggle, useLang } from '@/lib/i18n';

export function ReceptionistNav() {
  const { t, lang } = useLang();
  const clinic = clinicFor(lang);
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Brand size={28} subtitle={false} />
          <span className="hidden border-l border-stone-200 pl-3 text-sm text-stone-500 sm:inline">{clinic.name}</span>
        </Link>
        <div className="ml-auto flex items-center gap-3 text-xs text-stone-500">
          <span className="hidden md:inline">{t({ pt: 'Dados fictícios · nenhuma mensagem sai de verdade', en: 'Fictional data · no message is actually sent' })}</span>
          <LangToggle />
        </div>
      </div>
    </header>
  );
}
