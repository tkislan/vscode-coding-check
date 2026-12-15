---
status: accepted
date: 2026-12-15
---

# Lint and format with Oxlint and oxfmt

## Context and Problem Statement

The project needs a linter and a formatter. Most VS Code APIs return `Thenable`, and a Thenable nobody awaits or handles hides its errors.

## Considered Options

- Type-aware Oxlint and oxfmt
- ESLint with typescript-eslint, and Prettier

## Decision Outcome

Chosen option: "Type-aware Oxlint and oxfmt", because the project owner chose the Oxc tools. It also lets the project use TypeScript 7, which typescript-eslint does not support (it supports TypeScript below 6.1).

- Type-aware rules come from `oxlint-tsgolint` and are enabled in `.oxlintrc.json`.
- `typescript/no-floating-promises` sets `checkThenables: true`, because the rule otherwise skips `Thenable`.
- `npm run lint` passes `--deny-warnings`, so warnings fail CI.
- oxfmt runs with its defaults.

### Consequences

- Good, because a floating VS Code Thenable fails lint.
- Bad, because `no-misused-promises` and the `any`-related rules (`no-unsafe-argument`, `no-unsafe-assignment`, `no-unsafe-call`, `no-unsafe-member-access`, `no-unsafe-return`) are off until someone decides to enable them.
