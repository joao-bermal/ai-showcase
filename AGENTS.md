<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI showcase

Internal showcase of AI demos for the consultancy brainstorm (João and Cesar). Not the version shown to clients.

- Each language has its own fictional company, so the story fits the viewer: Portuguese shows Horizonte Materiais Elétricos, a Brazilian distributor in Campinas (`src/data/horizonte.ts`: CNPJ, boletos, Pix, R$), and English shows Horizon Ridge Electric Supply, an American distributor in Columbus, Ohio (`src/data/horizon-us.ts`: EIN, net terms, ACH, US$). Both mirror the same scenarios with the same customer and message IDs; types and `companyFor(lang)` live in `src/data/company.ts`, and components use `useCompany()`. Keep every new demo on these two datasets. Everything is invented: never use real company names, tax IDs or contacts (US phones use the fictional 555-01xx range).
- Exception: the front desk demo (`/receptionist`) runs on a fictional foot care clinic per language, Clínica Passo Firme Podologia in Campinas and Stride Foot Care in Columbus (`src/data/clinic.ts`). Its agenda logic is shared by browser and server (`src/lib/agenda.ts`); the agent and its tools are in `src/lib/receptionist.ts`. The agenda state lives in the browser and travels with each request; the conversation history goes back without thinking blocks. Live turns are capped per instance by `RECEPTIONIST_DAILY_LIMIT` (default 120).
- Bilingual: every UI string exists in Brazilian Portuguese and English (`L = { pt, en }` from `src/lib/i18n-core.ts`; `useLang().t()` in components). A `?lang=pt` or `?lang=en` link opens the site in that language and remembers it. Portuguese is the default since 18/12/2026, because the consultancy starts in Brazil and goes to the US later; the visitor switches to English with the PT/EN toggle (the choice is remembered). In Portuguese the product is called "Showcase de IA", not "Vitrine". Code, comments, file names and commits stay in English.
- Art direction: the showcase wears the Next Consultoria Empresarial brand (Cesar's), drawn in João's editorial style: paper and ink neutrals (Tailwind's `stone` scale is overridden in `globals.css`), one restrained Next teal accent (`brand-*`; amber stays only for warnings such as ERP alerts and medium priority), Fraunces for display type and IBM Plex Sans for text, the coded `n` monogram in `src/components/brand.tsx`. No glow, gradients or robot imagery; keep "AI" understated in the copy.
- Never use em dashes or en dashes in UI copy or docs. Grep for `[—–]` before committing.
- Claude calls go through server routes only (`src/lib/triage.ts`); the key lives in `.env.local` (local) and in the Vercel project settings, never in the repo.
- Seeded triage results are precomputed per language into `src/data/triaged.pt.json` and `triaged.en.json` with `npm run precompute -- pt` and `-- en` (dev server running), so opening the demo costs nothing. Re-run both after changing the prompt, the schema or the data (about US$ 0.50 to 0.60 per language).
- Commits: Conventional Commits, author `37602245+joao-bermal@users.noreply.github.com`, no `Co-Authored-By` trailer (Vercel Hobby blocks it).
