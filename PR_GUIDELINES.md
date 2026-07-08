# PR Guidelines

## Before Opening a PR

Every PR must:
1. Pass `npm run lint` with zero errors
2. Build successfully with `npm run build`
3. Be tested in browser via `npm run dev` before opening
4. Include only the changes needed for the task (no cleanup, no refactoring beyond scope)
5. Have a clear, single-line commit message
6. Never author files with your name "claude"

## Commit Message Format

`<action> <what> — <why (if non-obvious)>`

Examples:
- `add Contact section with form validation`
- `fix Hero title overflow on mobile`
- `update projects data with new portfolio piece`
- `refactor Button component — consolidate variant logic`

## PR Description Template

```
## Summary
[1-2 sentences on what changed and why]

## Testing
[How to verify the change works — manual steps, edge cases tested]

## Design System
[If this touches UI: note color scheme, spacing, typography, animation adherence]
```

## Pre-Commit Checklist

- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds
- [ ] Tested in browser at http://localhost:3000
- [ ] Responsive on mobile (Chrome DevTools 375px)
- [ ] No console errors/warnings
- [ ] No unused imports or dead code
- [ ] Commit message is clear and follows the format above
