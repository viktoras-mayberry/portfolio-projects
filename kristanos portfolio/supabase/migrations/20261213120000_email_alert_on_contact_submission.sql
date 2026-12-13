-- Email alert for new contact form submissions.
--
-- After every insert into contact_submissions, call the
-- notify-contact-submission Edge Function, which emails the studio inbox.
-- This is the same thing a dashboard "Database Webhook" does, kept in code.
--
-- Reads three Supabase Vault secrets (create them once in the SQL Editor —
-- see README "Email alerts for new enquiries"):
--   project_url             e.g. https://<project-ref>.supabase.co
--   anon_key                the project's public anon key
--   contact_webhook_secret  same value as the function's WEBHOOK_SECRET
--
-- The HTTP call is queued asynchronously by pg_net, and any failure here is
-- swallowed with a warning, so an email problem can never stop a
-- submission from being saved.

CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

-- Not exposed through the website's API.
CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.notify_contact_submission()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  project_url text;
  anon_key text;
  webhook_secret text;
BEGIN
  SELECT decrypted_secret INTO project_url
  FROM vault.decrypted_secrets WHERE name = 'project_url';
  SELECT decrypted_secret INTO anon_key
  FROM vault.decrypted_secrets WHERE name = 'anon_key';
  SELECT decrypted_secret INTO webhook_secret
  FROM vault.decrypted_secrets WHERE name = 'contact_webhook_secret';

  IF project_url IS NULL OR anon_key IS NULL OR webhook_secret IS NULL THEN
    RAISE WARNING 'notify_contact_submission: Vault secrets missing, email alert skipped';
    RETURN NEW;
  END IF;

  PERFORM net.http_post(
    url := rtrim(project_url, '/') || '/functions/v1/notify-contact-submission',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || anon_key,
      'x-webhook-secret', webhook_secret
    ),
    body := jsonb_build_object(
      'type', 'INSERT',
      'table', 'contact_submissions',
      'schema', 'public',
      'record', to_jsonb(NEW)
    ),
    timeout_milliseconds := 5000
  );

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'notify_contact_submission failed: %', SQLERRM;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS notify_contact_submission ON public.contact_submissions;
CREATE TRIGGER notify_contact_submission
AFTER INSERT ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION private.notify_contact_submission();
