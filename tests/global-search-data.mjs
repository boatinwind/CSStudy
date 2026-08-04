import assert from "node:assert/strict";
import { courses, quizzes, seedState } from "../app/data.js";
import {
  SEARCH_ENTITY_TYPES,
  buildSearchDocuments,
  getMatchRanges,
  getSearchPreviewResults,
  getStableBlockId,
  isSearchDocumentVisible,
  normalizeSearchQuery,
  searchDocuments,
  toSearchQueryState
} from "../app/domain/search.js";
import { getPublishedCourses } from "../app/domain/content.js";
import { globalSearchCases } from "./fixtures/global-search-cases.mjs";

const documents = buildSearchDocuments(seedState);
const byType = new Map(SEARCH_ENTITY_TYPES.map((type) => [type, documents.filter((document) => document.entityType === type)]));

assert.deepEqual(SEARCH_ENTITY_TYPES, ["course", "chapter", "section", "block", "question"]);
assert.equal(documents.length > 0, true, "必须有可搜索文档");
assert.equal(byType.get("course").length, 3, "已发布课程必须进入搜索文档");
assert.equal(byType.get("chapter").length > 0, true, "章节必须进入搜索文档");
assert.equal(byType.get("section").length, 208, "已发布小节必须进入搜索文档");
assert.equal(byType.get("block").length, 951, "已发布正文块必须进入搜索文档");
assert.equal(byType.get("question").length, 244, "有效 Quiz 题目必须进入搜索文档");

assert.equal(new Set(documents.map((document) => `${document.entityType}:${document.entityId}`)).size, documents.length, "同一实体不能生成重复搜索文档");
assert.equal(new Set(byType.get("block").map((document) => document.entityId)).size, byType.get("block").length, "正文块逻辑 ID 必须唯一");
assert.equal(documents.every((document) => document.courseId && document.releaseId && document.releaseVersion), true, "搜索文档必须保留发布上下文");
assert.equal(documents.every((document) => document.target?.courseId), true, "搜索文档必须有课程目标");

const cisa = getPublishedCourses(seedState).find((course) => course.id === "cisa-audit-foundation");
const charter = cisa.chapters.flatMap((chapter) => chapter.sections).find((section) => section.id === "cisa-charter");
const charterBlock = charter.blocks.find((block) => String(block.body || "").includes("职能层面的授权问题"));
assert.ok(charterBlock, "固定正文块样本必须存在");
const stableBlockId = getStableBlockId(charter, charterBlock);
assert.equal(getStableBlockId(charter, charterBlock), stableBlockId, "正文块逻辑 ID 必须可重复生成");
assert.equal(byType.get("block").some((document) => document.entityId === stableBlockId), true, "正文块结果必须使用同一逻辑 ID");

const normalized = normalizeSearchQuery("  AUDIT   CHARTER ");
assert.equal(normalized.normalizedQuery, "audit charter");
assert.deepEqual(normalized.terms, ["audit", "charter"]);
assert.deepEqual(normalizeSearchQuery("  ").terms, []);
assert.equal(toSearchQueryState({ rawQuery: "审计", typeFilter: "block", courseFilter: "cisa-audit-foundation" }).typeFilter, "block");

for (const sample of globalSearchCases) {
  const results = searchDocuments(documents, toSearchQueryState(sample.query));
  if (sample.expectedCount === 0) {
    assert.equal(results.length, 0, `${sample.id} 必须无结果`);
    continue;
  }
  assert.equal(results.length > 0, true, `${sample.id} 必须有结果`);
  if (sample.expectedEntityId) {
    assert.equal(results.some((result) => result.entityId === sample.expectedEntityId && result.entityType === sample.expectedEntityType), true, `${sample.id} 必须命中预期实体`);
  } else {
    assert.equal(results.some((result) => result.entityType === sample.expectedEntityType), true, `${sample.id} 必须命中预期类型`);
  }
  if (sample.expectedParentId) {
    assert.equal(results.some((result) => result.sectionId === sample.expectedParentId || result.target?.sectionId === sample.expectedParentId), true, `${sample.id} 必须保留父级上下文`);
  }
}

const upperResults = searchDocuments(documents, toSearchQueryState("AUDIT CHARTER"));
const lowerResults = searchDocuments(documents, toSearchQueryState("audit charter"));
assert.deepEqual(upperResults.map((result) => result.entityId), lowerResults.map((result) => result.entityId), "英文大小写不应改变结果");

const andResults = searchDocuments(documents, toSearchQueryState("授权 独立性"));
assert.equal(andResults.length > 0, true, "多词查询必须按 AND 规则命中");
assert.equal(searchDocuments(documents, toSearchQueryState("授权 不存在的固定词")).length, 0, "多词查询不能按 OR 返回");

const filtered = searchDocuments(documents, toSearchQueryState({ rawQuery: "审计", typeFilter: "question" }));
assert.equal(filtered.every((result) => result.entityType === "question"), true, "类型过滤只能保留目标类型");
const courseFiltered = searchDocuments(documents, toSearchQueryState({ rawQuery: "审计", courseFilter: "pi-course-v0.1" }));
assert.equal(courseFiltered.every((result) => result.courseId === "pi-course-v0.1"), true, "课程过滤只能保留目标课程");
assert.equal(getSearchPreviewResults(seedState, toSearchQueryState("审计")).length <= 6, true, "预览结果必须有界");

const ranges = getMatchRanges("审计章程与审计计划", ["章程"]);
assert.deepEqual(ranges, [{ start: 2, end: 4 }]);
assert.deepEqual(getMatchRanges("Audit Charter", ["audit"]), [{ start: 0, end: 5 }]);

const hiddenState = {
  ...seedState,
  courseOverrides: {
    ...seedState.courseOverrides,
    "cisa-audit-foundation": { status: "draft" }
  }
};
const hiddenDocuments = buildSearchDocuments(hiddenState);
assert.equal(hiddenDocuments.some((document) => document.courseId === "cisa-audit-foundation"), false, "未发布课程不得进入搜索文档");
const visibleCourseDocument = documents.find((document) => document.entityType === "course" && document.courseId === "cisa-audit-foundation");
assert.equal(isSearchDocumentVisible(visibleCourseDocument, seedState), true);
assert.equal(isSearchDocumentVisible(visibleCourseDocument, hiddenState), false);

const staleState = {
  ...seedState,
  courseOverrides: {
    ...seedState.courseOverrides,
    "cisa-audit-foundation": { releaseId: "release-cisa-audit-v0-3" }
  }
};
assert.equal(isSearchDocumentVisible(visibleCourseDocument, staleState), false, "发布版本变化后旧结果不能继续被视为可见");

assert.equal(courses.length, 3);
assert.equal(quizzes.every((quiz) => quiz.courseId), true);
console.log("global-search-data: PASS");
