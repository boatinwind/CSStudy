export const routeLabels = {
  home: "学习首页",
  library: "内容库",
  reader: "正在阅读",
  quiz: "章节测验",
  admin: "内容管理",
  review: "审核详情"
};

function decodePart(value) {
  try {
    return decodeURIComponent(value || "");
  } catch {
    return "";
  }
}

export function parseRoute(hash = globalThis.location?.hash || "") {
  const raw = String(hash).replace(/^#/, "") || "/home";
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean).map(decodePart);
  const params = new URLSearchParams(query);

  if (parts[0] === "library") return { name: "library" };
  if (parts[0] === "admin" && parts[1] === "review" && parts[2]) return { name: "review", jobId: parts[2] };
  if (parts[0] === "admin") return { name: "admin" };
  if (parts[0] === "read" && parts[1] && parts[2]) return { name: "reader", courseId: parts[1], sectionId: parts[2] };
  if (parts[0] === "read" && parts[1]) return { name: "reader", sectionId: parts[1], legacy: true };
  if (parts[0] === "quiz" && parts[1] && parts[2] && parts[3]) return { name: "quiz", courseId: parts[1], sectionId: parts[2], quizId: parts[3] };
  if (parts[0] === "quiz" && parts[1]) return { name: "quiz", quizId: parts[1], sectionId: params.get("section"), legacy: true };
  return { name: "home" };
}

export function formatRoute(route) {
  if (!route || route.name === "home") return "/home";
  if (route.name === "library") return "/library";
  if (route.name === "admin") return "/admin";
  if (route.name === "review" && route.jobId) return `/admin/review/${encodeURIComponent(route.jobId)}`;
  if (route.name === "reader" && route.courseId && route.sectionId) return `/read/${encodeURIComponent(route.courseId)}/${encodeURIComponent(route.sectionId)}`;
  if (route.name === "reader" && route.sectionId) return `/read/${encodeURIComponent(route.sectionId)}`;
  if (route.name === "quiz" && route.courseId && route.sectionId && route.quizId) return `/quiz/${encodeURIComponent(route.courseId)}/${encodeURIComponent(route.sectionId)}/${encodeURIComponent(route.quizId)}`;
  if (route.name === "quiz" && route.quizId) return `/quiz/${encodeURIComponent(route.quizId)}${route.sectionId ? `?section=${encodeURIComponent(route.sectionId)}` : ""}`;
  return "/home";
}

export function navigate(target, location = globalThis.location) {
  const path = typeof target === "string" ? target : formatRoute(target);
  const normalized = path.startsWith("#") ? path : `#${path}`;
  if (!location) return normalized;
  if (location.hash === normalized) return { changed: false, path: normalized };
  location.hash = normalized;
  return { changed: true, path: normalized };
}

export function getReturnRoute(route, context = {}) {
  if (route?.name === "quiz" && context.courseId && context.sectionId) return { name: "reader", courseId: context.courseId, sectionId: context.sectionId };
  if (route?.name === "reader" || route?.name === "quiz") return { name: "library" };
  if (route?.name === "review" || route?.name === "admin") return { name: "admin" };
  return context.fallback || { name: "home" };
}

export function renderRoute(route, renderers, context = {}) {
  const renderer = renderers?.[route?.name] || renderers?.home;
  return renderer ? renderer({ ...context, route }) : "";
}
