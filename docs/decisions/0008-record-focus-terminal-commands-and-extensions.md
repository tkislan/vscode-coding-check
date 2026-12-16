# 0008. Record focus, terminal commands and extensions

- Status: accepted
- Date: 2026-12-16

## Context

Edits alone miss much of how AI reaches the code. Claude Code, Codex, Gemini CLI and Aider run in a terminal and write to disk, so their edits look like any outside write ([ai-tools.md](../kb/ai-tools.md)). A student who copies from an AI chat in the browser leaves VS Code first. Which AI extensions are installed tells the teacher what could have produced an edit. The stable API reports window focus, commands run in the integrated terminal, recognized agent CLIs, and the enabled extensions ([vscode-other-signals.md](../kb/vscode-other-signals.md)).

## Options

- Edits only ([0005](0005-record-every-edit.md)).
- Edits plus window focus, terminal commands and the enabled extensions.
- All of that plus terminal output.

## Decision

While recording is on, the extension also records:

- when the VS Code window gains and loses focus, and when it turns idle and active again;
- each command run in an integrated terminal of the window: its command line, working directory, start and end time, and exit code, plus terminals opening and closing and the agent CLI VS Code recognizes in each;
- the enabled extensions, with id and version, when recording starts and whenever the list changes.

Terminal output is not recorded.

## Consequences

- Commands are recorded from every terminal in the window, not only those run in the assignment folder, because a `cd` elsewhere would otherwise hide them.
- Command lines can hold passwords, tokens or personal data, and an append-only log cannot drop a line without breaking its hash chain ([0004](0004-plain-log-submitted-with-the-work.md)). The setup instructions must warn students, and the school's impact assessment must cover it.
- Commands are not seen in `cmd`, in terminals outside VS Code, or when the student turns shell integration off. The recording notes the `terminal.integrated.shellIntegration.enabled` setting so that gap is visible.
- Focus shows that the student left VS Code, not which app they went to.
- Disabled extensions, and extensions in another extension host, are not listed.
