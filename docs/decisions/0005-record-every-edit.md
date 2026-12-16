# 0005. Record every edit with its time

- Status: accepted
- Date: 2026-12-16

## Context

Pastes are easy to see, so a student can retype AI output by hand instead. A CS1 study found that most suspected students typed the suspicious code in linearly rather than pasting it ([prior-art.md](../kb/prior-art.md)). Spotting retyping needs the timing of each edit; periodic snapshots or diffs cannot show it.

## Options

- Every edit with a timestamp: enables replay and timing and linearity analysis.
- Periodic snapshots or diffs: less invasive, but blind to retyping and autotypers.

## Decision

Record every change to the assignment's files with its time, position, inserted text, removed length, and source label when granted ([0002](0002-edit-sources-from-stable-api-plus-proposal.md)).

## Consequences

- This is keystroke-level logging of the assignment files, so it must stay limited to them: nothing outside the assignment folder, no clipboard contents beyond what is pasted into those files, and no key identities beyond the text that lands in the file ([privacy-and-law.md](../kb/privacy-and-law.md)).
- The school should expect to do a data protection impact assessment before using it with minors.
- Timing is used only to ask how text arrived, never to identify who typed it.
