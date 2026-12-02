# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build (also the main type check; there is no separate `tsc` script)
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)
- `npx shadcn@latest add <name>` — add a shadcn/ui component to `components/ui/`; `npx shadcn@latest add @react-bits/<name>` for React Bits components

There is no test suite. Both `package-lock.json` and `pnpm-lock.yaml` exist; the README documents npm.

## Stack

Next.js 16.4 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui (`base-sera` style, built on `@base-ui/react`, not Radix) · GSAP (`@gsap/react`) · `ogl` for WebGL effects. Node 20.9+.

Next.js 16 differs from older versions — read `node_modules/next/dist/docs/` before using Next APIs. `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `experimental.agentFeedback` (which makes `next dev` rewrite `AGENTS.md`; commit those changes rather than reverting them).

## Architecture

Single-page personal/portfolio site (custom MES & software consulting).

- **Content lives in `data/profile.ts`**, not in components. Section components in `components/site/` import typed exports (`profile`, `summary`, `services`, `solutions`, `stack`, `hobbies`, `experience`) and render them. Edit copy there. `data/profile-data.json` is the raw LinkedIn export it was curated from — reference only, not imported.
- **Icons are keyed by string unions** in `profile.ts` (`ServiceIcon`, `SolutionIcon`, `HobbyIcon`); each section component maps those keys to `lucide-react` icons. Adding a new icon means updating both the union and the component's map.
- **`app/page.tsx`** composes the page: fixed `HeroBackground` + `Nav`, then the sections in order. `components/site/Experience.tsx` exists but is not currently rendered.
- **Server components by default.** Only animation wrappers are client components: `Reveal` (GSAP ScrollTrigger fade-in of direct children), `SpotlightCard`, `HeroBackground`, plus the WebGL components `WarpText` (hero text) and `RippleDistortion` (hero background over `assets/images/hero-bg.jpg`). Keep animation in these client leaves so sections stay server-rendered.
- **Reduced motion is respected everywhere**: GSAP via `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, WebGL components via `window.matchMedia`. New animations should do the same.
- `components/WarpText.tsx`, `RippleDistortion.tsx`, and `SplitText.jsx` (+ `.d.ts`) are adapted React Bits components.

## Styling

- Tailwind v4 is configured in CSS (`app/globals.css`), no `tailwind.config`. Theme tokens are CSS variables; CSS goes through `@tailwindcss/turbopack` via a Turbopack rule in `next.config.ts`.
- The site is always dark: `<html>` has the `dark` class in `app/layout.tsx`.
- Fonts via `next/font/google` in `app/layout.tsx`: `font-sans` = Outfit, `font-heading` = Oxanium, `font-mono` = Geist Mono.
- Use `cn()` from `@/lib/utils` for class merging. `@/` maps to the repo root.
