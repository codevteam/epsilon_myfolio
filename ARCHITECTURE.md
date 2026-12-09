# Architecture

## Product shape

The project is a single Laravel application. Laravel owns routing, validation, authorization, persistence, and server-rendered Inertia responses. Vue 3 and TypeScript provide the interactive UI. Vite compiles the browser assets. There is no separate REST API planned.

The application has two logical surfaces:

- Public bilingual portfolio, with locale-prefixed URLs (`/fa` and `/en`).
- Private CMS dashboard, with administrator-only routes under `/admin`.

## Runtime

Docker Compose is the development runtime:

- `app`: PHP 8.5 CLI, Composer, and the PDO MySQL extension.
- `frontend`: Node.js 26 and npm.
- `db`: MySQL 8.4 LTS with a persistent named volume.

The PHP and frontend services share the project directory. The frontend dependencies and Composer cache use named volumes. Database port 3306 is kept on the Compose network.

## Initial framework scaffold

The intended scaffold is Laravel 13 with Laravel's official Vue starter kit. This supplies Vue 3, TypeScript, Inertia, Tailwind, Vite, and baseline test tooling. The starter kit may include authentication scaffolding; its routes must be reviewed and restricted to the single administrator use case during Phase 2 before any deployment.

## Boundaries

- Keep business rules out of controllers; use Form Requests, policies, and focused services where needed.
- Separate shared entities from localized translations.
- Keep public content, admin management, and private contact data behind separate access paths.
- Treat structured case-study blocks as validated data and render them safely.
- Avoid introducing database tables or abstractions before the corresponding feature phase.

## Decisions and constraints

- PHP 8.5 is selected because Laravel 13 supports PHP 8.3–8.5 and the local Docker cache provides PHP 8.5.9 through the Composer image.
- Node 26 is the active LTS line on the project date and is installed from the official Alpine package repository because Docker Hub denied the `node:26-alpine` manifest request.
- MySQL 8.4 is the stable LTS line and is already available in the local Docker image cache.
- Docker image and Alpine package sources can be redirected through explicitly supplied organization-approved mirror variables. Composer can use a separate Packagist-compatible mirror URL.
- Docker Hub access to the direct `php:8.5-cli-bookworm` and `node:26-alpine` tags returned 403. The selected PHP and Node versions were obtained from the already-cached PHP 8.5 Composer image and Alpine's official package repository, respectively.
- Packagist access timed out from the Docker build. Until that is available, no Laravel application or dependency lockfiles can be created or verified.

## Change process

Follow the phases in `IMPLEMENTATION_PLAN.md` and the detailed acceptance criteria in the product brief. Significant architecture changes require an explanation and approval before implementation.
