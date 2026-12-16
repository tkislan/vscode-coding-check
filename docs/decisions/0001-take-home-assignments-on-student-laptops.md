# 0001. Take-home assignments on students' own laptops

- Status: accepted
- Date: 2026-12-16

## Context

The extension is for teachers who need to know how much of a student's assignment was written by hand and how much came from AI: inline completions, chat or agent edits, code pasted from an AI chat, or files written by an AI tool outside the editor. The aim is to detect cheating. What can be enforced and which privacy rules apply depend on where students work and who they are.

## Options

- Take-home assignments on students' own laptops.
- School lab machines that an admin configures.
- Supervised exams.
- Cloud environments the teacher defines (Codespaces, dev containers).

## Decision

Take-home assignments on students' own laptops. The students are secondary-school students in the EU, so most are minors.

## Consequences

- Nothing can be enforced. Students control VS Code, its settings, the extension and its data, and the admin policies that can turn AI off apply only to managed machines ([vscode-other-signals.md](../kb/vscode-other-signals.md)). The extension gathers evidence; it cannot prevent anything.
- GDPR applies with the extra protection for children. The school, as controller, should expect to do a data protection impact assessment. The extension must keep recording to the assignment, let students read what was recorded, and leave decisions to people ([privacy-and-law.md](../kb/privacy-and-law.md)).
- Checking take-home work after submission is likely outside the EU AI Act's high-risk category for monitoring students during tests. Supporting supervised exams would need a new decision, because detection that uses machine learning during tests is a high-risk use, with obligations that apply from 2 December 2027.
