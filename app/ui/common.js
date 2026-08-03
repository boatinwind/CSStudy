export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function now() {
  return new Date().toISOString();
}

export function makeId(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function formatDate(value) {
  if (!value) return "时间未记录";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "时间未记录"
    : date.toLocaleString("zh-CN", { hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export function percent(rate) {
  return Math.round(Math.max(0, Math.min(1, Number(rate) || 0)) * 100);
}

export function progressBar(rate, label = "阅读进度") {
  return `<div class="progress-track" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent(rate)}"><span style="width:${percent(rate)}%"></span></div>`;
}

export function courseActionLabel(progress) {
  if (!progress || progress.status === "notStarted") return "开始　→";
  if (progress.status === "completed") return "回顾　→";
  return "继续　→";
}

export function renderEmptyState(title, copy, action = null) {
  return `<div class="home-empty"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(copy)}</p>${action ? `<button class="text-button" data-route="${escapeHtml(action.route)}">${escapeHtml(action.label)}　→</button>` : ""}</div>`;
}

export function renderErrorState(title, copy, action = { route: "library", label: "返回内容库" }) {
  return `<section class="screen"><div class="not-found"><div class="eyebrow">Content unavailable</div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(copy)}</p><button class="primary-button" data-route="${escapeHtml(action.route)}">${escapeHtml(action.label)}　→</button></div></section>`;
}

export function showToast(element, message, previousTimer = null, duration = 2800) {
  if (!element) return null;
  element.textContent = message;
  element.classList.add("visible");
  if (previousTimer) globalThis.clearTimeout(previousTimer);
  return globalThis.setTimeout(() => element.classList.remove("visible"), duration);
}
