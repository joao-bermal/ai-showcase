'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { COMPANY } from '@/data/horizonte';
import { useTriageStore } from '@/lib/store';

const LINKS = [
  { href: '/triage', label: 'Fila' },
  { href: '/triage/nova', label: 'Cole sua mensagem' },
  { href: '/triage/painel', label: 'Painel' },
];

export function TriageNav() {
  const pathname = usePathname();
  const { reset } = useTriageStore();

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" className="text-sm font-semibold text-stone-900">
          <span className="text-amber-600">◆</span> {COMPANY.name}
        </Link>
        <nav className="flex gap-1 text-sm">
          {LINKS.map((l) => {
            const active = l.href === '/triage' ? pathname === '/triage' || /^\/triage\/M|^\/triage\/X/.test(pathname) : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-1.5 ${active ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'}`}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-xs text-stone-500">
          <span className="hidden sm:inline">Dados fictícios · envio simulado</span>
          <button
            onClick={() => {
              if (confirm('Restaurar a demo? Suas aprovações, edições e mensagens coladas serão apagadas deste navegador.')) reset();
            }}
            className="rounded-lg border border-stone-300 px-2.5 py-1 hover:bg-stone-50"
          >
            Restaurar demo
          </button>
        </div>
      </div>
    </header>
  );
}
