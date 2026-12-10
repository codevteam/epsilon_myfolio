# Implementation Plan

This plan follows the approved multi-tenant direction in [ADR-001](doc/decisions/ADR-001-multi-tenant-portfolio-service.md) and its acceptance criteria in [the product brief](doc/0-product-and-agent-brief.md). Keep the existing Laravel/Vue application, visual design, and shared CMS panel.

## Current status

The repository is a running prototype with a public design and CMS shell. It does not yet have persistent portfolio content, tenant isolation, customer onboarding, approval workflows, or contact-message storage. Registration is currently disabled and the dashboard has a transitional single-admin email guard. Do not enable customer onboarding until tenant-scoped authorization and email delivery are verified.

## Phase 0 — Product decisions and operational prerequisites

- [x] Record that customers edit their own resumes.
- [x] Record independent administrator approval/blocking for users and resumes.
- [x] Record owner-scoped messages and one shared role-aware CMS.
- [x] Record support for multiple addresses per resume.
- [ ] Decide whether one customer may own multiple resumes in the first release.
- [ ] Decide whether first-release addresses are path aliases only or include custom domains.
- [ ] Decide the account and resume approval sequence and whether approval is manual for every submission.
- [ ] Configure and verify real SMTP delivery; the current local mailer uses `log` and cannot deliver verification emails.
- [ ] Verify Bale's official bot API and test webhook/reply behavior.

**Checkpoint:** Confirm the remaining decisions, environment requirements, and public-service terms before building onboarding.

## Phase 1 — Tenant and authorization foundation

- Model users, portfolios, portfolio memberships, platform-level roles, and independent user/portfolio moderation states.
- Bootstrap the initial platform administrator securely; never promote the first public registrant.
- Add policies and scoped queries for all portfolio-owned content and private messages.
- Configure SMTP and test email verification and resend flows.
- Keep public registration closed until the foundation and authorization checks pass.

**Acceptance:** A platform administrator can approve/block accounts and portfolios independently. A customer cannot view or mutate another portfolio by changing a route, identifier, or request payload.

## Phase 2 — Customer onboarding and moderation

- Enable customer registration and email verification.
- Create a customer workspace and initial resume in a non-public state.
- Add administrator review, approval, blocking, reason/history, and customer-facing status feedback.
- Ensure blocked accounts cannot sign in to the workspace and blocked/unapproved resumes never resolve publicly.

**Acceptance:** Registration does not grant administrator permissions; user approval and resume approval are separately enforced on the server.

## Phase 3 — Shared CMS and portfolio content

- Replace mock CMS inputs with persistent CRUD for profile, localized content, posts/timeline, skills, media, SEO, and resume downloads.
- Keep one panel with role-scoped navigation: owners manage their portfolios; platform administrators manage accounts, approvals, support, and global settings.
- Preserve the current portfolio as an initial portfolio record with its existing visual presentation.

**Acceptance:** Customer edits affect only their own approved portfolio. Drafts remain private, and public content comes from approved database records.

## Phase 4 — Addresses and public portfolio resolution

- Add one primary address and optional aliases per portfolio, with uniqueness, reserved paths, and canonical redirects.
- Resolve localized public pages and post URLs through the owning portfolio.
- Include only approved and published addresses/content in canonical metadata, language alternates, and sitemaps.
- Custom domains remain deferred unless explicitly approved after the open decision is resolved.

**Acceptance:** Multiple addresses display the same portfolio without duplicating content; aliases redirect consistently; blocked and unpublished portfolios are not public.

## Phase 5 — Contact inbox and owner delivery

- Persist contact requests and replies under the portfolio that received them.
- Build the inbox into the existing CMS, with owner-only access, admin support access, statuses, internal notes, and audit history.
- Route web-form replies through email and notify the portfolio owner's configured channels.

**Acceptance:** Every message is visible only to its owner and authorized platform administrators; every reply remains attached to the correct conversation.

## Phase 6 — Telegram and Bale integrations

- Implement provider connection and recipient setup per portfolio owner.
- Receive webhooks securely, deduplicate provider updates, persist provider/chat/message mappings, and queue outgoing delivery with retries.
- Support direct bot conversations and replies in the original bot channel. Keep form-only messages on email unless the visitor links a bot conversation.
- Audit the acting user, outgoing message, provider, and delivery result; protect and rotate tokens.

**Acceptance:** A reply to a mapped admin notification reaches only the correct visitor and portfolio. Duplicate webhooks do not duplicate conversations or replies.

## Phase 7 — Quality, security, and launch readiness

- Verify tenant isolation across reads, writes, files, previews, exports, notifications, and public routes.
- Test approval/blocking state transitions and recovery paths.
- Test spam prevention, rate limits, webhook authentication, bot failures, retry behavior, privacy notices, and data retention.
- Verify responsive RTL/LTR user and admin flows, accessibility, SEO, backups, and monitoring.

**Acceptance:** No cross-portfolio access is possible; onboarding, approval, editing, publication, contact, and reply flows work end to end; operational credentials and email delivery are configured outside source control.
