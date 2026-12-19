# Critical acceptance criteria

## P0 sale and tender

- Given a configured product and valid customer, when cashier scans/chooses products, the displayed description, SKU, price and configured tax data match the product record.
- Given an invalid quantity, missing product, disallowed discount or stale tax configuration, the sale is blocked with a clear actionable error and no stock/journal mutation.
- For every tax test fixture, currency arithmetic is deterministic to paise; intra-state and inter-state totals, discounts, rounding, reversals and invoice print fields reconcile exactly with the signed-off expected result.
- After save, invoice number is unique within its policy scope even under concurrent requests; request retry with the same idempotency key returns the same transaction, not a second sale.
- Sum of tenders equals paid amount; paid + outstanding equals invoice total; partial/overpayment conditions follow documented rules.
- Saved invoice is reprintable and includes required review-approved fields. It does not claim an IRN/portal filing unless a real authorized response is stored and verifiable.
- Sale transaction, payment, stock effect, journal and audit record commit atomically or none commit.

## P0 accounting and inventory

- Each journal has at least two lines, exactly one positive side per line, valid same-tenant active accounts and exact total debit=credit.
- Each posted sale, payment, return, purchase and correction maps to a reviewed accounting fixture; report totals agree to source ledger.
- A posted sale decrements the correct location's stock once; linked return/credit behavior has a tested reverse path.
- Negative stock, oversell, fractional unit, unit conversion, concurrent sale and stock count behavior follow explicit policy and are tested.
- No posted accounting/inventory event can be hard-deleted by a UI/API path; corrections link to prior event, actor, reason and timestamp.

## P0 role and data isolation

- Unauthenticated, disabled, expired and unknown roles fail closed.
- For every API/route, a user in tenant A cannot list/read/update/export tenant B data by changing IDs, query params, body, route path or organization header.
- Cashier cannot change users, tax settings, journal mappings or tenant configuration; accountant access is explicit and revocable.

## Offline claims (release gate)

- A completed sale persists on device across reload/app restart while disconnected; saved/pending/failed states are distinguishable.
- Reconnect with retries does not duplicate invoices, payments, journals or stock movements.
- Conflicting edits are surfaced and resolved by a documented rule; no silent last-write-wins on money or stock.
- Device clock skew, partial sync, expired login, device removal, storage quota, interrupted upload, and lost-device recovery are exercised.
- End-to-end test compares offline and server ledgers before/after sync; discrepancy count must be zero.

## Performance / usability target

- On agreed test hardware and catalog fixture, 5-item sale task p50 <15s and p90 <25s; minimum 10 representative test users, timestamped screen recording only with consent.
- Search first usable result <300ms p95 for target catalog on reference device (offline/local search); server dashboard p95 <1.5s at agreed pilot load. Measure, do not infer from local dev.
