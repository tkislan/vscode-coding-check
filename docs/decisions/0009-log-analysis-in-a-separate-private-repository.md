# 0009. The teacher's analysis lives in a separate private repository

- Status: accepted
- Date: 2026-12-16

## Context

The teacher reads the submitted logs as a timeline, a replay and flags ([0003](0003-evidence-not-verdict.md)). That tool could ship inside this extension, live in this public repository, or live elsewhere.

## Options

- A teacher view inside the extension.
- A separate tool in this public repository.
- A separate tool in a separate, private repository.

## Decision

A separate tool in a separate, private repository. This repository builds the recorder and what the student sees of it.

## Consequences

- The log format is the contract between the two. It is documented in this repository, every log names its format version, and the analysis tool must keep reading older versions.
- The flag rules and their thresholds are not public, so students cannot read them. [0003](0003-evidence-not-verdict.md) still governs what the teacher is shown.
- Code, names and details from the private repository stay out of this one.
