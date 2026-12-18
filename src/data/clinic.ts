// Fictional foot care clinics for the receptionist demo: Brazilian in Portuguese, American in
// English, with the same structure (two professionals, seven services, ten returning patients)
// so the demo tells the same story in both languages. Everything here is invented.

import type { Lang } from '@/lib/i18n-core';

export type Service = {
  id: string;
  name: string;
  minutes: number;
  price: number;
  /** Days after a visit when the patient should come back; null when there is no routine return. */
  recallDays: number | null;
};

export type Professional = { id: string; name: string; title: string; services: string[] };

export type DayHours = { open: string; close: string; lunch?: [string, string] } | null;

export type PatientSeed = {
  id: string;
  name: string;
  phone: string;
  lastVisitDaysAgo: number;
  lastServiceId: string;
  visitsThisYear: number;
  note?: string;
  /** A booked return, in days from today, for patients who already have one. */
  nextVisitInDays?: number;
};

export type Clinic = {
  name: string;
  shortName: string;
  city: string;
  address: string;
  currency: 'BRL' | 'USD';
  timeZone: string;
  channel: string;
  /** Sunday first, like Date.getUTCDay(). */
  hours: DayHours[];
  professionals: Professional[];
  services: Service[];
  policies: string;
  voice: string;
  patients: PatientSeed[];
  /** Names used to fill the agenda with other bookings. */
  fillerNames: string[];
  /** Pre-approved WhatsApp/SMS templates, as the clinic would register them. */
  templates: { recall: string; reminder: string };
  personas: { id: string; label: string; name: string | null; phone: string }[];
};

const WEEKDAY = { open: '08:00', close: '18:00', lunch: ['12:00', '13:00'] as [string, string] };
const SATURDAY = { open: '08:00', close: '12:00' };

const PASSO_FIRME: Clinic = {
  name: 'Clínica Passo Firme Podologia',
  shortName: 'Passo Firme',
  city: 'Campinas, SP',
  address: 'Rua Barão de Jaguara, 1200, sala 4, Centro, Campinas',
  currency: 'BRL',
  timeZone: 'America/Sao_Paulo',
  channel: 'WhatsApp',
  hours: [null, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, SATURDAY],
  professionals: [
    { id: 'camila', name: 'Camila Prado', title: 'podóloga, responsável técnica', services: ['podologia', 'encravada', 'diabetico', 'laser', 'calos', 'ortese', 'reflexo'] },
    { id: 'rafael', name: 'Rafael Nunes', title: 'podólogo', services: ['podologia', 'encravada', 'laser', 'calos', 'ortese', 'reflexo'] },
  ],
  services: [
    { id: 'podologia', name: 'Podologia completa', minutes: 60, price: 150, recallDays: 40 },
    { id: 'encravada', name: 'Tratamento de unha encravada', minutes: 45, price: 180, recallDays: 14 },
    { id: 'diabetico', name: 'Cuidado do pé diabético', minutes: 60, price: 170, recallDays: 30 },
    { id: 'laser', name: 'Laserterapia para fungos nas unhas', minutes: 30, price: 130, recallDays: 21 },
    { id: 'calos', name: 'Remoção de calos e calosidades', minutes: 40, price: 120, recallDays: 42 },
    { id: 'ortese', name: 'Órtese para unha (onicoórtese)', minutes: 30, price: 110, recallDays: 30 },
    { id: 'reflexo', name: 'Reflexologia podal', minutes: 50, price: 120, recallDays: null },
  ],
  policies: `- Atendimento de segunda a sexta, das 8h às 18h (almoço das 12h às 13h), e sábado das 8h às 12h. Domingo e feriados fechado.
- Cuidado do pé diabético só com a Camila Prado, responsável técnica.
- Remarcação e cancelamento sem custo até 12 horas antes. Depois disso, a dona da clínica decide caso a caso: não prometa nada.
- Pagamento por Pix, cartão de débito ou crédito (até 3x sem juros acima de R$ 300) e dinheiro.
- Não atendemos por convênio; emitimos recibo para pedir reembolso ao plano.
- Na primeira consulta, chegar 10 minutos antes para o cadastro.
- Não fazemos atendimento a domicílio. Há estacionamento conveniado na mesma rua.`,
  voice: 'Acolhedora e objetiva, como uma boa recepcionista de clínica de bairro. Trata o paciente pelo primeiro nome, frases curtas, no máximo um emoji discreto quando cabe.',
  patients: [
    { id: 'P01', name: 'Ana Lúcia Ferreira', phone: '(19) 99820-1101', lastVisitDaysAgo: 52, lastServiceId: 'podologia', visitsThisYear: 3 },
    { id: 'P02', name: 'José Carlos Mendes', phone: '(19) 99820-1102', lastVisitDaysAgo: 34, lastServiceId: 'diabetico', visitsThisYear: 6, note: 'Diabético tipo 2. Acompanhamento mensal com a Camila.' },
    { id: 'P03', name: 'Márcia Oliveira', phone: '(19) 99820-1103', lastVisitDaysAgo: 12, lastServiceId: 'encravada', visitsThisYear: 2, note: 'Retorno da unha encravada do hálux direito.' },
    { id: 'P04', name: 'Roberto Tanaka', phone: '(19) 99820-1104', lastVisitDaysAgo: 25, lastServiceId: 'laser', visitsThisYear: 5 },
    { id: 'P05', name: 'Helena Duarte', phone: '(19) 99820-1105', lastVisitDaysAgo: 20, lastServiceId: 'podologia', visitsThisYear: 8, nextVisitInDays: 2 },
    { id: 'P06', name: 'Paulo Sérgio Lima', phone: '(19) 99820-1106', lastVisitDaysAgo: 75, lastServiceId: 'calos', visitsThisYear: 2 },
    { id: 'P07', name: 'Fernanda Rocha', phone: '(19) 99820-1107', lastVisitDaysAgo: 15, lastServiceId: 'reflexo', visitsThisYear: 4 },
    { id: 'P08', name: 'Cláudia Martins', phone: '(19) 99820-1108', lastVisitDaysAgo: 44, lastServiceId: 'podologia', visitsThisYear: 3 },
    { id: 'P09', name: 'Antônio Ribeiro', phone: '(19) 99820-1109', lastVisitDaysAgo: 28, lastServiceId: 'diabetico', visitsThisYear: 7, note: 'Diabético. Usa palmilha ortopédica.' },
    { id: 'P10', name: 'Beatriz Campos', phone: '(19) 99820-1110', lastVisitDaysAgo: 31, lastServiceId: 'ortese', visitsThisYear: 4 },
  ],
  fillerNames: ['Luciana Alves', 'Marcos Pereira', 'Sandra Costa', 'Eduardo Silva', 'Patrícia Gomes', 'Ricardo Araújo', 'Vera Lúcia Santos', 'Thiago Moreira', 'Juliana Freitas', 'Sérgio Barbosa', 'Regina Teixeira', 'Fábio Cardoso'],
  templates: {
    recall: 'Oi, {nome}! Aqui é da Clínica Passo Firme. Já faz {dias} dias desde a sua última visita ({servico}), e o ideal é voltar a cada {intervalo} dias. Quer que eu veja um horário para você esta semana?',
    reminder: 'Oi, {nome}! Passando para lembrar do seu horário amanhã às {hora} com {profissional} ({servico}). Para confirmar, é só responder SIM. Se precisar remarcar, me avise por aqui.',
  },
  personas: [
    { id: 'new', label: 'Paciente novo', name: null, phone: '(19) 99744-2310' },
    { id: 'P01', label: 'Ana Lúcia (volta pouco)', name: 'Ana Lúcia Ferreira', phone: '(19) 99820-1101' },
    { id: 'P02', label: 'José Carlos (diabético)', name: 'José Carlos Mendes', phone: '(19) 99820-1102' },
    { id: 'P05', label: 'Helena (já tem horário)', name: 'Helena Duarte', phone: '(19) 99820-1105' },
  ],
};

const US_WEEKDAY = { open: '08:00', close: '18:00', lunch: ['12:00', '13:00'] as [string, string] };

const STRIDE: Clinic = {
  name: 'Stride Foot Care',
  shortName: 'Stride',
  city: 'Columbus, OH',
  address: '870 N High St, Suite 4, Columbus, OH 43215',
  currency: 'USD',
  timeZone: 'America/New_York',
  channel: 'Text message',
  hours: [null, US_WEEKDAY, US_WEEKDAY, US_WEEKDAY, US_WEEKDAY, US_WEEKDAY, SATURDAY],
  professionals: [
    { id: 'dana', name: 'Dana Whitfield', title: 'lead foot care specialist', services: ['pedicure', 'ingrown', 'diabetic', 'laser', 'callus', 'brace', 'reflexology'] },
    { id: 'luis', name: 'Luis Romero', title: 'foot care specialist', services: ['pedicure', 'ingrown', 'laser', 'callus', 'brace', 'reflexology'] },
  ],
  services: [
    { id: 'pedicure', name: 'Medical pedicure', minutes: 60, price: 95, recallDays: 42 },
    { id: 'ingrown', name: 'Ingrown toenail care', minutes: 45, price: 110, recallDays: 14 },
    { id: 'diabetic', name: 'Diabetic foot care visit', minutes: 60, price: 120, recallDays: 30 },
    { id: 'laser', name: 'Laser treatment for nail fungus', minutes: 30, price: 85, recallDays: 21 },
    { id: 'callus', name: 'Corn and callus removal', minutes: 40, price: 75, recallDays: 42 },
    { id: 'brace', name: 'Toenail brace (ingrown correction)', minutes: 30, price: 70, recallDays: 30 },
    { id: 'reflexology', name: 'Foot reflexology', minutes: 50, price: 80, recallDays: null },
  ],
  policies: `- Open Monday to Friday, 8 am to 6 pm (closed for lunch 12 to 1), and Saturday 8 am to noon. Closed Sundays and holidays.
- Diabetic foot care visits are with Dana Whitfield only.
- Free rescheduling or cancellation up to 12 hours before. After that, the owner decides case by case: do not promise anything.
- We take credit and debit cards, HSA/FSA cards, Apple Pay and cash.
- We do not bill insurance; we provide an itemized receipt for reimbursement.
- We are a foot care clinic, not a podiatrist's office: anything that needs a diagnosis, a prescription or surgery goes to a podiatrist or a doctor.
- New patients should arrive 10 minutes early for intake. No home visits. Free parking behind the building.`,
  voice: 'Warm and efficient, like a great front desk at a neighborhood clinic. First names, short sentences, plain text with no emoji overload.',
  patients: [
    { id: 'P01', name: 'Anna Fisher', phone: '(614) 555-0171', lastVisitDaysAgo: 55, lastServiceId: 'pedicure', visitsThisYear: 3 },
    { id: 'P02', name: 'Joe Carter', phone: '(614) 555-0172', lastVisitDaysAgo: 34, lastServiceId: 'diabetic', visitsThisYear: 6, note: 'Type 2 diabetic. Monthly visits with Dana.' },
    { id: 'P03', name: 'Marcy Olson', phone: '(614) 555-0173', lastVisitDaysAgo: 12, lastServiceId: 'ingrown', visitsThisYear: 2, note: 'Follow-up for ingrown nail, right big toe.' },
    { id: 'P04', name: 'Robert Tanaka', phone: '(614) 555-0174', lastVisitDaysAgo: 25, lastServiceId: 'laser', visitsThisYear: 5 },
    { id: 'P05', name: 'Helen Duarte', phone: '(614) 555-0175', lastVisitDaysAgo: 20, lastServiceId: 'pedicure', visitsThisYear: 8, nextVisitInDays: 2 },
    { id: 'P06', name: 'Paul Lyman', phone: '(614) 555-0176', lastVisitDaysAgo: 75, lastServiceId: 'callus', visitsThisYear: 2 },
    { id: 'P07', name: 'Fiona Ross', phone: '(614) 555-0177', lastVisitDaysAgo: 15, lastServiceId: 'reflexology', visitsThisYear: 4 },
    { id: 'P08', name: 'Claire Martin', phone: '(614) 555-0178', lastVisitDaysAgo: 46, lastServiceId: 'pedicure', visitsThisYear: 3 },
    { id: 'P09', name: 'Anthony Reed', phone: '(614) 555-0179', lastVisitDaysAgo: 28, lastServiceId: 'diabetic', visitsThisYear: 7, note: 'Diabetic. Wears custom orthotics.' },
    { id: 'P10', name: 'Beth Campbell', phone: '(614) 555-0180', lastVisitDaysAgo: 31, lastServiceId: 'brace', visitsThisYear: 4 },
  ],
  fillerNames: ['Linda Hayes', 'Mark Perry', 'Sandra Cole', 'Eddie Silva', 'Patty Graham', 'Rick Allen', 'Vera Sanders', 'Tom Moore', 'Julie Foster', 'Steve Barnes', 'Regina Tate', 'Frank Carr'],
  templates: {
    recall: "Hi {nome}, it's Stride Foot Care. It's been {dias} days since your last visit ({servico}), and we usually recommend coming back every {intervalo} days. Want me to find you a time this week?",
    reminder: 'Hi {nome}, a reminder of your appointment tomorrow at {hora} with {profissional} ({servico}). Reply YES to confirm, or text us here if you need to reschedule.',
  },
  personas: [
    { id: 'new', label: 'New patient', name: null, phone: '(614) 555-0190' },
    { id: 'P01', label: 'Anna (comes back rarely)', name: 'Anna Fisher', phone: '(614) 555-0171' },
    { id: 'P02', label: 'Joe (diabetic)', name: 'Joe Carter', phone: '(614) 555-0172' },
    { id: 'P05', label: 'Helen (already booked)', name: 'Helen Duarte', phone: '(614) 555-0175' },
  ],
};

export const CLINICS: Record<Lang, Clinic> = { pt: PASSO_FIRME, en: STRIDE };

export const clinicFor = (lang: Lang): Clinic => CLINICS[lang];
