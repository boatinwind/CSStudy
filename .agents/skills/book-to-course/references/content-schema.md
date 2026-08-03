# CyberStudy content schema

## Project locations

Use these files as implementation references, not as places to copy large source texts:

- `app/data.js`: normalized seed course and quiz shape.
- `app/cisa-generated.js`: CISA raw-to-normalized mapping and source-reference normalization.
- `app/pi-course.js`: pi-book course and question import boundary.
- `docs/learning-platform-v1/05-content-pipeline-prd.md`: processing, review, release, and provenance requirements.

## Artifact envelope

The portable artifact should be JSON with a `course` object and a `quizzes` array. A batch may instead use `courses` plus `quizzes`, but each course must still validate independently.

When the default browser collaboration is attempted, include the optional root-level
`browserCollaboration` manifest. It records execution state, not course content:

```json
{
  "browserCollaboration": {
    "enabled": true,
    "status": "captured",
    "threadUrl": "https://chatgpt.com/c/...",
    "retrievedAt": "2026-08-03T00:00:00Z",
    "stages": [{ "id": "source-map", "status": "captured" }]
  }
}
```

Allowed statuses are `captured`, `partial`, `blocked`, `failed`, and
`skipped_by_user`. A captured or partial manifest must retain the stages that
actually returned usable responses.

```json
{
  "course": {
    "id": "cisa-audit-foundation",
    "title": "课程标题",
    "domain": "信息系统审计",
    "description": "面向学习者的短摘要",
    "releaseId": "source-release-id",
    "releaseVersion": "v1",
    "status": "draft",
    "chapters": []
  },
  "quizzes": []
}
```

Required course fields: stable `id`, non-empty `title`, `domain`, `description`, `releaseId`, `releaseVersion`, `status`, and ordered `chapters`.

Required chapter fields: stable `id`, `title`, and ordered `sections`. Keep `status`
when the artifact crosses the project's publication/import boundary.

Required section fields: stable `id`, `title`, non-empty `blocks`, and `sourceRefs`
(or raw `source_refs` at an import boundary). Keep `status` and `quizId` when the
section crosses the project's publication boundary or has a check.

## Blocks

Use a block to express one teaching job. Supported project types include:

| Type | Use for |
| --- | --- |
| `paragraph` | concise explanation or transition |
| `definition` | precise concept meaning |
| `mechanism` | causal or operational reasoning |
| `keypoints` | short, actionable takeaways in `items` |
| `example` | concrete scenario or application |
| `comparison` | contrast between choices or boundaries |
| `boundary` | conditions, trade-offs, or non-applicability |
| `misconception` | a likely wrong interpretation and correction |

Every section must contain substantive prose or items. Do not satisfy completeness with a title-only block or a generic “continue reading” sentence.

## Questions

Represent a question as part of a quiz object or as a normalized question list:

```json
{
  "id": "course-section-q01",
  "courseId": "course-id",
  "sectionId": "section-id",
  "type": "single",
  "prompt": "原创建构题干",
  "options": ["选项 A", "选项 B", "选项 C", "选项 D"],
  "correct": [0],
  "correctAnswer": "",
  "explanation": "为什么该判断成立，以及其他选择错在哪里",
  "referencePoints": [],
  "sourceRefs": [],
  "manualReviewRequired": true
}
```

Use `single`, `multiple`, `trueFalse`, `scenario`, or `reflection`. Choice questions need enough options and an unambiguous answer. Reflection questions need a reference answer or non-empty `referencePoints`; they are not scored as an empty choice question.

## Source references

Normalize raw `source_refs` to `sourceRefs`. A reference should include as many verified fields as the source supports:

```json
{
  "sourceId": "BOOK-CH02",
  "sourceUrl": "https://example.invalid/ch02",
  "chapterTitle": "章节标题",
  "heading": "原文小节标题",
  "pageAnchor": "stable-anchor",
  "verification": "book_page_verified",
  "sourceVersion": "edition-or-retrieval-version"
}
```

Never invent page numbers or verification labels. Mark supplemental web material separately from book-derived material and retain the retrieval date and URL.
