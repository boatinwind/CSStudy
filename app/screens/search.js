import {
  getSearchFilterOptions,
  getSearchPreviewResults,
  getSearchResultRoute,
  getSearchResults,
  toSearchQueryState
} from "../domain/search.js";
import { formatRoute } from "../router.js";
import { escapeHtml } from "../ui/common.js";

function searchRoute(queryState, overrides = {}) {
  return {
    name: "search",
    query: queryState.rawQuery,
    typeFilter: overrides.typeFilter ?? queryState.typeFilter,
    courseFilter: overrides.courseFilter ?? queryState.courseFilter
  };
}

function routeHref(route) {
  const path = route ? formatRoute(route) : "/search";
  return `#${escapeHtml(path)}`;
}

export function renderHighlightedText(value, ranges = []) {
  const text = String(value ?? "");
  const validRanges = (ranges || [])
    .map((range) => ({
      start: Math.max(0, Math.min(text.length, Number(range.start) || 0)),
      end: Math.max(0, Math.min(text.length, Number(range.end) || 0))
    }))
    .filter((range) => range.end > range.start)
    .sort((left, right) => left.start - right.start || left.end - right.end);
  if (!validRanges.length) return escapeHtml(text);
  const chunks = [];
  let cursor = 0;
  for (const range of validRanges) {
    if (range.start > cursor) chunks.push(escapeHtml(text.slice(cursor, range.start)));
    if (range.end > cursor) {
      const start = Math.max(cursor, range.start);
      chunks.push(`<mark>${escapeHtml(text.slice(start, range.end))}</mark>`);
      cursor = range.end;
    }
  }
  if (cursor < text.length) chunks.push(escapeHtml(text.slice(cursor)));
  return chunks.join("");
}

function resultTargetHref(result, queryState) {
  return routeHref(getSearchResultRoute(result, queryState));
}

export function renderSearchResult(result, queryState, index = 0, { preview = false } = {}) {
  const target = getSearchResultRoute(result, queryState);
  const href = resultTargetHref(result, queryState);
  const disabled = !target;
  const className = preview ? "search-preview-result" : "search-result";
  return `<a class="${className}${disabled ? " unavailable" : ""}" href="${href}"${disabled ? " aria-disabled=\"true\"" : ""} data-action="open-search-result" data-search-result-index="${index}" role="${preview ? "option" : "article"}">
    <div class="search-result-top"><span class="search-result-type">${escapeHtml(result.contentType)}</span><span class="search-result-path">${escapeHtml(result.breadcrumb)}</span></div>
    <h3>${renderHighlightedText(result.title, result.titleRanges)}</h3>
    <p>${renderHighlightedText(result.snippet, result.matchRanges)}</p>
    ${preview ? "" : `<span class="search-result-fields">命中：${escapeHtml(result.matchedFields.map((field) => ({ title: "标题", body: "正文/题干", path: "路径", description: "说明", type: "类型" }[field] || field)).join("、"))}</span>`}
  </a>`;
}

export function renderSearchPreview({ state, queryState, results: providedResults = null }) {
  if (!queryState?.terms?.length) return "";
  const results = providedResults || getSearchPreviewResults(state, queryState, 6);
  const allRoute = searchRoute(queryState);
  if (!results.length) {
    return `<div class="search-preview" id="search-preview" role="listbox" aria-label="搜索预览"><div class="search-preview-state">没有找到相关内容</div><a class="search-preview-all" href="${routeHref(allRoute)}">查看完整结果页　→</a></div>`;
  }
  return `<div class="search-preview" id="search-preview" role="listbox" aria-label="搜索预览"><div class="search-preview-head"><span>搜索预览</span><span>${results.length} 条相关内容</span></div>${results.map((result, index) => renderSearchResult(result, queryState, index, { preview: true })).join("")}<a class="search-preview-all" href="${routeHref(allRoute)}">查看全部结果　→</a></div>`;
}

export function renderSearchState(queryState, results, status = "ready") {
  if (status === "loading") {
    return `<div class="search-state" data-search-state="loading" role="status"><h2>正在搜索</h2><p>正在查找已发布学习内容。</p></div>`;
  }
  if (status === "error") {
    return `<div class="search-state" data-search-state="error" role="alert"><h2>搜索暂时不可用</h2><p>请稍后重试，或换一个更短的查询词。</p><button class="text-button" data-action="retry-search">重新搜索　→</button></div>`;
  }
  if (!queryState.terms.length) {
    return `<div class="search-state" data-search-state="empty-query"><h2>从一个概念开始</h2><p>输入课程、章节、正文或题目中的词语，搜索会保留它所在的学习上下文。</p></div>`;
  }
  if (!results.length) {
    return `<div class="search-state" data-search-state="no-results"><h2>没有找到相关内容</h2><p>没有找到与“${escapeHtml(queryState.rawQuery.trim())}”相关的已发布学习内容。可以换一个更短的短语再试。</p></div>`;
  }
  return "";
}

function renderSearchFilters({ state, queryState }) {
  const options = getSearchFilterOptions(state);
  return `<div class="search-filters" aria-label="搜索结果筛选"><label>内容类型<select data-action="search-filter" data-filter-name="type" aria-label="按内容类型筛选"><option value="">全部类型</option>${options.types.map((option) => `<option value="${escapeHtml(option.value)}"${queryState.typeFilter === option.value ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></label><label>课程<select data-action="search-filter" data-filter-name="course" aria-label="按课程筛选"><option value="">全部课程</option>${options.courses.map((option) => `<option value="${escapeHtml(option.value)}"${queryState.courseFilter === option.value ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></label></div>`;
}

export function renderSearch({ state, route, status = "ready" }) {
  const queryState = toSearchQueryState({
    rawQuery: route.query || "",
    typeFilter: route.type || route.typeFilter || "",
    courseFilter: route.course || route.courseFilter || route.courseId || ""
  });
  const results = getSearchResults(state, queryState);
  const stateMarkup = renderSearchState(queryState, results, status);
  return `<section class="screen search-screen" id="screen-search" aria-labelledby="search-title">
    <div class="screen-heading"><div><div class="eyebrow">Knowledge navigation</div><h1 id="search-title">搜索结果</h1></div><p>从已发布课程中找到概念、正文和理解检查，并回到它所在的学习位置。</p></div>
    <div class="search-summary"><div><span class="small-label">当前查询</span><strong>“${escapeHtml(queryState.rawQuery.trim() || "未输入") }”</strong></div>${queryState.terms.length ? `<span class="search-count">${results.length} 条结果</span>` : ""}</div>
    ${queryState.terms.length ? renderSearchFilters({ state, queryState }) : ""}
    ${stateMarkup}
    ${results.length ? `<div class="search-results" aria-label="搜索结果列表">${results.map((result, index) => renderSearchResult(result, queryState, index)).join("")}</div>` : ""}
  </section>`;
}
