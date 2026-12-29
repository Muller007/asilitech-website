# Asili Tech website

Public, research-led website for Asili Tech. This repository contains public product information for AMKA Finance, SkillVault and Asili Opportunities, research notes, founder insights, and a read-only Command Centre publishing integration.

## Development and verification

The application uses Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 3. Use Node.js 22.18+ (Node 24 is also supported).

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

To run the HTTP smoke suite, first run `npm run start` against a built application in one terminal, then run `npm run smoke` in another. Set `SMOKE_ORIGIN` if it is not running at `http://127.0.0.1:3000`.

## Deployment

1. Connect this existing repository to the Asili Tech Vercel project; use Node.js 22 or 24 and the Next.js framework preset.
2. Set `NEXT_PUBLIC_SITE_URL` to the actual canonical production origin (the existing default is `https://asilitech.com`). Ensure the canonical host is connected and redirects are configured before indexing it.
3. For live publishing, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the **same existing Supabase project** used by the private Asili Tech Command Centre. The previously used `NEXT_PUBLIC_SUPABASE_ANON_KEY` is supported for legacy integrations. Never set a privileged secret key in any NEXT_PUBLIC variable.
4. Redeploy after changing build-time environment variables. Review the Vercel preview first before merging to main.

The public website remains useful if the CMS is not configured or is temporarily unavailable. Publicly published news, notes and milestones are read from `public_content`. List queries request metadata, not article bodies; detail routes query a single slug. The public-only anonymous read policy in the Command Centre database is the authorization boundary. The website has no write access or private Command Centre login.

The homepage displays up to three latest updates. The updates list, sitemap and site search include up to the 100 most recent eligible rows (static pages are always indexed). All listings revalidate every 60 seconds. Previously cached public pages can survive transient fetch failures; do not publish sensitive data, and use explicit cache invalidation/redeployment when urgent removal is necessary. Nothing on this website should be treated as confidential once published.

See [website quality audit and CMS verification](docs/website-quality-audit.md) for the audit and live connection verification checklist.
