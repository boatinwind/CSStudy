import {
  findChapter,
  findCourse,
  findQuiz,
  getPublishedCourses
} from "./content.js";
import { isLearnerVisible, resolveReleaseContext } from "./release.js";

export const SEARCH_ENTITY_TYPES = ["course", "chapter", "section", "block", "question"];

export const SEARCH_TYPE_LABELS = {
  all: "全部",
  course: "课程",
  chapter: "章节",
  section: "小节",
  block: "正文",
  question: "题目"
};

const ENTITY_TYPE_ORDER = new Map(SEARCH_ENTITY_TYPES.map((type, index) => [type, index]));
const FIELD_WEIGHTS = {
  title: 100,
  body: 50,
  path: 30,
  type: 12,
  description: 24
};

function stableSerialize(value) {
  if (Array.isArray(value)) return `[${value.map((item) => stableSerialize(item)).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableSerialize(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value ?? null);
}

function stableHash(value) {
  let hash = 2166136261;
  const text = stableSerialize(value);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase();
}

export function normalizeSearchQuery(input) {
  const rawQuery = String(typeof input === "object" ? input?.rawQuery ?? input?.query ?? "" : input ?? "");
  const normalizedQuery = normalizeSearchText(rawQuery);
  return {
    rawQuery,
    normalizedQuery,
    terms: normalizedQuery.split(" ").filter(Boolean)
  };
}

function normalizeFilter(value, allowedValues) {
  const normalized = String(value ?? "").trim();
  return allowedValues.has(normalized) ? normalized : "";
}

export function toSearchQueryState(input = {}) {
  const base = normalizeSearchQuery(typeof input === "string" ? input : input?.rawQuery ?? input?.query ?? "");
  const typeFilter = normalizeFilter(input?.typeFilter ?? input?.type, new Set(["", "all", ...SEARCH_ENTITY_TYPES]));
  const courseFilter = String(input?.courseFilter ?? input?.course ?? input?.courseId ?? "").trim();
  return {
    ...base,
    typeFilter: typeFilter === "all" ? "" : typeFilter,
    courseFilter,
    source: String(input?.source ?? "")
  };
}

export function getStableBlockId(section, block) {
  if (block?.id) return String(block.id);
  const sectionId = String(section?.id || "unknown-section");
  return `block-${sectionId}-${stableHash({
    sectionId,
    type: block?.type || "paragraph",
    title: block?.title || "",
    body: block?.body || "",
    items: Array.isArray(block?.items) ? block.items : []
  })}`;
}

function joinValues(values) {
  return values
    .flatMap((value) => Array.isArray(value) ? value : [value])
    .filter((value) => value != null && String(value).trim())
    .map((value) => String(value).trim())
    .join(" ");
}

function contentTypeLabel(entityType, blockType = "") {
  if (entityType !== "block") return SEARCH_TYPE_LABELS[entityType] || "内容";
  return {
    definition: "定义",
    example: "例子",
    keypoints: "关键点",
    misconception: "常见误区",
    mechanism: "机制",
    comparison: "对比",
    boundary: "边界"
  }[blockType] || "正文";
}

function createSearchDocument({
  entityType,
  entityId,
  course,
  chapter = null,
  section = null,
  quiz = null,
  question = null,
  title,
  breadcrumb,
  fields,
  target
}) {
  const searchFields = Object.fromEntries(Object.entries(fields)
    .map(([name, value]) => [name, joinValues([value])])
    .filter(([, value]) => value));
  const normalizedFields = Object.fromEntries(Object.entries(searchFields)
    .map(([name, value]) => [name, normalizeSearchText(value)]));
  const contentType = contentTypeLabel(entityType, fields.blockType || "");
  return {
    entityId: String(entityId),
    entityType,
    courseId: course.id,
    chapterId: target.chapterId || chapter?.id || null,
    sectionId: target.sectionId || section?.id || null,
    quizId: quiz?.id || null,
    questionId: question?.id || null,
    releaseId: course.releaseId,
    releaseVersion: course.releaseVersion,
    displayFields: {
      title: String(title || "未命名内容"),
      breadcrumb: String(breadcrumb || course.title || ""),
      contentType
    },
    searchFields,
    normalizedFields,
    target: {
      routeName: target.routeName,
      targetType: target.targetType || entityType,
      courseId: course.id,
      chapterId: target.chapterId || chapter?.id || null,
      sectionId: target.sectionId || section?.id || null,
      blockId: target.blockId || null,
      quizId: quiz?.id || null,
      questionId: question?.id || null,
      releaseId: course.releaseId,
      releaseVersion: course.releaseVersion
    }
  };
}

function publishedChapters(course) {
  return (course.chapters || []).filter((chapter) => chapter.status === "published");
}

function publishedSections(chapter) {
  return (chapter.sections || []).filter((section) => section.status === "published");
}

function chapterPath(course, chapter) {
  return [course.title, chapter.title].filter(Boolean).join(" / ");
}

function sectionPath(course, chapter, section) {
  return [course.title, chapter.title, section.title].filter(Boolean).join(" / ");
}

function blockBody(block) {
  return joinValues([block.title, block.body, block.items]);
}

function buildCourseDocument(course, firstSection) {
  return createSearchDocument({
    entityType: "course",
    entityId: course.id,
    course,
    title: course.title,
    breadcrumb: course.title,
    fields: {
      title: course.title,
      description: course.description,
      path: course.domain
    },
    target: {
      routeName: "reader",
      targetType: "course",
      sectionId: firstSection?.id || null
    }
  });
}

function buildChapterDocument(course, chapter, firstSection) {
  return createSearchDocument({
    entityType: "chapter",
    entityId: chapter.id,
    course,
    chapter,
    section: firstSection,
    title: chapter.title,
    breadcrumb: chapterPath(course, chapter),
    fields: {
      title: chapter.title,
      body: chapter.summary,
      path: chapterPath(course, chapter)
    },
    target: {
      routeName: "reader",
      targetType: "chapter",
      sectionId: firstSection?.id || null
    }
  });
}

function buildSectionDocument(course, chapter, section) {
  return createSearchDocument({
    entityType: "section",
    entityId: section.id,
    course,
    chapter,
    section,
    title: section.title,
    breadcrumb: sectionPath(course, chapter, section),
    fields: {
      title: section.title,
      body: joinValues([section.lead, section.relatedConcepts]),
      path: sectionPath(course, chapter, section)
    },
    target: {
      routeName: "reader",
      targetType: "section"
    }
  });
}

function buildBlockDocument(course, chapter, section, block) {
  const blockId = getStableBlockId(section, block);
  const typeLabel = contentTypeLabel("block", block.type);
  return createSearchDocument({
    entityType: "block",
    entityId: blockId,
    course,
    chapter,
    section,
    title: block.title || typeLabel,
    breadcrumb: sectionPath(course, chapter, section),
    fields: {
      title: block.title || typeLabel,
      body: blockBody(block),
      path: sectionPath(course, chapter, section),
      type: typeLabel,
      blockType: block.type
    },
    target: {
      routeName: "reader",
      targetType: "block",
      blockId
    }
  });
}

function buildQuestionDocument(course, chapter, section, quiz, question) {
  return createSearchDocument({
    entityType: "question",
    entityId: question.id,
    course,
    chapter,
    section,
    quiz,
    question,
    title: question.prompt,
    breadcrumb: sectionPath(course, chapter, section),
    fields: {
      title: question.prompt,
      body: quiz.title,
      path: sectionPath(course, chapter, section),
      type: "题目"
    },
    target: {
      routeName: "quiz",
      targetType: "question",
      questionId: question.id
    }
  });
}

export function buildSearchDocuments(state) {
  const documents = [];
  for (const course of getPublishedCourses(state)) {
    const chapters = publishedChapters(course);
    const firstSection = chapters.flatMap((chapter) => publishedSections(chapter))[0] || null;
    documents.push(buildCourseDocument(course, firstSection));
    for (const chapter of chapters) {
      const sections = publishedSections(chapter);
      documents.push(buildChapterDocument(course, chapter, sections[0] || null));
      for (const section of sections) {
        documents.push(buildSectionDocument(course, chapter, section));
        for (const block of section.blocks || []) {
          documents.push(buildBlockDocument(course, chapter, section, block));
        }
        const quiz = section.quizId ? findQuiz(section.quizId) : null;
        if (!quiz || quiz.courseId !== course.id) continue;
        for (const question of quiz.questions || []) {
          if (!question.id || !String(question.prompt || "").trim()) continue;
          documents.push(buildQuestionDocument(course, chapter, section, quiz, question));
        }
      }
    }
  }
  return documents;
}

function getDocumentFieldMatches(document, terms) {
  return Object.entries(document.normalizedFields)
    .filter(([, value]) => terms.some((term) => value.includes(term)))
    .map(([name]) => name);
}

function documentMatches(document, terms) {
  return terms.every((term) => Object.values(document.normalizedFields).some((value) => value.includes(term)));
}

function scoreDocument(document, terms, matchedFields) {
  let score = matchedFields.reduce((total, field) => total + (FIELD_WEIGHTS[field] || 10), 0);
  for (const term of terms) {
    const title = document.normalizedFields.title || "";
    if (title === term) score += 80;
    else if (title.startsWith(term)) score += 35;
    else if (title.includes(term)) score += 15;
    for (const [field, value] of Object.entries(document.normalizedFields)) {
      if (value.includes(term)) score += Math.min(12, value.split(term).length - 1);
      if (field === "path" && value.startsWith(term)) score += 5;
    }
  }
  return score;
}

function firstMatchIndex(text, terms) {
  const normalized = normalizeSearchText(text);
  return terms
    .map((term) => normalized.indexOf(term))
    .filter((index) => index >= 0)
    .sort((left, right) => left - right)[0] ?? -1;
}

function chooseSearchSnippet(document, terms) {
  const fields = ["body", "title", "description", "path"];
  const field = fields.find((name) => document.searchFields[name] && firstMatchIndex(document.searchFields[name], terms) >= 0)
    || fields.find((name) => document.searchFields[name])
    || "title";
  const value = document.searchFields[field] || document.displayFields.title;
  const maxLength = 180;
  if (value.length <= maxLength) return { snippet: value, snippetField: field };
  const matchIndex = firstMatchIndex(value, terms);
  const start = Math.max(0, (matchIndex < 0 ? 0 : matchIndex) - 70);
  const end = Math.min(value.length, start + maxLength);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < value.length ? "…" : "";
  return { snippet: `${prefix}${value.slice(start, end)}${suffix}`, snippetField: field };
}

export function getMatchRanges(text, terms) {
  const source = String(text ?? "");
  const normalized = normalizeSearchText(source);
  const ranges = [];
  for (const term of terms || []) {
    if (!term) continue;
    let cursor = 0;
    while (cursor < normalized.length) {
      const index = normalized.indexOf(term, cursor);
      if (index < 0) break;
      ranges.push({ start: index, end: index + term.length });
      cursor = index + Math.max(term.length, 1);
    }
  }
  return ranges
    .sort((left, right) => left.start - right.start || left.end - right.end)
    .reduce((merged, range) => {
      const previous = merged.at(-1);
      if (previous && range.start <= previous.end) previous.end = Math.max(previous.end, range.end);
      else merged.push({ ...range });
      return merged;
    }, []);
}

function toSearchResult(document, queryState) {
  const matchedFields = getDocumentFieldMatches(document, queryState.terms);
  const { snippet, snippetField } = chooseSearchSnippet(document, queryState.terms);
  return {
    entityId: document.entityId,
    entityType: document.entityType,
    courseId: document.courseId,
    chapterId: document.chapterId,
    sectionId: document.sectionId,
    quizId: document.quizId,
    questionId: document.questionId,
    releaseId: document.releaseId,
    releaseVersion: document.releaseVersion,
    title: document.displayFields.title,
    breadcrumb: document.displayFields.breadcrumb,
    contentType: document.displayFields.contentType,
    snippet,
    snippetField,
    matchedFields,
    matchRanges: getMatchRanges(snippet, queryState.terms),
    titleRanges: getMatchRanges(document.displayFields.title, queryState.terms),
    target: { ...document.target },
    score: scoreDocument(document, queryState.terms, matchedFields)
  };
}

export function dedupeSearchResults(results) {
  const seen = new Set();
  return results.filter((result) => {
    const key = `${result.entityType}:${result.entityId}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function sortSearchResults(results) {
  return [...results].sort((left, right) => right.score - left.score
    || (ENTITY_TYPE_ORDER.get(left.entityType) || 0) - (ENTITY_TYPE_ORDER.get(right.entityType) || 0)
    || String(left.breadcrumb).localeCompare(String(right.breadcrumb), "zh-CN")
    || String(left.entityId).localeCompare(String(right.entityId), "en"));
}

export function filterSearchResults(results, filters = {}) {
  const typeFilter = normalizeFilter(filters.typeFilter ?? filters.type, new Set(["", "all", ...SEARCH_ENTITY_TYPES]));
  const courseFilter = String(filters.courseFilter ?? filters.course ?? "").trim();
  return results.filter((result) => (!typeFilter || typeFilter === "all" || result.entityType === typeFilter)
    && (!courseFilter || result.courseId === courseFilter));
}

export function searchDocuments(documents, input, options = {}) {
  const queryState = toSearchQueryState(input);
  if (!queryState.terms.length) return [];
  const filteredDocuments = (documents || [])
    .filter((document) => documentMatches(document, queryState.terms))
    .filter((document) => (!queryState.typeFilter || document.entityType === queryState.typeFilter))
    .filter((document) => (!queryState.courseFilter || document.courseId === queryState.courseFilter));
  const results = sortSearchResults(dedupeSearchResults(filteredDocuments.map((document) => toSearchResult(document, queryState))));
  return Number.isInteger(options.limit) && options.limit >= 0 ? results.slice(0, options.limit) : results;
}

export function isSearchDocumentVisible(document, state) {
  if (!document?.courseId || !document.releaseId) return false;
  const course = findCourse(document.courseId, state);
  if (!isLearnerVisible(course) || course.releaseId !== document.releaseId) return false;
  if (document.entityType === "course") return true;
  if (document.chapterId) {
    const chapter = findChapter(course, document.chapterId);
    if (!chapter || chapter.status !== "published") return false;
  }
  if (!document.sectionId) return false;
  const context = resolveReleaseContext(document.courseId, document.sectionId, state, document.releaseId);
  if (!context?.course || !context.section) return false;
  if (document.entityType === "block") {
    const block = (context.section.blocks || []).find((candidate) => getStableBlockId(context.section, candidate) === document.target?.blockId);
    return Boolean(block);
  }
  if (document.entityType === "question") {
    const quiz = findQuiz(document.quizId);
    return Boolean(quiz
      && quiz.courseId === document.courseId
      && context.section.quizId === quiz.id
      && quiz.questions?.some((question) => question.id === document.questionId));
  }
  return true;
}

export function getSearchResults(state, input, options = {}) {
  const documents = buildSearchDocuments(state).filter((document) => isSearchDocumentVisible(document, state));
  return searchDocuments(documents, input, options);
}

export function getSearchPreviewResults(state, input, limit = 6) {
  return getSearchResults(state, input, { limit });
}

export function getSearchResultRoute(result, input) {
  const queryState = toSearchQueryState(input);
  const target = result?.target;
  if (!target?.routeName || !target.courseId || !target.sectionId) return null;
  return {
    name: target.routeName,
    courseId: target.courseId,
    sectionId: target.sectionId,
    quizId: target.quizId || undefined,
    query: queryState.rawQuery,
    focus: target.blockId || target.questionId || "",
    releaseId: target.releaseId,
    from: "search",
    returnType: queryState.typeFilter,
    returnCourseId: queryState.courseFilter
  };
}

export function getSearchFilterOptions(state) {
  return {
    types: SEARCH_ENTITY_TYPES.map((value) => ({ value, label: SEARCH_TYPE_LABELS[value] })),
    courses: getPublishedCourses(state).map((course) => ({ value: course.id, label: course.title }))
  };
}
