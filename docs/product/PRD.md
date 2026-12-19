# Product requirements — BFO retail business OS, MVP hypothesis

**Version:** 0.1 · **Date:** 2026-12-19 · **Status:** discovery draft, not approved for statutory or production use.

## Problem and target

Hypothesis: owner-managed inventory retailers/traders in Chhatrapati Sambhajinagar use separate counter billing, stock records and accountant books, and need a low-friction way to understand today's sales, stock, collections and review-ready books. Validate with interviews and observed workflows before committing resources.

**Beachhead to test:** one-site electrical/building-material or home-goods shops/wholesalers with 2–10 staff, inventory and an outside accountant. Compare the two categories and choose only after customer evidence. Do not target all listed industries at once.

## Product promise (conditional)

When each component is verified, BFO should record a sale once and give owner and accountant a traceable view of invoice, tender, stock movement and journal consequences. This PRD is not a current capability claim.

## MVP outcome

A cashier can create an itemized sale, calculate tax from a reviewed rule set, record one or more payment methods, issue a numbered invoice/receipt, and see inventory/ledger changes. If connectivity drops, the sale is either durable locally and later reconciled once, or the user is told clearly that it did not save. Owner/accountant can review source events and export data.

## In scope (P0)

1. Business workspace, accessible user roles and setup for location/currency/tax configuration.
2. Product/customer lookup, SKU/barcode input (scanner-as-keyboard initially), quantity, price, discounts and line removal.
3. Invoice calculation with explicit tax basis, place of supply and rounding; source of rule/review date visible to owner.
4. Cash/UPI/card/credit and split tender recording; no actual payment processor until authorized integration exists.
5. Invoice/receipt output, sequential number policy, cancellation/credit note path; no silent deletion after posting.
6. Stock ledger update for sale, return and reviewed adjustment; idempotent posting.
7. Double-entry journal effect in integer minor units; immutable event/audit record and correction workflow.
8. Simple daily sales, payment, stock and receivables reports with definitions and date range.
9. Migration/export (CSV) with reconciliation totals and backup/restore verification.
10. Offline-ready architecture only after acceptance tests can prove durability, conflict handling and duplicate prevention. Do not advertise offline before tests pass.

## Out of scope for first pilot

- Official GST return filing, IRP/e-invoice or e-way bill submission; tax advice; payment settlement; payroll; bank aggregation; marketplace sync; regulated pharmacy flows; generative AI estimates; full multi-company and manufacturing.
- Any feature requiring external authorization, provider contracts, legal interpretation or major operational support without approval.

## Success measures / gates

- Five-item checkout median <15 seconds in controlled task with representative devices; report p50/p90 and error rate.
- 100% reconciliation across invoice total, tender total, tax parts, stock movement and balanced journal in deterministic fixtures.
- 0 duplicate/lost transactions across retry/network drop/crash/reopen test suite.
- 0 cross-tenant reads/writes in permission and penetration tests.
- Restore test returns database and audit state to defined RPO/RTO; target RPO ≤24h and RTO ≤4h for pilot, subject to infrastructure proof.
- 5 paid-pilot commitments before broad build/marketing; 8-week retained usage before scaling acquisition.
- Target measured report: onboarding time, import differences, support hours/customer, active weekly shops, repeat weekly checkout and paid retention.

## Required user roles

- Owner: workspace, settings, financial overview, export, staff permissions.
- Manager: operations and reports within assigned location.
- Cashier: bill, tender, receipt, allowed return/hold actions; no accounting/settings admin.
- Inventory manager: receiving/count/adjustment with reason and review log.
- Accountant: explicit client assignment, book review/export, authorized correction proposal; no tenant owner or staff administration by default.

## Trust, safety and functional requirements

- Financial amounts use exact representation (integer paise or rigorously specified decimal), deterministic rounding rules and currency tests.
- Every write validates identity, organization, resource ownership, role and state transition on server.
- Posted entries are append-only; correct by linked reversal/credit/adjustment, never destructive rewrite.
- Client request retries are idempotent; invoice sequence collision/parallel counter issue has a database-enforced solution.
- Offline local storage, where implemented, is encrypted and bound to device/user; clear pending vs synced state; recovery after lost connection/app restart; export and revoke device.
- User-visible error provides safe next step and does not falsely show payment/filing success.
- Accessibility: keyboard-first checkout, screen-reader labels, focus management, large touch targets, contrast and clear locale/currency formatting.
- Privacy: collect minimum PII, use purpose notice, role-controlled documents, retention/erase/export process, provider review and incident response.

## Key risks / validation questions

- Are users willing to migrate from their current billing/accounting tool?
- Is offline truly must-have for the chosen local vertical and devices?
- Does accountant review happen in product or through a file export?
- Which product attributes, barcodes, variants and stock units dominate?
- Which tax scenarios are in-scope and who signs off?
- Can local support and data migration be priced profitably?

## Acceptance owner

Product accepts user flow; QA verifies automation; accountant/domain reviewer validates statutory fixtures; CTO signs security/data/reliability; CEO approves pilot scope and commercial offer. No one role alone can mark legal tax compliance complete.
