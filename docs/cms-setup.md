# Blog CMS setup

Decap CMS runs at <https://arrowheadresearch.org/admin/>. It saves drafts to GitHub branches and opens pull requests against `main`. Publishing in Decap merges the draft pull request, which starts the site's GitHub Pages deployment.

## Enable GitHub sign-in

1. In the Arrowhead Cloudflare account, deploy the standalone OAuth Worker from `cms-oauth-worker/` with `npx wrangler deploy`. Wrangler prints the `workers.dev` address. Use the existing workers.dev subdomain or choose one in Cloudflare when prompted.
2. [Create a GitHub OAuth App](https://github.com/settings/applications/new). Set the homepage to `https://arrowheadresearch.org` and the callback URL to the deployed Worker address followed by `/callback`. Generate a client secret.
3. From `cms-oauth-worker/`, run `npx wrangler secret put GITHUB_CLIENT_ID` and `npx wrangler secret put GITHUB_CLIENT_SECRET`. Wrangler prompts for each value.
4. Replace the TODO subdomain in `public/admin/config.yml` with the Workers subdomain. Deploy that change and verify **Login with GitHub** using an account with write access to the repository. If the organization restricts OAuth Apps, ask an organization owner to approve the app.

The Worker allows the production origin and single-label preview hosts under `arrowhead-site-7zd.pages.dev`. Preview code runs with access to the signed-in editor's GitHub token, so use GitHub sign-in only on previews from branches you trust.

Cloudflare Pages continues to use the repository root, `npm run build`, and the `out/` output directory. The Worker has its own Wrangler configuration and is deployed separately from its subdirectory.

## Edit and test locally

- Run `npx decap-server` from the repository root, start `npm run dev`, and open `http://localhost:4321/admin/`. Local saves write directly to your checkout.
- Run `npm run build` and `npm start` to check the built admin page. Run `npm test --prefix cms-oauth-worker` for the Worker's tests.
- Posts are stored as `content/blog/YYYY-MM-DD-post-slug.mdx`. The editor supports Markdown. Use source editing for MDX-specific components.
- Uploads go to `public/images/` and use root-relative URLs under `/images/`. Keep the CDN version and SRI hash in the admin page in sync when updating Decap.
