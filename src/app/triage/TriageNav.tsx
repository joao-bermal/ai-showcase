'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LangToggle, useCompany, useLang } from '@/lib/i18n';
import { useTriageStore } from '@/lib/store';

const LINKS = [
  { href: '/triage', label: { pt: 'Fila', en: 'Queue' } },
  { href: '/triage/nova', label: { pt: 'Cole sua mensagem', en: 'Paste your message' } },
  { href: '/triage/painel', label: { pt: 'Painel', en: 'Dashboard' } },
];

export function TriageNav() {
  const pathname = usePathname();
  const { reset } = useTriageStore();
  const { t } = useLang();
  const company = useCompany();

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" className="text-sm font-semibold text-stone-900">
          <span className="text-amber-600">◆</span> {company.name}
        </Link>
        <nav className="flex gap-1 text-sm">
          {LINKS.map((l) => {
            const active = l.href === '/triage' ? pathname === '/triage' || /^\/triage\/[MX]/.test(pathname) : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-1.5 ${active ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'}`}>
                {t(l.label)}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-xs text-stone-500">
          <span className="hidden md:inline">{t({ pt: 'Dados fictícios · envio simulado', en: 'Fictional data · sending is simulated' })}</span>
          <LangToggle />
          <button
            onClick={() => {
              if (confirm(t({ pt: 'Restaurar a demo? Suas aprovações, edições e mensagens coladas serão apagadas deste navegador.', en: 'Restore the demo? Your approvals, edits and pasted messages will be cleared from this browser.' }))) reset();
            }}
            className="rounded-lg border border-stone-300 px-2.5 py-1 hover:bg-stone-50"
          >
            {t({ pt: 'Restaurar demo', en: 'Restore demo' })}
          </button>
        </div>
      </div>
    </header>
  );
}
