# DMRC Premium Rebuild

A premium Next.js App Router rebuild of https://dmrc.edu.bd with a live crawl-based migration inventory, a responsive content shell, search, SEO routes, and a Prisma-backed CMS schema.

## What is included

- Next.js App Router structure
- TypeScript and Tailwind CSS foundation
- Live crawl snapshot stored in `src/data/dmrc-crawl.json`
- Migration report in `docs/migration-report.md`
- Final QA report in `docs/qa-report.md`
- Migration validation report in `docs/migration-validation-report.md`
- Build report in `docs/build-report.md`
- Missing asset report in `docs/missing-asset-report.md`
- Global search API and search bar
- Dynamic content rendering for sitemap pages
- Notice detail route handling
- Admin dashboard shell
- CMS CRUD shell for pages, notices, faculty, departments, gallery, admission, downloads, events, menus, media, settings, users, roles, and SEO
- PostgreSQL + Prisma schema
- Sitemap and robots metadata routes
- Crawl and report scripts

## Project structure

- `src/app` application routes and metadata
- `src/components` reusable UI shell and content views
- `src/lib` site inventory helpers
- `src/types` shared data contracts
- `prisma` database schema
- `scripts` crawl and report utilities
- `docs` migration and QA documentation

## Main routes

- `/about`
- `/administration`
- `/chairman`
- `/principal`
- `/faculty`
- `/departments`
- `/academic-information`
- `/admission`
- `/notice`
- `/events`
- `/gallery`
- `/downloads`
- `/contact`
- `/search`
- `/faq`
- `/privacy`
- `/terms`

## Environment variables

Copy `.env.example` to `.env.local` and configure:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_ID`

## Local development

Install dependencies and run the app:

```bash
npm install
npm run dev
```

If you want to regenerate the crawl snapshot and migration report:

```bash
python3 scripts/crawl-dmrc.py
python3 scripts/generate-report.py
```

## Database

The Prisma schema is at `prisma/schema.prisma`. After installing dependencies and configuring PostgreSQL:

```bash
npx prisma generate
npx prisma migrate dev
```

## Notes

- The crawl captured 75 sitemap URLs from the live site.
- One admission route timed out during crawl and is called out in the migration report.
- Remote assets are still served from the original DMRC host until the media library is fully imported.
# dmrc-premium
