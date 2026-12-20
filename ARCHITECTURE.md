# Architecture

## Product shape

AboutMy (technical repository name: `epsilon_myfolio`) is a multi-user professional identity and resume service. It remains a single Laravel application: Laravel owns routing, validation, authorization, persistence, and Inertia responses; Vue 3 and TypeScript provide the interactive UI. Do not introduce microservices or a separate REST API without a demonstrated requirement.

The system has three access contexts in one product:

- Public visitors view approved, published portfolios and send messages.
- Portfolio customers manage only their own portfolios and messages.
- Platform administrators use the same CMS panel with global approval, moderation, blocking, and support permissions.

The panel layout remains shared. Server-side policies and tenant scoping, not hidden UI controls, enforce access.

## Tenant and data ownership model

- A user account is an authentication identity, not the portfolio itself.
- A portfolio owns its profile, localized content, posts, resume files, address aliases, and contact conversations.
- Portfolio membership associates users with portfolios and carries portfolio-scoped roles. A customer can edit only portfolios where they have an authorized membership.
- Platform-administrator permissions are global and separate from portfolio membership. Only a platform administrator may grant global roles or moderate accounts and portfolios.
- Every portfolio-owned row and query must be scoped by portfolio. Policies must protect reads as well as writes, including media, previews, messages, exports, and notifications.
- Account approval and portfolio approval are independent. Blocking an account and blocking a portfolio are independent actions with audit history. Public visibility requires all required account, portfolio, and publication checks to pass.

Start with `platform_admin` and `portfolio_owner`; add more roles only after a concrete use case is approved. Never grant administrator privileges by being the first registrant or by providing a verified email address.

## Public routing and address aliases

Several addresses may resolve to the same portfolio without copying content. Keep a distinct address/alias record linked to a portfolio, enforce uniqueness, choose one canonical address, and redirect aliases to it for SEO. The initial address format is not yet approved; path aliases are the recommended starting point. Custom domains require separate approval and domain ownership verification.

Address resolution must not conflict with reserved application paths such as authentication, locale, CMS, health, or webhook routes. Unapproved and blocked portfolios must not resolve as public content.

## Messaging integrations

Myfolio's database is the source of truth for contact messages and replies. Each conversation belongs to one portfolio and is delivered to that portfolio owner's configured channels. The shared CMS provides the authoritative inbox; Telegram and Bale provide notifications and a reply surface.

Persist provider update IDs and external chat/message IDs for idempotency and reply routing. Authenticate webhooks, protect provider credentials, queue outbound sends, retry transient failures, and audit the acting user and delivery result. A website form alone cannot provide a visitor's bot chat ID; direct bot replies require the visitor to start and link the bot. Form-only conversations use email replies. Verify Bale's current official API behavior before implementation.

## Runtime and stack

Docker Compose is the development runtime:

- `app`: Laravel/PHP 8.5 and Composer.
- `frontend`: Node.js 26 and Vite.
- `db`: MySQL 8.4 with a persistent named volume.

The app and frontend containers share the project directory. Keep database access on the Compose network. See `README.md` for setup and commands.

## Current implementation boundary

The repository currently has the Laravel 13, Vue 3, TypeScript, Inertia, Tailwind, Vite, and MySQL scaffold; the public design and CMS shell are still largely prototype UI. Portfolio, alias, approval, role-membership, and message domain tables and workflows are not complete. The current administrator email guard is a transitional single-administrator safeguard; it must be replaced with the approved role and portfolio-membership policies before customer onboarding is enabled.

The local mailer currently uses the `log` transport. Configure and verify real email delivery before relying on verification links or onboarding.

## Boundaries

- Keep business logic in focused services and policies, not controllers.
- Use Form Requests for input validation and transactions for related changes.
- Keep translated fields separate from shared entities.
- Avoid introducing abstractions or tables before their approved implementation phase.
- Preserve the existing visual identity while designing role-aware and tenant-aware states.

## Decisions

See [ADR-001](doc/decisions/ADR-001-multi-tenant-portfolio-service.md) for the accepted product direction and open decisions. Follow [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) and [doc/0-product-and-agent-brief.md](doc/0-product-and-agent-brief.md) for delivery order and acceptance criteria.
