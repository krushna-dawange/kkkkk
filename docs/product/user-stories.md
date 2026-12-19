# Initial user stories — P0 retail slice

Each story is a discovery/build candidate, not a claim of current implementation.

1. **As an owner**, I can create a workspace and choose a location and default tax settings so the product has a clear business context.
2. **As an owner**, I can import products/customers and see validation errors plus row totals before saving so I can migrate safely.
3. **As a cashier**, I can search by name/SKU or scan a barcode to add an item quickly.
4. **As a cashier**, I can change quantity, apply permitted discounts and see a transparent subtotal/tax/total before tender.
5. **As a cashier**, I can record split cash/UPI/card/credit tender so the paid and outstanding amounts reconcile.
6. **As a cashier**, I can hold a bill and resume it without losing line data or creating a duplicate.
7. **As a cashier**, I can issue or reprint a saved invoice/receipt and share a customer copy without changing the financial record.
8. **As a cashier**, I can record a return or exchange linked to its original sale so stock and customer balance reflect the correction.
9. **As an inventory manager**, I can receive a supplier purchase against a source document and see the exact stock movement.
10. **As an inventory manager**, I can adjust a physical count only with a reason and audit entry.
11. **As an owner**, I can see sales by tender, open receivables and low stock for a chosen period, with definitions and transaction drill-down.
12. **As an accountant**, I can review/export a period and trace totals back to source invoices and journals.
13. **As an owner**, I can export all my business records in a documented format and verify a checksum/row count.
14. **As a user**, if the network fails, I can see whether the transaction is saved locally, pending sync or failed, and recover without duplication.
15. **As a manager**, I can restrict cashier actions and see who performed sensitive changes.
16. **As a business owner**, I can cancel a draft, but a posted document requires an auditable reversal or credit workflow.

## Priority order

Stories 1–7 plus 11–13 form the initial counter/finance loop. Stories 8–10 require robust inventory/return accounting and should follow the core invariant work. Story 14 is a release blocker for any offline claim, not a nice-to-have. Story 15 is required before multi-staff pilot. Story 16 is a financial integrity invariant.
