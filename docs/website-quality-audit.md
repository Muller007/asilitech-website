# Asili Tech website quality review

Review scope: the public website, its framework and npm dependencies, routes, shared layout, product pages, research and insights, and the existing public CMS integration. This is a scoped code and application review, not penetration testing or an assurance of full security/compliance.

## Findings and changes

| Finding | Change |
| --- | --- |
| The Next.js 14.2.15 baseline was outdated and flagged for security vulnerabilities by npm. | Upgraded to Next.js 16.5.3, React 19 and compatible dependencies; committed the lockfile and Next 16 async route parameter migration. |
| Homepage was lengthy and repeated positioning; logo was hard to read at navigation size. | Streamlined homepage, retained original green/gold identity and existing imagery, used the existing logo symbol with readable text, made active navigation visible, and exposed Updates and site search on desktop/mobile. |
| Research and product content was dispersed among multiple routes. | Added a searchable directory with categories, public update summaries, result counts, keyboard-accessible controls and a reset/empty state. Existing articles and product pages are preserved. |
| Metadata title suffixes were duplicated and default social metadata was reused between routes; no robots or sitemap routes existed. | Added unique page metadata, canonical URLs, Open Graph/Twitter metadata, robots.txt, sitemap.xml, and a custom 404 route. |
| Several headings relied on unstyled HTML and raw blog images lacked optimized sizing. | Established shared responsive heading defaults, added skip navigation and reduced-motion support, migrated raw blog images to Next Image. |
| The CMS downloaded the whole list including article bodies even for three cards, and treated every connection problem as an empty successful response. | Bounded public summary queries, targeted slug lookup, 60-second revalidation, timeout, invalid-configuration and malformed-response handling, public-row validation, safe outage fallback. |
| Owner-scoped rather than global slug uniqueness in the legacy Command Centre schema can yield ambiguous public URLs. | The list omits detected duplicates, and article lookup rejects ambiguous results rather than picking one. Database uniqueness should be reviewed after restoration; do not alter live rows automatically. |
| Basic browser security headers and a working lint configuration were absent. | Added CSP baseline, framing and MIME protections, referrer/permissions policies, production HSTS, disabled framework header, fixed ignored files and lint config. CSP permits inline hydration scripts to keep static rendering; it does not provide strict nonce-based XSS mitigation. |

## Command Centre database — live verification pending

The existing Command Centre project was paused. Restoration was attempted on the existing Free organization with permission but rejected because the account has reached its two-active-free-project limit. No project was created, upgraded, deleted, or paused, and no database policies or migrations were changed.

Review of Command Centre repository migration `0002_shared_content_and_activity.sql` confirms that its **versioned** schema defines `public.public_content`, enables row-level security, and allows anonymous SELECT on published public rows. This does not prove the production database is currently in that state.

After the user makes a free project slot available and restores the correct project:

1. Inspect live tables, migration history, schema constraints and Supabase security/performance advisors. Compare them with the Command Centre repository. Ensure grants expose only the intended public data and metadata. Never put private data into any publicly readable row.
2. Verify RLS under the anonymous database role using a read-only query in an isolated transaction; check that other tables and write privileges are not exposed to unauthenticated users. Confirm no draft, private or archived rows can be read. Confirm duplicate public slugs do not exist before considering a globally unique partial index.
3. Obtain the existing project's API URL and **publishable** key through the authorized Supabase connector. Set them on the existing Vercel website only if necessary (the legacy anon variable remains supported).
4. Publish a non-sensitive test update through the existing private Command Centre workflow; verify its appearance on the homepage, updates list, search, direct detail route and sitemap, then archive the test entry and verify it is removed. Account for caching and invalidate/redeploy if urgent.
5. Re-check security/performance advisors after any authorized schema change. Review actual query plans and row counts before adding indexes.

No sample customer information, financial records, participant data or live credentials were created. The website does not claim that early-stage products or the research proposal are already launched.

## Operational review

- Confirm the production canonical hostname and the monitored contact address.
- Review the pull request's Vercel preview on the deployed host; confirm Next.js Image optimization and Node runtime.
- When the CMS is restored, consider pagination if public content grows beyond 100 records.
- Monitor deployment errors, database availability and dependency advisories; repeat the production dependency audit periodically.
- Public website metadata is now configurable, but submitting the sitemap and monitoring search ranking require the verified production domain and Search Console access.
