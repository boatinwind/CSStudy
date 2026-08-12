import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const app = read("app/app.js");
const admin = read("app/screens/admin.js");
const review = read("app/screens/review.js");
const jobs = read("app/domain/jobs.js");
const release = read("app/domain/release.js");
const store = read("app/store.js");
const status = read("app/ui/status.js");
const css = read("app/styles.css");
const plan = read("docs/features/content-management-lifecycle/03-plan.md");
const prd = read("docs/features/content-management-lifecycle/01-prd.md");

assert.match(plan, /### M01：生命周期状态与能力矩阵/);
assert.match(plan, /### M02：课程来源记录与生成尝试/);
assert.match(plan, /### M03：课程草稿与发布版本隔离/);
assert.match(plan, /### M04：内容管理页面视图模型与渲染/);
assert.match(plan, /### M05：上传、状态恢复与页面动作/);
assert.match(plan, /### M06：视觉、响应式与可访问性/);
assert.match(plan, /### M07：契约、行为与浏览器验收/);

assert.match(app, /buildContentManagementViewModel/);
assert.match(app, /createCourseDraft|updateCourseDraft/);
assert.match(admin, /课程来源/);
assert.match(admin, /当前课程/);
assert.doesNotMatch(admin, /处理队列/);
assert.doesNotMatch(admin, /队列排名|等待数量|吞吐量/);
assert.match(review, /结构化|章节|学习单元/);
assert.match(jobs, /no-effective-content/);
assert.match(release, /canApproveDraft|canPublishDraft/);
assert.match(store, /drafts/);
assert.match(store, /generationAttempts|attemptId/);
assert.match(status, /no-effective-content|生成/);
assert.match(css, /content-management|admin/);
assert.match(css, /@media \(max-width: 760px\)/);

for (const statusName of ["processing", "failed", "review", "approved", "published", "archived"]) {
  assert.match(app + admin + review + jobs + release + store, new RegExp(statusName));
}

assert.match(prd, /CM-01：导入 PDF 生成课程/);
assert.match(prd, /CM-07：失败、无有效内容和空状态/);
assert.match(prd, /NFR-04：版本隔离/);
assert.match(prd, /不依赖内存中的临时队列/);

assert.doesNotMatch(app + admin + review, /WebSocket|EventSource|fetch\(/);
assert.doesNotMatch(admin, /统计仪表盘|排行榜|通知中心|聊天/);

console.log("content-management-lifecycle-contract: PASS");
