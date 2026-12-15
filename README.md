# vscode-coding-check

VS Code extension.

## Development

Requires the Node.js version in `.nvmrc`.

```sh
npm ci
```

| Command           | What it does                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run compile` | Type-check and build into `out/`                                                                       |
| `npm run watch`   | Rebuild on change                                                                                      |
| `npm run lint`    | Lint with Oxlint (type-aware)                                                                          |
| `npm run format`  | Format with oxfmt (`format:check` only checks)                                                         |
| `npm test`        | Unit tests (Mocha, plain Node, `src/test/unit`)                                                        |
| `npm run ui-test` | E2E tests with [ExTester](https://redhat-developer.github.io/vscode-extension-tester/) (`src/test/ui`) |

Press <kbd>F5</kbd> in VS Code to launch the extension in an Extension Development Host.

### Unit tests

Unit tests run in plain Node without VS Code, so the code they cover must not import `vscode`. Keep logic in such modules (like `src/greeting.ts`) and keep `src/extension.ts` a thin layer that wires it to the VS Code API.

### E2E tests

`npm run ui-test` downloads VS Code and ChromeDriver into `test-resources` in the OS temp directory (override with `TEST_RESOURCES`), packages and installs the extension, then drives the real editor. Settings live in `extester.config.json`; Mocha options for these tests in `.mocharc-ui.json`.

On a headless Linux machine run it under a virtual display:

```sh
xvfb-run -a npm run ui-test
```

### CI

Actions used by `.github/workflows` are pinned in `.github/workflows/actions.lock`. After adding or bumping an action, regenerate it with [`gh actions-lock`](https://github.com/github/gh-actions-lock) (`gh extension install github/gh-actions-lock`) and commit both files.

## Project knowledge

Decisions are recorded in [`docs/decisions/`](docs/decisions/README.md) and other project knowledge in [`docs/kb/`](docs/kb/README.md). Instructions for coding agents are in [`AGENTS.md`](AGENTS.md).
