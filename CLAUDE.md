@AGENTS.md

# CLAUDE.md

## Project Overview

Blank template for a modern application with Next.js, TypeScript, Tailwind CSS, GSAP, and Biome.

This template has no visual design, no landing page, and no fake features. It is a clean technical foundation.

## Tech Stack

- Next.js: 16.2.9
- React: 19.2.4
- TypeScript: 5.9.3
- Tailwind CSS: 4.3.1
- GSAP: 3.15.0
- @gsap/react: 2.1.2
- Biome: 2.5.0
- Package manager: pnpm 10.33.2

## Commands

- `pnpm dev` — start development server
- `pnpm typecheck` — TypeScript check, no emit
- `pnpm check` — Biome check (lint + format)
- `pnpm check:write` — Biome check with auto-fix
- `pnpm format` — Biome format with auto-fix
- `pnpm lint` — Biome lint only

Do not run production build unless explicitly requested.

## Architecture Principles

- Keep the template simple.
- Avoid premature abstractions.
- No decorative folders.
- No fake features.
- Create deep modules only when real complexity exists.
- Avoid shallow modules that only re-export or pass data.
- A module's interface should be a good test surface.
- Prefer clarity over ceremony.

## Next.js Rules

- Server Components by default.
- Client Components only when necessary (interactivity, browser APIs, hooks, GSAP).
- Do not create async Client Components.
- Do not pass non-serializable props between Server and Client Components.
- Follow App Router conventions.
- Use current async APIs.
- Avoid deprecated patterns.
- Minimize client-side JavaScript.

## React Rules

- Keep components simple.
- Avoid unnecessary state.
- Derive state during render when possible.
- Do not use `useEffect` for logic that can be resolved without effects.
- Do not define components inside other components.
- Use memoization only with a concrete reason.

## Styling Rules

- Tailwind is configured as base.
- No initial visual design.
- Do not create a design system until there is a real need.
- Do not add decorative styles without explicit request.
- Use tokens only for real visual decisions.

## Animation Rules

- GSAP is ready for future use.
- Use `useGSAP` from `@gsap/react`.
- Use refs and scope.
- Do not run animations during SSR.
- Respect `prefers-reduced-motion`.
- No initial decorative animations.
- All animations must live in Client Components.

## Code Quality

- TypeScript strict mode.
- Biome for lint, format, and organize imports.
- Avoid `any`.
- Keep imports clean.
- Use explicit names.
- Avoid shallow abstractions.
- Do not add dependencies without reason.

## Debugging Process

For difficult bugs:

1. Reproduce.
2. Minimize.
3. Form hypothesis.
4. Instrument.
5. Fix.
6. Add regression test if there is a correct seam.
7. Clean up temporary instrumentation.

Do not fix by intuition without a feedback loop.

## Agent Instructions

When an agent works in this repo:

- Verify before asserting.
- Do not assume versions.
- Do not run production build unless explicitly requested.
- Do not add visual design without explicit request.
- Do not add fake features.
- Do not create decorative folders.
- Keep the template clean.
- Explain tradeoffs when making technical decisions.
