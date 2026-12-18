// The fictional company behind every demo. Each language has its own company, so the story
// fits the viewer: Portuguese shows a Brazilian distributor (CNPJ, boletos, Pix, R$) and
// English shows an American one (EIN, net terms, ACH, US$). Both run the same scenarios with
// the same customer and message IDs, so the demos stay parallel. Everything is invented.

import type { L, Lang } from '@/lib/i18n-core';

import { HORIZON } from './horizon-us';
import { HORIZONTE } from './horizonte';

export type DepartmentId = 'sales' | 'quotes' | 'finance' | 'logistics' | 'technical' | 'after_sales';

export const DEPARTMENTS: Record<DepartmentId, L> = {
  sales: { pt: 'Vendas', en: 'Sales' },
  quotes: { pt: 'Orçamentos', en: 'Quotes' },
  finance: { pt: 'Financeiro', en: 'Finance' },
  logistics: { pt: 'Logística', en: 'Logistics' },
  technical: { pt: 'Suporte técnico', en: 'Technical support' },
  after_sales: { pt: 'Pós-venda', en: 'After-sales' },
};

export type Channel = 'whatsapp' | 'email' | 'form';
export type SegmentId = 'builder' | 'retailer' | 'industry' | 'installer' | 'condo';

export type Product = { sku: string; name: string; unit: string; price: number; stock: number };
export type Receivable = { invoice: string; amount: number; due: string; status: 'open' | 'overdue' | 'paid' };
export type Order = { number: string; date: string; status: string; total: number; summary: string };

export type Customer = {
  id: string;
  name: string;
  taxId: string;
  segment: SegmentId;
  tier: 'A' | 'B' | 'C';
  city: string;
  contacts: { name: string; role: string; email?: string; phone?: string }[];
  paymentTerms: string;
  monthlyAverage: number;
  receivables: Receivable[];
  recentOrders: Order[];
};

/** A message as the triage and the UI see it. */
export type InboundMessage = {
  id: string;
  channel: Channel;
  from: string;
  fromName: string;
  subject?: string;
  body: string;
  receivedAt: string;
};

export type Company = {
  name: string;
  city: string;
  employees: number;
  description: string;
  currency: 'BRL' | 'USD';
  /** Name of the company tax ID in this country (CNPJ, EIN). */
  taxIdLabel: string;
  channels: Record<Channel, string>;
  segments: Record<SegmentId, string>;
  policies: string;
  voice: string;
  catalog: Product[];
  customers: Customer[];
  messages: InboundMessage[];
};

export const COMPANIES: Record<Lang, Company> = { pt: HORIZONTE, en: HORIZON };

export const companyFor = (lang: Lang): Company => COMPANIES[lang];

export const SEED_IDS = HORIZONTE.messages.map((m) => m.id);
