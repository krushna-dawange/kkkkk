# Navigation architecture

## Primary app frame

- Left navigation: Overview, Sales, Orders, Customers, Products, Inventory, Suppliers, Pricing/Promotions, Stores, Staff; channel group for Online Store/Mobile App/Marketplaces only when implemented; system group for Reports/Integrations/Settings.
- Header: menu for compact/mobile, global search, active store/workspace selector, current date range, notifications, help and user/role menu.
- Main content: page title/definition, primary action, contextual filters, body.
- Right rail at wide desktop: POS terminal/alerts where space permits; never squeeze core data table below readable width. Collapse into a focused terminal/full-page on narrower devices.

## Role-based information architecture

- **Cashier:** New sale, held bills, returns (permission-gated), shift close; avoid admin/tax setup.
- **Owner:** Overview, sales, orders, customers, products, inventory, suppliers, reports, staff, settings.
- **Manager:** operational modules and approved reports; no owner-level security/billing settings unless authorized.
- **Inventory manager:** products, receiving, inventory counts/transfers; scoped to assigned locations.
- **Accountant:** accounting/GST workpapers, invoices, purchases, exports, review tasks; no tenant ownership by default.
- **Platform admin:** separate internal portal with explicit staff access, tenant controls, support/audit; never mixed into client menu.

## Responsive behavior

- Desktop ≥1280px: persistent 220–240px sidebar, balanced main dashboard and optional 340–370px side terminal.
- Tablet 768–1279px: collapsible sidebar, full-width content, terminal as drawer/tab.
- Mobile <768px: focused POS route and bottom/action navigation for most common tasks; dashboard cards stack; do not show a tiny multi-column POS terminal.

Labels and item visibility must follow backend permissions; hiding a link is not access control.
