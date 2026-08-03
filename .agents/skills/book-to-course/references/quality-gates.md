# Quality gates

Treat a failed blocking gate as a stop before import or publication.

## G0: source and rights

- Source manifest has title, version/edition, source ID, retrieval date, and permitted access.
- Public repository does not contain the original PDF or long verbatim excerpts.
- Web supplements have URL, retrieval date, and a separate supplemental label.
- Default browser collaboration has a `browserCollaboration` manifest. Its status and completed stages are explicit; a blocked or failed run is never described as captured.
- Browser-derived material is labeled `supplemental_synthesis` and does not replace primary source evidence.

## G1: structure and coverage

- Course, chapter, section, block, quiz, and question IDs are stable and unique within their scope.
- Chapter and section ordering is explicit.
- Every published section has substantive blocks and at least one source reference.
- Imported/supplemental alignment decisions are recorded rather than silently dropping source sections.

## G2: teaching completeness

For each learner-facing section, verify:

- objective or “why it matters” is understandable;
- core concept is defined in plain language;
- mechanism, reasoning, or data flow is explained;
- an example, application, comparison, or boundary is present;
- takeaways are actionable and not merely repeated headings;
- no generic internal labels or generation commentary is visible.

## G3: question quality

- Prompt tests a decision, mechanism, or application supported by the section.
- Choice options are complete, plausible, and have one defensible answer or an explicitly multi-select rubric.
- Explanation addresses the governing reason and relevant distractors.
- Reflection items have a reference judgment or answer points.
- Every item has source references and `manualReviewRequired: true` until approved.
- No item claims to be an official or leaked exam question.

## G4: release readiness

- `validate-course-artifact.mjs` passes.
- Human reviewer has checked source fidelity, answer defensibility, profile alignment, and copyright/credentialing risk.
- The output is versioned and can be traced back to the source manifest.
- Import and project acceptance checks pass before release; review and publish remain separate states.

## Required rejection patterns

Reject or send back for revision when the artifact contains:

- empty or title-only sections;
- fabricated citations, pages, dates, or official status;
- generic text such as “这是无选项理解检查题” or “而不是只复述术语”;
- duplicated questions with only nouns changed;
- a reflection question without reference guidance;
- a confident answer where the source evidence is incomplete or contradictory.
