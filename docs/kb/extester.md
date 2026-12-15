# ExTester

Verified with `vscode-extension-tester` 8.32.0.

- **Downloads.** `extest setup-and-run` downloads VS Code and ChromeDriver into `test-resources` in the OS temp directory; `TEST_RESOURCES` overrides it. The first run needs network access.
- **VS Code version.** The CLI defaults to `latest`, the GitHub Action to `max`. `max` and `min` come from `supportedVersions` in ExTester's `package.json` (1.148.0 to 1.150.0 for 8.32.0). This repository pins `max` in `extester.config.json`.
- **Extensions folder.** With no `extensionsDir`, ExTester installs the test VSIX with `--force` into VS Code's default extensions folder (`~/.vscode/extensions`, the one desktop VS Code uses), leaves it installed and pinned, and launches the test VS Code on that folder, loading every extension installed there. `setup.extensionsDir` covers both the install and the launch for `setup-and-run` and for the Action. To remove a copy an older run left behind: `code --uninstall-extension tkislan.vscode-coding-check`.
- **Mocha config.** Without `run.mochaConfig`, ExTester loads the first `.mocharc.*` in the working directory, which here is the unit tests' config.
- **TypeScript tests.** ExTester runs `.ts` test files directly through tsx, so the UI tests need no separate build. tsx does not type-check them; `npm run compile` does.
- **Packaging.** ExTester packages the extension with vsce, which runs `vscode:prepublish` (`npm run compile`) and honors `.vscodeignore`. vsce leaves `**/.vscode-test/**` out by default.
- **Display.** On Linux without a display, run the tests under `xvfb-run -a`. VS Code also needs its runtime libraries (`libnss3`, `libgtk-3`, `libgbm1`, `libasound2` and others).
