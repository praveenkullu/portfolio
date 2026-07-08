# Code Style Guidelines

## General Principles

- **No unnecessary comments** — code should be self-documenting via clear naming. Comments only for non-obvious constraints or workarounds.
- **TypeScript strict mode** — all types must be explicit; no `any` unless unavoidable.
- **Minimal abstractions** — don't over-engineer; three similar lines is better than premature abstraction.
- **No dead code** — delete unused functions, exports, or imports immediately.
- **Imports first, then code** — organize imports by: external packages, then internal aliases (@/*), then relative imports.

## Tailwind-First Styling

- All styles go through Tailwind utilities; no CSS-in-JS or separate stylesheets.
- Use design tokens from `@theme` in `globals.css` (colors, spacing, typography).
- No hardcoded colors or pixel values outside of Tailwind classes.

## File Organization

```
src/
├── app/                   # Next.js App Router (layout.tsx, page.tsx, globals.css)
├── components/
│   ├── ui/                # Primitives: Button, Card, Chip, Section
│   └── sections/          # Page sections: Hero, About, Experience, Projects, Skills, Contact
├── content/               # Data files (profile.ts, experience.ts, projects.ts, skills.ts)
└── assets/                # Images, fonts (if added)
```

When adding new components:
- Prefer `src/components/sections/` for page sections
- Use `src/components/ui/` for reusable primitives

## TypeScript

- Use explicit return types on all functions
- Avoid `any`; use `unknown` if type is truly dynamic, then narrow it
- Keep interfaces/types in the same file unless reused across 3+ files
- Export types and interfaces at the top of the file

Example:
```typescript
interface ProjectCard {
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export function ProjectCard({ title, description, tags, link }: ProjectCard) {
  // ...
}
```

## React & Components

- Functional components only (no classes)
- Use `const Component = () => {}` arrow function syntax
- Props should be a single object parameter with TypeScript interface
- Keep components focused on one job
- Avoid prop drilling; use composition instead

Example:
```typescript
interface HeroProps {
  title: string;
  subtitle: string;
  primaryColor: string;
}

export function Hero({ title, subtitle, primaryColor }: HeroProps) {
  return (
    <section className={`bg-${primaryColor}`}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </section>
  );
}
```

## Naming

- **Components** — PascalCase (Button, HeroSection, ProjectCard)
- **Functions/variables** — camelCase (getProjectData, heroTitle)
- **Constants** — UPPER_SNAKE_CASE only for true constants (API_BASE_URL)
- **Types/Interfaces** — PascalCase (ProjectCard, NavItem)
- **CSS classes** — kebab-case (via Tailwind, e.g., `border-4 border-black`)

## Performance & Accessibility

- Use Next.js `<Image>` component for images (with alt text)
- Use `<Link>` for internal navigation
- Ensure color contrast meets WCAG AA (especially text on accent colors)
- Use semantic HTML (`<section>`, `<nav>`, `<article>`)
- Keep bundle lean — no large dependencies without justification
