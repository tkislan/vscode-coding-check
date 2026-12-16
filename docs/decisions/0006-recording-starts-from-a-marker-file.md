# 0006. Recording starts from a marker file

- Status: accepted
- Date: 2026-12-16

## Context

Recording has to start reliably in assignment folders and nowhere else. If students start it themselves, a forgotten start looks the same as a deliberate gap.

## Options

- A marker file in the teacher's starter folder starts recording automatically.
- The student runs a command to start recording, as AssessME does.

## Decision

A marker file in the assignment folder, written by the teacher, starts recording automatically, and only in that folder. A status-bar item shows whether recording is on and can be clicked. There is also an explicit command.

## Consequences

- Nothing is recorded in folders without the marker.
- The visible status-bar item tells students when they are being recorded.
- Not decided yet: the marker's file name and contents, what clicking the status-bar item does, and what the explicit command does.
