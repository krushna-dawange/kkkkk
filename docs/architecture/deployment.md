# Deployment architecture and release plan

## Current runnable mode

Local Next.js development app on Node.js 22.13+, SQLite at ignored `data/bfo.sqlite`, demo seeding. Build/typecheck/tests can run in workspace. This is suitable for developer preview only. Never use this SQLite configuration as a production multi-tenant deployment or expect Vercel functions to share durable local files.

## Pilot infrastructure decision gate

Before live customer records, evaluate a managed PostgreSQL deployment (Supabase is a candidate only; not yet connected/configured in this codebase) with:

- Region/latency, cost limits, contractual/data processing terms, backup/PITR, restore test, access model and support.
- Server-owned database credentials; service key never shipped to browser; RLS policies reviewed and tested if used.
- Versioned migrations from current SQLite schema, exact money migration, idempotency constraints and duplicate-data reconciliation.
- Separate development/staging/production projects; seeded fictional data only in non-production; production reset endpoint disabled.
- Vercel only as compute/frontend after data API, secrets, runtime, functions and connections are compatible; no SQLite local storage persistence.

No paid service or production resource has been provisioned. Budget/approval and data region require human decision.

## Release workflow

1. Pull request in current Arena branch; no branch switching.
2. CI: clean install, typecheck, unit + integration + e2e, build, dependency/security scan, secret scan, migration test.
3. Deploy to isolated staging with synthetic data; smoke login, role boundaries, invoice/return and reports.
4. Approver reviews tax changes, migration, feature flags, support runbook, rollback and backup state.
5. Pilot deploy with controlled user list and alerting; monitor errors/latency/transaction reconciliation.
6. Rollback code safely without reverting committed financial events; apply additive DB changes and restore only through tested process.
7. Weekly backup restore drill during pilot; RPO/RTO measured, not promised before evidence.

## Operations checklist

Monitoring, structured redacted logs, alert routing, support contact, incident severity, vendor status/contacts, secret rotation, database capacity, backup restore, job queue retry, idempotency failures, refund/correction audit, privacy requests, retention and export procedures.
