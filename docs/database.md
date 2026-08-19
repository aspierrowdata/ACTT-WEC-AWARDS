# Database Architecture — Phase 2

## Overview
PostgreSQL via Prisma. No voting tables (votes handled externally by CastVote).

## ER Diagram (text)

```
users 1──* nomination_status_history (changed_by)
users 1──* activity_logs
award_categories 1──* nominations
award_categories 1──* nominees
institutions 1──* nominations
sectors 1──* nominations
nominations 1──* nomination_documents
nominations 1──* nomination_status_history
nominations 1──1 nominees (approved)
```

## Tables
- `users` — SUPER_ADMIN | ADMIN | REVIEWER | CONTENT_MANAGER, bcrypt hash, isActive
- `award_categories` — slug unique, eligibility/criteria TEXT, is_demo flag, status ACTIVE/DRAFT/ARCHIVED
- `institutions` / `sectors` — normalized lookups for nominations
- `nominations` — public_reference UNIQUE `ACTT-2026-XXXX` (CHECK constraint), FK category/sector/institution, nominee+nominator denormalized, narrative TEXT fields, status workflow, submission/review/publication dates
- `nominees` — 1:1 with approved nomination, published flag for public listing
- `nomination_documents` — private by default, file_size CHECK <=20MB, storage_path never exposed
- `nomination_status_history` — audit trail
- `important_dates` — enum kinds for all required dates
- `site_settings` — singleton JSON for hero/contact/social/voting_url
- `faqs`, `contact_messages`, `activity_logs`

## Constraints & Indexes
- UUIDv4 PKs (`gen_random_uuid()`), FKs with ON DELETE RESTRICT/SET NULL/CASCADE as appropriate
- UNIQUE: users.email, categories.slug, sectors.name, nominations.public_reference, nominees.slug/nomination_id, important_dates.slug
- CHECK: public_reference format, file_size
- Indexes on all FKs, status, slugs, dates (see migration.sql)
- updated_at triggers via `update_updated_at()`

## Security / RLS
- Application-level RBAC (see `docs/security.md` + `src/lib/auth.ts`): SUPER_ADMIN > ADMIN > REVIEWER > CONTENT_MANAGER
- Anonymous SELECT limited to: ACTIVE categories, published nominees, published FAQs, site_settings, important_dates
- Documents with visibility PRIVATE only via server-side signed URL; never returned in public queries (see `src/lib/queries.ts`)
- No `votes` tables — explicitly excluded
- Recommendation for Supabase/Neon RLS: enable RLS and create policies mirroring `src/lib/queries.ts` if using row-level security

## Migrations
- `prisma/migrations/0001_foundation/migration.sql` — hand-authored, deterministic (no binary fetch needed offline)
- `prisma/schema.prisma` is source of truth; run `npm run db:generate` after `prisma` binary available, `npm run db:deploy` in prod

## Demo Data
- 6 categories with `is_demo=true` and `(Demo)` suffix, slugs `*-demo` — see `prisma/seed/demo-categories.ts`
- Seed idempotent via `upsert` on slug

## Verification
- `npm run typecheck` — Prisma types flow into src/types/db.ts
- `GET /api/health` now includes dbCheck
- Run against local Postgres: `DATABASE_URL=postgresql://... npm run db:deploy && npm run db:seed`
