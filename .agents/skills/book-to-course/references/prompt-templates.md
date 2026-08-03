# Prompt architecture

Use a staged prompt chain. Pass only the source excerpts and references needed for the current stage; do not ask one model call to invent the entire course and question bank at once.

## 1. Source map

```text
You are building a source-grounded course for CyberStudy.
Source metadata: {source_manifest}
Source excerpt: {excerpt_with_anchor}
Target profile: {profile_id}

Extract the chapter/section hierarchy, learning objective, key claims, mechanisms,
examples, boundaries, and unresolved ambiguities. Return structured JSON. Do not
add claims not supported by the excerpt. Attach the supplied source anchor to every claim.
```

## 2. Section synthesis

```text
Using only the approved source map and cited excerpts, write one learner-facing
section. Include: why it matters, precise concept definitions, mechanism or data
flow, a concrete application/example, a trade-off or non-applicable boundary,
and 3-6 takeaways. Use plain Chinese unless another language is requested.

Return blocks compatible with content-schema.md. Keep source facts separate from
reviewed synthesis. Do not copy long source passages and do not add generic
meta-explanations about the question format.
```

## 3. Practice questions

```text
Create original practice questions for the supplied section and profile.
Test the learner's judgment or application of the source, not memorization of a
sentence. For each item return id, type, prompt, options, correct answer,
explanation, referencePoints when reflection, sourceRefs, and
manualReviewRequired=true.

Do not claim official status, reproduce known exam items, or use unsupported facts.
Every distractor must be plausible and wrong for a stated reason. Every reflection
question must include a reference answer or concrete answer points.
```

## 4. Editorial review

```text
Review this course section and question set against the source excerpts,
profile rules, and quality-gates.md. Report blocking issues by stable id:
unsupported claim, missing source reference, shallow explanation, ambiguous
answer, weak distractor, duplicate concept, missing reflection guidance,
copyright risk, or generic meta-copy. Suggest a minimal correction; do not
silently rewrite source facts.
```

## Prompt assembly rules

1. Insert source anchors and excerpts before asking for prose.
2. Keep profile alignment separate from source evidence.
3. Ask for JSON at extraction and validation boundaries; render learner prose only after the structure passes checks.
4. Preserve uncertainty as `pending_review` instead of filling it with plausible text.
5. Run the deterministic validator after the final assembly, not only after each model call.
