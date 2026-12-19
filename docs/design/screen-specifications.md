# Screen specifications — overview, POS and operating tables

**Reference:** user-provided Retail360 screenshot (dark canvas, orange highlights, left nav, all-channel KPI/chart area and fixed POS/alert rail). These specs adapt the visual pattern to BFO; no feature completion claim.

## 1. Overview dashboard

- Header: breadcrumb/page title, date range, active store, export (role permission), notifications, profile.
- KPI row: net sales, order count, average order value, gross profit only if source/cost calculations are reconciled; state period/comparison and show definition on hover/focus. Avoid “gross profit” if inventory costing is incomplete.
- Main charts: sales over time with comparison and channel split only when channel data exists; accessible alternative table and date filter.
- Inventory table: top items, SKU, category, on-hand, status, value only if cost basis is reliable; tabs for all/low/out.
- Right rail: POS Terminal quick sale/scan-and-pay, currently selected cart, subtotal, discount, total, payment selection; transaction is a draft until saved. Alerts include severity/time and deep link.
- Empty, loading, error, no permission and offline states must explain next step. Use realistic but clearly fictional seed data in demo.

## 2. POS terminal

- Search by product name/SKU; scanner-ready focused input.
- Cart rows include item/variant, tax class, unit, quantity stepper, line amount and remove action; keyboard reachable.
- Customer / walk-in, tax place-of-supply, discount permission and note are visible.
- Sticky total area: subtotal, discounts, CGST/SGST or IGST, round-off, total, paid and balance.
- Payment buttons (cash, UPI, card, credit) open data-entry/confirmation, not pretend gateway processing.
- Primary button says “Save & print/share” only after local/server persistence; status text distinguishes recorded tender from external settlement.

## 3. Inventory list

Search/filter by store, category, low/out, batches/variants if supported; SKU/barcode, stock quantity and unit, reorder alert, product photo, movement history; actions are permission controlled. Any stock adjustment requires reason and records actor/source.

## 4. Invoice/detail and audit

Document timeline, customer, dates, lines, tax breakdown, tender allocations, balance, receipt/download, source events and correction links. Show manual workpaper/filed statuses distinctly; if filing not verified, clearly state “not submitted by this system.”

## 5. Accessibility & performance checks

Test 320px/375px mobile, 768px tablet and 1440px desktop; zoom 200%, keyboard-only, screen reader, high contrast and reduced motion. POS path should be one-hand/touch usable; dashboard should not require hover for meaning. Measure LCP/interaction and search latency on reference hardware, not just localhost.
