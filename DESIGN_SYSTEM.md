# Design System: Neobrutalism

This portfolio uses a neobrutalism design system defined in `src/app/globals.css` via Tailwind v4 `@theme` tokens.

## Visual Signature

- **Thick black borders** — `border-4` on all major components (cards, sections, buttons)
- **Hard shadows** — press-down effect using `translate-y-1` + `shadow-lg` on active states
- **Bold typography** — no thin weights; favor semibold (font-600) and bold (font-700)
- **High contrast** — black borders, white backgrounds, bold text
- **Generous spacing** — breathing room; don't pack content tightly

## Color Palette

**Accent colors** — per section, defined in `@theme` in `globals.css`:
- `accent-1` — Hero section (primary brand color)
- `accent-2` — About section
- `accent-3` — Experience section
- `accent-4` — Projects section
- Skills and Contact use `accent-1` and `accent-2` as secondary accents

**Base colors:**
- Text: `text-black` (primary), `text-gray-600` (secondary)
- Backgrounds: `bg-white` (default), `bg-gray-50` (subtle)
- Borders: `border-black` (always)

## Component Patterns

### Section Container
- `border-4 border-black` (thick border)
- `p-8 md:p-12` (generous padding)
- `bg-white` (clean background)
- accent color applied to heading or accent bar

### Button
- `border-4 border-black` (thick border)
- `px-6 py-2` (comfortable touch target)
- `font-semibold` (bold text)
- `active:translate-y-1` (press-down on click)
- `hover:shadow-lg` (feedback)

### Card (Project, Experience)
- `border-4 border-black` (thick border)
- `p-6` (padding)
- `bg-white` with `hover:bg-gray-50` (subtle hover)
- `hover:shadow-lg` (depth on hover)

### Chip (Tags)
- `border-2 border-black` (thinner than sections)
- `px-3 py-1` (compact)
- `text-sm font-medium` (small, bold)
- `bg-white text-black` (inverted on accent backgrounds if needed)

## Typography

**Sizes:**
- Headings: `text-2xl` (h2), `text-3xl` (h1), `text-4xl` (hero title)
- Body: `text-base` (primary), `text-sm` (metadata, dates)
- Links: `underline` (clear affordance)

**Weight:**
- `font-semibold` (600) — headings, strong text
- `font-bold` (700) — hero title, emphasis
- `font-normal` (400) — body text

## Spacing

Use Tailwind's default scale (4px base):
- `gap-4` — default spacing between items
- `gap-6` — larger spacing between sections
- `p-4` — padding in small containers
- `p-6` — padding in medium containers
- `p-8 md:p-12` — section padding (more on desktop)

## Animation & Interaction

- **No fade animations** — neobrutalism is bold and direct
- **Press-down buttons** — `active:translate-y-1` for tactile feedback
- **Hover shadows** — `hover:shadow-lg` for depth
- **No transitions** — keep it snappy (or very short: `duration-75`)

## Color Accessibility

When placing text on accent backgrounds:
- Ensure WCAG AA contrast ratio (4.5:1 for normal text)
- Use `text-white` on dark accents, `text-black` on light accents
- Test in browser DevTools accessibility checker

## When Adding New Sections

1. Assign the next available accent color (accent-1, accent-2, etc.)
2. Use that color for the section heading, accent bar, or button
3. Maintain the border-4, thick typography, generous spacing
4. Test color contrast in browser
5. Screenshot the section alongside existing sections to ensure consistency
