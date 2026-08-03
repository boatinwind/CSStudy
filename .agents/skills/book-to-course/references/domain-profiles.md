# Domain profiles

Use a profile to constrain a general book-to-course run. Profiles describe how to teach and review a domain; they do not contain copyrighted books or real exam items.

## Common profile contract

Before generation, record:

- `profileId` and target exam family.
- Official blueprint or exam-content-outline URL, version, and retrieval date.
- Permitted source set and whether web supplementation is allowed.
- Learner level, language, target unit size, question mix, and review owner.
- Required labels: generated practice, source-derived, supplemental synthesis, or pending review.

If the official blueprint version cannot be verified, do not claim current domain weights. Use the source's own structure and mark the exam alignment as pending.

## PMP profile

Use PMP-specific instructions when the source is a project-management book or the user requests PMP preparation:

- Verify the current PMI exam-content outline before assigning domain coverage or weights.
- Prefer situational decisions, trade-offs, stakeholder communication, delivery choices, risk responses, governance, and evidence-based project judgment over terminology recall.
- Separate source teaching from PMI alignment. A book concept may support a PMP skill without being an official PMI definition.
- Make distractors plausible by changing the timing, ownership, sequence, or risk response—not by using obviously absurd options.
- Label every item as original practice content and require review for alignment and answer defensibility.

## CISA profile

Use CISA-specific instructions when the source is an information-systems-audit or control book:

- Verify the current ISACA exam-content outline before assigning domain coverage or weights.
- Teach audit purpose, risk, control design, evidence, independence, governance, operations, protection, resilience, and follow-up as connected judgment loops when the source supports them.
- Make scenarios distinguish audit evidence, management responsibility, control objective, test procedure, finding severity, and remediation sequencing.
- Do not turn source summaries into claims that they are official ISACA questions or definitions unless the source is an official public source and the claim is directly verified.
- Require a rationale that explains why the best audit action is best under the stated facts.

## Shared question rules

- Use the profile to choose emphasis, not to manufacture unsupported content.
- Prefer one decision under explicit conditions over multi-topic trivia.
- Add `sourceRefs` to the concept being tested and explain the reasoning in `explanation`.
- For reflection questions, provide answer points covering the problem, mechanism, trade-off, and boundary when the prompt asks for them.
