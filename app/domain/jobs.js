import { makeId, now } from "../ui/common.js";
import { validateEffectiveContent } from "./content-management.js";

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
  const id = overrides.id || makeId("job");
  const attemptId = overrides.attemptId || id;
  return {
    id,
    attemptId,
    previousAttemptId: overrides.previousAttemptId || null,
    sourceId: `source-${makeId("upload")}`,
    sourceTitle: `《${String(file.name || "未命名内容").replace(/\.pdf$/i, "")}》`,
    fileName: file.name,
    status: "processing",
    stage: "正在读取 PDF",
    progress: 8,
    courseId: null,
    releaseVersion: "v1.0",
    note: "内容源已接收，正在进行本地预处理演示。",
    artifactSummary: { chapters: 0, learningUnits: 0, contentBlocks: 0, concepts: 0, glossary: 0, explanations: 0, examples: 0, keypoints: 0, misconceptions: 0, quizzes: 0, missing: [] },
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

export function completeProcessingAttempt(attempt, generatedArtifacts, timestamp = now()) {
  const validation = validateEffectiveContent(generatedArtifacts);
  const artifactSummary = {
    ...(attempt?.artifactSummary || {}),
    ...validation.counts,
    missing: validation.missing
  };
  if (!validation.allowed) {
    return updateJobStatus(attempt, {
      status: "failed",
      stage: "生成结果检查失败",
      progress: 100,
      errorCode: "no-effective-content",
      error: "没有生成可用的课程内容。",
      artifactSummary
    }, timestamp);
  }
  return updateJobStatus(attempt, {
    status: "review",
    stage: "等待人工审核",
    progress: 100,
    error: null,
    errorCode: null,
    artifactSummary
  }, timestamp);
}

export function failProcessingAttempt(attempt, failure, timestamp = now()) {
  const error = typeof failure === "string" ? { code: "generation-failed", message: failure, stage: "内容生成失败" } : (failure || {});
  return updateJobStatus(attempt, {
    status: "failed",
    stage: error.stage || "内容生成失败",
    progress: Number.isFinite(Number(attempt?.progress)) ? attempt.progress : 0,
    errorCode: error.code || "generation-failed",
    error: error.message || "内容生成失败，请重新导入 PDF。"
  }, timestamp);
}

export function getJobRecoveryAction(job) {
  if (!job) return { action: "back-to-admin", label: "返回内容管理" };
  if (job.status === "failed") return { action: "retry-job", label: "重新导入 PDF" };
  if (job.status === "review") return { action: "review-job", label: "预览并调整" };
  if (job.status === "approved") return { action: "publish-job", label: "发布版本" };
  if (job.status === "published") return { action: "open-library", label: "在内容库查看" };
  if (job.status === "archived") return { action: "select-job", label: "查看归档信息" };
  if (job.status === "processing") return { action: "select-job", label: "查看生成状态" };
  return { action: "select-job", label: "查看详情" };
}
