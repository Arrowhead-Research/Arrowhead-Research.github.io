# Arrowhead Research website

[Arrowhead Research](https://arrowheadresearch.org) is a nonprofit that helps military servicemembers apply engineering skills to real-world problems. This repository publishes the main site, Moonshot Rodeo, and Black Relay.

## Run locally

Use Node.js 22.12 or later. Install dependencies with `npm ci`.

- `npm run dev` starts Astro at http://localhost:4321 for main-site development.
- `npm run build` builds all three sites and their sitemap in `out/`.
- `npm start` serves the complete build at http://localhost:4321.
- `npm run check`, `npm run lint`, and `npm run format:check` run the deployment checks.

## Edit the sites

Main-site pages live in `src/pages/`. Shared templates and styling live in `src/layouts/`, `src/components/`, and `src/styles/globals.css`. Files under `public/` retain their public paths.

Add blog posts to `content/blog/` as `YYYY-MM-DD-post-slug.mdx`. Include `title`, `date` in YYYY-MM-DD format, `author`, and `summary` in frontmatter. Optional fields are `tags` and `image`. The full filename stem becomes the URL slug, so keep the filename when editing a published post.

Moonshot Rodeo lives in `subsites/moonshot-rodeo/`. Edit its templates in `src/`, then run `python3 build.py` from the subsite directory to regenerate its committed HTML. Black Relay lives in `subsites/black-relay/` and uses static HTML, CSS, and JavaScript. The build packages both subtrees at their existing URL prefixes.

## Deploy

GitHub Actions builds and uploads `out/` to GitHub Pages on pushes to `main`. The Cloudflare Pages preview uses `npm run build` and the same output directory. Cloudflare Pages redirects explicit `index.html` requests to directory URLs. The static HTML includes canonical URLs for hosts that serve both paths. The build writes the combined sitemap to `out/sitemap.xml` and references it from `out/robots.txt`.

To enable Google Analytics for the main site, set `PUBLIC_GA_MEASUREMENT_ID` in your build environment or local `.env`. The build also accepts the previous `NEXT_PUBLIC_GA_MEASUREMENT_ID` name.
