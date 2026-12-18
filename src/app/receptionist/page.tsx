'use client';

import type Anthropic from '@anthropic-ai/sdk';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Card, money } from '@/components/ui';
import { clinicFor, type Clinic } from '@/data/clinic';
import {
  addDays,
  fillTemplate,
  firstName,
  formatDay,
  formatTime,
  nowIn,
  recallDue,
  seedAgenda,
  weekday,
  type AgendaState,
  type RecallItem,
} from '@/lib/agenda';
import { useLang } from '@/lib/i18n';
import type { L, Lang } from '@/lib/i18n-core';
import type { ReceptionistTurn, TraceItem } from '@/lib/receptionist';

type ChatMsg = { from: 'patient' | 'clinic'; text: string; at: string; auto?: boolean };
type Persona = { id: string; label: string; name: string | null; phone: string };
type Saved = { agenda: AgendaState; persona: Persona; chat: ChatMsg[]; history: Anthropic.Beta.BetaMessageParam[]; opening: string | null; trace: TraceItem[]; meta: string | null };

const KEY = (lang: Lang) => `ai-showcase:receptionist:v1:${lang}`;

const TOOL_LABELS: Record<string, L> = {
  get_patient: { pt: 'Consultou o cadastro', en: 'Looked up the patient' },
  find_available_slots: { pt: 'Buscou horários livres', en: 'Searched open times' },
  book_appointment: { pt: 'Marcou na agenda', en: 'Booked it' },
  reschedule_appointment: { pt: 'Remarcou', en: 'Rescheduled' },
  cancel_appointment: { pt: 'Cancelou', en: 'Cancelled' },
  handoff_to_human: { pt: 'Chamou a equipe', en: 'Alerted the team' },
};

const EXAMPLES: Record<Lang, string[]> = {
  pt: ['Oi, queria marcar uma podologia', 'Quanto custa pra tratar unha encravada?', 'Preciso remarcar meu horário', 'Tô com uma ferida no pé que não sara faz uma semana'],
  en: ["Hi, I'd like to book a medical pedicure", 'How much is ingrown toenail care?', 'I need to move my appointment', "I have a sore on my foot that hasn't healed in a week"],
};

function fresh(clinic: Clinic): Saved {
  const today = nowIn(clinic.timeZone).date;
  return { agenda: seedAgenda(clinic, today), persona: clinic.personas[0], chat: [], history: [], opening: null, trace: [], meta: null };
}

/** WhatsApp-style *bold*. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*\n]+\*)/g).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <strong key={i}>{part.slice(1, -1)}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export default function ReceptionistPage() {
  const { t, lang, locale } = useLang();
  const clinic = clinicFor(lang);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // Load per language; reseed when the stored agenda is from another day.
  useEffect(() => {
    const today = nowIn(clinic.timeZone).date;
    let next: Saved | null = null;
    try {
      const raw = localStorage.getItem(KEY(lang));
      if (raw) next = JSON.parse(raw) as Saved;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaved(next && next.agenda?.day === today ? next : fresh(clinic));
    setError(null);
  }, [lang, clinic]);

  useEffect(() => {
    if (saved) localStorage.setItem(KEY(lang), JSON.stringify(saved));
  }, [saved, lang]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [saved?.chat.length, pending]);

  const now = nowIn(clinic.timeZone);
  const recall = useMemo(() => (saved ? recallDue(clinic, saved.agenda, now.date) : []), [saved, clinic, now.date]);

  const update = useCallback((patch: Partial<Saved>) => setSaved((s) => (s ? { ...s, ...patch } : s)), []);

  if (!saved) return null;
  const { agenda, persona, chat } = saved;

  const resetChat = (p: Persona, opening: ChatMsg | null = null) =>
    update({ persona: p, chat: opening ? [opening] : [], history: [], opening: opening?.text ?? null, trace: [], meta: null });

  async function send(text: string) {
    const message = text.trim();
    if (!message || pending || !saved) return;
    setDraft('');
    setError(null);
    const at = nowIn(clinic.timeZone).time;
    const chatBefore = [...saved.chat, { from: 'patient' as const, text: message, at }];
    update({ chat: chatBefore });
    setPending(true);
    try {
      const res = await fetch('/api/receptionist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lang, state: saved.agenda, history: saved.history, message, phone: saved.persona.phone, profileName: saved.persona.name, opening: saved.opening }),
      });
      const data = (await res.json()) as ReceptionistTurn & { error?: string };
      if (!res.ok || data.error) throw new Error(data.error ?? `HTTP ${res.status}`);
      setSaved((s) =>
        s
          ? {
              ...s,
              agenda: data.state,
              history: data.history,
              chat: [...chatBefore, { from: 'clinic', text: data.reply, at: nowIn(clinic.timeZone).time }],
              trace: data.trace,
              meta: `${(data.ms / 1000).toFixed(1)} s · ${data.usage.input + data.usage.cacheRead + data.usage.output} tokens`,
            }
          : s,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setPending(false);
    }
  }

  function startRecall(item: RecallItem) {
    const text = fillTemplate(clinic.templates.recall, { nome: firstName(item.patient.name), dias: item.daysSince, servico: item.service.name.toLowerCase(), intervalo: item.service.recallDays ?? '' });
    const p: Persona = { id: item.patient.id, label: `${firstName(item.patient.name)} (recall)`, name: item.patient.name, phone: item.patient.phone };
    resetChat(p, { from: 'clinic', text, at: nowIn(clinic.timeZone).time, auto: true });
  }

  const personas = clinic.personas.some((p) => p.id === persona.id) ? clinic.personas : [...clinic.personas, persona];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t({ pt: 'Demo · Comercial e Processos', en: 'Demo · Sales and operations' })}</p>
          <h1 className="mt-2 text-3xl text-stone-900">{t({ pt: 'Secretária no WhatsApp', en: 'Front desk by text' })}</h1>
          <p className="mt-2 max-w-3xl text-sm text-stone-600">
            {t({
              pt: `Converse como paciente da ${clinic.name}, uma clínica de podologia fictícia em ${clinic.city}. O agente consulta a agenda desta demo, marca, remarca e cancela, e chama a equipe quando precisa. Ao lado, o que a dona da clínica vê.`,
              en: `Text as a patient of ${clinic.name}, a fictional foot care clinic in ${clinic.city}. The agent works this demo's agenda: it books, reschedules and cancels, and alerts the team when needed. Next to it, what the clinic owner sees.`,
            })}
          </p>
        </div>
        <button
          onClick={() => {
            if (confirm(t({ pt: 'Restaurar a demo? A agenda e a conversa voltam ao início.', en: 'Restore the demo? The agenda and the chat go back to the start.' }))) {
              setSaved(fresh(clinic));
              setError(null);
            }
          }}
          className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-600 hover:bg-stone-50"
        >
          {t({ pt: 'Restaurar demo', en: 'Restore demo' })}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[390px_1fr]">
        {/* Patient side */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600">
            {t({ pt: 'Você é:', en: 'You are:' })}
            <select
              value={persona.id}
              onChange={(e) => {
                const p = personas.find((x) => x.id === e.target.value);
                if (p) resetChat(p);
              }}
              className="flex-1 rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm text-stone-900"
            >
              {personas.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} · {p.phone}
                </option>
              ))}
            </select>
          </label>

          <div className="mt-3 overflow-hidden rounded-[28px] border-[6px] border-stone-900 bg-stone-900 shadow-sm">
            <div className="flex items-center gap-3 bg-brand-700 px-4 py-3 text-white">
              <span className="display flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm">{clinic.shortName.slice(0, 2)}</span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{clinic.name}</p>
                <p className="text-[11px] text-white/70">{pending ? t({ pt: 'digitando...', en: 'typing...' }) : clinic.channel}</p>
              </div>
            </div>
            <div ref={scroller} className="h-[460px] space-y-2 overflow-y-auto bg-[#efebe3] px-3 py-4">
              {chat.length === 0 && (
                <p className="mx-auto max-w-[85%] rounded-lg bg-white/70 px-3 py-2 text-center text-xs text-stone-500">
                  {t({ pt: 'Mande uma mensagem como se fosse o paciente, ou use um exemplo abaixo.', en: 'Send a message as the patient, or pick an example below.' })}
                </p>
              )}
              {chat.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'patient' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm shadow-sm ${msg.from === 'patient' ? 'rounded-br-md bg-brand-100 text-stone-900' : 'rounded-bl-md bg-white text-stone-900'}`}>
                    {msg.auto && <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-brand-700">{t({ pt: 'Recall automático', en: 'Automatic recall' })}</span>}
                    <Rich text={msg.text} />
                    <span className="mt-1 block text-right text-[10px] text-stone-400">{msg.at}</span>
                  </div>
                </div>
              ))}
              {pending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm text-stone-400 shadow-sm">···</div>
                </div>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(draft);
              }}
              className="flex gap-2 bg-stone-100 p-2"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={1000}
                placeholder={t({ pt: 'Mensagem', en: 'Message' })}
                className="flex-1 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm outline-none focus:border-brand-500"
              />
              <button disabled={pending || !draft.trim()} className="rounded-full bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
                {t({ pt: 'Enviar', en: 'Send' })}
              </button>
            </form>
          </div>

          {error && <p className="mt-2 text-sm text-red-700">{error}</p>}

          <div className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES[lang].map((ex) => (
              <button key={ex} disabled={pending} onClick={() => void send(ex)} className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs text-stone-700 hover:border-brand-500 disabled:opacity-50">
                {ex}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-400">
            {t({ pt: 'As mensagens vão para a API do Claude. Não use dados reais de pacientes.', en: 'Messages are sent to the Claude API. Do not use real patient data.' })}
          </p>
        </div>

        {/* Clinic side */}
        <div className="space-y-4">
          {agenda.handoffs.length > 0 && (
            <div className="space-y-2">
              {agenda.handoffs.slice(0, 3).map((h, i) => (
                <div key={i} className={`rounded-xl border p-4 text-sm ${h.urgent ? 'border-red-200 bg-red-50 text-red-900' : 'border-amber-300 bg-amber-50 text-amber-900'}`}>
                  <span className="font-semibold">{h.urgent ? t({ pt: 'Urgente: atender agora', en: 'Urgent: take over now' }) : t({ pt: 'Pedido para a equipe', en: 'Request for the team' })}</span>
                  {' · '}
                  {h.patientName} ({h.phone}). {h.reason}
                </div>
              ))}
            </div>
          )}

          <Card title={t({ pt: 'O que o agente fez na última mensagem', en: 'What the agent did on the last message' })} aside={saved.meta ? <span className="text-xs text-stone-400">{saved.meta}</span> : undefined}>
            {saved.trace.length === 0 ? (
              <p className="text-sm text-stone-500">{t({ pt: 'Cada consulta à agenda aparece aqui, passo a passo.', en: 'Every step the agent takes on the agenda shows up here.' })}</p>
            ) : (
              <ol className="space-y-2 text-sm">
                {saved.trace.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${step.ok ? 'bg-brand-500' : 'bg-red-400'}`} />
                    <span>
                      <span className="font-medium text-stone-900">{t(TOOL_LABELS[step.tool] ?? { pt: step.tool, en: step.tool })}</span>
                      <span className="text-stone-500"> · {step.summary}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </Card>

          <div className="grid gap-4 xl:grid-cols-2">
            <Card
              title={t({ pt: 'Recall: pacientes para chamar de volta', en: 'Recall: patients due back' })}
              aside={recall.length ? <span className="text-xs font-medium text-brand-700">{money(recall.reduce((s, r) => s + r.service.price, 0), lang)} {t({ pt: 'em retornos', en: 'in returns' })}</span> : undefined}
            >
              {recall.length === 0 ? (
                <p className="text-sm text-stone-500">{t({ pt: 'Ninguém atrasado. Todos com retorno marcado.', en: 'Nobody is due. Everyone has a return booked.' })}</p>
              ) : (
                <ul className="divide-y divide-stone-100 text-sm">
                  {recall.map((r) => (
                    <li key={r.patient.id} className="flex items-center justify-between gap-3 py-2">
                      <span>
                        <span className="font-medium text-stone-900">{r.patient.name}</span>
                        <span className="block text-xs text-stone-500">
                          {r.service.name} · {r.daysSince} {t({ pt: 'dias', en: 'days' })} ·{' '}
                          {r.overdueDays > 0
                            ? t({ pt: `${r.overdueDays} ${r.overdueDays === 1 ? 'dia' : 'dias'} de atraso`, en: `${r.overdueDays} ${r.overdueDays === 1 ? 'day' : 'days'} overdue` })
                            : r.overdueDays === 0
                              ? t({ pt: 'vence hoje', en: 'due today' })
                              : t({ pt: `vence em ${-r.overdueDays} ${r.overdueDays === -1 ? 'dia' : 'dias'}`, en: `due in ${-r.overdueDays} ${r.overdueDays === -1 ? 'day' : 'days'}` })}
                        </span>
                      </span>
                      <button onClick={() => startRecall(r)} disabled={pending} className="shrink-0 rounded-lg border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-50 disabled:opacity-50">
                        {t({ pt: 'Enviar recall', en: 'Send recall' })}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-xs text-stone-400">
                {t({
                  pt: 'Na clínica de verdade isso sai sozinho todo dia. Aqui, clique para enviar e responda como o paciente.',
                  en: 'At a real clinic this goes out on its own every day. Here, click to send it and reply as the patient.',
                })}
              </p>
            </Card>

            <RemindersCard clinic={clinic} agenda={agenda} today={now.date} />
          </div>

          <AgendaCard clinic={clinic} agenda={agenda} today={now.date} locale={locale} />
        </div>
      </div>
    </div>
  );
}

function AgendaCard({ clinic, agenda, today, locale }: { clinic: Clinic; agenda: AgendaState; today: string; locale: string }) {
  const { t } = useLang();
  const days: string[] = [];
  for (let d = today; days.length < 6; d = addDays(d, 1)) if (clinic.hours[weekday(d)]) days.push(d);
  const newCount = agenda.appointments.filter((a) => a.source === 'agent' && a.status === 'booked').length;

  return (
    <Card
      title={t({ pt: 'Agenda dos próximos dias', en: 'Agenda for the next days' })}
      aside={newCount ? <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">{t({ pt: `${newCount} pelo agente`, en: `${newCount} by the agent` })}</span> : undefined}
    >
      <div className="grid max-h-[440px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 xl:grid-cols-6">
        {days.map((d) => {
          const list = agenda.appointments.filter((a) => a.date === d);
          return (
            <div key={d}>
              <p className={`text-xs font-semibold capitalize ${d === today ? 'text-brand-700' : 'text-stone-700'}`}>
                {d === today ? t({ pt: 'Hoje', en: 'Today' }) : formatDay(d, locale, { weekday: 'short', day: '2-digit', month: '2-digit' })}
              </p>
              <ul className="mt-1.5 space-y-1">
                {list.map((a) => {
                  const service = clinic.services.find((s) => s.id === a.serviceId);
                  const pro = clinic.professionals.find((p) => p.id === a.professionalId);
                  const cancelled = a.status === 'cancelled';
                  return (
                    <li
                      key={a.id}
                      title={`${a.patientName} · ${service?.name} · ${pro?.name}`}
                      className={`rounded-md px-1.5 py-1 text-[11px] leading-tight ${cancelled ? 'bg-stone-50 text-stone-400 line-through' : a.source === 'agent' ? 'bg-brand-50 text-brand-900 ring-1 ring-inset ring-brand-300' : 'bg-stone-100 text-stone-600'}`}
                    >
                      <span className="font-semibold tabular-nums">{formatTime(a.time, locale)}</span> {firstName(a.patientName)} {a.patientName.split(' ').slice(-1)[0][0]}.
                      <span className="block truncate text-[10px] opacity-75">
                        {service?.name} · {pro?.name.split(' ')[0]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function RemindersCard({ clinic, agenda, today }: { clinic: Clinic; agenda: AgendaState; today: string }) {
  const { t, locale } = useLang();
  const tomorrow = addDays(today, 1);
  const list = agenda.appointments.filter((a) => a.date === tomorrow && a.status === 'booked');
  const first = list[0];
  const preview = first
    ? fillTemplate(clinic.templates.reminder, {
        nome: firstName(first.patientName),
        servico: (clinic.services.find((s) => s.id === first.serviceId)?.name ?? '').toLowerCase(),
        hora: formatTime(first.time, locale),
        profissional: clinic.professionals.find((p) => p.id === first.professionalId)?.name ?? '',
      })
    : null;

  return (
    <Card title={t({ pt: 'Lembretes de amanhã', en: "Tomorrow's reminders" })}>
      {!clinic.hours[weekday(tomorrow)] ? (
        <p className="text-sm text-stone-500">{t({ pt: 'Amanhã a clínica está fechada.', en: 'The clinic is closed tomorrow.' })}</p>
      ) : (
        <>
          <p className="text-sm text-stone-700">
            {t({
              pt: `${list.length} pacientes recebem o lembrete hoje às 18h e confirmam respondendo SIM.`,
              en: `${list.length} patients get the reminder today at 6 pm and confirm by replying YES.`,
            })}
          </p>
          {preview && <p className="mt-3 rounded-lg bg-[#efebe3] p-3 text-sm text-stone-700">{preview}</p>}
          <p className="mt-3 text-xs text-stone-400">
            {t({
              pt: 'Lembrete e recall usam modelos aprovados pela Meta. As respostas dos pacientes voltam para o agente.',
              en: "Reminders and recalls use pre-approved templates. Patients' replies go back to the agent.",
            })}
          </p>
        </>
      )}
    </Card>
  );
}
