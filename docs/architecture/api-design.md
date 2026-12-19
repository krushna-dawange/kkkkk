# API design audit and target conventions

## Current implementation shape

Next.js route handlers are grouped under `src/app/api`, e.g. auth, clients, customers, dashboard, GST, inventory, invoices, journal, OCR, payments, products, purchases, reports, session, settings, suppliers, tasks, team and warehouses. Shared request/auth helpers are in `src/lib/api.ts`; domain logic is split into `src/lib/gst.ts`, `accounting.ts`, `reports.ts`, `ocr.ts`, `auth.ts` and related modules. See route handlers for the actual request/response contract; no OpenAPI spec currently exists.

## Target conventions

- Version external contract before a public integration (`/api/v1` or documented compatibility policy).
- JSON schema validation on every request; reject unknown or invalid values with stable error codes, field-level detail and request ID.
- AuthN then AuthZ; derive tenant scope from verified session/membership; never trust a client `orgId` or hidden UI field.
- Idempotency keys for invoice, payment, purchase, stock adjustment, journal source events and provider callbacks; uniqueness enforced in the database.
- Transaction boundary covers all financial side effects; use outbox for post-commit messaging and provider calls.
- Money accepted as decimal string or integer minor units (never binary floating point), return integer paise plus formatted display only at UI edge.
- Timezone, locale, currency, tax rule version and business date explicit; store UTC event time and local business date separately where needed.
- Pagination, stable sorting, rate limits, payload/file limits, correlation IDs, audit event and safe PII redaction.
- Error states distinguish validation, conflict, permission, unavailable provider and confirmed success; no ambiguous payment/filing status.

## P0 endpoint contract candidates

`POST /sales` (sale + lines + tenders + idempotency key); `GET /sales/{id}`; `POST /sales/{id}/returns`; `POST /payments`; `GET /reports/daily-close`; `POST /inventory/receipts`; `POST /inventory/adjustments`; `GET /exports/accountant`. Exact shape should be finalized from stories and schema migration, not duplicated in front-end code.

## Testing gaps

No OpenAPI contract, API integration suite, idempotency concurrency suite, cross-tenant route matrix or e2e POS suite is present in current snapshot. Build these before claiming vertical slice complete.
