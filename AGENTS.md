<!-- BEGIN:nextjs-agent-rules -->

# Next.js instructions

This project uses Next.js 16.4.6. APIs and conventions may differ from older Next.js versions.

Before changing Next.js behavior, read relevant guides in
`node_modules/next/dist/docs/`. Preserve this block: Next.js regenerates it.

<!-- END:nextjs-agent-rules -->

# Repository overview

- `app/`: Next.js App Router pages, layouts, and API routes.
- `components/`: reusable application components.
- `components/ui/`: shadcn/ui primitives.
- `features/`: feature-specific components, hooks, and logic.
- `hooks/`: reusable React hooks.
- `lib/`: shared utilities and integrations.

# Development

- Install: `pnpm install`
- Run: `pnpm dev`
- Lint: `pnpm lint`
- Type-check: `pnpm typecheck`
- Build: `pnpm build`
- Format: `pnpm format`

Use `pnpm` rather than npm or Yarn.

# Implementation rules

- Use the existing `@/` alias for workspace imports.
- Use React Server Components by default. Add `"use client"` only where client behavior is required.
- Keep route handlers in `app/api/` and use existing patterns.
- Prefer existing shadcn/ui components under `components/ui/`.
- Preserve the project’s Tailwind CSS conventions.
- Avoid adding dependencies when an existing package can solve the problem.
- Do not silently change environment variables or public APIs.

# UI conventions

- Use the existing chat components in `components/chat/` for chat functionality.
- Keep components focused and colocate component-specific helpers.
- Preserve accessibility attributes and keyboard behavior.
- Verify responsive behavior after layout or component changes.
- Name React component files in PascalCase, matching the exported component:
  `ChatHeader.tsx` exports `ChatHeader`.

# Validation

For focused changes:

1. Run `pnpm lint`.
2. Run `pnpm typecheck`.
3. Run `pnpm build` for routing or framework changes.

Add or update tests when a behavior is introduced or fixed. Report which validation commands were run.

# Safe boundaries

- Do not edit generated build output or `tsconfig.tsbuildinfo`.
- Do not replace `pnpm-lock.yaml` with another package-manager lockfile.
- Do not commit secrets or `.env` values.
- Make the smallest coherent change; do not reformat unrelated files.
