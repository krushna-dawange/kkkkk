# Security model — initial baseline and required controls

## Current source observations

- Custom scrypt password hashing and random tokens exist; cookie flags are described in source README as HTTP-only, SameSite=Lax and Secure in production.
- Server-side roles and organization memberships exist; tests confirm unknown roles fail closed and external accountant lacks selected admin permissions.
- Same-origin checks are called on authentication writes; protected APIs use a `guard` helper and actions.
- Current auth registration allows minimum 6-character passwords; login route has no obvious per-account/IP rate limiter in reviewed code. Full security review not performed.
- SQLite app and third-party OCR provider need explicit deployment/processor controls.

## Threat actors / assets

Assets: invoices, customer/supplier identities, GSTIN/PAN/contact data, employee identities, bank references, ledger balances, tax documents, OCR files, credentials/session tokens, exported data and operating backups.
Threats: credential stuffing, staff misuse, cross-tenant IDOR, malicious uploads, stored XSS/CSRF, unauthorized partner/CA access, device theft, database/backup theft, compromised OCR/provider, abuse of reset/seed endpoints, ransomware and accidental destructive migration.

## Required launch controls

- Strong password policy, breached-password screening where feasible, MFA for privileged accounts, login/signup throttling, lockout/recovery protections, session expiry/revocation and alerts.
- Tenant boundary tests for every API, download, export and server action; no client-supplied org ID trusted without membership verification.
- Least privilege, explicit accountant assignment/consent and time-bound access; audit all financial setting/export and document actions.
- Input schemas, payload/file size and MIME/signature validation, safe file storage, malware scanning where appropriate, safe logging without sensitive data.
- Secure secrets/rotation; never commit `.env.local`, keys, JWT secrets, DBs or OCR documents. Automated secret scanning.
- TLS; encryption at rest for DB, uploads, snapshots and backups; key separation/rotation and least-privileged support access.
- Dependency scanning and patch SLA; threat modeling; OWASP ASVS-inspired review; independent penetration/security testing before production.
- Database backup schedule, immutable/offsite protection, restore drill; retention/deletion/legal hold policy; incident response and customer notification runbook.
- Third-party OCR/payment/tax/vendor assessment, contracts, data residency/transfer review, subprocessor inventory and outage/failure paths.
- Secure customer export, account close, data deletion and privacy request workflows with legally required retention exceptions.

## Release gates

Block public multi-tenant pilot until no unresolved critical/high security findings; role matrix and tenant access negative tests pass; MFA/ratelimit/session plan implemented; backups restore in a timed exercise; external service data flow approved; and a named real reviewer signs off. Scope and counsel needs remain open.
