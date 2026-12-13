-- Tighten contact_submissions so the public can only INSERT (submit the form).
-- Previously anon could also select, update and delete any submission.

DROP POLICY IF EXISTS "anon_select_contact_submissions" ON contact_submissions;
DROP POLICY IF EXISTS "anon_update_contact_submissions" ON contact_submissions;
DROP POLICY "anon_delete_contact_submissions" ON contact_submissions;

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
);

GRANT SELECT, UPDATE (status), DELETE ON contact_submissions TO service_role;
