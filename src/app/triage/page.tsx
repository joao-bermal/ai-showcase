'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { CategoryBadge, ChannelIcon, PriorityBadge, StatusBadge, time } from '@/components/ui';
import { DEPARTMENTS, type Company, type DepartmentId } from '@/data/company';
import { useCompany, useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';
import { STATUS_LABELS, useTriageStore, type Ticket, type TicketStatus } from '@/lib/store';
import { CATEGORY_LABELS, PRIORITY_LABELS, type Category, type Priority } from '@/lib/triage-schema';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

function Select<T extends string>({ label, value, onChange, options }: { label: string; value: T | ''; onChange: (v: T | '') => void; options: Record<T, L> }) {
  const { t } = useLang();
  return (
    <label className="flex items-center gap-2 text-sm text-stone-600">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as T | '')} className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900">
        <option value="">{t({ pt: 'Todos', en: 'All' })}</option>
        {(Object.entries(options) as [T, L][]).map(([k, v]) => (
          <option key={k} value={k}>
            {t(v)}
          </option>
        ))}
      </select>
    </label>
  );
}

const customerName = (t: Ticket, company: Company) => {
  const id = t.triage?.record.customer_id;
  return company.customers.find((c) => c.id === id)?.name ?? t.triage?.record.fields.company ?? t.fromName;
};

const isDone = (t: Ticket) => t.state.status === 'answered' || t.state.status === 'forwarded';

export default function QueuePage() {
  const { tickets } = useTriageStore();
  const { t, lang } = useLang();
  const company = useCompany();
  const [category, setCategory] = useState<Category | ''>('');
  const [priority, setPriority] = useState<Priority | ''>('');
  const [department, setDepartment] = useState<DepartmentId | ''>('');
  const [status, setStatus] = useState<TicketStatus | ''>('');

  const rows = useMemo(
    () =>
      tickets
        .filter((x) => !category || x.triage?.record.category === category)
        .filter((x) => !priority || x.triage?.record.priority === priority)
        .filter((x) => !department || (x.state.forwardedTo ?? x.triage?.record.department) === department)
        .filter((x) => !status || x.state.status === status)
        .sort((a, b) => {
          const pa = a.triage ? PRIORITY_ORDER[a.triage.record.priority] : 3;
          const pb = b.triage ? PRIORITY_ORDER[b.triage.record.priority] : 3;
          return Number(isDone(a)) - Number(isDone(b)) || pa - pb || b.receivedAt.localeCompare(a.receivedAt);
        }),
    [tickets, category, priority, department, status],
  );

  const high = tickets.filter((x) => x.triage?.record.priority === 'high' && !isDone(x)).length;
  const pending = tickets.filter((x) => !isDone(x)).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t({ pt: 'Caixa de entrada', en: 'Inbox' })}</h1>
          <p className="mt-1 text-sm text-stone-500">
            {t({
              pt: `${tickets.length} mensagens de WhatsApp, e-mail e site · ${pending} pendentes · `,
              en: `${tickets.length} messages by text, email and the website · ${pending} pending · `,
            })}
            <span className="font-medium text-red-700">{t({ pt: `${high} de alta prioridade`, en: `${high} high priority` })}</span>
            {t({ pt: '. A IA já leu, classificou e preparou cada uma.', en: '. AI has already read, sorted and prepared each one.' })}
          </p>
        </div>
        <Link href="/triage/nova" className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">
          {t({ pt: 'Cole uma mensagem real', en: 'Paste a real message' })}
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 rounded-xl border border-stone-200 bg-white px-4 py-3">
        <Select label={t({ pt: 'Categoria', en: 'Category' })} value={category} onChange={setCategory} options={CATEGORY_LABELS} />
        <Select label={t({ pt: 'Prioridade', en: 'Priority' })} value={priority} onChange={setPriority} options={PRIORITY_LABELS} />
        <Select label={t({ pt: 'Setor', en: 'Team' })} value={department} onChange={setDepartment} options={DEPARTMENTS} />
        <Select label="Status" value={status} onChange={setStatus} options={STATUS_LABELS} />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-4 py-3">{t({ pt: 'Canal', en: 'Channel' })}</th>
              <th className="px-4 py-3">{t({ pt: 'Cliente', en: 'Customer' })}</th>
              <th className="px-4 py-3">{t({ pt: 'Resumo da IA', en: 'AI summary' })}</th>
              <th className="px-4 py-3">{t({ pt: 'Categoria', en: 'Category' })}</th>
              <th className="px-4 py-3">{t({ pt: 'Prioridade', en: 'Priority' })}</th>
              <th className="px-4 py-3">{t({ pt: 'Setor', en: 'Team' })}</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">{t({ pt: 'Hora', en: 'Time' })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map((x) => {
              const r = x.triage?.record;
              const dept = x.state.forwardedTo ?? r?.department;
              return (
                <tr key={x.id} className={`hover:bg-amber-50/40 ${isDone(x) ? 'opacity-60' : ''}`}>
                  <td className="px-4 py-3">
                    <Link href={`/triage/${x.id}`}>
                      <ChannelIcon channel={x.channel} />
                    </Link>
                  </td>
                  <td className="max-w-48 px-4 py-3">
                    <Link href={`/triage/${x.id}`} className="block truncate font-medium text-stone-900">
                      {customerName(x, company)}
                    </Link>
                    <span className="block truncate text-xs text-stone-500">{x.fromName}</span>
                  </td>
                  <td className="max-w-md px-4 py-3">
                    <Link href={`/triage/${x.id}`} className="line-clamp-2 text-stone-700">
                      {r?.summary ?? <span className="italic text-stone-400">{t({ pt: 'Ainda não triada neste idioma', en: 'Not triaged in this language yet' })}</span>}
                    </Link>
                    {r && r.alerts.length > 0 && (
                      <span className="mt-0.5 block text-xs text-amber-700">
                        ⚠ {r.alerts.length === 1 ? t({ pt: '1 alerta do ERP', en: '1 ERP alert' }) : t({ pt: `${r.alerts.length} alertas do ERP`, en: `${r.alerts.length} ERP alerts` })}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">{r && <CategoryBadge value={r.category} />}</td>
                  <td className="px-4 py-3">{r && <PriorityBadge value={r.priority} />}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-stone-600">{dept && t(DEPARTMENTS[dept])}</td>
                  <td className="px-4 py-3">
                    <StatusBadge value={x.state.status} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-stone-500">{time(x.receivedAt, lang)}</td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-stone-500">
                  {t({ pt: 'Nenhuma mensagem com esses filtros.', en: 'No messages match these filters.' })}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
