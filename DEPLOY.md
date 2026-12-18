# Deploy

The site is static (pre-rendered pages, RSS, sitemap, Monodot docs at `/monodot/`). It deploys to GitHub Pages from
`.github/workflows/pages.yml` on every push to main, and on demand (Actions → Deploy to GitHub Pages → Run workflow).

## One-time setup

1. Settings → Pages → Source: **GitHub Actions**.
2. Live at https://yashodharpalkuru.github.io/portfolio/ after the first run.

## Custom domain (later)

1. Buy the domain, add it in Settings → Pages → Custom domain, add the DNS records GitHub shows, tick Enforce HTTPS.
2. Settings → Secrets and variables → Actions → Variables: `SITE_URL` = `https://<domain>` (canonical URLs, RSS, sitemap, share image and the 404 page use it).
3. Re-run the workflow.

## Monodot

The workflow checks out `YashodharPalkuru/design-studio` next to this repo (variable `DESIGN_STUDIO_REF`, default `main`),
builds the package and the docs with `DOCS_PUBLIC=1`, and links the package with `file:../design-studio/packages/react`.
The build fails if the docs are not the public build. To redeploy after a Monodot change, run the workflow by hand.

Local:

```bash
# design-studio and portfolio side by side
(cd ../design-studio && npm ci && npm ci --prefix packages/react && npm run build && npm run artifact && DOCS_PUBLIC=1 npm run docs)
npm ci && npm run build && npm test
SITE_URL=https://yashodharpalkuru.github.io/portfolio npm run build   # public build: clean URLs, real canonical
```

## Posts

`content/posts/<slug>.md` with front matter: `title`, `description`, `date` (YYYY-MM-DD), optional `tags: [a, b]`,
`youtube: <video id>`, `canonical: <url>` (when the post first appeared elsewhere), `draft: true` (left out of public builds;
`DRAFTS=1` includes them). Cross-posting to Medium: import the live post URL in Medium so it sets the canonical link back here.
