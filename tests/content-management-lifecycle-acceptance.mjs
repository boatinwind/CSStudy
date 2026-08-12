import assert from "node:assert/strict";
import {
  buildContentManagementViewModel,
  classifyContentState,
  createRetryAttempt,
  getLifecycleCapabilities,
  getCourseSourceRecords,
  validateEffectiveContent
} from "../app/domain/content-management.js";
import {
  completeProcessingAttempt,
  createProcessingJob,
  failProcessingAttempt,
  getJobMissingArtifacts
} from "../app/domain/jobs.js";
import {
  approveCourseDraft,
  createCourseDraft,
  updateCourseDraft,
  validateCourseDraft
} from "../app/domain/course-draft.js";
import {
  canApproveDraft,
  canPublishDraft,
  publishDraft
} from "../app/domain/release.js";
import { createStore, STORAGE_KEY } from "../app/store.js";

const timestamp = "2026-08-05T00:00:00.000Z";
const effectiveCourse = {
  title: "测试课程",
  description: "测试课程说明",
  chapters: [{
    id: "chapter-1",
    title: "第一章",
    status: "draft",
    sections: [{
      id: "section-1",
      title: "第一节",
      status: "draft",
      lead: "从问题进入概念。",
      sourceRefs: ["SRC-1"],
      blocks: [{ type: "paragraph", body: "这是一段非空正文。" }],
      quizId: "quiz-1"
    }]
  }]
};

const emptyCourse = {
  title: "空课程",
  chapters: [{ id: "empty-chapter", title: "空章节", sections: [] }]
};

const processing = createProcessingJob(
  { name: "test.pdf", type: "application/pdf", size: 10 },
  { id: "job-processing", sourceId: "source-test", updatedAt: timestamp },
  timestamp
);
assert.equal(processing.status, "processing");
assert.equal(classifyContentState(processing), "processing-without-artifact");
assert.equal(getLifecycleCapabilities(processing).canPublish, false);
assert.deepEqual(validateEffectiveContent(emptyCourse).allowed, false);

const reviewJob = completeProcessingAttempt(processing, effectiveCourse, timestamp);
assert.equal(reviewJob.status, "review");
assert.equal(reviewJob.error, null);
assert.equal(reviewJob.artifactSummary.chapters, 1);
assert.equal(classifyContentState(reviewJob), "none");

const draftResult = createCourseDraft(reviewJob, effectiveCourse, timestamp);
assert.equal(draftResult.blockers.length, 0);
assert.equal(draftResult.draft.status, "review");
assert.equal(validateCourseDraft(draftResult.draft).allowed, true);
assert.equal(canApproveDraft(draftResult.draft).allowed, true);

const updatedDraft = updateCourseDraft(draftResult.draft, { title: "调整后的测试课程" }, timestamp);
assert.equal(updatedDraft.revision, 2);
assert.equal(updatedDraft.status, "review");
assert.equal(updatedDraft.title, "调整后的测试课程");
assert.equal(draftResult.draft.title, "测试课程");

const adjustedQuizDraft = updateCourseDraft(updatedDraft, {
  quizzes: [{ id: "quiz-1", title: "调整后的理解检查", questions: [{ id: "question-1", type: "reflection", prompt: "调整后的问题？", referenceAnswer: "调整后的参考判断。" }] }]
}, timestamp);
assert.equal(adjustedQuizDraft.revision, 3);
assert.equal(adjustedQuizDraft.quizzes[0].questions[0].prompt, "调整后的问题？");
assert.equal(validateCourseDraft(adjustedQuizDraft).allowed, true);

const approvedResult = approveCourseDraft(adjustedQuizDraft, "结构和来源已检查。", timestamp);
assert.equal(approvedResult.blockers.length, 0);
assert.equal(approvedResult.draft.status, "approved");
assert.equal(canPublishDraft(approvedResult.draft).allowed, true);

const publishedResult = publishDraft(approvedResult.draft, "admin", timestamp);
assert.equal(publishedResult.blockers.length, 0);
assert.equal(publishedResult.release.status, "published");
assert.equal(publishedResult.release.draftRevision, approvedResult.draft.revision);

const failedJob = failProcessingAttempt(processing, {
  code: "read-failed",
  message: "PDF 内容无法读取。",
  stage: "内容读取失败"
}, timestamp);
assert.equal(failedJob.status, "failed");
assert.equal(classifyContentState(failedJob), "failed");
assert.equal(getLifecycleCapabilities(failedJob).canRetry, true);

const noContentJob = completeProcessingAttempt(processing, emptyCourse, timestamp);
assert.equal(noContentJob.status, "failed");
assert.equal(noContentJob.errorCode, "no-effective-content");
assert.equal(classifyContentState(noContentJob), "no-effective-content");
assert.ok(getJobMissingArtifacts(noContentJob).length > 0);

const retryResult = createRetryAttempt({ jobs: [noContentJob] }, "source-test", { name: "retry.pdf" }, timestamp);
assert.equal(retryResult.attempt.status, "processing");
assert.equal(retryResult.attempt.sourceId, "source-test");
assert.equal(retryResult.attempt.previousAttemptId, noContentJob.id);
assert.equal(retryResult.state.jobs.length, 2);
assert.equal(retryResult.state.jobs.some((job) => job.id === noContentJob.id && job.status === "failed"), true);

const state = {
  jobs: [reviewJob, failedJob],
  drafts: [draftResult.draft],
  releases: [],
  customCourses: [],
  courseOverrides: []
};
const records = getCourseSourceRecords(state);
assert.equal(records.length, 1);
assert.equal(records[0].sourceId, "source-test");
assert.equal(records[0].id, "job-processing");

const viewModel = buildContentManagementViewModel(state, "source-test");
assert.equal(viewModel.selectedSourceId, "source-test");
assert.equal(viewModel.currentSource.status, "review");
assert.equal(viewModel.currentDraft.id, draftResult.draft.id);
assert.equal(viewModel.capabilities.canApprove, true);

const storage = new Map();
globalThis.window = {
  localStorage: {
    getItem: (key) => storage.get(key) || null,
    setItem: (key, value) => storage.set(key, value)
  }
};
const persistentStore = createStore();
const persistedState = persistentStore.update((current) => ({
  ...current,
  jobs: [reviewJob],
  drafts: [draftResult.draft],
  releases: []
}));
assert.equal(persistedState.persisted, true);
assert.ok(persistedState.state.generationAttempts.some((job) => job.id === reviewJob.id));
const reloadedStore = createStore();
const reloadedState = reloadedStore.getState();
assert.ok(reloadedState.drafts.some((draft) => draft.id === draftResult.draft.id));
assert.ok(reloadedState.jobs.some((job) => job.id === reviewJob.id));
assert.deepEqual(reloadedState.generationAttempts, reloadedState.jobs);
assert.ok(storage.has(STORAGE_KEY));

console.log("content-management-lifecycle-acceptance: PASS");
