# Luxe Layers

Standalone single-merchant storefront — built as an interim store for Luxe
Layers while her Monnify account is still being set up, ahead of a full
migration onto Selmo once Selmo's own Paystack integration is approved for
her. Images only (no video), per-location delivery fees, admin
login/dashboard with Overview, Add product and Orders.

Deliberately kept separate from the Selmo codebase/infra, so none of this
Monnify-specific code ever touches Selmo's real payment path. It does share
one piece of infrastructure: its database lives in its own `luxe_layers`
schema inside Selmo's existing Supabase project, under its own dedicated,
narrowly-scoped Postgres role (`luxe_layers_app`) — not Selmo's own schema
or role.

## Payments

Monnify integration (`src/lib/monnify.ts`) runs in **mock mode** until the
three `MONNIFY_*` env vars below are set — checkout then redirects to a
`/pay/mock` page that simulates a successful payment, so the whole
storefront → checkout → order flow can be built and tested before she has
real Monnify credentials. Once she has them, just set the env vars — no
code change needed.

## Environment variables

Use Supabase's connection pooler (Supavisor), not the direct `db.<ref>.supabase.co`
host — the direct host only resolves to an IPv6 address, which Vercel's build/
runtime network can't reach (`ENETUNREACH`). The pooler username is
`<role>.<project-ref>`, not just the role name. Also use `sslmode=no-verify`,
not `require` — Supabase's pooler cert chain fails Node's default strict
verification (`SELF_SIGNED_CERT_IN_CHAIN`) otherwise.

**Two different pooler ports, two different jobs** — mixing these up once
took the whole site down with `EMAXCONNSESSION (max clients reached in
session mode)` under completely ordinary traffic:
- **`DATABASE_URL` — port 6543, transaction mode.** What the app itself
  uses for every request (`db.ts`). Transaction mode multiplexes many
  short-lived serverless invocations over a much smaller number of real
  Postgres connections — session mode's connection cap (just 15, shared
  across the whole project) gets exhausted almost immediately once more
  than a couple of concurrent requests come in.
- **`DIRECT_DATABASE_URL` — port 5432, session mode.** What
  `scripts/migrate.ts` uses instead (it already falls back to
  `DATABASE_URL` if this isn't set — don't rely on that fallback in
  production). Migrations take a `pg_advisory_lock` that must hold across
  several queries on the *same* underlying connection, which transaction
  mode doesn't guarantee.

```
DATABASE_URL=postgresql://luxe_layers_app.<ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres?sslmode=no-verify
DIRECT_DATABASE_URL=postgresql://luxe_layers_app.<ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres?sslmode=no-verify
SESSION_SECRET=<random>
ADMIN_USERNAME=<username>
ADMIN_PASSWORD_HASH=<bcrypt hash — see scripts/hash-password.ts>
APP_URL=https://<deployed-domain>
MONNIFY_API_KEY=
MONNIFY_SECRET_KEY=
MONNIFY_CONTRACT_CODE=
MONNIFY_BASE_URL=https://sandbox.monnify.com   # https://api.monnify.com once live
```

## Admin

Single admin account, no sign-up flow — username is `ADMIN_USERNAME`,
password is set once via `ADMIN_PASSWORD_HASH` (see `scripts/hash-password.ts`
to regenerate it). Log in at `/login`, dashboard at `/dashboard`.
