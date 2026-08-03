import { piQuizBank } from "./pi-course-quiz-bank.js";
import { piFullCourse } from "./pi-course-full.js";
import { piCourseAlignment } from "./pi-course-alignment.js";
import { piReflectionReferencePoints } from "./pi-course-reflections.js";

const quizTypeMap = {
  single_choice: { type: "single", label: "单项选择" },
  reflection: { type: "reflection", label: "自我判断" }
};

const fullChapters = Array.isArray(piFullCourse.chapters) ? piFullCourse.chapters : [];
const fullChapterById = new Map(fullChapters.map((chapter) => [chapter.id, chapter]));
const fullSections = fullChapters.flatMap((chapter) => chapter.sections || []);
const fullSectionById = new Map(fullSections.map((section) => [section.id, section]));
const alignmentByQuizSectionId = new Map((piCourseAlignment.alignments || [])
  .map((alignment) => [alignment.section_id, alignment]));
const generatedSectionById = new Map((piCourseAlignment.alignments || [])
  .filter((alignment) => alignment.generated_section)
  .map((alignment) => [alignment.section_id, alignment.generated_section]));
const supplementalSectionIdsByQuizSectionId = new Map((piCourseAlignment.alignments || [])
  .filter((alignment) => Array.isArray(alignment.supplemental_source_section_ids))
  .map((alignment) => [alignment.section_id, alignment.supplemental_source_section_ids]));
const chapterIds = fullChapters.map((chapter) => chapter.id)
  .sort((left, right) => Number(left.replace(/\D/g, "")) - Number(right.replace(/\D/g, "")));

const sourceSummary = (quiz) => (quiz.source_refs || [])
  .map((source) => source.heading || source.chapter_title || source.source_id)
  .filter(Boolean)
  .join("、");

const toQuestion = (quiz) => {
  const mappedType = quizTypeMap[quiz.type] || quizTypeMap.single_choice;
  const correct = mappedType.type === "reflection"
    ? []
    : Array.isArray(quiz.correct) ? quiz.correct : [quiz.correct];
  return {
    id: quiz.quiz_id,
    type: mappedType.type,
    typeLabel: mappedType.label,
    prompt: quiz.prompt,
    options: Array.isArray(quiz.options) ? quiz.options : [],
    correct,
    correctAnswer: quiz.correctAnswer || "",
    referencePoints: mappedType.type === "reflection"
      ? piReflectionReferencePoints[quiz.section_id] || []
      : [],
    explanation: quiz.explanation,
    misconception: "",
    reference: sourceSummary(quiz),
    sourceRefs: quiz.source_refs,
    manualReviewRequired: quiz.manual_review_required === true
  };
};

export const piBookQuizzes = piQuizBank.quizzes.map((quiz) => ({
  id: quiz.quiz_id,
  title: `${quiz.title.split("：")[0]} · 理解检查`,
  courseId: piQuizBank.course_id,
  version: "v0.1",
  questions: [toQuestion(quiz)]
}));

const contentBlockTypeMap = {
  code_or_architecture_example: "example"
};

const importContentBlock = (block, sourceSectionId) => ({
  id: block.id,
  type: contentBlockTypeMap[block.type] || block.type,
  title: block.title || "",
  body: block.content || "",
  sourceRefs: block.source_refs || [],
  origin: block.origin || "book_analysis",
  ...(sourceSectionId ? { sourceSectionId } : {})
});

const sectionForQuiz = (quiz) => {
  const alignment = alignmentByQuizSectionId.get(quiz.section_id);
  const exactSourceSectionId = alignment?.exact_source_section_id || quiz.section_id;
  const sourceSection = generatedSectionById.get(quiz.section_id)
    || fullSectionById.get(exactSourceSectionId)
    || fullSectionById.get(quiz.section_id);
  const supplementalSectionIds = supplementalSectionIdsByQuizSectionId.get(quiz.section_id) || [];
  const supplementalSections = supplementalSectionIds
    .map((sectionId) => fullSectionById.get(sectionId))
    .filter(Boolean);
  const importedBlocks = [
    ...(sourceSection?.content_blocks || []).map((block) => importContentBlock(block, sourceSection.id)),
    ...supplementalSections.flatMap((section) => (section.content_blocks || [])
      .map((block) => importContentBlock(block, section.id)))
  ];
  const allSourceRefs = [
    ...(sourceSection?.source_refs || []),
    ...supplementalSections.flatMap((section) => section.source_refs || [])
  ];
  const relatedTitles = [sourceSection?.title, ...supplementalSections.map((section) => section.title)]
    .filter(Boolean);
  return {
    id: quiz.section_id,
    title: sourceSection?.title || quiz.title.replace(/：理解检查$/, ""),
    status: "published",
    unitNumber: quiz.unit_number,
    lead: sourceSection?.learning_objective || `围绕“${quiz.title.replace(/：理解检查$/, "")}”形成架构判断，再用题目检查理解。`,
    prerequisites: sourceSection?.prerequisites || [],
    blocks: importedBlocks,
    aids: {
      clear: sourceSection?.learning_objective || "先说清楚系统为什么这样设计，再判断它在什么条件下成立。",
      example: importedBlocks.find((block) => block.type === "example")?.body || "正文内容来自 pi-book 全课程包。",
      why: "架构题的重点不是记住名词，而是能把设计选择和运行时后果连起来。"
    },
    relatedConcepts: relatedTitles.length > 0
      ? relatedTitles
      : [quiz.title.replace(/：理解检查$/, "")],
    sourceRefs: allSourceRefs.length > 0 ? allSourceRefs : quiz.source_refs,
    keyTakeaways: sourceSection?.key_takeaways || [],
    misconceptions: sourceSection?.misconceptions || [],
    editorialNotes: [
      sourceSection?.editorial_notes,
      ...supplementalSections.map((section) => section.editorial_notes)
    ].filter(Boolean).join(" "),
    reviewStatus: sourceSection?.review_status || "needs_review",
    contentImportStatus: sourceSection && importedBlocks.length > 0
      ? supplementalSections.length > 0 ? "imported_with_supplemental" : "imported"
      : "missing",
    contentAlignment: alignment?.alignment_type || "exact",
    contentAlignmentReason: alignment?.alignment_reason || "按 section_id 精确导入真实正文。",
    sourceSectionId: exactSourceSectionId,
    supplementalSourceSectionIds: supplementalSectionIds,
    quizId: quiz.quiz_id
  };
};

export const piBookCourse = {
  id: piQuizBank.course_id,
  title: piFullCourse.course?.title || piQuizBank.title,
  domain: "Coding Agent 架构",
  domainKey: "agent-architecture",
  description: "已接入 pi-book 33 章、73 个学习单元和 248 个原始正文块，并补齐 12 个对齐正文块；当前版本为实验导入版，保留人工复核提示。",
  status: "published",
  releaseId: piQuizBank.release_id,
  releaseVersion: "v0.1",
  sourceId: "pi-book-v0.1",
  sourceTitle: piQuizBank.title,
  sourceFileName: "https://zhanghandong.github.io/pi-book/",
  numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
  editorialStatus: "experimental_draft",
  publicationStatus: "published_with_review_notice",
  humanReviewRequired: piQuizBank.human_review_required,
  gate2: piQuizBank.gate_2,
  releaseCandidate: false,
  chapters: chapterIds.map((chapterId, index) => {
    const source = fullChapterById.get(chapterId);
    const chapterQuizzes = piQuizBank.quizzes.filter((quiz) => quiz.chapter_id === chapterId);
    return {
      id: chapterId,
      title: source?.title || `第 ${index + 1} 章`,
      status: "published",
      summary: `第 ${index + 1} 章包含 ${chapterQuizzes.length} 个连续学习单元和理解检查。`,
      sourceChapter: source?.title || chapterId,
      sections: chapterQuizzes.map(sectionForQuiz)
    };
  })
};

export const piBookSeedJob = {
  id: "job-pi-course-v0-1",
  sourceId: "pi-book-v0.1",
  sourceTitle: piQuizBank.title,
  fileName: "pi-course-quiz-bank-v0.1.json",
  status: "published",
  stage: "33 章题库实验版本已接入",
  progress: 100,
  courseId: piQuizBank.course_id,
  releaseVersion: "v0.1",
  note: "73 个连续学习单元、248 个原始正文块和 12 个对齐正文块已接入学习系统；内容仍标记为 experimental_draft，并保留 Gate 2 人工复核事项。",
  artifactSummary: {
    chapters: 33,
    concepts: 73,
    glossary: 0,
    explanations: 75,
    examples: 37,
    keypoints: 73,
    misconceptions: 37,
    quizzes: 73,
    contentBlocks: 260,
    boundSourceRefs: 260,
    missing: []
  },
  updatedAt: "2026-08-02T00:00:00.000Z"
};
