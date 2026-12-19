# Design system — initial concept aligned to supplied Retail360 reference

**Status:** specification draft; no visual usability validation completed. The supplied screenshot is inspiration, not a source code asset or feature proof.

## Visual direction

A confident, calm operations cockpit with near-black surfaces and warm orange used sparingly for the primary action and active navigation. Keep the user's counter and financial state legible; do not let chart chrome obscure daily work. Use orange as action/highlight, not red/error. Distinguish warnings, success and destructive actions with shape, labels and accessible colour contrast as well as hue.

## Proposed tokens

| Token | Value (draft) | Use |
|---|---|---|
| `surface-0` | `#0B1016` | App canvas |
| `surface-1` | `#111820` | Sidebar/top-level panel |
| `surface-2` | `#171F29` | Cards/terminal |
| `surface-3` | `#202A35` | Hover/input/raised state |
| `border` | `#2A3541` | Dividers and table lines |
| `text-primary` | `#F4F6F8` | Primary copy |
| `text-secondary` | `#A7B1BC` | Supporting labels |
| `text-muted` | `#778491` | Hints only, maintain contrast |
| `brand` | `#F97316` | Primary action / active indicator |
| `brand-hover` | `#EA650B` | Hover / pressed |
| `success` | `#49B87C` | Paid/in-stock/online with text label |
| `warning` | `#E9A23B` | Low stock/pending with text label |
| `danger` | `#E26B6B` | Destructive/overdue/out-of-stock with text label |
| radius | 8/12/16 px | Inputs/cards/modal hierarchy |
| spacing | 4px base | 4, 8, 12, 16, 24, 32 px rhythm |

Contrast and Indian/brand state colors must be checked with WCAG 2.2 AA test tools and real displays. The screenshot has dense dark UI; do not reproduce illegible small text.

## Type and number rules

- Use bundled local font if licensed and available; do not require remote Google Fonts at runtime.
- Numerals use tabular figures for dashboards/totals.
- Currency shown in INR with `₹`, Indian grouping where appropriate; tax rates and `paise` precision visible in detail.
- Use dates in user's locale but show unambiguous invoice date; store business timezone explicitly.
- Minimum 14px body text in primary work areas; compact tables must remain zoomable/accessible.

## Component families

Button (primary/secondary/quiet/danger), nav item, workspace switcher, search/command bar, store/date filters, KPI card with definition, chart + accessible data table, POS terminal/cart, payment method tile, status chip (text+icon), product row with stock status, invoice table, alert item, modal/drawer, toasts, online/offline/sync badge, empty/error/loading/skeleton states, currency/date/quantity field, tax breakdown, audit timeline, keyboard shortcut hint.

## Motion and input

Subtle 120–180ms state changes; no animation on critical number updates or reduced-motion preference. Full keyboard navigation, visible focus, scanner input, Enter-to-select, Escape-to-close, shortcut conflict handling, touch targets ≥44px. Confirm destructive void/refund actions and explain consequences.
