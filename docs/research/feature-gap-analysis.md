# Feature gap analysis — customer jobs vs BFO source snapshot

**Date:** 2026-12-19 · **Scope:** compare user-defined retail operating system, supplied Retail360 visual reference and copied BFO source. “Exists” means source code is present, not production validated.

| Capability | BFO snapshot status | Priority / risk | Next evidence or action |
|---|---|---|---|
| POS counter checkout with product search, quantity, discount, split tender and hold/resume | Missing as a dedicated POS terminal; invoice form exists | P0; conversion and operational continuity | Observe counter flow; prototype 5-item checkout and test timing. |
| Barcode scanning / thermal receipt / receipt PDF | Not established in audit | P0 for target segment | Inventory hardware and browser/device compatibility; run hands-on tests. |
| GST invoices / invoice data | Implemented forms and tax utility; statutory accuracy not certified | P0; high legal/financial risk | CA review, versioned rules, place-of-supply/exemption fixture suite. |
| Payment recording | Implemented payment and invoice APIs | P0; high | Idempotency, partial/split payment, refund, reconciliation, cash-close tests. |
| Inventory / warehouses / stock moves | Basic product/warehouse/stock move and reorder logic exists | P0; medium-high | Source of truth, stock ledger, returns, concurrency, valuations and physical count tests. |
| Double-entry journal and reports | Existing accounting module and reports | P0; critical | Replace REAL/float money; accountant-reviewed chart and event mappings; full reconciliations. |
| Purchases / supplier data | Implemented purchase records and linked item paths | P0/P1 | Supplier invoice duplicate detection, approvals, returns/credit notes, import workflows. |
| Customer/supplier credit | Ledger and aging views exist | P0 | Validate payment allocations, statement export, credit limits and privacy. |
| Multi-store operations | Warehouses and org records exist; full branch-level cash/stock workflows not verified | P1 | Define branch/warehouse/tenant model and transfers; avoid assuming branch support. |
| Offline-first sales and sync | Missing | P0 before positioning as retail POS | Durable local writes, outbox, idempotency, version/conflict design, crash/recovery tests. |
| GST portal/IRP/e-way bill integrations | Not implemented as verified authorized submission | P1/P2; critical compliance | Confirm authorized GSP/IRP partner pathway and approval. Continue workpaper-only meanwhile. |
| OCR purchase documents | Text heuristics; configured external provider route for PDF/image; UI copy inconsistent | P1 | Fix product copy, benchmark real docs with consent, confidence/exception process. |
| Accountant collaboration | Professional console, task and client screens exist | Differentiator candidate | Validate role boundaries, engagement consent, scopes, due dates and CA export needs. |
| SaaS super-admin/subscriptions | Not fully present | P1 for commercialization | Add tenant plans, entitlements, billing events, audit, support and safe suspend/restore. |
| Local-language UI | Not confirmed | P1 discovery | Research Marathi/Hindi terms, accessibility and staff comprehension. |
| AI/forecasting | Rules-based/heuristic insights in repo, not validated predictive model | P2 only | Measure false positives and explanation before introducing predictive labels. |
| Privacy, audit, portability | Existing session/RBAC/audit foundations; full lifecycle not validated | P0 | Data inventory, export/delete/retention, threat review, audit retention and restore drill. |

## Product gap worth testing

A plausible differentiation is **a fast counter plus trustworthy accountant handoff in one workflow**, with local support and explicit data portability. The gap is not established by desktop research alone. Test it against real flows: checkout, returns, stock updates, due collection, purchase entry, month close and CA request. A separate dashboard cannot bridge a fragmented operational workflow.
