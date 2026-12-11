# ADR-001: Expand Myfolio into a multi-tenant portfolio service

## Status

Accepted. Core registration, owner-scoped resumes, role-based moderation, separate account/resume approval, path aliases, and a per-resume web contact inbox are implemented in ADR-003. Bot delivery and replies remain future work.

## Context

The original product brief describes one public portfolio and one administrator. The product direction is now a service where multiple people can register, maintain separate resumes, reserve public addresses, and receive messages from visitors. The existing Laravel/Vue application and CMS will remain the product foundation.

This changes identity, data ownership, authorization, routing, moderation, and communications. It is a product and data-model change, not simply reopening the registration form.

## Decisions

1. **Customer editing:** Each customer can edit their own resume and portfolio content. Routine customer edits do not require platform-administrator intervention.
2. **Independent moderation:** A platform administrator must approve each user account and each resume. The administrator can block either independently. Email verification and administrator approval are distinct checks.
3. **Message ownership:** Messages are associated with a resume/portfolio and routed to its owner. Telegram and Bale destinations are configured for that owner; platform administrators can provide oversight through the CMS.
4. **One CMS:** Keep one CMS application and panel. Role and active-portfolio context determine which controls and records a user can access.
5. **Authorization:** Platform-level permissions are granted only by a platform administrator. Portfolio owners can edit only portfolios where they have an authorized membership. Public registration must never grant platform privileges.
6. **Multiple addresses:** Several public addresses may resolve to the same resume without duplicating its content. Whether those addresses are path aliases, custom domains, or both is still open. Path aliases are the recommended initial implementation; custom-domain routing requires a separate approval.
7. **Initial roles:** Start with platform administrator and portfolio owner. Add other portfolio-scoped roles only when a clear use case is approved.

## Messaging Constraints

- Persist messages and replies in Myfolio; bots are delivery and response channels, not the source of truth.
- Store the association between provider, external chat/message identifiers, portfolio, and conversation so a reply can be routed to the correct visitor.
- A web contact form supplies an email address but does not establish a Telegram/Bale chat. A visitor must start and link the relevant bot before a bot can reply directly. Form-only conversations should be answered by email unless the visitor links a bot conversation.
- Protect bot tokens, authenticate webhook requests, deduplicate provider updates, retry temporary delivery failures, and record which user sent each reply.
- Confirm Bale's exact webhook and reply behavior against its official documentation and a test bot before implementing that provider.

## Alternatives Considered

### Keep one personal portfolio and administrator

Rejected because the confirmed product direction explicitly serves multiple customers and individual resumes.

### Create a separate administrator application

Rejected. The same CMS should provide a scoped customer workspace and elevated platform-administrator controls.

### Duplicate a resume for every public address

Rejected because aliases must not create divergent copies. Address records should resolve to one portfolio and one canonical public URL.

## Consequences

- Portfolio content and private messages must be tenant-scoped in the data model and every query/policy.
- Public routes must resolve an address to the correct portfolio and publish only approved content.
- User approval and resume approval need separate states and audit records.
- The existing personal portfolio must be migrated into an initial portfolio record without losing its public content.
- The current email verification delivery configuration must be fixed before customer onboarding is launched.
- Subscription/payment rules, one-versus-many resumes per customer, publication timing, and custom domains remain open decisions.
