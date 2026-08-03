import { makeId, now } from "../ui/common.js";

export const MAX_PDF_SIZE = 100 * 1024 * 1024;

export async function validatePdfFile(file) {
  if (!file) return { valid: false, reason: "没有选择文件。", metadata: {} };
  const isPdf = file.type === "application/pdf" || String(file.name || "").toLowerCase().endsWith(".pdf");
  if (!isPdf) return { valid: false, reason: "文件格式不是 PDF，请重新选择 PDF 文件。", metadata: { fileName: file.name, size: file.size } };
  if (file.size > MAX_PDF_SIZE) return { valid: false, reason: "文件超过 100 MB 限制，请压缩后重新提交。", metadata: { fileName: file.name, size: file.size } };
  let readable = false;
  try {
    readable = (await file.slice(0, 5).text()) === "%PDF-";
  } catch {
    readable = false;
  }
  if (!readable) return { valid: false, reason: "PDF 文件内容无法读取，可能已损坏，请重新导出后提交。", metadata: { fileName: file.name, size: file.size } };
  return { valid: true, reason: null, metadata: { fileName: file.name, size: file.size, type: file.type || "application/pdf" } };
}

export function createProcessingJob(file, overrides = {}, timestamp = now()) {
  return {
    id: makeId("job"),
    sourceId: `source-${makeId("upload")}`,
    sourceTitle: `《${String(file.name || "未命名内容").replace(/\.pdf$/i, "")}》`,
    fileName: file.name,
    status: "processing",
    stage: "正在读取 PDF",
    progress: 8,
    courseId: null,
    releaseVersion: "v1.0",
    note: "内容源已接收，正在进行本地预处理演示。",
    artifactSummary: { chapters: 0, concepts: 0, glossary: 0, explanations: 0, examples: 0, keypoints: 0, misconceptions: 0, quizzes: 0, missing: [] },
    updatedAt: timestamp,
    ...overrides
  };
}

export function updateJobStatus(job, patch, timestamp = now()) {
  return { ...job, ...patch, updatedAt: timestamp };
}

export function getJobMissingArtifacts(job) {
  return Array.isArray(job?.artifactSummary?.missing) ? [...job.artifactSummary.missing] : [];
}

export function getJobRecoveryAction(job) {
  if (!job) return { action: "back-to-admin", label: "返回内容管理" };
  if (job.status === "failed") return { action: "retry-job", label: "重新提交" };
  if (job.status === "review") return { action: "review-job", label: "打开审核" };
  if (job.status === "approved") return { action: "publish-job", label: "发布版本" };
  return { action: "select-job", label: "查看详情" };
}
