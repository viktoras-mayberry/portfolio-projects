/**
 * Emails the studio inbox whenever a contact form submission is saved.
 *
 * Called by a database trigger after each INSERT into
 * public.contact_submissions (migration 20261213120000_email_alert_on_contact_submission.sql),
 * so it only fires for rows that passed the table's validation rules.
 * Sends through Resend (https://resend.com).
 *
 * Required secrets (`npx supabase secrets set ...` or dashboard → Edge Functions → Secrets):
 *   RESEND_API_KEY  — Resend API key with sending access
 *   WEBHOOK_SECRET  — any long random string; the trigger sends it in the
 *                     `x-webhook-secret` header (Vault secret
 *                     `contact_webhook_secret` must hold the same value)
 * Optional:
 *   NOTIFY_TO       — inbox to notify (default: kristanstudios@gmail.com)
 *   NOTIFY_FROM     — sender (default: Resend's shared test sender, which
 *                     can only deliver to the Resend account's own email)
 */

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  brand: string | null;
  project_type: string;
  budget: string | null;
  message: string;
  created_at: string;
}

interface WebhookPayload {
  type: 'INSERT' | 'UPDATE' | 'DELETE';
  table: string;
  schema: string;
  record: ContactSubmission | null;
}

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const WEBHOOK_SECRET = Deno.env.get('WEBHOOK_SECRET');
const NOTIFY_TO = Deno.env.get('NOTIFY_TO') ?? 'kristanstudios@gmail.com';
const NOTIFY_FROM =
  Deno.env.get('NOTIFY_FROM') ?? 'Kristan Studios Website <onboarding@resend.dev>';

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  );

// Keep header-like fields on one line.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

function buildEmail(s: ContactSubmission) {
  const rows: [string, string][] = [
    ['Name', s.name],
    ['Email', s.email],
    ['Brand / Company', s.brand || '—'],
    ['Project type', s.project_type],
    ['Budget', s.budget || '—'],
    ['Received', new Date(s.created_at).toUTCString()],
  ];

  const text = [
    'New project enquiry from the Kristan Studios website.',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Project details:',
    s.message,
    '',
    'Reply to this email to respond directly to the sender.',
  ].join('\n');

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#171717;max-width:560px">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:6px 12px 6px 0;color:#737373;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td>
            <td style="padding:6px 0">${escapeHtml(value)}</td>
          </tr>`
          )
          .join('')}
      </table>
      <h3 style="margin:24px 0 8px;font-size:14px;color:#737373">Project details</h3>
      <p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.6">${escapeHtml(s.message)}</p>
      <p style="margin:24px 0 0;font-size:12px;color:#a3a3a3">Reply to this email to respond directly to ${escapeHtml(s.name)}.</p>
    </div>`;

  return { text, html };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  // Only the database webhook knows this secret; anyone else is turned away
  // so the function can't be used to spam the inbox.
  if (!WEBHOOK_SECRET || req.headers.get('x-webhook-secret') !== WEBHOOK_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  if (!RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return new Response('Email is not configured', { status: 500 });
  }

  let payload: WebhookPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  if (payload.type !== 'INSERT' || payload.table !== 'contact_submissions' || !payload.record) {
    return new Response('Ignored', { status: 200 });
  }

  const submission = payload.record;
  const { text, html } = buildEmail(submission);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: NOTIFY_FROM,
      to: [NOTIFY_TO],
      reply_to: oneLine(submission.email),
      subject: oneLine(`New project enquiry from ${submission.name}`),
      text,
      html,
    }),
  });

  if (!res.ok) {
    // Resend's error body says why (bad key, unverified recipient, ...).
    // Returned too, so it shows up in net._http_response for the database.
    const detail = await res.text();
    console.error('Resend rejected the email', res.status, detail);
    return new Response(`Email failed: Resend ${res.status} ${detail}`, { status: 502 });
  }

  console.log('Notification sent for submission', submission.id);
  return new Response('Sent', { status: 200 });
});
