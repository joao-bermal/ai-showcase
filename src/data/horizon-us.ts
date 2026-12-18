// Horizon Ridge Electric Supply: the American company used by the English version of the
// showcase. It mirrors the Brazilian Horizonte scenario by scenario (same customer and message
// IDs) with US products, tax IDs (EIN), terms and payment methods. Everything is invented;
// phone numbers use the 555-01xx range reserved for fiction.

import type { Company } from './company';

export const HORIZON: Company = {
  name: 'Horizon Ridge Electric Supply',
  city: 'Columbus, OH',
  employees: 80,
  description: 'An electrical supply distributor serving general contractors, retailers, manufacturers and electrical contractors in Columbus and Central Ohio.',
  currency: 'USD',
  taxIdLabel: 'EIN',
  channels: { whatsapp: 'Text message', email: 'Email', form: 'Website form' },
  segments: { builder: 'general contractor', retailer: 'retailer', industry: 'manufacturer', installer: 'electrical contractor', condo: 'HOA / property manager' },
  policies: `- Hours: Monday to Friday, 7 am to 5 pm; Saturday, 8 am to noon (will-call counter only).
- Trade accounts only: we sell to contractors, businesses and licensed electricians. No retail sales to homeowners.
- Our trucks deliver in Central Ohio (Columbus, Dublin, Hilliard, Grove City, Westerville, Delaware) within 2 business days for stocked items. Minimum order for free delivery: $250.
- Accounts more than 10 days past due go on credit hold; held orders ship once the balance is paid.
- Our mistake (wrong item or quantity): we pick up and replace at no charge within 2 business days.
- Change of mind: returns within 30 days with the invoice, unused and in the original packaging, with a 15% restocking fee. Special-order items are non-returnable.
- Defective product: manufacturer warranty; we collect it for inspection and replace it within 5 business days once confirmed.
- Invoice copies, statements and payments: accounts receivable at ar@horizonridge-electric.com. We accept ACH, check and credit card (3% card fee). Past-due balances accrue 1.5% per month.
- New trade account: credit application, W-9 with EIN and two trade references; terms set by our credit team after review (usually Net 30). Retailers buying for resale send an Ohio sales tax exemption certificate.
- We do not install or make job site visits; we refer partner electrical contractors. Technical product questions go to technical support.
- Quotes above $20,000 need pricing approved by the sales manager.`,
  voice: 'Friendly, direct and practical. Short sentences, no jargon, never promising what depends on another team. Sign-off: "The Horizon Ridge team".',
  catalog: [
    { sku: 'THHN-12-BLK', name: 'THHN wire 12 AWG stranded, black', unit: '500 ft spool', price: 89, stock: 120 },
    { sku: 'THHN-12-WHT', name: 'THHN wire 12 AWG stranded, white', unit: '500 ft spool', price: 89, stock: 80 },
    { sku: 'THHN-12-GRN', name: 'THHN wire 12 AWG stranded, green', unit: '500 ft spool', price: 89, stock: 60 },
    { sku: 'THHN-10-BLK', name: 'THHN wire 10 AWG stranded, black', unit: '500 ft spool', price: 139, stock: 48 },
    { sku: 'THHN-8-BLK', name: 'THHN wire 8 AWG stranded, black', unit: '500 ft spool', price: 245, stock: 30 },
    { sku: 'THHN-6-BLK', name: 'THHN wire 6 AWG stranded, black', unit: '500 ft spool', price: 389, stock: 12 },
    { sku: 'NMB-12-2', name: 'NM-B cable 12/2 with ground', unit: '250 ft coil', price: 119, stock: 140 },
    { sku: 'NMB-14-2', name: 'NM-B cable 14/2 with ground', unit: '250 ft coil', price: 79, stock: 95 },
    { sku: 'SOOW-12-3', name: 'SOOW portable cord 12/3', unit: 'foot', price: 1.45, stock: 1800 },
    { sku: 'BRK-1P-15', name: 'Plug-on breaker, single-pole 15 A', unit: 'each', price: 7.5, stock: 320 },
    { sku: 'BRK-1P-20', name: 'Plug-on breaker, single-pole 20 A', unit: 'each', price: 7.5, stock: 410 },
    { sku: 'BRK-2P-30', name: 'Plug-on breaker, two-pole 30 A', unit: 'each', price: 16.9, stock: 90 },
    { sku: 'BRK-2P-40', name: 'Plug-on breaker, two-pole 40 A', unit: 'each', price: 18.9, stock: 70 },
    { sku: 'BRK-3P-60', name: 'Bolt-on breaker, three-pole 60 A', unit: 'each', price: 129, stock: 25 },
    { sku: 'GFCI-BRK-1P-20', name: 'GFCI breaker, single-pole 20 A', unit: 'each', price: 49, stock: 38 },
    { sku: 'GFPE-3P-60', name: 'Equipment ground-fault (GFPE) breaker, three-pole 60 A, 30 mA', unit: 'each', price: 389, stock: 9 },
    { sku: 'SPD-T2-240', name: 'Type 2 surge protective device, 120/240 V', unit: 'each', price: 49.9, stock: 150 },
    { sku: 'LC-100-20', name: 'Load center, 100 A main breaker, 20 spaces', unit: 'each', price: 119, stock: 44 },
    { sku: 'LC-200-40', name: 'Load center, 200 A main breaker, 40 spaces', unit: 'each', price: 239, stock: 6 },
    { sku: 'CT-30-120', name: 'Contactor, three-pole 30 A, 120 V coil', unit: 'each', price: 74, stock: 3 },
    { sku: 'ENT-3/4', name: 'ENT flexible nonmetallic tubing 3/4 in, blue', unit: '100 ft coil', price: 59, stock: 70 },
    { sku: 'ENT-1', name: 'ENT flexible nonmetallic tubing 1 in, blue', unit: '100 ft coil', price: 84, stock: 0 },
    { sku: 'BOX-1G-NW', name: 'Single-gang new-work PVC box', unit: 'each', price: 0.89, stock: 2400 },
    { sku: 'REC-15-TR-W', name: 'Duplex receptacle 15 A tamper-resistant, white', unit: 'each', price: 1.89, stock: 600 },
    { sku: 'REC-20-TR-W', name: 'Duplex receptacle 20 A tamper-resistant, white', unit: 'each', price: 2.89, stock: 380 },
    { sku: 'SW-1P-W', name: 'Single-pole toggle switch, white', unit: 'each', price: 1.49, stock: 520 },
    { sku: 'LED-2X2-30', name: 'LED flat panel 2 x 2 ft, 30 W, 4000 K', unit: 'each', price: 39, stock: 210 },
    { sku: 'LED-2X4-50', name: 'LED flat panel 2 x 4 ft, 50 W, 4000 K', unit: 'each', price: 59, stock: 180 },
    { sku: 'FLD-LED-100', name: 'LED flood light 100 W, 5000 K, wet location', unit: 'each', price: 69, stock: 22 },
    { sku: 'TAPE-VNL-66', name: 'Vinyl electrical tape 3/4 in x 66 ft', unit: 'roll', price: 2.49, stock: 900 },
  ],
  customers: [
    {
      id: 'C001',
      name: 'Greenfield Builders LLC',
      taxId: '31-4820576',
      segment: 'builder',
      tier: 'A',
      city: 'Columbus',
      contacts: [
        { name: 'Rachel Albright', role: 'Purchasing', email: 'rachel.albright@greenfield-builders.com', phone: '(614) 555-0142' },
        { name: 'Mark Tadeo', role: 'Site superintendent', email: 'mark.tadeo@greenfield-builders.com' },
      ],
      paymentTerms: 'Net 30',
      monthlyAverage: 42000,
      receivables: [{ invoice: 'INV-58412', amount: 18430, due: '2027-01-09', status: 'open' }],
      recentOrders: [
        { number: 'SO-24871', date: '2026-12-10', status: 'delivered', total: 18430, summary: 'Wire, breakers and load centers for the Maple Grove Townhomes site' },
        { number: 'SO-24903', date: '2026-12-15', status: 'being picked, delivery planned for Dec 19', total: 9870, summary: 'ENT, boxes and receptacles' },
      ],
    },
    {
      id: 'C002',
      name: 'Keystone Construction Group Inc.',
      taxId: '27-5539018',
      segment: 'builder',
      tier: 'A',
      city: 'Dublin',
      contacts: [{ name: 'Frank Nolan', role: 'Procurement', email: 'frank@keystonecg.com', phone: '(614) 555-0177' }],
      paymentTerms: 'Net 30',
      monthlyAverage: 33000,
      receivables: [{ invoice: 'INV-58230', amount: 12760, due: '2027-01-15', status: 'open' }],
      recentOrders: [
        { number: 'SO-24890', date: '2026-12-11', status: 'delivered on Dec 16 (INV-58230)', total: 12760, summary: '24 LED flat panels 2 x 4 ft, 10 AWG wire and breakers' },
      ],
    },
    {
      id: 'C003',
      name: 'Stonebridge Contractors LLC',
      taxId: '33-7164209',
      segment: 'builder',
      tier: 'B',
      city: 'Grove City',
      contacts: [
        { name: 'Luke Peterson', role: 'Purchasing', email: 'purchasing@stonebridgecontractors.com', phone: '(614) 555-0119' },
        { name: 'Sylvia Ross', role: 'Accounts payable', email: 'ap@stonebridgecontractors.com' },
      ],
      paymentTerms: 'Net 30',
      monthlyAverage: 14000,
      receivables: [{ invoice: 'INV-57650', amount: 6212.4, due: '2026-11-28', status: 'overdue' }],
      recentOrders: [
        { number: 'SO-24877', date: '2026-12-12', status: 'on credit hold (invoice INV-57650 past due)', total: 8340, summary: '12 and 8 AWG THHN wire, 100 A load centers' },
      ],
    },
    {
      id: 'C004',
      name: 'Meridian Development Group',
      taxId: '82-1047735',
      segment: 'builder',
      tier: 'A',
      city: 'Columbus',
      contacts: [{ name: 'Patricia Moore', role: 'Procurement', email: 'procurement@meridian-dg.com', phone: '(614) 555-0100' }],
      paymentTerms: 'Net 45',
      monthlyAverage: 56000,
      receivables: [],
      recentOrders: [{ number: 'SO-24702', date: '2026-11-18', status: 'delivered', total: 41200, summary: 'Electrical package for building B at Oakwood Commons' }],
    },
    {
      id: 'C005',
      name: 'Hilltop Hardware & Electric',
      taxId: '20-6618342',
      segment: 'retailer',
      tier: 'B',
      city: 'Hilliard',
      contacts: [{ name: 'Walt', role: 'Owner', phone: '(614) 555-0163' }],
      paymentTerms: 'Net 30',
      monthlyAverage: 9500,
      receivables: [{ invoice: 'INV-58301', amount: 2310.5, due: '2027-01-10', status: 'open' }],
      recentOrders: [{ number: 'SO-24885', date: '2026-12-11', status: 'delivered', total: 2310.5, summary: 'Restock of 20 A breakers, wire and receptacles' }],
    },
    {
      id: 'C006',
      name: 'Pointe Lighting & Electric',
      taxId: '46-2093871',
      segment: 'retailer',
      tier: 'C',
      city: 'Westerville',
      contacts: [{ name: 'Danielle', role: 'Bookkeeper', email: 'books@pointelighting.com', phone: '(614) 555-0185' }],
      paymentTerms: 'Net 15',
      monthlyAverage: 3800,
      receivables: [{ invoice: 'INV-58105', amount: 2840.9, due: '2026-12-10', status: 'overdue' }],
      recentOrders: [{ number: 'SO-24811', date: '2026-11-25', status: 'delivered', total: 2840.9, summary: 'Store restock' }],
    },
    {
      id: 'C007',
      name: 'Rivera Building Supply',
      taxId: '61-3307745',
      segment: 'retailer',
      tier: 'B',
      city: 'Grove City',
      contacts: [{ name: 'Gilbert', role: 'Buyer', email: 'gilbert@riverabuildingsupply.com', phone: '(614) 555-0131' }],
      paymentTerms: 'Net 30',
      monthlyAverage: 11000,
      receivables: [],
      recentOrders: [{ number: 'SO-24860', date: '2026-12-08', status: 'delivered', total: 4120, summary: '3/4 in ENT, tape and boxes' }],
    },
    {
      id: 'C008',
      name: 'Taylor Metal Fabrication Inc.',
      taxId: '34-5528106',
      segment: 'industry',
      tier: 'A',
      city: 'Columbus',
      contacts: [{ name: 'Steve Kato', role: 'Maintenance engineer', email: 'maintenance@taylormetalfab.com', phone: '(614) 555-0158' }],
      paymentTerms: 'Net 30',
      monthlyAverage: 22000,
      receivables: [],
      recentOrders: [{ number: 'SO-24855', date: '2026-12-05', status: 'delivered', total: 7650, summary: '60 A GFPE breakers, three-pole breakers and 6 AWG wire' }],
    },
    {
      id: 'C009',
      name: 'Willow Creek Homeowners Association',
      taxId: '31-1774520',
      segment: 'condo',
      tier: 'C',
      city: 'Westerville',
      contacts: [{ name: 'Claudia', role: 'Property manager', phone: '(614) 555-0124' }],
      paymentTerms: 'paid at order (credit card)',
      monthlyAverage: 400,
      receivables: [],
      recentOrders: [],
    },
    {
      id: 'C010',
      name: 'RJ Electric (Ricky James)',
      taxId: '88-2196034',
      segment: 'installer',
      tier: 'C',
      city: 'Delaware',
      contacts: [{ name: 'Ricky James', role: 'Electrician', phone: '(614) 555-0196' }],
      paymentTerms: 'paid at order (card or Zelle)',
      monthlyAverage: 1800,
      receivables: [],
      recentOrders: [{ number: 'SO-24910', date: '2026-12-17', status: 'waiting for payment confirmation', total: 1250, summary: 'Wire, breakers and receptacles for a home job' }],
    },
  ],
  messages: [
    {
      id: 'M01',
      channel: 'whatsapp',
      from: '(614) 555-0163',
      fromName: 'Walt',
      body: 'mornin sned me 5 spool 12 blk thhn 3 spool 12 white 10 single pole 20s and 1 box of 15 amp receptacles white (the 10 pack). monday ok? thx',
      receivedAt: '2026-12-18T07:42:00-05:00',
    },
    {
      id: 'M02',
      channel: 'email',
      from: 'procurement@meridian-dg.com',
      fromName: 'Patricia Moore',
      subject: 'Quote request: Oakwood Commons, building A',
      body: `Good morning,

We are starting the electrical work on building A at Oakwood Commons (400 Poplar Ridge Dr, Columbus) and need a quote for the items below, with staggered deliveries starting Jan 11:

- 60 spools of 12 AWG THHN (20 black, 20 white, 20 green)
- 40 coils of 14/2 NM-B
- 25 spools of 8 AWG THHN black
- 10 spools of 6 AWG THHN black
- 48 load centers, 200 A, 40 spaces
- 600 single-pole 20 A breakers
- 96 single-pole 20 A GFCI breakers
- 96 Type 2 surge protective devices
- 3,000 single-gang boxes
- 120 coils of 3/4 in ENT
- 1,500 tamper-resistant 15 A receptacles, white
- 40 LED emergency lights

We need the proposal by Tuesday (Dec 22) to close with our directors. Usual terms (Net 45).

Thank you,
Patricia Moore
Procurement | Meridian Development Group`,
      receivedAt: '2026-12-18T08:05:00-05:00',
    },
    {
      id: 'M03',
      channel: 'email',
      from: 'purchasing@stonebridgecontractors.com',
      fromName: 'Luke Peterson',
      subject: 'URGENT order SO-24877 never showed up',
      body: `Morning.

Order SO-24877 was supposed to be delivered Tuesday and there is still nothing. Nobody calls me, nobody gives me an update. I have a crew standing around at the Grove City site waiting for wire and panels.

This is the second time this month. If it doesn't get here today I'm buying somewhere else and rethinking our supplier.

Luke Peterson
Stonebridge Contractors`,
      receivedAt: '2026-12-18T08:11:00-05:00',
    },
    {
      id: 'M04',
      channel: 'whatsapp',
      from: '(614) 555-0185',
      fromName: 'Danielle',
      body: 'Hi there! Could you resend invoice 58105? I lost the email 🙈',
      receivedAt: '2026-12-18T08:20:00-05:00',
    },
    {
      id: 'M05',
      channel: 'form',
      from: 'ed.lindqvist.electric@gmail.com',
      fromName: 'Ed Lindqvist',
      subject: 'GFCI breaker question',
      body: "I'm an electrician. Will your 20 A GFCI breaker work for a 7,500 W, 240 V tankless water heater? Or do I need something bigger? Thanks.",
      receivedAt: '2026-12-18T08:34:00-05:00',
    },
    {
      id: 'M06',
      channel: 'email',
      from: 'maintenance@taylormetalfab.com',
      fromName: 'Steve Kato',
      subject: 'GFPE breaker tripping on the welding line panel',
      body: `Hello,

The three-pole 60 A GFPE breaker we bought earlier this month (SO-24855) keeps tripping several times a day on the welding line panel, with no obvious fault. We already swapped it once and it keeps happening.

Do you have a product better suited to a panel feeding welders, or can someone from your technical team advise us? If needed, can you send someone out?

Regards,
Steve Kato
Maintenance | Taylor Metal Fabrication`,
      receivedAt: '2026-12-18T08:47:00-05:00',
    },
    {
      id: 'M07',
      channel: 'email',
      from: 'frank@keystonecg.com',
      fromName: 'Frank Nolan',
      subject: 'Wrong panels on INV-58230',
      body: `Hi,

We received order SO-24890 (INV-58230) yesterday, but you sent 24 LED flat panels in 2 x 2 ft, and we ordered 2 x 4 ft. The panels are still sealed here on site.

We need the exchange by next Friday, because the ceiling grid closes on the 28th.

Frank Nolan
Keystone Construction Group`,
      receivedAt: '2026-12-18T09:02:00-05:00',
    },
    {
      id: 'M08',
      channel: 'whatsapp',
      from: '(614) 555-0196',
      fromName: 'Ricky James',
      body: 'hey u got 100w led floods? how much? if the price is right ill take 6',
      receivedAt: '2026-12-18T09:10:00-05:00',
    },
    {
      id: 'M09',
      channel: 'email',
      from: 'rachel.albright@greenfield-builders.com',
      fromName: 'Rachel Albright',
      subject: 'SO-24903: confirmation and added items',
      body: `Hi team!

Can you confirm SO-24903 is still going out tomorrow (Dec 19)? And if there's time, please add 4 load centers, 200 A with 40 spaces, to the same order.

Thanks!
Rachel | Purchasing, Greenfield Builders`,
      receivedAt: '2026-12-18T09:18:00-05:00',
    },
    {
      id: 'M10',
      channel: 'email',
      from: 'hello@growthleads-digital.com',
      fromName: 'Growth Leads Digital',
      subject: 'Your company at the top of Google in 30 days',
      body: 'Hi! We help distributors like yours triple sales with SEO and paid ads. Can we book 15 minutes this week? Reply YES.',
      receivedAt: '2026-12-18T09:25:00-05:00',
    },
    {
      id: 'M11',
      channel: 'whatsapp',
      from: '(614) 555-0124',
      fromName: 'Claudia (property manager)',
      body: "Good morning! This is Claudia, property manager at Willow Creek. All the parking garage lights are out. Do you do installation or just sell? I need this fixed by the weekend.",
      receivedAt: '2026-12-18T09:31:00-05:00',
    },
    {
      id: 'M12',
      channel: 'email',
      from: 'gilbert@riverabuildingsupply.com',
      fromName: 'Gilbert',
      subject: 'Purchase order PO 5531',
      body: `Good afternoon,

Here is purchase order PO 5531:

50 rolls electrical tape
300 single-gang boxes
20 coils ENT 3/4
10 coils ENT 1"
200 single-pole switches white

Deliver to our warehouse (1200 Southwest Blvd, Grove City), usual terms.

Gilbert
Rivera Building Supply`,
      receivedAt: '2026-12-18T09:44:00-05:00',
    },
    {
      id: 'M13',
      channel: 'form',
      from: 'purchasing@solarisenergy-oh.com',
      fromName: 'Julia Price (Solaris Energy)',
      subject: 'Quote for solar projects',
      body: "We're solar installers based in Marysville and would like a quote: 30 spools of 10 AWG PV wire (red and black), 40 surge protective devices and 20 combiner boxes. Do you deliver to Marysville? EIN 45-8712309.",
      receivedAt: '2026-12-18T09:58:00-05:00',
    },
    {
      id: 'M14',
      channel: 'email',
      from: 'ap@stonebridgecontractors.com',
      fromName: 'Sylvia Ross',
      subject: 'Collection notice for INV-57650 sent in error',
      body: `Good afternoon,

We received a collection notice for INV-57650, but we paid it on Dec 5 by ACH. The remittance is attached.

Please update your system and confirm.

Sylvia Ross
Accounts Payable | Stonebridge Contractors`,
      receivedAt: '2026-12-18T10:06:00-05:00',
    },
    {
      id: 'M15',
      channel: 'whatsapp',
      from: '(380) 555-0102',
      fromName: '+1 380 555 0102',
      body: 'u guys open saturday?',
      receivedAt: '2026-12-18T10:12:00-05:00',
    },
    {
      id: 'M16',
      channel: 'email',
      from: 'procurement@meridian-dg.com',
      fromName: 'Patricia Moore',
      subject: 'Spec sheet for the 6 AWG wire',
      body: 'Hi, the inspector at Oakwood Commons building B asked for the spec sheet and the UL listing for the 6 AWG THHN you delivered in November (SO-24702). Can you send them today?',
      receivedAt: '2026-12-18T10:25:00-05:00',
    },
    {
      id: 'M17',
      channel: 'whatsapp',
      from: '(614) 555-0163',
      fromName: 'Walt',
      body: 'another thing, 2 of the 20 amp breakers that came last week are bad, wont trip at all. my customer complained. what do i do?',
      receivedAt: '2026-12-18T10:31:00-05:00',
    },
    {
      id: 'M18',
      channel: 'email',
      from: 'admin@riverbend-builders.com',
      fromName: 'Roger Anthony',
      subject: 'Opening a trade account',
      body: `Hello,

We are Riverbend Builders, from Newark, Ohio, with 3 active jobs in the area. We would like to open a trade account with you and find out what payment terms you can offer. Our monthly spend on electrical materials is around $40,000.

Roger Anthony
Office Manager`,
      receivedAt: '2026-12-18T10:44:00-05:00',
    },
    {
      id: 'M19',
      channel: 'email',
      from: 'maintenance@taylormetalfab.com',
      fromName: 'Steve Kato',
      subject: 'URGENT: 4 contactors 30 A',
      body: 'We need 4 three-pole 30 A contactors with a 120 V coil today. A press is down. If you have them, we will send someone to pick up. Steve.',
      receivedAt: '2026-12-18T10:52:00-05:00',
    },
    {
      id: 'M20',
      channel: 'whatsapp',
      from: '(614) 555-0196',
      fromName: 'Ricky James',
      body: 'sent the 1,250 by zelle for yesterdays order, confirm and ill swing by to pick it up',
      receivedAt: '2026-12-18T11:03:00-05:00',
    },
    {
      id: 'M21',
      channel: 'email',
      from: 'mark.tadeo@greenfield-builders.com',
      fromName: 'Mark Tadeo',
      subject: 'Maple Grove delivery',
      body: 'Team, just for the record: the SO-24871 delivery arrived complete and the driver helped us unload. Thanks for the quick turnaround. Mark.',
      receivedAt: '2026-12-18T11:15:00-05:00',
    },
    {
      id: 'M22',
      channel: 'form',
      from: 'annabeth.sousa@outlook.com',
      fromName: 'Annabeth Sousa',
      subject: 'Exchange a receptacle',
      body: 'My electrician bought a 20 A receptacle from you and I have one left over. Can I exchange it for a 15 A one? I live in Columbus.',
      receivedAt: '2026-12-18T11:22:00-05:00',
    },
    {
      id: 'M23',
      channel: 'email',
      from: 'frank@keystonecg.com',
      fromName: 'Frank Nolan',
      subject: 'Re: Quote Q-1187',
      body: 'About Q-1187: can you do better on the 10 AWG THHN? I got an offer 8% lower from another distributor. If you get close, I will close the 40 spools today.',
      receivedAt: '2026-12-18T11:36:00-05:00',
    },
    {
      id: 'M24',
      channel: 'whatsapp',
      from: '(614) 555-0131',
      fromName: 'Gilbert',
      body: "[voice message transcribed] Hey guys, it's Gilbert from Rivera. Did that 1 inch ENT come in? I've had a customer waiting since last week, give me an update.",
      receivedAt: '2026-12-18T11:48:00-05:00',
    },
  ],
};
