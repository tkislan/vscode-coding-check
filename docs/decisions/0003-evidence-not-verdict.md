# 0003. Show evidence, never a verdict

- Status: accepted
- Date: 2026-12-16

## Context

The teacher needs to decide whether a student cheated. A tool can either show how the code came about, or also give a score or a pass/fail result. Detectors that judge the final code have high false-positive rates, several universities switched off Turnitin's AI detector, and Berkeley's process recorder deliberately gives no verdict, while AssessME shows an "authenticity score" out of 100 ([prior-art.md](../kb/prior-art.md)).

## Options

- Evidence only: how the text arrived, a timeline and replay, and flags linked to the events behind them.
- Evidence plus a score or pass/fail result per student.

## Decision

Evidence only. For each file the teacher sees how its text arrived (typed, pasted, inserted by an AI tool, written from outside the editor, inserted by another extension, unknown), a timeline, a replay, and flags that each link to the events that raised them. There is no score, no pass/fail result, and no "AI-written" classification of the final code.

## Consequences

- Flags come from fixed rules that people set, and each threshold is checked on real coursework before it is turned on. Provenance had to retire a flag that fired on 94 % of student pairs.
- No machine-learning or LLM classifier without a new decision. It would make the extension an AI system under the EU AI Act, and a high-risk one if used during tests ([privacy-and-law.md](../kb/privacy-and-law.md)).
- The extension never infers emotions and never uses typing rhythm to identify who typed.
- Teacher-facing wording calls the output evidence to discuss with the student, not proof.
