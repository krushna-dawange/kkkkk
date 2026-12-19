# 12-month financial model — illustrative scenarios, not forecast

**Version:** 0.1 · **Date:** 2026-12-19 · **Actual revenue:** ₹0 evidenced in this repository; no paid pilot is claimed. **Data status:** every model input is an assumption, not observed business data.

## Model purpose

A scenario file supports discussion of runway and unit economics; it does not show guaranteed income or profit. `financial-projections.csv` contains formula-ready scenario rows with assumed opening accounts, net new accounts, churn, ARPA, variable cost/account and fixed costs. Replace every input with an approved quote, payroll/vendor quote, or actual measured month before using for investment decisions.

## Scenario assumptions

| Scenario | New paid accounts/month | Monthly logo churn | ARPA/month | Variable support/infra/account/month | Fixed operating cost/month | Acquisition cost/new paid account |
|---|---:|---:|---:|---:|---:|---:|
| Downside | 5 | 4% | ₹499 | ₹150 | ₹300,000 | ₹8,000 |
| Base hypothesis | 20 | 2% | ₹699 | ₹120 | ₹500,000 | ₹5,000 |
| Upside | 50 | 1% | ₹999 | ₹100 | ₹800,000 | ₹3,500 |

Fixed costs are illustrative planning placeholders, not a quote; no salaries, incorporation/legal, taxes, payment processing, refunds, travel, hardware, service-provider or contingency line is verified. Acquisition cost is not measured. “New paid accounts/month” means net additions before modelled churn; values are intentionally ambitious hypotheses to challenge with channel tests.

## Interpretation

Even 20 paid accounts at ₹699 ARPA yield only ₹13,980 monthly recurring revenue before tax/fees/costs. Reaching 100 accounts at that ARPA is ₹69,900 MRR before costs. These are arithmetic examples, not expected outcomes. The model is expected to show operating losses in early scenarios; the business needs runway, a lower-cost founder-led validation path, or materially better measured unit economics before scale.

Break-even account count, simplified, equals fixed monthly cost divided by (ARPA − variable cost − acquisition amortization per retained month). It is highly sensitive to churn, onboarding effort and channel CAC; include taxes and provider cost before relying on it.

## Finance controls

- Separate actuals from assumptions; attach date/source/owner for each input.
- Review cash runway monthly; do not count unpaid pilot interest as ARR.
- Include GST collected as liability, not revenue; use qualified accountant for company tax/accounting.
- Model annual prepayment refunds, churn, seasonality, implementation costs and bad debt.
- Do not hire or buy paid services based solely on the upside scenario.
