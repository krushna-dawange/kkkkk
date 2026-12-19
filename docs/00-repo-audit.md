# Repository audit — BFO snapshot in `kkkkk`

**Audit date:** 2026-12-19 (UTC) · **Target:** `/home/user/kkkkk` · **Branch:** `arena/9d435762-kkkkk` · **Status:** active, uncommitted working changes

## Repository identity and source protection

| Check | Result |
|---|---|
| Active checkout | `/home/user/kkkkk` |
| Target `origin` | `https://github.com/krushna-dawange/kkkkk.git` (fetch and push) |
| Source | `https://github.com/krushna-dawange/BFO---BUSINESS-FINANCE-OS-by-DAVAN-TECHNOLOGIES` |
| Source default branch and copied revision | `main` at `488257fb6d0301ae6c67d6d7fa97b86497f4dcfc` |
| GitHub source access | Public repository; GitHub metadata/read-only clone verified |
| Source tree | 125 project files, about 1.0 MiB excluding Git metadata |
| Copy verification | All 125 source project files present with matching SHA-256 except target README, which adds target-specific provenance |
| Source history | 47 source commits archived at `docs/repository-history/bfo-main.bundle` (~255 KB) |
| Source write operations | None. No push, commit, issue, branch, settings or file write was made to BFO. The audit clone at `/tmp/bfo-readonly` remained clean. |

The source files were copied into the target repository root so the Next.js application can run from `kkkkk`. The source `.git` directory was deliberately not nested inside the target Git repository. Provenance and the complete source-history bundle are documented in [`BFO-SNAPSHOT.md`](BFO-SNAPSHOT.md). The Git bundle is archival—not a configured remote. All future changes belong on the `kkkkk` branch.

## Project inventory

- **Web:** Next.js 15.5.x, React 19, TypeScript, Tailwind CSS, Lucide icons.
- **Runtime:** Node.js 22.13+ is required by README for built-in `node:sqlite`; this workspace runs Node 22.22.3.
- **Data:** SQLite, WAL mode, SQL schema in `db/schema.sql`; local path defaults to `data/bfo.sqlite`. Schema provisions users, sessions, organizations, memberships, parties, products, warehouses, inventory, invoices, purchases, payments, accounting journals, GST/ITC workpapers, tasks and audit events.
- **Authentication:** custom session cookie and scrypt password hashing. Organisation memberships and role permissions are resolved server-side. Password registration currently allows a minimum of six characters; login rate limiting and production identity lifecycle controls need review.
- **Business logic:** GST helpers, invoice/purchase APIs, accounting and journal posting, receivables/payables, inventory, reporting, insights and OCR adapter.
- **UI routes:** public home/login/register; dashboard; invoices, purchases, OCR, customers, suppliers, products, inventory, accounting, GST, insights, professional console, team/audit and settings.
- **Operations:** seed/reset scripts, two focused test files, GitHub Actions CI for install/typecheck/tests/build. `.env.example` describes local SQLite and optional OCR service. Database and env files are git-ignored.
- **Existing design:** brand orange, Manrope, dark left navigation and compact business-finance dashboard. The supplied Retail360 reference adds a much more POS-centric, near-black overview with a persistent sale terminal; it is a design reference, not evidence of implemented features.
- **Carry-forward prototype:** the prior standalone `index.html` dashboard and `docs/business-plan.md` are preserved. The Next.js app/package is now the primary runnable product. `index.html` is a non-routed historical prototype; avoid treating it as production UI.

## Module classification

| Area | Classification | Audit notes / next action |
|---|---|---|
| Auth, sessions, org membership, RBAC | Reuse after hardening | Good server-side permission foundation and fail-closed unknown roles; review rate limiting, password policy, session revocation, invitations, CSRF/origin edge cases and authorization tests for every route. |
| GST compute and invoice entry | Reuse after expert review | State-based CGST/SGST vs IGST and supported rates exist. Rates, place-of-supply rules, exemptions, invoice numbering and return mapping are not a complete current statutory implementation. Add versioned rule fixtures and CA sign-off. |
| Invoices, payments, customers, suppliers | Reuse after workflow and edge-case testing | CRUD and payment records are implemented. Verify lifecycle, credit notes/returns, cash-session close, duplicate request handling and immutability under concurrent use. |
| Accounting engine | Reuse after substantial refactor/reconciliation | Double-entry postings and balancing checks exist. Amounts are represented as JS numbers and SQLite `REAL`; move critical money to integer paise or exact decimal, test reversals and inventory cost corrections, verify chart mappings with accountants. |
| Product catalogue and inventory | Reuse after vertical extension | Product/warehouse, stock moves, weighted-average cost and reorder alerts exist. No complete batch/expiry/serial/variant/branch-transfer or robust stock ledger valuation policy. |
| OCR | Reuse parser; replace image/PDF path | Text parser is heuristic. PDFs/images require a configured external OCR provider; UI/docs contain stale or conflicting demo-mode language. Verify extraction and privacy contracts; no AI provider or accuracy evidence is bundled. |
| GST returns / ITC | Workpaper-only; keep explicitly non-filing | README correctly disclaims statutory submission; screens are estimated workpapers/manual confirmation. The current calculations must not be described as legally validated filing. |
| Dashboards/insights | Reuse cautiously | Reports derive from current schema and seeded data; confirm metric definitions, periods, permissions and calculations before customers rely on them. |
| Offline POS / sync | Missing; architect before build | No durable offline transaction queue, conflict protocol, device recovery or multi-device sync. This is a critical product gap against the supplied POS reference and a requirement for the intended segment. |
| Super-admin / service operations portals | Partial / missing | Professional accountant console and task board exist; no robust platform super-admin, SaaS subscriptions, tenant lifecycle console, service SLAs or production audit surface. |
| Deployment and scaling | Local/single-instance only | Project README explicitly documents SQLite persistent-volume/single-instance constraints; not safe to assume serverless or horizontally scaled hosting. Vercel deployment is not ready until database architecture is changed. |
| Tests / CI | Reuse and expand | 8 current unit tests cover core GST arithmetic/status and RBAC. No full API integration, accounting reconciliation, end-to-end browser, offline, concurrency, performance or security regression suite. |
| Prior static prototype | Preserve as reference, do not extend in parallel | Interactive localStorage-only UI; no backend and its fictional data must not be merged into real books. |

## Verification performed in this workspace

| Command/check | Result |
|---|---|
| Source file comparison | 125/125 files present; all copied bytes match except target README provenance addition |
| `npm ci` | Passed; dependencies installed. Initial audit found two advisories. |
| `npm run typecheck` | Passed after dependency override (run after production build to avoid `.next/types` build race) |
| `npm test` | Passed after override: 8 tests, 0 failures |
| `npm run build` | Passed after override; Next.js generated 39 pages/routes. SQLite experimental warning under Node 22.22.3. |
| `npm audit` and `npm audit --omit=dev` | Both reported 0 vulnerabilities after remediation. |
| Remediation applied | Scoped npm override pins only `next`'s transitive PostCSS to `^8.5.35`; typecheck, tests, build and full/prod dependency audit then passed. Maintain and re-check this override on dependency upgrades. |
| Production startup/deployment | Not yet verified |

## Top risks before any live pilot

1. **Money precision:** SQLite `REAL` and floating point can create cumulative financial discrepancies. Use integer paise or exact decimal arithmetic and perform migration/reconciliation tests.
2. **Tax correctness:** sample unit tests do not establish statutory correctness. Tax rates and obligations change; secure qualified Indian GST/accounting review and versioned official-rule sources.
3. **Data isolation/security:** verify every API's organisation scoping and action permission. Add login throttling, strong password policy, session revocation, secrets review, tenant penetration tests and independent security review.
4. **Offline correctness:** local offline billing and crash/retry reconciliation are absent. Do not sell “offline POS” until durable queue/sync and lost-device recovery pass tests.
5. **OCR trust:** parser heuristics can misread invoices; image/PDF provider is external and unconfigured by default. Human review, confidence thresholds and provenance are mandatory.
6. **Production persistence:** SQLite is not compatible with multiple stateless Vercel instances. Migrate to a managed PostgreSQL service with migration, backup/restore and concurrency test plan before public SaaS hosting.
7. **Scope:** BFO is currently a finance-workspace app, not the full Retail360 POS shown in the attached reference. Barcode/thermal billing, multi-counter POS, payments, subscriptions, and platform admin need product discovery and build work.
8. **Customer and statutory data:** production requires India privacy/legal review, processor agreements, retention/deletion workflows, consent, incident response and support runbooks.

## Decision

Keep the copied BFO as the working product foundation rather than rewrite it. First convert its best business-finance workflows into a coherent India-first retail wedge. Do not ship tax filing, exact accounting, OCR, offline operation or production-scale hosting claims without implementation and evidence. The earliest vertical slice to validate is product master → POS sale → tax split → payment → invoice → journal/stock update → receipt/report, with explicit rollback and audit behavior.
