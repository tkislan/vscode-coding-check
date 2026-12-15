# AGENTS.md

Coding Check (`vscode-coding-check`) is a VS Code extension for tracking and analyzing changes written to files in the workspace. It is at the scaffold stage: the only command is the placeholder _Coding Check: Hello World_.

## Knowledge base

Project knowledge lives in this repository, where every agent and person can read it, not in an agent's memory or a chat transcript:

- [`docs/decisions/`](docs/decisions/README.md): one numbered record per decision, in [MADR](https://adr.github.io/madr/) format.
- [`docs/kb/`](docs/kb/README.md): facts that are not decisions, such as how VS Code and the tools actually behave, gotchas and their workarounds, root causes of bugs, and notes on the change-tracking domain.
- This file: the short rules most tasks need, each linking to the record or note that explains it.

Maintain it as part of every task:

1. **Read before you change.** Find the decisions and notes that cover the code or config you are about to touch. Follow an accepted decision, or write a new one that supersedes it; do not quietly work around it.
2. **Record each decision** where you chose between real alternatives: a dependency, an architecture or data-model choice, a convention, a supported-version policy, a trade-off you accepted. Copy [`adr-template.md`](docs/decisions/adr-template.md) to the next free number and add it to the index. Do not rewrite an accepted record: write a new one, and set the old one's status to `superseded by NNNN`.
3. **Record each fact** you learned that the code does not show: an API that behaves differently from what its docs suggest, a tool default that caused a problem, the root cause of a bug. Add or update a note in `docs/kb/`. Fix a note that turns out wrong, and delete one that no longer applies.
4. **Update this file** when a rule applies to most tasks. Keep it short and link the reason.
5. **Commit knowledge with the change** that produced it, in the same pull request.

Record what was verified, not plans or guesses. Never record secrets, credentials, personal data, logs or transcripts.

## Layout

- `src/extension.ts`: activation. Connects the logic to the VS Code API and stays thin.
- Other `src/*.ts` files: logic. They do not import `vscode`, so unit tests can load them in plain Node.
- `src/test/unit/`: Mocha unit tests, run in plain Node (config `.mocharc.json`).
- `src/test/ui/`: ExTester E2E tests in a real VS Code (config `extester.config.json`, `.mocharc-ui.json`).

## Commands

Use the Node version in `.nvmrc`, then `npm ci`.

| Command           | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `npm run compile` | Type-check and build into `out/`                            |
| `npm run lint`    | Type-aware Oxlint; warnings fail                            |
| `npm run format`  | Format with oxfmt (`format:check` only checks)              |
| `npm test`        | Unit tests                                                  |
| `npm run ui-test` | E2E tests; on headless Linux, `xvfb-run -a npm run ui-test` |

Before you finish, run `npm run format:check && npm run lint && npm run compile && npm test`, and `npm run ui-test` when the change affects what VS Code shows or runs.

## Rules

- Keep logic out of modules that import `vscode`; test it with unit tests. ([0001](docs/decisions/0001-build-and-unit-test-toolchain.md))
- E2E tests install the extension into `.vscode-test/extensions`. Never let ExTester use the default extensions folder. ([0002](docs/decisions/0002-e2e-tests-with-extester.md))
- `@types/vscode` must not be newer than `engines.vscode`, and `@types/node` follows the Node version of VS Code's extension host, not `.nvmrc`. ([0004](docs/decisions/0004-supported-vscode-and-node-versions.md))
- After changing anything in `.github/workflows/`, run `gh actions-lock` and commit `actions.lock` with it. ([0005](docs/decisions/0005-ci-on-linux-with-locked-actions.md))
- A new dependency with an install script shows up in `npm install-scripts ls`. Approve or deny it, and record why. ([0006](docs/decisions/0006-deny-unneeded-dependency-install-scripts.md))
- In a command handler, do not await a notification that has no buttons. ([0007](docs/decisions/0007-do-not-await-notifications-in-commands.md))
