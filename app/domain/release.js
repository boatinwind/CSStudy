import { findCourse, findSection } from "../store.js";
import { now } from "../ui/common.js";
import { approveCourseDraft, toPublishCandidate, validateCourseDraft } from "./course-draft.js";

const learnerHiddenStatuses = new Set(["draft", "processing", "review", "failed", "archived"]);

export function isLearnerVisible(item) {
  return Boolean(item && item.status === "published" && !learnerHiddenStatuses.has(item.status) && item.releaseId && item.releaseVersion);
}

export function resolveReleaseContext(courseId, sectionId, state, releaseId = null) {
  const course = findCourse(courseId, state);
  if (!isLearnerVisible(course)) return { course: null, chapter: null, section: null, error: "课程尚未发布或已经归档" };
  if (releaseId && course.releaseId !== releaseId) return { course: null, chapter: null, section: null, error: "内容版本已经变化" };
  const match = findSection(course, sectionId);
  if (!match || match.section.status !== "published") return { course: null, chapter: null, section: null, error: "小节尚未发布或已经归档" };
  return { course, chapter: match.chapter, section: match.section, releaseId: course.releaseId, releaseVersion: course.releaseVersion };
}

export function canApprove(job) {
  const blockers = [];
  if (!job) blockers.push("找不到处理任务");
  else {
    if (job.status !== "review") blockers.push("任务当前不在待审核状态");
    if ((job.artifactSummary?.missing || []).length) blockers.push("仍有缺失产物");
  }
  return { allowed: blockers.length === 0, blockers };
}

export function approveJob(job, reviewNote = "", timestamp = now()) {
  const check = canApprove(job);
  if (!check.allowed) return { job, blockers: check.blockers };
  return {
    job: {
      ...job,
      status: "approved",
      stage: "已批准，等待发布",
      note: "审核已批准，可以发布当前内容版本。",
      reviewNote: reviewNote || job.reviewNote || "审核已批准。",
      updatedAt: timestamp
    },
    blockers: []
  };
}

export function rejectJob(job, reviewNote = "请补充审核说明后重新检查。", timestamp = now()) {
  if (!job || !["review", "approved"].includes(job.status)) return { job, blockers: ["任务当前不能退回"] };
  return {
    job: {
      ...job,
      status: "review",
      stage: "已退回，等待修改",
      note: "内容已退回，请补充审核意见后重新检查。",
      reviewNote,
      updatedAt: timestamp
    },
    blockers: []
  };
}

export function canPublish(candidate) {
  const blockers = [];
  if (!candidate) blockers.push("缺少发布候选");
  else {
    if (candidate.status !== "approved") blockers.push("内容尚未批准");
    if (!candidate.releaseVersion) blockers.push("缺少内容版本");
    if ((candidate.artifactSummary?.missing || []).length) blockers.push("仍有缺失产物");
  }
  return { allowed: blockers.length === 0, blockers };
}

export function publishRelease(candidate, publisher = "learner-1", timestamp = now()) {
  const check = canPublish(candidate);
  if (!check.allowed) return { release: null, blockers: check.blockers };
  const releaseId = candidate.releaseId || `release-${candidate.id}`;
  return {
    release: {
      ...candidate,
      releaseId,
      status: "published",
      publisher,
      publishedAt: timestamp,
      updatedAt: timestamp
    },
    blockers: []
  };
}

export function archiveRelease(release, timestamp = now()) {
  if (!release || release.status !== "published") return { release, blockers: ["只有已发布版本可以归档"] };
  return { release: { ...release, status: "archived", archivedAt: timestamp, updatedAt: timestamp }, blockers: [] };
}

export function canApproveDraft(draft) {
  const blockers = [];
  if (!draft) blockers.push("找不到课程草稿");
  else if (draft.status !== "review") blockers.push("草稿当前不在待审核状态");
  const check = validateCourseDraft(draft);
  blockers.push(...check.blockers);
  return { allowed: blockers.length === 0, blockers: Array.from(new Set(blockers)) };
}

export function approveDraft(draft, reviewNote = "", timestamp = now()) {
  const check = canApproveDraft(draft);
  if (!check.allowed) return { draft, blockers: check.blockers };
  return approveCourseDraft(draft, reviewNote, timestamp);
}

export function canPublishDraft(draft) {
  const blockers = [];
  if (!draft) blockers.push("缺少发布候选");
  else if (draft.status !== "approved") blockers.push("内容尚未批准");
  const check = validateCourseDraft(draft);
  blockers.push(...check.blockers);
  return { allowed: blockers.length === 0, blockers: Array.from(new Set(blockers)) };
}

export function publishDraft(draft, publisher = "admin", timestamp = now()) {
  const check = canPublishDraft(draft);
  if (!check.allowed) return { release: null, blockers: check.blockers };
  const candidate = toPublishCandidate(draft, timestamp).candidate;
  const release = {
    ...candidate,
    status: "published",
    publisher,
    publishedAt: timestamp,
    updatedAt: timestamp
  };
  return { release, blockers: [] };
}
