# Deployment Guide

## Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 15+
- A production domain for the rebuilt site

## Install

```bash
npm install
```

## Configure

Create `.env.local` from `.env.example` and set:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_ID`

## Database setup

```bash
npx prisma generate
npx prisma migrate deploy
```

## Build

```bash
npm run build
```

## Start

```bash
npm run start
```

## Deployment targets

- Vercel for the Next.js frontend
- Managed PostgreSQL for Prisma
- Object storage or CDN for imported media

## Operational notes

- Regenerate the sitemap after content changes.
- Keep the migration report updated whenever the crawl snapshot changes.
- Re-run the import pipeline before cutover if the source site changes.
