# Prior art: tools and research

Tools and studies about recording how students write code, to tell their own work from AI output. Researched in December 2026; install counts are from the Marketplace and Open VSX on 2026-12-15.

## Tools

### CodeWatcher (arXiv 2510.11536)

Basha et al., "CodeWatcher: IDE Telemetry Data Extraction Tool for Understanding Coding Interactions with LLMs" (<https://arxiv.org/abs/2510.11536>, October 2025). A VS Code extension (JavaScript) plus a FastAPI server and MongoDB.

- Logs eight event types: start, end, insertion, deletion, focus, unfocus, copy, paste. Each has a type, a millisecond timestamp, the text and the line. Insertions are logged only for pastes and suggestion accepts longer than 3 characters; single typed characters are filtered out.
- Classifies each line of the final code by fuzzy similarity to the logged insertions: at least 95 is "AI-generated", 80–94 "AI-modified", below 80 "user-written". The thresholds are not justified.
- The only evaluation is three developers doing easy tasks: 77 % precision, 41.5 % recall, with no ground truth described.
- The authors note that code pasted from a web page shows up as unfocus followed by an insertion, not as a paste.
- Retyping, autotypers and editing outside the IDE are not discussed. Any external paste counts as AI, and retyped AI code counts as the student's.
- Code and demo: <https://osf.io/j2kru/files/osfstorage> (not inspected).

### AssessME (SmoothSoft)

The closest product (<https://assessmevibe.com/>, student guide <https://smooth-soft.getoutline.com/s/assessme>). Five Marketplace extensions, publisher `smooth-soft`; AssessME Process has 477 installs. Not on Open VSX.

- **Process** (the successor of "AssessME FLOW"; proprietary since 1.1.0) records the following, per its README and privacy notice:
  - File diffs.
  - The millisecond time of every single-character insert and delete, but not which key.
  - Window focus.
  - Run and debug events.
  - Paste size and source (same file, another workspace file, another VS Code window, outside VS Code), detected with the paste API.
  - Installed extensions, matched against a list of 12 AI extension ids that misses Claude Code and Codex.
- The log lives in `.assessme/` in the workspace, encrypted with AES-256-GCM under a key wrapped to the instructor's RSA public key. The student starts and stops recording with a command.
- **Analyzer** gives each student an "authenticity score" out of 100. Its demo shows lines such as "64 % of final code pasted from outside VS Code" and "Code flow 97 % typed straight through, never revised".
- **AI Assistant** is a tutor with instructor-set levels from L1 (no AI) to L5 (full help) and a budget of credits ("ticks").

### Provenance (UC Berkeley)

The most useful open-source prior art: <https://github.com/ProvenanceTools/provenance> (Apache-2.0), Marketplace `itsgeagle.provenance-recorder` with 3,942 installs, used in CS 61A (<https://cs61a.org/fa26/articles/provenance/>).

- Records document changes, pastes, focus, selection, open, save and close, terminal commands with exit codes, the extension list (at start and every 5 minutes), git events, external file changes, a heartbeat every 30 seconds, and clock skew. It records only in folders that carry a signed manifest file.
- Detects pastes three ways:
  - Large inserts: one change of at least 30 characters, or at least 30 characters with a newline spread over several changes, which also catches agent "apply" edits.
  - A wrapped paste command.
  - A reconciler that logs a paste anomaly when the counts disagree.
- Detects edits made outside VS Code with a file watcher, its own record of each file's expected content, and a comparison of where one session ended with where the next started.
- Makes casual tampering visible with a hash chain, signed checkpoints, a session key bound to the manifest, and a check of the extension's own hash. Its design document says outright that a student who reads the source can forge a valid log: "a deterrent, not a cryptographic guarantee".
- Gives about 28 weighted flags, each linked to a replay, "for staff triage", and never a verdict. An "is this AI-generated?" classifier is an explicit non-goal, because process evidence holds up in an integrity hearing and "this code looks AI-written" does not.
- Lessons from its deployments (`docs/heuristics.md`):
  - A cross-student similarity flag fired on 94 % of student pairs and was removed.
  - Opening the starter code flagged every student until the check was changed to count net changes.
  - Students moving their own code around had to be downgraded to informational, because "flags that fire on normal work train graders to dismiss the flag class wholesale".
  - There is no typing-rhythm or autotyper check.

### Others

- **Provena** (research extension, CS1): labels code as typed, inserted by the IDE, pasted, or edited outside VS Code; measures characters per second and linearity (<https://arxiv.org/html/2611.39077>).
- **Nosi IDE** (research VS Code fork): distributes assignments as encrypted files that only it can open, and detects retyping from keystroke timing; proof of concept with 5 participants (<https://doi.org/10.1145/3774398.3811574>, abstract only).
- **Kritik** (Marketplace, 170 installs): labels edits as written by the student, generated by its own AI, AI-generated then revised, or pasted; it does not attribute other AI tools.
- **EditorWatch**, **Code Crawler**, **hulk**, **Kanolab Vanguard**: small open-source extensions that score typing variance, paste bursts or edit size. Vanguard also logs browser tab titles to spot ChatGPT, Claude and Gemini use, which is OS-level monitoring.
- **Platforms**: zyBooks (coding trail, playback, paste limits), Codio (playback, behaviour insights such as "low deletions ... could indicate transcription"), CodeHS (keystroke replay, paste flags). zyBooks says it does not make the determination itself.
- **ProgSnap2** (<https://github.com/CSSPLICE/progsnap2>) is the research interchange format for programming process data: an event table plus code snapshots. It has no tamper evidence.

## Research findings

- **Suspected students typed the code in rather than pasting it.** In a CS1 course, "most students inserted suspicious code manually in a very linear fashion (transcription), rather than by pasting it". The authors call this a possible attempt to circumvent detection. Active time separated suspected cases with PR-AUC 0.93 against instructor labels (Price et al., Koli Calling 2026, <https://doi.org/10.1145/3856208.3856225>, abstract only). The labels came from instructors reading the same histories, so the result is partly circular.
- **Students accept recording but fear misreading.** Of 73 CS1 students, 78 % trusted fair use and 51 % said it deterred them, but 50 % worried their natural habits would be misread (Tran et al., <https://arxiv.org/html/2611.39077>).
- **Editing order is weak evidence.** Jumping around in the code does not necessarily mean struggle (Rau et al., <https://arxiv.org/abs/2509.03668>), and by the same logic writing straight through does not prove copying.
- **The paste baseline is high.** Even before AI was allowed, 61 % of the characters CS1 students entered arrived in inserts longer than 2 characters, a count that includes accepted completions (Fowles et al., <https://arxiv.org/html/2605.21374>).
- **Keystroke dynamics work in matched conditions and fail outside them.** Studies of essays report 99 % for authentic vs transcribed (Crossley et al., EDM 2024) but 52–81 % when the conditions differ (Kundu et al., <https://arxiv.org/abs/2406.15335>).
- **Judging the final code alone is unreliable.** Detectors do not generalize across prompts and models (Pan et al., <https://arxiv.org/abs/2401.03676>; Suh et al., <https://arxiv.org/abs/2411.04299>). GPTZero flagged 52 of 114 human CS submissions (Orenstrakh et al., <https://arxiv.org/abs/2307.07411>). OpenAI withdrew its classifier at 26 % detection and 9 % false positives.
- **Public datasets exist.** CS1 keystroke data in ProgSnap2: 505 students and 5 million events from 2019 (<https://doi.org/10.7910/DVN/6BPCXN>), plus a 2021 set (<https://doi.org/10.7910/DVN/BVOF7S>).

## How students get around recording

- **Retyping AI output by hand.** The dominant method. Only timing, linearity and few corrections hint at it, and strong students produce the same signs.
- **Autotyper extensions** are common on the Marketplace: auto-type (12,142 installs), Typewriter (8,295), Typing Simulator (5,359), and smaller ones that add human-like rhythm and undo history, or type out an agent's output. One that calls the `type` command produces labels identical to the keyboard. One that uses `TextEditor.edit` shows up as `unknown`. Recording the installed extensions helps; a fixed list of ids does not stay current.
- **OS-level autotypers** (AutoHotkey, xdotool, "human typer" apps) send real key events. Only timing statistics remain, and the research found no independent benchmark of them.
- **Editing elsewhere** (another editor, an AI CLI, a second machine) shows up as external writes, or as retyping if the student copies it over by hand.
- **Not recording at all**: disabling the extension or skipping recording shows only as gaps, such as missing heartbeats or code that appears between sessions.
- **Forging the log**: any key on the student's machine is available to the student. Encrypting the log to the teacher's key keeps it confidential but proves nothing, because anyone with the public key can write a valid encrypted log.
