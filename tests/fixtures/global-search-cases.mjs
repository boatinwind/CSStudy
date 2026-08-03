export const globalSearchCases = [
  {
    id: "course-title",
    query: "CISA 信息系统审计基础",
    expectedEntityType: "course",
    expectedEntityId: "cisa-audit-foundation"
  },
  {
    id: "chapter-title",
    query: "审计授权与审计计划",
    expectedEntityType: "chapter",
    expectedEntityId: "cisa-audit-planning"
  },
  {
    id: "section-title",
    query: "审计章程：审计职能从哪里获得授权",
    expectedEntityType: "section",
    expectedEntityId: "cisa-charter"
  },
  {
    id: "content-block",
    query: "职能层面的授权问题",
    expectedEntityType: "block",
    expectedParentId: "cisa-charter"
  },
  {
    id: "quiz-question",
    query: "下一年度新增三个云平台审计项目",
    expectedEntityType: "question",
    expectedEntityId: "cisa-charter-q1",
    expectedParentId: "cisa-charter"
  },
  {
    id: "chinese-phrase",
    query: "风险驱动审计",
    expectedEntityType: "block"
  },
  {
    id: "multi-term-and",
    query: "授权 独立性",
    expectedEntityType: "block"
  },
  {
    id: "english-case-insensitive",
    query: "audit charter",
    expectedEntityType: "section",
    expectedEntityId: "cisa-charter"
  },
  {
    id: "no-results",
    query: "global-search-fixture-term-does-not-exist",
    expectedCount: 0
  }
];

export const invalidSearchTargetCase = {
  id: "stale-release-target",
  route: {
    name: "reader",
    courseId: "cisa-audit-foundation",
    sectionId: "cisa-charter",
    query: "审计章程",
    focus: "missing-block-id",
    releaseId: "release-cisa-audit-v0-1",
    from: "search",
    returnType: "block",
    returnCourseId: "cisa-audit-foundation"
  },
  expectedError: "内容版本已经变化"
};
