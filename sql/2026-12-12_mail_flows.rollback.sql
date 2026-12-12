-- ROLLBACK for sql/2026-12-12_mail_flows.sql
-- Removes everything the mail-flows migration added.
-- WARNING: token hashes and confirmed_at values are lost. Subscriptions
-- that are still 'pending' at rollback time would become unreachable by
-- the old code (it does not know 'pending'); the second statement below
-- activates them, matching the pre-migration behaviour of
-- newsletter-subscribe.php (immediate 'active'). Review rows are kept;
-- un-approved reviews simply stay hidden, as before the migration.

BEGIN;

UPDATE public.newsletter_subscribers
   SET status = 'active', updated_at = NOW()
 WHERE status = 'pending';

DROP TABLE IF EXISTS public.ndasi_rate_limits;

DROP INDEX IF EXISTS public.idx_subs_unsubscribe_token;
DROP INDEX IF EXISTS public.idx_subs_cancel_token;
DROP INDEX IF EXISTS public.idx_subs_confirm_token;
DROP INDEX IF EXISTS public.idx_reviews_reject_token;
DROP INDEX IF EXISTS public.idx_reviews_approve_token;

ALTER TABLE public.newsletter_subscribers
    DROP COLUMN IF EXISTS confirmed_at,
    DROP COLUMN IF EXISTS unsubscribe_token_hash,
    DROP COLUMN IF EXISTS cancel_token_hash,
    DROP COLUMN IF EXISTS confirm_token_used_at,
    DROP COLUMN IF EXISTS confirm_token_expires_at,
    DROP COLUMN IF EXISTS confirm_token_hash;

ALTER TABLE public.reviews
    DROP COLUMN IF EXISTS token_used_at,
    DROP COLUMN IF EXISTS token_expires_at,
    DROP COLUMN IF EXISTS reject_token_hash,
    DROP COLUMN IF EXISTS approve_token_hash,
    DROP COLUMN IF EXISTS language;

COMMIT;
