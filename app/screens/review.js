import { buildContentManagementViewModel, getLifecycleCapabilities } from "../domain/content-management.js";
import { getJobMissingArtifacts } from "../domain/jobs.js";
import { jobStatusLabel, statusClass } from "../ui/status.js";
import { escapeHtml, formatDate } from "../ui/common.js";

function summaryValue(summary, key) {
  return Number(summary?.[key]) || 0;
}

function courseStructureCounts(course) {
  const chapters = Array.isArray(course?.chapters) ? course.chapters : [];
  const sections = chapters.flatMap((chapter) => Array.isArray(chapter?.sections) ? chapter.sections : []);
  const blocks = sections.flatMap((section) => Array.isArray(section?.blocks) ? section.blocks : []);
  const quizzes = sections.filter((section) => section?.quizId || section?.quiz).length || (Array.isArray(course?.quizzes) ? course.quizzes.length : 0);
  return { chapters: chapters.length, learningUnits: sections.length, contentBlocks: blocks.length, quizzes };
}

function renderArtifactSummary(summary, course) {
  const fallback = courseStructureCounts(course);
  const learningUnits = summaryValue(summary, "learningUnits") || summaryValue(summary, "sections") || summaryValue(summary, "units") || fallback.learningUnits;
  const contentBlocks = summaryValue(summary, "contentBlocks") || summaryValue(summary, "blocks") || summaryValue(summary, "explanations") || fallback.contentBlocks;
  return `<div class="content-artifact-summary" aria-label="生成产物摘要">
    <span>章节 ${summaryValue(summary, "chapters") || fallback.chapters}</span>
    <span>学习单元 ${learningUnits}</span>
    <span>正文块 ${contentBlocks}</span>
    <span>理解检查 ${summaryValue(summary, "quizzes") || fallback.quizzes}</span>
  </div>`;
}

function renderBlockPreview(block) {
  const body = Array.isArray(block?.items) ? block.items.join("；") : block?.body || "";
  return `<div class="content-preview-block"><span class="mono-label">${escapeHtml(block?.type || "正文")}</span><p>${escapeHtml(body)}</p></div>`;
}

function renderChapterPreview(course, editable = false, jobId = "") {
  return `<div class="content-course-structure" aria-label="课程章节结构">${(course?.chapters || []).map((chapter, chapterIndex) => `<details class="content-preview-chapter" open><summary><span class="mono-label">${String(chapterIndex + 1).padStart(2, "0")}</span>${editable ? `<input class="content-draft-input content-draft-chapter" data-draft-job-id="${escapeHtml(jobId)}" data-draft-chapter-id="${escapeHtml(chapter.id)}" value="${escapeHtml(chapter.title || "")}" aria-label="章节标题" />` : `<strong>${escapeHtml(chapter.title || "未命名章节")}</strong>`}</summary><div class="content-preview-units">${(chapter.sections || []).map((section, sectionIndex) => `<div class="content-preview-unit"><div class="content-preview-unit-head"><span class="mono-label">${String(sectionIndex + 1).padStart(2, "0")}</span>${editable ? `<input class="content-draft-input content-draft-section" data-draft-job-id="${escapeHtml(jobId)}" data-draft-chapter-id="${escapeHtml(chapter.id)}" data-draft-section-id="${escapeHtml(section.id)}" value="${escapeHtml(section.title || "")}" aria-label="学习单元标题" />` : `<strong>${escapeHtml(section.title || "未命名学习单元")}</strong>`}${editable ? `<span class="content-draft-move"><button class="outline-control" type="button" data-action="move-draft-section" data-direction="up" data-draft-job-id="${escapeHtml(jobId)}" data-draft-chapter-id="${escapeHtml(chapter.id)}" data-draft-section-id="${escapeHtml(section.id)}" aria-label="上移学习单元">↑</button><button class="outline-control" type="button" data-action="move-draft-section" data-direction="down" data-draft-job-id="${escapeHtml(jobId)}" data-draft-chapter-id="${escapeHtml(chapter.id)}" data-draft-section-id="${escapeHtml(section.id)}" aria-label="下移学习单元">↓</button></span>` : ""}</div>${section.lead ? `<p class="content-preview-lead">${escapeHtml(section.lead)}</p>` : ""}<div class="content-preview-blocks">${(section.blocks || []).map((block, blockIndex) => editable ? `<label class="content-draft-block"><span class="mono-label">${escapeHtml(block.type || "正文")}</span><textarea data-draft-job-id="${escapeHtml(jobId)}" data-draft-chapter-id="${escapeHtml(chapter.id)}" data-draft-section-id="${escapeHtml(section.id)}" data-draft-block-index="${blockIndex}" rows="3">${escapeHtml(Array.isArray(block.items) ? block.items.join("\n") : block.body || "")}</textarea></label>` : renderBlockPreview(block)).join("")}</div><div class="content-preview-quiz"><span class="mono-label">理解检查</span><span>${section.quizId || section.quiz ? "已生成" : "缺失"}</span></div></div>`).join("")}</div></details>`).join("")}</div>`;
}

function renderQuizEditor(draft, jobId) {
  const quizzes = Array.isArray(draft?.quizzes) ? draft.quizzes : [];
  if (!quizzes.length) return `<div class="content-preview-quiz content-state-error" role="alert"><span class="mono-label">理解检查</span><span>缺失</span></div>`;
  return `<div class="content-draft-quizzes"><div class="mono-label">理解检查</div>${quizzes.map((quiz, quizIndex) => `<div class="content-draft-quiz"><strong>${escapeHtml(quiz.title || `理解检查 ${quizIndex + 1}`)}</strong>${(quiz.questions || []).map((question, questionIndex) => `<div class="content-draft-question"><label>问题<textarea data-draft-job-id="${escapeHtml(jobId)}" data-draft-quiz-index="${quizIndex}" data-draft-question-index="${questionIndex}" data-draft-quiz-prompt rows="3">${escapeHtml(question.prompt || "")}</textarea></label><label>参考答案<textarea data-draft-job-id="${escapeHtml(jobId)}" data-draft-quiz-index="${quizIndex}" data-draft-question-index="${questionIndex}" data-draft-quiz-reference rows="3">${escapeHtml(question.referenceAnswer || "")}</textarea></label></div>`).join("")}</div>`).join("")}</div>`;
}

function renderDraftEditor(draft, job) {
  return `<div class="content-draft-editor" data-draft-editor="${escapeHtml(draft.id)}">
    <div class="content-draft-fields">
      <label>课程标题<input class="content-draft-input" data-draft-job-id="${escapeHtml(job.id)}" data-draft-title value="${escapeHtml(draft.title || "")}" /></label>
      <label>课程简介<textarea class="content-draft-input" data-draft-job-id="${escapeHtml(job.id)}" data-draft-description rows="3">${escapeHtml(draft.description || "")}</textarea></label>
    </div>
    ${renderChapterPreview(draft, true, job.id)}
    ${renderQuizEditor(draft, job.id)}
    <div class="content-draft-actions"><button class="secondary-button" type="button" data-action="save-draft" data-job-id="${escapeHtml(job.id)}">保存调整</button></div>
  </div>`;
}

function renderCoursePreview(course, summary, source, { editable = false, job = null } = {}) {
  const draft = editable ? course : null;
  return `<div class="content-course-preview">
    ${renderArtifactSummary(summary, course)}
    <div class="content-source-meta"><span>来源文件：${escapeHtml(source.fileName || "未记录")}</span><span>更新时间：${escapeHtml(formatDate(source.updatedAt))}</span>${draft ? `<span>草稿修订：v${escapeHtml(draft.revision)}</span>` : source.releaseVersion ? `<span>发布版本：${escapeHtml(source.releaseVersion)}</span>` : ""}</div>
    ${editable && job ? renderDraftEditor(draft, job) : renderChapterPreview(course, false)}
  </div>`;
}

function renderStateCopy(source, state) {
  if (state === "processing-without-artifact") return `<div class="content-state-copy"><h3>正在生成课程</h3><p>${escapeHtml(source.stage || "课程正在生成。")}。当前还没有可预览的课程内容，稍后回来即可查看最新状态。</p></div>`;
  if (state === "no-effective-content") return `<div class="content-state-copy content-state-error" role="alert"><h3>没有生成可用的课程内容</h3><p>${escapeHtml(source.error || "章节、正文或理解检查没有形成完整产物。")}</p><p>失败阶段：${escapeHtml(source.errorStage || source.stage || "生成结果检查")}</p></div>`;
  if (state === "failed") return `<div class="content-state-copy content-state-error" role="alert"><h3>课程生成失败</h3><p>${escapeHtml(source.error || "课程生成没有完成。")}</p><p>失败阶段：${escapeHtml(source.errorStage || source.stage || "内容生成")}</p></div>`;
  return "";
}

function renderActions(source, viewModel) {
  const capabilities = viewModel.capabilities || getLifecycleCapabilities(source, viewModel.currentDraft, viewModel.currentRelease);
  const blockers = viewModel.currentDraft ? (viewModel.currentDraft.artifactSummary?.missing || []) : [];
  if (source.status === "processing") return "";
  if (source.status === "failed") return `<div class="content-actions"><button class="secondary-button" type="button" data-action="retry-job" data-job-id="${escapeHtml(source.id)}">重新导入 PDF　→</button></div>`;
  if (source.status === "review") return `<div class="content-actions"><textarea class="review-note" id="review-note" data-review-job-id="${escapeHtml(source.id)}" rows="3" placeholder="记录本次抽检结论或需要补充的地方">${escapeHtml(viewModel.currentDraft?.reviewNote || source.reviewNote || "")}</textarea><div class="content-action-row">${capabilities.canApprove ? `<button class="secondary-button" type="button" data-action="reject-job" data-job-id="${escapeHtml(source.id)}">退回修改</button><button class="primary-button" type="button" data-action="approve-job" data-job-id="${escapeHtml(source.id)}">批准当前版本　→</button>` : `<span class="content-blockers" role="status">${escapeHtml(blockers.length ? `暂不能批准：${blockers.join("、")}` : "课程草稿尚未准备好。")}</span>`}</div></div>`;
  if (source.status === "approved") return `<div class="content-actions"><p class="content-state-note">当前版本已通过人工审核，发布后才会进入内容库。</p>${capabilities.canPublish ? `<button class="primary-button" type="button" data-action="publish-job" data-job-id="${escapeHtml(source.id)}">发布版本　→</button>` : `<span class="content-blockers" role="status">当前版本不能发布。</span>`}</div>`;
  if (source.status === "published") return `<div class="content-actions"><p class="content-state-note">该版本已经发布，学习者只会看到这个已发布快照。</p><button class="primary-button" type="button" data-action="open-library" data-course-id="${escapeHtml(source.courseId || "")}">在内容库查看　→</button></div>`;
  if (source.status === "archived") return `<div class="content-actions"><p class="content-state-note">这是历史归档版本，当前不对学习者开放。</p></div>`;
  return "";
}

export function renderReviewDrawer({ state, job, viewModel = null }) {
  const model = viewModel || buildContentManagementViewModel(state, job?.sourceId || job?.id || null);
  const source = job || model.currentSource;
  if (!source) return `<aside class="content-current-column" aria-label="当前课程"><div class="content-current-header"><div class="mono-label">当前课程</div><h2>还没有课程来源</h2><p>导入 PDF 后，课程生成状态和当前版本会显示在这里。</p></div><div class="content-current-empty"><h3>等待导入课程来源</h3><p>先导入一个 PDF，再从生成结果进入预览、调整、审批和发布。</p></div></aside>`;

  const draft = model.currentDraft;
  const course = model.currentCoursePreview;
  const title = draft?.title || course?.title || source.sourceTitle || "未命名课程来源";
  const description = draft?.description || course?.description || "课程内容尚未形成可发布版本。";
  const semanticState = model.emptyState;
  const isPreviewable = ["review", "approved", "published", "archived"].includes(source.status) && course;
  return `<aside class="content-current-column" aria-label="当前课程">
    <div class="content-current-header"><div class="mono-label">当前课程</div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><div class="content-current-status"><span class="status ${escapeHtml(statusClass(source.status))}">${escapeHtml(jobStatusLabel(source.status))}</span><span>${escapeHtml(source.stage || "")}</span></div></div>
    <div class="content-current-content">
      ${renderStateCopy(source, semanticState)}
      ${isPreviewable ? `<div class="content-release-boundary">${source.status === "review" ? "尚未发布的课程草稿" : source.status === "approved" ? "已批准，尚未发布" : source.status === "published" ? "已发布版本" : "历史归档版本"}</div>${renderCoursePreview(course, draft?.artifactSummary || source.artifactSummary || {}, source, { editable: source.status === "review" && Boolean(draft), job: source })}` : ""}
      ${renderActions(source, model)}
    </div>
  </aside>`;
}

export { renderChapterPreview };
