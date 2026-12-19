# Regulatory and compliance research register

**Research date:** 2026-12-19 · **Status:** orientation only, not legal or tax advice. A qualified Indian CA/GST practitioner and counsel must review product rules, customer applicability and launch obligations.

## GST / e-invoice

- GSTN's e-invoice overview describes reporting notified GST documents through an Invoice Registration Portal (IRP), obtaining an IRN and QR code; it states currently notified aggregate turnover threshold of ₹5 crore and above from 1 August 2023, with exemptions and transaction/document scope. Threshold is not a substitute for checking the current notifications and taxpayer applicability. Source: [GSTN e-invoice overview PDF](https://tutorial.gst.gov.in/downloads/news/e_invoice_overview.pdf), [GSTN e-Invoice portal](https://einvoice.gst.gov.in/einvoice/dashboard).
- Product implications: rule-version governance; invoice schema validation; deterministic tax calculation; status and cancellation evidence; no claim of direct filing until authorized provider/IRP integration and production approval are proven; provide export/workpaper review meanwhile.
- E-way bill threshold, exceptions, distance/vehicle, validity and state-level practices require independent current-rule verification. Do not implement from blog summaries.
- GSTR-1, GSTR-3B, ITC and GSTR-2B are distinct statutory/data workflows. A book-side purchase tax figure or match is not an entitlement to claim ITC. The present BFO README accurately labels its returns as workpaper estimates and manual filing confirmation.

## Personal data / privacy

- MeitY's DPDP Act 2023 text states its scope and consent/purpose provisions: [official Act PDF](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf). Government's published [DPDP Rules 2025 notification](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) is an official source. Commencement and transitional provisions are staged; counsel must map the provisions in force on each launch date rather than assume blanket immediate applicability.
- Product data can include owner/staff/customer contacts, user accounts and transaction documents. Build purpose limitation, data inventory, consent/notices, processors/vendor register, least privilege, encryption, deletion/retention, export, access/correction workflows, breach response and incident logging. Financial record retention obligations may conflict with deletion requests; counsel must design the policy.
- Review cross-border processing, OCR/AI document processors, backups and support access with vendors and counsel. Do not upload customer invoices to an unapproved model or provider.

## Security / platform obligations

- No stored GST portal passwords or OTPs; use only authorised integration flows.
- Protect tenant boundaries in every server action/API; database row policies and test cases should enforce organization scoping.
- Enforce strong credential policy, login throttling, MFA for privileged users, session invalidation, audit trails and secure secret rotation.
- Verify statutory invoice numbering, audit, e-invoice, e-way bill and electronic record requirements with practitioners before issuing live documents.
- Review payment, messaging and bank integrations' provider terms, user consent, webhook signature and financial reconciliation.

## Evidence / confidence

| Topic | Source | Evidence class | Confidence / caveat |
|---|---|---|---|
| e-invoice overview and published threshold | GSTN PDF/dashboard above | Official GSTN public information | High for what source states on retrieval; subsequent notifications still need checking. |
| DPDP Act text | MeitY official Act PDF above | Statutory text | High for text; legal interpretation and commencement need counsel. |
| DPDP Rules 2025 | MeitY official rules PDF above | Official notification | High for text; transitional dates and applicability require counsel. |
| E-way bill exact workflows | Not yet fully reviewed from current official rules | Open research | Low until source-by-source verification. |
| BFO return/OCR legal readiness | Repo README, source inspection | Internal implementation documentation | Not a legal determination; filing is not integrated, OCR requires review/provider. |

This register must be refreshed before pilot, before any tax feature release and after a notified change. Every rule implementation should link to a source/version, test fixture, reviewer and effective date.
