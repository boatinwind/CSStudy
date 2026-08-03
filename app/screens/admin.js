import { findCourse } from "../domain/content.js";
import { getJobRecoveryAction } from "../domain/jobs.js";
import { jobStatusLabel, statusClass } from "../ui/status.js";
import { escapeHtml, formatDate } from "../ui/common.js";
import { renderReviewDrawer } from "./review.js";

export function renderJobRow(job, index = 1) {
  const recovery = getJobRecoveryAction(job);
  const progressCopy = job.status === "processing" ? `${job.progress}%` : formatDate(job.updatedAt);
  return `<article class="admin-row"><span class="admin-row-index mono-label">${String(index).padStart(2, "0")}</span><div class="admin-row-main"><h3>${escapeHtml(job.sourceTitle)}</h3><p>${escapeHtml(job.stage)} · ${progressCopy}</p>${job.error ? `<div class="job-error">${escapeHtml(job.error)}</div>` : ""}</div><span class="status ${escapeHtml(statusClass(job.status))}">${escapeHtml(jobStatusLabel(job.status))}</span><button class="text-button" data-action="${escapeHtml(recovery.action)}" data-job-id="${escapeHtml(job.id)}">${escapeHtml(recovery.label)}　→</button></article>`;
}

export function renderAdmin({ state, selectedJobId }) {
  const jobs = state.jobs || [];
  const selected = jobs.find((job) => job.id === selectedJobId) || null;
  return `<section class="screen" id="screen-admin"><div class="screen-heading"><div><div class="eyebrow">内容空间 · 处理与发布</div><h1>内容管理</h1></div><p>提供原始材料，抽检生成结果，确认发布。学习者只会看到审核通过的内容版本。</p></div><div class="upload-panel"><div class="upload-copy"><span class="small-label">CONTENT SOURCE</span><h3>添加内容源</h3><p>选择 PDF 后会创建一个处理任务。第一版使用本地确定性演示处理，不会在学习过程中调用模型。</p></div><div class="upload-controls"><label class="primary-button" for="upload-files">上传 PDF　＋</label><input class="upload-input" id="upload-files" type="file" accept="application/pdf,.pdf" multiple /></div></div><div class="admin-toolbar"><div><span class="small-label">PIPELINE</span><h2>处理队列</h2></div><span class="small-label">${jobs.length ? `${jobs.length} 个内容源` : "暂无内容源"}</span></div>${jobs.length ? `<div class="admin-table">${jobs.map((job, index) => renderJobRow(job, index + 1)).join("")}</div>` : `<div class="admin-empty">还没有内容源。上传 PDF 后，处理任务会出现在这里。</div>`}${renderReviewDrawer({ state, job: selected })}</section>`;
}

export function getLinkedCourse(state, job) {
  return job?.courseId ? findCourse(job.courseId, state) : null;
}
