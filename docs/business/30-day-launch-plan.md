# First 30-day plan — discovery to pilot readiness

**Start:** 2026-12-19 · **Objective:** earn credible pilot commitments and validate one local workflow, not promise a public launch or profitability in 30 days. No live business deployment is currently approved.

## Days 1–3: baseline and trust

- [x] Verify target `kkkkk` and source BFO identity; make independent snapshot.
- [x] Run initial build/tests/audit and document architecture constraints.
- [ ] Re-run npm typecheck/test/build/audit after security override.
- [ ] Review login/rate limiting, tenant access matrix, seed/demo exposure, exact-money risks and hosting incompatibility.
- [ ] Identify and approach a real CA/GST reviewer and security/privacy counsel; record engagement only when agreed.

**Deliverable:** source audit, risk register, no unverified marketing claims.

## Days 4–10: customer discovery

- Attempt 25 qualified retailer/trader conversations, aiming for 8 observed workflows; compare electrical/building-supply and home-goods segments.
- Ask for current process and redacted invoices/exports only with consent and safe storage; do not ingest live records into prototype.
- Record actual task timings, device/printer/network setup, accountant handoff, switching barrier, price and counter-evidence.

**Gate:** do not commit to segment if no repeated urgent problem is observed.

## Days 11–16: concept and pricing tests

- Build clickable test flow from real findings, using only fictional data.
- Conduct at least five usability sessions with cashier/owner/accountant roles, record results and consent.
- Obtain competitor quotes for identical 1-store/2-user scenarios.
- Present transparent pilot price options and seek written paid intent; avoid implying all features exist.

**Gate:** choose one workflow and beachhead with reasons and confidence.

## Days 17–24: pilot-quality vertical slice

- Define exact money representation, tax fixture scope, invoice/return state machine and accounting event map.
- Implement only approved vertical slice after architecture and domain review; add tests with each change.
- Create a development/demo tenant only; set up backups and prove restore. Keep source repo public/demo credentials out of production.
- Address high-priority authentication, permission and tenant data isolation issues.

**Gate:** no real customer data before security and restore tests pass.

## Days 25–30: pilot decision

- Demonstrate in shop with a written pilot script and sanitized data.
- If safety gates pass, onboard a very limited paid pilot with written support/exit scope; otherwise recruit design partners and defer real data.
- Review actual paid commitments, total support hours, defect counts, task success and customer feedback.
- Decide continue/change segment/pause based on thresholds; update runway and scenario model.

## Pilot readiness checklist

- [ ] Human review of GST/accounting fixtures.
- [ ] Exact-money and financial reconciliation tests.
- [ ] Tenant isolation and role negative tests.
- [ ] Backups and restore evidence.
- [ ] Clear real-vs-demo environment, secrets and reset endpoint protections.
- [ ] Privacy notice, data processor review, consent, retention/export/deletion policy.
- [ ] Data migration diff/report and customer sign-off.
- [ ] Support coverage and incident escalation.
- [ ] Written pilot agreement and price.
- [ ] Verified ability to remove/export customer data and handle account closure.

A goal of 10–20 pilot shops is a founder target only after gate passage; it is not a forecast or guarantee.
