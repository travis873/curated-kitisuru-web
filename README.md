# Curated Kitisuru Website

Vercel-ready full-stack Next.js project with:

- Public-facing microsite on `/` powered by assets from Vercel Blob
- Secure admin studio on `/studio`
- Drag-and-drop multi-file uploads with per-file progress
- Separate asset buckets for `renders`, `brochures`, and `images`
- Server-enforced render limit of 3 files

## Stack

- Next.js App Router
- Vercel Blob (`@vercel/blob`, `@vercel/blob/client`)

## Environment Variables

Copy `.env.example` to `.env.local` and set:

- `BLOB_READ_WRITE_TOKEN`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

## Local Development

1. `npm install`
2. `npm run dev`
3. Open:
   - Public site: `http://localhost:3000`
   - Admin studio: `http://localhost:3000/studio`

## API Routes

- `POST /api/auth/login` - create admin session cookie
- `POST /api/auth/logout` - clear admin session cookie
- `GET /api/auth/me` - check auth status
- `GET /api/assets` - public list of assets grouped by category
- `DELETE /api/assets` - admin-only delete asset by URL
- `POST /api/blob/upload` - admin-only Blob upload token endpoint

## Deploy To Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Connect a Vercel Blob store.
4. Add env vars in Vercel Project Settings:
   - `BLOB_READ_WRITE_TOKEN`
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET`
5. Deploy.
