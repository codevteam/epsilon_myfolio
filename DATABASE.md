# Database Plan

## Engine

MySQL 8.4 LTS is the development and intended production database engine. Compose stores its data in the `mysql_data` named volume. The application connects over the internal Compose network using host `db` and port `3306`.

The local credentials in `compose.yaml` are disposable development-only values. Production credentials must come from deployment secrets and must never be committed.

## Planned schema

The logical model must follow Section 8 of `doc/0-product-and-agent-brief.md` and ADR-001. The current single-profile schema proposal is superseded by portfolio-scoped data. The implementation is expected to include only entities needed by the approved phase, including:

- Authentication identities (`users`).
- Portfolios/resumes and localized profile data.
- Portfolio memberships with portfolio-scoped roles.
- Separate platform-level administrator roles/permissions.
- User approval/block state and independent portfolio approval/block state, including moderation audit history.
- Portfolio address aliases linked to one portfolio and one canonical public address.
- Posts and localized post content with unique `(post_id, locale)` constraints.
- Categories, tags, skills, translations, and their pivot tables.
- Media metadata and post/media associations.
- Private portfolio-scoped contact conversations, messages, replies, channel delivery metadata, and internal notes.
- Site settings and optional current activities.
- Lightweight analytics only when its phase is reached.

## Data rules

- Store dates in database-native formats; never store Jalali presentation strings.
- Keep translated fields in translation tables and shared identifiers in shared tables.
- Enforce foreign keys, useful indexes, unique translated slugs per locale, and transactional writes for related records.
- Do not create tables for deferred features.
- Keep contact attachments private and outside publicly served media paths.
- Scope every portfolio-owned record and query by `portfolio_id`; enforce this in policies and database relationships, not only in the UI.
- A user's ownership or email verification must not grant platform-administrator rights.
- Keep user approval and portfolio approval separate. Public resolution requires an approved, unblocked account and portfolio plus published content.
- Store multiple aliases as references to one portfolio. Enforce address uniqueness and one canonical address; do not duplicate resume/profile rows for aliases.
- Store bot provider, chat/message identifiers, update IDs, delivery results, and reply associations separately from sensitive credential storage. Provider tokens must be encrypted and never returned to the frontend.
- Design messages so form submissions can be answered by email, while direct bot conversations can be answered through the same provider. A web form does not establish a bot chat identity.
- Use transactions for moderation actions that update status and audit records.

## Current status

The official Laravel starter kit supplies baseline migrations for users, cache, jobs, passkeys, and two-factor authentication. Portfolio/CMS domain tables have not been implemented. The future schema must migrate the existing personal portfolio into an initial portfolio record and preserve its published routes/content. The app container connects to MySQL as `db` over the Compose network.
