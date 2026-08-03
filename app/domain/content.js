import {
  allPublishedCourses,
  findChapter as storeFindChapter,
  findCourse as storeFindCourse,
  findQuiz as storeFindQuiz,
  findSection as storeFindSection,
  getCourses as storeGetCourses,
  getLearningUnits as storeGetLearningUnits
} from "../store.js";
import { isLearnerVisible } from "./release.js";

export function getCourses(state, filters = {}) {
  let result = storeGetCourses(state);
  if (filters.publishedOnly) result = result.filter((course) => isLearnerVisible(course));
  if (filters.domainKey && filters.domainKey !== "all") result = result.filter((course) => course.domainKey === filters.domainKey);
  return result;
}

export function getPublishedCourses(state, filters = {}) {
  return getCourses(state, { ...filters, publishedOnly: true });
}

export function findCourse(courseId, state) {
  return storeFindCourse(courseId, state);
}

export function findChapter(course, chapterId) {
  return storeFindChapter(course, chapterId);
}

export function findSection(course, sectionId) {
  return storeFindSection(course, sectionId);
}

export function findQuiz(quizId) {
  return storeFindQuiz(quizId);
}

export function getLearningUnits(course) {
  return storeGetLearningUnits(course);
}

export function getCurrentCourseOutline(course) {
  if (!course) return { chapters: [], sections: [], units: [] };
  const chapters = (course.chapters || []).filter((chapter) => chapter.status !== "archived");
  const sections = chapters.flatMap((chapter) => (chapter.sections || []).filter((section) => section.status === "published"));
  return { chapters, sections, units: getLearningUnits(course) };
}

export function publishedSectionContext(sectionId, state, courseId = null, releaseId = null) {
  const candidates = courseId ? [findCourse(courseId, state)].filter(Boolean) : getPublishedCourses(state);
  return candidates
    .filter((course) => isLearnerVisible(course) && (!releaseId || course.releaseId === releaseId))
    .map((course) => ({ course, match: findSection(course, sectionId) }))
    .find((item) => item.match?.section.status === "published") || null;
}

export function validateState(state) {
  const errors = [];
  const warnings = [];
  const courses = getCourses(state);
  const courseIds = new Set(courses.map((course) => course.id));

  for (const course of courses) {
    if (!course.id || !course.releaseId || !course.releaseVersion) errors.push(`课程 ${course.id || "unknown"} 缺少稳定发布标识`);
    for (const chapter of course.chapters || []) {
      for (const section of chapter.sections || []) {
        if (!section.id) errors.push(`课程 ${course.id} 存在无 ID 小节`);
        if (section.quizId && !storeFindQuiz(section.quizId)) errors.push(`小节 ${section.id} 关联了不存在的 Quiz`);
      }
    }
  }
  for (const job of state?.jobs || []) {
    if (job.courseId && !courseIds.has(job.courseId)) warnings.push(`任务 ${job.id} 关联的课程不在当前状态中`);
  }
  return { valid: errors.length === 0, errors, warnings };
}

export function validatePublishedRelease(release) {
  const blockers = [];
  if (!release?.id && !release?.releaseId) blockers.push("缺少 releaseId");
  if (!release?.releaseVersion) blockers.push("缺少 releaseVersion");
  if (release?.status !== "published") blockers.push("状态不是 published");
  const chapters = release?.chapters || [];
  const sections = chapters.flatMap((chapter) => chapter.sections || []).filter((section) => section.status === "published");
  if (!chapters.length) blockers.push("缺少章节");
  if (!sections.length) blockers.push("缺少已发布小节");
  return { valid: blockers.length === 0, blockers };
}

export { allPublishedCourses };
