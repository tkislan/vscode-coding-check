# 0002. Edit sources: stable API always, detailed labels when granted

- Status: accepted
- Date: 2026-12-16

## Context

VS Code knows where each edit came from: typing, a paste, an inline completion with the providing extension's id, a Copilot chat or agent edit with the model id, or a file rewritten on disk. It gives this to extensions only through the proposed `textDocumentChangeReason` API. Stable VS Code grants that proposal to an installed extension only when it runs with `--enable-proposed-api` (for our id, or bare for every extension) or has the same key in `~/.vscode/argv.json`. Otherwise the extension silently gets no labels, and `vsce publish` refuses such an extension unless told to allow it ([vscode-edit-events.md](../kb/vscode-edit-events.md)).

## Options

- Stable API only: publishable and no setup, but an AI completion or agent edit looks like any other insert.
- Require the proposal: the best labels, but every student laptop needs the setting, and the proposal can change in any VS Code release.
- Both: record stable signals always, and add the labels when VS Code grants them.

## Decision

Both. The extension always records what the stable API gives: paste-provider events, the size and timing of every insert, file-watcher events, and the installed extensions. When the proposal is granted, it also records each edit's `detailedReason`. Each recording says which mode was active, detected with `'detailedReason' in event`.

## Consequences

- Students who want detailed labels add the `argv.json` key; the setup instructions must explain it. A student who skips it, or cheats, produces stable-mode recordings, and the report must show the mode.
- Labels are internal VS Code strings with no version. Code that reads them must accept unknown sources and missing metadata, and tests should pin the labels observed in a real VS Code.
- Labels name the code path, not the actor: an extension that calls the `type` command produces keyboard labels. They are evidence, not proof.
- How the extension is published is not decided yet: the Marketplace (with `--allow-proposed-apis`, acceptance not verified), Open VSX, or a VSIX handed out by the teacher.
