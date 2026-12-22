# Vasanth V R — Portfolio

Advanced Data Science & AI/ML Engineer portfolio (Next.js App Router).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + CSS theme tokens
- shadcn/ui (Radix) + Lucide
- Inter + Space Grotesk (`next/font`)
- next-themes (dark by default, with a light-mode toggle)
- GSAP + ScrollTrigger, Lenis, and Framer Motion

## Run locally

```bash
# requires Node.js and pnpm
corepack pnpm install
Copy-Item .env.example .env.local
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
corepack pnpm build   # production build
corepack pnpm start   # serve production build
corepack pnpm lint    # ESLint
```

## Contact form email

1. Create a Resend account and an API key at [resend.com/api-keys](https://resend.com/api-keys).
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.
3. Restart the dev server after changing environment variables. Set the same values in your hosting dashboard before deploying.

Resend's test sender, `onboarding@resend.dev`, can only deliver to the email address used to sign up for Resend. To send from a custom address, verify its domain in Resend and use that address for `CONTACT_FROM_EMAIL`. Keep the API key in server-side environment variables; never add it to a `NEXT_PUBLIC_` variable.

For Cloudflare Workers, configure these values under the Worker’s Settings → Variables and Secrets (store `RESEND_API_KEY` as a secret), authenticate Wrangler in the browser, then run `corepack pnpm deploy:cloudflare`.

## Editing portfolio content

Update the profile, projects, and homepage copy in `data/profile.ts`. Project
case studies are available from `/projects` and `/projects/[slug]`.

## App structure

- `app/` — App Router pages, layout, and global styles
- `components/portfolio/` — homepage sections and motion components
- `components/` — shared navigation, theme, dialogs, and site chrome
- `data/profile.ts` — editable profile, project, and portfolio content
- `public/images/` — portrait and visual assets

## Owner checklist

Items the site must not invent — provide these before claiming them live:

- [ ] Confirm the transparent portrait and crop are approved for public display
- [ ] Add exported plots (SHAP, confusion matrix, cluster plots)
- [ ] Confirm Docker usage on Sentiment/Churn before listing it
- [ ] Confirm whether Flask API was used in Churn project
- [ ] Provide live demo URLs (Streamlit / HF Spaces / EC2 API)
- [ ] Record 60–90s demo videos per project
- [ ] Decide whether to show phone number (default: hidden / click-to-reveal)
- [ ] Confirm Food Donation live link still works
- [ ] Confirm the scholarship name/year wording
- [ ] Set up Gemini + Resend API keys and Upstash (optional)
