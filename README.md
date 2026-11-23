# CollegeAI

Next.js 16 / React 19 / TypeScript student research prototype.

## Run

Copy `example.env` to `.env.local`, supply a [College Scorecard API key](https://collegescorecard.ed.gov/data/api-documentation/), then run `npm ci && npm run dev`. An optional `OPENAI_API_KEY` enables grounded natural-language summaries of retrieved institution records. Both keys remain server-side. Without the Scorecard key, the search endpoint returns a clear 503 configuration error and chat explains the gap.

`GET /api/colleges?q=University%20of%20Michigan&page=0` returns paginated U.S. institution results and source links. `/api/chat` accepts `{ "message": "University of Michigan", "context": { "stage": "initial" } }` and returns the same source-backed records. `npm run lint`, `npx tsc --noEmit` and `npm run build` check the project.

## Data and coverage audit

The production search path requests the U.S. Department of Education [College Scorecard schools API](https://collegescorecard.ed.gov/data/api-documentation/) on the server. It retrieves institution ID, name and location, caches for one day and records the retrieval date. The Scorecard API requires a key and has pagination. The official documentation cautions that `latest` fields can come from different years; this integration therefore does not display tuition or admission fields without a separate verified mapping. The source link is an institution-level reference, not evidence of a particular program or fee.

The repository previously contained handpicked India and international arrays with approximate fees and assumed program associations. These remain in source for migration but are no longer used by `/api/chat` or `/api/colleges`. The old `/api/degrees` and `/api/exams` catalogs are navigational labels, not verified admissions data. No institution, scholarship, cutoff or fee is currently claimed for India or other countries. No program-level matching, eligibility decision, cost calculator, user account, saved shortlist, comparison, application tracker, streaming, rate limiter or durable database has been implemented. Do not deploy as a complete admissions guidance product.

## Architecture and next steps

`src/server/scorecard.ts` owns source retrieval and validation. Both API routes use it; the AI route receives only retrieved records and is instructed to disclose missing information. AI failure falls back to a deterministic source summary. The current chat context is client-supplied and transient; it is not an authenticated conversation store.

Next: provision Postgres and authentication, ingest permitted source datasets with record-level provenance and verification dates, model institutions separately from programs and admission years, implement deterministic eligibility rules only for verified requirements, then add saved workflows and the shared visual redesign. Source access and licensing must be checked for each new jurisdiction.
