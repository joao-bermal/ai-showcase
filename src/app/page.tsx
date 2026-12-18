import Link from 'next/link';

import { COMPANY } from '@/data/horizonte';

const DEMOS = [
  {
    href: '/triage',
    title: 'Caixa de entrada que se organiza sozinha',
    pain: 'Pedidos, cotações, cobranças e reclamações chegam misturados por WhatsApp, e-mail e site, e alguém lê um por um.',
    result: 'A IA classifica, extrai os dados, cruza com o ERP, prioriza, indica o setor e deixa a resposta pronta. O atendente só revisa e aprova.',
    ready: true,
  },
  {
    title: 'Leitor de pedidos',
    pain: 'Alguém digita no ERP o pedido que chegou em PDF, foto ou mensagem.',
    result: 'O pedido vira registro estruturado, com itens casados ao catálogo, pronto para lançar.',
  },
  {
    title: 'Cotação rápida',
    pain: 'Uma lista de 200 itens da construtora leva horas para cotar.',
    result: 'Itens casados ao catálogo, preços e estoque em minutos, com os sem correspondência destacados.',
  },
  {
    title: 'Pergunte aos seus dados',
    pain: '"Queria saber quem caiu de faturamento, mas ninguém me diz."',
    result: 'Perguntas em português sobre vendas, estoque e inadimplência, respondidas a partir do ERP.',
  },
  {
    title: 'Relatório gerencial do mês',
    pain: 'O mês só fecha no dia 10 e os números chegam sem explicação.',
    result: 'Os números viram um texto curto que diz o que mudou e por quê.',
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Vitrine de IA · ambiente interno de brainstorming</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">Imagine que esta é a sua empresa</h1>
      <p className="mt-3 max-w-3xl text-stone-600">
        A <strong>{COMPANY.name}</strong> é uma distribuidora fictícia em {COMPANY.city}, com cerca de {COMPANY.employees} funcionários,
        que atende construtoras, lojistas, indústrias e instaladores. Todas as demos usam os mesmos clientes, produtos, pedidos e
        títulos inventados, para contar uma história só.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {DEMOS.map((demo, i) => {
          const body = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-500">Demo {i + 1}</span>
                {demo.ready ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">Pronta</span>
                ) : (
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">Em breve</span>
                )}
              </div>
              <h2 className="mt-2 text-lg font-semibold text-stone-900">{demo.title}</h2>
              <p className="mt-3 text-sm text-stone-500">
                <span className="font-medium text-stone-700">Hoje: </span>
                {demo.pain}
              </p>
              <p className="mt-2 text-sm text-stone-500">
                <span className="font-medium text-stone-700">Com IA: </span>
                {demo.result}
              </p>
            </>
          );
          return demo.href ? (
            <Link key={demo.title} href={demo.href} className="rounded-xl border border-stone-300 bg-white p-5 shadow-sm transition hover:border-amber-500 hover:shadow">
              {body}
              <span className="mt-4 inline-block text-sm font-semibold text-amber-700">Abrir a demo →</span>
            </Link>
          ) : (
            <div key={demo.title} className="rounded-xl border border-dashed border-stone-300 p-5 opacity-80">
              {body}
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-xs text-stone-400">Todos os nomes, CNPJs, contatos, pedidos e valores são fictícios.</p>
    </main>
  );
}
