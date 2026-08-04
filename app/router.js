export const routeLabels = {
  home: "内容库",
  library: "内容库",
  search: "搜索结果",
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

function setParam(params, key, value) {
  if (value == null || String(value) === "") return;
  params.set(key, String(value));
}

function appendParams(path, params) {
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

function parseSearchContext(params) {
  const context = {
    query: params.get("q") || "",
    focus: params.get("focus") || "",
    releaseId: params.get("releaseId") || "",
    from: params.get("from") || "",
    returnType: params.get("type") || "",
    returnCourseId: params.get("course") || ""
  };
  return Object.fromEntries(Object.entries(context).filter(([, value]) => value !== ""));
}

export function parseRoute(hash = globalThis.location?.hash || "") {
  const raw = String(hash).replace(/^#/, "") || "/library";
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean).map(decodePart);
  const params = new URLSearchParams(query);

  if (parts[0] === "library" || parts[0] === "home") return { name: "library" };
  if (parts[0] === "search") {
    const source = params.get("source") || "";
    return {
      name: "search",
      query: params.get("q") || "",
      type: params.get("type") || "",
      courseId: params.get("course") || "",
      ...(source ? { source } : {})
    };
  }
  if (parts[0] === "admin" && parts[1] === "review" && parts[2]) return { name: "review", jobId: parts[2] };
  if (parts[0] === "admin") return { name: "admin" };
  if (parts[0] === "read" && parts[1] && parts[2]) return { name: "reader", courseId: parts[1], sectionId: parts[2], ...parseSearchContext(params) };
  if (parts[0] === "read" && parts[1]) return { name: "reader", sectionId: parts[1], legacy: true };
  if (parts[0] === "quiz" && parts[1] && parts[2] && parts[3]) return { name: "quiz", courseId: parts[1], sectionId: parts[2], quizId: parts[3], ...parseSearchContext(params) };
  if (parts[0] === "quiz" && parts[1]) return { name: "quiz", quizId: parts[1], sectionId: params.get("section"), legacy: true };
  return { name: "library" };
}

export function formatRoute(route) {
  if (!route || route.name === "home") return "/library";
  if (route.name === "library") return "/library";
  if (route.name === "admin") return "/admin";
  if (route.name === "review" && route.jobId) return `/admin/review/${encodeURIComponent(route.jobId)}`;
  if (route.name === "search") {
    const params = new URLSearchParams();
    setParam(params, "q", route.query);
    setParam(params, "type", route.typeFilter ?? route.type);
    setParam(params, "course", route.courseFilter ?? route.courseId);
    setParam(params, "source", route.source);
    return appendParams("/search", params);
  }
  if (route.name === "reader" && route.courseId && route.sectionId) {
    const params = new URLSearchParams();
    setParam(params, "q", route.query);
    setParam(params, "focus", route.focus);
    setParam(params, "releaseId", route.releaseId);
    setParam(params, "from", route.from);
    setParam(params, "type", route.returnType);
    setParam(params, "course", route.returnCourseId);
    return appendParams(`/read/${encodeURIComponent(route.courseId)}/${encodeURIComponent(route.sectionId)}`, params);
  }
  if (route.name === "reader" && route.sectionId) return `/read/${encodeURIComponent(route.sectionId)}`;
  if (route.name === "quiz" && route.courseId && route.sectionId && route.quizId) {
    const params = new URLSearchParams();
    setParam(params, "q", route.query);
    setParam(params, "focus", route.focus);
    setParam(params, "releaseId", route.releaseId);
    setParam(params, "from", route.from);
    setParam(params, "type", route.returnType);
    setParam(params, "course", route.returnCourseId);
    return appendParams(`/quiz/${encodeURIComponent(route.courseId)}/${encodeURIComponent(route.sectionId)}/${encodeURIComponent(route.quizId)}`, params);
  }
  if (route.name === "quiz" && route.quizId) {
    const params = new URLSearchParams();
    setParam(params, "section", route.sectionId);
    setParam(params, "q", route.query);
    setParam(params, "focus", route.focus);
    setParam(params, "releaseId", route.releaseId);
    setParam(params, "from", route.from);
    setParam(params, "type", route.returnType);
    setParam(params, "course", route.returnCourseId);
    return appendParams(`/quiz/${encodeURIComponent(route.quizId)}`, params);
  }
  return "/library";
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
  if ((route?.name === "reader" || route?.name === "quiz") && route.from === "search") {
    return {
      name: "search",
      query: route.query || "",
      typeFilter: route.returnType || "",
      courseFilter: route.returnCourseId || ""
    };
  }
  if (route?.name === "quiz" && context.courseId && context.sectionId) return { name: "reader", courseId: context.courseId, sectionId: context.sectionId };
  if (route?.name === "reader" || route?.name === "quiz") return { name: "library" };
  if (route?.name === "review" || route?.name === "admin") return { name: "admin" };
  return context.fallback || { name: "library" };
}

export function renderRoute(route, renderers, context = {}) {
  const renderer = renderers?.[route?.name] || renderers?.library;
  return renderer ? renderer({ ...context, route }) : "";
}
