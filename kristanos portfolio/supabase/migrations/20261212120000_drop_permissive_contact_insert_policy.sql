-- The previous migration added a validated INSERT policy but never dropped the
-- original "anon_insert_contact_submissions" policy (WITH CHECK (true)).
-- Permissive policies are OR'ed together, so that leftover policy let any
-- insert through and the validation never applied. Drop it, and recreate the
-- validated policy so the public also cannot pre-set a submission's status.

DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
DROP POLICY IF EXISTS "anon_insert_only_contact_submissions" ON contact_submissions;

CREATE POLICY "anon_insert_only_contact_submissions"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(project_type) BETWEEN 1 AND 60
  AND char_length(message) BETWEEN 1 AND 5000
  AND (budget IS NULL OR char_length(budget) <= 60)
  AND (brand IS NULL OR char_length(brand) <= 120)
  AND status = 'new'
);
