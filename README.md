# AI showcase

Internal showcase of AI demos for small and mid-sized companies, built for brainstorming the consultancy offer. Fully bilingual: Portuguese by default (the consultancy starts in Brazil), with a PT/EN toggle on every page. Each language runs on its own fictional company with invented customers, catalog, orders and invoices: in Portuguese, **Horizonte Materiais Elétricos**, an electrical materials distributor in Campinas, Brazil (`src/data/horizonte.ts`); in English, **Horizon Ridge Electric Supply**, an electrical supply distributor in Columbus, Ohio (`src/data/horizon-us.ts`). Both play out the same scenarios, so the demos stay parallel. `?lang=en` opens the site straight in English.

## Demos

| Demo | Status |
|---|---|
| Inbox triage: classify, extract, cross-check with the ERP, prioritize, route and draft a reply for a human to approve | Ready (`/triage`) |
| Order reader: PDF, photo or message to a structured order | Planned |
| Quick quote: material list matched to the catalog with prices and stock | Planned |
| Ask your data: questions in Portuguese over the fictional ERP | Planned |
| Monthly management report written from the numbers | Planned |

## Inbox triage

- 24 realistic messages per company (WhatsApp or text message, email and the website form), written for each country's customers.
- One Claude call per message (`src/lib/triage.ts`, model `claude-opus-5-5`, structured outputs), with instructions and ERP data in the selected language. The fictional ERP (customers, open invoices, recent orders, catalog with stock) is in the cached system prompt, so the model can raise alerts such as an overdue invoice, an order held by finance or an item out of stock.
- Screens: queue with filters, detail with the original message next to the extracted fields (editable), ERP customer card, catalog matching, priority reason and the suggested reply with approve or forward; a dashboard; and a live "paste your message" mode.
- Queue state (approvals, edits, pasted messages) is kept in the browser's localStorage, per language. "Restaurar demo" clears it. Nothing is ever sent.

## Run locally

```bash
npm install
cp .env.example .env.local      # set ANTHROPIC_API_KEY
npm run dev                     # http://localhost:3000
npm run precompute -- pt         # with the dev server running: triages the 24 seeded messages into src/data/triaged.pt.json
npm run precompute -- en         # same in English, into src/data/triaged.en.json
```

## Hosted

Set `ANTHROPIC_API_KEY` and `DEMO_PASSWORD` in the Vercel project. The password gate (`src/proxy.ts`) protects every page and API route; `LIVE_TRIAGE_DAILY_LIMIT` caps live triage calls per server instance. Keep a spend limit on the Claude Console workspace as the real ceiling.

## Demo: front desk by text

`/receptionist`: chat as a patient of a fictional foot care clinic (Brazilian in Portuguese on WhatsApp, American in English by text). A Claude agent works the demo agenda with tools (look up the patient, find open times, book, reschedule, cancel, alert the team), handles red flags by handing off to a person, and the clinic side shows the agent's steps, the agenda, the recall list (patients due back, with a simulated recall message) and tomorrow's reminders. Each patient message costs a few cents with Claude Opus 5.5 at low effort.
