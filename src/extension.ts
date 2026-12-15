import * as vscode from "vscode";
import { greeting } from "./greeting";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("codingCheck.helloWorld", async () => {
      await vscode.window.showInformationMessage(greeting("Coding Check"));
    }),
  );
}
