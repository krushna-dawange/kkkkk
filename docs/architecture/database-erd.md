# Database / data model audit

## Current source entities (simplified)

```mermaid
erDiagram
  USER ||--o{ MEMBERSHIP : has
  ORGANIZATION ||--o{ MEMBERSHIP : includes
  ORGANIZATION ||--o{ CUSTOMER : owns
  ORGANIZATION ||--o{ SUPPLIER : owns
  ORGANIZATION ||--o{ PRODUCT : catalogs
  ORGANIZATION ||--o{ WAREHOUSE : has
  PRODUCT ||--o{ INVENTORY_LEVEL : counted_at
  WAREHOUSE ||--o{ INVENTORY_LEVEL : stores
  PRODUCT ||--o{ STOCK_MOVE : records
  ORGANIZATION ||--o{ INVOICE : issues
  CUSTOMER o|--o{ INVOICE : billed
  INVOICE ||--|{ INVOICE_ITEM : contains
  ORGANIZATION ||--o{ PURCHASE : records
  SUPPLIER o|--o{ PURCHASE : supplies
  PURCHASE ||--|{ PURCHASE_ITEM : contains
  ORGANIZATION ||--o{ PAYMENT : records
  ORGANIZATION ||--o{ ACCOUNT : charts
  JOURNAL_ENTRY ||--|{ JOURNAL_LINE : posts
  ACCOUNT ||--o{ JOURNAL_LINE : balances
  ORGANIZATION ||--o{ AUDIT_LOG : audits
```

The SQLite schema contains `users`, `sessions`, `organizations`, `memberships`, `audit_logs`, customers/suppliers, products, warehouses, inventory levels, stock moves, invoices/items, purchases/items, payments, accounts, journal entries/lines, counters and task-related tables. Check `db/schema.sql` for authoritative columns and constraints.

## Risks and missing model choices

- Monetary columns are declared `REAL`; domain code uses JS `number` and rounds to two decimals. This is not the requested exact integer-paise model. Migrate with dual-read/reconciliation and preserve historical cents exactly.
- Quantity is also a floating value; define precision/units (whole pieces, weighed goods, packs) separately from currency.
- `audit_logs` should gain an explicit append-only strategy, actor/session, source request/idempotency key, before/after or event diff, reason, correlation ID, and tamper-evidence/retention design.
- Organization is tenant root; make every child table enforce tenant identity consistently (direct `org_id` + composite FK/guard or trusted server access). Do not rely solely on UI filtering.
- Warehouse currently does not prove branch registers, tills, cash sessions, transfer lifecycle or multi-location user scopes.
- Inventory level is a mutable summary. A stock movement ledger should be source of truth, with materialized levels reconciled against the movement history.
- Journal source references should be unique per organization/source event, with reversal linkage and database constraints to prevent race duplication.
- Payment allocations are currently simple invoice/purchase links; support split allocation, refunds, settlement reference, fees and unmatched payments if discovery requires.
- Invoice numbering needs period/location/company policy, transactional sequence reservation, collision behavior, cancellation retention and legal review.

## Target invariants

1. Every business fact is tenant scoped and has a stable ID, creation metadata and idempotency key where externally retried.
2. Money has integer minor units and explicit currency; quantity precision is explicit and distinct.
3. A sale's source record, payments, inventory ledger movements, double-entry journals and audit event are atomic.
4. Corrections link to original documents; no hard delete of posted records.
5. Summary balances can be recomputed from immutable source events and verified in reconciliation jobs.
6. Document retention, customer-data erasure, tax record retention and legal holds are explicit policies reviewed by counsel.
