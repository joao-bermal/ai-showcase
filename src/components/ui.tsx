import type { ReactNode } from 'react';

import type { Channel } from '@/data/horizonte';
import { CHANNELS } from '@/data/horizonte';
import type { TicketStatus } from '@/lib/store';
import { STATUS_LABELS } from '@/lib/store';
import type { Category, Priority } from '@/lib/triage-schema';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '@/lib/triage-schema';

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const time = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });

export const dateBR = (isoDate: string) => isoDate.split('-').reverse().join('/');

const PRIORITY_STYLE: Record<Priority, string> = {
  high: 'bg-red-50 text-red-700 ring-red-200',
  medium: 'bg-amber-50 text-amber-800 ring-amber-200',
  low: 'bg-stone-100 text-stone-600 ring-stone-200',
};

const CATEGORY_STYLE: Record<Category, string> = {
  order: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  quote: 'bg-sky-50 text-sky-800 ring-sky-200',
  complaint: 'bg-rose-50 text-rose-800 ring-rose-200',
  billing: 'bg-violet-50 text-violet-800 ring-violet-200',
  technical_question: 'bg-indigo-50 text-indigo-800 ring-indigo-200',
  return_exchange: 'bg-orange-50 text-orange-800 ring-orange-200',
  other: 'bg-stone-100 text-stone-600 ring-stone-200',
};

const STATUS_STYLE: Record<TicketStatus, string> = {
  new: 'bg-white text-stone-700 ring-stone-300',
  in_review: 'bg-amber-50 text-amber-800 ring-amber-200',
  answered: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  forwarded: 'bg-sky-50 text-sky-800 ring-sky-200',
};

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${className}`}>{children}</span>;
}

export const PriorityBadge = ({ value }: { value: Priority }) => <Pill className={PRIORITY_STYLE[value]}>{PRIORITY_LABELS[value]}</Pill>;
export const CategoryBadge = ({ value }: { value: Category }) => <Pill className={CATEGORY_STYLE[value]}>{CATEGORY_LABELS[value]}</Pill>;
export const StatusBadge = ({ value }: { value: TicketStatus }) => <Pill className={STATUS_STYLE[value]}>{STATUS_LABELS[value]}</Pill>;

export function ChannelIcon({ channel }: { channel: Channel }) {
  const style = { whatsapp: 'bg-green-600', email: 'bg-sky-600', form: 'bg-stone-600' }[channel];
  const letter = { whatsapp: 'W', email: '@', form: 'F' }[channel];
  return (
    <span title={CHANNELS[channel]} className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${style}`}>
      {letter}
    </span>
  );
}

export function Card({ title, aside, children, className = '' }: { title?: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-stone-200 bg-white p-5 ${className}`}>
      {(title || aside) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h2 className="text-sm font-semibold text-stone-900">{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
