-- What each firm actually sponsors, in cents (CAD). Separate from companies because firms and
-- members can read the companies row; only admins read this table (lib/db/policies.ts).
-- A firm's tier is the package level (Silver/Gold/Diamond, which are total membership value);
-- this is the firm's own amount, which may sit below or between tier prices.
CREATE TABLE IF NOT EXISTS company_sponsorships (
  company_id text PRIMARY KEY REFERENCES companies (id) ON DELETE CASCADE,
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  updated_at text NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
