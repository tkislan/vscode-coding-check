---
status: accepted
date: 2026-12-15
---

# Build and unit-test toolchain

## Context and Problem Statement

The extension needs a package manager, a build and fast unit tests. VS Code loads the extension as CommonJS in its extension host, and code that imports `vscode` runs only inside VS Code.

## Considered Options

- npm, `tsc` to `out/`, Mocha + tsx unit tests in plain Node
- pnpm instead of npm
- An esbuild bundle instead of plain `tsc` output
- Vitest, `node:test` or `@vscode/test-cli` for the unit tests

## Decision Outcome

Chosen option: "npm, `tsc` to `out/`, Mocha + tsx unit tests in plain Node", because:

- npm is what vsce and ExTester assume. With pnpm, vsce packaging needs `--no-dependencies` or a bundler.
- There are no runtime dependencies to bundle yet.
- ExTester already requires Mocha and tsx, so unit tests add no dependencies and use the same test style as the E2E tests.

Assertions use `node:assert/strict`: chai 6 is ESM-only and the build output is CommonJS.

### Consequences

- Good, because unit tests run in plain Node in milliseconds.
- Bad, because logic must live in modules that do not import `vscode`, with `src/extension.ts` as a thin adapter.
- Bad, because bundling (esbuild) needs revisiting when the first runtime dependency arrives.
