# Privacy and law

Rules that apply to recording how secondary-school students in the EU write their assignments. Researched in December 2026 from the legal texts and regulators' guidance cited below. This is background for product decisions, not legal advice: the school deploying the extension is the controller and makes the legal assessment.

## GDPR

- **Lawful basis.** A public school processes this data as a task in the public interest (Art. 6(1)(e)). Legitimate interest is not available to public authorities performing their tasks (Art. 6(1), last subparagraph). Consent is unlikely to be valid where there is a clear imbalance of power, in particular with a public authority (Recital 43), and a student told to install the extension for a graded assignment is in that position.
- **Children.** Children "merit specific protection" because they may be less aware of the risks (Recital 38). Information for them must be in clear and plain language they can understand (Art. 12(1)).
- **Data protection impact assessment.** Systematic monitoring and vulnerable data subjects, children included, are each a criterion in the regulators' DPIA guidelines (WP248 rev.01). Processing that meets two criteria usually needs a DPIA, and recording every edit of minors meets both, so the school should expect to do one.
- **Keystroke logging is seen as disproportionate.** Regulators' guidance on employee monitoring (WP29 Opinion 2/2017; CNIL) calls logging keystrokes and mouse movements disproportionate, partly because a keylogger cannot separate work from private data. Students are not employees, but the same reasoning applies. What makes recording defensible is limiting it to the assignment's own files and keeping nothing else.
- **Biometric data.** Typing rhythm used to identify who is typing is biometric data (Art. 4(14)), a special category under Art. 9. The Commission's draft AI Act guidelines also list keystrokes as behavioural biometrics. Using edit timing to ask "was this typed or inserted?" is a different purpose from "is this the same person?", and the second should not be built.
- **Profiling and automated decisions.** Evaluating a person's behaviour or reliability is profiling (Art. 4(4)). Decisions with legal or similarly significant effects need meaningful human involvement (Art. 22), and Recital 71 says such automated measures "should not concern a child".
- **Access.** Students can ask for a copy of their data (Art. 15). A log that the student can read meets this by design.

## EU AI Act

- **High-risk education uses** (Annex III, point 3): (b) systems that evaluate learning outcomes, and (d) systems that monitor and detect prohibited behaviour of students during tests.
- **Take-home assignments are likely outside point 3(d).** The Commission's draft guidelines on high-risk classification (May 2026, still a draft in December 2026) say "tests" means a summative assessment in a controlled situation such as a supervised exam. "Checking homework, essays, or other assignments for plagiarism or improper collaboration" after submission falls outside this use case (paragraph 235). Supervised exams, on site or remote, are inside, and keystroke analysis is named among the technologies.
- **Fixed rules are probably not an "AI system".** The Commission's guidelines on the AI-system definition (C(2025) 5053) exclude basic data processing, descriptive statistics and classical heuristics. They count logic- and knowledge-based approaches, including expert systems, as AI techniques. So human-set thresholds with a replay are probably outside the Act, a trained classifier or an LLM review step is inside, and a large rule engine that infers a verdict is in between.
- **Already banned**: inferring emotions of people in education institutions (Art. 5(1)(f), in force since 2 February 2025). Do not infer stress, frustration or confidence from typing.
- **Dates**: Regulation (EU) 2026/1744 moved the obligations for Annex III high-risk systems to 2 December 2027.

## Lessons from AI detectors in education

- Vanderbilt (2023), Waterloo (2025) and Curtin (2026) switched off Turnitin's AI-writing detector. Vanderbilt and Waterloo called it unreliable and biased against non-native English writers. Vanderbilt estimated that a 1 % false-positive rate on its 75,000 papers a year would mean about 750 papers wrongly flagged.
- Studies of process-recording tools in courses recommend being explicit about what is recorded, letting students see their own data, and treating a flag as "the start of a conversation, not as proof" (Tran et al., <https://arxiv.org/html/2611.39077>; Provenance's design documents).
- Assistive technology (screen readers, voice input) produces unusual editing patterns and needs a way to be marked as such (Provenance design documents).

## Outside the EU

Not the current setting. In the US the logs would be education records under FERPA (34 CFR 99.3), which parents may inspect, or the student once 18 or in higher education, and California's CCPA lists "keystroke patterns or rhythms" as biometric information.

## Sources

- GDPR: <https://gdpr-info.eu/art-6-gdpr/>, <https://gdpr-info.eu/recitals/no-43/>, <https://gdpr-info.eu/recitals/no-38/>, <https://gdpr-info.eu/art-4-gdpr/>, <https://gdpr-info.eu/recitals/no-71/>
- WP248 rev.01 (DPIA): <https://ec.europa.eu/newsroom/article29/items/611236>; WP29 Opinion 2/2017: <https://ec.europa.eu/newsroom/article29/items/610169>; CNIL: <https://www.cnil.fr/fr/controle-de-lactivite-des-personnes-employees>
- AI Act Annex III: <https://artificialintelligenceact.eu/annex/3/>; Art. 5: <https://artificialintelligenceact.eu/article/5/>; Art. 6: <https://artificialintelligenceact.eu/article/6/>
- Draft high-risk guidelines: <https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems>
- Regulation (EU) 2026/1744: <https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng>
- Vanderbilt: <https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/>; Waterloo: <https://uwaterloo.ca/associate-vice-president-academic/discontinuing-use-ai-detection-functionality-turnitin>; Curtin: <https://www.curtin.edu.au/news/oasis-news/update-on-turnitin-ai-detection-tool/>
