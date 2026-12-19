# Changelog

## 2026-12-19 — Independent copy, audit and discovery foundation

- Verified `kkkkk` target remote and public BFO source identity; copied 125 project files from BFO main at `488257fb6d0301ae6c67d6d7fa97b86497f4dcfc` into this repository without writing to BFO.
- Archived the 47-commit BFO history bundle and recorded provenance.
- Preserved the earlier static prototype and business-plan file as supplementary references.
- Installed locked dependencies; after adding a scoped Next.js-transitive PostCSS override, typecheck, 8 core tests, production build, full npm audit and production-only npm audit all passed; both audits report 0 vulnerabilities.
- Added first audit, virtual team plan, decision record, preliminary competitor/pricing/segment/market/regulatory analysis, product draft, criteria and roadmap.

## 2026-12-19 — POS checkout integration verification

- Smoke-tested authenticated checkout against an isolated seeded SQLite database: created `INV-26-27-0026` with a partial cash tender, confirmed the `PARTIAL` status and payment row, verified one unit of inventory was deducted, and inspected the invoice/payment journals as balanced entries.
- Confirmed overpayment is rejected with HTTP 422.
- Hardened invoice cancellation so any invoice with recorded payments is blocked inside the cancellation write transaction until a refund/credit-note flow exists; the paid-invoice test returned HTTP 409. Invoice detail now includes linked payment journal references.
- This is a local seeded integration check, not a production or gateway payment test. The separate test database is ephemeral and contains synthetic data.

No production deployment, paid pilot, human hire, statutory integration or real customer discovery is claimed.
