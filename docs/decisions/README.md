# Decisions

Each file records one decision in [MADR 4.0.0](https://adr.github.io/madr/) format: the problem, the options considered, the choice and its consequences. To add one, copy [`adr-template.md`](adr-template.md) to the next free number, `NNNN-short-title.md`, and add it below. An accepted record is not rewritten: a new record supersedes it, and the old one's status becomes `superseded by NNNN`.

| Record                                                                                                                | Status   |
| --------------------------------------------------------------------------------------------------------------------- | -------- |
| [0000 Keep decisions and project knowledge in the repository](0000-keep-decisions-and-knowledge-in-the-repository.md) | accepted |
| [0001 Build and unit-test toolchain](0001-build-and-unit-test-toolchain.md)                                           | accepted |
| [0002 E2E tests with ExTester](0002-e2e-tests-with-extester.md)                                                       | accepted |
| [0003 Lint and format with Oxlint and oxfmt](0003-lint-and-format-with-oxc.md)                                        | accepted |
| [0004 Supported VS Code and Node versions](0004-supported-vscode-and-node-versions.md)                                | accepted |
| [0005 CI on Linux with locked actions](0005-ci-on-linux-with-locked-actions.md)                                       | accepted |
| [0006 Deny unneeded dependency install scripts](0006-deny-unneeded-dependency-install-scripts.md)                     | accepted |
| [0007 Do not await notifications in command handlers](0007-do-not-await-notifications-in-commands.md)                 | accepted |
