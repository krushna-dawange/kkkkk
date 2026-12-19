# System architecture — current BFO and target path

## Current copied system (observed)

```mermaid
flowchart LR
  Browser[Next.js / React web UI] --> App[Next.js server routes + server components]
  App --> Auth[Sessions, memberships, role checks]
  App --> Lib[GST / invoices / purchases / accounting / reports]
  Lib --> SQLite[(SQLite WAL file on persistent disk)]
  App --> OCR[Optional external OCR provider]
  App --> Human[Manual accountant review / GST portal action]
```

- Next.js 15 + React 19 + TypeScript app/server/API in one deployable package.
- Data is SQLite via Node built-in `node:sqlite`; schema is applied by app init, with database path from environment.
- Financial/report pages use server-side SQL and domain functions; APIs are same-origin.
- Auth uses custom session records/cookies; organization membership and role checks live in app services.
- Text OCR parser is local heuristic. PDF/images call configured external provider. GST workpaper filing action is a manual confirmation; no verified official submission integration.
- Existing CI installs, typechecks, tests and builds; no deploy or browser tests.

## Target path for a responsible retail pilot

Keep modular monolith initially. Separate domain functions from UI/API; do not introduce microservices before measured need. Add PostgreSQL service before multi-instance SaaS; keep OCR as provider adapter and put external transactions behind explicit idempotent integration boundaries.

```mermaid
flowchart TD
  Web[PWA / responsive cashier + owner UI] --> API[Authenticated application API]
  Local[Encrypted local queue, only after design gate] --> Sync[Idempotent sync/outbox service]
  Sync --> API
  API --> AuthZ[Identity + tenant + role policy]
  API --> Domain[Sales / inventory / payments / accounting domains]
  Domain --> PG[(Managed PostgreSQL, tenant-safe schema)]
  Domain --> Outbox[Transactional outbox + audit events]
  Outbox --> Jobs[Background jobs: messaging, export, integrations]
  Jobs --> Vendors[Approved OCR / payment / tax connectors]
  API --> Obs[Metrics, logs, traces, alerting]
  PG --> Backup[Encrypted backups + tested restore]
```

## Architecture guardrails

1. One transaction writes invoice, line items, tender, inventory effect, journal and audit/outbox state; if any invariant fails, the business event rolls back.
2. Exact money stored in paise (`BIGINT`) or well-defined decimal; API boundary validates decimal strings and currency scale.
3. Every domain query is tenant-scoped; authorization is enforced server-side and tested against IDOR/cross-tenant attempts.
4. Posted financial events are append-only with linked correction/reversal events; audit trail must be immutable/tamper evident under the threat model.
5. Provider calls are asynchronous where safe; store request identity/status/retry count and authoritative response; never report success before response confirmation.
6. Offline operation is not claimed until local durable persistence, idempotent sync, conflicts and restore are tested.
7. Migrations are versioned, backed up and tested against realistic fixture databases; no runtime schema surprises in production.
8. Graceful degradation must preserve sales integrity; a provider outage must not invent a tax/IRN/receipt status.

## Deployment constraints and migration decision

The current SQLite design is explicitly single application instance on persistent storage. Do not deploy this build as a multi-instance Vercel/serverless service. For a real cloud pilot, evaluate a managed PostgreSQL option compatible with required region, cost, backup, transaction isolation, access-control and support constraints. Supabase may be evaluated because available in the workspace, but no connection, schema migration or production credential has been configured; review row-level policies and service-role exposure before selection.
