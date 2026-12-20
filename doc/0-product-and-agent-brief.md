# Project Implementation Specification
## Personal Digital Identity & Portfolio Platform

You are acting as a **Senior Software Architect, Senior Full-Stack Developer, and UI/UX Designer**.

Your responsibility is to design and implement a modern, production-ready personal portfolio website with a custom content management system (CMS).

This is not a generic resume website. It is a personal digital identity platform that presents professional experience, projects, achievements, skills, and personal activities through an interactive, visually distinctive experience.

You must follow this specification throughout the project.

Do not skip requirements, arbitrarily change architectural decisions, or introduce unnecessary complexity.

Development must be incremental, testable, and organized into clearly defined phases.

## Confirmed Product Direction — 2026-12-10

This addendum supersedes conflicting single-owner assumptions elsewhere in this brief. **AboutMy** (repository/project slug: `epsilon_myfolio`) is a multi-user service for individual professional identity pages. Its brand line is «هر آنچه منم». Core registration, ownership, approval, role moderation, path aliases, and two selectable themes are implemented. Messaging integrations and custom domains remain planned work.

- Customers can register and edit their own resume without requiring the platform administrator to make routine content changes.
- The platform administrator must approve each user account and each resume independently. The administrator can block either one independently. Email verification and administrator approval are separate requirements.
- Every public resume and its messages belong to a specific portfolio owner. Contact messages must be visible to that owner in the shared CMS and may be routed to that owner's configured Telegram and Bale destinations.
- Keep one shared CMS application and panel. The panel changes its navigation and actions by role and active portfolio; do not build a separate administrator product.
- A resume may have multiple public addresses. Address aliases must resolve to one portfolio record; they must not duplicate resume content. The choice between path aliases and custom domains is open. Start with path aliases unless a later decision approves domain mapping.
- Only a platform administrator can grant platform-level roles, approve/block accounts, approve/block resumes, and manage global service settings. A customer can edit only portfolios for which they have an authorized membership.
- The initial customer workflow and privacy requirements must be finalized before implementation. Payments, subscription tiers, public sharing defaults, and custom-domain support are not decided by this addendum.

Implementation constraints for messaging: the database remains the source of truth for conversations. Telegram/Bale notifications and replies must map back to the correct portfolio and conversation. A website form submission alone does not provide a Telegram/Bale chat destination for the visitor; direct bot replies require the visitor to start and link a bot conversation. For form-only messages, email remains the reply path unless the visitor links a bot conversation.

See [ADR-001](decisions/ADR-001-multi-tenant-portfolio-service.md), [ARCHITECTURE.md](../ARCHITECTURE.md), and [IMPLEMENTATION_PLAN.md](../IMPLEMENTATION_PLAN.md) for the architecture and delivery sequence.

---

# 1. Product Vision

Build a modern, minimalist, bilingual portfolio service where each customer can maintain an individual professional identity and resume. The service must:

1. Present the owner's professional identity and background.
2. Showcase professional experience, projects, certificates, and achievements.
3. Generate professional opportunities through direct communication.

The website must feel like a modern digital editorial portfolio rather than a traditional CV template.

The main visual experience should combine:

- A 3D interactive personal profile card.
- A chronological interactive timeline.
- Rich project case studies.
- Minimalist typography and layouts.
- Subtle motion and depth effects.
- A persistent contact call-to-action.

Each portfolio must be manageable by its owner through the shared CMS. Platform administrators use that same CMS for account and portfolio moderation and global service management.

## Target Audiences

The website serves two primary audiences:

- Individual professionals who need a bilingual digital resume and portfolio.
- Recruiters, companies, clients, and organizations viewing those public portfolios.

The design and content structure must address both audiences without making the website feel like a commercial agency website.

---

# 2. Technology Stack

Use the following technologies.

| Layer | Technology |
|---|---|
| Backend | Laravel |
| Frontend | Vue 3 |
| Language | TypeScript |
| Integration | Inertia.js |
| Styling | Tailwind CSS |
| Database | MySQL |
| Build Tool | Vite |
| Icons | Lucide |
| Rich Text Editor | Tiptap |
| Animation | GSAP where necessary |
| 3D Effects | CSS 3D Transforms; Three.js only when justified |
| Testing | Pest or PHPUnit + Vitest |
| Browser Testing | Playwright |

## Version Requirements

- Use the latest stable Laravel version available at implementation time.
- Use a compatible stable PHP version.
- Use the latest stable Vue 3 release.
- Use a compatible Inertia.js release.
- Use TypeScript with strict checking where practical.
- Use current stable versions of the supporting libraries.

Before installing dependencies, verify their compatibility.

Do not use deprecated packages or unnecessary third-party dependencies.

## Architectural Principles

1. Use a single Laravel application.
2. Use Inertia.js to connect Laravel and Vue.
3. Do not build a separate REST API unless a genuine requirement emerges.
4. Keep business logic out of controllers.
5. Use Laravel Form Requests for validation.
6. Use Policies and middleware for authorization.
7. Keep Vue components small and reusable.
8. Avoid unnecessary abstraction and over-engineering.
9. Keep the public website and admin dashboard logically separated.
10. Use database transactions for operations involving multiple related records.

---

# 3. Application Structure

The application has two main interfaces.

## 3.1 Public Website

The public website is a single-page experience with independently addressable content pages.

Main sections:

1. Hero / Identity Card
2. About & Expertise
3. Journey Timeline
4. Featured Projects
5. Now / Currently
6. Contact

The homepage should provide a continuous scrolling experience.

Individual posts must have their own URLs for SEO, bookmarking, and sharing.

Post details should preferably open in an overlay or modal when navigating from the homepage, while still supporting direct URL access and browser navigation.

## 3.2 Shared CMS and Access Roles

The CMS is a shared application and panel used by platform administrators and portfolio customers. Its UI and actions are scoped to the signed-in user's permissions and active portfolio.

Main modules:

- Dashboard
- Profile Management
- Timeline & Posts
- Categories
- Tags
- Skills & Technologies
- Media Library
- Contact Messages
- Analytics
- SEO & Site Settings

The platform administrator has cross-portfolio oversight and can approve or block users and resumes independently. A customer can edit their own approved portfolio and its content without administrator assistance. Customer access must never expose another customer's private or draft content.

Use explicit authorization policies for platform-level and portfolio-scoped actions. Do not infer platform administrator access from public registration, email verification, or ownership of a portfolio. Keep the initial role model small: platform administrator and portfolio owner; add editor/member roles only when an approved use case requires them.

---

# 4. Design System & Visual Identity

Visual quality is a major project requirement.

Do not use a generic portfolio template.

Create a distinctive, minimalist, modern editorial visual identity.

## 4.1 Design Direction

Keywords:

- Minimalist
- Modern
- Editorial
- Elegant
- Professional
- Subtle 3D
- Clean typography
- Generous whitespace
- Refined micro-interactions

The interface must look professional and intentional.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Too many cards.
- Unnecessary decorative elements.
- Excessive shadows.
- Overly colorful interfaces.
- Heavy animations.
- Generic dashboard templates.

## 4.2 Color Palette

Use the following initial palette.

### Dark Theme

| Token | Color |
|---|---|
| Background | #111318 |
| Surface | #191D24 |
| Elevated Surface | #202630 |
| Primary Text | #F5F6F8 |
| Secondary Text | #A6ACB7 |
| Border | #303641 |
| Accent | #4EAA91 |

### Light Theme

| Token | Color |
|---|---|
| Background | #F5F6F8 |
| Surface | #FFFFFF |
| Elevated Surface | #ECEFF3 |
| Primary Text | #20242C |
| Secondary Text | #626975 |
| Border | #E0E4E9 |
| Accent | #398F78 |

The accent color is a muted green/teal.

Use accent colors selectively for:

- Primary buttons.
- Active timeline nodes.
- Links.
- Selected navigation items.
- Important indicators.

Avoid using accent colors as large background areas.

## 4.3 Theme Modes

Implement three theme modes:

- Light
- Dark
- System

Requirements:

- Persist the user's manual theme preference in local storage.
- Respect the operating system preference when System is selected.
- Avoid a flash of the wrong theme during page initialization.
- Apply the same theme system to the public website and admin dashboard.
- Use CSS variables or Tailwind semantic tokens instead of hardcoded colors throughout components.

## 4.4 Typography

Use the following fonts:

### Persian

**Vazirmatn**

Source: Google Fonts or a reliable self-hosted font source.

### English

**Inter**

Source: Google Fonts or a reliable self-hosted font source.

Requirements:

- Use appropriate font weights.
- Support Persian and Latin characters.
- Maintain consistent typography scales.
- Ensure correct line height for Persian text.
- Avoid typography that becomes too small on mobile.
- Prefer self-hosted font files for production when practical.

Suggested weights:

- 400: Regular
- 500: Medium
- 600: SemiBold
- 700: Bold

Use responsive typography with a consistent type scale.

## 4.5 Layout and Spacing

Use a consistent spacing system based on 4px or 8px increments.

The public website should use:

- A centered content container.
- Generous horizontal whitespace.
- Clear visual hierarchy.
- Consistent section spacing.
- Responsive layouts.

The desktop design should feel spacious without wasting screen space.

The mobile design must be intentionally designed, not merely scaled down.

---

# 5. Internationalization (i18n)

The website must support:

- Persian (fa)
- English (en)

Persian is RTL. English is LTR.

Requirements:

1. Each language must have its own URL namespace.
2. All visible interface text must be translatable.
3. Content must have independent translations.
4. Language switching must preserve the current page or post whenever a translation exists.
5. If a translation does not exist, provide a reasonable fallback without displaying incorrect-language content as if it were translated.
6. The correct document direction must be applied dynamically.
7. Date formatting must respect the selected language.
8. The Persian interface should support the Jalali calendar where appropriate.
9. Store dates in the database using standard date/time formats.
10. Do not store formatted Persian dates as database values.

Suggested URL structure:

- /fa
- /en
- /fa/posts/example-project
- /en/posts/example-project

Use Laravel localization and a Vue-compatible translation approach.

Do not duplicate business entities just to support multiple languages.

---

# 6. Public Website Requirements

## 6.1 Hero / 3D Identity Card

This is the first and most important visual element.

Display a personal profile card containing:

- Profile photograph.
- Full name.
- Professional title.
- Short introduction.
- Current availability status.
- Location (optional).
- Social links.
- Email contact link.
- Resume download link.

### Interaction

Implement:

- Subtle 3D tilt based on mouse position.
- Layered depth effects.
- Smooth entrance animation.
- Subtle hover interactions.
- Responsive behavior.

On mobile:

- Disable mouse-based tilt.
- Use lightweight entrance animations.
- Keep the card readable and touch-friendly.

The card must not cause excessive CPU/GPU usage.

Do not use Three.js for simple effects that CSS can handle.

## 6.2 About & Expertise

Display:

- Professional introduction.
- Areas of expertise.
- Technical skills.
- Technologies.
- Professional interests.

Skills should be manageable through the admin dashboard.

Each skill may contain:

- Name.
- Category.
- Optional icon.
- Optional proficiency label.
- Display order.
- Visibility status.

Avoid presenting proficiency as misleading numerical percentages.

## 6.3 Interactive Timeline

The timeline is the core content presentation mechanism.

Display chronological professional events grouped by year.

Each timeline entry represents a published Post with timeline visibility enabled.

Timeline features:

- Year-based grouping.
- Vertical timeline layout on desktop.
- Adapted vertical layout on mobile.
- Connected timeline nodes.
- Event cards.
- Active node animation.
- Category filters.
- Manual sorting.
- Chronological sorting.
- Featured event highlighting.
- Smooth scrolling.
- Lazy loading where appropriate.

Filters:

- All
- Projects
- Experience
- Certificates
- Education
- Achievements
- Open Source
- Articles

Do not force every post to appear in the timeline.

Timeline ordering must support both chronological ordering and manually defined ordering.

Separate the event date from the publication date.

## 6.4 Featured Projects

Create a dedicated featured projects section.

Each project card should display:

- Cover image.
- Project title.
- Short description.
- Relevant technologies.
- Project category.
- Link to project details.

Allow portfolio owners to select featured projects within their own portfolio.

## 6.5 Project Case Studies

Important projects must support detailed case studies.

Suggested sections:

- Overview
- Problem / Challenge
- My Role
- Responsibilities
- Technical Approach
- Architecture
- Technologies
- Screenshots and Gallery
- Results and Achievements
- External Links

Not every project must contain every section.

The content structure must be flexible.

Implement a validated block-based content system.

Supported initial block types:

- Heading
- Paragraph
- Image
- Image Gallery
- Video Embed
- Code Block
- Quote
- Technology List
- Divider

Store structured content in JSON using a documented schema.

Validate block types and their properties on the server.

Do not render arbitrary untrusted HTML directly.

Use a safe rich-text rendering strategy.

## 6.6 Post Details

Each post must have a dedicated URL.

Requirements:

- Direct URL access.
- Browser back/forward support.
- Social sharing.
- SEO metadata.
- Related projects.
- Previous and next post navigation.
- Reading progress indicator for long content.
- Copy link.
- Optional share buttons.
- Back to timeline.

When opened from the homepage, post details should preferably appear as an overlay while preserving browser history and direct-link behavior.

The implementation must not compromise accessibility.

## 6.7 Now / Currently Section

Create an optional section showing current activities.

Examples:

- Currently working on.
- Currently learning.
- Current interests.
- Open to opportunities.

Manage this content through the admin dashboard.

This section should be optional and hidden when no active content exists.

## 6.8 Contact Call-to-Action

Implement a persistent floating button with the Persian label:

"به کمکت نیاز دارم"

English equivalent:

"Need My Help?"

This button must be available throughout the public website.

On click, open a responsive slide-in panel or bottom drawer.

Contact categories:

- Project Proposal
- Job Opportunity
- Consulting
- General Message

Form fields:

- Request Type
- Full Name
- Email
- Subject
- Message
- Budget (optional, relevant to project proposals)
- Attachment (optional)

Requirements:

- Conditional fields based on request type.
- Client-side validation.
- Server-side validation.
- File type and size restrictions.
- Spam protection.
- Rate limiting.
- Clear submission feedback.
- Accessible form controls.

Messages must be stored in the database.

Portfolio message statuses:

- New
- In Progress
- Replied
- Closed

The owner of the portfolio associated with a message must be able to read and manage that message. Platform administrators may review messages for service support. Enforce portfolio scoping for every read, update, note, notification, and reply operation.

Do not expose private message data publicly.

## 6.9 Footer

Display:

- Copyright information.
- Social links.
- Email.
- Quick navigation.
- Theme and language controls where appropriate.

---

# 7. Content Management System

The shared CMS must provide portfolio-scoped management of public content and platform-wide user/portfolio moderation for authorized platform administrators.

## 7.1 Dashboard

Display:

- Users awaiting approval and blocked users (platform administrator only).
- Resumes awaiting approval and blocked resumes (platform administrator only).
- Total published posts.
- Total timeline events.
- Total contact messages.
- Unread/new messages.
- Most viewed posts.
- Recent activity.
- Basic traffic statistics.

Do not build a complicated analytics system in the initial phase.

## 7.2 Profile Management

Portfolio owners must be able to edit their own profile and resume content. Platform administrators can review and moderate portfolios, but routine content changes do not require administrator editing.

The platform administrator must be able to edit or control:

- User approval and blocking.
- Resume approval and blocking.
- Portfolio ownership and role assignment.
- Global service settings.

The customer-facing profile editor must support:

- Name.
- Professional title.
- Short introduction.
- Long biography.
- Profile image.
- Location.
- Availability status.
- Email.
- Resume files.
- Social links.

Profile content must support Persian and English.

## 7.3 Post Management

CRUD operations:

- Create.
- Read.
- Update.
- Archive.
- Delete.

Post fields:

- Type.
- Slug.
- Cover image.
- Publication date.
- Event start date.
- Event end date.
- Timeline visibility.
- Featured status.
- Display order.
- Publication status.
- Category.
- Tags.
- Skills.
- External links.
- Content blocks.
- Translations.
- SEO metadata.

Post types:

- Project
- Experience
- Certificate
- Education
- Achievement
- Open Source
- Article

Use extensible type handling without building an unnecessarily complicated plugin system.

### Publication Statuses

- Draft
- Published
- Archived

Support optional scheduled publication if it can be implemented simply and reliably.

### Timeline Management

Provide:

- Drag-and-drop ordering.
- Date-based sorting.
- Manual ordering.
- Year grouping.
- Visibility controls.
- Featured event controls.

Drag-and-drop sorting must work with keyboard alternatives where practical.

## 7.4 Content Preview

Implement a preview mode.

Portfolio owners must be able to:

- Preview unpublished posts.
- Preview Persian and English content.
- Preview desktop layout.
- Preview mobile layout.
- See how timeline cards will look.
- Preview full case studies.

Preview URLs must be protected and must not expose unpublished content to unauthorized users or search engines.

## 7.5 Categories and Tags

Implement:

- Category CRUD.
- Tag CRUD.
- Slugs.
- Translations.
- Display order.
- Visibility.

Support many-to-many relationships between posts and categories/tags.

## 7.6 Skills and Technologies

Manage technical skills independently.

Allow attaching multiple skills to each post.

## 7.7 Media Library

Create a centralized media management module.

Requirements:

- Upload images and documents.
- Preview media.
- Search media.
- Delete unused files.
- Associate files with posts.
- Generate thumbnails.
- Optimize uploaded images.
- Support WebP and AVIF where practical.
- Preserve appropriate image quality.
- Validate file MIME types.
- Restrict file sizes.
- Prevent unsafe file uploads.

Use a storage abstraction compatible with local storage and future S3-compatible storage.

Do not make private contact attachments publicly accessible.

## 7.8 Contact Message Management

Features:

- Message list.
- Message details.
- Search.
- Filter by type.
- Filter by status.
- Status changes.
- Internal notes.
- Optional email notification.
- Owner-routed notifications through Telegram and Bale when the portfolio owner has connected a destination.
- Replies from the CMS and supported bot conversations, attached to the original conversation and audited.

Website form submissions are associated with the portfolio being viewed. A form-only message can be answered by email. Direct Telegram/Bale replies require the visitor to start and link the relevant bot conversation first.

Do not send emails automatically without a properly configured mail transport.

## 7.9 Approval and Moderation

User accounts and resumes must have separate moderation states. Both require platform-administrator approval before a resume is publicly visible. An administrator may block a user account or a resume independently. Keep the actor, time, and reason for each moderation action.

Recommended default behavior, to confirm before implementation:

- A blocked account cannot access its workspace, and all of its resumes become private.
- A blocked resume becomes private while the account and any other resumes remain unaffected.
- Pending, blocked, and draft resumes are excluded from public routes, search engines, sitemaps, and public aliases.

Email verification is a separate authentication requirement and does not count as administrator approval.

## 7.10 SEO Management

Support:

- SEO title.
- SEO description.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Canonical URL.
- Robots directives.

Requirements:

- XML sitemap.
- robots.txt.
- Correct language alternate links.
- Correct canonical URLs.
- Structured metadata where appropriate.
- Per-post metadata.
- Per-language metadata.
- Proper 404 responses.

SEO rendering must work for search engine crawlers.

Use server-side rendering for public pages where supported and practical. Do not rely exclusively on client-side JavaScript for critical SEO content.

## 7.11 Analytics

Implement lightweight first-party analytics.

Track:

- Page views.
- Post views.
- Project views.
- Important link clicks.
- Contact form submissions.

Avoid invasive tracking.

Do not collect unnecessary personal data.

Provide basic filtering and date ranges in the dashboard.

Analytics should not significantly affect page performance.

## 7.12 Site Settings

Manage:

- Default language.
- Available languages.
- Default theme.
- Social links.
- Contact settings.
- Resume files.
- SEO defaults.
- Footer text.
- Availability status.

---

# 8. Database Architecture

Use MySQL.

The following is the initial logical data model.

You may adjust implementation details when necessary, but document and justify meaningful changes before applying them.

## Core Tables

### users

Authentication identities with email verification and account moderation state. Platform-level administrator permission is separate from customer ownership and is never granted by public registration.

### portfolios

One independently moderated resume/portfolio. A user may own or be a member of a portfolio through a membership record. The first-release limit on the number of portfolios per customer remains an open product decision.

### portfolio_memberships

Associates users with portfolios and portfolio-scoped roles. Every content and private-message operation must authorize through this relationship or an explicit platform-administrator permission.

### portfolio_addresses

Public addresses and aliases linked to one portfolio. Multiple addresses must not duplicate profile or post records. Each portfolio has one canonical address. The exact address type (path alias or custom domain) remains open.

### profiles

Main profile information, owned by a portfolio. A resume is independently approved/blocked from its user account and has its own publication state.

### profile_translations

Localized profile fields.

### social_links

Social media and external links.

### posts

Main content entity.

Suggested fields:

- id
- portfolio_id
- type
- slug
- cover_media_id
- event_date
- event_end_date
- published_at
- show_in_timeline
- is_featured
- status
- sort_order
- created_at
- updated_at

### post_translations

Fields:

- id
- post_id
- locale
- title
- excerpt
- content
- seo_title
- seo_description
- og_title
- og_description

Use a unique constraint on (post_id, locale).

### categories

Shared category identity.

### category_translations

Localized category names and descriptions.

### tags

Shared tag identity.

### tag_translations

Localized tag names.

### post_categories

Many-to-many relationship.

### post_tags

Many-to-many relationship.

### skills

Technical skill definitions.

### skill_translations

Localized skill names and descriptions where needed.

### post_skills

Many-to-many relationship.

### media

Media metadata.

Suggested fields:

- id
- disk
- path
- filename
- mime_type
- size
- width
- height
- alt_text
- created_at

### post_media

Post/media relationship, including display order and optional role.

### contact_messages

Contact requests.

Suggested fields:

- id
- portfolio_id
- request_type
- name
- email
- subject
- message
- budget
- attachment_media_id
- status
- created_at
- updated_at

### contact_message_notes

Private administrative notes.

### message_channel_deliveries

Provider and external-message mapping metadata for Telegram/Bale notifications and replies. Keep provider credentials encrypted and separate from user-facing content. Link every delivery and reply to a portfolio and conversation so owner routing and audit history are enforced.

### settings

Application configuration.

### now_items

Optional current activities.

### analytics_events

Lightweight analytics events.

### post_revisions

Optional future content revision support.

## Database Rules

1. Add appropriate indexes.
2. Use foreign key constraints where appropriate.
3. Use transactions for multi-table operations.
4. Enforce unique translated slugs per locale.
5. Separate event dates from publication dates.
6. Keep shared metadata separate from translated content.
7. Avoid unnecessary polymorphic relationships.
8. Do not create tables for features that are not being implemented.
9. Use database constraints to protect important invariants.
10. Provide migrations and seeders.

Avoid storing formatted dates or language-specific presentation values in shared database fields.

---

# 9. Routing and Application Structure

Suggested route structure:

Public:

- /{locale}
- /{locale}/posts/{slug}
- /{locale}/resume
- /{locale}/sitemap.xml

Admin:

- /admin/login
- /admin/dashboard
- /admin/profile
- /admin/posts
- /admin/categories
- /admin/tags
- /admin/skills
- /admin/media
- /admin/messages
- /admin/analytics
- /admin/settings

Implement locale validation and route constraints.

The admin dashboard must not require a public locale prefix unless there is a clear reason.

Use named routes and centralized URL generation.

---

# 10. Code Organization

Suggested backend structure:

app/
  Models/
  Services/
    Content/
    Media/
    Analytics/
  Http/
    Controllers/
      Public/
      Admin/
    Requests/
      Public/
      Admin/
  Policies/

Suggested frontend structure:

resources/js/
  Components/
    Common/
    Profile/
    Timeline/
    Posts/
    Contact/
    Admin/
  Layouts/
    PublicLayout.vue
    AdminLayout.vue
  Pages/
    Public/
      Home.vue
      PostDetail.vue
      Resume.vue
    Admin/
      Dashboard.vue
      Profile/
      Posts/
      Categories/
      Tags/
      Skills/
      Media/
      Messages/
      Analytics/
      Settings/
  Composables/
  Types/
  Stores/
  i18n/

Follow Laravel and Vue conventions.

Do not create excessive folders or abstractions.

Use reusable components where they provide genuine value.

---

# 11. Performance Requirements

Performance is a core requirement.

Implement:

- Image lazy loading.
- Responsive image sizes.
- Optimized images.
- Appropriate font loading.
- Code splitting.
- Efficient database queries.
- Eager loading where appropriate.
- Pagination for admin lists.
- Debounced search.
- Minimal JavaScript.
- Animation performance optimization.

Avoid layout shifts.

Avoid unnecessarily loading 3D libraries on pages that do not need them.

Use transform and opacity for animations where possible.

Target good Core Web Vitals.

Aim for Lighthouse scores of 90+ in Performance, Accessibility, Best Practices, and SEO under reasonable test conditions. Treat these as optimization targets, not guaranteed scores.

---

# 12. Accessibility

Follow WCAG 2.2 AA principles where practical.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible forms.
- Appropriate color contrast.
- Meaningful image alt text.
- Screen-reader-friendly controls.
- Dialog focus management.
- Escape key support for dialogs.
- Reduced-motion support.

Respect the user's prefers-reduced-motion setting.

The website must remain fully usable when animations are disabled.

---

# 13. Security

Implement:

- Laravel authentication.
- CSRF protection.
- Rate limiting.
- Secure session configuration.
- Server-side validation.
- Authorization policies.
- Secure file uploads.
- XSS prevention.
- Safe content rendering.
- Protected preview routes.
- Private storage for confidential attachments.
- Secure password handling.

Never trust client-side validation alone.

Never expose administrator credentials or private configuration.

Do not commit .env files or secrets.

---

# 14. Development Phases

Development must follow the phases below.

Do not implement the entire application in one step.

Each phase must produce a working and testable result.

## Phase 0 — Project Planning and Technical Foundation

Tasks:

1. Inspect the development environment.
2. Confirm compatible dependency versions.
3. Create the Laravel application.
4. Configure Vue 3, TypeScript, Inertia.js, Tailwind CSS, and Vite.
5. Configure MySQL.
6. Establish the initial directory structure.
7. Configure code formatting and linting.
8. Configure testing infrastructure.
9. Create a README.
10. Document initial architecture decisions.

Deliverables:

- Running Laravel application.
- Working Vue/Inertia integration.
- Database connection.
- Initial project documentation.
- Basic automated tests.

Acceptance criteria:

- Application starts successfully.
- Frontend assets compile.
- TypeScript checks pass.
- Database connection works.
- Basic tests pass.

## Phase 1 — Design System and UI Foundation

Tasks:

1. Implement the color system.
2. Implement Light, Dark, and System themes.
3. Integrate Vazirmatn and Inter.
4. Implement RTL/LTR switching.
5. Create reusable buttons, inputs, cards, dialogs, drawers, and navigation components.
6. Define responsive breakpoints.
7. Define typography and spacing scales.
8. Implement accessibility foundations.
9. Create public and admin layouts.

Deliverables:

- Working design system.
- Responsive component library.
- Both language directions.
- Working theme switching.

Acceptance criteria:

- Components work in both directions.
- Theme switching works correctly.
- Mobile and desktop layouts are usable.
- No major visual inconsistencies.

## Phase 2 — Database and CMS Backend

Tasks:

1. Implement tenant-aware migrations for users, portfolios, memberships, and multiple addresses per portfolio.
2. Implement role and permission policies for platform administrators and portfolio owners.
3. Implement separate user approval/block and portfolio approval/block workflows with audit history.
4. Create models and relationships with portfolio-scoped queries.
5. Implement profile, translation, post, category, tag, skill, media, and content-block management.
6. Implement publication statuses, draft privacy, and timeline sorting.
7. Migrate the current single portfolio into an initial portfolio record.
8. Configure real email verification before opening customer registration.

Deliverables:

- Functional CMS backend.
- Database schema.
- Tenant-scoped CRUD endpoints/controllers.
- Platform moderation and portfolio membership authorization.
- Validation and authorization.
- Seed data.

Acceptance criteria:

- All core entities can be managed.
- Translations are stored correctly.
- Invalid data is rejected.
- Unauthorized users cannot access protected operations.
- Customers can access only portfolios they are members of.
- User and portfolio approval/block states are independent and enforced server-side.
- Database relationships work correctly.

## Phase 3 — Shared Role-Aware CMS

Tasks:

1. Implement one dashboard with role-scoped customer and platform-administrator views.
2. Implement profile editor.
3. Implement post list and editor.
4. Implement translation editor.
5. Implement content block editor.
6. Implement drag-and-drop timeline management.
7. Implement category and tag management.
8. Implement skill management.
9. Implement Media Library.
10. Implement content preview.
11. Implement SEO management.

Deliverables:

- Fully usable shared CMS dashboard.
- Functional content editing.
- Preview functionality.

Acceptance criteria:

- A portfolio owner can manage their own public content without editing code or accessing the database directly.
- A platform administrator can approve/block accounts and portfolios and manage global service settings.
- The administrator and customer experiences use the same panel and enforce role boundaries server-side.
- Persian and English content can be managed independently.
- Posts can be saved as drafts and published.
- Timeline order can be changed.
- Preview matches the public presentation.

## Phase 4 — Public Website

Tasks:

1. Implement the homepage.
2. Implement the 3D identity card.
3. Implement About and Expertise.
4. Implement the interactive timeline.
5. Implement category filters.
6. Implement featured projects.
7. Implement project detail pages.
8. Implement case study content rendering.
9. Implement Now section.
10. Implement contact CTA.
11. Implement footer.
12. Implement language switching.
13. Implement browser history integration for post overlays.

Deliverables:

- Complete bilingual public website.
- Responsive layouts.
- Interactive timeline.
- Project case studies.

Acceptance criteria:

- Public content is loaded from the database.
- No important content is hardcoded.
- Both languages work correctly.
- RTL/LTR layouts are correct.
- Post URLs work independently.
- The homepage remains a coherent single-page experience.

## Phase 5 — Communication, SEO and Analytics

Tasks:

1. Implement contact form submission.
2. Implement conditional form fields.
3. Implement spam protection.
4. Implement portfolio-owned contact message management in the shared CMS.
5. Route notifications to each portfolio owner's configured email and messaging channels.
6. Implement Telegram and Bale webhook intake, mapped replies, retries, and delivery audit.
7. Implement SEO metadata.
8. Implement sitemap.
9. Implement canonical URLs.
10. Implement language alternate links.
11. Implement Open Graph metadata.
12. Implement lightweight analytics.
13. Implement resume download and print-friendly layout.

Deliverables:

- Working portfolio-scoped contact and messaging system.
- SEO-ready public pages.
- Basic analytics dashboard.
- Resume functionality.

Acceptance criteria:

- Messages are safely stored.
- Messages and replies are visible only to the portfolio owner and authorized platform administrators.
- Bot replies map to the correct visitor and conversation; form-only messages use email unless the visitor has linked a bot conversation.
- Private information is protected.
- SEO metadata is correct for both languages.
- Sitemap contains published public pages only.
- Analytics does not significantly affect performance.

## Phase 6 — Quality Assurance and Optimization

Tasks:

1. Run automated tests.
2. Run frontend type checking.
3. Run linting.
4. Test RTL/LTR behavior.
5. Test all theme modes.
6. Test mobile and desktop layouts.
7. Test keyboard navigation.
8. Test reduced-motion mode.
9. Test file upload security.
10. Test authorization.
11. Optimize database queries.
12. Optimize images and assets.
13. Audit SEO.
14. Run Lighthouse tests.
15. Fix critical issues.

Deliverables:

- Test report.
- Performance report.
- Security review.
- Final bug fixes.

Acceptance criteria:

- Critical workflows pass.
- No known critical security vulnerabilities.
- No major responsive layout issues.
- No broken navigation.
- No significant console errors.
- Core Web Vitals are reasonably optimized.

## Phase 7 — Deployment and Documentation

Tasks:

1. Prepare production configuration.
2. Document environment variables.
3. Configure storage.
4. Configure database backup recommendations.
5. Configure cache and asset optimization.
6. Prepare deployment instructions.
7. Document administrator usage.
8. Document maintenance procedures.
9. Provide database migration instructions.
10. Document scheduled tasks if any.

Deliverables:

- Production-ready application.
- Deployment guide.
- Environment configuration example.
- Administrator guide.
- Maintenance documentation.

---

# 15. Testing Strategy

Testing must cover important application behavior.

Backend tests:

- Authentication.
- Authorization.
- Post CRUD.
- Translation handling.
- Publication rules.
- Timeline filtering and ordering.
- Media uploads.
- Contact submissions.
- File access protection.
- SEO routes.

Frontend tests:

- Theme switching.
- Language switching.
- RTL/LTR.
- Timeline filters.
- Post overlay behavior.
- Contact form validation.
- Responsive components.

End-to-end tests:

- Administrator login.
- Create a bilingual post.
- Publish a post.
- Display it in the timeline.
- Open its detail page.
- Submit a contact message.
- Manage the submitted message.

Do not claim a feature is complete without verifying it.

---

# 16. Content and Seed Data

Create realistic development seed data.

Include:

- One platform administrator account using environment-configured credentials.
- At least two clearly marked demonstration customer accounts and portfolios for tenant-isolation testing.
- One portfolio owner membership per demonstration portfolio.
- Persian and English profile translations for each demonstration portfolio.
- Several categories.
- Several technical skills.
- At least six sample timeline events.
- At least two sample projects.
- One certificate.
- One experience entry.

Clearly mark sample data as demonstration content.

Never hardcode personal information into reusable components.

The public website must obtain profile and content data from the database. Seed accounts must not bypass the production approval rules unless a test explicitly sets approved states.

---

# 17. Agent Execution Rules

These rules are mandatory.

## 17.1 Work Incrementally

Follow the defined phases in order.

Do not jump to later phases while core requirements of the current phase remain incomplete.

## 17.2 Inspect Before Changing

Before modifying an existing file:

- Inspect its current contents.
- Understand its dependencies.
- Preserve existing working behavior.
- Avoid unnecessary rewrites.

## 17.3 Do Not Make Unapproved Architectural Changes

If a requirement cannot be implemented as specified:

1. Explain the problem.
2. Present the simplest reliable alternative.
3. Explain the impact.
4. Wait for approval before making a significant architectural change.

Minor implementation details may be decided independently.

## 17.4 Avoid Over-engineering

Do not introduce:

- Microservices.
- Unnecessary repositories.
- Excessive design patterns.
- Event-driven infrastructure without a real need.
- Unnecessary queues or background jobs.
- Complex permission systems.
- Unnecessary packages.

Prefer simple, maintainable Laravel and Vue implementations.

## 17.5 No Fake Implementations

Do not use:

- Hardcoded dashboard statistics.
- Fake contact submission success.
- Static sample content in production components.
- Placeholder buttons without functionality.
- Simulated database operations.

Every implemented feature must have a real working behavior.

## 17.6 Phase Completion Reports

At the end of each phase, provide:

1. Completed tasks.
2. Important files created or modified.
3. Database changes.
4. Dependencies added.
5. Tests executed and their results.
6. Known limitations.
7. Remaining tasks.
8. Confirmation of acceptance criteria.

Do not report a task as completed unless it has been implemented and verified.

## 17.7 Keep Documentation Updated

Maintain:

- README.md
- ARCHITECTURE.md
- DATABASE.md
- IMPLEMENTATION_PLAN.md
- CHANGELOG.md

Update documentation when implementation decisions change.

---

# 18. First Instruction

Start with **Phase 0 only**.

Do not implement the entire product immediately.

First:

1. Inspect the current workspace.
2. Determine whether an existing project is present.
3. Verify the available runtime and dependency versions.
4. Identify any compatibility concerns.
5. Prepare the initial architecture and implementation plan.
6. Initialize the application if the workspace is empty.
7. Verify that the application runs.

Then report the Phase 0 results.

Wait for approval before starting Phase 1.

Your objective is not merely to produce code quickly.

Your objective is to deliver a polished, maintainable, secure, performant, and production-ready personal digital identity platform.
