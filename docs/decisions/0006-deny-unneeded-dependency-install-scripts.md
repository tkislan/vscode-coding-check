---
status: accepted
date: 2026-12-15
---

# Deny unneeded dependency install scripts

## Context and Problem Statement

npm 11.21, the version in use, runs a dependency's install scripts unless `allowScripts` in `package.json` denies them with `false`, and after every install it lists the scripts no entry covers. Only `strict-allow-scripts=true` would make an unreviewed script fail the install, and it is not set. On Linux, two dev dependencies have a `postinstall` script: `esbuild` (through tsx) and `@vscode/vsce-sign` (through ExTester and vsce). On macOS, tsx's optional dependency `fsevents` also has one (`node-gyp rebuild`).

## Considered Options

- Deny both
- Approve both
- Leave them unreviewed

## Decision Outcome

Chosen option: "Deny both", because neither is needed:

- esbuild's script only checks and optimizes its native binary. esbuild finds the binary through its platform package without the script.
- vsce-sign's script copies a signing binary into place. vsce uses it only to sign packages and verify signatures, which this project does not do; the Marketplace signs extensions itself.

### Consequences

- Good, because these two scripts no longer run on install.
- Bad, because signing a VSIX with `--sign-tool` would need `@vscode/vsce-sign` approved first.
- Bad, because a new dependency's install script runs on its first install, before anyone reviews it. It then appears in `npm install-scripts ls` and needs its own decision.
- Neutral, because `fsevents` was not reviewed, so on macOS its script still runs.
