import { findCourse } from "../domain/content.js";
import { canApprove, canPublish } from "../domain/release.js";
import { getJobMissingArtifacts } from "../domain/jobs.js";
import { escapeHtml, formatDate } from "../ui/common.js";

export function renderReviewDrawer({ state, job }) {
  if (!job) return "";
  const summary = job.artifactSummary || { chapters: 0, concepts: 0, glossary: 0, explanations: 0, examples: 0, keypoints: 0, misconceptions: 0, quizzes: 0, missing: [] };
  const linkedCourse = findCourse(job.courseId, state);
  const approveCheck = canApprove(job);
  const publishCheck = canPublish(job);
  const canArchive = job.status === "published";
  const missing = getJobMissingArtifacts(job);
  const title = job.status === "published" ? "查看已发布内容" : job.status === "archived" ? "查看已归档内容" : `审核 ${job.sourceTitle}`;
  return `<section class="review-drawer" aria-labelledby="review-title"><div class="review-heading"><span class="small-label">REVIEW</span><h3 id="review-title">${escapeHtml(title)}</h3></div><p>${escapeHtml(job.note || "处理结果已准备好，请检查内容结构和题目解释后再决定下一步。")}</p><div class="review-summary"><span>章节 ${summary.chapters}</span><span>概念 ${summary.concepts}</span><span>术语 ${summary.glossary || 0}</span><span>解释 ${summary.explanations || 0}</span><span>例子 ${summary.examples || 0}</span><span>要点 ${summary.keypoints || 0}</span><span>误区 ${summary.misconceptions || 0}</span><span>测验题 ${summary.quizzes}</span><span>来源 ${escapeHtml(job.fileName || "本地内容源")}</span><span>内容版本 ${escapeHtml(linkedCourse?.releaseVersion || job.releaseVersion || "待生成")}</span><span>更新时间 ${escapeHtml(formatDate(job.updatedAt))}</span></div>${linkedCourse ? `<div class="review-linked">关联课程：${escapeHtml(linkedCourse.title)} · 发布标识 ${escapeHtml(linkedCourse.releaseId || "未记录")}</div>` : ""}${missing.length ? `<div class="job-missing">缺失产物：${missing.map((item) => escapeHtml(item)).join("、")}</div>` : ""}${job.reviewNote ? `<div class="review-note-copy">审核说明：${escapeHtml(job.reviewNote)}</div>` : ""}${approveCheck.allowed ? `<div class="review-note"><label for="review-note">审核说明</label><textarea id="review-note" rows="3" placeholder="记录本次抽检结论或需要补充的地方">${escapeHtml(job.reviewNote || "")}</textarea></div>` : ""}<div class="review-actions">${approveCheck.allowed ? `<button class="secondary-button" data-action="reject-job" data-job-id="${escapeHtml(job.id)}">退回</button>` : ""}${approveCheck.allowed ? `<button class="primary-button" data-action="approve-job" data-job-id="${escapeHtml(job.id)}">批准审核　→</button>` : ""}${publishCheck.allowed ? `<button class="primary-button" data-action="publish-job" data-job-id="${escapeHtml(job.id)}">发布版本　→</button>` : ""}${canArchive ? `<button class="secondary-button" data-action="archive-job" data-job-id="${escapeHtml(job.id)}">归档版本</button>` : ""}</div></section>`;
}
