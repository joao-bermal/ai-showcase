'use client';

import Link from 'next/link';

import { LangToggle, useCompany, useLang } from '@/lib/i18n';
import type { L } from '@/lib/i18n-core';

const DEMOS: { href?: string; title: L; pain: L; result: L }[] = [
  {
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
    title: { pt: 'Leitor de pedidos', en: 'Order reader' },
    pain: { pt: 'Alguém digita no ERP o pedido que chegou em PDF, foto ou mensagem.', en: 'Someone types into the ERP the order that came as a PDF, a photo or a message.' },
    result: { pt: 'O pedido vira registro estruturado, com itens casados ao catálogo, pronto para lançar.', en: 'The order becomes a structured record, with items matched to the catalog, ready to enter.' },
  },
  {
    title: { pt: 'Cotação rápida', en: 'Quick quote' },
    pain: { pt: 'Uma lista de 200 itens da construtora leva horas para cotar.', en: "A builder's 200-item list takes hours to quote." },
    result: { pt: 'Itens casados ao catálogo, preços e estoque em minutos, com os sem correspondência destacados.', en: 'Items matched to the catalog, with prices and stock, in minutes, and unmatched items flagged.' },
  },
  {
    title: { pt: 'Pergunte aos seus dados', en: 'Ask your data' },
    pain: { pt: '"Queria saber quem caiu de faturamento, mas ninguém me diz."', en: '"I want to know whose revenue dropped, but nobody can tell me."' },
    result: { pt: 'Perguntas em português sobre vendas, estoque e inadimplência, respondidas a partir do ERP.', en: 'Plain-language questions about sales, stock and late payments, answered from the ERP.' },
  },
  {
    title: { pt: 'Relatório gerencial do mês', en: 'Monthly management report' },
    pain: { pt: 'O mês só fecha no dia 10 e os números chegam sem explicação.', en: "The month only closes on the 10th and the numbers arrive with no explanation." },
    result: { pt: 'Os números viram um texto curto que diz o que mudou e por quê.', en: 'The numbers become a short write-up of what changed and why.' },
  },
];

export default function Home() {
  const { t } = useLang();
  const company = useCompany();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">{t({ pt: 'Showcase de IA · ambiente interno de brainstorming', en: 'AI showcase · internal brainstorming space' })}</p>
        <LangToggle />
      </div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">{t({ pt: 'Imagine que esta é a sua empresa', en: 'Imagine this is your company' })}</h1>
      <p className="mt-3 max-w-3xl text-stone-600">
        {t({
          pt: `A ${company.name} é uma distribuidora fictícia em ${company.city}, com cerca de ${company.employees} funcionários, que atende construtoras, lojistas, indústrias e instaladores. Todas as demos usam os mesmos clientes, produtos, pedidos e títulos inventados, para contar uma história só. Em inglês, a mesma história roda numa distribuidora americana.`,
          en: `${company.name} is a fictional electrical supply distributor in ${company.city}, with about ${company.employees} employees, serving general contractors, retailers, manufacturers and electrical contractors. Every demo uses the same invented customers, products, orders and invoices, so they tell a single story. In Portuguese, the same story runs on a Brazilian distributor.`,
        })}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {DEMOS.map((demo, i) => {
          const body = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-500">Demo {i + 1}</span>
                {demo.href ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">{t({ pt: 'Pronta', en: 'Ready' })}</span>
                ) : (
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">{t({ pt: 'Em breve', en: 'Coming soon' })}</span>
                )}
              </div>
              <h2 className="mt-2 text-lg font-semibold text-stone-900">{t(demo.title)}</h2>
              <p className="mt-3 text-sm text-stone-500">
                <span className="font-medium text-stone-700">{t({ pt: 'Hoje: ', en: 'Today: ' })}</span>
                {t(demo.pain)}
              </p>
              <p className="mt-2 text-sm text-stone-500">
                <span className="font-medium text-stone-700">{t({ pt: 'Com IA: ', en: 'With AI: ' })}</span>
                {t(demo.result)}
              </p>
            </>
          );
          return demo.href ? (
            <Link key={demo.title.en} href={demo.href} className="rounded-xl border border-stone-300 bg-white p-5 shadow-sm transition hover:border-amber-500 hover:shadow">
              {body}
              <span className="mt-4 inline-block text-sm font-semibold text-amber-700">{t({ pt: 'Abrir a demo →', en: 'Open the demo →' })}</span>
            </Link>
          ) : (
            <div key={demo.title.en} className="rounded-xl border border-dashed border-stone-300 p-5 opacity-80">
              {body}
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-xs text-stone-400">
        {t({ pt: 'Todos os nomes, CNPJs, contatos, pedidos e valores são fictícios.', en: 'All names, tax IDs, contacts, orders and amounts are fictional.' })}
      </p>
    </main>
  );
}
