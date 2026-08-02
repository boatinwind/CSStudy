import { cisaGeneratedBatch25 } from "./cisa-generated-25.js";
import { cisaGeneratedBatch69 } from "./cisa-generated-69.js";
import { cisaGeneratedBatch1012 } from "./cisa-generated-1012.js";
import { cisaGeneratedBatch1316 } from "./cisa-generated-1316.js";

const generatedBatches = [
  cisaGeneratedBatch25,
  cisaGeneratedBatch69,
  cisaGeneratedBatch1012,
  cisaGeneratedBatch1316
];

const blockTypes = new Set(["definition", "example", "keypoints", "misconception", "mechanism", "comparison", "boundary"]);

function cleanTitle(title) {
  return String(title || "")
    .replace(/^\[(?:editorial\s+)?example\]\s*/i, "")
    .replace(/^(?:the\s+core\s+idea|an\s+example|key\s+points|common\s+misunderstanding)\s*[·:：-]?\s*/i, "")
    .trim();
}

function normalizeBlock(block) {
  const type = blockTypes.has(block.type) ? block.type : "paragraph";
  const body = String(block.content ?? block.body ?? "").trim();
  const normalized = {
    type,
    body,
    sourceRefs: Array.isArray(block.source_refs) ? [...block.source_refs] : [],
    origin: block.origin || "source_fact"
  };
  if (type !== "paragraph") normalized.title = cleanTitle(block.title);
  if (Array.isArray(block.items)) normalized.items = [...block.items];
  return normalized;
}

function optionIndex(answer, options) {
  if (typeof answer === "number" && Number.isInteger(answer)) return answer;
  if (typeof answer !== "string") return -1;
  const trimmed = answer.trim();
  const letterIndex = "ABCD".indexOf(trimmed.toUpperCase());
  if (letterIndex >= 0) return letterIndex;
  return options.findIndex((option) => option === trimmed);
}

function normalizeQuestion(question) {
  const options = Array.isArray(question.options) ? [...question.options] : [];
  const isReflection = options.length === 0;
  const rawType = String(question.type || "");
  const type = isReflection
    ? "reflection"
    : rawType === "multiple_choice"
      ? "multiple"
      : rawType === "true_false"
        ? "trueFalse"
        : rawType === "single_choice"
          ? "single"
          : rawType;
  const typeLabel = isReflection
    ? "自我判断"
    : type === "multiple"
      ? "多项选择"
      : type === "trueFalse"
        ? "判断题"
        : type === "scenario"
          ? "情境题"
          : "单项选择";
  const answerIndex = optionIndex(question.correct_answer, options);
  return {
    id: question.quiz_id,
    type,
    typeLabel,
    prompt: question.question,
    options,
    correct: answerIndex >= 0 ? [answerIndex] : [],
    correctAnswer: isReflection ? String(question.correct_answer || "") : "",
    explanation: question.explanation || "回到本段内容，检查这个判断与业务目标、风险和控制之间的关系。",
    misconception: question.misconception || "",
    reference: "",
    sourceRefs: Array.isArray(question.source_refs) ? [...question.source_refs] : []
  };
}

function chapterNumber(chapter) {
  const numeric = Number(chapter.number);
  if (Number.isInteger(numeric)) return numeric;
  const match = String(chapter.chapter_id || "").match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function chapterId(number) {
  return `cisa-chapter-${String(number).padStart(2, "0")}`;
}

function sectionId(number, index) {
  return `cisa-chapter-${String(number).padStart(2, "0")}-section-${String(index + 1).padStart(2, "0")}`;
}

function quizId(number, index) {
  return `quiz-cisa-chapter-${String(number).padStart(2, "0")}-section-${String(index + 1).padStart(2, "0")}`;
}

function normalizeChapter(chapter) {
  const number = chapterNumber(chapter);
  const rawSections = Array.isArray(chapter.sections) ? chapter.sections : [];
  const generatedSections = rawSections.map((section, index) => {
    const rawQuestions = Array.isArray(section.quizzes) ? [...section.quizzes] : [];
    const isLastSection = index === rawSections.length - 1;
    const questions = isLastSection && Array.isArray(chapter.comprehensive_quizzes)
      ? rawQuestions.concat(chapter.comprehensive_quizzes)
      : rawQuestions;
    return {
      id: sectionId(number, index),
      title: section.title,
      status: "published",
      lead: "",
      sourceRefs: rawSections[index].source_refs || [],
      blocks: (section.blocks || []).map(normalizeBlock),
      quizId: quizId(number, index),
      generatedQuestions: questions.map(normalizeQuestion)
    };
  });
  return {
    id: chapterId(number),
    number,
    title: chapter.title,
    status: "published",
    summary: chapter.chapter_summary || "围绕本章主题建立概念、判断和审计关注点。",
    sourceChapter: chapter.source_chapter || `Chapter ${number}`,
    sourceScope: chapter.source_scope || chapter.source_line_range || "",
    learningObjectives: Array.isArray(chapter.learning_objectives) ? [...chapter.learning_objectives] : [],
    sections: generatedSections,
    publicationStatus: "experimental_draft",
    humanReviewRequired: true,
    generationWarnings: [...(chapter.generation_warnings || [])],
    manualReviewItems: [...(chapter.manual_review_items || [])]
  };
}

export const cisaGeneratedChapters = generatedBatches
  .flatMap((batch) => batch.chapters || [])
  .map(normalizeChapter)
  .sort((a, b) => a.number - b.number);

export const cisaGeneratedQuizzes = cisaGeneratedChapters.flatMap((chapter) =>
  chapter.sections.map((section) => ({
    id: section.quizId,
    title: `${chapter.title} · 理解检查`,
    courseId: "cisa-audit-foundation",
    version: "v0.2",
    questions: section.generatedQuestions.map(({ generatedQuestions, ...question }) => question)
  }))
);

export const cisaGeneratedStats = {
  chapters: cisaGeneratedChapters.length,
  sections: cisaGeneratedChapters.reduce((sum, chapter) => sum + chapter.sections.length, 0),
  blocks: cisaGeneratedChapters.reduce((sum, chapter) => sum + chapter.sections.reduce((sectionSum, section) => sectionSum + section.blocks.length, 0), 0),
  quizzes: cisaGeneratedQuizzes.reduce((sum, quiz) => sum + quiz.questions.length, 0),
  reflectionQuestions: cisaGeneratedQuizzes.reduce((sum, quiz) => sum + quiz.questions.filter((question) => question.type === "reflection").length, 0),
  warnings: generatedBatches.flatMap((batch) => batch.generation_warnings || []),
  manualReviewItems: generatedBatches.flatMap((batch) => batch.manual_review_items || [])
};
