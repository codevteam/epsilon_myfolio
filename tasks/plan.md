# Implementation Plan: Multi-user resume builder

## Overview

Turn Myfolio into a multi-user resume builder while preserving the existing CMS and the two selectable public themes. A customer registers, verifies email, edits their own resume, reserves a public path, and waits for separate administrator approval of their account and resume. Platform administrators use the same CMS to approve or block each independently.

## Decisions

- Keep one resume per user in this first release; the current `users` to `portfolios` one-to-one relationship already establishes this.
- Preserve the configured administrator's resume at `/`.
- Give each customer a canonical URL under `/u/{slug}`. Additional aliases use the same prefix and point to the same resume.
- Keep email verification, account approval, and resume approval as distinct states.
- Customers may edit pending resumes; blocked accounts cannot access the CMS, and blocked/unapproved content is never public.
- Preserve `classic` and `myfolio` as independent templates selectable per resume.
- Keep bot delivery and replies outside this release; the app has no verified provider credentials or visitor-to-bot linking flow yet.

## Delivery slices

1. Add role, account approval, portfolio slug, aliases, and moderation audit schema; promote only the configured bootstrap account.
2. Enable safe customer registration and create a pending, owner-scoped resume on registration.
3. Add public canonical/alias resolvers that expose content only when both account and resume are approved.
4. Replace email-based CMS authorization with role-based access and add one-panel moderation controls with reasons and audit history.
5. Add owner-facing slug/alias management and approval state to the CMS while retaining the two themes.
6. Document the release and verify feature tests, type checking, frontend build, and visual customer/admin flows where environment permits.

## Risks

- Existing non-admin accounts must not gain public publication or admin access during migration.
- Slugs must be unique across canonical paths and aliases and must not expose pending profiles.
- The root URL must continue to resolve to the configured administrator's portfolio.

## Verification

- Focused PHPUnit feature tests for registration, ownership, approval/blocking, aliases, root preservation, and theme selection.
- `npm run types:check` and `npm run build`.
- Browser review of owner CMS, admin moderation, approved public profile, and both themes when Docker is available.
