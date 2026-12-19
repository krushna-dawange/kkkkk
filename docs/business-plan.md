# Ledgerly: market and business plan

**Prepared:** 19 December 2026 · **Initial geography:** India, starting with Pune/Maharashtra · **Stage:** product hypothesis + clickable UI prototype, not a launched business

> This is a desk-research snapshot and a planning hypothesis, not a legal opinion, a tax determination, audited market sizing, or a guarantee of revenue. Competitor plan prices and tax rules change; verify directly before making a commercial or compliance decision. The product prototype has no real integrations and must not be used for filing or issuing tax invoices.

## 1. Executive decision

Do not attempt to ship a giant ERP suite on day one. Start with **owner-led wholesalers and multi-counter specialty retailers** who sell physical goods, need stock and receivables in one view, and currently bridge a phone-first billing app, spreadsheets and their accountant's desktop books. Offer a trustworthy, quick-to-learn billing and cash-collection product, then expand into purchasing, reconciliation and multi-location controls only after the initial segment shows retention and willingness to pay.

The market already has mature incumbents with broad feature lists and established accountant relationships. A generic “everything, but better” claim is not defensible. The opportunity to validate is operational quality: a guided setup, a dependable counter workflow under intermittent connectivity, a reliable stock/invoice trail, understandable overdue follow-ups, and frictionless accountant handoff/export. Trust, correctness and portability are the product.

**Proposed positioning:** “Know what sold, what is in stock, and what money is still yours to collect — without fighting your software.”

## 2. Market shape and user pain

### Initial customer profile

- Owner-managed retailer/wholesaler with 1–3 locations and roughly 1–10 staff; validate actual size bands in interviews.
- Typical jobs: quote/order → tax-aware invoice → collect cash/UPI/credit → update stock → reconcile outstanding → hand clean records to accountant.
- Needs may include Hindi/Marathi support, thermal printer/barcode use, mobile/desktop access, GST and HSN/SAC fields, customer-specific rates, returns, and an accountant export.
- Buyer: owner/partner. Daily users: counter staff, bookkeeper, inventory lead. Influencers: CA/accountant, local reseller and payment provider.

### High-priority pains to validate, not presume

1. Billing has to remain fast when the network is poor; errors and duplicate bills cost trust.
2. “Paid / pending / overdue” does not answer which customer to call or when cash will land.
3. Stock and billing drift apart due to returns, purchases, stock adjustments and multiple counters.
4. Setup and migration feel risky; owners worry they will lose their historical records or become locked in.
5. GST-related data entry is repetitive; software must make the process legible without pretending to replace a qualified accountant.
6. Staff permissions, edit history, backups and recovery are make-or-break for adoption and accountability.

**Discovery gate:** 25 structured interviews (10 retailers, 10 wholesalers/distributors, 5 accountants), 8 observed workflows, 5 paid pilots. Ask for actual artifacts and observe last week's invoice/stock/reconciliation process. Avoid asking only “would you use this?”

## 3. Competitor map (public product pages, snapshot date above)

| Competitor | Strengths from its public offer | Likely strategic gap to test with users | Current public pricing signal* |
|---|---|---|---|
| **Zoho Books** | Broad cloud accounting: invoicing, expenses, banking/reconciliation, inventory, reports, GST workflows and tiered plans; strongest fit for service businesses and firms wanting accounting depth. | Broader surface can feel like more than a small shop needs; validate setup complexity and offline/counter needs rather than assuming weakness. | Free tier shown; Standard ₹749/org/month billed annually, Professional ₹1,499, Premium ₹2,999, before local taxes. [Official pricing](https://www.zoho.com/in/books/pricing/) |
| **TallyPrime** | Established accounting workflow, offline desktop use, inventory and tax/compliance features, and a large accountant familiarity moat. | Desktop-first workflow and ownership/update/cloud-service decisions may be a mismatch for teams that expect mobile-first collaboration; verify in customer tests. | Tally's product page advertises Silver from ₹750/month + GST, and perpetual licence; price and service conditions vary by term. [Official GST product page](https://tallysolutions.com/gst-software/app/) |
| **Vyapar** | Local-market billing, stock, GST workflows, barcode/POS capabilities, and online/offline usage across device types. | Competing on feature count is hard; look for segment-specific purchasing controls, reconciliation, data portability and team permissions. | Official retail page displays annual plans including Silver ₹3,799 and Gold ₹4,099; confirm live checkout and applicable tax. [Official retail product page](https://vyaparapp.in/free/billing-software-for-retail-shop) |
| **myBillBook** | Phone-first invoicing/inventory, multi-device access; higher plan adds e-invoicing, e-way bills, POS and multiple users. | Some useful workflow capabilities are tier-gated; test buyer appetite for a simpler predictable plan and better accountant collaboration. | Its pricing page currently lists Plus ₹3,490/year and Pro ₹3,990/year billed annually; Pro Max starts at ₹570/month billed yearly. [Official pricing](https://mybillbook.in/pricing-plans) |

\*Public prices are point-in-time vendor-listed amounts, not a like-for-like total-cost comparison. GST, discounts, user counts, device/edition limits, renewal conditions and plan details differ. Recheck vendor pages before publishing price comparisons.

### Competitive implication

Competitors already advertise invoicing, stock and GST. “We have GST billing” is table stakes. Win by narrowing the first customer's job and making the complete loop unusually dependable: **sell → collect → restock → reconcile → share with accountant**. Do not claim guaranteed tax compliance, direct government filing, official API access, AI accuracy, uptime or offline sync until each has been independently implemented and tested.

## 4. Product strategy and roadmap

### Wedge and first segment

Initial niche to test: **Pune-area specialty-goods wholesalers and multi-counter retailers** with recurring B2B customers, stock on hand and one accountant. Interview across home furnishings, building/electrical supplies and packaged-goods distribution; choose one vertical after the observed workflows, not before. Segment should have enough repeatable workflows to sell and support, without the deep regulated complexity of pharmacy/healthcare on day one.

### Build order

**Phase 0 — validate (weeks 1–3)**
- Interviews and in-context workflow studies; landscape alternatives and switching barriers.
- Prototype test for invoice creation, returns/credit notes, stock adjustment, payment entry, and accountant export.
- Paid concierge pilot using existing lawful tools; no fake automated compliance.
- Success gate: 5 businesses agree to pay for a pilot, 3 give usable data/process access, and owners accept the migration/backup plan.

**Phase 1 — safe MVP (weeks 4–12, after discovery)**
- Business setup; item, customer and tax masters; role-based access.
- Quotations and invoices, sequential number policy, credit/debit note and cancellation flows.
- Inventory ledger for sale, purchase, returns, transfer and adjustment, with explainable movement history.
- Payment ledger, partial payments, due-date reminders (consent-based), receivables aging and daily close.
- Accountant-friendly exports (CSV first; verified import/export format next); immutable audit events and recoverable backups.
- Web first with responsive mobile workflow; add a documented offline queue only after conflict/idempotency behavior is designed and tested.

**Phase 2 — trustworthy operations**
- Purchase orders and supplier bills; bank statement import/reconciliation; multi-location; barcode/thermal printer integration; staff activity and approval controls.
- Gujarati/Marathi/Hindi localization, where research supports it; customer-specific price lists; migration tool with reconciliation report.
- Security review, operational monitoring, support runbooks, data export and deletion flows.

**Phase 3 — integrations and scale**
- Payments, messaging, GST/IRP/e-way bill integrations only through authorized providers and approved credentials, with sandbox tests, consent, error handling and clear user confirmation.
- Integration partnership and API strategy; vertical templates; accountant console only if adoption warrants.
- Build or buy payroll, ecommerce, advanced procurement only when customer demand and unit economics justify expansion.

**Non-negotiable from the outset:** tenant isolation, least privilege, encryption in transit/at rest, backups with restore drills, tamper-evident audit history, idempotent writes, observability, migration/export, incident response, privacy-by-design, and accessibility.

## 5. Business model and path to revenue

### Hypothesis to test

- **Starter:** free trial or low-cost single-user plan for discovery/acquisition, with bounded business count or workflow volume rather than trapping customer data.
- **Growth:** ₹499–₹799 per business/month, billed monthly or annually, for inventory, payments/receivables, export and accountant access. Pricing is a test range, not a final price. Compare willingness-to-pay against the customer's current costs and time saved.
- **Team:** ₹1,499–₹2,499/month for multi-user, branches, permissions, activity controls and advanced reporting.
- **Add-ons:** paid assisted migration/onboarding, premium support, additional locations, payment/messaging integrations. Disclose any provider charge; don't monetize customer data or hide fees.

### Illustrative operating math, not a forecast

At an assumed blended subscription of **₹699/month**, 100 paying accounts produce **₹69,900 MRR** (before GST, payment fees, support, infra, refunds, acquisition and payroll); 500 accounts produce **₹3,49,500 MRR**. This is revenue arithmetic, not profit. One-month profitability is not a responsible promise: product trust, distribution, support, compliance and retention take time. Test a **gross margin above 75%** after early onboarding stabilizes; track support hours/account, acquisition cost, churn, payback and expansion before hiring aggressively.

### Sustainable go-to-market

1. Founder-led design partners and neighborhood business associations; observe real workflows.
2. Accountant/CA and bookkeeping partners with demo environment, migration checklist and customer-controlled exports; no referral payment that compromises professional independence.
3. Vertical-specific demos, practical Hindi/Marathi onboarding, in-person workshops and searchable how-to content.
4. Free read-only invoice/stock templates or calculators as acquisition, with no deceptive tax advice.
5. Referral credit after a referred account remains active and paid; test economics and abuse risk.
6. Paid onboarding for historical data cleanup and staff training; separately scoped and transparently priced.

## 6. Team: roles, not imaginary hires

A real launch needs a small accountable core before a large “team”:

- **Founder / GM:** customer discovery, positioning, cash discipline, hiring and final product calls.
- **Product lead / designer:** research synthesis, workflows, usability, product analytics and accessible UI.
- **2 full-stack engineers:** tenant-safe backend, frontend, integrations, testing and release reliability.
- **QA / automation engineer:** invoice/tax calculations, edge cases, browser/device coverage, regression and backup-restore exercises.
- **Implementation & customer success lead:** onboarding, migration, training, help-center and churn feedback.
- **Bookkeeping/GST domain advisor (contract):** review domain assumptions and changes; not a substitute for legal advice or a tax filing authority.
- **Security/privacy reviewer (contract):** threat model, data retention, access controls, incident process and vendor review.
- **Growth operator (founder-led initially):** channel tests, local partnerships, conversion and retention measurement.

Use a small core plus carefully scoped advisors and service providers. Do not staff a large organization before product-market evidence. No individual or “AI team” can responsibly promise universal success or revenue in one month.

## 7. Metrics and decision gates

**Activation:** time from signup to first valid invoice; percent importing items/customers; first-week active businesses.

**Value:** weekly active businesses; invoices/business/week; share of invoices with payment status; stock variance; time to produce accountant export; owner-reported time saved.

**Reliability/trust:** duplicate invoice rate; data-loss incidents (target zero); sync conflict rate; invoice edits after issue; failed backup/restore; support tickets per 100 accounts; severity-one incidents.

**Commercial:** free-to-paid conversion, monthly logo churn, net revenue retention, gross margin, CAC by channel, payback period, annual renewal and support cost/account.

**Gates:** do not scale paid acquisition until (a) 10+ paying pilots, (b) 8-week cohort retention evidence, (c) successful restore test, (d) no unresolved critical security issues, and (e) a repeatable onboarding path that does not require founder rescue every time.

## 8. Compliance, privacy and operating risks

- **GST and e-invoicing:** GSTN's public overview says e-invoicing applies to eligible taxpayers at the notified ₹5 crore-and-above threshold, with exemptions and scope conditions; GSTN notes reporting to an IRP for IRN/QR code. Applicability and formats must be checked against current official notifications and each business's circumstances. Source: [GSTN e-invoice overview (PDF)](https://tutorial.gst.gov.in/downloads/news/e_invoice_overview.pdf) and [GSTN e-Invoice portal](https://einvoice.gst.gov.in/einvoice/dashboard). Never infer that a successful UI calculation equals legal compliance.
- **Rule changes:** tax rates, invoice fields, thresholds, return APIs and deadlines can change. Use versioned rule sets, an accountable reviewer and documented release notes; advise customers to confirm with their CA.
- **Data protection:** financial, contact and transaction records are sensitive. Minimize collection; obtain valid purpose/consent; document processors; provide access/correction/export/deletion processes; establish retention, breach response and vendor security review. Get India counsel to assess applicable DPDP Act/rules and sectoral duties before launch.
- **Integration authorization:** do not scrape or automate portals, store passwords/OTPs, or claim GSTN/IRP/NIC connectivity absent authorized access and a partner/production approval path.
- **Availability and offline:** local-first raises encryption, device-loss, duplicate-write and multi-device conflict questions; it is not merely caching a form.
- **Fraud and billing disputes:** require permission controls, sequence protection, immutable event history and recoverable void/credit workflows.
- **Competitive pressure:** price alone invites churn. Track workflow depth, switching ease, partner reach and support responsiveness.
- **Founder concentration:** document runbooks, rotate operational ownership, test recovery and keep customer exports usable.

## 9. Current prototype assessment

The root `index.html` demonstrates the intended dashboard language and clickable user journey: dashboard, invoice/customer/stock views, create invoice with line items and illustrative GST, status changes, search, CSV export, and localStorage persistence. Its numbers and GST rates are seeded examples. It is intentionally static: no auth/database, cross-device sync, GST validation, actual GST calculation policy, stock posting, payment processing or invoice PDF. It is a design/flow artifact, not a launchable ERP.

## 10. Sources and validation discipline

- [Zoho Books India pricing](https://www.zoho.com/in/books/pricing/) — vendor plan/feature details.
- [TallyPrime GST software](https://tallysolutions.com/gst-software/app/) — vendor claims and advertised plan price.
- [Vyapar retail billing](https://vyaparapp.in/free/billing-software-for-retail-shop) — vendor features and plan display.
- [myBillBook pricing](https://mybillbook.in/pricing-plans) — vendor plan details and pricing.
- [GSTN e-invoice overview](https://tutorial.gst.gov.in/downloads/news/e_invoice_overview.pdf) — official introductory overview; verify later amendments and relevant notifications.

Public marketing pages are not independent product audits. Feature gaps above are hypotheses for discovery, not established defects. Before publishing a competitor matrix, record the date, platform, plan, price basis, tax treatment and actual hands-on test evidence.
