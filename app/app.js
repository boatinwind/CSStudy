import { createStore } from "./store.js";
import { findCourse, findQuiz, getLearningUnits, getPublishedCourses, publishedSectionContext } from "./domain/content.js";
import { getNextLearningUnit, getCourseProgress, isReflectionQuestion, openSection as openSectionState, recordQuizAttempt, saveSectionProgress, submitQuizAnswer } from "./domain/learning.js";
import { archiveRelease, approveJob, canPublish, publishRelease, rejectJob } from "./domain/release.js";
import { createProcessingJob, getJobRecoveryAction, updateJobStatus, validatePdfFile } from "./domain/jobs.js";
import { formatRoute, getReturnRoute, navigate as navigateRoute, parseRoute, renderRoute, routeLabels } from "./router.js";
import { escapeHtml, makeId, now, showToast as showToastElement } from "./ui/common.js";
import { applyTheme, getInitialTheme, setTheme, toggleTheme } from "./ui/theme.js";
import { renderHome } from "./screens/home.js";
import { renderLibrary } from "./screens/library.js";
import { renderReader } from "./screens/reader.js";
import { renderQuiz } from "./screens/quiz.js";
import { renderAdmin } from "./screens/admin.js";

const store = createStore();
const appMain = document.getElementById("app-main");
const crumbLabel = document.getElementById("crumb-label");
const toast = document.getElementById("toast");

let searchQuery = "";
let currentTheme = getInitialTheme();
let selectedJobId = null;
let toastTimer = null;
let quizSession = { quizId: null, index: 0, selected: [], checked: false, correct: false, recorded: false };
const processingTimers = new Map();

function showToast(message) {
  toastTimer = showToastElement(toast, message, toastTimer);
}

function renderShell(route) {
  const activeRoute = ["reader", "quiz"].includes(route.name) ? "home" : route.name === "review" ? "admin" : route.name;
  document.querySelectorAll("[data-route]").forEach((button) => {
    const active = button.dataset.route === activeRoute;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  if (crumbLabel) crumbLabel.textContent = routeLabels[route.name] || routeLabels.home;
}

function render() {
  const route = parseRoute();
  if (route.name === "review") selectedJobId = route.jobId;
  if (route.name === "quiz" && quizSession.quizId !== route.quizId) {
    quizSession = { quizId: route.quizId, index: 0, selected: [], checked: false, correct: false, recorded: false };
  }
  renderShell(route);
  const state = store.getState();
  appMain.innerHTML = renderRoute(route, {
    home: ({ state: currentState }) => renderHome({ state: currentState }),
    library: ({ state: currentState }) => renderLibrary({ state: currentState, searchQuery }),
    reader: ({ state: currentState, route: currentRoute }) => renderReader({ state: currentState, route: currentRoute }),
    quiz: ({ state: currentState, route: currentRoute }) => renderQuiz({ state: currentState, route: currentRoute, quizSession }),
    admin: ({ state: currentState }) => renderAdmin({ state: currentState, selectedJobId }),
    review: ({ state: currentState }) => renderAdmin({ state: currentState, selectedJobId })
  }, { state, route });
  const searchInput = document.getElementById("global-search");
  if (searchInput && searchInput.value !== searchQuery) searchInput.value = searchQuery;
}

function navigate(target) {
  const path = typeof target === "string" ? target : formatRoute(target);
  const result = navigateRoute(path, window.location);
  if (result?.changed === false) render();
}

function updateStoredProgress(nextState) {
  const result = store.update(() => nextState);
  if (!result.persisted) showToast("本次进度暂未保存，但当前内容仍可继续阅读。");
  return result;
}

function openSection(courseIdOrSectionId, maybeSectionId = null) {
  const courseId = maybeSectionId ? courseIdOrSectionId : null;
  const sectionId = maybeSectionId || courseIdOrSectionId;
  const state = store.getState();
  const context = publishedSectionContext(sectionId, state, courseId);
  if (!context) {
    showToast("这段内容暂时无法打开，可能尚未发布或已经归档。");
    return;
  }
  updateStoredProgress(openSectionState(state, context.course.id, sectionId, now()));
  navigate({ name: "reader", courseId: context.course.id, sectionId });
}

function openCourse(courseId) {
  const state = store.getState();
  const course = findCourse(courseId, state);
  if (!course || !getPublishedCourses(state).some((item) => item.id === course.id)) {
    showToast("这门课程当前不可用。");
    return;
  }
  const progress = getCourseProgress(state, course.id);
  const units = getLearningUnits(course);
  const target = units.find((item) => item.section.id === progress.sectionId)?.section || units[0]?.section;
  if (!target) {
    showToast("这门课程的目录暂未准备好。");
    return;
  }
  openSection(course.id, target.id);
}

function completeSection(courseId, sectionId, nextSectionId = null) {
  const state = store.getState();
  const course = findCourse(courseId, state);
  const total = getLearningUnits(course).length;
  const previous = getCourseProgress(state, courseId);
  const completed = new Set(previous.completedSectionIds || []);
  completed.add(sectionId);
  const completedSectionIds = Array.from(completed);
  updateStoredProgress(saveSectionProgress(state, {
    courseId,
    sectionId,
    completedSectionIds,
    completionRate: total ? completedSectionIds.length / total : 0,
    status: completedSectionIds.length >= total ? "completed" : "reading",
    lastPosition: "section-complete",
    timestamp: now()
  }));
  if (nextSectionId) {
    showToast("已记录这段阅读，继续下一段。");
    openSection(nextSectionId);
  } else {
    showToast("这门课程的内容已经读完。");
    navigate({ name: "home" });
  }
}

function selectAnswer(index) {
  const quiz = findQuiz(quizSession.quizId);
  const question = quiz?.questions[quizSession.index];
  if (!question || quizSession.checked || isReflectionQuestion(question)) return;
  const current = new Set(quizSession.selected);
  if (question.type === "multiple") {
    if (current.has(index)) current.delete(index); else current.add(index);
  } else {
    current.clear();
    current.add(index);
  }
  quizSession = { ...quizSession, selected: Array.from(current).sort((a, b) => a - b) };
  render();
}

function checkQuiz() {
  const quiz = findQuiz(quizSession.quizId);
  const route = parseRoute();
  const question = quiz?.questions[quizSession.index];
  if (!quiz || !question) return;
  const result = submitQuizAnswer(question, quizSession.selected);
  if (!result.valid) {
    showToast(result.error);
    return;
  }
  quizSession = { ...quizSession, selected: result.selected, correct: result.isCorrect, checked: true };
  if (!quizSession.recorded) {
    const context = route.courseId
      ? publishedSectionContext(route.sectionId, store.getState(), route.courseId)
      : publishedSectionContext(route.sectionId, store.getState());
    try {
      const state = store.getState();
      const nextState = recordQuizAttempt(state, {
        id: makeId("attempt"),
        learnerId: state.learner.id,
        courseId: context?.course.id || quiz.courseId,
        sectionId: context?.match?.section.id || context?.section?.id || null,
        quizId: quiz.id,
        questionId: question.id,
        answer: isReflectionQuestion(question) ? null : result.selected,
        isCorrect: isReflectionQuestion(question) ? null : result.isCorrect,
        answeredAt: now(),
        version: quiz.version,
        releaseId: context?.course.releaseId || null,
        releaseVersion: context?.course.releaseVersion || quiz.version
      });
      const persisted = store.update(() => nextState).persisted;
      quizSession = { ...quizSession, recorded: true };
      if (!persisted) showToast("答案已检查，但答题记录暂未保存。你可以继续完成测验。");
    } catch {
      showToast("答案已检查，但答题记录暂未保存。你可以重试提交。");
    }
  }
  render();
}

function completeSectionForQuiz(sectionId) {
  const state = store.getState();
  const context = publishedSectionContext(sectionId, state);
  if (!context) return null;
  const total = getLearningUnits(context.course).length;
  const previous = getCourseProgress(state, context.course.id);
  const completed = new Set(previous.completedSectionIds || []);
  completed.add(sectionId);
  const completedSectionIds = Array.from(completed);
  updateStoredProgress(saveSectionProgress(state, {
    courseId: context.course.id,
    sectionId,
    completedSectionIds,
    completionRate: total ? completedSectionIds.length / total : 0,
    status: completedSectionIds.length >= total ? "completed" : "reading",
    lastPosition: "section-complete",
    timestamp: now()
  }));
  return getNextLearningUnit(context.course, sectionId)?.section || null;
}

function nextQuizQuestion(route) {
  const quiz = findQuiz(quizSession.quizId);
  if (!quiz) return;
  if (quizSession.index < quiz.questions.length - 1) {
    quizSession = { ...quizSession, index: quizSession.index + 1, selected: [], checked: false, correct: false, recorded: false };
    render();
    return;
  }
  const nextSection = route.sectionId ? completeSectionForQuiz(route.sectionId) : null;
  if (nextSection) {
    showToast("这一段已经完成，继续下一段。");
    openSection(nextSection.id);
    return;
  }
  showToast("课程内容已经读完。");
  navigate({ name: "home" });
}

function persistJob(job) {
  selectedJobId = job.id;
  store.update((state) => ({ ...state, jobs: [job, ...state.jobs] }));
}

async function handleFileUpload(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  let processingCount = 0;
  for (const file of files) {
    const state = store.getState();
    const duplicate = state.jobs.find((job) => job.fileName === file.name && !["failed", "archived"].includes(job.status));
    if (duplicate) {
      persistJob(createProcessingJob(file, { status: "failed", stage: "重复内容源", progress: 0, courseId: duplicate.courseId || null, error: "已存在相同文件名的内容源，请确认是否要创建新版本。", note: "未覆盖已存在的内容版本。" }));
      showToast(`${file.name} 已存在内容源，未覆盖已发布版本。`);
      continue;
    }
    const validation = await validatePdfFile(file);
    if (!validation.valid) {
      const stage = validation.reason?.startsWith("PDF 文件内容无法读取") ? "内容读取失败" : "上传校验失败";
      persistJob(createProcessingJob(file, { status: "failed", stage, progress: 0, error: validation.reason, note: "此任务未进入内容处理。" }));
      showToast(`${file.name} ${validation.reason}`);
      continue;
    }
    const job = createProcessingJob(file);
    persistJob(job);
    const timer = window.setTimeout(() => finishLocalJob(job.id), 900);
    processingTimers.set(job.id, timer);
    processingCount += 1;
  }
  if (processingCount) showToast(`${processingCount} 个内容处理任务已创建。`);
}

function finishLocalJob(jobId) {
  processingTimers.delete(jobId);
  const artifactSummary = { chapters: 1, concepts: 5, glossary: 5, explanations: 5, examples: 3, keypoints: 5, misconceptions: 2, quizzes: 3, missing: [] };
  store.update((state) => ({ ...state, jobs: state.jobs.map((job) => job.id === jobId ? updateJobStatus(job, { status: "review", stage: "等待人工审核", progress: 100, note: "本地预处理演示已完成，请检查内容结构后再批准。", artifactSummary }) : job) }));
  showToast("内容处理完成，等待审核。");
}

function generatedCourseFor(job) {
  const courseId = `generated-${job.id}`;
  return {
    id: courseId,
    title: job.sourceTitle.replace(/^《|》$/g, ""),
    domain: "新内容",
    domainKey: "generated",
    description: "由内容处理任务生成，已发布后可从内容库开始阅读。",
    status: "published",
    sourceId: job.sourceId,
    sourceTitle: job.sourceTitle,
    sourceFileName: job.fileName,
    releaseId: `release-${job.id}`,
    releaseVersion: job.releaseVersion || "v1.0",
    numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
    chapters: [{
      id: `${courseId}-chapter-1`,
      title: "内容导览",
      summary: "由内容处理任务生成的第一章。",
      sections: [{
        id: `${courseId}-section-1`,
        title: "从内容源开始",
        status: "published",
        lead: "这是一段已经经过内容处理、审核和发布的学习内容。",
        blocks: [{ type: "paragraph", body: "内容源已经进入学习流程。后续章节、概念和测验会在审核通过后逐步补充。" }, { type: "keypoints", title: "当前版本", items: ["来源已记录", "处理结果已审核", "学习者只读取已发布内容"] }],
        quizId: "quiz-generated-placeholder"
      }]
    }]
  };
}

function handlePublishJob(jobId) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const check = canPublish(job);
  if (!check.allowed) {
    showToast("请先批准内容，再发布版本。");
    return;
  }
  const existingCourse = job.courseId ? findCourse(job.courseId, state) : null;
  const generatedCourse = existingCourse ? null : generatedCourseFor(job);
  const publishedCourseId = existingCourse?.id || generatedCourse?.id;
  if (!publishedCourseId) {
    showToast("当前任务缺少可发布的课程结构，请先补齐审核产物。");
    return;
  }
  const releaseVersion = existingCourse?.releaseVersion || generatedCourse?.releaseVersion || job.releaseVersion || "v1.0";
  const published = publishRelease({ ...job, releaseVersion, releaseId: existingCourse?.releaseId || generatedCourse?.releaseId });
  const publishedJob = published.release;
  store.update((current) => ({
    ...current,
    customCourses: generatedCourse
      ? [...(current.customCourses || []).filter((item) => item.id !== generatedCourse.id), generatedCourse]
      : current.customCourses,
    courseOverrides: existingCourse && !current.customCourses.some((course) => course.id === publishedCourseId)
      ? { ...current.courseOverrides, [publishedCourseId]: { ...(current.courseOverrides?.[publishedCourseId] || {}), status: "published", releaseVersion } }
      : current.courseOverrides,
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, ...publishedJob, status: "published", stage: "当前内容版本已发布", note: "当前版本已完成审核并对学习者可见。", courseId: publishedCourseId, releaseVersion, updatedAt: now() } : item)
  }));
  showToast("内容已发布，学习者现在可以在内容库中看到它。");
}

function updateJobWithDecision(jobId, decision, note) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const result = decision === "approve" ? approveJob(job, note) : rejectJob(job, note);
  if (!result.job || result.blockers.length) {
    showToast(result.blockers[0] || "当前任务不能更新。");
    return;
  }
  store.update((current) => ({ ...current, jobs: current.jobs.map((item) => item.id === jobId ? result.job : item) }));
  showToast(decision === "approve" ? "审核已批准，可以发布当前版本。" : "内容已退回审核队列。");
}

function archiveJob(jobId) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const result = archiveRelease(job);
  if (!result.release || result.blockers.length) {
    showToast(result.blockers[0] || "只有已发布版本可以归档。");
    return;
  }
  const isCustomCourse = job.courseId && state.customCourses.some((course) => course.id === job.courseId);
  store.update((current) => ({
    ...current,
    customCourses: isCustomCourse ? current.customCourses.map((course) => course.id === job.courseId ? { ...course, status: "archived" } : course) : current.customCourses,
    courseOverrides: job.courseId && !isCustomCourse ? { ...current.courseOverrides, [job.courseId]: { ...(current.courseOverrides?.[job.courseId] || {}), status: "archived" } } : current.courseOverrides,
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, ...result.release, stage: "当前内容版本已归档", note: "该版本已归档，学习者不能从内容库重新开始。" } : item)
  }));
  showToast("内容版本已归档，学习记录仍会保留。");
}

function handleClick(event) {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    navigate(`/${routeButton.dataset.route}`);
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const name = action.dataset.action;
  if (name === "toggle-theme") {
    currentTheme = setTheme(toggleTheme(currentTheme));
    showToast(currentTheme === "dark" ? "已切换到深色主题。" : "已切换到浅色主题。");
    return;
  }
  if (name === "select-course") { store.update((state) => ({ ...state, selectedCourseId: action.dataset.courseId })); return; }
  if (name === "open-course" || name === "open-recent") { openCourse(action.dataset.courseId); return; }
  if (name === "open-section") { openSection(action.dataset.courseId || action.dataset.sectionId, action.dataset.courseId ? action.dataset.sectionId : null); return; }
  if (name === "start-quiz") {
    quizSession = { quizId: action.dataset.quizId, index: 0, selected: [], checked: false, correct: false, recorded: false };
    navigate({ name: "quiz", courseId: action.dataset.courseId, sectionId: action.dataset.sectionId, quizId: action.dataset.quizId });
    return;
  }
  if (name === "complete-section") { completeSection(action.dataset.courseId, action.dataset.sectionId, action.dataset.nextSectionId); return; }
  if (name === "answer") { selectAnswer(Number(action.dataset.answerIndex)); return; }
  if (name === "check-quiz") { checkQuiz(); return; }
  if (name === "next-question") { nextQuizQuestion(parseRoute()); return; }
  if (name === "quiz-back") {
    const returnRoute = action.dataset.courseId && action.dataset.sectionId
      ? { name: "reader", courseId: action.dataset.courseId, sectionId: action.dataset.sectionId }
      : getReturnRoute({ name: "quiz" }, { fallback: { name: "library" } });
    navigate(returnRoute);
    return;
  }
  if (name === "select-job" || name === "review-job") { selectedJobId = action.dataset.jobId; navigate({ name: "review", jobId: action.dataset.jobId }); return; }
  if (name === "retry-job") {
    selectedJobId = action.dataset.jobId;
    const input = document.getElementById("upload-files");
    if (input) { input.value = ""; input.click(); }
    showToast("请重新选择 PDF 内容源。");
    return;
  }
  if (name === "approve-job" || name === "reject-job") {
    updateJobWithDecision(action.dataset.jobId, name === "approve-job" ? "approve" : "reject", document.getElementById("review-note")?.value.trim());
    return;
  }
  if (name === "publish-job") { handlePublishJob(action.dataset.jobId); return; }
  if (name === "archive-job") { archiveJob(action.dataset.jobId); return; }
}

document.addEventListener("click", handleClick);
document.addEventListener("change", (event) => {
  if (event.target.id === "upload-files") handleFileUpload(event.target.files);
});
const globalSearch = document.getElementById("global-search");
globalSearch.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  if (parseRoute().name === "library") render();
});
globalSearch.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  searchQuery = event.target.value;
  if (parseRoute().name !== "library") navigate({ name: "library" });
  else render();
});
window.addEventListener("hashchange", () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  render();
});
store.subscribe(render);
applyTheme(currentTheme);
window.scrollTo({ top: 0, behavior: "auto" });
render();
