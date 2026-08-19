# Security — RLS & RBAC

## Roles
SUPER_ADMIN > ADMIN > REVIEWER > CONTENT_MANAGER (see UserRole enum).

## Anonymous (public)
SELECT only:
- award_categories WHERE status=ACTIVE
- nominees WHERE is_published=true
- faqs WHERE status=PUBLISHED
- site_settings (read-only)
- important_dates
- institutions/sectors WHERE status=ACTIVE

## Authenticated RBAC
- REVIEWER: read nominations + write status_history, add review notes
- CONTENT_MANAGER: manage FAQs, site_settings, important_dates
- ADMIN: all above + manage categories/institutions/sectors, approve/reject nominations, publish nominees
- SUPER_ADMIN: user management, role assignment, activity_logs read

## Private documents
- nomination_documents.visibility=PRIVATE => never serialized to client
- storage_path is internal; serve via signed URL after auth check in server route

## No voting tables
- Guaranteed: schema contains no `votes`, `voters`, `vote_results`, etc. CastVote is external (site_settings.externalVotingUrl).

## Recommended Postgres RLS (if enabling)
```sql
ALTER TABLE award_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_active_categories" ON award_categories FOR SELECT USING (status='ACTIVE');
-- repeat for nominees (is_published=true), faqs (status='PUBLISHED'), etc.
-- Admin policies: USING (current_setting('app.role') IN ('SUPER_ADMIN','ADMIN'))
```
Application enforces same rules in `src/lib/queries.ts` even without DB RLS.
