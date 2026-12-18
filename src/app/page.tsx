'use client';

import Link from 'next/link';

import { Brand } from '@/components/brand';
import { LangToggle, useCompany, useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';

type Pillar = 'finance' | 'sales' | 'operations';

const PILLARS: { id: Pillar; title: L; body: L }[] = [
  { id: 'finance', title: { pt: 'Financeiro', en: 'Finance' }, body: { pt: 'Caixa, margem e previsão.', en: 'Cash, margin and forecasting.' } },
  { id: 'sales', title: { pt: 'Comercial', en: 'Sales' }, body: { pt: 'Leads, vendas e follow-up.', en: 'Leads, sales and follow-up.' } },
  { id: 'operations', title: { pt: 'Processos', en: 'Operations' }, body: { pt: 'Padrão, velocidade e menos retrabalho.', en: 'Consistency, speed and less rework.' } },
];

const METHOD: { title: L; body: L }[] = [
  { title: { pt: 'Diagnóstico', en: 'Diagnosis' }, body: { pt: 'Escolhemos o problema e medimos o ponto de partida.', en: 'We pick the problem and measure the starting point.' } },
  { title: { pt: 'Implantação', en: 'Rollout' }, body: { pt: 'Colocamos a nova rotina para rodar e treinamos a equipe.', en: 'We put the new routine to work and train the team.' } },
  { title: { pt: 'Acompanhamento', en: 'Follow-through' }, body: { pt: 'Conferimos os resultados e ajustamos o processo.', en: 'We check the results and adjust the process.' } },
  { title: { pt: 'Entrega', en: 'Handover' }, body: { pt: 'Sua equipe assume a operação com manual e indicadores.', en: 'Your team takes over with a playbook and metrics.' } },
];

const DEMOS: { href?: string; pillar: Pillar; title: L; pain: L; result: L }[] = [
  {
    href: '/receptionist',
    pillar: 'sales',
    title: { pt: 'Secretária no WhatsApp', en: 'Front desk by text' },
    pain: {
      pt: 'Paciente manda mensagem fora do horário e ninguém responde. Quem esquece de voltar simplesmente some.',
      en: "Patients text after hours and nobody answers. The ones who forget to come back simply disappear.",
    },
    result: {
      pt: 'Um agente responde na hora, marca na agenda, lembra a consulta na véspera e chama de volta quem está na hora do retorno.',
      en: 'An agent answers right away, books on the agenda, sends the reminder the day before and brings back patients who are due.',
    },
  },
  {
    pillar: 'sales',
    href: '/triage',
    title: { pt: 'Caixa de entrada que se organiza sozinha', en: 'An inbox that sorts itself' },
    pain: {
      pt: 'Pedidos, cotações, cobranças e reclamações chegam misturados por WhatsApp, e-mail e site, e alguém lê um por um.',
      en: 'Orders, quotes, billing questions and complaints arrive mixed together by text message, email and the website, and someone reads them one by one.',
    },
    result: {
      pt: 'A IA classifica, extrai os dados, cruza com o ERP, prioriza, indica o setor e deixa a resposta pronta. O atendente só revisa e aprova.',
      en: 'AI classifies, extracts the data, cross-checks the ERP, prioritizes, routes to the right team and drafts the reply. The agent just reviews and approves.',
    },
  },
  {
    pillar: 'operations',
    title: { pt: 'Leitor de pedidos', en: 'Order reader' },
    pain: { pt: 'Alguém digita no ERP o pedido que chegou em PDF, foto ou mensagem.', en: 'Someone types into the ERP the order that came as a PDF, a photo or a message.' },
    result: { pt: 'O pedido vira registro estruturado, com itens casados ao catálogo, pronto para lançar.', en: 'The order becomes a structured record, with items matched to the catalog, ready to enter.' },
  },
  {
    pillar: 'sales',
    title: { pt: 'Cotação rápida', en: 'Quick quote' },
    pain: { pt: 'Uma lista de 200 itens da construtora leva horas para cotar.', en: "A builder's 200-item list takes hours to quote." },
    result: { pt: 'Itens casados ao catálogo, preços e estoque em minutos, com os sem correspondência destacados.', en: 'Items matched to the catalog, with prices and stock, in minutes, and unmatched items flagged.' },
  },
  {
    pillar: 'finance',
    title: { pt: 'Pergunte aos seus dados', en: 'Ask your data' },
    pain: { pt: '"Queria saber quem caiu de faturamento, mas ninguém me diz."', en: '"I want to know whose revenue dropped, but nobody can tell me."' },
    result: { pt: 'Perguntas em português sobre vendas, estoque e inadimplência, respondidas a partir do ERP.', en: 'Plain-language questions about sales, stock and late payments, answered from the ERP.' },
  },
  {
    pillar: 'finance',
    title: { pt: 'Relatório gerencial do mês', en: 'Monthly management report' },
    pain: { pt: 'O mês só fecha no dia 10 e os números chegam sem explicação.', en: "The month only closes on the 10th and the numbers arrive with no explanation." },
    result: { pt: 'Os números viram um texto curto que diz o que mudou e por quê.', en: 'The numbers become a short write-up of what changed and why.' },
  },
];

export default function Home() {
  const { t } = useLang();
  const company = useCompany();
  const pillarName = (id: Pillar) => t(PILLARS.find((p) => p.id === id)!.title);

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Brand />
        <LangToggle />
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-10">
          <p className="eyebrow">{t({ pt: 'Showcase · ambiente interno', en: 'Showcase · internal space' })}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] text-stone-900 sm:text-5xl">
            {t({ pt: 'Processos que trabalham para a sua equipe, não o contrário.', en: 'Processes that work for your team, not the other way around.' })}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
            {t({
              pt: `Demonstrações funcionando numa empresa fictícia, a ${company.name}, distribuidora em ${company.city} com cerca de ${company.employees} funcionários. Os mesmos clientes, produtos, pedidos e títulos aparecem em todas, para contar uma história só. A secretária no WhatsApp roda numa clínica de podologia fictícia. Em inglês, tudo roda em empresas americanas.`,
              en: `Working demos on a fictional company, ${company.name}, a distributor in ${company.city} with about ${company.employees} employees. The same customers, products, orders and invoices appear in every demo, so they tell a single story. The front desk demo runs on a fictional foot care clinic. In Portuguese, everything runs on Brazilian companies.`,
            })}
          </p>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-3">
            {PILLARS.map((p, i) => (
              <div key={p.id} className="bg-stone-50 p-6">
                <span className="display text-sm text-brand-600">0{i + 1}</span>
                <h2 className="display mt-2 text-xl text-stone-900">{t(p.title)}</h2>
                <p className="mt-1 text-sm text-stone-500">{t(p.body)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="eyebrow">{t({ pt: 'Demonstrações', en: 'Demos' })}</p>
            <h2 className="display mt-3 text-3xl text-stone-900">{t({ pt: 'Veja o processo rodando.', en: 'See the process running.' })}</h2>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {DEMOS.map((demo) => {
                const content = (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">{pillarName(demo.pillar)}</span>
                      {demo.href ? (
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">{t({ pt: 'Pronta', en: 'Ready' })}</span>
                      ) : (
                        <span className="rounded-full px-2.5 py-0.5 text-xs font-medium text-stone-500 ring-1 ring-inset ring-stone-200">{t({ pt: 'Em breve', en: 'Coming soon' })}</span>
                      )}
                    </div>
                    <h3 className="display mt-3 text-xl text-stone-900">{t(demo.title)}</h3>
                    <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                      <div>
                        <dt className="font-medium text-stone-900">{t({ pt: 'Antes', en: 'Before' })}</dt>
                        <dd className="text-stone-500">{t(demo.pain)}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-stone-900">{t({ pt: 'Depois', en: 'After' })}</dt>
                        <dd className="text-stone-500">{t(demo.result)}</dd>
                      </div>
                    </dl>
                  </>
                );
                return demo.href ? (
                  <Link key={demo.title.en} href={demo.href} className="group rounded-2xl border border-stone-300 bg-stone-50 p-6 transition hover:border-brand-500">
                    {content}
                    <span className="mt-5 inline-block text-sm font-semibold text-brand-700 group-hover:underline">{t({ pt: 'Abrir a demo →', en: 'Open the demo →' })}</span>
                  </Link>
                ) : (
                  <div key={demo.title.en} className="rounded-2xl border border-dashed border-stone-300 p-6">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-stone-950 text-[#f1ede4]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">{t({ pt: 'Como trabalhamos', en: 'How we work' })}</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-4">
              {METHOD.map((m, i) => (
                <div key={m.title.en} className="border-t border-[#2c2e2b] pt-4">
                  <span className="display text-sm text-brand-soft">0{i + 1}</span>
                  <h3 className="display mt-2 text-lg">{t(m.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#a9a59b]">{t(m.body)}</p>
                </div>
              ))}
            </div>
            <p className="display mt-14 text-2xl sm:text-3xl">
              {t({ pt: 'A IA recomenda. ', en: 'AI recommends. ' })}
              <span className="text-brand-soft">{t({ pt: 'Sua equipe decide.', en: 'Your team decides.' })}</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-5xl px-6 py-8 text-xs text-stone-400">
        {t({ pt: 'Todos os nomes, CNPJs, contatos, pedidos e valores são fictícios.', en: 'All names, tax IDs, contacts, orders and amounts are fictional.' })}
      </footer>
    </div>
  );
}
