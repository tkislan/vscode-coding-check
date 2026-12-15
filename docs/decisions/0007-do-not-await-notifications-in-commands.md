---
status: accepted
date: 2026-12-15
---

# Do not await notifications in command handlers

## Context and Problem Statement

`vscode.window.show*Message` resolves only when the user closes the notification. The extension host waits for a command handler's result, and `runCommands` waits for each command in turn, so a handler that awaits a notification blocks such callers until the user closes it. The Command Palette and plain keybindings do not wait. See [VS Code API notes](../kb/vscode-api.md).

## Considered Options

- Await the notification
- Return the notification's Thenable from the handler
- Mark the call as ignored with `void`
- Call it without waiting, with a rejection handler

## Decision Outcome

Chosen option: "Call it without waiting, with a rejection handler", because it neither blocks callers nor fails lint, and unlike `void` it still sees a rejection. A returned Thenable still blocks, `Thenable` has no `.catch`, and a call with no handler fails `no-floating-promises`:

```ts
vscode.window
  .showInformationMessage(message)
  .then(undefined, (error: unknown) => console.error(error));
```

This applies to notifications without buttons. When the command needs the user's choice, await it.

### Consequences

- Good, because a command finishes when its work is done.
- Bad, because a rejection, which happens only while the extension host shuts down, goes to the log instead of an error dialog.
- Bad, because it logs with `console.error` until the extension has a log output channel.
