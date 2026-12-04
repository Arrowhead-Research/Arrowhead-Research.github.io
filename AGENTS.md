# AGENTS.md

Guidelines for AI agents working in this repository.

## Project Overview

Arrowhead Research website — an Astro static site with TypeScript, Tailwind CSS, and MDX-powered blog. Deployed on GitHub Pages.

- **Framework:** Astro with static output (`output: "static"`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS (utility classes only, no custom CSS besides `globals.css`)
- **Content:** MDX files in `content/blog/` rendered with `@astrojs/mdx`
- **Hosting:** GitHub Pages (auto-deploy from `main` via `.github/workflows/deploy.yml`)

## Build / Lint / Test Commands

```bash
npm ci
npm run dev          # Main-site development server
npm run build        # Build all three sites to out/
npm start            # Preview the combined build
npm run check        # Astro and TypeScript diagnostics
npm run lint         # ESLint
npm run format:check # Prettier
```

## Project Structure

```text
content/blog/                 # MDX blog posts with frontmatter
public/                       # Main-site static assets
src/
  pages/                      # Astro routes
  components/                 # Shared Astro templates
  layouts/                    # Root page layout
  lib/                        # Shared TypeScript utilities
  styles/globals.css          # Tailwind, brand tokens, base styles
  content.config.ts           # Blog collection
subsites/
  moonshot-rodeo/              # Static site and Python builder
  black-relay/                # Static site
astro.config.ts
```

## Code Style

### TypeScript

- Use TypeScript for all files. No `any` types unless absolutely unavoidable.
- Prefer `interface` for object shapes that may be extended; use `type` for unions, intersections, and computed types.
- Export types/interfaces from the file where they are defined; co-locate types with their usage.
- Use explicit return types on exported functions. Inferred types are acceptable for internal/local functions.

### Naming Conventions

| Kind                | Convention                    | Example                          |
| ------------------- | ----------------------------- | -------------------------------- |
| Components          | PascalCase `.astro`           | `Header.astro`, `BlogCard.astro` |
| Utility/lib files   | camelCase `.ts`               | `mdx.ts`, `metadata.ts`          |
| Pages (Astro)       | `index.astro` or named route  | `pages/blog/index.astro`         |
| MDX content files   | kebab-case with date prefix   | `2026-02-22-post-slug.mdx`       |
| Interfaces/Types    | PascalCase                    | `BlogPost`, `Program`            |
| Functions/variables | camelCase                     | `getPostBySlug`, `isDarkMode`    |
| Constants           | UPPER_SNAKE_CASE              | `MAX_POSTS_PER_PAGE`             |
| CSS classes         | Tailwind utility classes only | —                                |

### Imports

Order imports in this sequence, separated by blank lines:

1. Astro runtime imports (`astro:content`, `astro:assets`)
2. Third-party packages (`@astrojs/mdx`, etc.)
3. Internal aliases (`@/components/*`, `@/lib/*`)
4. Relative imports (siblings, types)

### Components

- Keep Astro components focused.
- Use Astro's `<Image>` for main-site images.
- All images must have descriptive `alt` text.

### Styling

- Use Tailwind CSS utility classes exclusively. Do not write custom CSS except in `globals.css`.
- Tailwind v4 — config is CSS-based in `src/styles/globals.css` using `@theme` (no `tailwind.config.ts`).
- Brand tokens defined via `@theme inline` in `globals.css`:
  - `--color-dark-gray: #2d2e2d` (use as `bg-dark-gray`, `text-dark-gray`, etc.)
  - `--color-jade-green: #2c8753` (use as `bg-jade-green`, `text-jade-green`, etc.)
- Dark mode uses `@custom-variant dark` with class strategy. Apply `dark:` variant classes on all themed elements.
- Theme initializes from `prefers-color-scheme`. Manual theme preference is persisted client-side via `localStorage`.
- Mobile-first responsive design: use `sm:`, `md:`, `lg:` breakpoint prefixes.

### Error Handling

- Form validation: validate on both client and server side. Show inline field-level errors.
- Never swallow errors silently. At minimum, log them with `console.error`.

### MDX / Blog Content

- Blog post files live in `content/blog/` named as `YYYY-MM-DD-post-slug.mdx`.
- Required frontmatter fields: `title`, `date`, `author`, `summary`.
- Optional frontmatter: `tags` (string array), `image` (path to hero image).
- Posts are statically generated at build time and listed in reverse chronological order.

## SEO & Metadata

- Main-site pages pass page metadata to the shared Astro layout.
- Include `title`, `description`, Open Graph tags, and canonical URL.
- Home page includes Organization structured data (JSON-LD).

## Accessibility

- Use semantic HTML elements (`<nav>`, `<main>`, `<article>`, `<section>`, `<header>`, `<footer>`).
- All interactive elements must be keyboard accessible.
- Maintain WCAG 2.1 AA color contrast in both light and dark themes.
- Include a skip-to-content link in the root layout.

## Performance

- Target Lighthouse 90+ in all categories (Performance, Accessibility, Best Practices, SEO).
- All pages use static output — no server-side rendering, API routes, or request-time server features.
- Use Astro `<Image>` with intrinsic dimensions and responsive sizing where supported.
- Minimize client-side JavaScript. Use scripts for interactions that need browser APIs.

## Key Dependencies

| Package        | Purpose                    |
| -------------- | -------------------------- |
| `astro`        | Framework and static build |
| `tailwindcss`  | Utility-first CSS          |
| `@astrojs/mdx` | MDX rendering              |
| `typescript`   | Type safety                |
| `eslint`       | Linting                    |
| `prettier`     | Code formatting            |
