# Myfolio Design Specification

## Product direction

Myfolio is a bilingual personal identity and portfolio experience with an editorial feel. It balances a concise professional introduction, a browsable project collection, a chronological career story, and a clear contact path. The identity art is a restrained CSS-friendly orbital composition. It is represented as editable vectors and placeholders in the design source; it does not depend on a portrait being supplied.

All example work history, profile values, contact messages, activity counts, project outcomes, and media are marked `DEMO` or `[PLACEHOLDER]`. Replace them with verified owner content before publication. No example record is presented as the owner's real history.

## Foundations

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#F5F6F8` | `#111318` |
| Surface | `#FFFFFF` | `#191D24` |
| Elevated surface | `#ECEFF3` | `#202630` |
| Primary text | `#20242C` | `#F5F6F8` |
| Secondary text | `#626975` | `#A6ACB7` |
| Border | `#E0E4E9` | `#303641` |
| Accent | `#398F78` | `#4EAA91` |

Use the accent for actions, active states, links, and timeline markers. Status also uses a text label or icon, never color alone. Status colors: success accent, warning `#9A6B18` (light) / `#E6B86A` (dark), danger `#BD5454` (light) / `#D87575` (dark).

- Type: Inter for English and Latin metadata; Vazirmatn for Persian. Keep actual text as text layers.
- Scale: 12, 14, 16, 24, 32, 48 px; body line height 1.5 with additional leading for Persian where needed.
- Spacing: 4, 8, 12, 16, 24, 32, 48 px.
- Corners: 7–8 px for fields and compact controls; 10 px for buttons; 12–14 px for cards; 20–22 px for identity/media surfaces.
- Borders define surfaces; reserve shadows for overlays. Avoid large accent fills, heavy gradients, and ornamental glass effects.
- Theme modes: Light, Dark, System. The frames show Light and Dark; implementation persists manual choice, resolves System from OS preference, and applies the same theme to public and CMS routes.

## Reusable patterns

- Navigation: desktop links, language selector, theme control; on mobile, a separate full-height navigation sheet.
- Buttons: primary, secondary, quiet; states include idle, hover, keyboard focus, disabled, and loading.
- Badges: content type, featured, publication state, and DEMO; labels remain readable at small sizes.
- Project card: media, type, title, summary, technologies/role, and destination.
- Timeline Post card: year, connected node, type, featured state, title, excerpt, and direct URL.
- Form field: visible label, helper text, error/focus treatment, and touch-friendly height.
- Contact: anchored desktop drawer and mobile bottom sheet; fields remain usable with keyboard and touch.
- CMS table/list: filters, clear publication status, inline timeline visibility and ordering, and a stacked mobile row layout.

## Public page anatomy

### Homepage

Header and locale/theme controls → identity hero → About & Expertise → timeline with category filters → featured project cards → optional Now section → contact call-to-action and footer. Desktop uses a two-column identity hero and vertical timeline. Mobile reorders the identity artwork and text into a readable stack, uses a separate navigation sheet, and preserves project card hierarchy.

### Timeline

The source is published Posts with `show_in_timeline = true`; timeline events are not separate records. Filter by all seven post types: Project, Experience, Certificate, Education, Achievement, Open Source, Article. Group visible events by event year. `sort_order` provides manual ordering within the selected chronological grouping. Keep event date distinct from publication date. Omit unpublished or unselected Posts.

### Project detail / Case Study

Breadcrumb and title → type/role/technologies/date → cover media → share and reading time → section index on desktop → flexible content sections → gallery/results → related Posts → previous/next navigation. Supported content blocks: Heading, Paragraph, Image, Image Gallery, Video Embed, Code Block, Quote, Technology List, Divider. Mobile uses a single content column and a compact back/share control.

### Contact

Persistent call-to-action: `به کمکت نیاز دارم` / `Need My Help?`. Open the desktop drawer or mobile bottom sheet. Use an accessible name, close action, visible focus, and focus return. The design includes the form state; confirmation and validation messages are shared component states.

## CMS information architecture

Dashboard → Profile → Posts & timeline → Categories & tags → Skills & technologies → Media library → Messages → SEO & settings → Content preview.

Timeline visibility and sorting are edited on the Post. The Post record carries: type, publication state, event date, published date, `show_in_timeline`, `sort_order`, featured state, translations, taxonomy, SEO fields, and validated content blocks. Persian and English translations are fields on the same logical Post, not duplicated business entities.

The Posts module supports search, type/status filters, locale visibility, drafts/published state, preview, and per-Post timeline controls. The editor includes translation tabs, editable title/excerpt/body/slug, type/category/tag/status, timeline controls, ordering, and SEO. CMS responsive frames cover Dashboard, Posts, and Post editor on desktop, tablet, and mobile. Other module frames use the same desktop shell, semantic tokens, and responsive list/card patterns.

## Language and direction

- Persian route namespace `/fa`, document `lang="fa"` and `dir="rtl"`.
- English route namespace `/en`, document `lang="en"` and `dir="ltr"`.
- Preserve the current translated page when switching locale; if no matching translation exists, show the explicit fallback state.
- Use language-appropriate date formatting in the interface while storing normalized dates.
- Mixed technical identifiers, URLs, and email addresses remain LTR within RTL layouts.

## Content safety and empty states

Empty `Now` content hides the section. Empty image slots use a labeled media placeholder. Draft content is visible only in CMS preview. Demo dashboard metrics and message sender details are illustrative only. Never infer identity, employment, education, dates, awards, or outcomes from this visual sample.
