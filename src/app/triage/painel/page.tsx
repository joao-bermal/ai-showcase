'use client';

import { useState } from 'react';

import { Card } from '@/components/ui';
import { DEPARTMENTS, type DepartmentId } from '@/data/company';
import { useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';
import { useTriageStore } from '@/lib/store';
import { CATEGORY_LABELS, PRIORITY_LABELS, type Category, type Priority } from '@/lib/triage-schema';

// Claude Opus 5.5 list prices in USD per token (input, output, cache read, cache write).
const PRICE = { input: 4 / 1e6, output: 20 / 1e6, cacheRead: 0.2 / 1e6, cacheWrite: 5 / 1e6 };

function Bars<K extends string>({ counts, labels, color }: { counts: Record<K, number>; labels: Record<K, L>; color: string }) {
  const { t } = useLang();
  const max = Math.max(1, ...Object.values<number>(counts));
  return (
    <ul className="space-y-2">
      {(Object.keys(labels) as K[]).map((k) => (
        <li key={k} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 text-sm">
          <span className="truncate text-stone-600">{t(labels[k])}</span>
          <span className="h-2.5 rounded-full bg-stone-100">
            <span className={`block h-2.5 rounded-full ${color}`} style={{ width: `${(counts[k] / max) * 100}%` }} />
          </span>
          <span className="text-right tabular-nums text-stone-900">{counts[k]}</span>
        </li>
      ))}
    </ul>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-stone-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

const zero = <K extends string>(labels: Record<K, L>) => Object.fromEntries(Object.keys(labels).map((k) => [k, 0])) as Record<K, number>;

export default function DashboardPage() {
  const { tickets } = useTriageStore();
  const { t, locale } = useLang();
  const [manualMinutes, setManualMinutes] = useState(4);

  const triaged = tickets.filter((x) => x.triage);
  const byCategory = zero<Category>(CATEGORY_LABELS);
  const byPriority = zero<Priority>(PRIORITY_LABELS);
  const byDepartment = zero<DepartmentId>(DEPARTMENTS);
  let ms = 0;
  let cost = 0;
  for (const x of triaged) {
    const { record, usage } = x.triage!;
    byCategory[record.category] += 1;
    byPriority[record.priority] += 1;
    byDepartment[x.state.forwardedTo ?? record.department] += 1;
    ms += x.triage!.ms;
    cost += usage.input * PRICE.input + usage.output * PRICE.output + usage.cacheRead * PRICE.cacheRead + (usage.cacheWrite ?? 0) * PRICE.cacheWrite;
  }

  const answered = tickets.filter((x) => x.state.status === 'answered');
  const untouched = answered.filter((x) => !x.state.replyEdited && !x.state.fieldsEdited).length;
  const n = triaged.length || 1;
  const manualHours = (triaged.length * manualMinutes) / 60;
  const savedHours = Math.max(0, manualHours - ms / 3_600_000);
  const fmt = (v: number, digits = 1) => v.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">{t({ pt: 'Painel', en: 'Dashboard' })}</h1>
      <p className="mt-1 text-sm text-stone-500">
        {t({
          pt: 'O que a IA fez nesta caixa de entrada. Aprove ou edite mensagens na fila para ver os números de revisão mudarem.',
          en: 'What the AI did in this inbox. Approve or edit messages in the queue to see the review numbers change.',
        })}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t({ pt: 'Mensagens triadas', en: 'Messages triaged' })} value={String(triaged.length)} hint={t({ pt: `de ${tickets.length} recebidas`, en: `of ${tickets.length} received` })} />
        <Stat label={t({ pt: 'Tempo médio da IA', en: 'Average AI time' })} value={`${fmt(ms / n / 1000)} s`} hint={t({ pt: 'por mensagem, medido na chamada', en: 'per message, measured on the call' })} />
        <Stat
          label={t({ pt: 'Aprovadas sem edição', en: 'Approved without edits' })}
          value={answered.length ? t({ pt: `${untouched} de ${answered.length}`, en: `${untouched} of ${answered.length}` }) : '-'}
          hint={
            answered.length
              ? t({ pt: `${Math.round((untouched / answered.length) * 100)}% das respondidas`, en: `${Math.round((untouched / answered.length) * 100)}% of answered` })
              : t({ pt: 'aprove respostas na fila', en: 'approve replies in the queue' })
          }
        />
        <Stat label={t({ pt: 'Custo médio de IA', en: 'Average AI cost' })} value={`US$ ${fmt(cost / n, 3)}`} hint={t({ pt: 'por mensagem, preço de tabela do modelo', en: 'per message, at model list price' })} />
      </div>

      <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50 p-5">
        <p className="text-sm text-brand-900">
          {t({ pt: 'Se uma pessoa leva', en: 'If a person takes' })}
          <input
            type="number"
            min={1}
            max={30}
            value={manualMinutes}
            onChange={(e) => setManualMinutes(Math.max(1, Number(e.target.value) || 1))}
            className="mx-2 w-14 rounded border border-brand-300 bg-white px-1.5 py-0.5 text-center tabular-nums"
          />
          {t({
            pt: `minutos para ler, consultar o sistema e encaminhar cada mensagem, estas ${triaged.length} mensagens custariam cerca de `,
            en: `minutes to read, look up the system and route each message, these ${triaged.length} messages would take about `,
          })}
          <strong>{fmt(manualHours)} h</strong>
          {t({ pt: ` de triagem manual. A IA fez em ${fmt(ms / 60000)} min: cerca de `, en: ` of manual triage. The AI did it in ${fmt(ms / 60000)} min: about ` })}
          <strong>{fmt(savedHours)} h</strong>
          {t({
            pt: ' devolvidas para a equipe, que só revisa. O tempo manual é uma premissa: ajuste com o número real do cliente.',
            en: ' given back to the team, who only review. The manual time is an assumption: adjust it with the real number from the client.',
          })}
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card title={t({ pt: 'Por categoria', en: 'By category' })}>
          <Bars counts={byCategory} labels={CATEGORY_LABELS} color="bg-brand-500" />
        </Card>
        <Card title={t({ pt: 'Por prioridade', en: 'By priority' })}>
          <Bars counts={byPriority} labels={PRIORITY_LABELS} color="bg-[#c0705e]" />
        </Card>
        <Card title={t({ pt: 'Por setor', en: 'By team' })}>
          <Bars counts={byDepartment} labels={DEPARTMENTS} color="bg-stone-700" />
        </Card>
      </div>
    </div>
  );
}
