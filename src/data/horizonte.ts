// Fictional company used by every demo in the showcase. All names, CNPJs, phones,
// emails, orders and invoices are invented. Content is in Brazilian Portuguese because
// the audience is Brazilian business owners.

export const COMPANY = {
  name: 'Horizonte Materiais Elétricos',
  legalName: 'Horizonte Materiais Elétricos Ltda (fictícia)',
  city: 'Campinas, SP',
  employees: 80,
  owner: 'Carlos, 54 anos',
  description:
    'Distribuidora de materiais elétricos que atende construtoras, lojistas, indústrias e instaladores em Campinas e região.',
};

export const POLICIES = `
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
`.trim();

export const VOICE =
  'Cordial, direto e prático, tratando por "você". Frases curtas, sem jargão, sem prometer o que depende de outro setor. Assinatura: "Equipe Horizonte".';

export type DepartmentId = 'sales' | 'quotes' | 'finance' | 'logistics' | 'technical' | 'after_sales';

export const DEPARTMENTS: Record<DepartmentId, string> = {
  sales: 'Vendas',
  quotes: 'Orçamentos',
  finance: 'Financeiro',
  logistics: 'Logística',
  technical: 'Suporte técnico',
  after_sales: 'Pós-venda',
};

export type Product = { sku: string; name: string; unit: string; price: number; stock: number };

export const CATALOG: Product[] = [
  { sku: 'CAB-FLEX-1.5-AZ', name: 'Cabo flexível 1,5 mm² 750 V azul', unit: 'rolo 100 m', price: 129.9, stock: 84 },
  { sku: 'CAB-FLEX-2.5-AZ', name: 'Cabo flexível 2,5 mm² 750 V azul', unit: 'rolo 100 m', price: 199.9, stock: 140 },
  { sku: 'CAB-FLEX-2.5-VD', name: 'Cabo flexível 2,5 mm² 750 V verde', unit: 'rolo 100 m', price: 199.9, stock: 62 },
  { sku: 'CAB-FLEX-2.5-PT', name: 'Cabo flexível 2,5 mm² 750 V preto', unit: 'rolo 100 m', price: 199.9, stock: 95 },
  { sku: 'CAB-FLEX-4-PT', name: 'Cabo flexível 4 mm² 750 V preto', unit: 'rolo 100 m', price: 319.0, stock: 48 },
  { sku: 'CAB-FLEX-6-PT', name: 'Cabo flexível 6 mm² 750 V preto', unit: 'rolo 100 m', price: 469.0, stock: 30 },
  { sku: 'CAB-FLEX-10-PT', name: 'Cabo flexível 10 mm² 750 V preto', unit: 'rolo 100 m', price: 789.0, stock: 12 },
  { sku: 'CAB-PP-3X2.5', name: 'Cabo PP 3 x 2,5 mm² 500 V', unit: 'metro', price: 9.8, stock: 1800 },
  { sku: 'DJ-MONO-10', name: 'Disjuntor monopolar DIN curva C 10 A', unit: 'peça', price: 14.5, stock: 320 },
  { sku: 'DJ-MONO-20', name: 'Disjuntor monopolar DIN curva C 20 A', unit: 'peça', price: 14.5, stock: 410 },
  { sku: 'DJ-MONO-32', name: 'Disjuntor monopolar DIN curva C 32 A', unit: 'peça', price: 16.9, stock: 260 },
  { sku: 'DJ-BI-40', name: 'Disjuntor bipolar DIN curva C 40 A', unit: 'peça', price: 58.0, stock: 90 },
  { sku: 'DJ-TRI-63', name: 'Disjuntor tripolar DIN curva C 63 A', unit: 'peça', price: 129.0, stock: 25 },
  { sku: 'DR-40-30', name: 'Interruptor diferencial residual (DR) bipolar 40 A 30 mA', unit: 'peça', price: 142.0, stock: 38 },
  { sku: 'DR-63-30', name: 'Interruptor diferencial residual (DR) tetrapolar 63 A 30 mA', unit: 'peça', price: 289.0, stock: 9 },
  { sku: 'DPS-275-20', name: 'Dispositivo de proteção contra surtos (DPS) 275 V 20 kA', unit: 'peça', price: 49.9, stock: 150 },
  { sku: 'QD-12', name: 'Quadro de distribuição de embutir 12 disjuntores', unit: 'peça', price: 89.0, stock: 44 },
  { sku: 'QD-24', name: 'Quadro de distribuição de embutir 24 disjuntores', unit: 'peça', price: 169.0, stock: 6 },
  { sku: 'CT-25-220', name: 'Contator tripolar 25 A bobina 220 V', unit: 'peça', price: 118.0, stock: 3 },
  { sku: 'ELD-CORR-3/4', name: 'Eletroduto corrugado amarelo 3/4"', unit: 'rolo 50 m', price: 54.0, stock: 70 },
  { sku: 'ELD-CORR-1', name: 'Eletroduto corrugado amarelo 1"', unit: 'rolo 50 m', price: 79.0, stock: 0 },
  { sku: 'CX-4X2', name: 'Caixa de luz 4 x 2 de embutir', unit: 'peça', price: 1.9, stock: 2400 },
  { sku: 'TOM-10-BR', name: 'Tomada 2P+T 10 A branca com placa', unit: 'peça', price: 11.9, stock: 600 },
  { sku: 'TOM-20-BR', name: 'Tomada 2P+T 20 A branca com placa', unit: 'peça', price: 13.9, stock: 380 },
  { sku: 'INT-SIMP-BR', name: 'Interruptor simples branco com placa', unit: 'peça', price: 9.9, stock: 520 },
  { sku: 'LUM-PAINEL-18', name: 'Painel LED de embutir 18 W 6500 K', unit: 'peça', price: 32.0, stock: 210 },
  { sku: 'LUM-PAINEL-24', name: 'Painel LED de embutir 24 W 6500 K', unit: 'peça', price: 41.0, stock: 180 },
  { sku: 'REF-LED-100', name: 'Refletor LED 100 W 6500 K IP66', unit: 'peça', price: 89.0, stock: 22 },
  { sku: 'FITA-ISOL-20', name: 'Fita isolante 19 mm x 20 m', unit: 'peça', price: 6.5, stock: 900 },
  { sku: 'HASTE-ATER-2.4', name: 'Haste de aterramento cobreada 5/8" x 2,4 m', unit: 'peça', price: 64.0, stock: 40 },
];

export type Receivable = { invoice: string; amount: number; due: string; status: 'open' | 'overdue' | 'paid' };
export type Order = { number: string; date: string; status: string; total: number; summary: string };

export type Customer = {
  id: string;
  name: string;
  cnpj: string;
  segment: 'construtora' | 'lojista' | 'indústria' | 'instalador' | 'condomínio';
  tier: 'A' | 'B' | 'C';
  city: string;
  contacts: { name: string; role: string; email?: string; phone?: string }[];
  paymentTerms: string;
  monthlyAverage: number;
  receivables: Receivable[];
  recentOrders: Order[];
};

export const CUSTOMERS: Customer[] = [
  {
    id: 'C001',
    name: 'Construtora Vale Verde Ltda',
    cnpj: '41.208.375/0001-62',
    segment: 'construtora',
    tier: 'A',
    city: 'Campinas',
    contacts: [
      { name: 'Renata Albuquerque', role: 'Compras', email: 'renata.compras@valeverde-construtora.com.br', phone: '(19) 99812-4410' },
      { name: 'Marcos Tadeu', role: 'Engenheiro de obra', email: 'marcos.tadeu@valeverde-construtora.com.br' },
    ],
    paymentTerms: '28 dias',
    monthlyAverage: 38000,
    receivables: [{ invoice: 'NF 88412', amount: 18430.0, due: '2026-12-22', status: 'open' }],
    recentOrders: [
      { number: 'PV-24871', date: '2026-12-10', status: 'entregue', total: 18430.0, summary: 'Cabos, disjuntores e quadros para a obra Residencial Ipês' },
      { number: 'PV-24903', date: '2026-12-15', status: 'em separação, entrega prevista 19/12', total: 9870.0, summary: 'Eletrodutos, caixas 4x2 e tomadas' },
    ],
  },
  {
    id: 'C002',
    name: 'Alicerce Engenharia e Obras Ltda',
    cnpj: '27.553.901/0001-08',
    segment: 'construtora',
    tier: 'A',
    city: 'Valinhos',
    contacts: [{ name: 'Fábio Nunes', role: 'Suprimentos', email: 'fabio@alicerceeng.com.br', phone: '(19) 98144-2207' }],
    paymentTerms: '28 dias',
    monthlyAverage: 31000,
    receivables: [{ invoice: 'NF 88230', amount: 12760.0, due: '2027-01-09', status: 'open' }],
    recentOrders: [
      { number: 'PV-24890', date: '2026-12-11', status: 'entregue em 16/12 (NF 88230)', total: 12760.0, summary: '24 painéis LED 24 W, cabos 4 mm² e disjuntores' },
    ],
  },
  {
    id: 'C003',
    name: 'Pedra Forte Construções Ltda',
    cnpj: '33.716.420/0001-91',
    segment: 'construtora',
    tier: 'B',
    city: 'Sumaré',
    contacts: [
      { name: 'Lucas Pedroso', role: 'Compras', email: 'compras@pedraforte.com.br', phone: '(19) 99721-0388' },
      { name: 'Silvia Rocha', role: 'Financeiro', email: 'financeiro@pedraforte.com.br' },
    ],
    paymentTerms: '28 dias',
    monthlyAverage: 14000,
    receivables: [{ invoice: 'NF 87650', amount: 6212.4, due: '2026-11-28', status: 'overdue' }],
    recentOrders: [
      { number: 'PV-24877', date: '2026-12-12', status: 'retido pelo financeiro (título vencido NF 87650)', total: 8340.0, summary: 'Cabos 2,5 e 6 mm², quadros de 12 posições' },
    ],
  },
  {
    id: 'C004',
    name: 'MRZ Incorporadora S.A.',
    cnpj: '12.904.633/0001-45',
    segment: 'construtora',
    tier: 'A',
    city: 'Campinas',
    contacts: [{ name: 'Patrícia Moreira', role: 'Suprimentos', email: 'suprimentos@mrz-incorporadora.com.br', phone: '(19) 3251-7700' }],
    paymentTerms: '35 dias',
    monthlyAverage: 52000,
    receivables: [],
    recentOrders: [{ number: 'PV-24702', date: '2026-11-18', status: 'entregue', total: 41200.0, summary: 'Material elétrico da torre B do Residencial Bosque' }],
  },
  {
    id: 'C005',
    name: 'Casa do Eletricista Sousas Ltda',
    cnpj: '08.331.572/0001-30',
    segment: 'lojista',
    tier: 'B',
    city: 'Campinas (Sousas)',
    contacts: [{ name: 'Valdir', role: 'Proprietário', phone: '(19) 99654-1123' }],
    paymentTerms: '21 dias',
    monthlyAverage: 9500,
    receivables: [{ invoice: 'NF 88301', amount: 2310.5, due: '2027-01-02', status: 'open' }],
    recentOrders: [{ number: 'PV-24885', date: '2026-12-11', status: 'entregue', total: 2310.5, summary: 'Reposição de disjuntores 32 A, cabos e tomadas' }],
  },
  {
    id: 'C006',
    name: 'Elétrica Ponto Certo Comércio Ltda ME',
    cnpj: '19.645.208/0001-77',
    segment: 'lojista',
    tier: 'C',
    city: 'Valinhos',
    contacts: [{ name: 'Daniela', role: 'Financeiro', email: 'financeiro@pontocerto-eletrica.com.br', phone: '(19) 98877-3350' }],
    paymentTerms: '21 dias',
    monthlyAverage: 3800,
    receivables: [{ invoice: 'NF 88105', amount: 2840.9, due: '2026-12-16', status: 'overdue' }],
    recentOrders: [{ number: 'PV-24811', date: '2026-11-25', status: 'entregue', total: 2840.9, summary: 'Reposição de loja' }],
  },
  {
    id: 'C007',
    name: 'Depósito Santa Rita Materiais de Construção Ltda',
    cnpj: '22.187.649/0001-13',
    segment: 'lojista',
    tier: 'B',
    city: 'Hortolândia',
    contacts: [{ name: 'Gilberto', role: 'Comprador', email: 'gilberto@depsantarita.com.br', phone: '(19) 99340-8812' }],
    paymentTerms: '28 dias',
    monthlyAverage: 11000,
    receivables: [],
    recentOrders: [{ number: 'PV-24860', date: '2026-12-08', status: 'entregue', total: 4120.0, summary: 'Eletrodutos 3/4", fitas e caixas' }],
  },
  {
    id: 'C008',
    name: 'Metalúrgica Taquaral Ltda',
    cnpj: '05.762.318/0001-54',
    segment: 'indústria',
    tier: 'A',
    city: 'Campinas',
    contacts: [{ name: 'Sérgio Kato', role: 'Engenheiro de manutenção', email: 'manutencao@metaltaquaral.com.br', phone: '(19) 3242-5510' }],
    paymentTerms: '28 dias',
    monthlyAverage: 22000,
    receivables: [],
    recentOrders: [{ number: 'PV-24855', date: '2026-12-05', status: 'entregue', total: 7650.0, summary: 'DR 63 A, disjuntores tripolares e cabos 10 mm²' }],
  },
  {
    id: 'C009',
    name: 'Condomínio Residencial Parque das Flores',
    cnpj: '14.590.227/0001-86',
    segment: 'condomínio',
    tier: 'C',
    city: 'Campinas',
    contacts: [{ name: 'Cláudia', role: 'Síndica', phone: '(19) 99230-7781' }],
    paymentTerms: 'à vista',
    monthlyAverage: 400,
    receivables: [],
    recentOrders: [],
  },
  {
    id: 'C010',
    name: 'RJ Instalações Elétricas (Ricardo Jesus)',
    cnpj: '38.442.915/0001-20',
    segment: 'instalador',
    tier: 'C',
    city: 'Paulínia',
    contacts: [{ name: 'Ricardo Jesus', role: 'Eletricista', phone: '(19) 99107-6654' }],
    paymentTerms: 'à vista (Pix)',
    monthlyAverage: 1800,
    receivables: [],
    recentOrders: [{ number: 'PV-24910', date: '2026-12-17', status: 'aguardando confirmação do Pix', total: 1250.0, summary: 'Cabos, disjuntores e tomadas para obra residencial' }],
  },
];

export type Channel = 'whatsapp' | 'email' | 'form';

export const CHANNELS: Record<Channel, string> = { whatsapp: 'WhatsApp', email: 'E-mail', form: 'Formulário do site' };

export type InboundMessage = {
  id: string;
  channel: Channel;
  from: string;
  fromName: string;
  subject?: string;
  body: string;
  receivedAt: string;
};

export const MESSAGES: InboundMessage[] = [
  {
    id: 'M01',
    channel: 'whatsapp',
    from: '(19) 99654-1123',
    fromName: 'Valdir',
    body: 'bom dia mandaa pra mim 5 rolo cabo 2,5 azul 3 rolo 2,5 verde 10 disjuntor 20a e 1 cx de tomada 10a branca (aquela de 10 unid). pode ser segunda? valeu',
    receivedAt: '2026-12-18T07:42:00-03:00',
  },
  {
    id: 'M02',
    channel: 'email',
    from: 'suprimentos@mrz-incorporadora.com.br',
    fromName: 'Patrícia Moreira',
    subject: 'Cotação: Residencial Jardim Botânico, torre A',
    body: `Bom dia,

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
    receivedAt: '2026-12-18T08:05:00-03:00',
  },
  {
    id: 'M03',
    channel: 'email',
    from: 'compras@pedraforte.com.br',
    fromName: 'Lucas Pedroso',
    subject: 'URGENTE pedido PV-24877 não chegou',
    body: `Bom dia.

O pedido PV-24877 era para ter sido entregue na terça e até agora nada. Ninguém me liga, ninguém me dá posição. Tenho equipe parada na obra de Sumaré esperando cabo e quadro.

É a segunda vez este mês. Se não chegar hoje vou ter que comprar em outro lugar e rever o fornecedor.

Lucas Pedroso
Pedra Forte Construções`,
    receivedAt: '2026-12-18T08:11:00-03:00',
  },
  {
    id: 'M04',
    channel: 'whatsapp',
    from: '(19) 98877-3350',
    fromName: 'Daniela',
    body: 'Oi, tudo bem? Consegue me mandar a 2ª via do boleto da nota 88105? Perdi o e-mail 🙈',
    receivedAt: '2026-12-18T08:20:00-03:00',
  },
  {
    id: 'M05',
    channel: 'form',
    from: 'edson.eletrica@gmail.com',
    fromName: 'Edson Lima',
    subject: 'Dúvida sobre DR',
    body: 'Sou eletricista. O DR de 40 A de vocês serve para proteger um chuveiro de 7.500 W em 220 V? Ou preciso de um maior? Obrigado.',
    receivedAt: '2026-12-18T08:34:00-03:00',
  },
  {
    id: 'M06',
    channel: 'email',
    from: 'manutencao@metaltaquaral.com.br',
    fromName: 'Sérgio Kato',
    subject: 'DR desarmando no quadro da linha de solda',
    body: `Prezados,

O DR tetrapolar 63 A que compramos no início do mês (PV-24855) está desarmando várias vezes por dia no quadro da linha de solda, sem curto aparente. Já trocamos uma vez e continua.

Vocês têm alguma recomendação de produto mais adequado para carga com máquinas de solda, ou alguém do técnico pode nos orientar? Se for o caso, podem mandar alguém aqui?

Att.,
Sérgio Kato
Manutenção | Metalúrgica Taquaral`,
    receivedAt: '2026-12-18T08:47:00-03:00',
  },
  {
    id: 'M07',
    channel: 'email',
    from: 'fabio@alicerceeng.com.br',
    fromName: 'Fábio Nunes',
    subject: 'Material errado na NF 88230',
    body: `Olá,

Recebemos ontem o pedido PV-24890 (NF 88230), mas vieram 24 painéis LED de 18 W, e o pedido foi de 24 W. Os painéis estão lacrados aqui na obra.

Precisamos da troca até sexta que vem, porque o forro fecha dia 28.

Fábio Nunes
Alicerce Engenharia`,
    receivedAt: '2026-12-18T09:02:00-03:00',
  },
  {
    id: 'M08',
    channel: 'whatsapp',
    from: '(19) 99107-6654',
    fromName: 'Ricardo Jesus',
    body: 'opa, tem refletor led 100w? quanto ta? se fizer um preço bom levo 6',
    receivedAt: '2026-12-18T09:10:00-03:00',
  },
  {
    id: 'M09',
    channel: 'email',
    from: 'renata.compras@valeverde-construtora.com.br',
    fromName: 'Renata Albuquerque',
    subject: 'PV-24903: confirmação e inclusão de itens',
    body: `Oi, pessoal!

Podem confirmar se o PV-24903 sai mesmo amanhã (19/12)? E, se der tempo, incluam 4 quadros de distribuição de 24 disjuntores no mesmo pedido.

Obrigada!
Renata | Compras Vale Verde`,
    receivedAt: '2026-12-18T09:18:00-03:00',
  },
  {
    id: 'M10',
    channel: 'email',
    from: 'contato@growthleads-digital.com',
    fromName: 'Growth Leads Digital',
    subject: 'Sua empresa no topo do Google em 30 dias',
    body: 'Olá! Ajudamos distribuidoras como a sua a triplicar as vendas com SEO e tráfego pago. Podemos agendar 15 minutos esta semana? Responda SIM.',
    receivedAt: '2026-12-18T09:25:00-03:00',
  },
  {
    id: 'M11',
    channel: 'whatsapp',
    from: '(19) 99230-7781',
    fromName: 'Cláudia (síndica)',
    body: 'Bom dia! Aqui é a Cláudia, síndica do Parque das Flores. A iluminação da garagem queimou toda. Vocês fazem a instalação ou só vendem? Precisava resolver até o fim de semana.',
    receivedAt: '2026-12-18T09:31:00-03:00',
  },
  {
    id: 'M12',
    channel: 'email',
    from: 'gilberto@depsantarita.com.br',
    fromName: 'Gilberto',
    subject: 'Pedido de compra OC 5531',
    body: `Boa tarde,

Segue pedido de compra OC 5531:

50 fitas isolantes 20 m
300 caixas 4x2
20 rolos eletroduto corrugado 3/4
10 rolos eletroduto corrugado 1"
200 interruptores simples brancos

Entregar no depósito (av. Olívio Franceschini, 1200, Hortolândia), prazo de pagamento normal.

Gilberto
Depósito Santa Rita`,
    receivedAt: '2026-12-18T09:44:00-03:00',
  },
  {
    id: 'M13',
    channel: 'form',
    from: 'compras@solarisenergia.com.br',
    fromName: 'Juliana Prado (Solaris Energia)',
    subject: 'Cotação para usinas solares',
    body: 'Somos integradores de energia solar em Indaiatuba e queremos cotar com vocês: 30 rolos de cabo solar 6 mm² (vermelho e preto), 40 DPS 275 V e 20 string box. Vocês atendem Indaiatuba? CNPJ 45.871.230/0001-09.',
    receivedAt: '2026-12-18T09:58:00-03:00',
  },
  {
    id: 'M14',
    channel: 'email',
    from: 'financeiro@pedraforte.com.br',
    fromName: 'Silvia Rocha',
    subject: 'Cobrança indevida NF 87650',
    body: `Boa tarde,

Recebemos aviso de cobrança da NF 87650, mas o pagamento foi feito no dia 05/12 por TED. Segue o comprovante em anexo.

Por favor, regularizem no sistema e confirmem.

Silvia Rocha
Financeiro | Pedra Forte Construções`,
    receivedAt: '2026-12-18T10:06:00-03:00',
  },
  {
    id: 'M15',
    channel: 'whatsapp',
    from: '(19) 98102-3394',
    fromName: '+55 19 98102-3394',
    body: 'vcs abrem sabado?',
    receivedAt: '2026-12-18T10:12:00-03:00',
  },
  {
    id: 'M16',
    channel: 'email',
    from: 'suprimentos@mrz-incorporadora.com.br',
    fromName: 'Patrícia Moreira',
    subject: 'Ficha técnica do cabo 10 mm²',
    body: 'Oi, a fiscalização do Residencial Bosque pediu a ficha técnica e o certificado do Inmetro do cabo flexível 10 mm² que vocês entregaram em novembro (PV-24702). Conseguem me enviar hoje?',
    receivedAt: '2026-12-18T10:25:00-03:00',
  },
  {
    id: 'M17',
    channel: 'whatsapp',
    from: '(19) 99654-1123',
    fromName: 'Valdir',
    body: 'outra coisa, dos disjuntor 32a que veio semana passada 2 vieram com defeito, nao desarma de jeito nenhum. cliente meu reclamou. como faz?',
    receivedAt: '2026-12-18T10:31:00-03:00',
  },
  {
    id: 'M18',
    channel: 'email',
    from: 'adm@construtorabeirario.com.br',
    fromName: 'Rogério Antunes',
    subject: 'Abertura de cadastro',
    body: `Olá,

Somos a Construtora Beira-Rio, de Americana, com 3 obras em andamento na região. Gostaríamos de abrir cadastro com vocês e saber qual prazo de pagamento conseguem oferecer. Nosso volume mensal de material elétrico fica em torno de R$ 40 mil.

Rogério Antunes
Administrativo`,
    receivedAt: '2026-12-18T10:44:00-03:00',
  },
  {
    id: 'M19',
    channel: 'email',
    from: 'manutencao@metaltaquaral.com.br',
    fromName: 'Sérgio Kato',
    subject: 'URGENTE: 4 contatores 25 A',
    body: 'Precisamos de 4 contatores tripolares 25 A com bobina 220 V hoje ainda. Uma prensa está parada. Se tiverem, mandamos buscar. Sérgio.',
    receivedAt: '2026-12-18T10:52:00-03:00',
  },
  {
    id: 'M20',
    channel: 'whatsapp',
    from: '(19) 99107-6654',
    fromName: 'Ricardo Jesus',
    body: 'mandei o pix de 1.250 do pedido de ontem, confirma ai pra mim que eu passo pra buscar',
    receivedAt: '2026-12-18T11:03:00-03:00',
  },
  {
    id: 'M21',
    channel: 'email',
    from: 'marcos.tadeu@valeverde-construtora.com.br',
    fromName: 'Marcos Tadeu',
    subject: 'Entrega Residencial Ipês',
    body: 'Pessoal, só para registrar: a entrega do PV-24871 chegou certinha e o motorista ajudou a descarregar. Obrigado pela agilidade. Marcos.',
    receivedAt: '2026-12-18T11:15:00-03:00',
  },
  {
    id: 'M22',
    channel: 'form',
    from: 'ana.beatriz.souza@hotmail.com',
    fromName: 'Ana Beatriz Souza',
    subject: 'Troca de tomada',
    body: 'Comprei uma tomada de 20 A com vocês pelo meu eletricista e ficou sobrando. Posso trocar por uma de 10 A? Moro em Campinas.',
    receivedAt: '2026-12-18T11:22:00-03:00',
  },
  {
    id: 'M23',
    channel: 'email',
    from: 'fabio@alicerceeng.com.br',
    fromName: 'Fábio Nunes',
    subject: 'Re: Cotação COT-1187',
    body: 'Sobre a COT-1187: conseguem melhorar o preço do cabo 4 mm²? Recebi proposta 8% menor de outro distribuidor. Se chegarem perto, fecho hoje os 40 rolos.',
    receivedAt: '2026-12-18T11:36:00-03:00',
  },
  {
    id: 'M24',
    channel: 'whatsapp',
    from: '(19) 99340-8812',
    fromName: 'Gilberto',
    body: '[áudio transcrito] Ô pessoal, é o Gilberto do Santa Rita. Chegou aquele eletroduto de uma polegada? Tenho cliente esperando desde semana passada, me dá uma posição aí.',
    receivedAt: '2026-12-18T11:48:00-03:00',
  },
];
