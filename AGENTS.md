# AGENTS.md

Coding Check (`vscode-coding-check`) is a VS Code extension for tracking and analyzing changes written to files in the workspace. It records how students write their assignments so teachers can see how much was typed by hand and how much came from AI tools or pastes. The teacher analyzes the logs with a separate tool in a private repository; this repository holds the recorder only. It is at the scaffold stage: the only command is the placeholder _Coding Check: Hello World_.

## Layout

- `src/extension.ts`: activation. Connects the logic to the VS Code API and stays thin.
- Other `src/*.ts` files: logic. They do not import `vscode`, so unit tests can load them in plain Node.
- `src/test/unit/`: Mocha unit tests, run in plain Node.
- `src/test/ui/`: ExTester E2E tests in a real VS Code.

## Commands

Use the Node version in `.nvmrc`, then `npm ci`. Before you finish, run:

```sh
npm run format:check && npm run lint && npm run compile && npm test
```

Also run `npm run ui-test` when the change affects what VS Code shows or runs; on headless Linux, `xvfb-run -a npm run ui-test`.

## Product knowledge

Keep what is known and decided about the product in this repository, so every agent and person works from the same picture:

- `docs/decisions/`: product decisions, one file each, named `NNNN-short-title.md`. Each states what had to be decided, the options considered, the choice and why, and its consequences. When a decision changes, add a new record and mark the old one superseded instead of rewriting it.
- `docs/kb/`: product knowledge that is not a decision, such as how VS Code reports file changes, findings about the change-tracking domain, and user-facing behavior and its edge cases.

Product decisions are about what the extension does for its users: which changes it tracks, what it analyzes and reports, how it stores data, and what it shows. Tooling and repository setup are not recorded here.

Read the relevant records before changing a behavior, and update them in the same pull request as the change. Record only what was decided or verified; never secrets, personal data or logs.
