---
status: accepted
date: 2026-12-15
---

# E2E tests with ExTester

## Context and Problem Statement

Behavior that depends on the editor, such as commands, notifications and views, needs tests against a real VS Code.

## Considered Options

- ExTester (`vscode-extension-tester`)
- `@vscode/test-cli` integration tests inside the extension host
- Both

## Decision Outcome

Chosen option: "ExTester", because it drives the real UI through page objects, packages and installs the VSIX as a user would, and ships a GitHub Action. `extester.config.json` sets:

- `setup.vscodeVersion: "max"`: the newest VS Code this ExTester supports. The `extest` CLI defaults to `latest` and the action to `max`, so without it local and CI runs test different versions.
- `setup.extensionsDir: "./.vscode-test/extensions"`: without it the test build is installed into the developer's own extensions folder, and the test VS Code loads every extension installed there. See [ExTester notes](../kb/extester.md).
- `run.mochaConfig: "./.mocharc-ui.json"`: without it ExTester loads the unit tests' `.mocharc.json`.

### Consequences

- Good, because the tests see what a user sees.
- Bad, because the tests are slow: the first run downloads VS Code, and every run starts the editor. On headless Linux they need a virtual display (`xvfb-run -a`).
- Bad, because ExTester decides which VS Code versions can be tested (8.32.0 supports 1.148.0 to 1.150.0), so upgrading ExTester moves the tested version.
