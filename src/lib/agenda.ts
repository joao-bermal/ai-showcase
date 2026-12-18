// The fictional clinic's agenda, shared by the browser (display, recall list, reminders) and
// the server (the agent's tools). Dates are clinic-local strings ('YYYY-MM-DD', 'HH:mm'), so
// nothing depends on the visitor's time zone. The state lives in the browser and travels with
// each request; the server applies the agent's tool calls to it and sends it back.

import type { Clinic, Service } from '@/data/clinic';

export type Appointment = {
  id: string;
  patientId: string | null;
  patientName: string;
  phone: string;
  serviceId: string;
  professionalId: string;
  date: string;
  time: string;
  status: 'booked' | 'cancelled';
  source: 'seed' | 'agent';
};

export type Patient = {
  id: string;
  name: string;
  phone: string;
  lastVisit: string | null;
  lastServiceId: string | null;
  visitsThisYear: number;
  note?: string;
  isNew?: boolean;
};

export type Handoff = { at: string; patientName: string; phone: string; reason: string; urgent: boolean };

export type AgendaState = { day: string; appointments: Appointment[]; patients: Patient[]; handoffs: Handoff[] };

// ---------------------------------------------------------------------------------------------
// Dates and times

export function nowIn(timeZone: string): { date: string; time: string } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

export const toMin = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

export const fromMin = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

export const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));

export const isTime = (v: unknown): v is string => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

/** 24-hour in Portuguese, 12-hour (9:30 am) in English. */
export function formatTime(time: string, locale: string): string {
  if (!locale.startsWith('en')) return time;
  const h = Number(time.slice(0, 2));
  return `${h % 12 || 12}:${time.slice(3, 5)} ${h < 12 ? 'am' : 'pm'}`;
}

export const formatDay = (date: string, locale: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: '2-digit', month: '2-digit' }) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString(locale, { ...opts, timeZone: 'UTC' });

// ---------------------------------------------------------------------------------------------
// Seed

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

const fakePhone = (clinic: Clinic, i: number) => (clinic.currency === 'USD' ? `(614) 555-01${String(20 + (i % 50)).padStart(2, '0')}` : `(19) 99610-${String(3000 + i)}`);

/** A plausible, deterministic agenda for the next two weeks, about half full. */
export function seedAgenda(clinic: Clinic, today: string): AgendaState {
  const appointments: Appointment[] = [];
  const patients: Patient[] = clinic.patients.map((p) => ({
    id: p.id,
    name: p.name,
    phone: p.phone,
    lastVisit: addDays(today, -p.lastVisitDaysAgo),
    lastServiceId: p.lastServiceId,
    visitsThisYear: p.visitsThisYear,
    note: p.note,
  }));

  // Returns already booked by seeded patients, placed first so the filler respects them.
  for (const p of clinic.patients) {
    if (p.nextVisitInDays === undefined) continue;
    let date = addDays(today, p.nextVisitInDays);
    while (!clinic.hours[weekday(date)]) date = addDays(date, 1);
    const pro = clinic.professionals[0];
    appointments.push({ id: `A-${p.id}`, patientId: p.id, patientName: p.name, phone: p.phone, serviceId: p.lastServiceId, professionalId: pro.id, date, time: '10:00', status: 'booked', source: 'seed' });
  }

  let n = 0;
  for (let offset = 0; offset < 14; offset++) {
    const date = addDays(today, offset);
    const hours = clinic.hours[weekday(date)];
    if (!hours) continue;
    for (const pro of clinic.professionals) {
      let t = toMin(hours.open);
      while (t < toMin(hours.close)) {
        const roll = hash(`${clinic.name}|${date}|${pro.id}|${t}`);
        const service = clinic.services.find((s) => s.id === pro.services[Math.floor(roll * 997) % pro.services.length])!;
        const time = fromMin(t);
        if (roll < 0.5 && fits(clinic, { appointments }, service, pro.id, date, time)) {
          const name = clinic.fillerNames[n % clinic.fillerNames.length];
          appointments.push({ id: `S${String(n).padStart(3, '0')}`, patientId: null, patientName: name, phone: fakePhone(clinic, n), serviceId: service.id, professionalId: pro.id, date, time, status: 'booked', source: 'seed' });
          n++;
          t += Math.ceil(service.minutes / 30) * 30;
        } else {
          t += 30;
        }
      }
    }
  }
  return { day: today, appointments: sortAppointments(appointments), patients, handoffs: [] };
}

export const sortAppointments = (list: Appointment[]) => [...list].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

// ---------------------------------------------------------------------------------------------
// Availability

const serviceOf = (clinic: Clinic, id: string): Service | undefined => clinic.services.find((s) => s.id === id);

/** Whether a service fits at this time: inside opening hours, outside lunch, and free for that professional. */
export function fits(clinic: Clinic, state: Pick<AgendaState, 'appointments'>, service: Service, professionalId: string, date: string, time: string, ignoreId?: string): boolean {
  const hours = clinic.hours[weekday(date)];
  if (!hours) return false;
  const start = toMin(time);
  const end = start + service.minutes;
  if (start < toMin(hours.open) || end > toMin(hours.close)) return false;
  if (hours.lunch && start < toMin(hours.lunch[1]) && end > toMin(hours.lunch[0])) return false;
  return !state.appointments.some((a) => {
    if (a.status !== 'booked' || a.date !== date || a.professionalId !== professionalId || a.id === ignoreId) return false;
    const s = toMin(a.time);
    const e = s + (serviceOf(clinic, a.serviceId)?.minutes ?? 30);
    return start < e && end > s;
  });
}

export type Slot = { date: string; time: string; professionalId: string; professionalName: string };

export function findSlots(
  clinic: Clinic,
  state: AgendaState,
  args: { serviceId: string; dateFrom: string; dateTo: string; professionalId?: string; period?: 'morning' | 'afternoon' | 'any' },
  now: { date: string; time: string },
  limit = 8,
): Slot[] {
  const service = serviceOf(clinic, args.serviceId);
  if (!service) return [];
  const pros = clinic.professionals.filter((p) => p.services.includes(service.id) && (!args.professionalId || p.id === args.professionalId));
  const slots: Slot[] = [];
  const from = args.dateFrom < now.date ? now.date : args.dateFrom;
  for (let date = from; date <= args.dateTo && slots.length < limit; date = addDays(date, 1)) {
    const hours = clinic.hours[weekday(date)];
    if (!hours) continue;
    // At most three times per day, so the options spread over several days.
    let perDay = 0;
    for (let t = toMin(hours.open); t < toMin(hours.close) && slots.length < limit && perDay < 3; t += 30) {
      if (date === now.date && t < toMin(now.time) + 60) continue;
      if (args.period === 'morning' && t >= 12 * 60) continue;
      if (args.period === 'afternoon' && t < 12 * 60) continue;
      const pro = pros.find((p) => fits(clinic, state, service, p.id, date, fromMin(t)));
      if (pro) {
        slots.push({ date, time: fromMin(t), professionalId: pro.id, professionalName: pro.name });
        perDay++;
        t += 60;
      }
    }
  }
  return slots;
}

// ---------------------------------------------------------------------------------------------
// Recall and reminders

export type RecallItem = { patient: Patient; service: Service; dueDate: string; daysSince: number; overdueDays: number };

/** Patients due for a return within three days who have nothing booked yet. */
export function recallDue(clinic: Clinic, state: AgendaState, today: string): RecallItem[] {
  return state.patients
    .flatMap((patient) => {
      const service = patient.lastServiceId ? serviceOf(clinic, patient.lastServiceId) : undefined;
      if (!patient.lastVisit || !service?.recallDays) return [];
      const dueDate = addDays(patient.lastVisit, service.recallDays);
      if (dueDate > addDays(today, 3)) return [];
      const booked = state.appointments.some((a) => a.status === 'booked' && a.date >= today && (a.patientId === patient.id || a.phone === patient.phone));
      if (booked) return [];
      return [{ patient, service, dueDate, daysSince: daysBetween(patient.lastVisit, today), overdueDays: daysBetween(dueDate, today) }];
    })
    .sort((a, b) => b.overdueDays - a.overdueDays);
}

export const fillTemplate = (template: string, values: Record<string, string | number>) => template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));

export const firstName = (name: string) => name.split(' ')[0];
