# WASEET · Phase 1 UI prototype

Bilingual, Arabic RTL-first interface prototype for a B2B sugar brokerage workflow between Brazilian sellers and UAE buyers. Phase 1 is UI-only: seed records are illustrative, onboarding inputs remain in the page session, and the demo screens do not create, send, verify, sign, or persist a real trade or contract.

## Local development

Install dependencies with the repository's npm lockfile, then run the `dev` script from `package.json`. The app uses Next.js App Router, TypeScript, Tailwind CSS, and Supabase SSR for existing sign-in and server-side admin route guards.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL used by the browser and server clients.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — public client key used for auth/session handling.
- `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` — optional preview redirect URL for the existing auth flow.
- `SUPABASE_URL` — optional server-side URL override for privileged admin data routes.
- `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_SECRET_KEY` — server-only credential required by existing privileged admin data routes. Never expose either value to client code.

Phase 1 mock screens require no database reads or writes. Admin prototype routes still use the existing Supabase session and `app_metadata.platform_role` authorization checks.

## Prototype routes

- `/` — bilingual landing page, six process steps, and fraud-awareness notice.
- `/market` and `/market/[offerId]` — illustrative offer catalog and detail.
- `/onboarding/company` — multi-step KYB interface; demo state only.
- `/dashboard`, `/deals`, `/deals/[dealId]`, `/offers`, `/rfqs`, `/inbox`, `/company` — illustrative participant views.
- `/sign/[envelopeId]` — disabled signing preview; no legal signature is captured.
- `/admin/deals`, `/admin/contracts`, `/admin/compliance`, `/admin/legal-review`, `/admin/settings`, `/admin/audit` — admin UI mockups behind the existing admin authorization gate.
- `/how-it-works`, `/fraud-awareness`, `/legal` — public guidance pages.

## Mock boundaries and missing Integration Pack

The Integration Pack was not attached. The UI references the template codes and titles supplied in the master prompt, but deliberately does not invent template text or render a contract preview. The Phase 1 signing screen, document download, reminders, envelope creation, legal approval, bank verification, audit writes, and company settings save are disabled or illustrative only. No real company, offer, RFQ, or deal data is represented by the sample records.

No e-signature provider adapter or `MockProvider` implementation is connected. `createEnvelope`, signing sessions, webhook verification, completed-document download, OTP/MFA, certificates, and SHA-256 generation are not implemented in Phase 1.

No contract document storage buckets are created or used in Phase 1. There are no public or signed file URLs in the prototype. Supabase auth keys above support the pre-existing auth flow only; the Phase 1 mock records are not stored in Supabase.

## Next phases

Phase 2 is the database, RLS, auth and server-side gate implementation. Phase 3 requires the missing Integration Pack before any template merge or PDF work. Real e-signature providers and bank integrations remain out of scope until later phases and counsel review.
