---
status: accepted
date: 2026-12-15
---

# Supported VS Code and Node versions

## Context and Problem Statement

`engines.vscode` sets the oldest VS Code that can install the extension. The type packages decide which APIs compile, and the extension runs on the Node inside VS Code, not on the Node that runs the tooling.

## Considered Options

- `engines.vscode` at ExTester's oldest supported version, with types that follow it and the extension host's Node
- `engines.vscode` at the newest version, with the newest `@types/vscode`
- `@types/node` that matches `.nvmrc`

## Decision Outcome

Chosen option: "`engines.vscode` at ExTester's oldest supported version, with types that follow it and the extension host's Node":

- `engines.vscode` is `^1.148.0`, the oldest VS Code that ExTester 8.32 can test.
- `@types/vscode` is `~1.146.0`. vsce rejects types newer than `engines.vscode`, and no 1.148 types were published.
- `@types/node` is `^24`, because VS Code runs extensions on Node 24 (checked for 1.148.0 and 1.150.0). With Node 26 types, an API added in Node 25 or 26 compiles and then fails in the editor. See [VS Code API notes](../kb/vscode-api.md).
- `.nvmrc` is 26, for the tooling and unit tests only.

### Consequences

- Good, because the types match what the extension can call at run time.
- Bad, because raising `engines.vscode` means checking `@types/vscode` and the extension host's Node version again.
