import assert from "node:assert/strict";
import { VSBrowser, Workbench } from "vscode-extension-tester";

describe("Coding Check: Hello World", () => {
  it("shows the greeting notification", async () => {
    const workbench = new Workbench();
    await workbench.executeCommand("Coding Check: Hello World");

    const message = await VSBrowser.instance.driver.wait(async () => {
      for (const notification of await workbench.getNotifications()) {
        const text = await notification.getMessage();
        if (text.startsWith("Hello")) {
          return text;
        }
      }
      return undefined;
    }, 10_000);

    assert.equal(message, "Hello, Coding Check!");
  });
});
