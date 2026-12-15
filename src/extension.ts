import * as vscode from "vscode";
import { greeting } from "./greeting";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("codingCheck.helloWorld", () => {
      // Not awaited: it resolves only when the user closes the notification, which would block callers such as runCommands.
      vscode.window
        .showInformationMessage(greeting("Coding Check"))
        .then(undefined, (error: unknown) => console.error(error));
    }),
  );
}
