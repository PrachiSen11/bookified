---
name: next-config-recovery
description: 'Diagnose and permanently repair Next.js config-loading errors such as Failed to transpile next.config.ts, Unexpected end of JSON input, and corrupted or empty TypeScript project files.'
argument-hint: 'Describe the Next.js config error and the command that produced it.'
---

# Next.js Config Recovery

## When to Use

- `next dev` or `next build` cannot load `next.config.ts`.
- The error includes `Unexpected end of JSON input`.
- A Next.js project contains empty or malformed `tsconfig.json` or generated `.next` files.

## Procedure

1. Read `next.config.ts`, `tsconfig.json`, `package.json`, and the repository instructions before editing.
2. Check the exact contents and byte sizes of the config and TypeScript project files. An empty `tsconfig.json` can surface as a config transpilation error because Next reads it while compiling `next.config.ts`.
3. Keep `next.config.ts` minimal and valid. For a project with no custom options, use a typed empty config:

   ```ts
   import type { NextConfig } from "next";

   const nextConfig: NextConfig = {};

   export default nextConfig;
   ```

4. Restore `tsconfig.json` as valid JSON with Next's required compiler options, `next-env.d.ts` and `.next/types/**/*.ts` in `include`, and `node_modules` in `exclude`. Preserve project-specific path aliases.
5. Remove only the generated `.next` directory after source configuration is valid. Never delete source files or lockfiles as a cache-recovery step.
6. Run `npm run build` as the focused validation. Then run `npm run lint` and `npm run dev` to verify production and development entry points.
7. If the error remains, inspect other empty JSON files and the installed Next/TypeScript versions before changing application code.

## Completion Checks

- `tsconfig.json` and `next.config.ts` parse successfully.
- A clean `npm run build` completes.
- `npm run lint` reports no new errors.
- The development server starts without a config-load exception.