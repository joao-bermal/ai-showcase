// Output contract for the triage call. Enum values are English identifiers; the UI
// maps them to labels in the selected language.

import type { Channel, DepartmentId } from '@/data/company';

import type { L, Lang } from './i18n-core';

export const CATEGORIES = ['order', 'quote', 'complaint', 'billing', 'technical_question', 'return_exchange', 'other'] as const;
export const PRIORITIES = ['high', 'medium', 'low'] as const;
export const SENTIMENTS = ['positive', 'neutral', 'negative', 'angry'] as const;
export const DEPARTMENT_IDS = ['sales', 'quotes', 'finance', 'logistics', 'technical', 'after_sales'] as const;

export type Category = (typeof CATEGORIES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Sentiment = (typeof SENTIMENTS)[number];

export const CATEGORY_LABELS: Record<Category, L> = {
  order: { pt: 'Pedido', en: 'Order' },
  quote: { pt: 'Cotação', en: 'Quote' },
  complaint: { pt: 'Reclamação', en: 'Complaint' },
  billing: { pt: 'Cobrança / financeiro', en: 'Billing' },
  technical_question: { pt: 'Dúvida técnica', en: 'Technical question' },
  return_exchange: { pt: 'Troca / devolução', en: 'Return / exchange' },
  other: { pt: 'Outros', en: 'Other' },
};

export const PRIORITY_LABELS: Record<Priority, L> = {
  high: { pt: 'Alta', en: 'High' },
  medium: { pt: 'Média', en: 'Medium' },
  low: { pt: 'Baixa', en: 'Low' },
};

export const SENTIMENT_LABELS: Record<Sentiment, L> = {
  positive: { pt: 'Positivo', en: 'Positive' },
  neutral: { pt: 'Neutro', en: 'Neutral' },
  negative: { pt: 'Insatisfeito', en: 'Unhappy' },
  angry: { pt: 'Irritado', en: 'Angry' },
};

const str = { type: 'string' } as const;
const nullableString = { anyOf: [{ type: 'string' }, { type: 'null' }] } as const;
const nullableNumber = { anyOf: [{ type: 'number' }, { type: 'null' }] } as const;

export const TRIAGE_SCHEMA = {
  type: 'object',
  properties: {
    category: { type: 'string', enum: [...CATEGORIES] },
    category_reason: str,
    priority: { type: 'string', enum: [...PRIORITIES] },
    priority_reason: str,
    department: { type: 'string', enum: [...DEPARTMENT_IDS] },
    sentiment: { type: 'string', enum: [...SENTIMENTS] },
    summary: str,
    customer_id: nullableString,
    fields: {
      type: 'object',
      properties: {
        company: nullableString,
        contact_name: nullableString,
        contact: nullableString,
        tax_id: nullableString,
        deadline: nullableString,
        delivery_address: nullableString,
        referenced_documents: { type: 'array', items: str },
        amount_mentioned: nullableString,
      },
      required: ['company', 'contact_name', 'contact', 'tax_id', 'deadline', 'delivery_address', 'referenced_documents', 'amount_mentioned'],
      additionalProperties: false,
    },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          as_written: str,
          sku: nullableString,
          quantity: nullableNumber,
          unit: nullableString,
        },
        required: ['as_written', 'sku', 'quantity', 'unit'],
        additionalProperties: false,
      },
    },
    alerts: { type: 'array', items: str },
    next_step: str,
    suggested_reply: nullableString,
    confidence: { type: 'number' },
  },
  required: [
    'category', 'category_reason', 'priority', 'priority_reason', 'department', 'sentiment', 'summary',
    'customer_id', 'fields', 'items', 'alerts', 'next_step', 'suggested_reply', 'confidence',
  ],
  additionalProperties: false,
} as const;

export type TriageItem = { as_written: string; sku: string | null; quantity: number | null; unit: string | null };

export type TriageFields = {
  company: string | null;
  contact_name: string | null;
  contact: string | null;
  tax_id: string | null;
  deadline: string | null;
  delivery_address: string | null;
  referenced_documents: string[];
  amount_mentioned: string | null;
};

export type TriageRecord = {
  category: Category;
  category_reason: string;
  priority: Priority;
  priority_reason: string;
  department: DepartmentId;
  sentiment: Sentiment;
  summary: string;
  customer_id: string | null;
  fields: TriageFields;
  items: TriageItem[];
  alerts: string[];
  next_step: string;
  suggested_reply: string | null;
  confidence: number;
};

export type TriageResult = {
  record: TriageRecord;
  model: string;
  ms: number;
  usage: { input: number; output: number; cacheRead: number; cacheWrite: number };
  triagedAt: string;
  lang?: Lang;
};

export type TriageInput = { channel: Channel; from: string; fromName: string; subject?: string; body: string; receivedAt: string };

/** Removes em and en dashes (house style): a leading one is dropped, between digits it becomes "to", elsewhere a comma. */
export function stripDashes<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/(^|\n)[ \t]*[\u2013\u2014][ \t]*/g, '$1')
      .replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, '$1 to $2')
      .replace(/\s*[\u2013\u2014]\s*/g, ', ') as T;
  }
  if (Array.isArray(value)) return value.map(stripDashes) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, stripDashes(v)])) as T;
  }
  return value;
}

/** Structured outputs guarantee the shape; this guards the values the UI relies on. */
export function checkTriageRecord(value: unknown): TriageRecord {
  const r = stripDashes(value) as TriageRecord;
  if (!r || typeof r !== 'object') throw new Error('triage record is not an object');
  if (!CATEGORIES.includes(r.category)) throw new Error(`unknown category ${r.category}`);
  if (!PRIORITIES.includes(r.priority)) throw new Error(`unknown priority ${r.priority}`);
  if (!DEPARTMENT_IDS.includes(r.department)) throw new Error(`unknown department ${r.department}`);
  if (!SENTIMENTS.includes(r.sentiment)) throw new Error(`unknown sentiment ${r.sentiment}`);
  r.confidence = Math.min(1, Math.max(0, Number(r.confidence) || 0));
  return r;
}
