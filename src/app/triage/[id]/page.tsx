'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { brl, Card, CategoryBadge, ChannelIcon, dateBR, PriorityBadge, StatusBadge, time } from '@/components/ui';
import { CATALOG, CHANNELS, CUSTOMERS, DEPARTMENTS, type DepartmentId } from '@/data/horizonte';
import { useTriageStore, type Ticket } from '@/lib/store';
import { SENTIMENT_LABELS, type TriageFields, type TriageResult } from '@/lib/triage-schema';

import { requestTriage } from '../triage-client';

const FIELD_LABELS: [keyof Omit<TriageFields, 'referenced_documents'>, string][] = [
  ['company', 'Empresa'],
  ['contact_name', 'Contato'],
  ['contact', 'E-mail ou telefone'],
  ['cnpj', 'CNPJ'],
  ['deadline', 'Prazo desejado'],
  ['delivery_address', 'Endereço de entrega'],
  ['amount_mentioned', 'Valor citado'],
];

export default function TicketPage() {
  const { id } = useParams<{ id: string }>();
  const { ready, get, update } = useTriageStore();
  const ticket = get(id);

  useEffect(() => {
    if (ticket && ticket.triage && ticket.state.status === 'new') update(ticket.id, { status: 'in_review' });
  }, [ticket, update]);

  if (!ticket) {
    return ready ? (
      <p className="text-stone-500">
        Mensagem não encontrada. <Link href="/triage" className="underline">Voltar para a fila</Link>
      </p>
    ) : null;
  }

  return (
    <div>
      <Link href="/triage" className="text-sm text-stone-500 hover:text-stone-900">
        ← Fila
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <ChannelIcon channel={ticket.channel} />
        <h1 className="text-xl font-semibold tracking-tight">{ticket.triage?.record.summary ?? ticket.subject ?? 'Mensagem'}</h1>
        <StatusBadge value={ticket.state.status} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <Card title="Mensagem original" aside={<span className="text-xs text-stone-500">{CHANNELS[ticket.channel]} · {time(ticket.receivedAt)}</span>}>
            <p className="text-sm text-stone-500">
              De <span className="font-medium text-stone-800">{ticket.fromName}</span> &lt;{ticket.from}&gt;
            </p>
            {ticket.subject && <p className="mt-1 text-sm font-medium text-stone-800">{ticket.subject}</p>}
            <div className={`mt-3 whitespace-pre-wrap rounded-lg p-4 text-sm leading-relaxed ${ticket.channel === 'whatsapp' ? 'bg-green-50 text-stone-800' : 'bg-stone-50 text-stone-800'}`}>{ticket.body}</div>
          </Card>
          {ticket.triage && <CustomerCard customerId={ticket.triage.record.customer_id} />}
        </div>

        <div className="space-y-5 lg:col-span-7">
          {ticket.triage ? <TriagePanels key={ticket.triage.triagedAt} ticket={ticket} triage={ticket.triage} /> : <TriageNow ticket={ticket} />}
        </div>
      </div>
    </div>
  );
}

function TriageNow({ ticket }: { ticket: Ticket }) {
  const { setTriage } = useTriageStore();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <Card title="Triagem">
      <p className="text-sm text-stone-600">Esta mensagem ainda não passou pela IA.</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <button
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setError(null);
          try {
            setTriage(ticket.id, await requestTriage(ticket));
          } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
          } finally {
            setPending(false);
          }
        }}
        className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {pending ? 'Triando...' : 'Triar agora'}
      </button>
    </Card>
  );
}

function CustomerCard({ customerId }: { customerId: string | null }) {
  const customer = CUSTOMERS.find((c) => c.id === customerId);
  if (!customer) {
    return (
      <Card title="Cliente no ERP">
        <p className="text-sm text-stone-500">Remetente não encontrado no cadastro. Pode ser um cliente novo.</p>
      </Card>
    );
  }
  return (
    <Card title="Cliente no ERP" aside={<span className="rounded-full bg-stone-900 px-2 py-0.5 text-xs font-semibold text-white">Curva {customer.tier}</span>}>
      <p className="font-medium text-stone-900">{customer.name}</p>
      <p className="text-xs text-stone-500">
        CNPJ {customer.cnpj} · {customer.segment} · {customer.city} · prazo {customer.paymentTerms} · média {brl(customer.monthlyAverage)}/mês
      </p>
      <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">Títulos</h3>
      {customer.receivables.length ? (
        <ul className="mt-1 space-y-1 text-sm">
          {customer.receivables.map((r) => (
            <li key={r.invoice} className="flex justify-between gap-2">
              <span>
                {r.invoice} · vence {dateBR(r.due)}
              </span>
              <span className={r.status === 'overdue' ? 'font-semibold text-red-700' : 'text-stone-600'}>
                {brl(r.amount)} {r.status === 'overdue' ? '· vencido' : ''}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-stone-500">Nenhum título em aberto.</p>
      )}
      <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">Pedidos recentes</h3>
      {customer.recentOrders.length ? (
        <ul className="mt-1 space-y-2 text-sm">
          {customer.recentOrders.map((o) => (
            <li key={o.number}>
              <span className="font-medium">{o.number}</span> · {dateBR(o.date)} · {brl(o.total)}
              <span className="block text-xs text-stone-500">
                {o.status}. {o.summary}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-stone-500">Nenhum pedido recente.</p>
      )}
    </Card>
  );
}

function TriagePanels({ ticket, triage }: { ticket: Ticket; triage: TriageResult }) {
  const { update, setTriage } = useTriageStore();
  const r = triage.record;
  const done = ticket.state.status === 'answered' || ticket.state.status === 'forwarded';
  const [fields, setFields] = useState<TriageFields>(ticket.state.fields ?? r.fields);
  const [reply, setReply] = useState(ticket.state.reply ?? r.suggested_reply ?? '');
  const [forwardTo, setForwardTo] = useState<DepartmentId>(r.department);
  const [note, setNote] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);

  const saveFields = (next: TriageFields) => {
    setFields(next);
    update(ticket.id, { fields: next, fieldsEdited: JSON.stringify(next) !== JSON.stringify(r.fields) });
  };

  return (
    <>
      <Card
        title="Triagem da IA"
        aside={
          <span className="text-xs text-stone-500">
            {(triage.ms / 1000).toFixed(1)} s · confiança {Math.round(r.confidence * 100)}%
          </span>
        }
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">Categoria</dt>
            <dd className="mt-1">
              <CategoryBadge value={r.category} />
              <p className="mt-1 text-sm text-stone-600">{r.category_reason}</p>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">Prioridade</dt>
            <dd className="mt-1">
              <PriorityBadge value={r.priority} />
              <p className="mt-1 text-sm text-stone-600">{r.priority_reason}</p>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">Setor</dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">{DEPARTMENTS[r.department]}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">Sentimento</dt>
            <dd className="mt-1 text-sm font-medium text-stone-900">{SENTIMENT_LABELS[r.sentiment]}</dd>
          </div>
        </dl>
        <div className="mt-4 rounded-lg bg-stone-50 p-3 text-sm">
          <span className="font-semibold text-stone-900">Próximo passo: </span>
          <span className="text-stone-700">{r.next_step}</span>
        </div>
      </Card>

      {r.alerts.length > 0 && (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-5">
          <h2 className="text-sm font-semibold text-amber-900">Alertas do ERP</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">
            {r.alerts.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {r.items.length > 0 && <ItemsCard items={r.items} />}

      <Card title="Dados extraídos" aside={<span className="text-xs text-stone-500">Editáveis</span>}>
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELD_LABELS.map(([key, label]) => (
            <label key={key} className="text-xs font-medium text-stone-500">
              {label}
              <input
                defaultValue={fields[key] ?? ''}
                disabled={done}
                onBlur={(e) => {
                  const value = e.target.value.trim() || null;
                  if (value !== fields[key]) saveFields({ ...fields, [key]: value });
                }}
                placeholder="não informado"
                className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm text-stone-900 outline-none placeholder:text-stone-300 focus:border-stone-900 disabled:bg-stone-50"
              />
            </label>
          ))}
          <label className="text-xs font-medium text-stone-500">
            Documentos citados
            <input
              defaultValue={fields.referenced_documents.join(', ')}
              disabled={done}
              onBlur={(e) => {
                const docs = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                if (docs.join(',') !== fields.referenced_documents.join(',')) saveFields({ ...fields, referenced_documents: docs });
              }}
              placeholder="nenhum"
              className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm text-stone-900 outline-none placeholder:text-stone-300 focus:border-stone-900 disabled:bg-stone-50"
            />
          </label>
        </div>
      </Card>

      <Card title="Resposta sugerida" aside={<span className="text-xs text-stone-500">{done ? 'Concluída' : 'Revise antes de aprovar. Nada é enviado sem aprovação.'}</span>}>
        {r.suggested_reply === null && !ticket.state.reply ? (
          <p className="text-sm text-stone-500">A IA não sugeriu resposta (provável spam). Arquive ou encaminhe.</p>
        ) : (
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            disabled={done}
            rows={ticket.channel === 'whatsapp' ? 6 : 11}
            className="w-full rounded-lg border border-stone-300 p-3 text-sm leading-relaxed outline-none focus:border-stone-900 disabled:bg-stone-50"
          />
        )}
        {!done ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <button
              disabled={!reply.trim()}
              onClick={() => {
                update(ticket.id, { status: 'answered', reply, replyEdited: reply !== (r.suggested_reply ?? ''), resolvedAt: new Date().toISOString() });
                setNote(`Resposta aprovada. Envio simulado por ${CHANNELS[ticket.channel]}.`);
              }}
              className="rounded-lg bg-stone-900 px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              Aprovar e enviar
            </button>
            <span className="ml-2 text-stone-500">ou encaminhar para</span>
            <select value={forwardTo} onChange={(e) => setForwardTo(e.target.value as DepartmentId)} className="rounded-lg border border-stone-300 bg-white px-2 py-2">
              {(Object.entries(DEPARTMENTS) as [DepartmentId, string][]).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                update(ticket.id, { status: 'forwarded', forwardedTo: forwardTo, reply, resolvedAt: new Date().toISOString() });
                setNote(`Encaminhada para ${DEPARTMENTS[forwardTo]}.`);
              }}
              className="rounded-lg border border-stone-300 px-4 py-2 hover:bg-stone-50"
            >
              Encaminhar
            </button>
            <button
              disabled={retrying}
              onClick={async () => {
                setRetrying(true);
                try {
                  setTriage(ticket.id, await requestTriage(ticket));
                  update(ticket.id, { reply: undefined, fields: undefined, replyEdited: false, fieldsEdited: false });
                } catch (e) {
                  setNote(e instanceof Error ? e.message : String(e));
                } finally {
                  setRetrying(false);
                }
              }}
              className="ml-auto px-2 py-2 text-stone-500 hover:text-stone-900 disabled:opacity-50"
            >
              {retrying ? 'Refazendo...' : 'Refazer triagem'}
            </button>
          </div>
        ) : (
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="text-emerald-700">
              {ticket.state.status === 'answered' ? `Respondida${ticket.state.replyEdited ? ' com edição' : ' sem edição'}.` : `Encaminhada para ${DEPARTMENTS[ticket.state.forwardedTo ?? r.department]}.`}
            </span>
            <button onClick={() => update(ticket.id, { status: 'in_review', resolvedAt: undefined })} className="text-stone-500 underline hover:text-stone-900">
              Reabrir
            </button>
          </div>
        )}
        {note && <p className="mt-2 text-sm text-stone-600">{note}</p>}
      </Card>
    </>
  );
}

function ItemsCard({ items }: { items: TriageResult['record']['items'] }) {
  const rows = items.map((item) => {
    const product = CATALOG.find((p) => p.sku === item.sku);
    const subtotal = product && item.quantity ? product.price * item.quantity : null;
    return { item, product, subtotal };
  });
  const total = rows.reduce((sum, r) => sum + (r.subtotal ?? 0), 0);
  const unmatched = rows.filter((r) => !r.product).length;

  return (
    <Card title="Itens casados com o catálogo" aside={unmatched > 0 ? <span className="text-xs font-medium text-red-700">{unmatched} sem correspondência</span> : undefined}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="py-2 pr-3">Como o cliente escreveu</th>
              <th className="py-2 pr-3">Item do catálogo</th>
              <th className="py-2 pr-3 text-right">Qtd.</th>
              <th className="py-2 pr-3 text-right">Estoque</th>
              <th className="py-2 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map(({ item, product, subtotal }, i) => {
              const short = product && item.quantity !== null && item.quantity > product.stock;
              return (
                <tr key={i} className={product ? '' : 'bg-red-50/60'}>
                  <td className="py-2 pr-3 text-stone-600">&ldquo;{item.as_written}&rdquo;</td>
                  <td className="py-2 pr-3">
                    {product ? (
                      <>
                        <span className="text-stone-900">{product.name}</span>
                        <span className="block text-xs text-stone-400">
                          {product.sku} · {product.unit} · {brl(product.price)}
                        </span>
                      </>
                    ) : (
                      <span className="font-medium text-red-700">Sem correspondência</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    {item.quantity ?? '?'} {item.unit && <span className="text-xs text-stone-400">{item.unit}</span>}
                  </td>
                  <td className={`py-2 pr-3 text-right tabular-nums ${short ? 'font-semibold text-red-700' : 'text-stone-600'}`}>{product ? product.stock : '-'}</td>
                  <td className="py-2 text-right tabular-nums text-stone-700">{subtotal ? brl(subtotal) : '-'}</td>
                </tr>
              );
            })}
          </tbody>
          {total > 0 && (
            <tfoot>
              <tr className="border-t border-stone-200 font-semibold">
                <td colSpan={4} className="py-2 pr-3 text-right">
                  Total a preço de tabela
                </td>
                <td className="py-2 text-right tabular-nums">{brl(total)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </Card>
  );
}
