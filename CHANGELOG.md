# Changelog

## Unreleased

- Recorded the approved multi-tenant portfolio-service direction: customer-owned editing, separate administrator approval/blocking for accounts and resumes, portfolio-owner message routing, one shared role-aware CMS, and multiple addresses mapped to one resume.
- Added ADR-001 and updated the product brief, architecture, database plan, design guide, and implementation roadmap. Path aliases are the recommended starting point; custom domains and other open questions remain undecided.
- Read and recorded the product specification and phased acceptance criteria.
- Added Docker Compose development services for PHP 8.5, Node 26, and MySQL 8.4.
- Built the PHP and frontend images, verified the PHP MySQL driver, confirmed Node/npm versions, and verified a PHP-to-MySQL connection.
- Made approved image, Alpine package, and Composer mirrors configurable without hard-coding a provider.
- Created the Laravel 13.45.0 application from Laravel's official Vue starter kit and installed PHP and JavaScript dependencies from default official repositories.
- Added initial architecture, database, implementation, and setup documentation.
- Verified Composer metadata, frontend production build, TypeScript checks, application startup, MySQL migration status, and 42 Laravel tests (147 assertions).
- Completed Phase 0; Phase 1 remains gated on the user's review and approval.
