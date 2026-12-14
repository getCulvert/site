# Culvert website: development notes

Next.js 16 (App Router, all routes static) + Tailwind v4 + Motion + MDX.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploy

Every route prerenders as static. Deploy to Vercel, or Cloudflare Pages with the Next.js adapter.
Set `NEXT_PUBLIC_SITE_URL` to the real domain so canonical URLs, Open Graph and the sitemap use it.

Environment variables:

| Variable | Needed for | Default |
|---|---|---|
| `RESEND_API_KEY` | Abuse form and Pro waitlist emails | none (forms return an error without it) |
| `EMAIL_FROM` | Sender address; the domain must be verified in Resend | `Culvert <noreply@getculvert.com>` |
| `ABUSE_TO` | Where abuse reports go | `abuse@getculvert.com` |
| `WAITLIST_TO` | Where waitlist sign-ups go | `hello@getculvert.com` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, Open Graph, sitemap | `https://getculvert.com` |

`/status`, `/login` and `/signup` redirect to `status.getculvert.com` and `app.getculvert.com` (see `next.config.ts`).
Vercel Web Analytics is on; enable it in the Vercel project settings.

## Where things live

| Path | What |
|---|---|
| `src/app/page.tsx` | Homepage |
| `src/components/HeroDemo.tsx` | Hero product film |
| `src/app/docs/*/page.mdx` | Docs pages; sidebar order and search index in `src/lib/docs.ts` |
| `src/app/guides/*/page.mdx` | Guides |
| `src/app/pricing`, `src/app/vs/ngrok` | Pricing and comparison (ngrok values and "last checked" date at the top of the file) |
| `src/app/changelog/page.mdx` | Changelog: add new entries at the top |
| `src/app/(legal)/` | Terms, privacy, acceptable use, abuse |
| `src/lib/site.ts` | Links, install commands, guide list |
| `src/app/globals.css` | Colour tokens, gradients and dot textures |

## Placeholders

Every `[SQUARE_BRACKET]` value is left visible. Find them all with:

```bash
grep -rnoE "\[[A-Z_/]+\]" src | sort -u -t: -k3
```

Still open: `[DISCORD_URL]` (footer) and `[VERSION]` · `[DATE]` (changelog).

## Before launch

- Confirm every command, flag and path in the docs against the real CLI, then remove the draft banner in `src/app/docs/layout.tsx`.
- Have the legal pages reviewed, then remove the template banner in `src/components/ProseShell.tsx`.
- Re-check ngrok's pricing page and update `LAST_CHECKED`.
- Replace the docs search with Pagefind for full-text search.
