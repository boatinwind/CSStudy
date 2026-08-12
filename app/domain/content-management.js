import { findCourse } from "../store.js";
import { makeId, now } from "../ui/common.js";

export const CONTENT_LIFECYCLE_STATUSES = [
  "processing",
  "failed",
  "review",
  "approved",
  "published",
  "archived"
];

const clone = (value) => JSON.parse(JSON.stringify(value));

function timestampValue(value) {
  const time = Date.parse(value || "");
  return Number.isNaN(time) ? 0 : time;
}

function nonEmptyBlock(block) {
  if (!block || typeof block !== "object") return false;
  if (String(block.body || "").trim()) return true;
  return Array.isArray(block.items) && block.items.some((item) => String(item || "").trim());
}

function collectArtifactCounts(value) {
  const chapters = Array.isArray(value?.chapters) ? value.chapters : [];
  const sections = chapters.flatMap((chapter) => Array.isArray(chapter?.sections) ? chapter.sections : []);
  const blocks = sections.flatMap((section) => Array.isArray(section?.blocks) ? section.blocks : []);
  const declared = value?.artifactSummary || {};
  const chaptersCount = Number.isFinite(Number(declared.chapters)) && Number(declared.chapters) > 0 ? Number(declared.chapters) : chapters.length;
  const learningUnits = Number.isFinite(Number(declared.learningUnits)) && Number(declared.learningUnits) > 0 ? Number(declared.learningUnits) : sections.length;
  const contentBlocks = Number.isFinite(Number(declared.contentBlocks)) && Number(declared.contentBlocks) > 0 ? Number(declared.contentBlocks) : blocks.filter(nonEmptyBlock).length;
  const quizzes = Number.isFinite(Number(declared.quizzes)) && Number(declared.quizzes) > 0
    ? Number(declared.quizzes)
    : sections.filter((section) => section?.quizId || section?.quiz).length;
  return { chapters: chaptersCount, learningUnits, contentBlocks, quizzes };
}

export function validateEffectiveContent(value) {
  const chapters = Array.isArray(value?.chapters) ? value.chapters : [];
  const sections = chapters.flatMap((chapter) => Array.isArray(chapter?.sections) ? chapter.sections : []);
  const blocks = sections.flatMap((section) => Array.isArray(section?.blocks) ? section.blocks : []);
  const counts = collectArtifactCounts(value);
  const declaredMissing = Array.isArray(value?.artifactSummary?.missing) ? value.artifactSummary.missing : [];
  const blockers = [];
  if (!counts.chapters || !counts.learningUnits || !sections.length) blockers.push("缺少章节或学习单元");
  if (!counts.contentBlocks || !blocks.some(nonEmptyBlock)) blockers.push("缺少非空正文");
  if (!counts.quizzes) blockers.push("缺少理解检查");
  const missing = Array.from(new Set([...declaredMissing, ...blockers]));
  return { allowed: missing.length === 0, blockers: missing, missing, counts };
}

export function classifyContentState(record) {
  if (!record) return "no-source";
  if (record.status === "processing") return "processing-without-artifact";
  if (record.status === "failed" && record.errorCode === "no-effective-content") return "no-effective-content";
  if (record.status === "failed") return "failed";
  return "none";
}

function sortAttempts(attempts) {
  return [...attempts].sort((a, b) => {
    const updated = timestampValue(b?.updatedAt) - timestampValue(a?.updatedAt);
    if (updated) return updated;
    return String(b?.id || "").localeCompare(String(a?.id || ""));
  });
}

export function getCourseSourceRecords(state) {
  const grouped = new Map();
  for (const job of Array.isArray(state?.jobs) ? state.jobs : []) {
    if (!job?.id) continue;
    const sourceId = job.sourceId || job.id;
    const attempts = grouped.get(sourceId) || [];
    grouped.set(sourceId, [...attempts, job]);
  }
  return Array.from(grouped.entries())
    .map(([sourceId, sourceAttempts]) => {
      const attempts = sortAttempts(sourceAttempts);
      const current = attempts[0];
      return {
        ...clone(current),
        sourceId,
        attempts: attempts.map((attempt) => clone(attempt))
      };
    })
    .sort((a, b) => timestampValue(b.updatedAt) - timestampValue(a.updatedAt));
}

export function getLifecycleCapabilities(record, draft = null, release = null) {
  const capabilities = {
    canPreview: false,
    canAdjust: false,
    canApprove: false,
    canPublish: false,
    canOpenLibrary: false,
    canRetry: false
  };
  if (!record) return capabilities;
  if (record.status === "review") {
    const check = validateEffectiveContent(draft || record);
    return { ...capabilities, canPreview: Boolean(draft), canAdjust: Boolean(draft), canApprove: Boolean(draft && check.allowed) };
  }
  if (record.status === "approved") {
    return { ...capabilities, canPreview: true, canPublish: Boolean(draft && release?.status !== "published" && validateEffectiveContent(draft).allowed) };
  }
  if (record.status === "published") return { ...capabilities, canPreview: true, canOpenLibrary: true };
  if (record.status === "archived") return { ...capabilities, canPreview: true };
  if (record.status === "failed") return { ...capabilities, canRetry: true };
  return capabilities;
}

export function getPrimaryAction(viewModel) {
  const status = viewModel?.currentSource?.status;
  if (!status) return { action: "import-pdf", label: "导入 PDF" };
  if (status === "processing") return { action: "select-source", label: "查看生成状态" };
  if (status === "failed") return { action: "retry-job", label: "重新导入 PDF" };
  if (status === "review") return { action: "review-job", label: "预览并调整" };
  if (status === "approved") return { action: "publish-job", label: "发布版本" };
  if (status === "published") return { action: "open-library", label: "在内容库查看" };
  return { action: "select-source", label: "查看归档信息" };
}

export function createRetryAttempt(state, sourceId, fileMetadata, timestamp = now()) {
  const source = (state?.jobs || []).find((job) => job.sourceId === sourceId);
  const id = makeId("job");
  const attempt = {
    id,
    attemptId: id,
    previousAttemptId: source?.id || null,
    sourceId: sourceId || `source-${makeId("upload")}`,
    sourceTitle: source?.sourceTitle || `《${String(fileMetadata?.name || "未命名内容").replace(/\.pdf$/i, "")}》`,
    fileName: fileMetadata?.name || source?.fileName || "未命名.pdf",
    status: "processing",
    stage: "正在读取 PDF",
    progress: 8,
    courseId: null,
    draftId: null,
    releaseId: null,
    releaseVersion: "v1.0",
    error: null,
    errorCode: null,
    artifactSummary: { chapters: 0, learningUnits: 0, contentBlocks: 0, quizzes: 0, missing: [] },
    updatedAt: timestamp,
    createdAt: timestamp
  };
  return { state: { ...clone(state), jobs: [attempt, ...(state?.jobs || [])] }, attempt };
}

function findSelectedRecord(records, selectedSourceId) {
  if (!records.length) return null;
  return records.find((record) => record.sourceId === selectedSourceId || record.id === selectedSourceId) || records[0];
}

export function buildContentManagementViewModel(state, selectedSourceId = null) {
  const sourceRecords = getCourseSourceRecords(state);
  const currentSource = findSelectedRecord(sourceRecords, selectedSourceId);
  const currentDraft = currentSource
    ? (state?.drafts || []).find((draft) => draft.id === currentSource.draftId)
      || (state?.drafts || []).find((draft) => draft.attemptId === currentSource.id || draft.sourceId === currentSource.sourceId) || null
    : null;
  const currentCourse = currentSource?.courseId ? findCourse(currentSource.courseId, state) : null;
  const currentRelease = currentSource?.releaseId
    ? (state?.releases || []).find((release) => release.releaseId === currentSource.releaseId) || null
    : null;
  const emptyState = !currentSource ? "no-source" : classifyContentState(currentSource);
  const capabilities = getLifecycleCapabilities(currentSource, currentDraft, currentRelease);
  return {
    sourceRecords,
    selectedSourceId: currentSource?.sourceId || null,
    currentSource,
    currentDraft,
    currentRelease,
    currentCoursePreview: currentDraft || currentCourse,
    emptyState,
    capabilities,
    primaryAction: getPrimaryAction({ currentSource })
  };
}
