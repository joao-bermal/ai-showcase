// Fictional company used by every demo in the showcase. All names, CNPJs, phones,
// emails, orders and invoices are invented. Text is bilingual: Brazilian Portuguese (the
// company's own language) and English (for international viewers of the same story).

import type { L } from '@/lib/i18n-core';

export const COMPANY = {
  name: 'Horizonte Materiais Elétricos',
  city: 'Campinas, SP',
  employees: 80,
  description: {
    pt: 'Distribuidora de materiais elétricos que atende construtoras, lojistas, indústrias e instaladores em Campinas e região.',
    en: 'An electrical materials distributor serving builders, retailers, factories and installers in and around Campinas, Brazil.',
  } satisfies L,
};

export const POLICIES: L = {
  pt: `
- Horário: segunda a sexta, 7h30 às 18h; sábado, 8h às 12h (só balcão para retirada).
- Atendemos empresas e profissionais (CNPJ ou eletricista com cadastro). Não vendemos no varejo para consumidor final.
- Entrega própria em Campinas e região (Valinhos, Sumaré, Hortolândia, Paulínia, Sousas) em até 2 dias úteis para itens em estoque. Pedido mínimo para entrega: R$ 300.
- Pedidos de clientes com título vencido há mais de 10 dias ficam retidos pelo financeiro até a regularização.
- Troca por erro nosso (item ou quantidade errada): buscamos e trocamos sem custo, em até 2 dias úteis.
- Troca por desistência: até 7 dias após a entrega, com nota fiscal, produto sem uso e na embalagem original.
- Produto com defeito: garantia do fabricante; recolhemos para análise e trocamos em até 5 dias úteis quando confirmado.
- Segunda via de boleto e comprovantes: setor financeiro, pelo e-mail financeiro@horizonte-eletricos.com.br. Boleto vencido tem multa de 2% e juros de 1% ao mês.
- Cadastro de cliente novo: CNPJ, contrato social e duas referências comerciais; prazo de pagamento definido pelo financeiro após análise (em geral 28 dias).
- Não fazemos instalação nem visita técnica de obra; indicamos instaladores parceiros. Dúvidas técnicas de produto são respondidas pelo suporte técnico.
- Cotações acima de R$ 20 mil têm desconto negociado pelo gerente comercial.
`.trim(),
  en: `
- Hours: Monday to Friday, 7:30 am to 6 pm; Saturday, 8 am to noon (pickup counter only).
- We sell to companies and professionals (a CNPJ company tax ID or a registered electrician). No retail sales to consumers.
- Own delivery fleet in Campinas and nearby cities (Valinhos, Sumaré, Hortolândia, Paulínia, Sousas) within 2 business days for items in stock. Minimum order for delivery: R$ 300.
- Orders from customers with an invoice more than 10 days overdue are held by finance until it is settled.
- Exchange for our mistake (wrong item or quantity): we pick up and replace at no cost within 2 business days.
- Exchange because the customer changed their mind: up to 7 days after delivery, with the invoice, unused and in the original packaging.
- Defective product: manufacturer warranty; we collect it for inspection and replace it within 5 business days when confirmed.
- Duplicate boletos (bank payment slips) and receipts: finance team, at financeiro@horizonte-eletricos.com.br. Overdue boletos carry a 2% fine and 1% monthly interest.
- New customer account: CNPJ, articles of incorporation and two trade references; payment terms set by finance after review (usually 28 days).
- We do not install or make site visits; we refer partner installers. Technical product questions are answered by technical support.
- Quotes above R$ 20,000 get a discount negotiated by the sales manager.
`.trim(),
};

export const VOICE: L = {
  pt: 'Cordial, direto e prático, tratando por "você". Frases curtas, sem jargão, sem prometer o que depende de outro setor. Assinatura: "Equipe Horizonte".',
  en: 'Warm, direct and practical. Short sentences, no jargon, never promising what depends on another team. Sign-off: "The Horizonte team".',
};

export type DepartmentId = 'sales' | 'quotes' | 'finance' | 'logistics' | 'technical' | 'after_sales';

export const DEPARTMENTS: Record<DepartmentId, L> = {
  sales: { pt: 'Vendas', en: 'Sales' },
  quotes: { pt: 'Orçamentos', en: 'Quotes' },
  finance: { pt: 'Financeiro', en: 'Finance' },
  logistics: { pt: 'Logística', en: 'Logistics' },
  technical: { pt: 'Suporte técnico', en: 'Technical support' },
  after_sales: { pt: 'Pós-venda', en: 'After-sales' },
};

const ROLL100: L = { pt: 'rolo 100 m', en: '100 m roll' };
const ROLL50: L = { pt: 'rolo 50 m', en: '50 m roll' };
const PIECE: L = { pt: 'peça', en: 'piece' };
const METER: L = { pt: 'metro', en: 'meter' };

export type Product = { sku: string; name: L; unit: L; price: number; stock: number };

export const CATALOG: Product[] = [
  { sku: 'CAB-FLEX-1.5-AZ', name: { pt: 'Cabo flexível 1,5 mm² 750 V azul', en: 'Flexible cable 1.5 mm² 750 V blue' }, unit: ROLL100, price: 129.9, stock: 84 },
  { sku: 'CAB-FLEX-2.5-AZ', name: { pt: 'Cabo flexível 2,5 mm² 750 V azul', en: 'Flexible cable 2.5 mm² 750 V blue' }, unit: ROLL100, price: 199.9, stock: 140 },
  { sku: 'CAB-FLEX-2.5-VD', name: { pt: 'Cabo flexível 2,5 mm² 750 V verde', en: 'Flexible cable 2.5 mm² 750 V green' }, unit: ROLL100, price: 199.9, stock: 62 },
  { sku: 'CAB-FLEX-2.5-PT', name: { pt: 'Cabo flexível 2,5 mm² 750 V preto', en: 'Flexible cable 2.5 mm² 750 V black' }, unit: ROLL100, price: 199.9, stock: 95 },
  { sku: 'CAB-FLEX-4-PT', name: { pt: 'Cabo flexível 4 mm² 750 V preto', en: 'Flexible cable 4 mm² 750 V black' }, unit: ROLL100, price: 319.0, stock: 48 },
  { sku: 'CAB-FLEX-6-PT', name: { pt: 'Cabo flexível 6 mm² 750 V preto', en: 'Flexible cable 6 mm² 750 V black' }, unit: ROLL100, price: 469.0, stock: 30 },
  { sku: 'CAB-FLEX-10-PT', name: { pt: 'Cabo flexível 10 mm² 750 V preto', en: 'Flexible cable 10 mm² 750 V black' }, unit: ROLL100, price: 789.0, stock: 12 },
  { sku: 'CAB-PP-3X2.5', name: { pt: 'Cabo PP 3 x 2,5 mm² 500 V', en: 'PP cord 3 x 2.5 mm² 500 V' }, unit: METER, price: 9.8, stock: 1800 },
  { sku: 'DJ-MONO-10', name: { pt: 'Disjuntor monopolar DIN curva C 10 A', en: 'Single-pole DIN breaker curve C 10 A' }, unit: PIECE, price: 14.5, stock: 320 },
  { sku: 'DJ-MONO-20', name: { pt: 'Disjuntor monopolar DIN curva C 20 A', en: 'Single-pole DIN breaker curve C 20 A' }, unit: PIECE, price: 14.5, stock: 410 },
  { sku: 'DJ-MONO-32', name: { pt: 'Disjuntor monopolar DIN curva C 32 A', en: 'Single-pole DIN breaker curve C 32 A' }, unit: PIECE, price: 16.9, stock: 260 },
  { sku: 'DJ-BI-40', name: { pt: 'Disjuntor bipolar DIN curva C 40 A', en: 'Two-pole DIN breaker curve C 40 A' }, unit: PIECE, price: 58.0, stock: 90 },
  { sku: 'DJ-TRI-63', name: { pt: 'Disjuntor tripolar DIN curva C 63 A', en: 'Three-pole DIN breaker curve C 63 A' }, unit: PIECE, price: 129.0, stock: 25 },
  { sku: 'DR-40-30', name: { pt: 'Interruptor diferencial residual (DR) bipolar 40 A 30 mA', en: 'Residual current device (RCD) two-pole 40 A 30 mA' }, unit: PIECE, price: 142.0, stock: 38 },
  { sku: 'DR-63-30', name: { pt: 'Interruptor diferencial residual (DR) tetrapolar 63 A 30 mA', en: 'Residual current device (RCD) four-pole 63 A 30 mA' }, unit: PIECE, price: 289.0, stock: 9 },
  { sku: 'DPS-275-20', name: { pt: 'Dispositivo de proteção contra surtos (DPS) 275 V 20 kA', en: 'Surge protection device (SPD) 275 V 20 kA' }, unit: PIECE, price: 49.9, stock: 150 },
  { sku: 'QD-12', name: { pt: 'Quadro de distribuição de embutir 12 disjuntores', en: 'Flush distribution board, 12 breakers' }, unit: PIECE, price: 89.0, stock: 44 },
  { sku: 'QD-24', name: { pt: 'Quadro de distribuição de embutir 24 disjuntores', en: 'Flush distribution board, 24 breakers' }, unit: PIECE, price: 169.0, stock: 6 },
  { sku: 'CT-25-220', name: { pt: 'Contator tripolar 25 A bobina 220 V', en: 'Three-pole contactor 25 A, 220 V coil' }, unit: PIECE, price: 118.0, stock: 3 },
  { sku: 'ELD-CORR-3/4', name: { pt: 'Eletroduto corrugado amarelo 3/4"', en: 'Yellow corrugated conduit 3/4"' }, unit: ROLL50, price: 54.0, stock: 70 },
  { sku: 'ELD-CORR-1', name: { pt: 'Eletroduto corrugado amarelo 1"', en: 'Yellow corrugated conduit 1"' }, unit: ROLL50, price: 79.0, stock: 0 },
  { sku: 'CX-4X2', name: { pt: 'Caixa de luz 4 x 2 de embutir', en: 'Flush wall box 4 x 2' }, unit: PIECE, price: 1.9, stock: 2400 },
  { sku: 'TOM-10-BR', name: { pt: 'Tomada 2P+T 10 A branca com placa', en: 'Outlet 2P+E 10 A white with plate' }, unit: PIECE, price: 11.9, stock: 600 },
  { sku: 'TOM-20-BR', name: { pt: 'Tomada 2P+T 20 A branca com placa', en: 'Outlet 2P+E 20 A white with plate' }, unit: PIECE, price: 13.9, stock: 380 },
  { sku: 'INT-SIMP-BR', name: { pt: 'Interruptor simples branco com placa', en: 'Single light switch white with plate' }, unit: PIECE, price: 9.9, stock: 520 },
  { sku: 'LUM-PAINEL-18', name: { pt: 'Painel LED de embutir 18 W 6500 K', en: 'Recessed LED panel 18 W 6500 K' }, unit: PIECE, price: 32.0, stock: 210 },
  { sku: 'LUM-PAINEL-24', name: { pt: 'Painel LED de embutir 24 W 6500 K', en: 'Recessed LED panel 24 W 6500 K' }, unit: PIECE, price: 41.0, stock: 180 },
  { sku: 'REF-LED-100', name: { pt: 'Refletor LED 100 W 6500 K IP66', en: 'LED floodlight 100 W 6500 K IP66' }, unit: PIECE, price: 89.0, stock: 22 },
  { sku: 'FITA-ISOL-20', name: { pt: 'Fita isolante 19 mm x 20 m', en: 'Insulating tape 19 mm x 20 m' }, unit: PIECE, price: 6.5, stock: 900 },
  { sku: 'HASTE-ATER-2.4', name: { pt: 'Haste de aterramento cobreada 5/8" x 2,4 m', en: 'Copper-clad ground rod 5/8" x 2.4 m' }, unit: PIECE, price: 64.0, stock: 40 },
];

export type Receivable = { invoice: string; amount: number; due: string; status: 'open' | 'overdue' | 'paid' };
export type Order = { number: string; date: string; status: L; total: number; summary: L };

export const SEGMENTS = {
  builder: { pt: 'construtora', en: 'builder' },
  retailer: { pt: 'lojista', en: 'retailer' },
  industry: { pt: 'indústria', en: 'factory' },
  installer: { pt: 'instalador', en: 'installer' },
  condo: { pt: 'condomínio', en: 'condominium' },
} satisfies Record<string, L>;

export type Customer = {
  id: string;
  name: string;
  cnpj: string;
  segment: keyof typeof SEGMENTS;
  tier: 'A' | 'B' | 'C';
  city: string;
  contacts: { name: string; role: L; email?: string; phone?: string }[];
  paymentTerms: L;
  monthlyAverage: number;
  receivables: Receivable[];
  recentOrders: Order[];
};

const DAYS = (n: number): L => ({ pt: `${n} dias`, en: `${n} days` });
const DELIVERED: L = { pt: 'entregue', en: 'delivered' };

export const CUSTOMERS: Customer[] = [
  {
    id: 'C001',
    name: 'Construtora Vale Verde Ltda',
    cnpj: '41.208.375/0001-62',
    segment: 'builder',
    tier: 'A',
    city: 'Campinas',
    contacts: [
      { name: 'Renata Albuquerque', role: { pt: 'Compras', en: 'Purchasing' }, email: 'renata.compras@valeverde-construtora.com.br', phone: '(19) 99812-4410' },
      { name: 'Marcos Tadeu', role: { pt: 'Engenheiro de obra', en: 'Site engineer' }, email: 'marcos.tadeu@valeverde-construtora.com.br' },
    ],
    paymentTerms: DAYS(28),
    monthlyAverage: 38000,
    receivables: [{ invoice: 'NF 88412', amount: 18430.0, due: '2026-12-22', status: 'open' }],
    recentOrders: [
      { number: 'PV-24871', date: '2026-12-10', status: DELIVERED, total: 18430.0, summary: { pt: 'Cabos, disjuntores e quadros para a obra Residencial Ipês', en: 'Cables, breakers and boards for the Residencial Ipês site' } },
      { number: 'PV-24903', date: '2026-12-15', status: { pt: 'em separação, entrega prevista 19/12', en: 'being picked, delivery planned for Dec 19' }, total: 9870.0, summary: { pt: 'Eletrodutos, caixas 4x2 e tomadas', en: 'Conduits, 4x2 wall boxes and outlets' } },
    ],
  },
  {
    id: 'C002',
    name: 'Alicerce Engenharia e Obras Ltda',
    cnpj: '27.553.901/0001-08',
    segment: 'builder',
    tier: 'A',
    city: 'Valinhos',
    contacts: [{ name: 'Fábio Nunes', role: { pt: 'Suprimentos', en: 'Procurement' }, email: 'fabio@alicerceeng.com.br', phone: '(19) 98144-2207' }],
    paymentTerms: DAYS(28),
    monthlyAverage: 31000,
    receivables: [{ invoice: 'NF 88230', amount: 12760.0, due: '2027-01-09', status: 'open' }],
    recentOrders: [
      { number: 'PV-24890', date: '2026-12-11', status: { pt: 'entregue em 16/12 (NF 88230)', en: 'delivered on Dec 16 (NF 88230)' }, total: 12760.0, summary: { pt: '24 painéis LED 24 W, cabos 4 mm² e disjuntores', en: '24 LED panels 24 W, 4 mm² cables and breakers' } },
    ],
  },
  {
    id: 'C003',
    name: 'Pedra Forte Construções Ltda',
    cnpj: '33.716.420/0001-91',
    segment: 'builder',
    tier: 'B',
    city: 'Sumaré',
    contacts: [
      { name: 'Lucas Pedroso', role: { pt: 'Compras', en: 'Purchasing' }, email: 'compras@pedraforte.com.br', phone: '(19) 99721-0388' },
      { name: 'Silvia Rocha', role: { pt: 'Financeiro', en: 'Finance' }, email: 'financeiro@pedraforte.com.br' },
    ],
    paymentTerms: DAYS(28),
    monthlyAverage: 14000,
    receivables: [{ invoice: 'NF 87650', amount: 6212.4, due: '2026-11-28', status: 'overdue' }],
    recentOrders: [
      { number: 'PV-24877', date: '2026-12-12', status: { pt: 'retido pelo financeiro (título vencido NF 87650)', en: 'held by finance (overdue invoice NF 87650)' }, total: 8340.0, summary: { pt: 'Cabos 2,5 e 6 mm², quadros de 12 posições', en: '2.5 and 6 mm² cables, 12-way boards' } },
    ],
  },
  {
    id: 'C004',
    name: 'MRZ Incorporadora S.A.',
    cnpj: '12.904.633/0001-45',
    segment: 'builder',
    tier: 'A',
    city: 'Campinas',
    contacts: [{ name: 'Patrícia Moreira', role: { pt: 'Suprimentos', en: 'Procurement' }, email: 'suprimentos@mrz-incorporadora.com.br', phone: '(19) 3251-7700' }],
    paymentTerms: DAYS(35),
    monthlyAverage: 52000,
    receivables: [],
    recentOrders: [{ number: 'PV-24702', date: '2026-11-18', status: DELIVERED, total: 41200.0, summary: { pt: 'Material elétrico da torre B do Residencial Bosque', en: 'Electrical materials for tower B of Residencial Bosque' } }],
  },
  {
    id: 'C005',
    name: 'Casa do Eletricista Sousas Ltda',
    cnpj: '08.331.572/0001-30',
    segment: 'retailer',
    tier: 'B',
    city: 'Campinas (Sousas)',
    contacts: [{ name: 'Valdir', role: { pt: 'Proprietário', en: 'Owner' }, phone: '(19) 99654-1123' }],
    paymentTerms: DAYS(21),
    monthlyAverage: 9500,
    receivables: [{ invoice: 'NF 88301', amount: 2310.5, due: '2027-01-02', status: 'open' }],
    recentOrders: [{ number: 'PV-24885', date: '2026-12-11', status: DELIVERED, total: 2310.5, summary: { pt: 'Reposição de disjuntores 32 A, cabos e tomadas', en: 'Restock of 32 A breakers, cables and outlets' } }],
  },
  {
    id: 'C006',
    name: 'Elétrica Ponto Certo Comércio Ltda ME',
    cnpj: '19.645.208/0001-77',
    segment: 'retailer',
    tier: 'C',
    city: 'Valinhos',
    contacts: [{ name: 'Daniela', role: { pt: 'Financeiro', en: 'Finance' }, email: 'financeiro@pontocerto-eletrica.com.br', phone: '(19) 98877-3350' }],
    paymentTerms: DAYS(21),
    monthlyAverage: 3800,
    receivables: [{ invoice: 'NF 88105', amount: 2840.9, due: '2026-12-16', status: 'overdue' }],
    recentOrders: [{ number: 'PV-24811', date: '2026-11-25', status: DELIVERED, total: 2840.9, summary: { pt: 'Reposição de loja', en: 'Store restock' } }],
  },
  {
    id: 'C007',
    name: 'Depósito Santa Rita Materiais de Construção Ltda',
    cnpj: '22.187.649/0001-13',
    segment: 'retailer',
    tier: 'B',
    city: 'Hortolândia',
    contacts: [{ name: 'Gilberto', role: { pt: 'Comprador', en: 'Buyer' }, email: 'gilberto@depsantarita.com.br', phone: '(19) 99340-8812' }],
    paymentTerms: DAYS(28),
    monthlyAverage: 11000,
    receivables: [],
    recentOrders: [{ number: 'PV-24860', date: '2026-12-08', status: DELIVERED, total: 4120.0, summary: { pt: 'Eletrodutos 3/4", fitas e caixas', en: '3/4" conduits, tapes and boxes' } }],
  },
  {
    id: 'C008',
    name: 'Metalúrgica Taquaral Ltda',
    cnpj: '05.762.318/0001-54',
    segment: 'industry',
    tier: 'A',
    city: 'Campinas',
    contacts: [{ name: 'Sérgio Kato', role: { pt: 'Engenheiro de manutenção', en: 'Maintenance engineer' }, email: 'manutencao@metaltaquaral.com.br', phone: '(19) 3242-5510' }],
    paymentTerms: DAYS(28),
    monthlyAverage: 22000,
    receivables: [],
    recentOrders: [{ number: 'PV-24855', date: '2026-12-05', status: DELIVERED, total: 7650.0, summary: { pt: 'DR 63 A, disjuntores tripolares e cabos 10 mm²', en: '63 A RCD, three-pole breakers and 10 mm² cables' } }],
  },
  {
    id: 'C009',
    name: 'Condomínio Residencial Parque das Flores',
    cnpj: '14.590.227/0001-86',
    segment: 'condo',
    tier: 'C',
    city: 'Campinas',
    contacts: [{ name: 'Cláudia', role: { pt: 'Síndica', en: 'Building manager' }, phone: '(19) 99230-7781' }],
    paymentTerms: { pt: 'à vista', en: 'cash' },
    monthlyAverage: 400,
    receivables: [],
    recentOrders: [],
  },
  {
    id: 'C010',
    name: 'RJ Instalações Elétricas (Ricardo Jesus)',
    cnpj: '38.442.915/0001-20',
    segment: 'installer',
    tier: 'C',
    city: 'Paulínia',
    contacts: [{ name: 'Ricardo Jesus', role: { pt: 'Eletricista', en: 'Electrician' }, phone: '(19) 99107-6654' }],
    paymentTerms: { pt: 'à vista (Pix)', en: 'cash (Pix)' },
    monthlyAverage: 1800,
    receivables: [],
    recentOrders: [{ number: 'PV-24910', date: '2026-12-17', status: { pt: 'aguardando confirmação do Pix', en: 'waiting for Pix payment confirmation' }, total: 1250.0, summary: { pt: 'Cabos, disjuntores e tomadas para obra residencial', en: 'Cables, breakers and outlets for a home job' } }],
  },
];

export type Channel = 'whatsapp' | 'email' | 'form';

export const CHANNELS: Record<Channel, L> = {
  whatsapp: { pt: 'WhatsApp', en: 'WhatsApp' },
  email: { pt: 'E-mail', en: 'Email' },
  form: { pt: 'Formulário do site', en: 'Website form' },
};

/** A message as the triage and the UI see it, in one language. */
export type InboundMessage = {
  id: string;
  channel: Channel;
  from: string;
  fromName: string;
  subject?: string;
  body: string;
  receivedAt: string;
};

type SeedMessage = Omit<InboundMessage, 'subject' | 'body' | 'fromName'> & { fromName: string | L; subject?: L; body: L };

const SEED: SeedMessage[] = [
  {
    id: 'M01',
    channel: 'whatsapp',
    from: '(19) 99654-1123',
    fromName: 'Valdir',
    body: {
      pt: 'bom dia mandaa pra mim 5 rolo cabo 2,5 azul 3 rolo 2,5 verde 10 disjuntor 20a e 1 cx de tomada 10a branca (aquela de 10 unid). pode ser segunda? valeu',
      en: 'morning, sned me 5 roll cable 2.5 blue 3 roll 2.5 green 10 breaker 20a and 1 box of outlet 10a white (the one w 10 units). can it be monday? thx',
    },
    receivedAt: '2026-12-18T07:42:00-03:00',
  },
  {
    id: 'M02',
    channel: 'email',
    from: 'suprimentos@mrz-incorporadora.com.br',
    fromName: 'Patrícia Moreira',
    subject: { pt: 'Cotação: Residencial Jardim Botânico, torre A', en: 'Quote request: Residencial Jardim Botânico, tower A' },
    body: {
      pt: `Bom dia,

Estamos iniciando a parte elétrica da torre A do Residencial Jardim Botânico (rua das Paineiras, 400, Campinas) e precisamos de cotação para os itens abaixo, com entrega fracionada a partir de 11/01:

- 60 rolos de cabo flexível 2,5 mm² (20 azul, 20 preto, 20 verde)
- 40 rolos de cabo 1,5 mm² azul
- 25 rolos de cabo 6 mm² preto
- 10 rolos de cabo 10 mm² preto
- 48 quadros de distribuição de 24 disjuntores
- 600 disjuntores monopolares 20 A
- 96 DR bipolar 40 A 30 mA
- 96 DPS 275 V
- 3.000 caixas 4x2
- 120 rolos de eletroduto corrugado 3/4"
- 1.500 tomadas 10 A brancas
- 40 luminárias de emergência LED

Precisamos da proposta até terça (22/12) para fechar com a diretoria. Condição de pagamento usual (35 dias).

Obrigada,
Patrícia Moreira
Suprimentos | MRZ Incorporadora`,
      en: `Good morning,

We are starting the electrical work on tower A of Residencial Jardim Botânico (rua das Paineiras, 400, Campinas) and need a quote for the items below, with staggered delivery starting January 11:

- 60 rolls of 2.5 mm² flexible cable (20 blue, 20 black, 20 green)
- 40 rolls of 1.5 mm² blue cable
- 25 rolls of 6 mm² black cable
- 10 rolls of 10 mm² black cable
- 48 distribution boards for 24 breakers
- 600 single-pole 20 A breakers
- 96 two-pole RCDs 40 A 30 mA
- 96 SPDs 275 V
- 3,000 4x2 wall boxes
- 120 rolls of 3/4" corrugated conduit
- 1,500 white 10 A outlets
- 40 LED emergency lights

We need the proposal by Tuesday (Dec 22) to close it with the board. Usual payment terms (35 days).

Thank you,
Patrícia Moreira
Procurement | MRZ Incorporadora`,
    },
    receivedAt: '2026-12-18T08:05:00-03:00',
  },
  {
    id: 'M03',
    channel: 'email',
    from: 'compras@pedraforte.com.br',
    fromName: 'Lucas Pedroso',
    subject: { pt: 'URGENTE pedido PV-24877 não chegou', en: 'URGENT order PV-24877 has not arrived' },
    body: {
      pt: `Bom dia.

O pedido PV-24877 era para ter sido entregue na terça e até agora nada. Ninguém me liga, ninguém me dá posição. Tenho equipe parada na obra de Sumaré esperando cabo e quadro.

É a segunda vez este mês. Se não chegar hoje vou ter que comprar em outro lugar e rever o fornecedor.

Lucas Pedroso
Pedra Forte Construções`,
      en: `Good morning.

Order PV-24877 was supposed to be delivered on Tuesday and there is still nothing. Nobody calls me, nobody gives me an update. I have a crew standing idle at the Sumaré site waiting for cable and boards.

This is the second time this month. If it doesn't arrive today I'll buy somewhere else and rethink our supplier.

Lucas Pedroso
Pedra Forte Construções`,
    },
    receivedAt: '2026-12-18T08:11:00-03:00',
  },
  {
    id: 'M04',
    channel: 'whatsapp',
    from: '(19) 98877-3350',
    fromName: 'Daniela',
    body: {
      pt: 'Oi, tudo bem? Consegue me mandar a 2ª via do boleto da nota 88105? Perdi o e-mail 🙈',
      en: 'Hi, how are you? Could you send me a copy of the boleto for invoice 88105? I lost the email 🙈',
    },
    receivedAt: '2026-12-18T08:20:00-03:00',
  },
  {
    id: 'M05',
    channel: 'form',
    from: 'edson.eletrica@gmail.com',
    fromName: 'Edson Lima',
    subject: { pt: 'Dúvida sobre DR', en: 'Question about an RCD' },
    body: {
      pt: 'Sou eletricista. O DR de 40 A de vocês serve para proteger um chuveiro de 7.500 W em 220 V? Ou preciso de um maior? Obrigado.',
      en: "I'm an electrician. Will your 40 A RCD protect a 7,500 W electric shower on 220 V? Or do I need a bigger one? Thanks.",
    },
    receivedAt: '2026-12-18T08:34:00-03:00',
  },
  {
    id: 'M06',
    channel: 'email',
    from: 'manutencao@metaltaquaral.com.br',
    fromName: 'Sérgio Kato',
    subject: { pt: 'DR desarmando no quadro da linha de solda', en: 'RCD tripping on the welding line board' },
    body: {
      pt: `Prezados,

O DR tetrapolar 63 A que compramos no início do mês (PV-24855) está desarmando várias vezes por dia no quadro da linha de solda, sem curto aparente. Já trocamos uma vez e continua.

Vocês têm alguma recomendação de produto mais adequado para carga com máquinas de solda, ou alguém do técnico pode nos orientar? Se for o caso, podem mandar alguém aqui?

Att.,
Sérgio Kato
Manutenção | Metalúrgica Taquaral`,
      en: `Hello,

The four-pole 63 A RCD we bought at the beginning of the month (PV-24855) trips several times a day on the welding line board, with no apparent short circuit. We already replaced it once and it keeps happening.

Do you have a product better suited to a load with welding machines, or can someone from your technical team advise us? If needed, could you send someone over?

Regards,
Sérgio Kato
Maintenance | Metalúrgica Taquaral`,
    },
    receivedAt: '2026-12-18T08:47:00-03:00',
  },
  {
    id: 'M07',
    channel: 'email',
    from: 'fabio@alicerceeng.com.br',
    fromName: 'Fábio Nunes',
    subject: { pt: 'Material errado na NF 88230', en: 'Wrong material on invoice NF 88230' },
    body: {
      pt: `Olá,

Recebemos ontem o pedido PV-24890 (NF 88230), mas vieram 24 painéis LED de 18 W, e o pedido foi de 24 W. Os painéis estão lacrados aqui na obra.

Precisamos da troca até sexta que vem, porque o forro fecha dia 28.

Fábio Nunes
Alicerce Engenharia`,
      en: `Hello,

We received order PV-24890 (NF 88230) yesterday, but it came with 24 LED panels of 18 W, and we ordered 24 W. The panels are still sealed here at the site.

We need the exchange by next Friday, because the ceiling closes on the 28th.

Fábio Nunes
Alicerce Engenharia`,
    },
    receivedAt: '2026-12-18T09:02:00-03:00',
  },
  {
    id: 'M08',
    channel: 'whatsapp',
    from: '(19) 99107-6654',
    fromName: 'Ricardo Jesus',
    body: {
      pt: 'opa, tem refletor led 100w? quanto ta? se fizer um preço bom levo 6',
      en: 'hey, got 100w led floodlight? how much? if the price is good ill take 6',
    },
    receivedAt: '2026-12-18T09:10:00-03:00',
  },
  {
    id: 'M09',
    channel: 'email',
    from: 'renata.compras@valeverde-construtora.com.br',
    fromName: 'Renata Albuquerque',
    subject: { pt: 'PV-24903: confirmação e inclusão de itens', en: 'PV-24903: confirmation and extra items' },
    body: {
      pt: `Oi, pessoal!

Podem confirmar se o PV-24903 sai mesmo amanhã (19/12)? E, se der tempo, incluam 4 quadros de distribuição de 24 disjuntores no mesmo pedido.

Obrigada!
Renata | Compras Vale Verde`,
      en: `Hi all!

Can you confirm PV-24903 is really going out tomorrow (Dec 19)? And, if there's time, please add 4 distribution boards for 24 breakers to the same order.

Thanks!
Renata | Purchasing, Vale Verde`,
    },
    receivedAt: '2026-12-18T09:18:00-03:00',
  },
  {
    id: 'M10',
    channel: 'email',
    from: 'contato@growthleads-digital.com',
    fromName: 'Growth Leads Digital',
    subject: { pt: 'Sua empresa no topo do Google em 30 dias', en: 'Your company at the top of Google in 30 days' },
    body: {
      pt: 'Olá! Ajudamos distribuidoras como a sua a triplicar as vendas com SEO e tráfego pago. Podemos agendar 15 minutos esta semana? Responda SIM.',
      en: 'Hi! We help distributors like yours triple their sales with SEO and paid traffic. Can we book 15 minutes this week? Reply YES.',
    },
    receivedAt: '2026-12-18T09:25:00-03:00',
  },
  {
    id: 'M11',
    channel: 'whatsapp',
    from: '(19) 99230-7781',
    fromName: { pt: 'Cláudia (síndica)', en: 'Cláudia (building manager)' },
    body: {
      pt: 'Bom dia! Aqui é a Cláudia, síndica do Parque das Flores. A iluminação da garagem queimou toda. Vocês fazem a instalação ou só vendem? Precisava resolver até o fim de semana.',
      en: "Good morning! This is Cláudia, the building manager at Parque das Flores. All the garage lighting burned out. Do you install it or just sell? I need it fixed by the weekend.",
    },
    receivedAt: '2026-12-18T09:31:00-03:00',
  },
  {
    id: 'M12',
    channel: 'email',
    from: 'gilberto@depsantarita.com.br',
    fromName: 'Gilberto',
    subject: { pt: 'Pedido de compra OC 5531', en: 'Purchase order OC 5531' },
    body: {
      pt: `Boa tarde,

Segue pedido de compra OC 5531:

50 fitas isolantes 20 m
300 caixas 4x2
20 rolos eletroduto corrugado 3/4
10 rolos eletroduto corrugado 1"
200 interruptores simples brancos

Entregar no depósito (av. Olívio Franceschini, 1200, Hortolândia), prazo de pagamento normal.

Gilberto
Depósito Santa Rita`,
      en: `Good afternoon,

Here is purchase order OC 5531:

50 insulating tapes 20 m
300 4x2 boxes
20 rolls corrugated conduit 3/4
10 rolls corrugated conduit 1"
200 white single switches

Deliver to our warehouse (av. Olívio Franceschini, 1200, Hortolândia), usual payment terms.

Gilberto
Depósito Santa Rita`,
    },
    receivedAt: '2026-12-18T09:44:00-03:00',
  },
  {
    id: 'M13',
    channel: 'form',
    from: 'compras@solarisenergia.com.br',
    fromName: 'Juliana Prado (Solaris Energia)',
    subject: { pt: 'Cotação para usinas solares', en: 'Quote for solar plants' },
    body: {
      pt: 'Somos integradores de energia solar em Indaiatuba e queremos cotar com vocês: 30 rolos de cabo solar 6 mm² (vermelho e preto), 40 DPS 275 V e 20 string box. Vocês atendem Indaiatuba? CNPJ 45.871.230/0001-09.',
      en: "We're solar energy integrators in Indaiatuba and would like a quote: 30 rolls of 6 mm² solar cable (red and black), 40 SPDs 275 V and 20 string boxes. Do you deliver to Indaiatuba? CNPJ 45.871.230/0001-09.",
    },
    receivedAt: '2026-12-18T09:58:00-03:00',
  },
  {
    id: 'M14',
    channel: 'email',
    from: 'financeiro@pedraforte.com.br',
    fromName: 'Silvia Rocha',
    subject: { pt: 'Cobrança indevida NF 87650', en: 'Incorrect collection notice for NF 87650' },
    body: {
      pt: `Boa tarde,

Recebemos aviso de cobrança da NF 87650, mas o pagamento foi feito no dia 05/12 por TED. Segue o comprovante em anexo.

Por favor, regularizem no sistema e confirmem.

Silvia Rocha
Financeiro | Pedra Forte Construções`,
      en: `Good afternoon,

We received a collection notice for NF 87650, but the payment was made on Dec 5 by bank transfer. The receipt is attached.

Please update your system and confirm.

Silvia Rocha
Finance | Pedra Forte Construções`,
    },
    receivedAt: '2026-12-18T10:06:00-03:00',
  },
  {
    id: 'M15',
    channel: 'whatsapp',
    from: '(19) 98102-3394',
    fromName: '+55 19 98102-3394',
    body: { pt: 'vcs abrem sabado?', en: 'r u open saturday?' },
    receivedAt: '2026-12-18T10:12:00-03:00',
  },
  {
    id: 'M16',
    channel: 'email',
    from: 'suprimentos@mrz-incorporadora.com.br',
    fromName: 'Patrícia Moreira',
    subject: { pt: 'Ficha técnica do cabo 10 mm²', en: 'Datasheet for the 10 mm² cable' },
    body: {
      pt: 'Oi, a fiscalização do Residencial Bosque pediu a ficha técnica e o certificado do Inmetro do cabo flexível 10 mm² que vocês entregaram em novembro (PV-24702). Conseguem me enviar hoje?',
      en: 'Hi, the inspectors at Residencial Bosque asked for the datasheet and the Inmetro certificate for the 10 mm² flexible cable you delivered in November (PV-24702). Can you send them to me today?',
    },
    receivedAt: '2026-12-18T10:25:00-03:00',
  },
  {
    id: 'M17',
    channel: 'whatsapp',
    from: '(19) 99654-1123',
    fromName: 'Valdir',
    body: {
      pt: 'outra coisa, dos disjuntor 32a que veio semana passada 2 vieram com defeito, nao desarma de jeito nenhum. cliente meu reclamou. como faz?',
      en: 'another thing, of the 32a breakers that came last week 2 are defective, they wont trip at all. my customer complained. what do i do?',
    },
    receivedAt: '2026-12-18T10:31:00-03:00',
  },
  {
    id: 'M18',
    channel: 'email',
    from: 'adm@construtorabeirario.com.br',
    fromName: 'Rogério Antunes',
    subject: { pt: 'Abertura de cadastro', en: 'Opening an account' },
    body: {
      pt: `Olá,

Somos a Construtora Beira-Rio, de Americana, com 3 obras em andamento na região. Gostaríamos de abrir cadastro com vocês e saber qual prazo de pagamento conseguem oferecer. Nosso volume mensal de material elétrico fica em torno de R$ 40 mil.

Rogério Antunes
Administrativo`,
      en: `Hello,

We are Construtora Beira-Rio, from Americana, with 3 projects under way in the region. We would like to open an account with you and know what payment terms you can offer. Our monthly volume of electrical materials is around R$ 40,000.

Rogério Antunes
Administration`,
    },
    receivedAt: '2026-12-18T10:44:00-03:00',
  },
  {
    id: 'M19',
    channel: 'email',
    from: 'manutencao@metaltaquaral.com.br',
    fromName: 'Sérgio Kato',
    subject: { pt: 'URGENTE: 4 contatores 25 A', en: 'URGENT: 4 contactors 25 A' },
    body: {
      pt: 'Precisamos de 4 contatores tripolares 25 A com bobina 220 V hoje ainda. Uma prensa está parada. Se tiverem, mandamos buscar. Sérgio.',
      en: "We need 4 three-pole 25 A contactors with a 220 V coil today. A press is down. If you have them, we'll send someone to pick them up. Sérgio.",
    },
    receivedAt: '2026-12-18T10:52:00-03:00',
  },
  {
    id: 'M20',
    channel: 'whatsapp',
    from: '(19) 99107-6654',
    fromName: 'Ricardo Jesus',
    body: {
      pt: 'mandei o pix de 1.250 do pedido de ontem, confirma ai pra mim que eu passo pra buscar',
      en: "sent the pix of 1,250 for yesterday's order, confirm for me and ill come pick it up",
    },
    receivedAt: '2026-12-18T11:03:00-03:00',
  },
  {
    id: 'M21',
    channel: 'email',
    from: 'marcos.tadeu@valeverde-construtora.com.br',
    fromName: 'Marcos Tadeu',
    subject: { pt: 'Entrega Residencial Ipês', en: 'Residencial Ipês delivery' },
    body: {
      pt: 'Pessoal, só para registrar: a entrega do PV-24871 chegou certinha e o motorista ajudou a descarregar. Obrigado pela agilidade. Marcos.',
      en: 'Folks, just for the record: the PV-24871 delivery arrived complete and the driver helped unload. Thanks for being so quick. Marcos.',
    },
    receivedAt: '2026-12-18T11:15:00-03:00',
  },
  {
    id: 'M22',
    channel: 'form',
    from: 'ana.beatriz.souza@hotmail.com',
    fromName: 'Ana Beatriz Souza',
    subject: { pt: 'Troca de tomada', en: 'Outlet exchange' },
    body: {
      pt: 'Comprei uma tomada de 20 A com vocês pelo meu eletricista e ficou sobrando. Posso trocar por uma de 10 A? Moro em Campinas.',
      en: 'I bought a 20 A outlet from you through my electrician and it was left over. Can I exchange it for a 10 A one? I live in Campinas.',
    },
    receivedAt: '2026-12-18T11:22:00-03:00',
  },
  {
    id: 'M23',
    channel: 'email',
    from: 'fabio@alicerceeng.com.br',
    fromName: 'Fábio Nunes',
    subject: { pt: 'Re: Cotação COT-1187', en: 'Re: Quote COT-1187' },
    body: {
      pt: 'Sobre a COT-1187: conseguem melhorar o preço do cabo 4 mm²? Recebi proposta 8% menor de outro distribuidor. Se chegarem perto, fecho hoje os 40 rolos.',
      en: "About COT-1187: can you improve the price of the 4 mm² cable? I got an offer 8% lower from another distributor. If you get close, I'll close the 40 rolls today.",
    },
    receivedAt: '2026-12-18T11:36:00-03:00',
  },
  {
    id: 'M24',
    channel: 'whatsapp',
    from: '(19) 99340-8812',
    fromName: 'Gilberto',
    body: {
      pt: '[áudio transcrito] Ô pessoal, é o Gilberto do Santa Rita. Chegou aquele eletroduto de uma polegada? Tenho cliente esperando desde semana passada, me dá uma posição aí.',
      en: "[voice note transcribed] Hey folks, it's Gilberto from Santa Rita. Did that one-inch conduit come in? I've had a customer waiting since last week, give me an update.",
    },
    receivedAt: '2026-12-18T11:48:00-03:00',
  },
];

export const SEED_IDS = SEED.map((m) => m.id);

/** Seeded messages resolved to one language. */
export function seededMessages(lang: 'pt' | 'en'): InboundMessage[] {
  return SEED.map((m) => ({
    ...m,
    fromName: typeof m.fromName === 'string' ? m.fromName : m.fromName[lang],
    subject: m.subject?.[lang],
    body: m.body[lang],
  }));
}
