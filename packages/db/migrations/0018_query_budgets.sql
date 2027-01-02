-- Spec P21. Extend the existing actor-only buckets, with their existing
-- erasure and retention rules. Do not store selectors, objects or devices.
ALTER TABLE identity.rate_limits
  ADD COLUMN query_window_start timestamptz,
  ADD COLUMN queries integer NOT NULL DEFAULT 0 CHECK (queries >= 0);
