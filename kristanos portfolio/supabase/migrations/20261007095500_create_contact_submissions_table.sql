/*
# Create contact_submissions table (single-tenant, no auth)

1. New Tables
- `contact_submissions`
  - `id` (uuid, primary key)
  - `name` (text, not null) — the submitter's full name
  - `email` (text, not null) — the submitter's email address
  - `project_type` (text, not null) — the type of project inquiry (e.g., "AI Video", "Commercial", "Social Content")
  - `budget` (text, nullable) — the estimated budget range
  - `message` (text, not null) — the project details / message body
  - `status` (text, not null, default 'new') — tracking status (new, contacted, closed)
  - `created_at` (timestamptz, default now()) — when the submission was received

2. Security
- Enable RLS on `contact_submissions`.
- Allow anon + authenticated INSERT so the public contact form can submit without signing in.
- Allow anon + authenticated SELECT so the site can display submissions if needed in the future.
- Allow anon + authenticated UPDATE/DELETE for future admin management.

3. Notes
- This is a single-tenant portfolio site with no user accounts.
- The contact form is public-facing, so anon insert access is required.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text NOT NULL,
  budget text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_select_contact_submissions"
ON contact_submissions FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions"
ON contact_submissions FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_update_contact_submissions"
ON contact_submissions FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_delete_contact_submissions"
ON contact_submissions FOR DELETE
TO anon, authenticated USING (true);
