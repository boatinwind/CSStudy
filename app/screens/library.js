import { getPublishedCourses, getCurrentCourseOutline } from "../domain/content.js";
import { getCourseProgress } from "../domain/learning.js";
import { courseActionLabel, escapeHtml, renderEmptyState } from "../ui/common.js";

export function renderCourseRow(course, state, index = 1) {
  const progress = getCourseProgress(state, course.id);
  const selected = state.selectedCourseId === course.id;
  return `<article class="course-record" data-course-id="${escapeHtml(course.id)}">
    <span class="course-record-index mono-label">${String(index).padStart(2, "0")}</span>
    <button class="course-summary" data-action="select-course" data-course-id="${escapeHtml(course.id)}" aria-pressed="${selected}"><div class="mono-label">${escapeHtml(String(course.domain || "").toUpperCase())}</div><h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p></button>
    <button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button>
  </article>`;
}

export function renderCourseOutline(course, state) {
  if (!course) return `<aside class="course-outline"><div class="course-outline-header"><div class="mono-label">当前课程</div><h2>目录暂未准备好</h2><p>当前没有可以打开的已发布课程。</p></div></aside>`;
  const progress = getCourseProgress(state, course.id);
  const outline = getCurrentCourseOutline(course);
  const unitBySectionId = new Map(outline.units.map((unit) => [unit.section.id, unit]));
  const currentSectionId = outline.sections.some((section) => section.id === progress.sectionId) ? progress.sectionId : outline.sections[0]?.id;
  if (!outline.chapters.length || !outline.sections.length) {
    return `<aside class="course-outline"><div class="course-outline-header"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.description)}</p></div><div class="course-outline-content"><div class="home-empty">目录暂未准备好。</div></div></aside>`;
  }
  const chapterMarkup = outline.chapters.map((chapter) => {
    const publishedSections = (chapter.sections || []).filter((section) => section.status === "published");
    const available = publishedSections.length > 0 && chapter.status !== "draft";
    return `<details class="outline-group${available ? "" : " pending"}"><summary class="outline-chapter${available ? "" : " pending"}">${escapeHtml(chapter.title)}</summary>${available ? `<div class="outline-children">${publishedSections.map((section) => { const unit = unitBySectionId.get(section.id); return `<button class="outline-item${section.id === currentSectionId ? " active" : ""}" data-action="open-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}" aria-current="${section.id === currentSectionId ? "step" : "false"}"><span class="outline-index">${escapeHtml(unit?.unitLabel || "")}</span><span class="outline-title">${escapeHtml(section.title)}</span></button>`; }).join("")}</div>` : `<p class="outline-placeholder">${escapeHtml(chapter.summary || "正文尚未发布。")}</p>`}</details>`;
  }).join("");
  return `<aside class="course-outline" aria-label="当前课程目录"><div class="course-outline-header"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.description)}</p><div class="outline-controls" role="group" aria-label="章节展开控制"><button class="outline-control" type="button" data-action="expand-outline">全展开</button><button class="outline-control" type="button" data-action="collapse-outline">全折叠</button></div></div><div class="course-outline-content"><div class="outline-tree">${chapterMarkup}</div><button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button></div></aside>`;
}

function normalizeSearchText(value) {
  return String(value ?? "").trim().toLocaleLowerCase();
}

function flattenSearchValue(value) {
  if (Array.isArray(value)) return value.flatMap((item) => flattenSearchValue(item));
  if (value && typeof value === "object") return Object.values(value).flatMap((item) => flattenSearchValue(item));
  return value == null ? [] : [String(value)];
}

function courseSearchText(course) {
  const chapterText = (course.chapters || []).flatMap((chapter) => [
    chapter.title,
    chapter.summary,
    ...(chapter.sections || []).flatMap((section) => [
      section.title,
      section.summary,
      ...(section.blocks || []).flatMap((block) => [block.title, block.body, block.items])
    ])
  ]);
  return normalizeSearchText([course.title, course.domain, course.description, ...flattenSearchValue(chapterText)].join(" "));
}

export function matchesCourseSearch(course, query) {
  const terms = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const searchable = courseSearchText(course);
  return terms.every((term) => searchable.includes(term));
}

export function renderLibrary({ state, searchQuery = "" }) {
  const published = getPublishedCourses(state);
  const visible = published.filter((course) => matchesCourseSearch(course, searchQuery));
  const selected = visible.find((course) => course.id === state.selectedCourseId) || visible[0] || null;
  const normalizedQuery = normalizeSearchText(searchQuery);
  const emptyState = normalizedQuery
    ? renderEmptyState("没有匹配的内容", `没有找到与“${String(searchQuery).trim()}”相关的已发布课程。`)
    : renderEmptyState("暂无可学习内容", "已发布的课程会在这里出现。", state.jobs?.some((job) => job.status !== "published") ? { route: "admin", label: "查看内容管理" } : null);
  return `<section class="screen" id="screen-library">
    ${visible.length ? `<div class="library-layout"><section class="library-list-column" aria-label="课程列表"><div class="library-module-header"><div class="mono-label">课程列表</div><div class="library-intro"><h2>为理解而整理</h2><p>课程从书籍、PDF 等材料中整理而来，转化为可连续阅读的章节、讲解与理解检查，并保留来源依据。选择与你当前目标相关的课程开始学习。</p></div></div><div class="library-list">${visible.map((course, index) => renderCourseRow(course, state, index + 1)).join("")}</div></section>${renderCourseOutline(selected, state)}</div>` : emptyState}
  </section>`;
}
