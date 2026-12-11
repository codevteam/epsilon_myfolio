# ADR-003: Multi-user registration, publication, and portfolio addresses

## Status

Accepted and implemented on 2026-12-10.

## Context

The product direction in ADR-001 turns the original personal portfolio into a multi-user resume builder. Registration had previously been disabled, CMS access was tied directly to one email, and public routing resolved a single profile. The existing CMS and two data-backed themes are retained.

## Decision

- Public registration is enabled. Every new account receives the `portfolio_owner` role and `pending` account status; request fields cannot assign a privileged role or status.
- Registration creates one resume per user in this release. The resume starts `pending`, and its owner can edit content and choose either `classic` or `myfolio` while it awaits review.
- Email verification, account approval, resume approval, and address approval are independent. Email verification gates customer CMS access; publication requires explicit approval for the account, resume, and address. Blocking either account or resume hides the public page.
- The platform administrator role replaces the former email-only CMS authorization. Only an administrator can moderate accounts/resumes or grant platform roles. At least one approved administrator must remain, administrators cannot change their own role/status, and blocking or role changes require an audit reason.
- All customers use the existing CMS. Administrators receive a role-gated moderation view in the same application.
- The homepage at `/` introduces Myfolio and lists published resumes. Public resume addresses use the root path `/{slug}`; aliases point to the same resume and use the same path format.
- Registration creates a private draft with no public slug. After adding a professional title, bio, at least one experience/project, and one skill, the owner can request a unique address. An administrator reviews and approves the request before the address is assigned. Platform-reserved paths cannot be requested. Additional aliases are available after primary address approval.
- Existing configured admin account is promoted during migration and its existing public content remains approved. Other accounts become portfolio owners awaiting account approval; their profiles stay hidden until both approval checks pass.
- Public contact forms save messages to the addressed resume's inbox. Owners can read/mark them in the CMS; platform administrators can view a recent cross-portfolio message list.

## Consequences

- Every portfolio and entry/skill mutation remains scoped to its owner.
- Public resolution checks account, resume, and address approval, including aliases.
- Moderation decisions record actor, prior and new state, reason, and timestamp.
- Existing one-resume-per-user ownership is kept. Multiple resumes per owner need a separate approved product decision.
- Custom domains and bot delivery remain future work. Telegram/Bale delivery requires provider credentials, visitor linking, webhook verification, deduplication, and retry handling per ADR-001.
- The existing `classic` and `myfolio` themes consume the same CMS content. Theme choice is stored on the portfolio.
