import assert from "node:assert/strict";
import { quizzes, seedState } from "../app/data.js";
import {
  getSearchResultRoute,
  getSearchResults,
  toSearchQueryState
} from "../app/domain/search.js";
import { renderQuiz } from "../app/screens/quiz.js";
import { renderReader } from "../app/screens/reader.js";
import { renderSearch } from "../app/screens/search.js";
import { formatRoute, getReturnRoute, parseRoute } from "../app/router.js";
import { invalidSearchTargetCase } from "./fixtures/global-search-cases.mjs";

function routeRoundTrip(route) {
  return parseRoute(`#${formatRoute(route)}`);
}

const searchRoute = {
  name: "search",
  query: "审计",
  type: "block",
  courseId: "cisa-audit-foundation"
};
const parsedSearchRoute = routeRoundTrip(searchRoute);
assert.deepEqual(parsedSearchRoute, searchRoute, "搜索路由必须保留查询、类型和课程过滤");

const courseResult = getSearchResults(seedState, toSearchQueryState("CISA 信息系统审计基础"))
  .find((result) => result.entityType === "course");
assert.ok(courseResult, "课程结果必须存在");
const courseRoute = getSearchResultRoute(courseResult, toSearchQueryState("CISA 信息系统审计基础"));
assert.equal(courseRoute?.name, "reader");
assert.equal(courseRoute?.courseId, "cisa-audit-foundation");
assert.equal(courseRoute?.sectionId, "cisa-charter");

const chapterResult = getSearchResults(seedState, toSearchQueryState("审计授权与审计计划"))
  .find((result) => result.entityType === "chapter");
assert.ok(chapterResult, "章节结果必须存在");
const chapterRoute = getSearchResultRoute(chapterResult, toSearchQueryState("审计授权与审计计划"));
assert.equal(chapterRoute?.name, "reader");
assert.equal(chapterRoute?.courseId, "cisa-audit-foundation");
assert.equal(chapterRoute?.sectionId, "cisa-charter");

const blockResults = getSearchResults(seedState, toSearchQueryState("职能层面的授权问题"));
const blockResult = blockResults.find((result) => result.entityType === "block");
assert.ok(blockResult, "正文块结果必须存在");
const blockRoute = getSearchResultRoute(blockResult, toSearchQueryState({ rawQuery: "职能层面的授权问题", typeFilter: "block" }));
const parsedBlockRoute = routeRoundTrip(blockRoute);
assert.equal(parsedBlockRoute.name, "reader");
assert.equal(parsedBlockRoute.courseId, "cisa-audit-foundation");
assert.equal(parsedBlockRoute.sectionId, "cisa-charter");
assert.equal(parsedBlockRoute.focus, blockResult.entityId);
assert.equal(parsedBlockRoute.releaseId, "release-cisa-audit-v0-2");
assert.equal(parsedBlockRoute.from, "search");
assert.equal(parsedBlockRoute.returnType, "block");
assert.deepEqual(getReturnRoute(parsedBlockRoute), { name: "search", query: "职能层面的授权问题", typeFilter: "block", courseFilter: "" });

const readerHtml = renderReader({ state: seedState, route: blockRoute });
assert.match(readerHtml, new RegExp(`data-search-block-id="${blockResult.entityId}"`));
assert.match(readerHtml, /search-focus/);
assert.match(readerHtml, /返回搜索结果/);
assert.match(readerHtml, /reader-block-/);

const staleReaderHtml = renderReader({ state: seedState, route: invalidSearchTargetCase.route });
assert.match(staleReaderHtml, /内容版本已经变化/);
assert.match(staleReaderHtml, /返回搜索结果/);
assert.match(staleReaderHtml, /data-route="\/search\?/);

const questionResult = getSearchResults(seedState, toSearchQueryState("下一年度新增三个云平台审计项目"))
  .find((result) => result.entityType === "question");
assert.ok(questionResult, "Quiz 题目结果必须存在");
const questionRoute = getSearchResultRoute(questionResult, toSearchQueryState("下一年度新增三个云平台审计项目"));
const question = quizzes.find((quiz) => quiz.id === questionResult.quizId)?.questions.find((candidate) => candidate.id === questionResult.questionId);
const questionIndex = quizzes.find((quiz) => quiz.id === questionResult.quizId)?.questions.findIndex((candidate) => candidate.id === questionResult.questionId) ?? 0;
const quizHtml = renderQuiz({
  state: seedState,
  route: questionRoute,
  quizSession: { quizId: questionResult.quizId, index: questionIndex, selected: [], checked: false, correct: false, recorded: false }
});
assert.ok(question);
assert.match(quizHtml, new RegExp(`data-question-id="${questionResult.questionId}"`));
assert.match(quizHtml, /search-focus/);
assert.match(quizHtml, /返回搜索结果/);

const missingQuestionHtml = renderQuiz({
  state: seedState,
  route: { ...questionRoute, focus: "missing-question-id" },
  quizSession: { quizId: questionResult.quizId, index: 0, selected: [], checked: false, correct: false, recorded: false }
});
assert.match(missingQuestionHtml, /原搜索题目已不可用/);

const noResultHtml = renderSearch({ state: seedState, route: { name: "search", query: "global-search-fixture-term-does-not-exist" } });
assert.match(noResultHtml, /data-search-state="no-results"/);
const emptyHtml = renderSearch({ state: seedState, route: { name: "search", query: "   " } });
assert.match(emptyHtml, /data-search-state="empty-query"/);
const loadingHtml = renderSearch({ state: seedState, route: { name: "search", query: "审计" }, status: "loading" });
assert.match(loadingHtml, /data-search-state="loading"/);
const errorHtml = renderSearch({ state: seedState, route: { name: "search", query: "审计" }, status: "error" });
assert.match(errorHtml, /data-search-state="error"/);
assert.match(errorHtml, /data-action="retry-search"/);
const escapedHtml = renderSearch({ state: seedState, route: { name: "search", query: "<script>alert(1)</script>" } });
assert.doesNotMatch(escapedHtml, /<script>alert\(1\)<\/script>/);
assert.match(escapedHtml, /&lt;script&gt;/);

const baselineReaderHtml = renderReader({ state: seedState, route: { name: "reader", courseId: "cisa-audit-foundation", sectionId: "cisa-charter" } });
assert.match(baselineReaderHtml, /返回内容库/);
assert.doesNotMatch(baselineReaderHtml, /返回搜索结果/);

console.log("global-search-acceptance: PASS");
