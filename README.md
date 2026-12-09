# Devartia Portfolio

A modern, responsive portfolio and blog theme for software developers, built with Astro, TypeScript, and React. Showcase your projects, highlight your services, and share your knowledge through a fast, customizable, and Markdown-powered website.

## 🔥 Getting started

Use Node.js 22 LTS (22.12+ recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:4321. For a production build:

```bash
npm run check
npm run build
npm run preview
```

Publish the `dist/` folder on any static host. The template assumes deployment at the root of a domain. For a subdirectory deployment, adapt root-relative paths and Astro's `base` setting.

## 🚥 Routes

- `/`: hero, about and skills, services, four recent projects, three latest articles, contact CTA.
- `/about/`: biography, skills and values.
- `/projects/`: all projects, technology filters, detail pages at `/projects/<filename>/`.
- `/services/`: services grid, detail pages at `/services/<filename>/`.
- `/news/`: articles, detail pages at `/news/<filename>/`.
- `/contact/`: email and social links. Uses `mailto:`; no server or form submission backend.
- `/404.html`: custom error page (host routing may need configuration).

## 🌟 Personalize

Edit `src/config/site.ts` for name, branding, hero, contact, social URLs and skills. The default email and GitHub URL are placeholders; replace or remove them before publishing. Replace the sample biography and values in `src/pages/about.astro` as needed. The default UI and demo content are English. Colors, spacing, responsive rules and theme tokens are in `src/styles/global.css`.

## 📄 Markdown content

Create a file directly inside the appropriate collection folder. Use a lowercase hyphen-separated filename as the URL slug. All collections support `draft: true` to exclude unpublished content from listings and detail routes. Images can be placed in `public/images/`; reference them as `/images/filename.jpg`. The supplied SVG covers are original illustrative placeholders, not actual screenshots. Replace them with your own project images or photographs. Use 16:9 images for the best card layout.

### Projects — `src/content/projects/my-project.md`

```markdown
---
title: My Project
description: A short project summary.
problem: The specific problem or need this project addresses.
image: /images/my-project.jpg
imageAlt: Description of the project image.
date: 2026-12-09
tags: [TypeScript, Astro, React]
previewUrl: https://example.com
github: https://github.com/your-account/your-project
featured: true
draft: false
---

## Overview

Describe the problem, implementation and results.
```

Both URLs are optional and buttons are hidden if absent. Sample projects intentionally omit the URLs, rather than link to nonexistent demos. Projects are ordered by date, newest first. The `featured` flag adds a badge, not a different sorting order.

### Posts - `src/content/posts/my-article.md`

```markdown
---
title: My Article
description: A short introduction.
image: /images/my-article.jpg
imageAlt: Description of the article image.
date: 2026-12-09
tags: [Development]
draft: false
---

## Article heading

Write your article here. Markdown code blocks are supported.
```

#### Services — `src/content/services/my-service.md`

```markdown
---
title: Web Development
description: A short description for the service card.
icon: code
order: 1
draft: false
---

## Overview

A full description of the service.

## What's included

- Requirement analysis
- Implementation
- Testing
```

Supported icon keys: `code`, `layers`, `database`, `rocket`, `shield`, `smartphone`. Icons are rendered by `src/components/ServiceIcon.tsx` using `lucide-react`. To add a new icon, update both its icon map and the enum in `src/content.config.ts`. Services are ordered by `order` ascending.

## 📁 Architecture

```text
src/
  components/       Shared Astro cards, sections and React service icon
  config/site.ts    Personal information and navigation
  content/         projects/, posts/, services/ (Markdown)
  content.config.ts  Type-safe Astro Content Collections schemas
  layouts/         Shared layout, metadata, navigation and footer
  lib/content.ts   Shared content queries and date formatting
  pages/           Static routes and dynamic detail route templates
  styles/          Responsive CSS and light/dark theme tokens
public/            Local image assets and favicon
```

React is used for static icon rendering without client hydration. The theme toggle, mobile menu and technology filters use small vanilla TypeScript scripts. The theme selection persists locally. There is no CMS dashboard or database; editing Markdown and rebuilding is the content workflow.

## 🏆 Verification

Source files and sample content are included. The creation environment could not resolve the npm registry, so dependencies were not installed and `astro check` / `astro build` were not run. Run the commands above before publishing.
