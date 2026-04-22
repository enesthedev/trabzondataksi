# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing single-page site for a Trabzon taxi service ("trabzondataksi"). Design reference: `layout.png` at repo root — yellow + black palette, French copy, sections top-to-bottom: navbar → hero with CTA → feature blocks with imagery → stats row → testimonials → FAQ accordion → newsletter/CTA → footer.

Currently `app/page.tsx` still shows the create-next-app splash; it will be rewritten to match `layout.png`. Copy is French in the design — confirm with the user before inventing Turkish or English strings.

## Stack (non-default bits)

- **Next.js 16.2.3** — this is NOT the Next.js your training data knows. APIs, conventions, and file structure may differ. Before writing Next-specific code, read the relevant section of `node_modules/next/dist/docs/` (`01-app`, `02-pages`, `03-architecture`, `04-community`) and/or call Context7 MCP `query-docs` against `/vercel/next.js`. Heed deprecation notices.
- **React 19.2.4** — new APIs (`use`, Actions, `useFormStatus` changes). Same Context7 rule applies.
- **Tailwind v4** via `@tailwindcss/postcss` (see `postcss.config.mjs`). CSS-first config — there is no `tailwind.config.js`. Theme tokens and `@theme` directives live in `app/globals.css`. Do not scaffold a v3-style config.
- **App Router only.** `app/layout.tsx` + `app/page.tsx`. No `src/`, no API routes, no middleware, no server actions yet.
- **TS path alias:** `@/*` → repo root (see `tsconfig.json`). Use imports like `@/app/components/...`, not `@/src/...`.
- **UI library: shadcn/ui** (user preference). Not yet installed — no `components/ui/`, no `components.json`, no `lib/utils.ts`. See "shadcn setup" below before adding UI.

## shadcn/ui setup (pending)

Before running any install command, call Context7 MCP (`resolve-library-id` → `query-docs`) against the shadcn library. The Tailwind v4 + React 19 + Next 16 combination has had moving install instructions — don't rely on memory.

Once docs confirm the current steps:

1. `bunx shadcn@latest init` — pick the `@/` alias that already exists in `tsconfig.json`, Tailwind v4 preset, React Server Components, and the existing `app/globals.css` as the CSS entry. Use yellow/black as the base palette to match `layout.png`.
2. Scaffolding generates `components.json`, `lib/utils.ts` (with the `cn` helper), and installs peer deps (`class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, Radix primitives).
3. Add components via `bunx shadcn@latest add button accordion input card ...` — pull only what the layout actually needs.

shadcn installs components into `components/ui/` by default. The `@/*` alias maps to repo root, so the default layout works — do not relocate to `src/components`.

## Package manager: Bun

`bun.lock` is the committed lockfile; there is no npm/yarn/pnpm lockfile.

- `bun install`
- `bun run dev` — Next dev server on :3000
- `bun run build`
- `bun run start`
- `bun run lint` — flat-config ESLint (`eslint.config.mjs`) with `eslint-config-next` core-web-vitals + TypeScript presets
- `bunx tsc --noEmit` — one-off typecheck (there is no `typecheck` script)

`README.md` still shows `npm run dev` — that's stale create-next-app boilerplate; ignore it.

## Tests

No test framework is installed. Do not claim "run the tests" — there are none. Add this section back if a test setup lands.

## Git / version control

The user removed git from this working copy. Do not run `git` commands, do not suggest commits/PRs, and do not rely on `git log` / `git blame` for context — there is no history to read.

## Conventions worth preserving

- `app/layout.tsx` loads fonts via `next/font/google` (Geist + Geist Mono) exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`. Keep this pattern when adding fonts — do not switch to `<link>` tags or `@font-face`.
- Global CSS entrypoint is `app/globals.css`.
