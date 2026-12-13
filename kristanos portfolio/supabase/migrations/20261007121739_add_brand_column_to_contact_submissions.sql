/*
# Add brand column to contact_submissions

1. Modified Tables
- `contact_submissions`
  - Add `brand` (text, nullable) — the submitter's brand or company name

2. Notes
- This column is optional since not all inquiries will include a brand name.
- Uses DO $$ block to safely add the column only if it does not already exist.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'brand'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN brand text;
  END IF;
END $$;
