# Offline billing and sync architecture — proposal, not implemented

Offline-first is a hard promise only after data persistence, replay, duplicate prevention, conflict handling and recovery are proven. The current BFO snapshot has no durable offline sales queue; do not sell this capability yet.

## Proposed event lifecycle

1. Client obtains a time-bounded offline workspace grant and encrypted catalog/pricing/tax configuration; server signature/version and expiry are visible.
2. Client creates an immutable local sale event with a random UUID/idempotency key, device ID, actor, local sequence, catalog/tax snapshot, timestamp and currency amounts in paise.
3. Local storage transaction atomically saves invoice draft/final intent, tender, stock reservation/decrement intent and audit event before displaying “saved offline.”
4. Outbox sync submits the same event key after reconnection, with retry/backoff and server acknowledgment; duplicate key returns original authoritative result.
5. Server validates permissions, configuration version, number reservation, current policy, stock/credit limits and idempotency before committing journal/stock/payment atomically.
6. Client reconciles server document number/status and marks local event synced. Rejects require visible resolution; never silently discard or rewrite monetary details.

## Conflict policy questions to resolve

- Invoice numbering offline: reserve number ranges per device/register with expiry and cancellation audit, or use server-assigned number on sync and reprint? Legal/accounting review required.
- Product price/tax change while device is offline: capture authoritative version; reject/hold if stale past policy rather than mutate old sale.
- Concurrent stock depletion: block/reserve, permit negative stock with an explicit permission, or queue exception? Business and vertical-specific policy.
- Concurrent customer edits/credit: field-specific merge only; financial fields need explicit version conflict.
- Refund/void and returns: require source document and online/approved path unless controlled local evidence exists.

## Threat/recovery controls

- Encrypt local DB and keys with platform secure storage; clear data on revocation/wipe; avoid shared unsupervised devices.
- Persist queue across browser crash; use durable IndexedDB transaction semantics and quota checks.
- Protect request integrity; device registration/rotation, clock-skew tolerance and stale session behavior.
- Status UI distinguishes `saved locally`, `sync pending`, `synced`, `needs review`, `failed`; no fake “paid/filed” success.
- Export encrypted pending transactions for recovery; documented owner/support recovery procedure.
- Backups, device removal, offline theft, local storage corruption, out-of-order events and duplicates all tested.

## Required test matrix

Network cut before save / after local commit / mid-upload / after server commit before ACK; app refresh/restart; duplicate retry; two registers selling last item; stale tax catalog; device clock skew; expired session; disk quota; server outage; conflict resolution; restore and replay. Compare source event count, invoice count, tender count, journal balance and inventory movement before/after each scenario.
