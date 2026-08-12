import { APP_VERSION, courses, quizzes, seedState } from "./data.js";

const STORAGE_KEY = `${APP_VERSION}:state`;

const clone = (value) => JSON.parse(JSON.stringify(value));

const validStatuses = new Set(["draft", "processing", "review", "approved", "published", "failed", "archived"]);
const legacySeedCourseIds = new Set(["http-basic", "probability-intuition", "design-visibility"]);
const legacySeedJobIds = new Set(["job-networking-book", "job-statistics-book", "job-design-book"]);

function migrateProgress(candidateProgress, baseProgress) {
  const progress = { ...baseProgress, ...(candidateProgress || {}) };
  for (const courseId of legacySeedCourseIds) {
    const legacyRecord = candidateProgress?.[courseId];
    if (legacyRecord && !legacyRecord.learnerId) delete progress[courseId];
  }
  return progress;
}

function migrateJobs(candidateJobs, baseJobs) {
  const jobs = Array.isArray(candidateJobs) ? candidateJobs : [];
  const existingIds = new Set(jobs.map((job) => job?.id).filter(Boolean));
  const missingSeedJobs = baseJobs.filter((job) => job?.id && !existingIds.has(job.id));
  return [...jobs, ...missingSeedJobs].filter((job) => !legacySeedJobIds.has(job.id));
}

function migrateDrafts(candidateDrafts) {
  if (!Array.isArray(candidateDrafts)) return [];
  return candidateDrafts.filter((draft) => draft && ["review", "approved"].includes(draft.status));
}

function migrateReleases(candidateReleases) {
  if (!Array.isArray(candidateReleases)) return [];
  return candidateReleases.filter((release) => release && ["published", "archived"].includes(release.status));
}

function normalizeState(candidate) {
  const base = {
    ...clone(seedState),
    generationAttempts: clone(seedState.jobs || []),
    drafts: [],
    releases: []
  };
  if (!candidate || candidate.schemaVersion !== base.schemaVersion) return base;
  const progress = migrateProgress(candidate.progress, base.progress);
  const selectedCourseId = legacySeedCourseIds.has(candidate.selectedCourseId) && !candidate.progress?.[candidate.selectedCourseId]?.learnerId
    ? base.selectedCourseId
    : candidate.selectedCourseId;
  const candidateJobs = Array.isArray(candidate.jobs)
    ? candidate.jobs
    : Array.isArray(candidate.generationAttempts)
      ? candidate.generationAttempts
      : base.jobs;
  const jobs = migrateJobs(candidateJobs, base.jobs).filter((job) => validStatuses.has(job.status));
  const next = {
    ...base,
    ...candidate,
    selectedCourseId,
    learner: { ...base.learner, ...(candidate.learner || {}) },
    customCourses: Array.isArray(candidate.customCourses) ? candidate.customCourses : base.customCourses,
    courseOverrides: { ...base.courseOverrides, ...(candidate.courseOverrides || {}) },
    progress,
    attempts: Array.isArray(candidate.attempts) ? candidate.attempts : base.attempts,
    jobs,
    generationAttempts: jobs,
    drafts: migrateDrafts(candidate.drafts),
    releases: migrateReleases(candidate.releases),
    notices: Array.isArray(candidate.notices) ? candidate.notices : base.notices
  };
  return next;
}

export function createStore() {
  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return normalizeState(stored ? JSON.parse(stored) : null);
    } catch {
      return normalizeState(null);
    }
  }

  function persist() {
    let persisted = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      persisted = false;
    }
    listeners.forEach((listener) => listener(getState()));
    return persisted;
  }

  function getState() {
    return clone(state);
  }

  function update(updater) {
    const next = updater(getState());
    state = normalizeState(next);
    const persisted = persist();
    return { state: getState(), persisted };
  }

  function reset() {
    state = normalizeState(null);
    const persisted = persist();
    return { state: getState(), persisted };
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return { getState, update, reset, subscribe };
}

export function getCourses(state) {
  const overrides = state?.courseOverrides || {};
  return [
    ...courses.map((course) => ({ ...course, ...(overrides[course.id] || {}) })),
    ...(state?.customCourses || [])
  ];
}

export function findCourse(courseId, state) {
  return getCourses(state).find((course) => course.id === courseId) || null;
}

export function findChapter(course, chapterId) {
  return course?.chapters.find((chapter) => chapter.id === chapterId) || null;
}

export function findSection(course, sectionId) {
  for (const chapter of course?.chapters || []) {
    const section = chapter.sections.find((item) => item.id === sectionId);
    if (section) return { chapter, section };
  }
  return null;
}

export function getLearningUnits(course) {
  const sections = (course?.chapters || [])
    .filter((chapter) => !["draft", "archived"].includes(chapter.status))
    .flatMap((chapter) => (chapter.sections || [])
      .filter((section) => section.status === "published")
      .map((section) => ({ chapter, section })));
  const total = sections.length;
  const configuredWidth = course?.numbering?.format === "three-digit" ? 3 : 2;
  const width = Math.max(configuredWidth, total >= 100 ? String(total).length : 0);
  return sections.map((item, index) => ({
    ...item,
    ordinal: index + 1,
    unitLabel: String(index + 1).padStart(width, "0"),
    total
  }));
}

export function findQuiz(quizId) {
  return quizzes.find((quiz) => quiz.id === quizId) || null;
}

export function allPublishedCourses(state) {
  return getCourses(state).filter((course) => course.status === "published");
}

export function getRecentCourses(state) {
  const published = allPublishedCourses(state);
  return published
    .filter((course) => state.progress[course.id]?.lastOpenedAt)
    .sort((a, b) => new Date(state.progress[b.id].lastOpenedAt) - new Date(state.progress[a.id].lastOpenedAt));
}

export function courseProgress(state, courseId) {
  return state.progress[courseId] || {
    courseId,
    sectionId: null,
    status: "notStarted",
    completionRate: 0,
    completedSectionIds: [],
    lastPosition: null,
    lastOpenedAt: null
  };
}

export function statusLabel(status) {
  return {
    reading: "正在阅读",
    paused: "稍后继续",
    completed: "已完成",
    notStarted: "未开始",
    needsReview: "需要回看"
  }[status] || "未开始";
}

export function jobStatusLabel(status) {
  return {
    draft: "待处理",
    processing: "处理中",
    review: "待审核",
    approved: "已批准",
    published: "已发布",
    failed: "处理失败",
    archived: "已归档"
  }[status] || "未知状态";
}

export { STORAGE_KEY };
