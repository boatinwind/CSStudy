import { getRecentLearning, getCourseProgress } from "../domain/learning.js";
import { statusLabel } from "../ui/status.js";
import { courseActionLabel, escapeHtml, progressBar, renderEmptyState } from "../ui/common.js";

export function renderHome({ state }) {
  const recent = getRecentLearning(state, 5);
  const rows = recent.length
    ? recent.map((course, index) => {
        const progress = getCourseProgress(state, course.id);
        return `<article class="learning-record">
          <span class="learning-record-index mono-label">${String(index + 1).padStart(2, "0")}</span>
          <div class="learning-record-main"><div class="mono-label">${escapeHtml(String(course.domain || "").toUpperCase())}</div><h3>${escapeHtml(course.title)}</h3></div>
          <div class="learning-record-status"><span class="recent-status">${escapeHtml(statusLabel(progress.status))}</span>${progressBar(progress.completionRate, "阅读进度")}</div>
          <div class="learning-record-action"><button class="text-button" data-action="open-course" data-course-id="${escapeHtml(course.id)}">${courseActionLabel(progress)}</button></div>
        </article>`;
      }).join("")
    : renderEmptyState("还没有学习记录", "去内容库选择一门课程，开始第一段阅读。", { route: "library", label: "进入内容库" });

  return `<section class="screen" id="screen-home">
    <div class="home-intro">
      <div><div class="eyebrow">学习空间 · 内容优先</div><h1>学习首页</h1><p class="home-lead">从上次停下的地方，继续理解。</p></div>
      <p class="home-note">把复杂知识拆成可以阅读、判断和回看的学习路径。首页只保留下一步真正需要的内容。</p>
    </div>
    <section class="home-section" aria-labelledby="recent-title">
      <div class="section-head"><div><h2 id="recent-title">继续学习</h2><span class="section-meta">${recent.length ? `${recent.length} 条记录 · 按最近打开` : "还没有打开过课程"}</span></div><button class="text-button" data-route="library">查看全部内容　→</button></div>
      <div class="learning-list">
        ${rows}
      </div>
    </section>
  </section>`;
}
