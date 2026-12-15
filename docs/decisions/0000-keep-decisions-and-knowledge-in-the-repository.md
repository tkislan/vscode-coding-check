---
status: accepted
date: 2026-12-15
---

# Keep decisions and project knowledge in the repository

## Context and Problem Statement

Agents and people working on this extension make decisions and learn facts the code does not show, such as tool defaults and how the VS Code API behaves. Kept in a chat transcript or an agent's private memory, that knowledge is lost to the next agent. Where, and in what format, should it live?

## Considered Options

- MADR records in `docs/decisions/` plus free-form notes in `docs/kb/`
- One custom tree, `docs/kb/`, holding both decisions and notes
- MADR records in `docs/adr/` plus free-form notes in `docs/kb/`

## Decision Outcome

Chosen option: "MADR records in `docs/decisions/` plus free-form notes in `docs/kb/`", because MADR is the widely used Markdown format for decision records and `docs/decisions/` is its default folder, so people and tools recognize it. Facts that are not decisions have no standard home, so they stay free-form in `docs/kb/`. `AGENTS.md` tells every agent to read both before a change and update them with it.

### Consequences

- Good, because the reason behind each rule in `AGENTS.md` is one link away.
- Bad, because the records help only while they are current, so keeping them current is part of every task.
