import { makeId, now } from "../ui/common.js";
import { validateEffectiveContent } from "./content-management.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

function draftChapters(chapters) {
  return (Array.isArray(chapters) ? chapters : []).map((chapter) => ({
    ...clone(chapter),
    status: "draft",
    sections: (Array.isArray(chapter.sections) ? chapter.sections : []).map((section) => ({ ...clone(section), status: "draft" }))
  }));
}

function draftSummary(value, validation) {
  const declared = value?.artifactSummary || {};
  return {
    chapters: validation.counts.chapters,
    learningUnits: validation.counts.learningUnits,
    contentBlocks: validation.counts.contentBlocks,
    quizzes: validation.counts.quizzes,
    missing: [...validation.missing],
    concepts: Number(declared.concepts) || 0,
    glossary: Number(declared.glossary) || 0,
    explanations: Number(declared.explanations) || 0,
    examples: Number(declared.examples) || 0,
    keypoints: Number(declared.keypoints) || 0,
    misconceptions: Number(declared.misconceptions) || 0
  };
}

export function createCourseDraft(attempt, generatedArtifacts, timestamp = now()) {
  const source = generatedArtifacts || attempt || {};
  const validation = validateEffectiveContent(source);
  if (!validation.allowed) return { draft: null, blockers: validation.blockers };
  const sourceRefs = clone(source.sourceRefs || source.chapters?.flatMap((chapter) => chapter.sections || []).flatMap((section) => section.sourceRefs || []) || []);
  if (!sourceRefs.length) return { draft: null, blockers: ["缺少来源引用"] };
  const draft = {
    id: makeId("draft"),
    sourceId: attempt?.sourceId || source.sourceId || null,
    attemptId: attempt?.id || attempt?.attemptId || null,
    revision: 1,
    status: "review",
    title: source.title || String(attempt?.sourceTitle || "未命名课程").replace(/^《|》$/g, ""),
    description: source.description || "由课程来源生成，等待人工检查。",
    chapters: draftChapters(source.chapters),
    quizzes: clone(source.quizzes || []),
    artifactSummary: draftSummary(source, validation),
    sourceRefs,
    reviewNote: "",
    createdAt: timestamp,
    updatedAt: timestamp,
    approvedAt: null
  };
  return { draft, blockers: [] };
}

function applyDraftPatch(draft, patch = {}) {
  const next = clone(draft);
  for (const key of ["title", "description", "reviewNote"]) {
    if (patch[key] !== undefined) next[key] = String(patch[key]);
  }
  if (patch.chapters !== undefined) next.chapters = draftChapters(patch.chapters);
  if (patch.quizzes !== undefined) next.quizzes = clone(patch.quizzes);
  if (patch.sourceRefs !== undefined) next.sourceRefs = clone(patch.sourceRefs);
  return next;
}

export function updateCourseDraft(draft, patch = {}, timestamp = now()) {
  if (!draft) return null;
  if (draft.status === "approved") return reopenDraftAfterEdit(draft, patch, timestamp);
  const next = applyDraftPatch(draft, patch);
  return {
    ...next,
    status: "review",
    revision: Number(draft.revision || 1) + 1,
    updatedAt: timestamp,
    approvedAt: null
  };
}

export function validateCourseDraft(draft) {
  const blockers = [];
  if (!draft) blockers.push("找不到课程草稿");
  if (draft && !String(draft.title || "").trim()) blockers.push("缺少课程标题");
  if (draft && !String(draft.description || "").trim()) blockers.push("缺少课程简介");
  const content = validateEffectiveContent(draft);
  blockers.push(...content.blockers);
  if (!Array.isArray(draft?.sourceRefs) || !draft.sourceRefs.some((sourceRef) => String(sourceRef || "").trim())) blockers.push("缺少来源引用");
  return { allowed: blockers.length === 0, blockers: Array.from(new Set(blockers)), content };
}

export function approveCourseDraft(draft, reviewNote = "", timestamp = now()) {
  const check = validateCourseDraft(draft);
  if (!check.allowed || draft.status !== "review") return { draft, blockers: check.blockers.length ? check.blockers : ["草稿当前不能批准"] };
  return {
    draft: { ...clone(draft), status: "approved", reviewNote: String(reviewNote || draft.reviewNote || "审核已批准。"), approvedAt: timestamp, updatedAt: timestamp },
    blockers: []
  };
}

export function reopenDraftAfterEdit(draft, patch = {}, timestamp = now()) {
  const next = applyDraftPatch(draft, patch);
  return {
    ...next,
    id: makeId("draft"),
    status: "review",
    revision: Number(draft.revision || 1) + 1,
    updatedAt: timestamp,
    approvedAt: null
  };
}

export function toPublishCandidate(draft, timestamp = now()) {
  const check = validateCourseDraft(draft);
  if (!check.allowed || draft.status !== "approved") return { candidate: null, blockers: check.blockers.length ? check.blockers : ["草稿尚未批准"] };
  return {
    candidate: {
      ...clone(draft),
      courseId: draft.courseId || `generated-${draft.sourceId || draft.id}`,
      releaseId: draft.releaseId || `release-${draft.id}`,
      releaseVersion: draft.releaseVersion || "v1.0",
      draftRevision: draft.revision,
      publishPreparedAt: timestamp
    },
    blockers: []
  };
}
