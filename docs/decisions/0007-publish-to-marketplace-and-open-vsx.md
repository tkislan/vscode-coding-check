# 0007. Publish to the Marketplace and Open VSX

- Status: accepted
- Date: 2026-12-16

## Context

Detailed edit labels need `"enabledApiProposals": ["textDocumentChangeReason"]` in the published manifest ([0002](0002-edit-sources-from-stable-api-plus-proposal.md)). Microsoft's docs say extensions that use proposed APIs should not be published to the Marketplace, and `vsce publish` refuses them unless given `--allow-proposed-apis`. The Marketplace does not enforce this: it serves third-party extensions that declare proposals. Open VSX, where VSCodium, Cursor and Windsurf install from, has no such check ([vscode-edit-events.md](../kb/vscode-edit-events.md)).

## Options

- The Marketplace and Open VSX, one build that declares the proposal.
- A Marketplace build without the proposal: within Microsoft's guidance, but Marketplace users could never get labels, even with the `argv.json` key.
- A VSIX handed out by the teacher: no registry, but no automatic updates and a manual install on every laptop.

## Decision

The Marketplace and Open VSX, with one build that declares the proposal: `vsce publish --allow-proposed-apis textDocumentChangeReason` and `ovsx publish`.

## Consequences

- Students install and update the extension from the Extensions view.
- Publishing to the Marketplace goes against Microsoft's stated guidance. If Microsoft removes the listing, Open VSX and a VSIX still work, and the extension still records in stable mode without the labels.
- Extensions update automatically, so a student may switch versions mid-assignment. Each recording names the extension version, the editor (`vscode.env.appName`) and its version.
- Open VSX brings forks. The research so far covers VS Code only; how Cursor's and Windsurf's built-in AI edits reach extensions has not been checked. Which editors are supported is not decided yet.
