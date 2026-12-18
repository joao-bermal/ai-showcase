<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI showcase

Internal showcase of AI demos for the consultancy brainstorm (João and Cesar). Not the version shown to clients.

- All demos use the same fictional company, Horizonte Materiais Elétricos, defined in `src/data/horizonte.ts`. Keep every new demo on that data so the story stays consistent. Everything is invented: never use real company names, CNPJs or contacts.
- Bilingual: every UI string, sample message and piece of company data exists in Brazilian Portuguese and English (`L = { pt, en }` from `src/lib/i18n-core.ts`; `useLang().t()` in components). English is the default; the visitor switches to Portuguese with the EN/PT toggle (the choice is remembered). In Portuguese the product is called "Showcase de IA", not "Vitrine". Code, comments, file names and commits stay in English.
- Never use em dashes or en dashes in UI copy or docs. Grep for `[—–]` before committing.
- Claude calls go through server routes only (`src/lib/triage.ts`); the key lives in `.env.local` (local) and in the Vercel project settings, never in the repo.
- Seeded triage results are precomputed per language into `src/data/triaged.pt.json` and `triaged.en.json` with `npm run precompute -- pt` and `-- en` (dev server running), so opening the demo costs nothing. Re-run both after changing the prompt, the schema or the data (about US$ 0.60 per language).
- Commits: Conventional Commits, author `37602245+joao-bermal@users.noreply.github.com`, no `Co-Authored-By` trailer (Vercel Hobby blocks it).
