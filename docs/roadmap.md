# Roadmap — evidence gates, not calendar promises

**Date:** 2026-12-19. Dates below are sequencing assumptions; scope depends on evidence, staffing, approvals and actual test results.

## Stage 0 — repository + evidence (in progress)

- [x] Verify target repository origin and branch.
- [x] Identify public BFO source, copy complete project files, preserve source history, record provenance without writing to BFO.
- [x] Typecheck, eight unit tests and production build pass on this snapshot.
- [x] Initial source/competitor audit and risk list.
- [x] Run post-override npm install/test/build/audit again; all passed and both dependency audits report 0 vulnerabilities.
- [ ] Complete route-by-route authorization and dependency review.
- [ ] 25 discovery attempts, 8 in-context observations, five prototype tests; report actual results and disconfirming evidence.
- [ ] Confirm one beachhead and willingness-to-pay with signed pilot intent.

**Gate to Stage 1:** no major product commitment before target workflow is evidenced and an accounting/GST reviewer is engaged for proposed fixture scope.

## Stage 1 — accounting/data safety foundation

- Replace float/SQLite REAL money path with exact paise/decimal design; define database migration and source/ledger invariants.
- Expand accounting reversal/cancellation/return coverage; build seeded transaction reconciliation tests.
- Review auth, rate limits, tenant access, session revocation, data lifecycle and audit immutability.
- Define hosting/backup/privacy plan; test restore.

**Gate:** independent reviewer can reproduce transaction/report totals and tenant-boundary tests pass.

## Stage 2 — retail checkout vertical slice

- Research-backed fast sale flow, barcode-as-keyboard support, split tender and receipt/reprint.
- Persist invoice/payment/stock/journal/audit atomically; correct posted records by linked reversals.
- Add practical daily sales, tender, stock and receivable views.
- Demonstrate 5-item checkout task target and regression suite.

**Gate:** deterministic tests and observed usability tasks meet thresholds, no severity-one financial defects.

## Stage 3 — controlled paid pilot

- Choose one city vertical; migrate redacted data with row/totals reconciliation.
- Onboard a small number of real shops with written scope, data handling, support window and exit/export option.
- Collect consented usage, error, support and retention metrics.
- Do not represent manual GST workpaper as return filing.

**Gate:** paid usage, stable weekly workflow, reliable recovery, acceptable support burden and 8-week retained cohort before scaling.

## Stage 4 — offline / multi-location / domain expansion

- Implement an offline outbox, idempotency, conflict design, encrypted local records and recoverable device policy only when architecture tested.
- Add location/stock transfer and vertical attributes chosen from discovery.
- Consider OCR/purchase and authorized integrations with privacy contracts and end-to-end evidence.

**Gate:** offline fault-injection and restore/reconciliation suite passes; domain expert signs off relevant scenarios.

## Stage 5 — SaaS scale and go-to-market

- Migrate to managed PostgreSQL with tenancy enforcement, backups, migrations and load tests before multi-instance hosting.
- Add subscription entitlements, platform operations, observability, incident response, support playbook and billing controls.
- Expand channel only after CAC/payback, churn, margin and support-hours evidence.

## Parked ideas

Predictive AI, payroll, marketplace integrations, enterprise OMS/WMS and broad manufacturing/pharmacy support are parked until P0 trust and a repeatable paying segment are demonstrated.
