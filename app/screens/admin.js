import { buildContentManagementViewModel } from "../domain/content-management.js";
import { jobStatusLabel, statusClass } from "../ui/status.js";
import { escapeHtml, formatDate } from "../ui/common.js";
import { renderReviewDrawer } from "./review.js";

function sourceStageCopy(record) {
  if (record.status === "processing") return `${record.stage || "正在生成课程"}${record.progress != null ? ` · ${record.progress}%` : ""}`;
  if (record.status === "failed") return `${record.stage || "生成失败"} · ${formatDate(record.updatedAt)}`;
  return `${record.stage || jobStatusLabel(record.status)} · ${formatDate(record.updatedAt)}`;
}

export function renderSourceRecord(record, index = 1, selected = false) {
  return `<article class="content-source-record${selected ? " selected" : ""}">
    <span class="content-source-index mono-label">${String(index).padStart(2, "0")}</span>
    <button class="content-source-select" data-action="select-source" data-source-id="${escapeHtml(record.sourceId)}" aria-pressed="${selected}">
      <span class="mono-label">${escapeHtml(record.fileName || "PDF 内容源")}</span>
      <h3>${escapeHtml(record.sourceTitle || "未命名课程来源")}</h3>
      <p>${escapeHtml(sourceStageCopy(record))}</p>
      ${record.error ? `<span class="content-source-error" role="status">${escapeHtml(record.error)}</span>` : ""}
      <span class="status ${escapeHtml(statusClass(record.status))}">${escapeHtml(jobStatusLabel(record.status))}</span>
    </button>
  </article>`;
}

export function renderAdmin({ state, selectedJobId }) {
  const viewModel = buildContentManagementViewModel(state, selectedJobId);
  const records = viewModel.sourceRecords;
  return `<section class="screen content-management-screen" id="screen-admin">
    <div class="screen-heading content-management-heading"><div><h1>内容管理</h1></div></div>
    <div class="content-management-layout" aria-label="课程来源与当前课程">
      <section class="content-source-column" aria-label="课程来源">
        <div class="content-source-header">
          <div class="mono-label">课程来源</div>
          <h2>生成课程</h2>
          <p>导入 PDF，将原始材料整理成可预览、可调整、可审批发布的课程版本。</p>
        </div>
        <div class="content-source-upload">
          <label class="primary-button" for="upload-files"><span>上传 PDF</span><span aria-hidden="true">＋</span></label>
          <input class="upload-input" id="upload-files" type="file" accept="application/pdf,.pdf" aria-label="选择 PDF 文件" />
        </div>
        <div class="content-source-list" aria-label="课程来源记录">
          ${records.length ? records.map((record, index) => renderSourceRecord(record, index + 1, record.sourceId === viewModel.selectedSourceId)).join("") : `<div class="content-source-empty"><h3>还没有课程来源</h3><p>导入 PDF 后，这里会保留课程生成、审核和发布的状态。</p></div>`}
        </div>
      </section>
      ${renderReviewDrawer({ state, job: viewModel.currentSource, viewModel })}
    </div>
  </section>`;
}

export function getLinkedCourse(state, job) {
  return job?.courseId ? (state?.customCourses || []).find((course) => course.id === job.courseId) || null : null;
}
