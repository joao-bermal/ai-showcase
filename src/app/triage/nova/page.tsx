'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Card } from '@/components/ui';
import { CHANNELS, type Channel } from '@/data/horizonte';
import { useTriageStore } from '@/lib/store';

import { requestTriage } from '../triage-client';

const EXAMPLES: { label: string; channel: Channel; fromName: string; from: string; subject?: string; body: string }[] = [
  {
    label: 'Pedido bagunçado de cliente novo',
    channel: 'whatsapp',
    fromName: 'Paulo',
    from: '(19) 99876-0021',
    body: 'boa tarde aqui é o paulo da construtora monte alto, preciso pra amanha cedo 15 rolo de cabo 4mm preto, 30 disjuntor 32 , 2 quadro de 24 e 100 metro de cabo pp 3x2,5. entrega na obra rua dos expedicionarios 210 paulinia. faz boleto 28 dias?',
  },
  {
    label: 'Cliente grande cobrando prazo',
    channel: 'email',
    fromName: 'Renata Albuquerque',
    from: 'renata.compras@valeverde-construtora.com.br',
    subject: 'Atraso recorrente',
    body: 'Pessoal, preciso de uma posição clara: o PV-24903 está confirmado para amanhã? Na última entrega o caminhão chegou depois das 15h e perdemos meio dia de equipe. Se não der para garantir manhã, me avisem hoje.',
  },
  {
    label: 'Dúvida técnica de instalador',
    channel: 'form',
    fromName: 'Marcelo Dias',
    from: 'marcelo.instalacoes@gmail.com',
    subject: 'Disjuntor para ar-condicionado',
    body: 'Vou instalar um ar-condicionado de 18.000 BTU em 220 V. Qual disjuntor e qual bitola de cabo vocês recomendam? A distância do quadro é de uns 15 metros.',
  },
];

export default function NewMessagePage() {
  const router = useRouter();
  const { addMessage } = useTriageStore();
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
      fromName: fromName.trim() || 'Remetente não informado',
      from: from.trim() || 'não informado',
      subject: channel === 'whatsapp' ? undefined : subject.trim() || undefined,
      body: body.trim(),
      receivedAt: new Date().toISOString(),
    };
    try {
      const triage = await requestTriage(message);
      addMessage(message, triage);
      router.push(`/triage/${message.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">Cole sua mensagem</h1>
      <p className="mt-1 text-sm text-stone-500">
        Cole um e-mail ou uma conversa de WhatsApp (ou escreva uma) e veja a triagem acontecer ao vivo, cruzando com o ERP da Horizonte.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="py-1 text-xs text-stone-500">Exemplos:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.label}
            type="button"
            onClick={() => {
              setChannel(ex.channel);
              setFromName(ex.fromName);
              setFrom(ex.from);
              setSubject(ex.subject ?? '');
              setBody(ex.body);
            }}
            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs text-stone-700 hover:border-amber-500"
          >
            {ex.label}
          </button>
        ))}
      </div>

      <Card className="mt-4">
        <form onSubmit={submit} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(Object.entries(CHANNELS) as [Channel, string][]).map(([k, v]) => (
              <button
                key={k}
                type="button"
                onClick={() => setChannel(k)}
                className={`rounded-lg px-3 py-1.5 text-sm ${channel === k ? 'bg-stone-900 text-white' : 'border border-stone-300 text-stone-600 hover:bg-stone-50'}`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-medium text-stone-500">
              Nome de quem enviou
              <input value={fromName} onChange={(e) => setFromName(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900" />
            </label>
            <label className="text-xs font-medium text-stone-500">
              {channel === 'whatsapp' ? 'Telefone' : 'E-mail'}
              <input value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900" />
            </label>
          </div>
          {channel !== 'whatsapp' && (
            <label className="block text-xs font-medium text-stone-500">
              Assunto
              <input value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900" />
            </label>
          )}
          <label className="block text-xs font-medium text-stone-500">
            Mensagem
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={9}
              maxLength={6000}
              required
              className="mt-1 w-full rounded-lg border border-stone-300 p-3 text-sm leading-relaxed text-stone-900 outline-none focus:border-stone-900"
            />
          </label>
          <p className="text-xs text-stone-400">O texto é enviado para a API do Claude para a triagem. Evite colar dados pessoais ou sigilosos de clientes reais.</p>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button disabled={pending || !body.trim()} className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60">
            {pending ? `A IA está lendo, cruzando com o ERP e redigindo... ${elapsed} s` : 'Triar mensagem'}
          </button>
        </form>
      </Card>
    </div>
  );
}
