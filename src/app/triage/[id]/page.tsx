'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Card, CategoryBadge, ChannelIcon, day, money, PriorityBadge, StatusBadge, time } from '@/components/ui';
import { DEPARTMENTS, type DepartmentId } from '@/data/company';
import { useCompany, useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';
import { useTriageStore, type Ticket } from '@/lib/store';
import { SENTIMENT_LABELS, type TriageFields, type TriageResult } from '@/lib/triage-schema';

import { requestTriage } from '../triage-client';

const FIELD_LABELS: [keyof Omit<TriageFields, 'referenced_documents'>, L][] = [
  ['company', { pt: 'Empresa', en: 'Company' }],
  ['contact_name', { pt: 'Contato', en: 'Contact' }],
  ['contact', { pt: 'E-mail ou telefone', en: 'Email or phone' }],
  ['tax_id', { pt: 'CNPJ', en: 'EIN (tax ID)' }],
  ['deadline', { pt: 'Prazo desejado', en: 'Requested deadline' }],
  ['delivery_address', { pt: 'Endereço de entrega', en: 'Delivery address' }],
  ['amount_mentioned', { pt: 'Valor citado', en: 'Amount mentioned' }],
];

export default function TicketPage() {
  const { id } = useParams<{ id: string }>();
  const { ready, get, update } = useTriageStore();
  const { t, lang } = useLang();
  const company = useCompany();
  const ticket = get(id);

  useEffect(() => {
    if (ticket && ticket.triage && ticket.state.status === 'new') update(ticket.id, { status: 'in_review' });
  }, [ticket, update]);

  if (!ticket) {
    return ready ? (
      <p className="text-stone-500">
        {t({ pt: 'Mensagem não encontrada.', en: 'Message not found.' })}{' '}
        <Link href="/triage" className="underline">
          {t({ pt: 'Voltar para a fila', en: 'Back to the queue' })}
        </Link>
      </p>
    ) : null;
  }

  return (
    <div>
      <Link href="/triage" className="text-sm text-stone-500 hover:text-stone-900">
        ← {t({ pt: 'Fila', en: 'Queue' })}
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <ChannelIcon channel={ticket.channel} />
        <h1 className="text-xl font-semibold tracking-tight">{ticket.triage?.record.summary ?? ticket.subject ?? t({ pt: 'Mensagem', en: 'Message' })}</h1>
        <StatusBadge value={ticket.state.status} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <Card
            title={t({ pt: 'Mensagem original', en: 'Original message' })}
            aside={
              <span className="text-xs text-stone-500">
                {company.channels[ticket.channel]} · {time(ticket.receivedAt, lang)}
              </span>
            }
          >
            <p className="text-sm text-stone-500">
              {t({ pt: 'De', en: 'From' })} <span className="font-medium text-stone-800">{ticket.fromName}</span> &lt;{ticket.from}&gt;
            </p>
            {ticket.subject && <p className="mt-1 text-sm font-medium text-stone-800">{ticket.subject}</p>}
            <div className={`mt-3 whitespace-pre-wrap rounded-lg p-4 text-sm leading-relaxed text-stone-800 ${ticket.channel === 'whatsapp' ? 'bg-green-50' : 'bg-stone-50'}`}>{ticket.body}</div>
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
  const { t, lang } = useLang();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <Card title={t({ pt: 'Triagem', en: 'Triage' })}>
      <p className="text-sm text-stone-600">{t({ pt: 'Esta mensagem ainda não passou pela IA neste idioma.', en: 'This message has not been through the AI in this language yet.' })}</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <button
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setError(null);
          try {
            setTriage(ticket.id, await requestTriage(ticket, lang));
          } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
          } finally {
            setPending(false);
          }
        }}
        className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {pending ? t({ pt: 'Triando...', en: 'Triaging...' }) : t({ pt: 'Triar agora', en: 'Triage now' })}
      </button>
    </Card>
  );
}

function CustomerCard({ customerId }: { customerId: string | null }) {
  const { t, lang } = useLang();
  const company = useCompany();
  const customer = company.customers.find((c) => c.id === customerId);
  const title = t({ pt: 'Cliente no ERP', en: 'Customer in the ERP' });
  if (!customer) {
    return (
      <Card title={title}>
        <p className="text-sm text-stone-500">{t({ pt: 'Remetente não encontrado no cadastro. Pode ser um cliente novo.', en: 'Sender not found in the customer list. Could be a new customer.' })}</p>
      </Card>
    );
  }
  return (
    <Card title={title} aside={<span className="rounded-full bg-stone-900 px-2 py-0.5 text-xs font-semibold text-white">{t({ pt: `Curva ${customer.tier}`, en: `Tier ${customer.tier}` })}</span>}>
      <p className="font-medium text-stone-900">{customer.name}</p>
      <p className="text-xs text-stone-500">
        {company.taxIdLabel} {customer.taxId} · {company.segments[customer.segment]} · {customer.city} · {t({ pt: 'prazo', en: 'terms' })} {customer.paymentTerms} ·{' '}
        {t({ pt: 'média', en: 'average' })} {money(customer.monthlyAverage, lang)}
        {t({ pt: '/mês', en: '/month' })}
      </p>
      <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">{t({ pt: 'Títulos', en: 'Invoices' })}</h3>
      {customer.receivables.length ? (
        <ul className="mt-1 space-y-1 text-sm">
          {customer.receivables.map((r) => (
            <li key={r.invoice} className="flex justify-between gap-2">
              <span>
                {r.invoice} · {t({ pt: 'vence', en: 'due' })} {day(r.due, lang)}
              </span>
              <span className={r.status === 'overdue' ? 'font-semibold text-red-700' : 'text-stone-600'}>
                {money(r.amount, lang)} {r.status === 'overdue' ? t({ pt: '· vencido', en: '· overdue' }) : ''}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-stone-500">{t({ pt: 'Nenhum título em aberto.', en: 'No open invoices.' })}</p>
      )}
      <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">{t({ pt: 'Pedidos recentes', en: 'Recent orders' })}</h3>
      {customer.recentOrders.length ? (
        <ul className="mt-1 space-y-2 text-sm">
          {customer.recentOrders.map((o) => (
            <li key={o.number}>
              <span className="font-medium">{o.number}</span> · {day(o.date, lang)} · {money(o.total, lang)}
              <span className="block text-xs text-stone-500">
                {o.status}. {o.summary}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-stone-500">{t({ pt: 'Nenhum pedido recente.', en: 'No recent orders.' })}</p>
      )}
    </Card>
  );
}

const Label = ({ children }: { children: string }) => <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">{children}</dt>;

const inputClass =
  'mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm text-stone-900 outline-none placeholder:text-stone-300 focus:border-stone-900 disabled:bg-stone-50';

function TriagePanels({ ticket, triage }: { ticket: Ticket; triage: TriageResult }) {
  const { update, setTriage } = useTriageStore();
  const { t, lang } = useLang();
  const company = useCompany();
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
        title={t({ pt: 'Triagem da IA', en: 'AI triage' })}
        aside={
          <span className="text-xs text-stone-500">
            {(triage.ms / 1000).toFixed(1)} s · {t({ pt: 'confiança', en: 'confidence' })} {Math.round(r.confidence * 100)}%
          </span>
        }
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>{t({ pt: 'Categoria', en: 'Category' })}</Label>
            <dd className="mt-1">
              <CategoryBadge value={r.category} />
              <p className="mt-1 text-sm text-stone-600">{r.category_reason}</p>
            </dd>
          </div>
          <div>
            <Label>{t({ pt: 'Prioridade', en: 'Priority' })}</Label>
            <dd className="mt-1">
              <PriorityBadge value={r.priority} />
              <p className="mt-1 text-sm text-stone-600">{r.priority_reason}</p>
            </dd>
          </div>
          <div>
            <Label>{t({ pt: 'Setor', en: 'Team' })}</Label>
            <dd className="mt-1 text-sm font-medium text-stone-900">{t(DEPARTMENTS[r.department])}</dd>
          </div>
          <div>
            <Label>{t({ pt: 'Sentimento', en: 'Sentiment' })}</Label>
            <dd className="mt-1 text-sm font-medium text-stone-900">{t(SENTIMENT_LABELS[r.sentiment])}</dd>
          </div>
        </dl>
        <div className="mt-4 rounded-lg bg-stone-50 p-3 text-sm">
          <span className="font-semibold text-stone-900">{t({ pt: 'Próximo passo: ', en: 'Next step: ' })}</span>
          <span className="text-stone-700">{r.next_step}</span>
        </div>
      </Card>

      {r.alerts.length > 0 && (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-5">
          <h2 className="text-sm font-semibold text-amber-900">{t({ pt: 'Alertas do ERP', en: 'ERP alerts' })}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">
            {r.alerts.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {r.items.length > 0 && <ItemsCard items={r.items} />}

      <Card title={t({ pt: 'Dados extraídos', en: 'Extracted data' })} aside={<span className="text-xs text-stone-500">{t({ pt: 'Editáveis', en: 'Editable' })}</span>}>
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELD_LABELS.map(([key, label]) => (
            <label key={key} className="text-xs font-medium text-stone-500">
              {t(label)}
              <input
                defaultValue={fields[key] ?? ''}
                disabled={done}
                onBlur={(e) => {
                  const value = e.target.value.trim() || null;
                  if (value !== fields[key]) saveFields({ ...fields, [key]: value });
                }}
                placeholder={t({ pt: 'não informado', en: 'not provided' })}
                className={inputClass}
              />
            </label>
          ))}
          <label className="text-xs font-medium text-stone-500">
            {t({ pt: 'Documentos citados', en: 'Documents mentioned' })}
            <input
              defaultValue={fields.referenced_documents.join(', ')}
              disabled={done}
              onBlur={(e) => {
                const docs = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                if (docs.join(',') !== fields.referenced_documents.join(',')) saveFields({ ...fields, referenced_documents: docs });
              }}
              placeholder={t({ pt: 'nenhum', en: 'none' })}
              className={inputClass}
            />
          </label>
        </div>
      </Card>

      <Card
        title={t({ pt: 'Resposta sugerida', en: 'Suggested reply' })}
        aside={<span className="text-xs text-stone-500">{done ? t({ pt: 'Concluída', en: 'Done' }) : t({ pt: 'Revise antes de aprovar. Nada é enviado sem aprovação.', en: 'Review before approving. Nothing is sent without approval.' })}</span>}
      >
        {r.suggested_reply === null && !ticket.state.reply ? (
          <p className="text-sm text-stone-500">{t({ pt: 'A IA não sugeriu resposta (provável spam). Encaminhe ou ignore.', en: 'The AI did not suggest a reply (likely spam). Forward or ignore it.' })}</p>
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
                setNote(t({ pt: `Resposta aprovada. Envio simulado por ${company.channels[ticket.channel]}.`, en: `Reply approved. Simulated send by ${company.channels[ticket.channel].toLowerCase()}.` }));
              }}
              className="rounded-lg bg-stone-900 px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              {t({ pt: 'Aprovar e enviar', en: 'Approve and send' })}
            </button>
            <span className="ml-2 text-stone-500">{t({ pt: 'ou encaminhar para', en: 'or forward to' })}</span>
            <select value={forwardTo} onChange={(e) => setForwardTo(e.target.value as DepartmentId)} className="rounded-lg border border-stone-300 bg-white px-2 py-2">
              {(Object.entries(DEPARTMENTS) as [DepartmentId, L][]).map(([k, v]) => (
                <option key={k} value={k}>
                  {t(v)}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                update(ticket.id, { status: 'forwarded', forwardedTo: forwardTo, reply, resolvedAt: new Date().toISOString() });
                setNote(t({ pt: `Encaminhada para ${DEPARTMENTS[forwardTo].pt}.`, en: `Forwarded to ${DEPARTMENTS[forwardTo].en}.` }));
              }}
              className="rounded-lg border border-stone-300 px-4 py-2 hover:bg-stone-50"
            >
              {t({ pt: 'Encaminhar', en: 'Forward' })}
            </button>
            <button
              disabled={retrying}
              onClick={async () => {
                setRetrying(true);
                try {
                  setTriage(ticket.id, await requestTriage(ticket, lang));
                  update(ticket.id, { reply: undefined, fields: undefined, replyEdited: false, fieldsEdited: false });
                } catch (e) {
                  setNote(e instanceof Error ? e.message : String(e));
                } finally {
                  setRetrying(false);
                }
              }}
              className="ml-auto px-2 py-2 text-stone-500 hover:text-stone-900 disabled:opacity-50"
            >
              {retrying ? t({ pt: 'Refazendo...', en: 'Re-running...' }) : t({ pt: 'Refazer triagem', en: 'Re-run triage' })}
            </button>
          </div>
        ) : (
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="text-emerald-700">
              {ticket.state.status === 'answered'
                ? ticket.state.replyEdited
                  ? t({ pt: 'Respondida com edição.', en: 'Answered with edits.' })
                  : t({ pt: 'Respondida sem edição.', en: 'Answered without edits.' })
                : t({ pt: `Encaminhada para ${DEPARTMENTS[ticket.state.forwardedTo ?? r.department].pt}.`, en: `Forwarded to ${DEPARTMENTS[ticket.state.forwardedTo ?? r.department].en}.` })}
            </span>
            <button onClick={() => update(ticket.id, { status: 'in_review', resolvedAt: undefined })} className="text-stone-500 underline hover:text-stone-900">
              {t({ pt: 'Reabrir', en: 'Reopen' })}
            </button>
          </div>
        )}
        {note && <p className="mt-2 text-sm text-stone-600">{note}</p>}
      </Card>
    </>
  );
}

function ItemsCard({ items }: { items: TriageResult['record']['items'] }) {
  const { t, lang } = useLang();
  const company = useCompany();
  const rows = items.map((item) => {
    const product = company.catalog.find((p) => p.sku === item.sku);
    const subtotal = product && item.quantity ? product.price * item.quantity : null;
    return { item, product, subtotal };
  });
  const total = rows.reduce((sum, r) => sum + (r.subtotal ?? 0), 0);
  const unmatched = rows.filter((r) => !r.product).length;

  return (
    <Card
      title={t({ pt: 'Itens casados com o catálogo', en: 'Items matched to the catalog' })}
      aside={unmatched > 0 ? <span className="text-xs font-medium text-red-700">{t({ pt: `${unmatched} sem correspondência`, en: `${unmatched} unmatched` })}</span> : undefined}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="py-2 pr-3">{t({ pt: 'Como o cliente escreveu', en: 'As the customer wrote it' })}</th>
              <th className="py-2 pr-3">{t({ pt: 'Item do catálogo', en: 'Catalog item' })}</th>
              <th className="py-2 pr-3 text-right">{t({ pt: 'Qtd.', en: 'Qty' })}</th>
              <th className="py-2 pr-3 text-right">{t({ pt: 'Estoque', en: 'Stock' })}</th>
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
                          {product.sku} · {product.unit} · {money(product.price, lang)}
                        </span>
                      </>
                    ) : (
                      <span className="font-medium text-red-700">{t({ pt: 'Sem correspondência', en: 'No match' })}</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    {item.quantity ?? '?'} {item.unit && <span className="text-xs text-stone-400">{item.unit}</span>}
                  </td>
                  <td className={`py-2 pr-3 text-right tabular-nums ${short ? 'font-semibold text-red-700' : 'text-stone-600'}`}>{product ? product.stock : '-'}</td>
                  <td className="py-2 text-right tabular-nums text-stone-700">{subtotal ? money(subtotal, lang) : '-'}</td>
                </tr>
              );
            })}
          </tbody>
          {total > 0 && (
            <tfoot>
              <tr className="border-t border-stone-200 font-semibold">
                <td colSpan={4} className="py-2 pr-3 text-right">
                  {t({ pt: 'Total a preço de tabela', en: 'Total at list price' })}
                </td>
                <td className="py-2 text-right tabular-nums">{money(total, lang)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </Card>
  );
}
