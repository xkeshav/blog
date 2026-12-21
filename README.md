# Keshav Mohta — personal website

A static Astro portfolio and writing site, with Markdown/MDX, reusable layouts, a searchable writing archive, RSS, responsive styling and light/dark themes.

## Development

Use Node.js **22.23.4+** (Node 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development and unpublished-post previews |
| `npm run check` | Astro and TypeScript checks |
| `npm run build` | Production static site in `dist/` |
| `npm run preview` | Inspect the production build |
| `npm run new:post -- "My article title"` | Scaffold a draft Markdown article |
| `npm run new:post -- "Private notes" --private` | Create a local-only private Markdown file |

## Writing and publishing

1. Run `npm run new:post -- "How I use Astro"`.
2. Edit the newly created file in `src/content/post/`. Write Markdown normally; use `.mdx` when you need embedded components.
3. Preview with `npm run dev`. New posts start as drafts.
4. Add a description and a few tags, set the publish date, then change `draft: true` to `draft: false` before committing and deploying.

Example frontmatter:

```yaml
---
title: "How I use Astro"
description: "Notes on building a fast static website."
pubDate: "2026-12-21"
tags: [Astro, JavaScript]
draft: true
---
```

Optional fields: `updatedDate`, `heroImage` (public path or URL), `heroAlt`, and `private`. Any post marked draft, private, or dated in the future is excluded from all production listings, static article routes, related articles, RSS and sitemap. Dates scheduled for the future require a new deployment after the date arrives. Existing posts with no flags remain published.

### Private writing

This repository is **public**. A draft flag or a hidden URL does **not** make Markdown committed to the repository confidential. For private writing, use:

```sh
npm run new:post -- "Private notes" --private
```

The file is created in the Git-ignored `.private-posts/` directory, outside Astro's content collection. It never appears on the site (including the local blog preview). Use your Markdown editor to read or write these local files, and keep a private backup. Do not store confidential attachments in `public/`. Check Git status before committing. If the content has ever been committed to this public repo, removing it from the branch does not remove its previous copies from Git history.

To publish a formerly private post, move a sanitized copy into `src/content/post/` and remove the `private: true` and `draft: true` flags or set them to false. Authentication-protected web access to private articles is not part of this static deployment; this would require a separate authenticated service.

## Customize

- `src/data/projects.ts`: project links and descriptions
- `src/data/profile.ts`: biography, community stats (snapshot) and profile links
- `src/data/career.ts`: professional timeline, career highlights and technology stack
- `src/data/talks.ts`: technical talk descriptions and recording links
- `src/data/toolkit.ts`: topics in the interactive D3 toolkit graph
- `src/pages/index.astro`: homepage introduction
- `src/pages/about.astro`: biography and interests
- `src/assets/styles/global.css`: shared colors, typography, spacing and components
- `src/content.config.ts`: blog frontmatter validation

## Deploy

Cloudflare Pages is the production host. Use `main` as its production branch, `npm run build` as the build command, `dist/` as the output directory and Node 24. The canonical domain defaults to `https://xkeshav.com/` and can be overridden via `SITE_URL` when required.

The original content lives in `src/content/post/` and retains its original published URLs at `/posts/<slug>/`. Both the original `publishDate` and the new `pubDate` frontmatter field are accepted. Draft and private entries are excluded from production pages, RSS and sitemap. The browser-based writing helper at `/newPost/` downloads Markdown locally; publishing still requires a commit.
