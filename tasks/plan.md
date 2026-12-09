# Implementation Plan: Personal Digital Identity Platform

## User-authorized Design Restart (2026-12-09)

The design work is restarted against `doc/1-product-design.md`. This visual brief takes precedence over the earlier restrained/flat exploratory art direction; the new direction is minimal luxury, editorial typography, and controlled spatial 3D. Deliver native editable Penpot pages with documented motion and accessible static/reduced-motion states.

### Design sequence

1. Re-establish the spatial design system: theme tokens, typography, spacing, depth, materials, lighting, motion, and reusable controls.
2. Design the signature identity card and complete homepage for desktop/mobile, Persian/English, Light/Dark.
3. Design post overlays and featured-project case studies with browser-history states and responsive layouts.
4. Design CMS modules and responsive states, preserving Post-owned `show_in_timeline` / `sort_order` controls.
5. Add interaction/motion specification frames and review all themes, directions, sizes, and content labels.

### Acceptance checks

- All visible content is inside the frame that owns it; no empty frames caused by canvas-coordinate offsets.
- Hero communicates a 3D identity object, with a mobile-specific composition and reduced-motion/static treatment.
- Homepage section order follows the product brief; all seven timeline types remain Posts.
- Both themes and Persian/English variants exist across the public product and CMS.
- Demo identity and portfolio claims remain labeled `DEMO` / `[PLACEHOLDER]`.
- Text is native/editable and layers are named and grouped for implementation.
- Penpot prototypes or annotated motion frames specify trigger, state, transition, timing, mobile, and reduced-motion behavior.


## Overview

Build the bilingual Laravel, Vue, and Inertia portfolio/CMS in the ordered phases defined in `doc/0-product-and-agent-brief.md`. The development stack runs in Docker so the host's older PHP and Node installations are not project prerequisites.

## Architecture Decisions

- Use one Laravel application with Vue 3, TypeScript, Inertia, Tailwind, and Vite, matching the product brief.
- Run PHP and MySQL in Docker Compose; run frontend tooling in a Node container. Pin framework/runtime major versions to supported stable lines while allowing compatible patch updates through lockfiles and image tags.
- Use MySQL 8.4 LTS for local parity and stable behavior.
- Keep public content and admin CMS in the same Laravel application. Defer feature-specific models, schema, and UI until their planned phases.
- Use Laravel's official Vue starter kit as the initial Laravel/Inertia/Vue/TypeScript/Tailwind scaffold. Review its included authentication routes during Phase 2 before exposing any admin access.

## Task List

### Phase 0: Project Planning and Technical Foundation

- [x] Inspect workspace and verify Docker, runtime, and dependency compatibility.
- [x] Initialize the Laravel/Vue/Inertia application and configure Docker Compose for PHP, Node, and MySQL.
- [x] Add project conventions and documentation: README, architecture, database plan, implementation plan, changelog, and focused setup checklist.
- [x] Verify container startup, frontend compilation, TypeScript checks, and basic application tests.

### Checkpoint: Phase 0

- [x] The web application runs through Docker Compose.
- [x] Vite assets compile and the database connection works.
- [x] TypeScript and basic automated tests pass.
- [x] Phase 0 completion report records any environment limitations.

### Later Phases

Phases 1–7 remain gated by the product brief's approval checkpoints. Their detailed deliverables are in `IMPLEMENTATION_PLAN.md`.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Docker daemon or registry unavailable | Prevents a real container-based verification | Check daemon access early; report the exact blocked acceptance criteria if it cannot be resolved. |
| Laravel/Vue starter-kit defaults exceed the Phase 0 scope | May add authentication and UI conventions early | Keep defaults uncustomized and review route exposure in Phase 2. |
| Host PHP/Node versions are older than supported versions | Local host commands may fail | Execute project commands in PHP 8.5 and Node 26 containers. |

## Open Questions

- None for Phase 0. The Persian/English product scope and MySQL choice are specified in the brief.
