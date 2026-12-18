'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Card } from '@/components/ui';
import { CHANNELS, type Channel } from '@/data/horizonte';
import { useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';
import { useTriageStore } from '@/lib/store';

import { requestTriage } from '../triage-client';

const EXAMPLES: { label: L; channel: Channel; fromName: string; from: string; subject?: L; body: L }[] = [
  {
    label: { pt: 'Pedido bagunçado de cliente novo', en: 'Messy order from a new customer' },
    channel: 'whatsapp',
    fromName: 'Paulo',
    from: '(19) 99876-0021',
    body: {
      pt: 'boa tarde aqui é o paulo da construtora monte alto, preciso pra amanha cedo 15 rolo de cabo 4mm preto, 30 disjuntor 32 , 2 quadro de 24 e 100 metro de cabo pp 3x2,5. entrega na obra rua dos expedicionarios 210 paulinia. faz boleto 28 dias?',
      en: 'good afternoon this is paulo from construtora monte alto, need for tmrw morning 15 roll of 4mm black cable, 30 breaker 32 , 2 board of 24 and 100 meter of pp cord 3x2.5. deliver to the site rua dos expedicionarios 210 paulinia. can u do boleto 28 days?',
    },
  },
  {
    label: { pt: 'Cliente grande cobrando prazo', en: 'Large customer chasing a delivery' },
    channel: 'email',
    fromName: 'Renata Albuquerque',
    from: 'renata.compras@valeverde-construtora.com.br',
    subject: { pt: 'Atraso recorrente', en: 'Recurring delays' },
    body: {
      pt: 'Pessoal, preciso de uma posição clara: o PV-24903 está confirmado para amanhã? Na última entrega o caminhão chegou depois das 15h e perdemos meio dia de equipe. Se não der para garantir manhã, me avisem hoje.',
      en: "Folks, I need a clear answer: is PV-24903 confirmed for tomorrow? On the last delivery the truck arrived after 3 pm and we lost half a day of crew time. If you can't guarantee the morning, let me know today.",
    },
  },
  {
    label: { pt: 'Dúvida técnica de instalador', en: 'Technical question from an installer' },
    channel: 'form',
    fromName: 'Marcelo Dias',
    from: 'marcelo.instalacoes@gmail.com',
    subject: { pt: 'Disjuntor para ar-condicionado', en: 'Breaker for an air conditioner' },
    body: {
      pt: 'Vou instalar um ar-condicionado de 18.000 BTU em 220 V. Qual disjuntor e qual bitola de cabo vocês recomendam? A distância do quadro é de uns 15 metros.',
      en: "I'm installing an 18,000 BTU air conditioner on 220 V. Which breaker and cable gauge do you recommend? It's about 15 meters from the board.",
    },
  },
];

export default function NewMessagePage() {
  const router = useRouter();
  const { addMessage } = useTriageStore();
  const { t, lang } = useLang();
  const [channel, setChannel] = useState<Channel>('email');
  const [fromName, setFromName] = useState('');
  const [from, setFrom] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [pending, setPending] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pending) return;
    const started = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 250);
    return () => clearInterval(timer);
  }, [pending]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setElapsed(0);
    setError(null);
    const message = {
      id: `X${Date.now()}`,
      channel,
      fromName: fromName.trim() || t({ pt: 'Remetente não informado', en: 'Unknown sender' }),
      from: from.trim() || t({ pt: 'não informado', en: 'not provided' }),
      subject: channel === 'whatsapp' ? undefined : subject.trim() || undefined,
      body: body.trim(),
      receivedAt: new Date().toISOString(),
    };
    try {
      const triage = await requestTriage(message, lang);
      addMessage(message, triage);
      router.push(`/triage/${message.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setPending(false);
    }
  }

  const input = 'mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900';

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">{t({ pt: 'Cole sua mensagem', en: 'Paste your message' })}</h1>
      <p className="mt-1 text-sm text-stone-500">
        {t({
          pt: 'Cole um e-mail ou uma conversa de WhatsApp (ou escreva uma) e veja a triagem acontecer ao vivo, cruzando com o ERP da Horizonte.',
          en: 'Paste an email or a WhatsApp chat (or write one) and watch the triage happen live, cross-checked against the Horizonte ERP.',
        })}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="py-1 text-xs text-stone-500">{t({ pt: 'Exemplos:', en: 'Examples:' })}</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.label.en}
            type="button"
            onClick={() => {
              setChannel(ex.channel);
              setFromName(ex.fromName);
              setFrom(ex.from);
              setSubject(ex.subject ? t(ex.subject) : '');
              setBody(t(ex.body));
            }}
            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs text-stone-700 hover:border-amber-500"
          >
            {t(ex.label)}
          </button>
        ))}
      </div>

      <Card className="mt-4">
        <form onSubmit={submit} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(Object.entries(CHANNELS) as [Channel, L][]).map(([k, v]) => (
              <button
                key={k}
                type="button"
                onClick={() => setChannel(k)}
                className={`rounded-lg px-3 py-1.5 text-sm ${channel === k ? 'bg-stone-900 text-white' : 'border border-stone-300 text-stone-600 hover:bg-stone-50'}`}
              >
                {t(v)}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-medium text-stone-500">
              {t({ pt: 'Nome de quem enviou', en: 'Sender name' })}
              <input value={fromName} onChange={(e) => setFromName(e.target.value)} className={input} />
            </label>
            <label className="text-xs font-medium text-stone-500">
              {channel === 'whatsapp' ? t({ pt: 'Telefone', en: 'Phone' }) : t({ pt: 'E-mail', en: 'Email' })}
              <input value={from} onChange={(e) => setFrom(e.target.value)} className={input} />
            </label>
          </div>
          {channel !== 'whatsapp' && (
            <label className="block text-xs font-medium text-stone-500">
              {t({ pt: 'Assunto', en: 'Subject' })}
              <input value={subject} onChange={(e) => setSubject(e.target.value)} className={input} />
            </label>
          )}
          <label className="block text-xs font-medium text-stone-500">
            {t({ pt: 'Mensagem', en: 'Message' })}
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={9} maxLength={6000} required className={`${input} p-3 leading-relaxed`} />
          </label>
          <p className="text-xs text-stone-400">
            {t({
              pt: 'O texto é enviado para a API do Claude para a triagem. Evite colar dados pessoais ou sigilosos de clientes reais.',
              en: 'The text is sent to the Claude API for triage. Avoid pasting personal or confidential data from real customers.',
            })}
          </p>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button disabled={pending || !body.trim()} className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60">
            {pending
              ? t({ pt: `A IA está lendo, cruzando com o ERP e redigindo... ${elapsed} s`, en: `AI is reading, checking the ERP and drafting... ${elapsed} s` })
              : t({ pt: 'Triar mensagem', en: 'Triage message' })}
          </button>
        </form>
      </Card>
    </div>
  );
}
