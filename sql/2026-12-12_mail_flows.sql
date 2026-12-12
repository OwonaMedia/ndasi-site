-- NDASI mail flows migration (SPEC: ndasi-mailflows/SPEC.md §7)
-- Review moderation by e-mail link + newsletter double opt-in.
-- Idempotent: safe to run more than once.
-- Rollback: sql/2026-12-12_mail_flows.rollback.sql
--
-- NOTE: Existing subscribers keep status 'active' (confirmed under the old
-- flow — no retroactive double opt-in, SPEC §9.3). Existing reviews are
-- untouched; only new submissions get decision tokens.

BEGIN;

-- ---------------------------------------------------------------------------
-- Reviews: language + decision tokens (approve / reject, SPEC §2/§4)
-- ---------------------------------------------------------------------------
ALTER TABLE public.reviews
    ADD COLUMN IF NOT EXISTS language           varchar(2) NOT NULL DEFAULT 'en',
    ADD COLUMN IF NOT EXISTS approve_token_hash char(64),
    ADD COLUMN IF NOT EXISTS reject_token_hash  char(64),
    ADD COLUMN IF NOT EXISTS token_expires_at   timestamptz,
    ADD COLUMN IF NOT EXISTS token_used_at      timestamptz;

CREATE INDEX IF NOT EXISTS idx_reviews_approve_token ON public.reviews (approve_token_hash);
CREATE INDEX IF NOT EXISTS idx_reviews_reject_token  ON public.reviews (reject_token_hash);

-- ---------------------------------------------------------------------------
-- Newsletter subscribers: double opt-in (SPEC §3/§4)
-- New status value: 'pending' (existing: 'active', 'unsubscribed').
-- ---------------------------------------------------------------------------
ALTER TABLE public.newsletter_subscribers
    ADD COLUMN IF NOT EXISTS confirm_token_hash         char(64),
    ADD COLUMN IF NOT EXISTS confirm_token_expires_at   timestamptz,
    ADD COLUMN IF NOT EXISTS confirm_token_used_at      timestamptz,
    ADD COLUMN IF NOT EXISTS cancel_token_hash          char(64),
    ADD COLUMN IF NOT EXISTS unsubscribe_token_hash     char(64),
    ADD COLUMN IF NOT EXISTS confirmed_at               timestamptz;

CREATE INDEX IF NOT EXISTS idx_subs_confirm_token     ON public.newsletter_subscribers (confirm_token_hash);
CREATE INDEX IF NOT EXISTS idx_subs_cancel_token      ON public.newsletter_subscribers (cancel_token_hash);
CREATE INDEX IF NOT EXISTS idx_subs_unsubscribe_token ON public.newsletter_subscribers (unsubscribe_token_hash);

-- Existing subscribers have no unsubscribe_token_hash yet: the digest
-- sender generates a personal token per recipient at its first send after
-- this migration and stores the hash (see ndasi_mailflows.php header note).

-- ---------------------------------------------------------------------------
-- Rate limiting counters (SPEC §5)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ndasi_rate_limits (
    bucket       text        NOT NULL,
    key          char(64)    NOT NULL,  -- SHA-256 of IP / e-mail address
    window_start timestamptz NOT NULL,
    hits         integer     NOT NULL DEFAULT 0,
    PRIMARY KEY (bucket, key)
);

COMMIT;
