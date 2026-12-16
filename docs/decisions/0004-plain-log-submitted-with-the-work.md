# 0004. A plain, hash-chained log submitted with the work

- Status: accepted
- Date: 2026-12-16

## Context

The recording has to reach the teacher. The students are mostly minors working on their own laptops, often offline, and the school has no server for this.

## Options

- A plain log file in the assignment folder, submitted with the code.
- A log in the folder encrypted to the teacher's public key, as AssessME does.
- Events uploaded live to a school server.

## Decision

A plain-text log in the assignment folder that the student can read. Entries are only appended, and each one carries the hash of the previous entry. The student submits it with the code, however the course collects work.

## Consequences

- Works offline and needs no backend or accounts.
- Students can see exactly what was recorded about them. That serves their GDPR right of access and makes the recording easier to accept.
- The hash chain exposes casual edits, but a student who reads the source can forge a whole valid log. The documentation and the teacher's report must call it a deterrent, not proof ([prior-art.md](../kb/prior-art.md)). Encryption would not change this, because anyone with the teacher's public key can write a valid encrypted log.
- A missing or deleted log is itself visible to the teacher.
- The extension must not record changes to its own log, and the log grows with every edit, so its format has to stay compact.
