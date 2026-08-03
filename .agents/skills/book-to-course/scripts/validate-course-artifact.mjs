#!/usr/bin/env node

import fs from "node:fs";
import process from "node:process";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: node validate-course-artifact.mjs <artifact.json>");
  process.exit(2);
}

const errors = [];
const warnings = [];

const text = (value) => String(value ?? "").trim();
const list = (value) => (Array.isArray(value) ? value : []);
const refs = (value) => list(value?.sourceRefs ?? value?.source_refs);
const addError = (message) => errors.push(message);
const addWarning = (message) => warnings.push(message);

const requireText = (value, label) => {
  if (!text(value)) addError(`${label} is required`);
};

const checkUniqueIds = (items, label) => {
  const seen = new Set();
  items.forEach((item, index) => {
    const id = text(item?.id);
    if (!id) {
      addError(`${label}[${index}].id is required`);
      return;
    }
    if (seen.has(id)) addError(`${label} has duplicate id: ${id}`);
    seen.add(id);
  });
};

const hasSubstantiveContent = (section) => {
  if (text(section?.content) || text(section?.body)) return true;
  return list(section?.blocks).some((block) => {
    if (!block || typeof block !== "object") return false;
    return Boolean(
      text(block.text) ||
        text(block.body) ||
        text(block.content) ||
        list(block.items).some((item) => text(item)) ||
        text(block.description),
    );
  });
};

const forbiddenPatterns = [
  /这是无选项理解检查题/u,
  /而不是只复述术语/u,
  /AI\s*已隐身/iu,
  /Ask\s+AI/iu,
];

const browserStatuses = new Set([
  "captured",
  "partial",
  "blocked",
  "failed",
  "skipped_by_user",
]);
const browserStageStatuses = new Set(["captured", "blocked", "failed", "skipped"]);

const serializedHasBrowserSupplement = (value) => {
  const serialized = JSON.stringify(value ?? {}).toLowerCase();
  return serialized.includes("supplemental_synthesis") ||
    serialized.includes("browser_chatgpt_supplement");
};

const hasBrowserSourceRef = (value) => refs(value).some((sourceRef) => {
  const serialized = JSON.stringify(sourceRef ?? {}).toLowerCase();
  return serialized.includes("chatgpt_browser_supplement") ||
    serialized.includes("chatgpt-browser-supplement");
});

const validateBrowserCollaboration = (manifest) => {
  if (!manifest) {
    addWarning("browserCollaboration manifest is missing; default browser provenance cannot be audited");
    return;
  }

  if (typeof manifest.enabled !== "boolean") {
    addError("browserCollaboration.enabled must be boolean");
  }

  const status = text(manifest.status);
  if (!browserStatuses.has(status)) {
    addError(`browserCollaboration.status must be one of: ${[...browserStatuses].join(", ")}`);
  }

  const stages = list(manifest.stages);
  checkUniqueIds(stages, "browserCollaboration.stages");
  stages.forEach((stage, index) => {
    const stageLabel = `browserCollaboration.stages[${index}]`;
    const stageStatus = text(stage?.status);
    if (!browserStageStatuses.has(stageStatus)) {
      addError(`${stageLabel}.status must be one of: ${[...browserStageStatuses].join(", ")}`);
    }
  });

  if (status === "captured" || status === "partial") {
    requireText(manifest.threadUrl, "browserCollaboration.threadUrl");
    requireText(manifest.retrievedAt, "browserCollaboration.retrievedAt");
    if (!stages.length) addError("browserCollaboration.stages must not be empty when collaboration ran");
  }
  if (status === "captured" && stages.some((stage) => text(stage?.status) !== "captured")) {
    addError("captured browserCollaboration must have all stages captured");
  }
  if (status === "partial" && !stages.some((stage) => text(stage?.status) === "captured")) {
    addError("partial browserCollaboration must have at least one captured stage");
  }
};

let artifact;
try {
  artifact = JSON.parse(fs.readFileSync(filePath, "utf8"));
} catch (error) {
  console.error(`Cannot read or parse ${filePath}: ${error.message}`);
  process.exit(1);
}

const courses = artifact?.course
  ? [artifact.course]
  : list(artifact?.courses);
const quizzes = list(artifact?.quizzes);
const looseQuestions = list(artifact?.questions);
const questions = [
  ...quizzes.flatMap((quiz) => list(quiz?.questions)),
  ...looseQuestions,
];

if (!courses.length) addError("course or courses is required");
validateBrowserCollaboration(artifact?.browserCollaboration);

const sectionIds = new Set();
courses.forEach((course, courseIndex) => {
  const courseLabel = `course[${courseIndex}]`;
  ["id", "title", "domain", "description", "releaseId", "releaseVersion", "status"].forEach(
    (field) => requireText(course?.[field], `${courseLabel}.${field}`),
  );

  const chapters = list(course?.chapters);
  if (!chapters.length) addError(`${courseLabel}.chapters must not be empty`);
  checkUniqueIds(chapters, `${courseLabel}.chapters`);

  chapters.forEach((chapter, chapterIndex) => {
    const chapterLabel = `${courseLabel}.chapters[${chapterIndex}]`;
    requireText(chapter?.title, `${chapterLabel}.title`);
    const sections = list(chapter?.sections);
    if (!sections.length) addError(`${chapterLabel}.sections must not be empty`);
    checkUniqueIds(sections, `${chapterLabel}.sections`);

    sections.forEach((section, sectionIndex) => {
      const sectionLabel = `${chapterLabel}.sections[${sectionIndex}]`;
      const sectionId = text(section?.id);
      if (sectionId) sectionIds.add(sectionId);
      requireText(section?.title, `${sectionLabel}.title`);
      if (!hasSubstantiveContent(section)) {
        addError(`${sectionLabel} must contain substantive teaching content`);
      }
      if (!refs(section).length) {
        addError(`${sectionLabel} must contain sourceRefs`);
      }
      if (serializedHasBrowserSupplement(section) && !hasBrowserSourceRef(section)) {
        addError(`${sectionLabel} contains browser supplement content without a matching browser sourceRef`);
      }
      const blocks = list(section?.blocks);
      if (blocks.length === 0 && !text(section?.content) && !text(section?.body)) {
        addError(`${sectionLabel} must contain blocks or content`);
      }
    });
  });
});

checkUniqueIds(questions, "questions");

questions.forEach((question, questionIndex) => {
  const label = `questions[${questionIndex}]`;
  requireText(question?.id, `${label}.id`);
  requireText(question?.type, `${label}.type`);
  requireText(question?.prompt, `${label}.prompt`);

  if (!refs(question).length) addError(`${label} must contain sourceRefs`);
  if (serializedHasBrowserSupplement(question) && !hasBrowserSourceRef(question)) {
    addError(`${label} contains browser supplement content without a matching browser sourceRef`);
  }
  if (question?.manualReviewRequired !== true) {
    addWarning(`${label}.manualReviewRequired should be true before import`);
  }

  const type = text(question?.type).toLowerCase();
  const hasCorrectAnswer =
    list(question?.correct).length > 0 ||
    Number.isInteger(question?.correct) ||
    text(question?.correctAnswer);

  if (type === "reflection" || type === "scenario") {
    if (!hasCorrectAnswer && !list(question?.referencePoints).length) {
      addError(`${label} must contain referencePoints or a reference answer`);
    }
  } else {
    if (list(question?.options).length < 2) {
      addError(`${label}.options must contain at least two options`);
    }
    if (!hasCorrectAnswer) addError(`${label} must contain an answer`);
    requireText(question?.explanation, `${label}.explanation`);
  }

  const serialized = JSON.stringify(question);
  forbiddenPatterns.forEach((pattern) => {
    if (pattern.test(serialized)) addError(`${label} contains forbidden generic or AI-style copy`);
  });

  const linkedSection = text(question?.sectionId ?? question?.section_id);
  if (linkedSection && !sectionIds.has(linkedSection)) {
    addWarning(`${label} links to unknown section: ${linkedSection}`);
  }
});

if (errors.length) {
  console.error(`book-to-course artifact: FAIL (${errors.length} error(s))`);
  errors.forEach((error) => console.error(`- ${error}`));
  warnings.forEach((warning) => console.error(`WARN - ${warning}`));
  process.exit(1);
}

console.log(`book-to-course artifact: PASS (${courses.length} course(s), ${questions.length} question(s))`);
warnings.forEach((warning) => console.warn(`WARN - ${warning}`));
