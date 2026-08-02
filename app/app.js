import {
  createStore,
  findCourse,
  findSection,
  findQuiz,
  getCourses,
  getRecentCourses,
  courseProgress,
  getLearningUnits,
  statusLabel,
  jobStatusLabel
} from "./store.js";

const store = createStore();
const appMain = document.getElementById("app-main");
const crumbLabel = document.getElementById("crumb-label");
const toast = document.getElementById("toast");

let activeFilter = "all";
let selectedJobId = null;
let toastTimer = null;
let quizSession = { quizId: null, index: 0, selected: [], checked: false, correct: false, recorded: false };
const processingTimers = new Map();

const routeLabels = { home: "学习首页", library: "内容库", reader: "正在阅读", quiz: "章节测验", admin: "内容管理" };

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function now() {
  return new Date().toISOString();
}

function formatDate(value) {
  if (!value) return "时间未记录";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "时间未记录" : date.toLocaleString("zh-CN", { hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function makeId(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function percent(rate) {
  return Math.round(Math.max(0, Math.min(1, Number(rate) || 0)) * 100);
}

function progressBar(rate, label = "阅读进度") {
  return `<div class="progress-track" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent(rate)}"><span style="width:${percent(rate)}%"></span></div>`;
}

function totalSections(course) {
  return flattenSections(course).length;
}

function flattenSections(course) {
  return getLearningUnits(course);
}

function publishedSectionContext(sectionId, state) {
  return getCourses(state)
    .filter((course) => course.status === "published")
    .map((course) => ({ course, match: findSection(course, sectionId) }))
    .find((item) => item.match?.section.status === "published") || null;
}

function courseActionLabel(progress) {
  if (!progress || progress.status === "notStarted") return "开始　→";
  if (progress.status === "completed") return "回顾　→";
  return "继续　→";
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "/home";
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(query);
  if (parts[0] === "library") return { name: "library" };
  if (parts[0] === "admin") return { name: "admin" };
  if (parts[0] === "read" && parts[1]) return { name: "reader", sectionId: parts[1] };
  if (parts[0] === "quiz" && parts[1]) return { name: "quiz", quizId: parts[1], sectionId: params.get("section") };
  return { name: "home" };
}

function navigate(path) {
  const target = path.startsWith("#") ? path : `#${path}`;
  if (window.location.hash === target) render();
  else window.location.hash = target;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function renderShell(route) {
  const activeRoute = route.name === "reader" || route.name === "quiz" ? "home" : route.name;
  document.querySelectorAll("[data-route]").forEach((button) => button.classList.toggle("active", button.dataset.route === activeRoute));
  crumbLabel.textContent = routeLabels[route.name] || routeLabels.home;
  document.getElementById("profile-name").textContent = store.getState().learner.displayName;
  document.getElementById("profile-domain").textContent = store.getState().learner.domain;
}

function render() {
  const route = parseRoute();
  renderShell(route);
  if (route.name === "library") appMain.innerHTML = renderLibrary();
  else if (route.name === "reader") appMain.innerHTML = renderReader(route.sectionId);
  else if (route.name === "quiz") appMain.innerHTML = renderQuiz(route);
  else if (route.name === "admin") appMain.innerHTML = renderAdmin();
  else appMain.innerHTML = renderHome();
}

function renderHome() {
  const state = store.getState();
  const recent = getRecentCourses(state).slice(0, 5);
  const rows = recent.length
    ? recent.map((course) => {
        const progress = courseProgress(state, course.id);
        return `<article class="recent-item">
          <div><div class="mono-label">${escapeHtml(course.domain.toUpperCase())}</div><h3>${escapeHtml(course.title)}</h3></div>
          <span class="recent-status">${escapeHtml(statusLabel(progress.status))}</span>
          ${progressBar(progress.completionRate)}
          <div class="recent-action"><button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button></div>
        </article>`;
      }).join("")
    : `<div class="home-empty"><p>还没有学习记录。去内容库选择一门课程，开始第一段阅读。</p><button class="text-button" data-route="library">进入内容库　→</button></div>`;

  return `<section class="screen" id="screen-home">
    <div class="home-intro"><div><div class="eyebrow">Study / Field</div><h1>学习首页</h1></div></div>
    <section class="home-section" aria-labelledby="recent-title">
      <div class="section-head"><h2 id="recent-title">最近学习</h2><button class="text-button" data-route="library">查看全部内容　→</button></div>
      <div class="recent-list">
        ${recent.length ? `<div class="recent-head"><span>内容</span><span>状态</span><span>进度</span><span></span></div>` : ""}
        ${rows}
      </div>
    </section>
  </section>`;
}

function renderLibrary() {
  const state = store.getState();
  const published = getCourses(state).filter((course) => course.status === "published");
  const visible = activeFilter === "all" ? published : published.filter((course) => course.domainKey === activeFilter);
  const selected = visible.find((course) => course.id === state.selectedCourseId) || visible[0] || null;
  const filters = [
    ["all", "全部"],
    ["computer", "计算机"],
    ["statistics", "统计学"],
    ["design", "设计"],
    ["security-audit", "信息系统审计"],
    ["agent-architecture", "Agent 架构"]
  ];
  return `<section class="screen" id="screen-library">
    <div class="screen-heading"><div><div class="eyebrow">Library</div><h1>内容库</h1></div><p>选择一门课程，从它的章节目录进入对应内容。</p></div>
    <div class="filter-row"><div class="filter-group" aria-label="课程领域筛选">${filters.map(([key, label]) => `<button class="filter-chip${activeFilter === key ? " active" : ""}" data-action="filter" data-filter="${key}" aria-pressed="${activeFilter === key}">${label}</button>`).join("")}</div><span class="small-label">已发布内容</span></div>
    ${visible.length ? `<div class="library-layout"><div class="library-list">${visible.map((course) => renderCourseRow(course, state)).join("")}</div>${renderCourseOutline(selected, state)}</div>` : `<div class="library-empty"><p>暂无可学习内容。已发布的课程会在这里出现。</p>${state.jobs.some((job) => job.status !== "published") ? `<button class="text-button" data-route="admin">查看内容管理　→</button>` : ""}</div>`}
  </section>`;
}

function renderCourseRow(course, state) {
  const progress = courseProgress(state, course.id);
  const selected = state.selectedCourseId === course.id;
  return `<article class="course-row${selected ? " selected" : ""}" data-course-id="${escapeHtml(course.id)}">
    <button class="course-summary" data-action="select-course" data-course-id="${escapeHtml(course.id)}" aria-pressed="${selected}"><h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p></button>
    <span class="course-status${progress.status === "reading" ? " current" : progress.status === "completed" ? " done" : ""}">${escapeHtml(statusLabel(progress.status))}</span>
    <button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button>
  </article>`;
}

function renderCourseOutline(course, state) {
  if (!course) return `<aside class="course-outline"><div class="mono-label">当前课程</div><h2>目录暂未准备好</h2><p>当前没有可以打开的已发布课程。</p></aside>`;
  const progress = courseProgress(state, course.id);
  const chapters = (course.chapters || []).filter((chapter) => chapter.status !== "archived");
  const sections = chapters.flatMap((chapter) => (chapter.sections || []).filter((section) => section.status === "published"));
  const learningUnits = flattenSections(course);
  const unitBySectionId = new Map(learningUnits.map((unit) => [unit.section.id, unit]));
  const currentSectionId = sections.some((section) => section.id === progress.sectionId) ? progress.sectionId : sections[0]?.id;
  if (!chapters.length || !sections.length) {
    return `<aside class="course-outline"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.domain)}</p><div class="home-empty">目录暂未准备好。</div></aside>`;
  }
  const chapterMarkup = chapters.map((chapter) => {
    const publishedSections = (chapter.sections || []).filter((section) => section.status === "published");
    const available = publishedSections.length > 0 && chapter.status !== "draft";
    return `<div class="outline-group${available ? "" : " pending"}"><div class="outline-chapter${available ? "" : " pending"}">${escapeHtml(chapter.title)}<span class="outline-status">${available ? "已发布" : "目录预览"}</span></div>${available ? `<div class="outline-children">${publishedSections.map((section) => { const unit = unitBySectionId.get(section.id); return `<button class="outline-item${section.id === currentSectionId ? " active" : ""}" data-action="open-section" data-section-id="${escapeHtml(section.id)}" aria-current="${section.id === currentSectionId ? "step" : "false"}"><span class="outline-index">${escapeHtml(unit?.unitLabel || "")}</span><span class="outline-title">${escapeHtml(section.title)}</span></button>`; }).join("")}</div>` : `<p class="outline-placeholder">${escapeHtml(chapter.summary || "正文尚未发布。")}</p>`}</div>`;
  }).join("");
  return `<aside class="course-outline" aria-label="当前课程目录"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.domain)}</p><div class="outline-tree">${chapterMarkup}</div><button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button></aside>`;
}

function renderReader(sectionId) {
  const state = store.getState();
  const match = publishedSectionContext(sectionId, state);
  if (!match) return renderNotFound("找不到这段内容", "它可能尚未发布、已经归档，或链接已经失效。");
  const { course, match: sectionMatch } = match;
  const { chapter, section } = sectionMatch;
  const progress = courseProgress(state, course.id);
  const sectionSequence = flattenSections(course);
  const currentUnit = sectionSequence.find((item) => item.section.id === section.id);
  const next = sectionSequence.findIndex((item) => item.section.id === section.id);
  const nextSection = sectionSequence[next + 1]?.section;
  const toc = (course.chapters || []).filter((item) => item.status !== "archived").map((item) => {
    const publishedSections = (item.sections || []).filter((child) => child.status === "published");
    return `<div class="toc-item section${item.id === chapter.id ? " active" : ""}">${escapeHtml(item.title)}</div>${publishedSections.length ? `<div class="toc-children">${publishedSections.map((child) => { const unit = sectionSequence.find((candidate) => candidate.section.id === child.id); return `<button class="toc-item${child.id === section.id ? " active" : ""}" data-action="open-section" data-section-id="${escapeHtml(child.id)}"><span class="toc-index">${escapeHtml(unit?.unitLabel || "")}</span><span class="toc-title">${escapeHtml(child.title)}</span></button>`; }).join("")}</div>` : `<div class="toc-pending">${escapeHtml(item.summary || "正文尚未发布。")}</div>`}`;
  }).join("");
  return `<section class="reader-screen" id="screen-reader">
    <div class="reader-top"><button class="back-button" data-route="library">←　返回内容库</button><div class="reader-title">${escapeHtml(course.title)}</div><div class="reader-progress"><span class="small-label">学习单元 ${escapeHtml(currentUnit?.unitLabel || "--")} / ${escapeHtml(currentUnit?.total || "0")}</span>${progressBar(progress.completionRate)}</div></div>
    <div class="reader-layout">
      <aside class="toc"><div class="toc-course"><strong>${escapeHtml(course.title)}</strong></div><div class="toc-list">${toc}</div></aside>
      <article class="reader-article"><h1>${escapeHtml(section.title)}</h1>${section.lead ? `<p class="article-lead">${escapeHtml(section.lead)}</p>` : ""}<div class="article-body">${(section.blocks || []).map(renderContentBlock).join("")}</div><div class="quiz-cta"><h3>理解检查</h3><button class="primary-button" data-action="start-quiz" data-quiz-id="${escapeHtml(section.quizId)}" data-section-id="${escapeHtml(section.id)}">开始理解检查　→</button></div><div class="reader-next">${nextSection ? `<button class="secondary-button" data-action="complete-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}" data-next-section-id="${escapeHtml(nextSection.id)}">读完，继续下一段　→</button>` : `<button class="secondary-button" data-action="complete-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}">标记为已读　→</button>`}</div></article>
    </div>
  </section>`;
}

function renderInlineText(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function renderRichBlockBody(body) {
  return String(body ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const lines = part.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.length === 1 && /^#{2,4}\s+/.test(lines[0])) {
        return `<h4>${renderInlineText(lines[0].replace(/^#{2,4}\s+/, ""))}</h4>`;
      }
      if (lines.length && lines.every((line) => /^[-*]\s+/.test(line))) {
        return `<ul>${lines.map((line) => `<li>${renderInlineText(line.replace(/^[-*]\s+/, ""))}</li>`).join("")}</ul>`;
      }
      if (lines.length && lines.every((line) => /^\d+\.\s+/.test(line))) {
        return `<ol>${lines.map((line) => `<li>${renderInlineText(line.replace(/^\d+\.\s+/, ""))}</li>`).join("")}</ol>`;
      }
      return `<p>${renderInlineText(part).replaceAll("\n", "<br />")}</p>`;
    })
    .join("");
}

function renderContentBlock(block) {
  if (block.type === "paragraph") return renderRichBlockBody(block.body);
  const content = block.type === "keypoints" && Array.isArray(block.items)
    ? `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : renderRichBlockBody(block.body);
  return `<section class="article-subsection"><h3>${escapeHtml(block.title || "")}</h3>${content}</section>`;
}

function renderQuiz(route) {
  const state = store.getState();
  const quiz = findQuiz(route.quizId);
  const context = route.sectionId ? publishedSectionContext(route.sectionId, state) : null;
  if (!quiz || !context || context.match.section.quizId !== quiz.id) return renderNotFound("找不到这组测验", "这组题目可能尚未发布，或已经被新的内容版本替换。");
  if (quizSession.quizId !== quiz.id) quizSession = { quizId: quiz.id, index: 0, selected: [], checked: false, correct: false, recorded: false };
  const question = quiz.questions[quizSession.index];
  const selected = new Set(quizSession.selected);
  const reflection = question.type === "reflection";
  const sectionSequence = context ? flattenSections(context.course) : [];
  const currentUnit = sectionSequence.find((item) => item.section.id === route.sectionId);
  const hasNextSection = sectionSequence.findIndex((item) => item.section.id === route.sectionId) < sectionSequence.length - 1;
  const feedback = quizSession.checked
    ? reflection
      ? `<div class="feedback visible correct"><strong>参考判断</strong><p>${escapeHtml(question.correctAnswer)}</p><p>${escapeHtml(question.explanation)}</p></div>`
      : `<div class="feedback visible ${quizSession.correct ? "correct" : "incorrect"}"><strong>${quizSession.correct ? "答对了 · 这个概念已经站稳。" : "还差一点 · 看看为什么。"}</strong><p>${escapeHtml(question.explanation)}</p></div>`
    : "";
  const answerAction = quizSession.checked ? "next-question" : "check-quiz";
  const answerLabel = quizSession.checked
    ? (quizSession.index === quiz.questions.length - 1 ? (hasNextSection ? "继续下一段　→" : "完成课程　→") : "下一题　→")
    : (reflection ? "查看参考判断　→" : "检查答案　→");
  const answerList = reflection
    ? ""
    : `<div class="answer-list" role="group" aria-label="答案选项">${question.options.map((option, index) => `<button class="answer-option${selected.has(index) ? " selected" : ""}${quizSession.checked && question.correct.includes(index) ? " correct" : ""}${quizSession.checked && selected.has(index) && !question.correct.includes(index) ? " incorrect" : ""}" data-action="answer" data-answer-index="${index}" aria-pressed="${selected.has(index)}"><span class="answer-index">${String.fromCharCode(65 + index)}</span><span class="answer-copy">${escapeHtml(option)}</span></button>`).join("")}</div>`;
  return `<section class="screen" id="screen-quiz"><div class="quiz-wrap"><div class="quiz-heading"><div class="quiz-course">${escapeHtml(quiz.title.split("·")[0])}</div><div class="quiz-meta"><span class="small-label">学习单元 ${escapeHtml(currentUnit?.unitLabel || "--")} / ${escapeHtml(currentUnit?.total || "0")}</span><span class="small-label">第 ${quizSession.index + 1} 题 / 共 ${quiz.questions.length} 题</span></div></div><div class="quiz-progress">${progressBar((quizSession.index + 1) / quiz.questions.length, "测验进度")}</div><div class="quiz-card"><div class="question-type">${escapeHtml(question.typeLabel)}</div><h1 class="question-text">${escapeHtml(question.prompt)}</h1>${answerList}${feedback}<div class="quiz-actions"><button class="quiet-button" data-action="quiz-back" data-section-id="${escapeHtml(route.sectionId || "")}">←　回到阅读</button><button class="primary-button" data-action="${answerAction}">${answerLabel}</button></div></div></div></section>`;
}

function renderAdmin() {
  const state = store.getState();
  const jobs = state.jobs;
  const selected = jobs.find((job) => job.id === selectedJobId) || null;
  return `<section class="screen" id="screen-admin"><div class="screen-heading"><div><div class="eyebrow">Admin workspace · content pipeline</div><h1>内容管理</h1></div><p>提供原始材料，抽检生成结果，确认发布。学习者只会看到审核通过的内容版本。</p></div><div class="upload-panel"><div><h3>添加内容源</h3><p>选择 PDF 后会创建一个处理任务。第一版使用本地确定性演示处理，不会在学习过程中调用模型。</p></div><div class="upload-controls"><label class="primary-button" for="upload-files">上传 PDF　＋</label><input class="upload-input" id="upload-files" type="file" accept="application/pdf,.pdf" multiple /></div></div><div class="admin-toolbar"><h2>处理队列</h2><span class="small-label">${jobs.length ? `${jobs.length} 个内容源` : "暂无内容源"}</span></div>${jobs.length ? `<div class="admin-table">${jobs.map(renderJobRow).join("")}</div>` : `<div class="admin-empty">还没有内容源。上传 PDF 后，处理任务会出现在这里。</div>`}${renderReviewDrawer(selected)}</section>`;
}

function renderJobRow(job) {
  const action = job.status === "failed" ? "重新提交　→" : job.status === "review" ? "审核　→" : job.status === "approved" ? "发布　→" : "查看　→";
  const actionName = job.status === "failed" ? "retry-job" : "select-job";
  const progressCopy = job.status === "processing" ? `${job.progress}%` : formatDate(job.updatedAt);
  return `<div class="admin-row"><div><h3>${escapeHtml(job.sourceTitle)}</h3><p>${escapeHtml(job.stage)} · ${progressCopy}</p>${job.error ? `<div class="job-error">${escapeHtml(job.error)}</div>` : ""}</div><span class="status ${escapeHtml(job.status)}">${escapeHtml(jobStatusLabel(job.status))}</span><button class="text-button" data-action="${actionName}" data-job-id="${escapeHtml(job.id)}">${action}</button></div>`;
}

function renderReviewDrawer(job) {
  if (!job) return "";
  const summary = job.artifactSummary || { chapters: 0, concepts: 0, glossary: 0, explanations: 0, examples: 0, keypoints: 0, misconceptions: 0, quizzes: 0, missing: [] };
  const state = store.getState();
  const linkedCourse = findCourse(job.courseId, state);
  const canApprove = job.status === "review";
  const canPublish = job.status === "approved";
  const canArchive = job.status === "published";
  const missing = Array.isArray(summary.missing) ? summary.missing : [];
  const title = job.status === "published" ? "查看已发布内容" : job.status === "archived" ? "查看已归档内容" : `审核 ${job.sourceTitle}`;
  return `<section class="review-drawer" aria-labelledby="review-title"><h3 id="review-title">${escapeHtml(title)}</h3><p>${escapeHtml(job.note || "处理结果已准备好，请检查内容结构和题目解释后再决定下一步。")}</p><div class="review-summary"><span>章节 ${summary.chapters}</span><span>概念 ${summary.concepts}</span><span>术语 ${summary.glossary || 0}</span><span>解释 ${summary.explanations || 0}</span><span>例子 ${summary.examples || 0}</span><span>要点 ${summary.keypoints || 0}</span><span>误区 ${summary.misconceptions || 0}</span><span>测验题 ${summary.quizzes}</span><span>来源 ${escapeHtml(job.fileName || "本地内容源")}</span><span>内容版本 ${escapeHtml(linkedCourse?.releaseVersion || job.releaseVersion || "待生成")}</span><span>更新时间 ${escapeHtml(formatDate(job.updatedAt))}</span></div>${linkedCourse ? `<div class="review-linked">关联课程：${escapeHtml(linkedCourse.title)} · 发布标识 ${escapeHtml(linkedCourse.releaseId || "未记录")}</div>` : ""}${missing.length ? `<div class="job-missing">缺失产物：${missing.map((item) => escapeHtml(item)).join("、")}</div>` : ""}${job.reviewNote ? `<div class="review-note-copy">审核说明：${escapeHtml(job.reviewNote)}</div>` : ""}${canApprove ? `<div class="review-note"><label for="review-note">审核说明</label><textarea id="review-note" rows="3" placeholder="记录本次抽检结论或需要补充的地方">${escapeHtml(job.reviewNote || "")}</textarea></div>` : ""}<div class="review-actions">${canApprove ? `<button class="secondary-button" data-action="reject-job" data-job-id="${escapeHtml(job.id)}">退回</button>` : ""}${canApprove ? `<button class="primary-button" data-action="approve-job" data-job-id="${escapeHtml(job.id)}">批准审核　→</button>` : ""}${canPublish ? `<button class="primary-button" data-action="publish-job" data-job-id="${escapeHtml(job.id)}">发布版本　→</button>` : ""}${canArchive ? `<button class="secondary-button" data-action="archive-job" data-job-id="${escapeHtml(job.id)}">归档版本</button>` : ""}</div></section>`;
}

function renderNotFound(title, copy) {
  return `<section class="screen"><div class="not-found"><div class="eyebrow">Content unavailable</div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(copy)}</p><button class="primary-button" data-route="library">返回内容库　→</button></div></section>`;
}

function updateProgress(courseId, sectionId, updater = (item) => item) {
  const result = store.update((state) => {
    const previous = courseProgress(state, courseId);
    const course = findCourse(courseId, state);
    return { ...state, progress: { ...state.progress, [courseId]: updater({ ...previous, learnerId: state.learner.id, courseId, sectionId, releaseId: course?.releaseId || previous.releaseId || null, releaseVersion: course?.releaseVersion || previous.releaseVersion || null }) } };
  });
  if (!result.persisted) showToast("本次进度暂未保存，但当前内容仍可继续阅读。");
}

function openSection(sectionId) {
  const state = store.getState();
  const match = publishedSectionContext(sectionId, state);
  if (!match) {
    showToast("这段内容暂时无法打开，可能尚未发布或已经归档。");
    return;
  }
  updateProgress(match.course.id, sectionId, (previous) => ({ ...previous, status: previous.status === "completed" ? "completed" : "reading", lastPosition: "section-start", lastOpenedAt: now() }));
  navigate(`/read/${encodeURIComponent(sectionId)}`);
}

function openCourse(courseId) {
  const state = store.getState();
  const course = findCourse(courseId, state);
  if (!course || course.status !== "published") {
    showToast("这门课程当前不可用。");
    return;
  }
  const progress = courseProgress(state, course.id);
  const sections = flattenSections(course);
  const saved = sections.find((item) => item.section.id === progress.sectionId)?.section;
  const target = saved || sections[0]?.section;
  if (!target) {
    showToast("这门课程的目录暂未准备好。");
    return;
  }
  openSection(target.id);
}

function completeSection(courseId, sectionId, nextSectionId) {
  const state = store.getState();
  const course = findCourse(courseId, state);
  const total = totalSections(course);
  updateProgress(courseId, sectionId, (previous) => {
    const completed = new Set(previous.completedSectionIds || []);
    completed.add(sectionId);
    const completedSectionIds = Array.from(completed);
    return { ...previous, completedSectionIds, completionRate: total ? completedSectionIds.length / total : 0, status: completedSectionIds.length >= total ? "completed" : "reading", lastPosition: "section-complete", lastOpenedAt: now() };
  });
  if (nextSectionId) {
    showToast("已记录这段阅读，继续下一段。");
    openSection(nextSectionId);
  } else {
    showToast("这门课程的内容已经读完。");
    navigate("/home");
  }
}

function selectAnswer(index) {
  const quiz = findQuiz(quizSession.quizId);
  const question = quiz?.questions[quizSession.index];
  if (!question || quizSession.checked) return;
  const current = new Set(quizSession.selected);
  if (question.type === "multiple") {
    if (current.has(index)) current.delete(index); else current.add(index);
  } else {
    current.clear();
    current.add(index);
  }
  quizSession.selected = Array.from(current).sort((a, b) => a - b);
  render();
}

function checkQuiz() {
  const quiz = findQuiz(quizSession.quizId);
  const question = quiz?.questions[quizSession.index];
  if (!question) return;
  const reflection = question.type === "reflection";
  if (!reflection && !quizSession.selected.length) {
    showToast("先选择一个答案，再检查理解。");
    return;
  }
  const expected = [...question.correct].sort((a, b) => a - b);
  const selected = reflection ? [] : [...quizSession.selected].sort((a, b) => a - b);
  quizSession.correct = reflection ? null : expected.length === selected.length && expected.every((value, index) => value === selected[index]);
  quizSession.checked = true;
  if (!quizSession.recorded) {
    quizSession.recorded = true;
    const state = store.getState();
    const context = publishedSectionContext(parseRoute().sectionId, state);
    try {
      const result = store.update((current) => ({ ...current, attempts: [...current.attempts, { id: makeId("attempt"), learnerId: current.learner.id, courseId: context?.course.id || quiz.courseId, sectionId: context?.match.section.id || null, quizId: quiz.id, questionId: question.id, answer: reflection ? null : selected, isCorrect: reflection ? null : quizSession.correct, answeredAt: now(), version: quiz.version, releaseId: context?.course.releaseId || null, releaseVersion: context?.course.releaseVersion || quiz.version }] }));
      if (!result.persisted) showToast("答案已检查，但答题记录暂未保存。你可以继续完成测验。");
    } catch {
      quizSession.recorded = false;
      showToast("答案已检查，但答题记录暂未保存。你可以重试提交。");
      render();
    }
  } else render();
}

function nextQuizQuestion(route) {
  const quiz = findQuiz(quizSession.quizId);
  if (!quiz) return;
  if (quizSession.index < quiz.questions.length - 1) {
    quizSession = { ...quizSession, index: quizSession.index + 1, selected: [], checked: false, correct: false, recorded: false };
    render();
    return;
  }
  if (route.sectionId) {
    const nextSection = completeSectionForQuiz(route.sectionId);
    if (nextSection) {
      showToast("这一段已经完成，继续下一段。");
      openSection(nextSection.id);
      return;
    }
  }
  showToast("课程内容已经读完。");
  navigate("/home");
}

function completeSectionForQuiz(sectionId) {
  const state = store.getState();
  const match = publishedSectionContext(sectionId, state);
  if (!match) return;
  const total = totalSections(match.course);
  updateProgress(match.course.id, sectionId, (previous) => {
    const completed = new Set(previous.completedSectionIds || []);
    completed.add(sectionId);
    const completedSectionIds = Array.from(completed);
    return { ...previous, completedSectionIds, completionRate: total ? completedSectionIds.length / total : 0, status: completedSectionIds.length >= total ? "completed" : "reading", lastPosition: "section-complete", lastOpenedAt: now() };
  });
  const sequence = flattenSections(match.course);
  const currentIndex = sequence.findIndex((item) => item.section.id === sectionId);
  return sequence[currentIndex + 1]?.section || null;
}

function uploadJobFor(file, overrides = {}) {
  return {
    id: makeId("job"),
    sourceId: `source-${makeId("upload")}`,
    sourceTitle: `《${file.name.replace(/\.pdf$/i, "")}》`,
    fileName: file.name,
    status: "processing",
    stage: "正在读取 PDF",
    progress: 8,
    courseId: null,
    releaseVersion: "v1.0",
    note: "内容源已接收，正在进行本地预处理演示。",
    artifactSummary: { chapters: 0, concepts: 0, glossary: 0, explanations: 0, examples: 0, keypoints: 0, misconceptions: 0, quizzes: 0, missing: [] },
    updatedAt: now(),
    ...overrides
  };
}

function persistJob(job) {
  selectedJobId = job.id;
  store.update((state) => ({ ...state, jobs: [job, ...state.jobs] }));
}

async function isReadablePdf(file) {
  try {
    return (await file.slice(0, 5).text()) === "%PDF-";
  } catch {
    return false;
  }
}

async function handleFileUpload(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  let processingCount = 0;
  for (const file of files) {
    const state = store.getState();
    const duplicate = state.jobs.find((job) => job.fileName === file.name && !["failed", "archived"].includes(job.status));
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const sizeError = file.size > 100 * 1024 * 1024;
    if (duplicate) {
      persistJob(uploadJobFor(file, { status: "failed", stage: "重复内容源", progress: 0, courseId: duplicate.courseId || null, error: "已存在相同文件名的内容源，请确认是否要创建新版本。", note: "未覆盖已存在的内容版本。" }));
      showToast(`${file.name} 已存在内容源，未覆盖已发布版本。`);
      continue;
    }
    if (!isPdf) {
      persistJob(uploadJobFor(file, { status: "failed", stage: "上传校验失败", progress: 0, error: "文件格式不是 PDF，请重新选择 PDF 文件。", note: "此任务未进入内容处理。" }));
      showToast(`${file.name} 不是 PDF，请重新选择。`);
      continue;
    }
    if (sizeError) {
      persistJob(uploadJobFor(file, { status: "failed", stage: "上传校验失败", progress: 0, error: "文件超过 100 MB 限制，请压缩后重新提交。", note: "此任务未进入内容处理。" }));
      showToast(`${file.name} 超过 100 MB，请重新选择。`);
      continue;
    }
    if (!(await isReadablePdf(file))) {
      persistJob(uploadJobFor(file, { status: "failed", stage: "内容读取失败", progress: 0, error: "PDF 文件内容无法读取，可能已损坏，请重新导出后提交。", note: "此任务未进入内容处理。" }));
      showToast(`${file.name} 内容无法读取，请重新提交。`);
      continue;
    }
    const job = uploadJobFor(file);
    persistJob(job);
    const timer = window.setTimeout(() => finishLocalJob(job.id), 900);
    processingTimers.set(job.id, timer);
    processingCount += 1;
  }
  if (processingCount) showToast(`${processingCount} 个内容处理任务已创建。`);
}

function finishLocalJob(jobId) {
  processingTimers.delete(jobId);
  store.update((state) => ({ ...state, jobs: state.jobs.map((job) => job.id === jobId ? { ...job, status: "review", stage: "等待人工审核", progress: 100, note: "本地预处理演示已完成，请检查内容结构后再批准。", artifactSummary: { chapters: 1, concepts: 5, glossary: 5, explanations: 5, examples: 3, keypoints: 5, misconceptions: 2, quizzes: 3, missing: [] }, updatedAt: now() } : job) }));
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
        aids: { clear: "已发布内容可以被反复阅读，不需要在学习时重新生成。", example: "课程、章节和小节都来自当前发布版本。", why: "明确版本边界可以让阅读、测验和学习记录保持一致。" },
        relatedConcepts: ["Content Release", "Review", "Published"],
        quizId: "quiz-generated-placeholder"
      }]
    }]
  };
}

function handlePublishJob(jobId) {
  const state = store.getState();
  const job = state.jobs.find((item) => item.id === jobId);
  if (!job || job.status !== "approved") {
    showToast("请先批准内容，再发布版本。");
    return;
  }
  const existingCourse = job.courseId ? findCourse(job.courseId, state) : null;
  const generatedCourse = existingCourse ? null : generatedCourseFor(job);
  const existingCustomCourse = existingCourse && state.customCourses.some((course) => course.id === existingCourse.id);
  const publishedCourseId = existingCourse?.id || generatedCourse?.id;
  if (!publishedCourseId) {
    showToast("当前任务缺少可发布的课程结构，请先补齐审核产物。");
    return;
  }
  const releaseVersion = existingCourse?.releaseVersion || generatedCourse?.releaseVersion || job.releaseVersion || "v1.0";
  store.update((current) => ({
    ...current,
    customCourses: generatedCourse
      ? [...(current.customCourses || []).filter((item) => item.id !== generatedCourse.id), generatedCourse]
      : existingCustomCourse
        ? current.customCourses.map((course) => course.id === publishedCourseId ? { ...course, status: "published", releaseVersion } : course)
        : current.customCourses,
    courseOverrides: existingCourse && !existingCustomCourse
      ? { ...current.courseOverrides, [publishedCourseId]: { ...(current.courseOverrides?.[publishedCourseId] || {}), status: "published", releaseVersion } }
      : current.courseOverrides,
    jobs: current.jobs.map((item) => item.id === jobId ? { ...item, status: "published", stage: "当前内容版本已发布", note: "当前版本已完成审核并对学习者可见。", courseId: publishedCourseId, releaseVersion, updatedAt: now() } : item)
  }));
  showToast("内容已发布，学习者现在可以在内容库中看到它。");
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
  if (name === "profile") { showToast("这是当前学习者资料：林默 · 单用户原型数据。"); return; }
  if (name === "filter") { activeFilter = action.dataset.filter; render(); return; }
  if (name === "select-course") { store.update((state) => ({ ...state, selectedCourseId: action.dataset.courseId })); return; }
  if (name === "open-course" || name === "open-recent") { openCourse(action.dataset.courseId); return; }
  if (name === "open-section") { openSection(action.dataset.sectionId); return; }
  if (name === "start-quiz") { quizSession = { quizId: action.dataset.quizId, index: 0, selected: [], checked: false, correct: false, recorded: false }; navigate(`/quiz/${action.dataset.quizId}?section=${encodeURIComponent(action.dataset.sectionId)}`); return; }
  if (name === "complete-section") { completeSection(action.dataset.courseId, action.dataset.sectionId, action.dataset.nextSectionId); return; }
  if (name === "answer") { selectAnswer(Number(action.dataset.answerIndex)); return; }
  if (name === "check-quiz") { checkQuiz(); return; }
  if (name === "next-question") { nextQuizQuestion(parseRoute()); return; }
  if (name === "quiz-back") { action.dataset.sectionId ? navigate(`/read/${encodeURIComponent(action.dataset.sectionId)}`) : navigate("/library"); return; }
  if (name === "select-job") { selectedJobId = action.dataset.jobId; render(); return; }
  if (name === "retry-job") {
    selectedJobId = action.dataset.jobId;
    const input = document.getElementById("upload-files");
    if (input) {
      input.value = "";
      input.click();
    }
    showToast("请重新选择 PDF 内容源。");
    return;
  }
  if (name === "approve-job") {
    const reviewNote = document.getElementById("review-note")?.value.trim();
    store.update((state) => ({ ...state, jobs: state.jobs.map((job) => job.id === action.dataset.jobId ? { ...job, status: "approved", stage: "已批准，等待发布", note: "审核已批准，可以发布当前内容版本。", reviewNote: reviewNote || job.reviewNote || "审核已批准。", updatedAt: now() } : job) }));
    showToast("审核已批准，可以发布当前版本。");
    return;
  }
  if (name === "reject-job") {
    const reviewNote = document.getElementById("review-note")?.value.trim();
    store.update((state) => ({ ...state, jobs: state.jobs.map((job) => job.id === action.dataset.jobId ? { ...job, status: "review", stage: "已退回，等待修改", note: "内容已退回，请补充审核意见后重新检查。", reviewNote: reviewNote || "请补充审核说明后重新检查。", updatedAt: now() } : job) }));
    showToast("内容已退回审核队列。");
    return;
  }
  if (name === "publish-job") { handlePublishJob(action.dataset.jobId); return; }
  if (name === "archive-job") {
    const state = store.getState();
    const job = state.jobs.find((item) => item.id === action.dataset.jobId);
    if (!job || job.status !== "published") {
      showToast("只有已发布版本可以归档。");
      return;
    }
    const isCustomCourse = job.courseId && state.customCourses.some((course) => course.id === job.courseId);
    store.update((current) => ({
      ...current,
      customCourses: isCustomCourse ? current.customCourses.map((course) => course.id === job.courseId ? { ...course, status: "archived" } : course) : current.customCourses,
      courseOverrides: job.courseId && !isCustomCourse ? { ...current.courseOverrides, [job.courseId]: { ...(current.courseOverrides?.[job.courseId] || {}), status: "archived" } } : current.courseOverrides,
      jobs: current.jobs.map((item) => item.id === job.id ? { ...item, status: "archived", stage: "当前内容版本已归档", note: "该版本已归档，学习者不能从内容库重新开始。", updatedAt: now() } : item)
    }));
    showToast("内容版本已归档，学习记录仍会保留。");
    return;
  }
}

document.addEventListener("click", handleClick);
document.addEventListener("change", (event) => {
  if (event.target.id === "upload-files") handleFileUpload(event.target.files);
});
document.getElementById("global-search").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.value.trim()) showToast("搜索功能将在后续版本开放，当前可先从内容库选择课程。");
});
window.addEventListener("hashchange", () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  render();
});
store.subscribe(render);
window.scrollTo({ top: 0, behavior: "auto" });
render();
