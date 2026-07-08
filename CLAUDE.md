# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working on this neobrutalism-styled Next.js portfolio.

## Quick Start

- `npm run dev` — start dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run lint` — check code style

## Key Guidelines

- **[PR_GUIDELINES.md](PR_GUIDELINES.md)** — PR checklist, commit message format, pre-commit requirements
- **[CODE_STYLE.md](CODE_STYLE.md)** — TypeScript, React, naming, file organization, performance
- **[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)** — Neobrutalism palette, component patterns, typography, accessibility

## Architecture

**Stack:** Next.js 16 + React 19 + TypeScript + Tailwind CSS v4  
**Style:** Neobrutalism (thick borders, hard shadows, bold typography)  
**Pattern:** Data-driven (content in `src/content/*.ts`; components in `src/components/`)

```
src/
├── app/                        # App Router (layout.tsx, page.tsx, globals.css)
├── components/ui/              # Primitives: Button, Card, Chip, Section
├── components/sections/        # Page sections: Hero, About, Experience, Projects, Skills, Contact
└── content/                    # Data: profile.ts, experience.ts, projects.ts, skills.ts
```

**Key details:**
- Path alias `@/*` maps to `src/*`
- Design tokens in `@theme` in `globals.css` (Tailwind v4)
- ESLint: flat-config extending `eslint-config-next`

## Before Working

1. Read the relevant guideline file (see Key Guidelines above)
2. Test locally: `npm run dev` then `npm run lint`
3. Follow PR checklist before committing
