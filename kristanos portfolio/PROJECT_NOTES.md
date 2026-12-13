# Project notes

Background decisions for the Kristan Studios website — the "why" behind the
code. Setup and how-to instructions live in `README.md`.

## Product & audience

- Kristan Studios: AI-powered creative production studio (solo founder)
  selling AI video ads and visual content to brands. Primary market Nigeria;
  pricing in ₦.
- Offerings: AI product commercials, AI UGC ads, AI explainer videos, AI
  visual content. Packages: Single Video ₦25k, Monthly Starter ₦80k, Monthly
  Growth ₦140k (flagged "Best for Consistent Content"), plus flexible
  per-length pricing and add-ons.
- Never fabricate clients, testimonials, stats or contact details.

## Voice

- Personal, honest, creative-director-led: "AI creates the possibilities.
  Creative direction makes them matter."
- Concise, benefit-focused copy (what clients receive, not tool lists).
  All-caps section labels. No invented promises (e.g. no unlimited revisions).

## Design

- Premium, editorial, monochrome ("ink" palette in `tailwind.config.js`);
  Plus Jakarta Sans / DM Sans / JetBrains Mono.
- Icons from `lucide-react` only; no extra UI packages.
- Import project modules with the `@/` alias (`@/components/Foo` = `src/components/Foo`).
- Subtle motion; respects reduced-motion settings.
- Accessibility: semantic HTML, keyboard support (Esc closes the video
  modal, focus returns to the card), large touch targets, alt text.

## Video

- All videos use direct Cloudinary delivery in native `<video>` elements —
  not Cloudinary's embeddable player page, which browsers block in iframes.
- Hero showreel is click-to-start; portfolio videos start when their modal
  opens (with sound if allowed, otherwise muted).
- Portfolio is limited to real work: Therafit Wellness ("Advertising
  concept") and NutriBite ("Fictional brand concept"). Don't change their
  Cloudinary IDs.

## Contact

- Contact details: `src/data/contact.ts` (email, WhatsApp, X).
- Form submissions go to the `contact_submissions` table in Supabase. The
  public can only insert, never read/edit/delete; inserts are validated by
  row-level security and must have `status = 'new'`.
- New submissions trigger an email alert: database trigger (pg_net, secrets
  in Vault) → Edge Function `notify-contact-submission` → Resend →
  kristanstudios@gmail.com. The trigger is a migration rather than a
  dashboard webhook so the setup lives in the repo. The function rejects
  calls without the `x-webhook-secret` header; an email failure never blocks
  a submission from being saved.

## Open items

- Logo not yet supplied — text wordmark and a "KS" monogram favicon in use.
- Domain not yet chosen — add `og:url` and a canonical link once it is.
