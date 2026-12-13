# Kristan Studios — Website

Portfolio website for Kristan Studios, an AI-powered video advertising and creative production studio.

## Managing the portfolio (no coding knowledge needed)

All videos on the site are controlled from **one file**: `src/data/portfolio.ts`.
Open it in any text editor and follow the instructions below.

### 1. Add a new project

Open `src/data/portfolio.ts` and copy one of the example blocks inside the
`projects` list, then fill in your details:

```ts
{
  id: 'my-new-project',            // unique, lowercase, no spaces
  title: 'My New Project',
  brand: 'Brand Name',
  category: 'Product Advertising', // shown on the card
  description: 'One or two sentences about the project.',
  publicId: 'MyCloudinaryVideoId', // the video's name in Cloudinary
  disclosure: 'Concept Project',   // optional, e.g. 'Fictional brand concept'
  featured: true,
  order: 3,                        // position in the grid (1 appears first)
},
```

Save the file and the new card appears under Selected Work automatically.

### 2. Replace a video URL

Find the project in `src/data/portfolio.ts` and change its `publicId` to the
new video's Cloudinary ID. The video URL is built automatically — you never
need to paste a full URL.

### 3. Change project order

Change each project's `order` number. Lower numbers appear first.

### 4. Update the showreel

Edit the `showreel` object at the top of `src/data/portfolio.ts`:

```ts
export const showreel = {
  title: 'Kristan Studios — Ad Compilation',
  publicId: 'lv_0_20261007185147',
  description: 'A compilation of AI-powered commercials and brand content.',
};
```

The showreel is fully independent from the project list — changing it never
affects your portfolio cards.

### 5. Add a thumbnail

Add a `poster` line to the project:

```ts
poster: 'https://res.cloudinary.com/o0fi0aau/image/upload/...jpg',
```

If you leave it out, the site automatically pulls a frame from the video
itself as the preview image.

### 6. Mark a fictional brand as a concept project

Add or edit the `disclosure` line on the project:

```ts
disclosure: 'Fictional brand concept',
```

The disclosure appears as a badge on the portfolio card and inside the video
modal, so viewers always know when a brand is a concept rather than a client.

## Videos

Videos are hosted on Cloudinary and streamed from there — nothing is
downloaded into the project. Nothing autoplays on the page: the hero showreel
starts when the visitor clicks play, and a portfolio video starts when the
visitor opens its project. If the browser blocks sound, the video starts muted
and the visitor can unmute it from the player controls.

## Contact form

The contact form saves messages to the site's Supabase database
(`contact_submissions` table). Visitors can only submit; the messages cannot
be read or altered through the website by anyone else. To read submissions,
open the Supabase dashboard for this project and browse the
`contact_submissions` table.

### Setting up the database

The site uses a Supabase project in your own account (the free plan is
enough). The table and its security rules are defined in
`supabase/migrations/`. In a new project, open the Supabase dashboard →
SQL Editor and run **every** file there, one at a time, oldest first. Or,
with the Supabase CLI linked to your project, run `supabase db push`.

Then copy the project's URL and anon key (Project Settings → API) into
`.env` locally and into your host's environment variables (see Deploying).

Free Supabase projects can be paused after about a week with no activity.
Supabase emails you first, and you can restore the project from the dashboard.

### Email alerts for new enquiries

`supabase/functions/notify-contact-submission/` emails
kristanstudios@gmail.com (via [Resend](https://resend.com)) every time a
submission is saved. A database trigger
(`supabase/migrations/20261213120000_email_alert_on_contact_submission.sql`)
calls it after each insert. To set it up on a project:

1. Deploy the function and set its secrets:
   ```bash
   npx supabase functions deploy notify-contact-submission --project-ref <ref>
   npx supabase secrets set RESEND_API_KEY=re_... WEBHOOK_SECRET=<random> --project-ref <ref>
   ```
2. In the SQL Editor, store the values the trigger needs in Vault (once):
   ```sql
   select vault.create_secret('https://<ref>.supabase.co', 'project_url');
   select vault.create_secret('<anon key>', 'anon_key');
   select vault.create_secret('<same value as WEBHOOK_SECRET>', 'contact_webhook_secret');
   ```
3. Run the trigger migration in the SQL Editor (like the other migrations).

To see what happened to recent alerts, run
`select status_code, content::text, error_msg, created from net._http_response order by created desc limit 5;`

Until a domain is verified in Resend, emails come from Resend's shared test
sender and can only go to the email address the Resend account was created
with — so sign up to Resend with kristanstudios@gmail.com.

## Contact details & portrait

- Email, WhatsApp and X links live in `src/data/contact.ts` and appear in the
  Contact section and the footer.
- The About portrait is `public/kristan-portrait.jpg` — replace the file
  (keep the name) to update it.

## Still to supply

- **Logo** — the navbar and footer use a text wordmark; `public/favicon.svg`
  is a simple "KS" monogram.
- **Site address** — once the domain is known, add `og:url` and a
  `<link rel="canonical">` to `index.html`.

## Development

```bash
npm install
npm run dev      # local development server
npm run build    # production build
```

### Connecting the contact form locally

The contact form saves messages to a Supabase database. On your local copy,
create a file named `.env` in the project root (copy `.env.example`):

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Use the URL and anon key from your Supabase project dashboard
(Settings → API). Without these values the site still runs and every section
works, but the contact form shows a clear message instead of submitting.

## Deploying (Netlify)

The site is hosted on Netlify, connected to the GitHub repo, so every push
redeploys it. Build settings are in `netlify.toml`.

1. Netlify → **Add new project → Import an existing project → GitHub**, and
   pick the repo.
2. **Base directory:** this project's folder in the repo (`kristanos portfolio`).
   Netlify fills in the build command and publish directory from `netlify.toml`.
3. Under **Environment variables**, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` (same values as `.env`), then deploy.

Environment variables are baked in at build time, so after changing them use
**Deploys → Trigger deploy**. `public/_redirects` sends every path to the app.

See `PROJECT_NOTES.md` for the background decisions behind the site.

Built with React, Vite, Tailwind CSS and Supabase.
