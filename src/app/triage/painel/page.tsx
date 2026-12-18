'use client';

import { useState } from 'react';

import { Card } from '@/components/ui';
import { DEPARTMENTS, type DepartmentId } from '@/data/horizonte';
import { useTriageStore } from '@/lib/store';
import { CATEGORY_LABELS, PRIORITY_LABELS, type Category, type Priority } from '@/lib/triage-schema';

// Claude Opus 5.5 list prices in USD per token (input, output, cache read, cache write).
const PRICE = { input: 4 / 1e6, output: 20 / 1e6, cacheRead: 0.2 / 1e6, cacheWrite: 5 / 1e6 };

function Bars<K extends string>({ counts, labels, color }: { counts: Record<K, number>; labels: Record<K, string>; color: string }) {
  const max = Math.max(1, ...Object.values<number>(counts));
  return (
    <ul className="space-y-2">
      {(Object.keys(labels) as K[]).map((k) => (
        <li key={k} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 text-sm">
          <span className="truncate text-stone-600">{labels[k]}</span>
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

const zero = <K extends string>(labels: Record<K, string>) => Object.fromEntries(Object.keys(labels).map((k) => [k, 0])) as Record<K, number>;

export default function DashboardPage() {
  const { tickets } = useTriageStore();
  const [manualMinutes, setManualMinutes] = useState(4);

  const triaged = tickets.filter((t) => t.triage);
  const byCategory = zero<Category>(CATEGORY_LABELS);
  const byPriority = zero<Priority>(PRIORITY_LABELS);
  const byDepartment = zero<DepartmentId>(DEPARTMENTS);
  let ms = 0;
  let cost = 0;
  for (const t of triaged) {
    const { record, usage } = t.triage!;
    byCategory[record.category] += 1;
    byPriority[record.priority] += 1;
    byDepartment[t.state.forwardedTo ?? record.department] += 1;
    ms += t.triage!.ms;
    cost += usage.input * PRICE.input + usage.output * PRICE.output + usage.cacheRead * PRICE.cacheRead + (usage.cacheWrite ?? 0) * PRICE.cacheWrite;
  }

  const answered = tickets.filter((t) => t.state.status === 'answered');
  const untouched = answered.filter((t) => !t.state.replyEdited && !t.state.fieldsEdited).length;
  const n = triaged.length || 1;
  const savedHours = (triaged.length * manualMinutes) / 60 - ms / 3_600_000;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Painel</h1>
      <p className="mt-1 text-sm text-stone-500">O que a IA fez nesta caixa de entrada. Aprove ou edite mensagens na fila para ver os números de revisão mudarem.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Mensagens triadas" value={String(triaged.length)} hint={`de ${tickets.length} recebidas`} />
        <Stat label="Tempo médio da IA" value={`${(ms / n / 1000).toFixed(1)} s`} hint="por mensagem, medido na chamada" />
        <Stat
          label="Aprovadas sem edição"
          value={answered.length ? `${untouched} de ${answered.length}` : '-'}
          hint={answered.length ? `${Math.round((untouched / answered.length) * 100)}% das respondidas` : 'aprove respostas na fila'}
        />
        <Stat label="Custo médio de IA" value={`US$ ${(cost / n).toFixed(3)}`} hint="por mensagem, preço de tabela do modelo" />
      </div>

      <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-5">
        <p className="text-sm text-amber-900">
          Se uma pessoa leva
          <input
            type="number"
            min={1}
            max={30}
            value={manualMinutes}
            onChange={(e) => setManualMinutes(Math.max(1, Number(e.target.value) || 1))}
            className="mx-2 w-14 rounded border border-amber-400 bg-white px-1.5 py-0.5 text-center tabular-nums"
          />
          minutos para ler, consultar o sistema e encaminhar cada mensagem, estas {triaged.length} mensagens custariam cerca de{' '}
          <strong>{((triaged.length * manualMinutes) / 60).toFixed(1)} h</strong> de triagem manual. A IA fez em {(ms / 60000).toFixed(1)} min: cerca de{' '}
          <strong>{Math.max(0, savedHours).toFixed(1)} h</strong> devolvidas para a equipe, que só revisa. O tempo manual é uma premissa: ajuste com o número real do cliente.
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card title="Por categoria">
          <Bars counts={byCategory} labels={CATEGORY_LABELS} color="bg-amber-500" />
        </Card>
        <Card title="Por prioridade">
          <Bars counts={byPriority} labels={PRIORITY_LABELS} color="bg-red-400" />
        </Card>
        <Card title="Por setor">
          <Bars counts={byDepartment} labels={DEPARTMENTS} color="bg-sky-500" />
        </Card>
      </div>
    </div>
  );
}
