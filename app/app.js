import { createStore } from "./store.js";
import { findCourse, findQuiz, getLearningUnits, getPublishedCourses, publishedSectionContext } from "./domain/content.js";
import { getNextLearningUnit, getCourseProgress, isReflectionQuestion, openSection as openSectionState, recordQuizAttempt, saveSectionProgress, submitQuizAnswer } from "./domain/learning.js";
import { buildContentManagementViewModel, createRetryAttempt } from "./domain/content-management.js";
import { createCourseDraft, updateCourseDraft } from "./domain/course-draft.js";
import { archiveRelease, approveDraft, canPublishDraft, publishDraft, rejectJob } from "./domain/release.js";
import { completeProcessingAttempt, createProcessingJob, validatePdfFile } from "./domain/jobs.js";
import { getSearchPreviewResults, toSearchQueryState } from "./domain/search.js";
import { formatRoute, getReturnRoute, navigate as navigateRoute, parseRoute, renderRoute, routeLabels } from "./router.js";
import { escapeHtml, makeId, now, showToast as showToastElement } from "./ui/common.js";
import { renderLibrary } from "./screens/library.js";
import { renderReader } from "./screens/reader.js";
import { renderQuiz } from "./screens/quiz.js";
import { renderAdmin } from "./screens/admin.js";
import { renderSearch, renderSearchPreview } from "./screens/search.js";

const store = createStore();
const appMain = document.getElementById("app-main");
const crumbLabel = document.getElementById("crumb-label");
const toast = document.getElementById("toast");

let searchInputValue = "";
let searchCompositionActive = false;
let searchOverlayReturnFocus = null;
let searchEscapePending = false;
let searchEscapeTimer = null;
let searchEscapeIgnoreCancelUntil = 0;
let selectedJobId = null;
let retrySourceId = null;
let toastTimer = null;
let quizSession = { quizId: null, index: 0, selected: [], checked: false, correct: false, recorded: false, focusId: null };
const processingTimers = new Map();

function showToast(message) {
  toastTimer = showToastElement(toast, message, toastTimer);
}

function getSearchOverlayElements() {
  return {
    trigger: document.getElementById("global-search-trigger"),
    dialog: document.getElementById("search-overlay"),
    input: document.getElementById("global-search"),
    preview: document.getElementById("search-preview")
  };
}

function resetSearchEscapeState() {
  searchEscapePending = false;
  if (searchEscapeTimer) window.clearTimeout(searchEscapeTimer);
  searchEscapeTimer = null;
  document.getElementById("search-overlay")?.classList.remove("search-overlay-shake");
}

function handleSearchEscape() {
  const { dialog } = getSearchOverlayElements();
  if (!dialog?.open) return;
  if (searchEscapePending) {
    resetSearchEscapeState();
    closeSearchOverlay();
    return;
  }
  searchEscapePending = true;
  dialog.classList.remove("search-overlay-shake");
  void dialog.offsetWidth;
  dialog.classList.add("search-overlay-shake");
  searchEscapeTimer = window.setTimeout(() => {
    searchEscapePending = false;
    searchEscapeTimer = null;
    dialog.classList.remove("search-overlay-shake");
  }, 900);
}

function updateSearchTrigger() {
  const { trigger } = getSearchOverlayElements();
  if (!trigger) return;
  const label = trigger.querySelector("[data-search-trigger-label]");
  const query = searchInputValue.trim();
  if (label) label.textContent = query || "使用CMD/Ctrl + K进行搜索";
  trigger.classList.toggle("has-query", Boolean(query));
  trigger.setAttribute("aria-label", query ? `打开搜索：${query}` : "打开搜索");
}

function openSearchOverlay() {
  const { trigger, dialog, input } = getSearchOverlayElements();
  if (!dialog || !input) return;
  if (!dialog.open) {
    resetSearchEscapeState();
    searchInputValue = "";
    const activeElement = document.activeElement;
    searchOverlayReturnFocus = activeElement && activeElement !== document.body ? activeElement : trigger;
    dialog.showModal();
  }
  input.value = "";
  trigger?.setAttribute("aria-expanded", "true");
  input.focus();
  input.select();
  updateSearchTrigger();
  renderGlobalSearchPreview(parseRoute(), store.getState());
}

function closeSearchOverlay({ restoreFocus = true } = {}) {
  const { trigger, dialog, input, preview } = getSearchOverlayElements();
  const wasOpen = Boolean(dialog?.open);
  resetSearchEscapeState();
  searchInputValue = "";
  dialog?.classList.add("search-overlay-empty");
  if (preview) {
    preview.innerHTML = "";
    preview.hidden = true;
  }
  if (input) input.value = "";
  input?.setAttribute("aria-expanded", "false");
  if (dialog?.open) dialog.close();
  const returnFocus = searchOverlayReturnFocus;
  searchOverlayReturnFocus = null;
  trigger?.setAttribute("aria-expanded", "false");
  updateSearchTrigger();
  if (!restoreFocus || !wasOpen) return;
  const nextFocus = returnFocus && document.contains(returnFocus) ? returnFocus : trigger;
  nextFocus?.focus?.();
}

function renderShell(route) {
  const activeRoute = ["reader", "quiz"].includes(route.name) ? "library" : route.name === "review" ? "admin" : route.name;
  document.querySelectorAll("[data-route]").forEach((button) => {
    const active = button.dataset.route === activeRoute;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  if (crumbLabel) crumbLabel.textContent = routeLabels[route.name] || routeLabels.library;
}

function render() {
  const route = parseRoute();
  if (route.name === "review") selectedJobId = route.jobId;
  if (route.query != null) searchInputValue = route.query;
  if (route.name === "quiz" && quizSession.quizId !== route.quizId) {
    const quiz = findQuiz(route.quizId);
    const focusIndex = route.focus && quiz ? quiz.questions.findIndex((question) => question.id === route.focus) : -1;
    quizSession = { quizId: route.quizId, index: focusIndex >= 0 ? focusIndex : 0, selected: [], checked: false, correct: false, recorded: false, focusId: route.focus || null };
  } else if (route.name === "quiz" && route.focus && quizSession.focusId !== route.focus) {
    const quiz = findQuiz(route.quizId);
    const focusIndex = quiz?.questions.findIndex((question) => question.id === route.focus) ?? -1;
    if (focusIndex >= 0) quizSession = { ...quizSession, index: focusIndex, selected: [], checked: false, correct: false, recorded: false, focusId: route.focus };
  }
  renderShell(route);
  const state = store.getState();
  appMain.innerHTML = renderRoute(route, {
    library: ({ state: currentState }) => renderLibrary({ state: currentState }),
    search: ({ state: currentState, route: currentRoute }) => renderSearch({ state: currentState, route: currentRoute }),
    reader: ({ state: currentState, route: currentRoute }) => renderReader({ state: currentState, route: currentRoute }),
    quiz: ({ state: currentState, route: currentRoute }) => renderQuiz({ state: currentState, route: currentRoute, quizSession }),
    admin: ({ state: currentState }) => renderAdmin({ state: currentState, selectedJobId }),
    review: ({ state: currentState }) => renderAdmin({ state: currentState, selectedJobId })
  }, { state, route });
  const searchInput = document.getElementById("global-search");
  if (searchInput && searchInput.value !== searchInputValue) searchInput.value = searchInputValue;
  updateSearchTrigger();
  renderGlobalSearchPreview(route, state);
  applyRouteFocus(route);
}

function navigate(target) {
  const path = typeof target === "string" ? target : formatRoute(target);
  const result = navigateRoute(path, window.location);
  if (result?.changed === false) render();
}

function resetSearchPreviewScroll(preview, reason) {
  if (!preview || reason !== "query-change") return;
  preview.scrollTop = 0;
}

function renderGlobalSearchPreview(route, state, { resetScroll = false } = {}) {
  const preview = document.getElementById("search-preview");
  const input = document.getElementById("global-search");
  const dialog = document.getElementById("search-overlay");
  if (!preview || !input) return;
  const learnerRoute = ["library", "reader", "quiz"].includes(route.name);
  const queryState = toSearchQueryState(input.value);
  if (document.activeElement !== input || !learnerRoute || route.name === "search" || !queryState.terms.length) {
    dialog?.classList.add("search-overlay-empty");
    preview.innerHTML = "";
    preview.hidden = true;
    if (resetScroll) resetSearchPreviewScroll(preview, "query-change");
    input.setAttribute("aria-expanded", "false");
    return;
  }
  const previewResults = getSearchPreviewResults(state, queryState, 6);
  dialog?.classList.remove("search-overlay-empty");
  preview.innerHTML = renderSearchPreview({ state, queryState, results: previewResults });
  preview.hidden = false;
  if (resetScroll) resetSearchPreviewScroll(preview, "query-change");
  input.setAttribute("aria-expanded", "true");
}

function applyRouteFocus(route) {
  if (!route?.focus || !["reader", "quiz"].includes(route.name)) return;
  const selector = route.name === "reader" ? "[data-search-block-id]" : "[data-question-id]";
  const target = Array.from(document.querySelectorAll(selector)).find((element) => {
    const value = route.name === "reader" ? element.dataset.searchBlockId : element.dataset.questionId;
    return value === route.focus;
  });
  if (!target) return;
  target.classList.add("search-focus");
  target.scrollIntoView?.({ block: "center", behavior: "auto" });
  target.focus?.({ preventScroll: true });
}

function isEditableTarget(target) {
  const tagName = String(target?.tagName || "").toLowerCase();
  return ["input", "textarea", "select"].includes(tagName) || target?.isContentEditable === true;
}

function focusSearchPreviewResult(direction, activeTarget) {
  const links = Array.from(document.querySelectorAll("#search-preview a.search-preview-result:not(.unavailable)"));
  if (!links.length) return false;
  const currentResult = activeTarget?.closest?.("a.search-preview-result");
  const currentIndex = currentResult ? links.indexOf(currentResult) : -1;
  const nextIndex = currentIndex < 0
    ? direction > 0 ? 0 : links.length - 1
    : (currentIndex + direction + links.length) % links.length;
  links[nextIndex].focus({ preventScroll: true });
  links[nextIndex].scrollIntoView?.({ block: "nearest", behavior: "auto" });
  return true;
}

function handleGlobalSearchInput(event) {
  searchInputValue = event.target.value;
  if (searchCompositionActive || event.isComposing) return;
  renderGlobalSearchPreview(parseRoute(), store.getState(), { resetScroll: true });
}

function handleGlobalSearchCompositionStart() {
  searchCompositionActive = true;
}

function handleGlobalSearchCompositionEnd(event) {
  searchCompositionActive = false;
  searchInputValue = event.target.value;
  renderGlobalSearchPreview(parseRoute(), store.getState(), { resetScroll: true });
}

function handleGlobalShortcut(event) {
  const { dialog, input: searchInput } = getSearchOverlayElements();
  if (!searchInput) return;
  if (event.isComposing) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    const isSearchInput = event.target === searchInput;
    const isPreviewResult = Boolean(event.target?.closest?.("a.search-preview-result"));
    if ((isSearchInput || isPreviewResult) && focusSearchPreviewResult(event.key === "ArrowDown" ? 1 : -1, event.target)) {
      event.preventDefault();
      return;
    }
  }
  if (event.key === "Escape" && dialog?.open) {
    event.preventDefault();
    searchEscapeIgnoreCancelUntil = Date.now() + 100;
    handleSearchEscape();
    return;
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    if (isEditableTarget(event.target) && event.target !== searchInput) return;
    event.preventDefault();
    openSearchOverlay();
  }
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
    navigate({ name: "library" });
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
  navigate({ name: "library" });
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
    const sourceForRetry = retrySourceId;
    retrySourceId = null;
    const duplicate = sourceForRetry ? null : state.jobs.find((job) => job.fileName === file.name && !["failed", "archived"].includes(job.status));
    if (duplicate) {
      persistJob(createProcessingJob(file, { status: "failed", stage: "重复内容源", progress: 0, courseId: duplicate.courseId || null, error: "已存在相同文件名的内容源，请确认是否要创建新版本。", note: "未覆盖已存在的内容版本。" }));
      showToast(`${file.name} 已存在内容源，未覆盖已发布版本。`);
      continue;
    }
    const validation = await validatePdfFile(file);
    if (!validation.valid) {
      const stage = validation.reason?.startsWith("PDF 文件内容无法读取") ? "内容读取失败" : "上传校验失败";
      const previousAttempt = sourceForRetry ? state.jobs.find((job) => job.sourceId === sourceForRetry) : null;
      const failureOverrides = { previousAttemptId: previousAttempt?.id || null, status: "failed", stage, progress: 0, errorCode: "input-invalid", error: validation.reason, note: "此任务未进入内容处理。" };
      if (sourceForRetry) failureOverrides.sourceId = sourceForRetry;
      persistJob(createProcessingJob(file, failureOverrides));
      showToast(`${file.name} ${validation.reason}`);
      continue;
    }
    const retry = sourceForRetry ? createRetryAttempt(state, sourceForRetry, file) : null;
    const job = retry?.attempt || createProcessingJob(file);
    if (retry) {
      store.update(() => retry.state);
      selectedJobId = job.id;
    } else {
      persistJob(job);
    }
    const timer = window.setTimeout(() => finishLocalJob(job.id), 900);
    processingTimers.set(job.id, timer);
    processingCount += 1;
  }
  if (processingCount) showToast(`${processingCount} 个内容处理任务已创建。`);
}

function finishLocalJob(jobId) {
  processingTimers.delete(jobId);
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  if (!job) return;
  const generatedArtifacts = generatedCourseFor(job);
  const completed = completeProcessingAttempt(job, generatedArtifacts);
  if (completed.status === "failed") {
    store.update((current) => ({ ...current, jobs: current.jobs.map((item) => item.id === jobId ? completed : item) }));
    showToast("内容生成完成，但没有形成可用课程内容。");
    return;
  }
  const result = createCourseDraft(completed, generatedArtifacts);
  if (!result.draft) {
    const failed = { ...completed, status: "failed", stage: "生成结果检查失败", errorCode: "no-effective-content", error: "没有生成可用的课程内容。", artifactSummary: { ...completed.artifactSummary, missing: result.blockers } };
    store.update((current) => ({ ...current, jobs: current.jobs.map((item) => item.id === jobId ? failed : item) }));
    showToast("内容生成完成，但没有形成可用课程内容。");
    return;
  }
  store.update((current) => ({
    ...current,
    drafts: [result.draft, ...(current.drafts || []).filter((draft) => draft.attemptId !== jobId)],
    jobs: current.jobs.map((item) => item.id === jobId ? { ...completed, draftId: result.draft.id, stage: "等待人工审核", note: "本地预处理演示已完成，请检查课程内容后再批准。" } : item)
  }));
  showToast("内容处理完成，等待审核。");
}

function generatedCourseFor(job) {
  const courseId = `generated-${job.id}`;
  return {
    id: courseId,
    title: job.sourceTitle.replace(/^《|》$/g, ""),
    domain: "新内容",
    domainKey: "generated",
    description: "由内容来源整理而成，等待人工检查后发布。",
    sourceId: job.sourceId,
    sourceTitle: job.sourceTitle,
    sourceFileName: job.fileName,
    artifactSummary: { chapters: 1, learningUnits: 1, contentBlocks: 2, concepts: 5, glossary: 5, explanations: 5, examples: 3, keypoints: 5, misconceptions: 2, quizzes: 1, missing: [] },
    chapters: [{
      id: `${courseId}-chapter-1`,
      title: "内容导览",
      summary: "由内容处理任务生成的第一章。",
      sections: [{
        id: `${courseId}-section-1`,
        title: "从内容源开始",
        lead: "这是从内容来源整理出的课程导览，先确认结构和表达，再决定是否发布。",
        sourceRefs: [`${job.sourceId || job.id}-source`],
        blocks: [{ type: "paragraph", body: "课程内容应围绕来源材料展开，先建立概念之间的关系，再通过例子和理解检查帮助学习者形成判断。" }, { type: "keypoints", title: "当前要点", items: ["来源已记录", "课程结构待检查", "发布前需要完成审核"] }],
        quizId: "quiz-generated-placeholder"
      }]
    }],
    quizzes: [{
      id: "quiz-generated-placeholder",
      title: "内容理解检查",
      questions: [{ id: "question-generated-placeholder", type: "reflection", prompt: "请用自己的话说明本节内容要解决的核心问题。", referenceAnswer: "回答应指出核心问题、关键机制以及适用边界。" }]
    }]
  };
}

function courseFromPublishedRelease(release) {
  return {
    ...release,
    id: release.courseId,
    status: "published",
    domain: release.domain || "新内容",
    domainKey: release.domainKey || "generated",
    sourceTitle: release.sourceTitle || release.title,
    sourceFileName: release.sourceFileName || "未记录",
    chapters: (release.chapters || []).map((chapter) => ({
      ...chapter,
      status: "published",
      sections: (chapter.sections || []).map((section) => ({ ...section, status: "published" }))
    }))
  };
}

function handlePublishJob(jobId) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const draft = state.drafts?.find((item) => item.id === job?.draftId);
  const check = canPublishDraft(draft);
  if (!check.allowed) {
    showToast(check.blockers[0] || "请先批准内容，再发布版本。");
    return;
  }
  const published = publishDraft(draft, state.learner?.id || "admin");
  if (!published.release) {
    showToast(published.blockers[0] || "当前版本不能发布。");
    return;
  }
  const publishedCourse = courseFromPublishedRelease(published.release);
  store.update((current) => ({
    ...current,
    customCourses: [...(current.customCourses || []).filter((item) => item.id !== publishedCourse.id), publishedCourse],
    releases: [...(current.releases || []).filter((release) => release.releaseId !== published.release.releaseId), published.release],
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, status: "published", stage: "当前内容版本已发布", note: "当前版本已完成审核并对学习者可见。", courseId: publishedCourse.id, releaseId: published.release.releaseId, releaseVersion: published.release.releaseVersion, updatedAt: now() } : item)
  }));
  showToast("内容已发布，学习者现在可以在内容库中看到它。");
}

function updateJobWithDecision(jobId, decision, note) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const draft = state.drafts?.find((item) => item.id === job?.draftId);
  if (draft) {
    if (decision === "approve") {
      const result = approveDraft(draft, note);
      if (!result.draft || result.blockers.length) {
        showToast(result.blockers[0] || "当前草稿不能批准。");
        return;
      }
      store.update((current) => ({
        ...current,
        drafts: current.drafts.map((item) => item.id === draft.id ? result.draft : item),
        jobs: current.jobs.map((item) => item.id === jobId ? { ...item, status: "approved", stage: "已批准，等待发布", note: "审核已批准，可以发布当前内容版本。", reviewNote: result.draft.reviewNote, updatedAt: now() } : item)
      }));
      showToast("审核已批准，可以发布当前版本。");
      return;
    }
    const nextDraft = updateCourseDraft(draft, { reviewNote: note || "请补充审核说明后重新检查。" });
    store.update((current) => ({
      ...current,
      drafts: current.drafts.map((item) => item.id === draft.id ? nextDraft : item),
      jobs: current.jobs.map((item) => item.id === jobId ? { ...item, status: "review", stage: "已退回，等待修改", note: "内容已退回，请补充审核意见后重新检查。", reviewNote: nextDraft.reviewNote, draftId: nextDraft.id, updatedAt: now() } : item)
    }));
    showToast("内容已退回，请修改草稿后重新审核。");
    return;
  }
  const result = rejectJob(job, note);
  if (!result.job || result.blockers.length) {
    showToast(result.blockers[0] || "当前任务不能更新。");
    return;
  }
  store.update((current) => ({ ...current, jobs: current.jobs.map((item) => item.id === jobId ? result.job : item) }));
  showToast("内容已退回，请修改草稿后重新审核。");
}

function saveDraft(jobId) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const draft = state.drafts?.find((item) => item.id === job?.draftId);
  if (!job || !draft) return;
  const fields = Array.from(document.querySelectorAll("[data-draft-job-id]"));
  const field = (predicate) => fields.find((element) => element.dataset.draftJobId === jobId && predicate(element));
  const nextChapters = (draft.chapters || []).map((chapter) => ({
    ...chapter,
    title: field((element) => element.dataset.draftChapterId === chapter.id && element.dataset.draftSectionId === undefined && element.dataset.draftBlockIndex === undefined)?.value ?? chapter.title,
    sections: (chapter.sections || []).map((section) => ({
      ...section,
      title: field((element) => element.dataset.draftChapterId === chapter.id && element.dataset.draftSectionId === section.id && element.dataset.draftBlockIndex === undefined)?.value ?? section.title,
      blocks: (section.blocks || []).map((block, blockIndex) => {
        const value = field((element) => element.dataset.draftChapterId === chapter.id && element.dataset.draftSectionId === section.id && element.dataset.draftBlockIndex === String(blockIndex))?.value;
        if (value === undefined) return { ...block };
        return Array.isArray(block.items) ? { ...block, items: value.split("\n").map((item) => item.trim()).filter(Boolean) } : { ...block, body: value };
      })
    }))
  }));
  const title = field((element) => element.dataset.draftTitle !== undefined)?.value ?? draft.title;
  const description = field((element) => element.dataset.draftDescription !== undefined)?.value ?? draft.description;
  const nextQuizzes = (draft.quizzes || []).map((quiz, quizIndex) => ({
    ...quiz,
    questions: (quiz.questions || []).map((question, questionIndex) => ({
      ...question,
      prompt: field((element) => element.dataset.draftQuizIndex === String(quizIndex) && element.dataset.draftQuestionIndex === String(questionIndex) && element.dataset.draftQuizPrompt !== undefined)?.value ?? question.prompt,
      referenceAnswer: field((element) => element.dataset.draftQuizIndex === String(quizIndex) && element.dataset.draftQuestionIndex === String(questionIndex) && element.dataset.draftQuizReference !== undefined)?.value ?? question.referenceAnswer
    }))
  }));
  const nextDraft = updateCourseDraft(draft, { title, description, chapters: nextChapters, quizzes: nextQuizzes });
  store.update((current) => ({
    ...current,
    drafts: current.drafts.map((item) => item.id === draft.id ? nextDraft : item),
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, draftId: nextDraft.id, status: "review", stage: "草稿调整已保存，等待审核", updatedAt: now() } : item)
  }));
  showToast(`草稿调整已保存（v${nextDraft.revision}）。`);
}

function moveDraftSection(jobId, chapterId, sectionId, direction) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  const draft = state.drafts?.find((item) => item.id === job?.draftId);
  if (!draft) return;
  const chapters = draft.chapters.map((chapter) => {
    if (chapter.id !== chapterId) return chapter;
    const sections = [...(chapter.sections || [])];
    const index = sections.findIndex((section) => section.id === sectionId);
    const nextIndex = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || nextIndex < 0 || nextIndex >= sections.length) return chapter;
    const reordered = sections.map((section, sectionIndex) => {
      if (sectionIndex === index) return sections[nextIndex];
      if (sectionIndex === nextIndex) return sections[index];
      return section;
    });
    return { ...chapter, sections: reordered };
  });
  const nextDraft = updateCourseDraft(draft, { chapters });
  store.update((current) => ({
    ...current,
    drafts: current.drafts.map((item) => item.id === draft.id ? nextDraft : item),
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, draftId: nextDraft.id, status: "review", stage: "草稿结构已调整，等待审核", updatedAt: now() } : item)
  }));
  showToast("课程结构已调整，请保存并重新检查。");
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

function setOutlineGroupsOpen(action, open) {
  const outline = action.closest(".course-outline");
  if (!outline) return;
  outline.querySelectorAll("details.outline-group").forEach((group) => {
    group.open = open;
  });
}

function handleClick(event) {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    const routePath = routeButton.dataset.route || "";
    navigate(routePath.startsWith("/") ? routePath : `/${routePath}`);
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const name = action.dataset.action;
  if (name === "open-search") { openSearchOverlay(); return; }
  if (name === "open-search-result") { closeSearchOverlay({ restoreFocus: false }); return; }
  if (name === "retry-search") { navigate(parseRoute()); return; }
  if (name === "return-route") {
    navigate(action.dataset.routePath || "/search");
    return;
  }
  if (name === "select-course") { store.update((state) => ({ ...state, selectedCourseId: action.dataset.courseId })); return; }
  if (name === "open-course" || name === "open-recent") { openCourse(action.dataset.courseId); return; }
  if (name === "expand-outline" || name === "collapse-outline") { setOutlineGroupsOpen(action, name === "expand-outline"); return; }
  if (name === "open-section") { openSection(action.dataset.courseId || action.dataset.sectionId, action.dataset.courseId ? action.dataset.sectionId : null); return; }
  if (name === "start-quiz") {
    quizSession = { quizId: action.dataset.quizId, index: 0, selected: [], checked: false, correct: false, recorded: false, focusId: null };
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
  if (name === "select-source") { selectedJobId = action.dataset.sourceId; navigate("/admin"); return; }
  if (name === "select-job" || name === "review-job") { selectedJobId = action.dataset.jobId; navigate({ name: "review", jobId: action.dataset.jobId }); return; }
  if (name === "retry-job") {
    const retryJob = store.getState().jobs.find((item) => item.id === action.dataset.jobId);
    selectedJobId = action.dataset.jobId;
    retrySourceId = retryJob?.sourceId || null;
    const input = document.getElementById("upload-files");
    if (input) { input.value = ""; input.click(); }
    showToast("请重新选择 PDF 内容源。");
    return;
  }
  if (name === "save-draft") { saveDraft(action.dataset.jobId); return; }
  if (name === "move-draft-section") { moveDraftSection(action.dataset.draftJobId, action.dataset.draftChapterId, action.dataset.draftSectionId, action.dataset.direction); return; }
  if (name === "approve-job" || name === "reject-job") {
    updateJobWithDecision(action.dataset.jobId, name === "approve-job" ? "approve" : "reject", document.getElementById("review-note")?.value.trim());
    return;
  }
  if (name === "publish-job") { handlePublishJob(action.dataset.jobId); return; }
  if (name === "open-library") {
    if (action.dataset.courseId) store.update((state) => ({ ...state, selectedCourseId: action.dataset.courseId }));
    navigate("/library");
    return;
  }
  if (name === "archive-job") { archiveJob(action.dataset.jobId); return; }
}

document.addEventListener("click", handleClick);
document.addEventListener("change", (event) => {
  if (event.target.id === "upload-files") handleFileUpload(event.target.files);
  if (event.target.dataset.action !== "search-filter") return;
  const route = parseRoute();
  if (route.name !== "search") return;
  const filterName = event.target.dataset.filterName;
  const nextRoute = {
    name: "search",
    query: route.query,
    typeFilter: filterName === "type" ? event.target.value : route.type,
    courseFilter: filterName === "course" ? event.target.value : route.courseId
  };
  navigate(nextRoute);
});
const globalSearch = document.getElementById("global-search");
globalSearch.addEventListener("input", handleGlobalSearchInput);
globalSearch.addEventListener("compositionstart", handleGlobalSearchCompositionStart);
globalSearch.addEventListener("compositionend", handleGlobalSearchCompositionEnd);
globalSearch.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  if (event.isComposing) return;
  event.preventDefault();
  const route = parseRoute();
  if (!event.target.value.trim()) {
    renderGlobalSearchPreview(route, store.getState());
    return;
  }
  closeSearchOverlay({ restoreFocus: false });
  navigate({
    name: "search",
    query: event.target.value,
    typeFilter: route.name === "search" ? route.type : "",
    courseFilter: route.name === "search" ? route.courseId : ""
  });
});
const searchOverlay = document.getElementById("search-overlay");
searchOverlay?.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (Date.now() < searchEscapeIgnoreCancelUntil) return;
  handleSearchEscape();
});
document.addEventListener("keydown", handleGlobalShortcut);
window.addEventListener("hashchange", () => {
  closeSearchOverlay({ restoreFocus: false });
  window.scrollTo({ top: 0, behavior: "auto" });
  render();
});
store.subscribe(render);
window.scrollTo({ top: 0, behavior: "auto" });
render();
