# Core user flows

## A. First workspace setup

Create owner account → verify contact and MFA where supported → business identity/location/timezone → tax registration choice and accountant guidance → add first product/customer → import preview or skip → test invoice/receipt → explain backup/export/privacy and demo-vs-live state.

## B. Counter sale (P0)

Choose store/register → scan/search product → edit quantity/discount (permission + reason) → select customer or walk-in → confirm line and tax breakdown → choose cash/UPI/card/credit/split tender → show amount paid/change/due → commit once → print/share/reprint → stock/journal/report update → show synced/offline status.

Failure branch: if save is uncertain, prevent blind repeat sale; query idempotency status or show “check status” with receipt reference. Never claim payment settled when only recorded locally.

## C. Return/exchange

Find original sale → select lines/quantity/reason → calculate return/tax under approved rule → choose restock/quarantine/wastage disposition → record refund/store credit/exchange tender → link reversal/credit note/journal/stock move → audit actor and reason → provide customer document.

## D. Purchase receive

Select supplier → invoice reference/date → add/scan lines and tax → match product or create with review → receiving location and quantity → compare totals → save supplier bill/payment terms → update stock/cost/ledger → export/review. OCR is an assist only; user verifies every field before commit.

## E. Accountant review

Owner grants named accountant a limited organization scope → accountant reviews period and exceptions → export supporting invoices/payment/ledger/tax workpapers → accountant marks reviewed or requests correction → correction creates linked event → owner sees final status. Never represent “reviewed” or “workpaper ready” as official return filed.

## F. Offline / sync (not implemented)

Grant authenticated device offline scope → create transaction durably with local ID → show locally saved/pending → reconnect and send idempotent event → server validates and acknowledges → update authoritative status → expose conflicts for explicit resolution. Do not offer until fault-injection tests pass.
