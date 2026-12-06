# Lumen Digital Studio: Next.js + DatoCMS + AI

A demo agency website built with **Next.js 16** and **DatoCMS**, plus a custom **AI SEO Assistant** plugin that writes SEO metadata inside the DatoCMS editor using Claude.

**Live site:** https://lumen-digital-gamma.vercel.app
**Plugin repo:** https://github.com/dilpreet1805/ai-seo-plugin

## Features

- **Page builder:** the homepage is built from DatoCMS blocks (Hero, Feature Grid, CTA) that editors can add, remove and reorder.
- **Blog:** list and detail pages with responsive images from DatoCMS's image CDN and Structured Text rendering.
- **SEO from the CMS:** each post's `<title>`, description and social tags come from DatoCMS (`_seoMetaTags` + `generateMetadata`).
- **Static generation:** blog posts are pre-built with `generateStaticParams`.
- **Draft Mode:** editors preview unpublished content on the real site through a secret-protected route.
- **Instant updates:** a DatoCMS webhook calls `/api/revalidate` on publish, so cached pages refresh without a redeploy.
- **AI SEO Assistant plugin:** a custom sidebar panel in DatoCMS that generates an SEO title (≤ 60 chars) and description (≤ 155 chars) from the post content.

## Architecture

- **DatoCMS:** content models, blocks, media and the private AI SEO plugin.
- **Next.js on Vercel:** Server Components fetch content via the GraphQL Content Delivery API with a read-only token.
- **API routes (backend):**
  - `/api/generate-seo`: validates input, calls Claude Haiku, enforces length limits, CORS restricted to the plugin's origin.
  - `/api/draft` and `/api/draft/disable`: Draft Mode on/off.
  - `/api/revalidate`: secret-protected webhook that refreshes the cache.
- **Plugin:** React + `datocms-plugin-sdk` + `datocms-react-ui`, deployed separately on Vercel.

The AI key never reaches the browser: the plugin calls this app's API route, and only the server holds the key.

## Tech stack

Next.js 16 (App Router) · React · TypeScript · Tailwind CSS · DatoCMS (GraphQL) · react-datocms · Claude API · Vercel

## Run locally

1. `npm install`
2. Create `.env.local` in the project root:

```bash
DATOCMS_API_TOKEN=your-read-only-token
DRAFT_SECRET=any-random-string
REVALIDATE_SECRET=any-random-string
ANTHROPIC_API_KEY=your-claude-key
PLUGIN_ORIGIN=http://localhost:5173
```

3. `npm run dev` and open http://localhost:3000

## Next steps

- Authentication between the plugin and the API, plus rate limiting
- AI-generated image alt text using the same plugin pattern
- Generated TypeScript types from the GraphQL schema