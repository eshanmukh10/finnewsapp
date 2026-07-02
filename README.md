# FinNews

Finance News Daily Briefing Web App built with Vite, React 18, Tailwind CSS, and Supabase.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Cloudflare Pages settings:

```text
Build command: npm run build
Build output directory: dist
```

## Environment Variables

Set these in Cloudflare Pages. Do not commit `.env` files.

```text
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

The app reads articles from the Supabase `articles` table with:

```text
id, title, summary, source, url, published_at, category
```
