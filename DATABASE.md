# Database Plan

## Engine

MySQL 8.4 LTS is the development and intended production database engine. Compose stores its data in the `mysql_data` named volume. The application connects over the internal Compose network using host `db` and port `3306`.

The local credentials in `compose.yaml` are disposable development-only values. Production credentials must come from deployment secrets and must never be committed.

## Planned schema

The authoritative initial logical model is Section 8 of `doc/0-product-and-agent-brief.md`. The first implementation is expected to include only the entities needed by the approved phase, including:

- Administrator authentication (`users`).
- Profile and localized profile data.
- Posts and localized post content with unique `(post_id, locale)` constraints.
- Categories, tags, skills, translations, and their pivot tables.
- Media metadata and post/media associations.
- Private contact messages and internal notes.
- Site settings and optional current activities.
- Lightweight analytics only when its phase is reached.

## Data rules

- Store dates in database-native formats; never store Jalali presentation strings.
- Keep translated fields in translation tables and shared identifiers in shared tables.
- Enforce foreign keys, useful indexes, unique translated slugs per locale, and transactional writes for related records.
- Do not create tables for deferred features.
- Keep contact attachments private and outside publicly served media paths.

## Current status

The official Laravel starter kit supplies five baseline migrations for users, cache, jobs, passkeys, and two-factor authentication. They have been applied to the local MySQL 8.4 database and verified with `php artisan migrate:status`. No portfolio/CMS domain tables have been created; those belong to Phase 2 after reviewing the starter kit's authentication choices. The app container connects to MySQL as `db` over the Compose network.
