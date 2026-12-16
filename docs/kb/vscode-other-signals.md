# Other VS Code signals and limits

Signals beyond document change events, and the limits on any extension that records a student's work. Checked against VS Code 1.151.0 like [vscode-edit-events.md](vscode-edit-events.md); **observed** means seen at runtime by the probe extension, everything else was read in source or the official docs.

## Pastes

- `languages.registerDocumentPasteEditProvider` (stable since 1.97) is called on every paste into a matching text editor. It receives the full clipboard `DataTransfer`, including `text/plain` and, when the source app supplied it, `text/html`. A provider that returns no edits leaves the paste unchanged (observed).
- `prepareDocumentPaste` runs when the student copies from a VS Code editor and can tag the clipboard. A later paste with the tag came from VS Code in the same window; one without it came from elsewhere, such as a browser or another window.
- Gaps: the user setting `editor.pasteAs.enabled: false` turns off paste providers (the setting is readable, so the change can be logged). Drag and drop needs a separate drop provider. Tools that "type" the clipboard as keystrokes are not pastes.
- Overriding the `paste` command does not work: with default settings VS Code pastes without running it.

## Cursor movement, focus, saves

- `onDidChangeTextEditorSelection` has `kind`: `Keyboard`, `Mouse`, `Command` or `undefined`. Observed: the `type` command (which keyboard typing runs) and the `paste` command give `Keyboard`; `editor.action.clipboardPasteAction`, snippets, `TextEditor.edit`, `workspace.applyEdit` and an accepted inline completion give `undefined`.
- `window.state.focused` turns `false` when the student switches to another app or another VS Code window; which app is not available. `window.state.active` turns `false` after about a minute without keyboard or mouse input in VS Code.
- `onWillSaveTextDocument` gives `TextDocumentSaveReason` (`Manual`, `AfterDelay`, `FocusOut`), which separates auto-save from a manual save.
- Run and debug activity: `tasks.onDidStartTaskProcess`, `debug.onDidStartDebugSession`.

## Files changed outside VS Code

- `workspace.createFileSystemWatcher` reports create, change and delete by any process, including for files that are not open, but gives only the URI (create and change observed). Recursive watchers honour the user-editable `files.watcherExclude`.
- `workspace.onDidCreateFiles`, `onDidDeleteFiles` and `onDidRenameFiles` fire only for operations done through VS Code, not for writes by other processes.

## Notebooks

- Typing in a notebook cell arrives through `onDidChangeTextDocument`; the cell's document has the URI scheme `vscode-notebook-cell`.
- `workspace.onDidChangeNotebookDocument` reports added and removed cells (for example cells inserted by an AI) and execution summaries.

## Terminal

- Shell integration events `window.onDidStartTerminalShellExecution` and `onDidEndTerminalShellExecution` (stable) give the command line, working directory, exit code and an output stream. They work in bash, zsh, fish and PowerShell (and Git Bash), not cmd, and the student can turn them off with `terminal.integrated.shellIntegration.enabled`.
- `Terminal.state.shell` is set to `claude`, `codex`, `commandcode`, `copilot` or `gemini` when VS Code recognizes one of those agent CLIs running in the terminal (`src/vs/platform/terminal/common/terminal.ts:159-170`). `window.onDidChangeTerminalState` fires when it changes (`src/vs/workbench/api/common/extHostTerminalService.ts:814-818`). The API docs list only shells, so this can change in any release. Aider is not recognized.
- Terminals outside VS Code are invisible.

## AI tools and settings

- `vscode.extensions.all` and `extensions.onDidChange` list the enabled extensions in the same extension host and whether each is active. Disabled extensions, and extensions running in another extension host, are not listed (`src/vs/workbench/api/common/extHost.api.impl.ts:633-638`). Copilot is built into VS Code (id `GitHub.copilot-chat`).
- Settings are readable and `workspace.onDidChangeConfiguration` reports changes: `chat.disableAIFeatures` (turns off Copilot's built-in AI, not other AI extensions or CLIs), `github.copilot.enable`, `github.copilot.nextEditSuggestions.enabled`, `chat.agent.enabled`.
- An extension cannot read Copilot's or any other chat conversation through the API; only the resulting edits are visible.
- On a student's own laptop nothing can turn AI off for good: `chat.disableAIFeatures` has no admin policy and the student can change it. Admin policies exist for managed machines (for example `ChatApprovedAccountOrganizations`, `extensions.allowed`), but `extensions.allowed` cannot block the built-in Copilot.

## Where the extension runs

- In a remote window (SSH, WSL, Dev Containers, Codespaces) a workspace extension runs on the remote side and receives the same events; its storage is there too. The clipboard is always read on the local machine.
- vscode.dev and github.dev run only web extensions, with no Node file system and no terminal.
- Forks (VSCodium, Cursor, Windsurf) install from Open VSX, not the Marketplace. `vscode.env.appName` and `vscode.version` name the editor and its version.

## Integrity limits

- Nothing keeps the extension installed or enabled. A student can uninstall or disable it, start VS Code with `--disable-extensions`, use another profile, or use another editor.
- Disabling takes effect at the next extension host restart. The extension cannot tell that from closing the window; on shutdown `deactivate` gets about 5 seconds.
- Events that happen while the extension host is not running are lost; the next session starts from the document as it is.
- Everything the extension stores (workspace files, `storageUri`, `globalStorageUri`, `workspaceState`, even `secrets`) can be read and changed by the student's account.
- There is no attestation: nothing proves to a teacher that the extension or VS Code was unmodified.
- Overriding the `type` command to capture keystrokes conflicts with Vim and Neovim extensions (`command 'type' already exists`), slows typing, and is passed by any extension that itself calls `type`.
