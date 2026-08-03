import { getLearningUnits, publishedSectionContext } from "../domain/content.js";
import { resolveReleaseContext } from "../domain/release.js";
import { getStableBlockId } from "../domain/search.js";
import { formatRoute, getReturnRoute } from "../router.js";
import { escapeHtml, progressBar, renderErrorState } from "../ui/common.js";

function renderInlineText(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function renderRichBlockBody(body) {
  return String(body ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const lines = part.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.length === 1 && /^#{2,4}\s+/.test(lines[0])) return `<h4>${renderInlineText(lines[0].replace(/^#{2,4}\s+/, ""))}</h4>`;
      if (lines.length && lines.every((line) => /^[-*]\s+/.test(line))) return `<ul>${lines.map((line) => `<li>${renderInlineText(line.replace(/^[-*]\s+/, ""))}</li>`).join("")}</ul>`;
      if (lines.length && lines.every((line) => /^\d+\.\s+/.test(line))) return `<ol>${lines.map((line) => `<li>${renderInlineText(line.replace(/^\d+\.\s+/, ""))}</li>`).join("")}</ol>`;
      return `<p>${renderInlineText(part).replaceAll("\n", "<br />")}</p>`;
    })
    .join("");
}

export function renderContentBlock(block, { section = null, blockIndex = 0, focus = "" } = {}) {
  const bodyMarkup = block.type === "paragraph"
    ? renderRichBlockBody(block.body)
    : (() => {
      const content = block.type === "keypoints" && Array.isArray(block.items)
        ? `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
        : renderRichBlockBody(block.body);
      return `<section class="article-subsection"><h3>${escapeHtml(block.title || "")}</h3>${content}</section>`;
    })();
  if (!section) return bodyMarkup;
  const blockId = getStableBlockId(section, block);
  const focused = blockId === focus;
  return `<div class="article-block${focused ? " search-focus" : ""}" id="reader-block-${escapeHtml(blockId)}" data-search-block-id="${escapeHtml(blockId)}" data-block-index="${blockIndex}" tabindex="-1">${bodyMarkup}</div>`;
}

export function renderReader({ state, route }) {
  const context = route.courseId
    ? resolveReleaseContext(route.courseId, route.sectionId, state, route.releaseId || null)
    : publishedSectionContext(route.sectionId, state);
  if (!context?.course || !context?.section) {
    const errorAction = route.from === "search"
      ? { route: formatRoute(getReturnRoute(route)), label: "返回搜索结果" }
      : undefined;
    return renderErrorState("找不到这段内容", context?.error || "它可能尚未发布、已经归档，或链接已经失效。", errorAction);
  }
  const { course, chapter, section } = context;
  const progress = state.progress?.[course.id] || { completionRate: 0 };
  const sectionSequence = getLearningUnits(course);
  const currentUnit = sectionSequence.find((item) => item.section.id === section.id);
  const currentIndex = sectionSequence.findIndex((item) => item.section.id === section.id);
  const nextSection = sectionSequence[currentIndex + 1]?.section;
  const focusBlock = route.focus ? (section.blocks || []).find((block) => getStableBlockId(section, block) === route.focus) : null;
  const returnRoute = getReturnRoute(route, { fallback: { name: "library" } });
  const backMarkup = route.from === "search"
    ? `<button class="back-button" data-action="return-route" data-route-path="${escapeHtml(formatRoute(returnRoute))}"><span aria-hidden="true">←</span><span>返回搜索结果</span></button>`
    : `<button class="back-button" data-route="library"><span aria-hidden="true">←</span><span>返回内容库</span></button>`;
  const toc = (course.chapters || []).filter((item) => item.status !== "archived").map((item) => {
    const publishedSections = (item.sections || []).filter((child) => child.status === "published");
    return `<div class="toc-item section${item.id === chapter.id ? " active" : ""}">${escapeHtml(item.title)}</div>${publishedSections.length ? `<div class="toc-children">${publishedSections.map((child) => { const unit = sectionSequence.find((candidate) => candidate.section.id === child.id); return `<button class="toc-item${child.id === section.id ? " active" : ""}" data-action="open-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(child.id)}"><span class="toc-index">${escapeHtml(unit?.unitLabel || "")}</span><span class="toc-title">${escapeHtml(child.title)}</span></button>`; }).join("")}</div>` : `<div class="toc-pending">${escapeHtml(item.summary || "正文尚未发布。")}</div>`}`;
  }).join("");

  return `<section class="reader-screen" id="screen-reader" aria-labelledby="reader-section-title">
    <div class="reader-top"><div class="reader-top-inner">${backMarkup}<div class="reader-title"><span class="small-label">当前课程</span><strong>${escapeHtml(course.title)}</strong></div><div class="reader-progress"><span class="small-label">学习单元 ${escapeHtml(currentUnit?.unitLabel || "--")} / ${escapeHtml(currentUnit?.total || "0")}</span>${progressBar(progress.completionRate)}</div></div></div>
    <div class="reader-layout">
      <aside class="toc" aria-label="课程目录"><div class="toc-course"><span class="small-label">课程目录</span><strong>${escapeHtml(course.title)}</strong></div><div class="toc-list">${toc}</div></aside>
      <article class="reader-article"><div class="article-meta"><span class="mono-label">${escapeHtml(course.domain || "")}</span><span class="mono-label">${escapeHtml(chapter.title || "")}</span></div><h1 id="reader-section-title">${escapeHtml(section.title)}</h1>${section.lead ? `<p class="article-lead">${escapeHtml(section.lead)}</p>` : ""}${route.focus && !focusBlock ? `<p class="search-target-note" role="status">原搜索位置已不可用，已打开当前小节。</p>` : ""}<div class="article-body">${(section.blocks || []).map((block, index) => renderContentBlock(block, { section, blockIndex: index, focus: route.focus })).join("")}</div><div class="quiz-cta"><h3>理解检查</h3><button class="primary-button" data-action="start-quiz" data-course-id="${escapeHtml(course.id)}" data-quiz-id="${escapeHtml(section.quizId)}" data-section-id="${escapeHtml(section.id)}">开始理解检查　→</button></div><div class="reader-next">${nextSection ? `<button class="secondary-button" data-action="complete-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}" data-next-section-id="${escapeHtml(nextSection.id)}">读完，继续下一段　→</button>` : `<button class="secondary-button" data-action="complete-section" data-course-id="${escapeHtml(course.id)}" data-section-id="${escapeHtml(section.id)}">标记为已读　→</button>`}</div></article>
    </div>
  </section>`;
}

export { renderInlineText, renderRichBlockBody };
