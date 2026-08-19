-- Phase 2 — Foundation PostgreSQL Architecture
-- ACTT-WEC Prestige Awards ’26 — No voting tables
-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN','ADMIN','REVIEWER','CONTENT_MANAGER');
CREATE TYPE "CategoryStatus" AS ENUM ('ACTIVE','DRAFT','ARCHIVED');
CREATE TYPE "InstitutionStatus" AS ENUM ('ACTIVE','INACTIVE');
CREATE TYPE "SectorStatus" AS ENUM ('ACTIVE','INACTIVE');
CREATE TYPE "NominationType" AS ENUM ('INDIVIDUAL','TEAM','INSTITUTIONAL');
CREATE TYPE "NominationStatus" AS ENUM ('DRAFT','PENDING','UNDER_REVIEW','APPROVED','REJECTED','WITHDRAWN','PUBLISHED');
CREATE TYPE "DocumentVisibility" AS ENUM ('PRIVATE','PUBLIC');
CREATE TYPE "ImportantDateKind" AS ENUM ('NOMINATIONS_OPEN','NOMINATIONS_CLOSE','VERIFICATION','NOMINEES_ANNOUNCED','VOTING_OPENS','VOTING_CLOSES','AWARDS_CEREMONY','CUSTOM');
CREATE TYPE "VotingStatus" AS ENUM ('NOT_STARTED','OPEN','CLOSED','ANNOUNCED');
CREATE TYPE "FaqStatus" AS ENUM ('PUBLISHED','DRAFT');
CREATE TYPE "ContactMessageStatus" AS ENUM ('NEW','READ','REPLIED','ARCHIVED');

-- Tables
CREATE TABLE "users" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "password_hash" TEXT,
  "role" "UserRole" NOT NULL DEFAULT 'ADMIN',
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "users_role_idx" ON "users"("role");
CREATE INDEX "users_is_active_idx" ON "users"("is_active");

CREATE TABLE "award_categories" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "short_description" TEXT NOT NULL,
  "full_description" TEXT,
  "eligibility" TEXT,
  "criteria" TEXT,
  "image_url" TEXT,
  "status" "CategoryStatus" NOT NULL DEFAULT 'ACTIVE',
  "display_order" INTEGER NOT NULL DEFAULT 0,
  "is_demo" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "award_categories_status_idx" ON "award_categories"("status");
CREATE INDEX "award_categories_display_order_idx" ON "award_categories"("display_order");

CREATE TABLE "institutions" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" TEXT NOT NULL,
  "type" TEXT,
  "location" TEXT,
  "status" "InstitutionStatus" NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "institutions_status_idx" ON "institutions"("status");

CREATE TABLE "sectors" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" TEXT NOT NULL UNIQUE,
  "description" TEXT,
  "status" "SectorStatus" NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "sectors_status_idx" ON "sectors"("status");

CREATE TABLE "nominations" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "public_reference" TEXT NOT NULL UNIQUE,
  "category_id" UUID NOT NULL REFERENCES "award_categories"("id") ON DELETE RESTRICT,
  "nomination_type" "NominationType" NOT NULL DEFAULT 'INDIVIDUAL',
  "sector_id" UUID REFERENCES "sectors"("id") ON DELETE SET NULL,
  "institution_id" UUID REFERENCES "institutions"("id") ON DELETE SET NULL,
  "nominee_name" TEXT NOT NULL,
  "nominee_email" TEXT,
  "nominee_phone" TEXT,
  "nominee_institution" TEXT,
  "nominee_department" TEXT,
  "nominee_bio" TEXT,
  "nominee_image_url" TEXT,
  "achievements" TEXT NOT NULL,
  "impact" TEXT NOT NULL,
  "leadership_contribution" TEXT NOT NULL,
  "supporting_evidence" TEXT,
  "nominator_name" TEXT NOT NULL,
  "nominator_email" TEXT NOT NULL,
  "nominator_phone" TEXT,
  "nominator_relationship" TEXT,
  "nominator_institution" TEXT,
  "status" "NominationStatus" NOT NULL DEFAULT 'PENDING',
  "submission_date" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "review_date" TIMESTAMPTZ,
  "publication_date" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_public_reference_format CHECK ("public_reference" ~ '^ACTT-2026-[A-Z0-9]{4,8}$')
);
CREATE INDEX "nominations_category_id_idx" ON "nominations"("category_id");
CREATE INDEX "nominations_sector_id_idx" ON "nominations"("sector_id");
CREATE INDEX "nominations_institution_id_idx" ON "nominations"("institution_id");
CREATE INDEX "nominations_status_idx" ON "nominations"("status");
CREATE INDEX "nominations_nomination_type_idx" ON "nominations"("nomination_type");
CREATE INDEX "nominations_submission_date_idx" ON "nominations"("submission_date");
CREATE INDEX "nominations_public_reference_idx" ON "nominations"("public_reference");

CREATE TABLE "nominees" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nomination_id" UUID NOT NULL UNIQUE REFERENCES "nominations"("id") ON DELETE CASCADE,
  "category_id" UUID REFERENCES "award_categories"("id") ON DELETE SET NULL,
  "display_name" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "bio" TEXT,
  "image_url" TEXT,
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  "published_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "nominees_category_id_idx" ON "nominees"("category_id");
CREATE INDEX "nominees_is_published_idx" ON "nominees"("is_published");

CREATE TABLE "nomination_documents" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nomination_id" UUID NOT NULL REFERENCES "nominations"("id") ON DELETE CASCADE,
  "file_name" TEXT NOT NULL,
  "file_type" TEXT NOT NULL,
  "storage_path" TEXT NOT NULL,
  "file_size" INTEGER NOT NULL CHECK ("file_size" > 0 AND "file_size" <= 20971520),
  "visibility" "DocumentVisibility" NOT NULL DEFAULT 'PRIVATE',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "nomination_documents_nomination_id_idx" ON "nomination_documents"("nomination_id");
CREATE INDEX "nomination_documents_visibility_idx" ON "nomination_documents"("visibility");

CREATE TABLE "nomination_status_history" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nomination_id" UUID NOT NULL REFERENCES "nominations"("id") ON DELETE CASCADE,
  "previous_status" "NominationStatus",
  "new_status" "NominationStatus" NOT NULL,
  "changed_by_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "note" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "nomination_status_history_nomination_id_idx" ON "nomination_status_history"("nomination_id");
CREATE INDEX "nomination_status_history_changed_by_id_idx" ON "nomination_status_history"("changed_by_id");
CREATE INDEX "nomination_status_history_created_at_idx" ON "nomination_status_history"("created_at");

CREATE TABLE "important_dates" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "label" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "kind" "ImportantDateKind" NOT NULL DEFAULT 'CUSTOM',
  "date" TIMESTAMPTZ NOT NULL,
  "description" TEXT,
  "display_order" INTEGER NOT NULL DEFAULT 0,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "important_dates_kind_idx" ON "important_dates"("kind");
CREATE INDEX "important_dates_date_idx" ON "important_dates"("date");

CREATE TABLE "site_settings" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "awards_name" TEXT NOT NULL DEFAULT 'ACTT-WEC Prestige Awards',
  "awards_year" TEXT NOT NULL DEFAULT '2026',
  "logo_url" TEXT,
  "hero_title" TEXT,
  "hero_subtitle" TEXT,
  "hero_content" JSONB,
  "contact_email" TEXT,
  "contact_phone" TEXT,
  "contact_address" TEXT,
  "social_links" JSONB,
  "external_voting_url" TEXT,
  "voting_status" "VotingStatus" NOT NULL DEFAULT 'NOT_STARTED',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE "faqs" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "question" TEXT NOT NULL,
  "answer" TEXT NOT NULL,
  "category" TEXT,
  "display_order" INTEGER NOT NULL DEFAULT 0,
  "status" "FaqStatus" NOT NULL DEFAULT 'PUBLISHED',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "faqs_status_idx" ON "faqs"("status");
CREATE INDEX "faqs_display_order_idx" ON "faqs"("display_order");

CREATE TABLE "contact_messages" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "subject" TEXT,
  "message" TEXT NOT NULL,
  "status" "ContactMessageStatus" NOT NULL DEFAULT 'NEW',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "contact_messages_status_idx" ON "contact_messages"("status");
CREATE INDEX "contact_messages_created_at_idx" ON "contact_messages"("created_at");
CREATE INDEX "contact_messages_email_idx" ON "contact_messages"("email");

CREATE TABLE "activity_logs" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "action" TEXT NOT NULL,
  "entity_type" TEXT NOT NULL,
  "entity_id" UUID,
  "metadata" JSONB,
  "ip_address" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX "activity_logs_user_id_idx" ON "activity_logs"("user_id");
CREATE INDEX "activity_logs_entity_type_entity_id_idx" ON "activity_logs"("entity_type","entity_id");
CREATE INDEX "activity_logs_action_idx" ON "activity_logs"("action");
CREATE INDEX "activity_logs_created_at_idx" ON "activity_logs"("created_at");

-- Updated_at triggers
CREATE OR REPLACE FUNCTION update_updated_at() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON "users" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_categories_updated_at BEFORE UPDATE ON "award_categories" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_institutions_updated_at BEFORE UPDATE ON "institutions" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_sectors_updated_at BEFORE UPDATE ON "sectors" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_nominations_updated_at BEFORE UPDATE ON "nominations" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_nominees_updated_at BEFORE UPDATE ON "nominees" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_important_dates_updated_at BEFORE UPDATE ON "important_dates" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_site_settings_updated_at BEFORE UPDATE ON "site_settings" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_faqs_updated_at BEFORE UPDATE ON "faqs" FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Row Level Security documentation (enable per table when using Supabase/Postgres RLS)
-- Anonymous role: SELECT only on published nominees, active categories, active institutions/sectors, published faqs, site_settings, important_dates
-- Authenticated admin roles: full access via service role + application-level RBAC (see docs/security.md)
-- Private documents: visibility = PRIVATE never exposed via public queries; storage_path accessible only via signed URLs (server-side)
