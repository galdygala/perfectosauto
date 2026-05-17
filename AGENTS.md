# AGENTS.md

## Project Overview

Perfecto's AutoSales — a single-page lead generation site for a car dealership in Fajardo, Puerto Rico. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Forms | Netlify Forms |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   └── ApprovalForm.tsx     # Lead capture form using Netlify Forms (AJAX submit)
├── routes/
│   ├── __root.tsx           # Root layout: HTML shell, metadata, global styles
│   └── index.tsx            # Landing page: hero, form, features grid, footer
├── styles.css               # Tailwind import, body reset, CSS keyframe animations
└── router.tsx               # TanStack Router config with scroll restoration
public/
├── __forms.html             # Hidden static form for Netlify build-time detection
├── logo.png                 # Business logo (animated in hero)
└── favicon.ico              # Favicon
```

## Key Architecture Decisions

### Netlify Forms over formsubmit.co
Form submissions are handled by Netlify Forms instead of a third-party service. This requires:
1. A static HTML skeleton in `public/__forms.html` so Netlify detects the form at build time
2. The React component submits via `fetch` with URL-encoded body to the static file path
3. The `form-name` hidden field must match the `name` attribute in the static skeleton

### Single-page design
The entire site is a single route (`/`). No navigation or multi-page routing is used. The root layout in `__root.tsx` provides the HTML shell only — no header or nav component.

### Styling approach
Uses Tailwind CSS utility classes inline with arbitrary values for the custom brand colors (`#ff0055`, `#ff4d88`, `#ff004c`). CSS keyframe animations (`floatLogo`, `glowLogo`) are defined in `styles.css` and referenced via Tailwind's `animate-[]` syntax.

## Conventions

- Components: PascalCase filenames and exports
- Routes: file-based routing via TanStack Router
- Import paths use `@/` alias (maps to `src/`)
- Strict TypeScript with no implicit any

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
netlify dev      # Full Netlify emulation (port 8888)
```

## Environment

No environment variables required. The site is a static lead capture page with Netlify Forms handling submissions server-side.
