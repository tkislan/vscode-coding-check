# VS Code API

- **Extension host Node.** Extensions run on the Node bundled with VS Code's Electron, not the system Node or `.nvmrc`. VS Code 1.148.0 bundles Node 24.22.1 (per the `.nvmrc` in its source) and 1.150.0 bundles 24.22.3. To check a VS Code build: `ELECTRON_RUN_AS_NODE=1 <vscode folder>/code -e 'console.log(process.versions.node)'`.
- **Notifications resolve on close.** `show*Message` resolves when the notification is closed, with the chosen item or `undefined`. When the toast hides after about 10 seconds, the notification moves to the notification center without closing, so the promise stays pending until the user clears it. Verified in VS Code 1.150.0.
- **Who waits on a command.** The extension host awaits a command handler's return value, and `runCommands` and `await vscode.commands.executeCommand(...)` wait for it. The Command Palette and plain keybindings do not. See [0007](../decisions/0007-do-not-await-notifications-in-commands.md).
- **Thenables.** Most APIs return `Thenable`, which has no `.catch`; handle a rejection with `.then(undefined, handler)`. Oxlint's `no-floating-promises` skips Thenables unless `checkThenables` is set, as it is here.
