# ADR-002: CMS content and selectable portfolio themes

## Status

Accepted for the current implementation on 2026-12-10. Multi-user authorization and publication semantics are extended by ADR-003.

## Decision

- The public portfolio reads its profile, projects, and skills from the CMS database.
- Each authenticated portfolio owner edits their own records in the existing CMS. Platform administrators receive a separate moderation area in that same CMS.
- A portfolio selects a registered theme using a validated theme key. The first two keys are `myfolio` and `classic`; the selected key is persisted with the portfolio.
- The `myfolio` theme takes visual cues from myfolio.ir (dark background, purple and teal accents, split hero, profile image, metrics, skills, projects, and contact). Its personal text and imagery come from this account's own portfolio data.
- The initial profile and selected project records are seeded once from public GitHub profile/repository information. The seed does not overwrite later CMS edits.
- If the configured `CMS_ADMIN_EMAIL` has no account on a fresh local database, the explicit portfolio seeder creates that initial admin account with an undisclosed random password, leaves email verification required, and sends verification and password-reset links through the configured mail transport (Mailpit in local Docker). It never creates a customer or grants admin rights to another address.
- The configured platform administrator's approved portfolio remains available at `/`. Customer profiles use `/u/{slug}` and optional aliases. Custom domains remain outside this release.

## Consequences

- New public themes must consume the shared portfolio, entries, and skills props rather than shipping hard-coded personal content.
- Entry and skill mutations must remain scoped to the authenticated owner's portfolio.
- The GitHub avatar is loaded from GitHub's public avatar endpoint; the owner can replace the URL in the CMS.
- The contact action currently opens an email link; persisted messages and Telegram/Bale replies remain future work as described in ADR-001.
