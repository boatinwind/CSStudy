import { getPublishedCourses } from "./content.js";
import { getLearningUnits as getStoreLearningUnits, courseProgress as storeCourseProgress } from "../store.js";
import { now } from "../ui/common.js";

export function getCourseProgress(state, courseId) {
  const progress = storeCourseProgress(state, courseId);
  return { ...progress, completedSectionIds: [...(progress.completedSectionIds || [])] };
}

export function getRecentLearning(state, limit = 5) {
  return getPublishedCourses(state)
    .filter((course) => getCourseProgress(state, course.id).lastOpenedAt)
    .sort((a, b) => new Date(getCourseProgress(state, b.id).lastOpenedAt) - new Date(getCourseProgress(state, a.id).lastOpenedAt))
    .slice(0, limit);
}

function progressFor(state, courseId, sectionId, timestamp = now()) {
  const previous = getCourseProgress(state, courseId);
  const course = getPublishedCourses(state).find((item) => item.id === courseId);
  return {
    ...previous,
    learnerId: state.learner?.id || previous.learnerId || null,
    courseId,
    sectionId,
    releaseId: course?.releaseId || previous.releaseId || null,
    releaseVersion: course?.releaseVersion || previous.releaseVersion || null,
    lastOpenedAt: timestamp
  };
}

export function openSection(state, courseId, sectionId, timestamp = now()) {
  const previous = progressFor(state, courseId, sectionId, timestamp);
  return {
    ...state,
    progress: {
      ...state.progress,
      [courseId]: {
        ...previous,
        status: previous.status === "completed" ? "completed" : "reading",
        lastPosition: "section-start"
      }
    },
    selectedCourseId: courseId
  };
}

export function saveSectionProgress(state, input) {
  const { courseId, sectionId, status, lastPosition, completionRate, completedSectionIds, timestamp = now() } = input;
  const previous = progressFor(state, courseId, sectionId, timestamp);
  const nextProgress = {
    ...previous,
    ...(status ? { status } : {}),
    ...(lastPosition ? { lastPosition } : {}),
    ...(typeof completionRate === "number" ? { completionRate: Math.max(0, Math.min(1, completionRate)) } : {}),
    ...(completedSectionIds ? { completedSectionIds: [...completedSectionIds] } : {})
  };
  return { ...state, progress: { ...state.progress, [courseId]: nextProgress }, selectedCourseId: courseId };
}

export function recordQuizAttempt(state, input) {
  const attempt = {
    id: input.id,
    learnerId: input.learnerId || state.learner?.id || null,
    courseId: input.courseId,
    sectionId: input.sectionId,
    quizId: input.quizId,
    questionId: input.questionId,
    answer: input.answer ?? null,
    isCorrect: input.isCorrect ?? null,
    answeredAt: input.answeredAt || now(),
    version: input.version || null,
    releaseId: input.releaseId || null,
    releaseVersion: input.releaseVersion || null
  };
  return { ...state, attempts: [...(state.attempts || []), attempt] };
}

export function isReflectionQuestion(question) {
  return question?.type === "reflection";
}

export function submitQuizAnswer(question, selected = []) {
  if (!question) return { valid: false, error: "找不到当前题目", selected: [], isCorrect: null };
  if (isReflectionQuestion(question)) return { valid: true, selected: [], isCorrect: null, reflection: true };
  const answer = [...selected].sort((a, b) => a - b);
  if (!answer.length) return { valid: false, error: "先选择一个答案，再检查理解。", selected: answer, isCorrect: null };
  const expected = [...(question.correct || [])].sort((a, b) => a - b);
  return { valid: true, selected: answer, isCorrect: expected.length === answer.length && expected.every((value, index) => value === answer[index]), reflection: false };
}

export function getNextLearningUnit(course, sectionId) {
  const units = getStoreLearningUnits(course);
  const currentIndex = units.findIndex((unit) => unit.section.id === sectionId);
  return units[currentIndex + 1] || null;
}
