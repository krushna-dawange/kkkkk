# Unit economics — metric definitions and experiment plan

No actual customer/cost data is available yet. Do not fill results with invented figures. Use the workbook assumptions as scenarios only.

## Definitions

- **MRR:** paid recurring subscription value normalized to one month, excluding GST, one-time onboarding, credit/refunds and unrecognized revenue.
- **ARR:** MRR × 12, a run-rate arithmetic—not booked cash or guarantee.
- **Logo churn:** paid accounts cancelled during period ÷ accounts at period start, adjusted for cohort/seasonality.
- **Gross margin:** recognized recurring revenue less direct cloud, database, OCR, messaging, payment, onboarding/support and service delivery costs, divided by revenue. Define treatment consistently.
- **CAC:** channel-specific paid acquisition and attributable sales labor / new paying accounts, including unsuccessful leads and setup where relevant.
- **CAC payback:** CAC ÷ monthly gross profit/account. Do not use revenue alone in numerator/denominator.
- **LTV:** expected gross profit over retention, only after sufficient observed cohorts; do not use a simple ARPA/churn ratio with tiny sample sizes as a fact.
- **Support cost/account:** fully loaded support hours × real labor cost + ticket/vendor costs, split onboarding vs steady state.
- **Activation:** account reaches defined first successful sale and correct export; do not count signup as activation.

## Data collection

Instrument consented product events with purpose limitation and retention; capture support tickets and onboarding hours; reconcile billing events to bank/processor records; segregate demo from live. Review by cohort, channel, segment and paid plan. Show sample size and confidence intervals for small cohorts.

## Decision thresholds (initial targets, not current results)

- Gross margin target >75% after assisted onboarding is standardized; if not, revise service scope or segment.
- CAC payback target <12 months only after actual cost data; pause paid acquisition if payback worsens or churn uncertainty is high.
- 8-week retained pilot cohort before broad acquisition; target not asserted as achieved.
- Support hours per account should decline as onboarding improves; if not, evaluate product complexity and price.
- No expansion decision based on LTV/CAC until at least multiple paying cohorts and renewal evidence exist.
