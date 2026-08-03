import { getPublishedCourses, getCurrentCourseOutline } from "../domain/content.js";
import { getCourseProgress } from "../domain/learning.js";
import { statusLabel } from "../ui/status.js";
import { courseActionLabel, escapeHtml, renderEmptyState } from "../ui/common.js";

const filters = [
  ["all", "全部"],
  ["computer", "计算机"],
  ["statistics", "统计学"],
  ["design", "设计"],
  ["security-audit", "信息系统审计"],
  ["agent-architecture", "Agent 架构"]
];

export function renderCourseRow(course, state, index = 1) {
  const progress = getCourseProgress(state, course.id);
  const selected = state.selectedCourseId === course.id;
  return `<article class="course-record${selected ? " selected" : ""}" data-course-id="${escapeHtml(course.id)}">
    <span class="course-record-index mono-label">${String(index).padStart(2, "0")}</span>
    <button class="course-summary" data-action="select-course" data-course-id="${escapeHtml(course.id)}" aria-pressed="${selected}"><div class="mono-label">${escapeHtml(String(course.domain || "").toUpperCase())}</div><h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p></button>
    <span class="course-status${progress.status === "reading" ? " current" : progress.status === "completed" ? " done" : ""}">${escapeHtml(statusLabel(progress.status))}</span>
    <button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button>
  </article>`;
}

export function renderCourseOutline(course, state) {
  if (!course) return `<aside class="course-outline"><div class="mono-label">当前课程</div><h2>目录暂未准备好</h2><p>当前没有可以打开的已发布课程。</p></aside>`;
  const progress = getCourseProgress(state, course.id);
  const outline = getCurrentCourseOutline(course);
  const unitBySectionId = new Map(outline.units.map((unit) => [unit.section.id, unit]));
  const currentSectionId = outline.sections.some((section) => section.id === progress.sectionId) ? progress.sectionId : outline.sections[0]?.id;
  if (!outline.chapters.length || !outline.sections.length) {
    return `<aside class="course-outline"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.domain)}</p><div class="home-empty">目录暂未准备好。</div></aside>`;
  }
  const chapterMarkup = outline.chapters.map((chapter) => {
    const publishedSections = (chapter.sections || []).filter((section) => section.status === "published");
    const available = publishedSections.length > 0 && chapter.status !== "draft";
    return `<div class="outline-group${available ? "" : " pending"}"><div class="outline-chapter${available ? "" : " pending"}">${escapeHtml(chapter.title)}<span class="outline-status">${available ? "已发布" : "目录预览"}</span></div>${available ? `<div class="outline-children">${publishedSections.map((section) => { const unit = unitBySectionId.get(section.id); return `<button class="outline-item${section.id === currentSectionId ? " active" : ""}" data-action="open-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}" aria-current="${section.id === currentSectionId ? "step" : "false"}"><span class="outline-index">${escapeHtml(unit?.unitLabel || "")}</span><span class="outline-title">${escapeHtml(section.title)}</span></button>`; }).join("")}</div>` : `<p class="outline-placeholder">${escapeHtml(chapter.summary || "正文尚未发布。")}</p>`}</div>`;
  }).join("");
  return `<aside class="course-outline" aria-label="当前课程目录"><div class="mono-label">当前课程</div><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.domain)}</p><div class="outline-tree">${chapterMarkup}</div><button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button></aside>`;
}

export function renderLibrary({ state, activeFilter = "all" }) {
  const published = getPublishedCourses(state);
  const visible = activeFilter === "all" ? published : published.filter((course) => course.domainKey === activeFilter);
  const selected = visible.find((course) => course.id === state.selectedCourseId) || visible[0] || null;
  return `<section class="screen" id="screen-library">
    <div class="screen-heading"><div><div class="eyebrow">内容空间 · 已发布</div><h1>内容库</h1></div><p>选择一门课程，从它的章节目录进入对应内容。</p></div>
    <div class="filter-row"><div class="filter-group" aria-label="课程领域筛选">${filters.map(([key, label]) => `<button class="filter-chip${activeFilter === key ? " active" : ""}" data-action="filter" data-filter="${key}" aria-pressed="${activeFilter === key}">${label}</button>`).join("")}</div><span class="small-label">${visible.length} 门已发布课程</span></div>
    ${visible.length ? `<div class="library-layout"><div class="library-list">${visible.map((course, index) => renderCourseRow(course, state, index + 1)).join("")}</div>${renderCourseOutline(selected, state)}</div>` : renderEmptyState("暂无可学习内容", "已发布的课程会在这里出现。", state.jobs?.some((job) => job.status !== "published") ? { route: "admin", label: "查看内容管理" } : null)}
  </section>`;
}
