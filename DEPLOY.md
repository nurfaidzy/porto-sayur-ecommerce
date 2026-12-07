# Deploy — Pasar Pagi

Provider: **GitHub Pages (project site)**  
Mode: **CI — GitHub Actions**  
Production URL: `https://nurfaidzy.github.io/porto-sayur-ecommerce/`  
Repository: `nurfaidzy/porto-sayur-ecommerce`  
Production branch: `master`

## Build

```bash
pnpm install --frozen-lockfile
NEXT_PUBLIC_BASE_PATH=/porto-sayur-ecommerce \
NEXT_PUBLIC_SITE_URL=https://nurfaidzy.github.io/porto-sayur-ecommerce \
pnpm build
touch out/.nojekyll
```

Workflow: `.github/workflows/pages.yml`

GitHub Pages source must be set once to **GitHub Actions**:
`Settings → Pages → Build and deployment → Source: GitHub Actions`.

## Environment

| Key | Value |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | `/porto-sayur-ecommerce` |
| `NEXT_PUBLIC_SITE_URL` | `https://nurfaidzy.github.io/porto-sayur-ecommerce` |

The base path is compiled into links and assets. Local `next/image` sources use `assetPath()` from `lib/site.ts`.

## Smoke test

- `/` returns 200 and renders the hero.
- `/toko/kebun-pak-sutrisno/` returns 200 and loads seller images.
- Search, location switch, product dialog, cart, voucher, validation, and portfolio notice.
- `_next` assets and `/images/*.webp` return 200.
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and canonical/OG URLs use the Pages URL.
- No horizontal overflow at 390px; reduced-motion path works.

## Logs and rollback

- Build/deploy logs: GitHub **Actions → Deploy to GitHub Pages**.
- Rollback: revert the bad commit and push, or run the workflow from the last good commit.
- No server/runtime logs or Vercel deployments.

## Custom domain

To use a root custom domain:
- Set `NEXT_PUBLIC_BASE_PATH` empty.
- Set `NEXT_PUBLIC_SITE_URL` to the domain.
- Add `public/CNAME` containing the domain.
- Configure DNS to `nurfaidzy.github.io` per GitHub Pages instructions.

## Last deploy

- Status: **live** at `https://nurfaidzy.github.io/porto-sayur-ecommerce/`.
- Verified: home, seller page, sitemap, robots, manifest, OG image, and WebP assets return 200; desktop and 390px have no broken images or horizontal overflow.
- GitHub Actions workflow: successful Pages deployment from `master`.
