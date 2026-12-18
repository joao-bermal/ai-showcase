'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { CategoryBadge, ChannelIcon, PriorityBadge, StatusBadge, time } from '@/components/ui';
import { CUSTOMERS, DEPARTMENTS, type DepartmentId } from '@/data/horizonte';
import { STATUS_LABELS, useTriageStore, type Ticket, type TicketStatus } from '@/lib/store';
import { CATEGORY_LABELS, PRIORITY_LABELS, type Category, type Priority } from '@/lib/triage-schema';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

function Select<T extends string>({ label, value, onChange, options }: { label: string; value: T | ''; onChange: (v: T | '') => void; options: Record<T, string> }) {
  return (
    <label className="flex items-center gap-2 text-sm text-stone-600">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as T | '')} className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900">
        <option value="">Todos</option>
        {(Object.entries(options) as [T, string][]).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
}

const customerName = (t: Ticket) => {
  const id = t.triage?.record.customer_id;
  return CUSTOMERS.find((c) => c.id === id)?.name ?? t.triage?.record.fields.company ?? t.fromName;
};

export default function QueuePage() {
  const { tickets } = useTriageStore();
  const [category, setCategory] = useState<Category | ''>('');
  const [priority, setPriority] = useState<Priority | ''>('');
  const [department, setDepartment] = useState<DepartmentId | ''>('');
  const [status, setStatus] = useState<TicketStatus | ''>('');

  const rows = useMemo(
    () =>
      tickets
        .filter((t) => !category || t.triage?.record.category === category)
        .filter((t) => !priority || t.triage?.record.priority === priority)
        .filter((t) => !department || (t.state.forwardedTo ?? t.triage?.record.department) === department)
        .filter((t) => !status || t.state.status === status)
        .sort((a, b) => {
          const done = (t: Ticket) => (t.state.status === 'answered' || t.state.status === 'forwarded' ? 1 : 0);
          const pa = a.triage ? PRIORITY_ORDER[a.triage.record.priority] : 3;
          const pb = b.triage ? PRIORITY_ORDER[b.triage.record.priority] : 3;
          return done(a) - done(b) || pa - pb || b.receivedAt.localeCompare(a.receivedAt);
        }),
    [tickets, category, priority, department, status],
  );

  const triaged = tickets.filter((t) => t.triage);
  const high = triaged.filter((t) => t.triage!.record.priority === 'high' && t.state.status !== 'answered' && t.state.status !== 'forwarded').length;
  const pending = tickets.filter((t) => t.state.status === 'new' || t.state.status === 'in_review').length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Caixa de entrada</h1>
          <p className="mt-1 text-sm text-stone-500">
            {tickets.length} mensagens de WhatsApp, e-mail e site · {pending} pendentes · <span className="font-medium text-red-700">{high} de alta prioridade</span>. A IA já leu, classificou e preparou cada uma.
          </p>
        </div>
        <Link href="/triage/nova" className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">
          Cole uma mensagem real
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 rounded-xl border border-stone-200 bg-white px-4 py-3">
        <Select label="Categoria" value={category} onChange={setCategory} options={CATEGORY_LABELS} />
        <Select label="Prioridade" value={priority} onChange={setPriority} options={PRIORITY_LABELS} />
        <Select label="Setor" value={department} onChange={setDepartment} options={DEPARTMENTS} />
        <Select label="Status" value={status} onChange={setStatus} options={STATUS_LABELS} />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-4 py-3">Canal</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Resumo da IA</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Prioridade</th>
              <th className="px-4 py-3">Setor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Hora</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map((t) => {
              const r = t.triage?.record;
              const dept = t.state.forwardedTo ?? r?.department;
              const done = t.state.status === 'answered' || t.state.status === 'forwarded';
              return (
                <tr key={t.id} className={`cursor-pointer hover:bg-amber-50/40 ${done ? 'opacity-60' : ''}`}>
                  <td className="px-4 py-3">
                    <Link href={`/triage/${t.id}`}>
                      <ChannelIcon channel={t.channel} />
                    </Link>
                  </td>
                  <td className="max-w-48 px-4 py-3">
                    <Link href={`/triage/${t.id}`} className="block truncate font-medium text-stone-900">
                      {customerName(t)}
                    </Link>
                    <span className="block truncate text-xs text-stone-500">{t.fromName}</span>
                  </td>
                  <td className="max-w-md px-4 py-3">
                    <Link href={`/triage/${t.id}`} className="line-clamp-2 text-stone-700">
                      {r?.summary ?? <span className="italic text-stone-400">Ainda não triada</span>}
                    </Link>
                    {r && r.alerts.length > 0 && <span className="mt-0.5 block text-xs text-amber-700">⚠ {r.alerts.length === 1 ? '1 alerta do ERP' : `${r.alerts.length} alertas do ERP`}</span>}
                  </td>
                  <td className="px-4 py-3">{r && <CategoryBadge value={r.category} />}</td>
                  <td className="px-4 py-3">{r && <PriorityBadge value={r.priority} />}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-stone-600">{dept && DEPARTMENTS[dept]}</td>
                  <td className="px-4 py-3">
                    <StatusBadge value={t.state.status} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-stone-500">{time(t.receivedAt)}</td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-stone-500">
                  Nenhuma mensagem com esses filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
