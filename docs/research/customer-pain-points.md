# Customer pain points — hypotheses and discovery plan

**Research date:** 2026-12-19 · **Status:** hypotheses only. No retailer interview, survey or customer-review coding has yet been conducted. These are not findings or quoted customer complaints.

## Problem hypotheses to test

| Hypothesis | Why it matters | Evidence needed | Confidence now |
|---|---|---|---|
| Counter staff need a fast sale flow despite intermittent connectivity. | A delayed sale or duplicate sync can lose trust and money. | Observe checkout under poor network; time a 5-line bill; test recovery/retry. | Low; user requirement and product-category need, not local evidence. |
| Owners cannot easily see which receivables need follow-up and what cash is realistically expected. | Collections drive working capital; status labels alone can be insufficient. | Review actual customer ledger and follow-up process; compare aging to receipts. | Low. |
| Stock counts diverge after returns, purchases, manual adjustments and branch transfers. | Stockouts, shrinkage and missed margin affect daily operations. | Shadow stock count and reconciliation; sample records and return flow. | Low. |
| Existing invoice and accounting tools create duplicate entry between shop and accountant. | Re-entry costs time and causes mismatch before returns. | Map data export, CA handoff and correction loops; quantify repeated fields. | Low. |
| Switching is constrained by historical data and fear of losing trusted books. | Adoption requires migration, reconciliation and a reversible trial. | Ask for an anonymized export, trial import and owner acceptance criteria. | Low. |
| Users need regional language, large controls and onboarding in context. | Retail counter users vary in software familiarity. | Run Marathi/Hindi usability tests on actual devices and shop floor. | Low. |
| Retailers want low sticker price but may pay for reliability/support. | Predicts sustainable packaging and channel economics. | Price interviews with actual alternatives/invoices; paid pilot rather than hypothetical intent. | Very low. |

## 20 structured shopkeeper interview questions

1. Walk me through the last sale you billed, from customer request through payment and stock update.
2. What device, app or paper did you use at each step?
3. How many line items did that bill have and how long did it take?
4. What happens if the network or power fails mid-sale?
5. Tell me about the most recent invoice, payment or inventory mistake; what caused it and how was it corrected?
6. How do you record cash, UPI, card, credit and split payments?
7. How do you know what a customer owes and when to follow up?
8. How are returns, exchanges, discounts and credit notes handled?
9. How are purchases entered and compared to supplier bills?
10. How do you count stock, handle variants/batches/expiry, and adjust discrepancies?
11. What do you check before reordering, and who decides quantity?
12. Which reports do you look at every day, week and month?
13. What work is repeated by your accountant/CA, and what files do they request?
14. How are GST decisions checked and returns reviewed/filed today? Who is accountable?
15. What is hardest about your current software? Show the screen/workaround if possible.
16. What do you value most about it and would miss if you switched?
17. Which functions must work offline and on which device/printer/scanner?
18. What would a safe migration require? What history must remain accessible?
19. What do you pay today across software, support, accountant time, hardware and add-ons? May we see a redacted invoice or renewal quote?
20. What specific outcome would justify changing tools, who approves it, and what would block a paid 4-week pilot?

### Interview method

Recruit across independent retailers, wholesalers and accountant referrals. Ask about the last real event, observe a workflow with permission, request anonymized artifacts, and record disconfirming evidence. Do not lead with features or say our software is already compliant. Store contact details separately from research notes, use consent, and do not upload tax documents to AI tools without approval.

## Customer survey framework

- Business type, staff/counters/branches, typical sales mix, SKU count range, GST registration status (optional), current systems, approximate invoice volume bands.
- Task frequency and severity: billing delay, failed sync, stock mismatch, overdue collection, supplier re-entry, report preparation.
- Importance vs satisfaction matrix on current system.
- Workaround effort in minutes/week and roles involved.
- Must-have device, offline and printer constraints.
- Switching barrier and migration confidence.
- Price sensitivity: randomized package descriptions and “too cheap / fair / expensive / impossible” intervals; follow with paid-pilot offer.

Do not collect GSTIN, bank details, customer identities or exact revenue unless a clear lawful research need, consent and secure data plan exist.

## App-store/review analysis: next evidence sprint

No review dataset was sampled in this pass. Next sprint should choose products and storefronts, set date windows and search terms, collect reviews in line with platform terms, remove personal data, tag themes/severity/workflow/device/app version, double-code a subset, publish counts and sampling limitations, and never fabricate a quote. Report only verifiable frequency and examples.
