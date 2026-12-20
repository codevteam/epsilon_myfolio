# MYFOLIO — Complete Visual Redesign & Interactive 3D Experience

> **Rebrand note (2026-12-11):** The customer-facing product brand is now **AboutMy**, with the line «هر آنچه منم». This earlier brief remains a visual reference only; references below to the Myfolio brand name are superseded. Preserve the technical repository name `epsilon_myfolio` and the two selectable portfolio themes.

## 1. Your Mission

Redesign Myfolio as a premium, distinctive, interactive personal digital identity and portfolio platform.

The current design is too conventional, flat, and visually generic. It does not communicate the intended three-dimensional experience, distinctive professional identity, or experimental interaction design.

Your task is to create a significantly more sophisticated design while preserving the approved product architecture and content requirements.

Use the previously supplied Myfolio concept image as a visual direction reference.

**Important:**
- Do not copy the reference image or existing Figma community templates.
- Do not reproduce an existing portfolio design.
- Use the reference only to understand the desired visual atmosphere, composition, and relationship between 3D elements and interface components.
- Create an original visual identity for Myfolio.

The result must look like a carefully art-directed digital product, not a generic portfolio template.

---

# 2. Core Art Direction

The visual direction combines:

- Minimal Luxury
- Professional Editorial Design
- Experimental 3D
- Spatial User Interface
- Refined Futuristic Aesthetics

The experience must communicate:

- Professionalism
- Credibility
- Technical expertise
- Creativity
- Attention to detail
- A distinctive personal identity

Avoid making the interface look playful, childish, excessively decorative, or like a gaming website.

The design must be bold and experimental without losing professional credibility.

## Visual characteristics

Use:
- Strong typography and clear visual hierarchy.
- Carefully controlled negative space.
- Layered compositions.
- Spatial depth and perspective.
- Subtle glass and translucent materials.
- Refined lighting and reflections.
- Elegant gradients.
- Asymmetric compositions where appropriate.
- Meaningful motion and transitions.
- High-quality image compositions.

Avoid:
- Generic rounded-card layouts.
- Repeating the same card design throughout the website.
- Excessive glassmorphism.
- Excessive glowing effects.
- Random floating decorative objects.
- Unnecessary borders around every component.
- Large empty areas without visual purpose.
- Flat, disconnected sections.

Every visual element must have a reason to exist.

---

# 3. Three-Dimensional Experience — A Core Design Requirement

Three-dimensional design is a fundamental part of Myfolio, not an optional decorative effect.

The entire public website must communicate a consistent spatial visual language.

However, this does not mean every component should become a 3D object.

Use a combination of:

1. CSS 3D transforms.
2. Perspective and layered depth.
3. Parallax effects.
4. Scroll-driven animations.
5. Controlled lighting and reflections.
6. Floating spatial elements.
7. Three.js / WebGL for selected elements where it provides meaningful value.

## 3.1 Spatial Design System

Define a consistent spatial system for the website.

Specify:
- Perspective values.
- Depth levels.
- Layer hierarchy.
- Rotation limits.
- Lighting direction.
- Shadow behavior.
- Material appearance.
- Transition timing.
- Scroll interaction behavior.

Create reusable depth levels such as:
- Background layer.
- Atmospheric layer.
- Decorative spatial objects.
- Main interface layer.
- Floating interactive elements.
- Foreground elements.

The visual depth must be consistent across all sections.

## 3.2 Continuous Spatial Narrative

The sections must not feel like independent flat website blocks.

Create a continuous visual narrative from the Hero to the final section.

Possible visual techniques:
- A spatial object that gradually transforms while scrolling.
- Background geometry that continues between sections.
- Elements that move between depth planes.
- Subtle perspective changes.
- Connecting lines and visual paths.
- Scroll-triggered transitions between visual environments.

Do not force these techniques into every section. Use them where they strengthen the experience.

## 3.3 Performance Requirements

Maintain a balance between visual quality and performance.

- Do not use WebGL for ordinary cards, buttons, text, or forms.
- Use CSS 3D for lightweight transformations.
- Reserve Three.js for genuinely valuable 3D scenes or objects.
- Avoid unnecessary continuous rendering.
- Use lazy loading for heavy visual assets.
- Support reduced-motion preferences.
- Provide static fallbacks for unsupported devices.
- Avoid effects that reduce text readability.

The design must remain practical to implement in a production website.

---

# 4. Hero — Signature 3D Identity Card

This is the most important component of Myfolio.

The Hero must be redesigned from the ground up.

It must not resemble a conventional portfolio hero with a profile image beside a text block.

The Identity Card must become a recognizable signature of Myfolio.

## 4.1 Identity Card Concept

Design an advanced digital identity card with:

- A distinctive geometric composition.
- A strong three-dimensional appearance.
- Multiple visual depth layers.
- A carefully integrated profile image.
- Subtle glass or premium material effects.
- Controlled lighting and reflections.
- Refined typography.
- Meaningful visual details.

The profile image must be an integral part of the 3D composition, not simply an ordinary photograph placed inside a rectangular card.

Explore:
- Perspective distortion.
- Multiple depth planes.
- Layered image framing.
- Subtle floating elements.
- Refined reflections.
- Light interaction.
- Controlled parallax.

The card should feel like a physical digital object floating in space.

Do not make it look like a generic glass card.

## 4.2 Card Information Hierarchy

Include:

- Full name.
- Professional title.
- Short professional introduction.
- Profile image.
- Availability status.
- Main areas of expertise.
- Social links.
- Email/contact access.

Do not include location information.

Resume download must be placed in the global top navigation, not inside the Identity Card.

The main collaboration CTA must be a separate fixed interface element outside the Identity Card.

## 4.3 Hero Layout

The Hero should occupy approximately 70–80% of the initial desktop viewport height.

Create a strong visual balance between:
- The Identity Card.
- Professional introduction.
- Spatial 3D environment.
- Navigation.
- Main visual elements.

Do not allow decorative objects to compete with the user's identity.

The user must immediately understand who the website belongs to and what this person does.

## 4.4 Identity Card Interactions

Design the following interactions:

- Subtle 3D tilt based on pointer movement.
- Controlled parallax between internal layers.
- Dynamic lighting response.
- Subtle hover elevation.
- Smooth entry animation.
- Carefully controlled transitions.

Avoid excessive rotation or movement.

The card must remain readable and stable.

---

# 5. Homepage — Approved Information Architecture

The homepage must remain a single long-form experience.

Preserve this exact section order:

## Section 01 — Hero / Identity

The signature 3D Identity Card and professional introduction.

## Section 02 — About & Expertise

Present:
- Professional introduction.
- Areas of expertise.
- Main technical skills.
- Technologies and tools.
- Skill categories.

Use a distinctive visual composition.

Do not present all skills as ordinary pills or identical cards.

Explore:
- Spatial groupings.
- Typographic compositions.
- Structured technology clusters.
- Subtle interactive visual relationships.

## Section 03 — Professional Journey / Timeline

This is the central storytelling section of Myfolio.

Design a sophisticated vertical timeline.

It must communicate professional growth, not simply display a list of dated cards.

Include:
- Work experience.
- Projects.
- Education.
- Certificates.
- Achievements.
- Open-source contributions.
- Articles.

Timeline functionality:
- Filter by event type.
- Select a year.
- Chronological ordering.
- Featured events.
- Scroll-triggered entrance animations.
- Clear visual progression.
- Click to open event details.
- Direct navigation to the corresponding post URL.

Each content type must have an appropriate visual treatment.

For example:
- Work experience should communicate career progression.
- Projects should communicate creation and technical contribution.
- Education and certificates should communicate learning and achievement.
- Articles should communicate knowledge sharing.
- Open-source contributions should communicate community participation.

Do not create a separate timeline entity.

Timeline entries are Posts configured with `show_in_timeline` and `sort_order`.

## Section 04 — Featured Projects

Create a visually rich project showcase.

Do not use a grid of identical cards.

Use a combination of:
- Large featured project compositions.
- Asymmetric layouts.
- Image-focused presentations.
- Editorial layouts.
- Secondary project previews.

For each project, show available information:
- Project title.
- Short description.
- Project image.
- My role.
- Main technologies.
- Results when actual results are available.

Selected projects should have more visually rich presentations.

## Section 05 — Now / Currently

Present:
- Current activities.
- Ongoing projects.
- Learning interests.
- Current professional focus.

Hide the section when no content exists.

## Section 06 — Contact & Footer

Create a distinctive final section that continues the visual narrative.

Include:
- A clear collaboration invitation.
- Social links.
- Contact information.
- Resume access.
- Footer navigation.

Avoid a generic footer.

---

# 6. Fixed Collaboration Interface

Create a persistent collaboration CTA outside the Identity Card.

Requirements:
- Fixed positioning.
- Clear visual hierarchy.
- Does not obstruct important content.
- Adapts to desktop and mobile.
- Opens a responsive contact drawer or bottom sheet.

Persian label:

«به کمکت نیاز دارم»

English label:

"Need My Help?"

The contact interface must support:
- Project Proposal.
- Job Opportunity.
- Consulting.
- General Message.

The complete form design must include conditional fields and appropriate validation states.

---

# 7. Navigation and Scrolling Experience

Create a refined navigation system.

Requirements:
- Fixed or floating navigation.
- Active section indicator.
- Scroll progress or section position indicator.
- Language switch.
- Theme switch.
- Resume download.
- Responsive mobile navigation.

The navigation must remain visually lightweight.

## Scrolling behavior

Use:
- Smooth transitions.
- Scroll-driven animations.
- Section entrance animations.
- Controlled parallax.
- Progressive visual transformations.

Scroll Snap may be used selectively where it improves the experience.

Do not force Scroll Snap across the entire page.

Normal scrolling must remain comfortable and predictable.

Avoid hijacking the browser's scroll behavior.

---

# 8. Project and Post Detail Experience

Every post must have an independent URL.

The selected presentation is:

**Full-page overlay over the homepage with independent URL and browser history support.**

Design:
- Full-screen or near-full-screen overlay.
- Clear close action.
- Back/forward browser behavior.
- Direct URL access.
- Shareable links.
- Responsive layout.
- Smooth opening and closing transitions.

The detail design must support:
- Projects.
- Work experience.
- Education.
- Certificates.
- Achievements.
- Open-source contributions.
- Articles.

## Project Case Studies

Only featured projects need the richer Case Study experience.

Create flexible content layouts for:
- Overview.
- Problem / Challenge.
- My Role.
- Responsibilities.
- Technical Approach.
- Architecture.
- Technologies.
- Image Gallery.
- Results.

Use large visual compositions, diagrams, and galleries where appropriate.

Do not force every project to use the same content structure.

---

# 9. Light and Dark Themes

Both themes are mandatory.

The entire public website and CMS must be designed in both themes.

Do not create one theme and merely invert colors.

## Dark Theme

- Background: #111318
- Surface: #191D24
- Elevated: #202630
- Primary text: #F5F6F8
- Secondary text: #A6ACB7
- Border: #303641
- Accent: #4EAA91

## Light Theme

- Background: #F5F6F8
- Surface: #FFFFFF
- Elevated: #ECEFF3
- Primary text: #20242C
- Secondary text: #626975
- Border: #E0E4E9
- Accent: #398F78

The green accent is part of the Myfolio brand identity.

Preserve its identity across both themes.

Define theme-specific:
- Shadows.
- Surface materials.
- Glass effects.
- Depth perception.
- Borders.
- Gradients.
- Interactive states.
- Focus states.
- Hover effects.

Light theme must feel clean, bright, refined, and minimal.

Dark theme must feel deep, elegant, and spatial.

Theme preferences:
- Light.
- Dark.
- System.

Use a short, refined fade transition when switching themes.

---

# 10. Persian and English

Support:
- Persian RTL.
- English LTR.

Typography:
- Vazirmatn for Persian.
- Inter for English.

The two languages must share the same design system but may use different compositions where necessary.

Do not simply mirror every element.

Pay special attention to:
- Text alignment.
- Navigation.
- Timeline direction.
- Image composition.
- Icon placement.
- Card layout.
- Responsive behavior.
- Typography hierarchy.

All text must remain editable.

Do not convert text into images or outlines.

---

# 11. Mobile Design

Mobile must be designed intentionally, not treated as a smaller desktop.

The mobile experience should preserve the brand identity while reducing unnecessary complexity.

## Mobile Hero

Use:
- Profile image at the top.
- Professional information below.
- Carefully layered composition.
- Compact navigation.
- Accessible interaction controls.

The Identity Card should have a dedicated mobile composition.

Do not simply shrink the desktop 3D card.

## Mobile 3D Behavior

Do not use heavy 3D interactions on mobile.

Preserve:
- Depth.
- Layering.
- Visual identity.
- Subtle lighting.
- Refined transitions.

Remove or simplify:
- Pointer-based tilt.
- Heavy parallax.
- Continuous WebGL rendering.
- Complex scroll interactions.

Provide accessible alternatives.

## Mobile Layouts

Design dedicated mobile screens for:
- Homepage.
- Timeline.
- Featured projects.
- Project detail.
- Contact drawer.
- Navigation.

All content must remain readable and usable.

---

# 12. Admin CMS Design

The CMS must follow the same visual identity while maintaining a practical administrative interface.

Design both Light and Dark themes.

Required modules:

1. Dashboard.
2. Profile Management.
3. Posts and Timeline Management.
4. Post Editor.
5. Translation Management.
6. Categories and Tags.
7. Skills and Technologies.
8. Media Library.
9. Contact Messages.
10. SEO and Settings.
11. Content Preview.

The CMS should prioritize usability and information density over decorative 3D effects.

Use spatial effects only where they improve the experience.

## 12.1 Multi-tenant and role-aware states

The CMS remains one shared panel for portfolio customers and platform administrators. Do not design a separate admin application.

- A portfolio customer sees and edits only their own portfolio and its messages.
- A platform administrator can switch between platform-wide account/moderation views and a selected portfolio context.
- Show separate, clear approval and blocked states for a user account and for each resume. Email verification status must not appear as a substitute for administrator approval.
- Owners need clear feedback when a portfolio is pending, approved, rejected, or blocked; blocked content is not publicly visible.
- Destructive or global actions such as blocking an account, blocking a resume, or changing ownership require confirmation and an audit reason.
- Multiple public addresses should appear as aliases of one portfolio with one canonical address; do not make duplicate resume editors for aliases.

The same responsive, accessible visual system must serve customer and administrator contexts, while navigation, actions, and data remain permission-scoped.

The admin interface must be:
- Responsive.
- Accessible.
- Consistent.
- Easy to navigate.
- Suitable for long-term content management.

Design the important states:
- Empty states.
- Loading states.
- Validation errors.
- Success feedback.
- Confirmation dialogs.
- Search and filtering.
- Pagination.
- Editing states.

---

# 13. Design System and Component Architecture

Before completing the screens, establish a reusable design system.

Define:
- Color tokens.
- Typography scale.
- Spacing system.
- Grid system.
- Breakpoints.
- Radius scale.
- Shadow system.
- Elevation and depth levels.
- Motion principles.
- Icon rules.
- Component variants.

Create reusable components for:
- Navigation.
- Identity Card.
- Buttons.
- Theme Switcher.
- Language Switcher.
- Timeline Events.
- Timeline Filters.
- Project Previews.
- Post Detail Overlay.
- Contact Drawer.
- Form Controls.
- Status Indicators.
- CMS Navigation.
- Admin Tables.
- Content Editor Controls.

Components must have consistent visual and interaction behavior.

---

# 14. Accessibility and Motion

Support:
- Keyboard navigation.
- Visible focus indicators.
- Semantic hierarchy.
- Sufficient contrast.
- Reduced-motion preferences.
- Accessible forms.
- Accessible overlays and drawers.
- Escape key behavior.
- Focus management.

Animations must not prevent users from reading or interacting with content.

Provide reduced-motion alternatives for all major motion effects.

---

# 15. Penpot Deliverables

Create a complete and organized Penpot file.

Use clearly named pages and frames.

Suggested organization:

### Page 01 — Design System
- Color tokens.
- Typography.
- Spacing.
- Depth system.
- Components.
- Component variants.
- Motion specifications.

### Page 02 — Public Website / Desktop
- Homepage Light.
- Homepage Dark.
- Timeline states.
- Project detail Light.
- Project detail Dark.
- Contact overlay.

### Page 03 — Public Website / Mobile
- Homepage Light.
- Homepage Dark.
- Timeline.
- Project detail.
- Contact bottom sheet.
- Mobile navigation.

### Page 04 — Admin CMS / Desktop
- Dashboard.
- Profile.
- Posts.
- Post editor.
- Translation management.
- Categories and tags.
- Skills.
- Media.
- Messages.
- Settings and SEO.

### Page 05 — Admin CMS / Responsive
- Important mobile and tablet layouts.

### Page 06 — Interactions & Motion
- Identity Card 3D behavior.
- Scroll transitions.
- Timeline interactions.
- Theme switching.
- Overlay navigation.
- Contact drawer.
- Mobile interactions.

All text must be editable.

Use reusable components and variants.

Organize layers meaningfully.

---

# 16. Required Design Specifications

For every major interaction, document:

- Trigger.
- Initial state.
- Transition.
- Final state.
- Duration.
- Easing.
- Mobile behavior.
- Reduced-motion behavior.

For 3D elements, document:
- Perspective.
- Transform behavior.
- Rotation limits.
- Depth.
- Lighting.
- Shadows.
- Pointer interaction.
- Scroll interaction.

Penpot prototypes should demonstrate the intended interactions wherever supported.

If Penpot cannot accurately simulate a particular 3D effect, document the intended production behavior instead of pretending that the prototype fully implements it.

---

# 17. Execution Plan

Execute the work in this order:

## Phase 1 — Art Direction and Design System
- Establish the final visual language.
- Define spatial design principles.
- Define both themes.
- Create core components.
- Present the Identity Card direction.

## Phase 2 — Signature Identity Card
- Design desktop and mobile compositions.
- Design Light and Dark variants.
- Define 3D layers and interactions.
- Refine typography and visual hierarchy.

## Phase 3 — Public Homepage
- Build all six sections.
- Create the continuous spatial narrative.
- Design timeline and project variations.
- Complete both themes.

## Phase 4 — Detail Experiences
- Design project Case Studies.
- Design reusable post detail layouts.
- Design the overlay behavior.

## Phase 5 — Admin CMS
- Design all required modules.
- Apply both themes.
- Ensure responsive usability.

## Phase 6 — Interactions and Quality Review
- Connect prototype interactions.
- Review RTL/LTR.
- Review Light/Dark consistency.
- Review mobile layouts.
- Review accessibility.
- Review visual consistency.
- Review implementation feasibility.

Do not stop after creating attractive static screenshots.

The deliverable must be a coherent, organized, interactive design system and complete set of screens.

---

# 18. Acceptance Criteria

The design is not complete until all of the following are satisfied:

- The Identity Card is distinctive and clearly three-dimensional.
- The Hero occupies approximately 70–80% of the initial desktop viewport height.
- The profile image is integrated into the spatial composition.
- The entire public website shares a coherent 3D visual language.
- The homepage follows the six approved sections in the correct order.
- The vertical timeline is visually distinctive and interactive.
- Project layouts are varied and editorial.
- Both Light and Dark themes are complete.
- Persian RTL and English LTR are properly designed.
- Desktop and mobile have intentional layouts.
- Mobile interactions are simplified without losing visual identity.
- Project details support independent URLs and overlay presentation.
- The CMS includes all agreed modules.
- Components are reusable and consistently organized.
- Interactions and motion specifications are documented.
- Performance and accessibility considerations are reflected in the design.

Do not silently omit requirements.

Do not replace missing design work with generic placeholders.

Do not consider the work finished simply because the homepage looks attractive.

**The final result must feel like a premium, professionally art-directed, spatial digital identity experience — unmistakably Myfolio.**
