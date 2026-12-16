# How VS Code reports edits to extensions

Checked against VS Code 1.151.0 (tag `1.151.0`, commit `b0a88f1`). Source paths are in `microsoft/vscode` at that commit. **Observed** means a probe extension saw it at runtime in stable 1.151.0 on Linux (December 2026). Everything else was read in source and not run.

## Stable API

- `workspace.onDidChangeTextDocument` gives `contentChanges` (`range`, `rangeOffset`, `rangeLength`, `text`) and `reason`. `reason` is only `Undo` (1) or `Redo` (2); for everything else it is `undefined`. Stable code therefore cannot tell typing from a paste, an AI completion, an agent edit or another extension's edit.
- One event per text-model edit, with no throttling (`src/vs/workbench/api/browser/mainThreadDocuments.ts:99-119`):
  - A typed character is one change whose `text` has length 1. Auto-closing brackets and auto-indent on Enter put extra characters into the same change (`()`, `\n    `).
  - Multi-cursor typing is one event with one change per cursor.
  - A paste is one event with the whole pasted text (observed).
- The event also fires with `contentChanges: []` when the dirty state or the encoding changes (observed after the first edit and after a save). Skip those.
- Documents over 50 MB are not synced to extensions, so they produce no events.

## The `textDocumentChangeReason` proposal

`src/vscode-dts/vscode.proposed.textDocumentChangeReason.d.ts` adds `detailedReason: { source: string; metadata }` to the event.

- The d.ts comment gives example sources `'inline-completion'`, `'chat-edit'` and `'extension'`. VS Code never sends those values; the real ones are in the table below.
- The sources and metadata keys are internal (`src/vs/editor/common/textModelEditSource.ts`) and have changed often. Proposals no longer carry a version number (removed in PR #321391), so a change arrives without warning.
- Added in PR #252430 (June 2025) and shipped since 1.102; the d.ts has not changed since. The finalization issue #284258 is open, on the Backlog milestone, with no comments.
- Only the first reason of an event reaches extensions (`mainThreadDocuments.ts:113`). Events with several reasons do happen; the reported cases are undo and redo (issue #321636).

### Who gets it

- The extension must declare `"enabledApiProposals": ["textDocumentChangeReason"]` in `package.json`.
- VS Code grants it in these cases (`src/vs/workbench/services/extensions/common/extensionsProposedApi.ts:35-38, 86-121`):
  - The extension is on the product.json allowlist. Stable 1.151.0 lists only `GitHub.copilot-chat` for this proposal (read in the shipped product.json).
  - VS Code runs with `--enable-proposed-api <publisher.name>`. This works on stable builds too (observed with a VSIX installed normally).
  - `~/.vscode/argv.json` contains `"enable-proposed-api": ["<publisher.name>"]`. This is the persistent form of the flag (observed).
  - The extension runs in extension development mode on Insiders (source only).
  - VS Code runs with a bare `--enable-proposed-api`, which enables every proposal for every extension, or runs from source (source only).
- Otherwise the extension still activates. The event has no `detailedReason` key, so `'detailedReason' in e` is `false`. VS Code logs `Extension '<id> CANNOT USE these API proposals 'textDocumentChangeReason'` (observed, quoted as printed).
- `vsce package` does not check proposals. `vsce publish` refuses unless given `--allow-proposed-apis textDocumentChangeReason` (`microsoft/vscode-vsce` `src/publish.ts:365-377`, commit `032c66e`). The VS Code docs say extensions that use proposed APIs should not be published to the Marketplace (`microsoft/vscode-docs` `api/advanced-topics/using-proposed-api.md`).
- The Marketplace does not enforce that. On 2026-12-16 its public gallery API served third-party extensions that declare proposals and are not on the allowlist, for example `MermaidChart.vscode-mermaid-chart` 2.8.4 (`scmProviderOptions`) and `darkmusic.fossil-scm` 1.0.10 (`timeline`).
- `ovsx publish` (1.5.0) packages with vsce's `createVSIX` and runs no proposal check. Open VSX serves such extensions too, for example `jeanp413.open-remote-ssh` 0.6.2 (`resolvers`, read from its published manifest).

### What each edit is labeled

| Edit                                                                                | `source`                        | Notable metadata                                                                         | Evidence                          |
| ----------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------- |
| Keyboard typing, which runs the `type` command                                      | `cursor`                        | `kind: 'type'`, `detailedSource: 'keyboard'`                                             | observed (via the `type` command) |
| Paste (`editor.action.clipboardPasteAction`)                                        | `cursor`                        | `kind: 'paste'`, `detailedSource: 'keyboard'`                                            | observed                          |
| `paste` command called by an extension with `{ text }`                              | `cursor`                        | same as a real paste                                                                     | observed                          |
| Backspace, Delete, Tab                                                              | `cursor`                        | `kind: 'executeCommands'`, `detailedSource` = command id                                 | source                            |
| IME composition                                                                     | `cursor`                        | `kind: 'compositionType'` / `'compositionEnd'`                                           | source                            |
| Cut                                                                                 | `cursor`                        | `kind: 'cut'`                                                                            | source                            |
| Inline completion accepted (Tab)                                                    | `inlineCompletionAccept`        | `$nes: false`, `$extensionId`, `$extensionVersion`, `$$requestUuid`, `$$languageId`      | observed                          |
| Inline completion partly accepted (word or line)                                    | `inlineCompletionPartialAccept` | `type: 'word' \| 'line'`, same ids                                                       | source                            |
| Next edit suggestion (NES) accepted                                                 | `inlineCompletionAccept`        | `$nes: true`; Copilot's has `$extensionId: 'github.copilot-chat'`                        | source                            |
| IntelliSense item accepted                                                          | `suggest`                       | `$extensionId` of the provider; its additional edits arrive as separate `unknown` events | source                            |
| Copilot Chat edits in ask, edit and agent modes                                     | `Chat.applyEdits`               | `$extensionId`, `$modelId`, `$$mode`, session and request ids                            | source                            |
| Inline chat (Ctrl+I)                                                                | `inlineChat.applyEdits`         | `$extensionId`, `$modelId`                                                               | source                            |
| "Apply in Editor" on a chat code block                                              | `Chat.applyEdits`               | `$$mode: 'applyCodeBlock'`; no extension or model id                                     | source                            |
| Chat "Insert at Cursor"                                                             | `unknown`                       | nothing that marks it as AI                                                              | source                            |
| Chat undo or reject                                                                 | `Chat.undoEdits`, `Chat.reset`  | the change replaces the whole document                                                   | source                            |
| `TextEditor.insertSnippet`, snippets                                                | `snippet`                       | none                                                                                     | observed                          |
| Paste through a non-default paste provider, drag and drop                           | `snippet`                       | none (issue #350188; PR #350189 would relabel them)                                      | source                            |
| `TextEditor.edit` from any extension                                                | `unknown`                       | `name: 'MainThreadTextEditor'`, no extension id                                          | observed                          |
| `workspace.applyEdit` from any extension                                            | `unknown`                       | no `name` for the active editor, else `name: 'pushEditOperation'`; no extension id       | observed (active editor)          |
| Code action, quick fix                                                              | `codeAction`                    | `$kind`, `$extensionId`                                                                  | source                            |
| Rename symbol                                                                       | `rename`                        | `$$$oldName`, `$$$newName`                                                               | source                            |
| Format document, on type or on save                                                 | `unknown`                       | `name: 'formatEditsCommand'`                                                             | source                            |
| Undo, redo                                                                          | `applyEdits`                    | stable `reason` is `Undo` / `Redo`                                                       | observed (undo)                   |
| End-of-line change                                                                  | `eolChange`                     | the change replaces the whole document                                                   | source                            |
| File rewritten on disk while open with no unsaved changes                           | `reloadFromDisk`                | none; the change is a minimal diff and the document stays clean                          | observed                          |
| VS Code Agent Host sessions (Copilot CLI, Claude and Codex agents in the Chat view) | `reloadFromDisk`                | none; VS Code attributes them only in its own telemetry                                  | source                            |

Extension ids on `inlineCompletion*`, `suggest` and `codeAction` come from VS Code's own record of which extension registered the provider, so another extension cannot fake them. `$modelId` appears only on the two chat sources.

### Files changed on disk

- Open, no unsaved changes: VS Code reloads it and the extension gets a `reloadFromDisk` change (observed).
- Open, with unsaved changes: VS Code never reloads it (`src/vs/workbench/services/textfile/common/textFileEditorModelManager.ts:134-147`), and no event arrives (observed). Per the source, the disk content stays out of the document until the student saves over it or reverts. The exception is VS Code's own Agent Host, which merges its writes into such documents as `reloadFromDisk`.
- Closed: no change event. `workspace.createFileSystemWatcher` reports the create or change with only the URI (observed; some events arrived twice in the probe). The extension has to keep its own snapshots to see what changed.

## What the labels cannot tell

- A label names the code path, not who acted. An extension that calls the `type` or `paste` command produces exactly the labels of real typing and pasting (observed). So do OS-level autotypers and a student retyping AI output by hand.
- `reloadFromDisk` does not say which process wrote the file: an AI CLI, git, a formatter, a script and another editor all look the same.
- `unknown` and `snippet` carry no extension id (issue #291001 asks for one on `TextEditor.edit`), so edits from AI extensions that use `TextEditor.edit` or `workspace.applyEdit` look like any other extension's edits.
- The student owns the machine. VS Code, its `argv.json`, the extension and its data can all be changed. Labels are evidence, not proof.

## Built-in features that overlap

- **AI statistics** (`editor.aiStats.enabled`, experimental, 1.103 to 1.146): showed AI ÷ (AI + typed) characters per 5-minute window. Paste, snippets and external writes counted as neither. It was removed in 1.147 (PR #347842) because agent users saw 95–100 % nearly all the time. It was never exposed to extensions.
- **Edit telemetry** (`telemetry.editStats.*`) still tracks characters by source and how many survive later edits, but sends them only to Microsoft telemetry. Extensions cannot read it.
- **`git.addAICoAuthor`** (`off` | `chatAndAgent` | `all`, default `off`) adds `Co-authored-by: Copilot <copilot@github.com>` to commits that contain retained AI edits. The internal command `_aiEdits.hasAiContributions` returns one boolean to any extension that calls it. It counts only edits labeled as AI in this window, not `reloadFromDisk`, and being internal it can change without notice.
