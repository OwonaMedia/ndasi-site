-- Rollback for sql/2026-12-12_mail_flows_fix.sql
-- Restores the original 3-value CHECK on newsletter_subscribers.status.
-- NOTE: fails while rows with status 'pending' exist. Handle them first
-- (confirm them, or set them back to 'active' as in the pre-double-opt-in flow).

BEGIN;

ALTER TABLE public.newsletter_subscribers
    DROP CONSTRAINT IF EXISTS newsletter_subscribers_status_check;

ALTER TABLE public.newsletter_subscribers
    ADD CONSTRAINT newsletter_subscribers_status_check
    CHECK (status = ANY (ARRAY['active'::text, 'unsubscribed'::text, 'bounced'::text]));

COMMIT;
