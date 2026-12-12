-- NDASI mail flows fix (2026-12-12): allow status 'pending' on newsletter_subscribers.
-- Finding (live smoke test after PR #4, changelog 2026-12-12 04:55): the INSERT
-- with status 'pending' violated newsletter_subscribers_status_check, which only
-- allowed 'active'/'unsubscribed'/'bounced'. New signups fell into the JSON
-- fallback (newsletter_subscribers.json) and could not be confirmed from there.
-- This migration only widens the CHECK; no data is changed.
-- Rollback: sql/2026-12-12_mail_flows_fix.rollback.sql

BEGIN;

ALTER TABLE public.newsletter_subscribers
    DROP CONSTRAINT IF EXISTS newsletter_subscribers_status_check;

ALTER TABLE public.newsletter_subscribers
    ADD CONSTRAINT newsletter_subscribers_status_check
    CHECK (status = ANY (ARRAY['active'::text, 'unsubscribed'::text, 'bounced'::text, 'pending'::text]));

COMMIT;
