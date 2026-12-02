# my-website

A personal website built with [Next.js 16](https://nextjs.org) (App Router), React 19, Tailwind CSS v4, and [shadcn/ui](https://ui.shadcn.com). Animations use [GSAP](https://gsap.com).

> **Note:** This uses Next.js 16, which differs from older Next.js versions in APIs and conventions. The docs for the installed version are in `node_modules/next/dist/docs/`. Check them before relying on older tutorials.

## Requirements

- Node.js **20.9 or later**
- npm (the repo includes `package-lock.json`)

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The page reloads as you edit files.

## Scripts

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Build for production                 |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Project structure

```
app/
  layout.tsx        Root layout: fonts (Outfit, Oxanium, Geist), global CSS, metadata
  page.tsx          Home page (/)
  globals.css       Tailwind v4 setup and theme tokens (CSS variables)
components/
  ui/               shadcn/ui components (e.g. button.tsx)
  SplitText.jsx     GSAP text-reveal animation component (from React Bits)
lib/
  utils.ts          `cn()` helper for merging class names
public/             Static files, served from /
next.config.ts      Next.js config
components.json     shadcn/ui config
```

The `@/` import alias points to the project root, for example `@/components/ui/button`.

## Styling

- **Tailwind CSS v4** is configured in CSS, not in a `tailwind.config` file. Theme tokens (colors, radii, fonts) are CSS variables in [app/globals.css](app/globals.css).
- **Fonts** are loaded with `next/font/google` in [app/layout.tsx](app/layout.tsx):
  - `font-sans` is Outfit (body text)
  - `font-heading` is Oxanium (headings)
  - `font-mono` is Geist Mono
- **Dark mode** applies when a parent element has the `dark` class.

## Adding components

shadcn/ui components go in `components/ui/`:

```bash
npx shadcn@latest add card
```

The [React Bits](https://reactbits.dev) registry is also configured, so you can add its animated components the same way:

```bash
npx shadcn@latest add @react-bits/<component-name>
```

## Next.js configuration

[next.config.ts](next.config.ts) turns on these options:

- `cacheComponents`: Cache Components (the newer caching and partial prerendering model)
- `partialPrefetching`
- `experimental.agentFeedback`
- A Turbopack rule that runs CSS through `@tailwindcss/turbopack`

## Deployment

Any host that runs Next.js will work. [Vercel](https://vercel.com/new) is the simplest: import the repository and it detects Next.js automatically. To host it yourself:

```bash
npm run build
npm run start
```
