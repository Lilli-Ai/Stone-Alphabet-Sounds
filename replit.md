# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

- **armenian-alphabet** (web, `/`): "Armenian Stone Alphabet" — 39 Eastern Armenian letters in a 4-column grid as flippable tuff-stone cards. Dark obsidian theme with gold engraving, faded khachkar background pattern, golden Arevakhach (eternity sign) divider, Cormorant Garamond + Inter fonts. Letter audio uses Howler.js with per-letter MP3 files in `public/audio/01.mp3` … `39.mp3` (sliced from a single Wikimedia Eastern Armenian alphabet recording at ~1.13s/letter — same voice across all 39). Footer reads "Created in honor of Mesrop Mashtots, 405 AD."
