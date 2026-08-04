import assert from "node:assert/strict";
import { courses, quizzes, seedJobs, seedState } from "../app/data.js";
import { createStore, getLearningUnits } from "../app/store.js";
import { getPublishedCourses, publishedSectionContext, validatePublishedRelease, validateState } from "../app/domain/content.js";
import { approveJob, archiveRelease, canApprove, canPublish, publishRelease, resolveReleaseContext } from "../app/domain/release.js";
import { getCourseProgress, getNextLearningUnit, getRecentLearning, openSection, recordQuizAttempt, saveSectionProgress, submitQuizAnswer } from "../app/domain/learning.js";
import { formatRoute, getReturnRoute, parseRoute } from "../app/router.js";
import { matchesCourseSearch, renderCourseOutline, renderCourseRow, renderLibrary } from "../app/screens/library.js";
import { getReflectionGuidance, renderQuiz } from "../app/screens/quiz.js";
import { renderReader } from "../app/screens/reader.js";

const validStatuses = new Set(["draft", "processing", "review", "approved", "published", "failed", "archived"]);
const validQuestionTypes = new Set(["single", "multiple", "trueFalse", "scenario", "reflection"]);

function collectIds(items, label) {
  const ids = items.map((item) => item?.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, `${label} ID 不得重复`);
  assert.equal(ids.length, items.length, `${label} 每项必须有稳定 ID`);
  return new Set(ids);
}

const courseIds = collectIds(courses, "课程");
const quizIds = collectIds(quizzes, "测验");
const sectionIds = new Set();
const blockIds = new Set();

for (const course of courses) {
  assert.ok(course.releaseId, `${course.id} 必须有 releaseId`);
  assert.ok(course.releaseVersion, `${course.id} 必须有 releaseVersion`);
  assert.ok(validStatuses.has(course.status), `${course.id} 状态必须在契约内`);

  const chapterIds = collectIds(course.chapters || [], `${course.id} 章节`);
  const units = getLearningUnits(course);
  assert.deepEqual(units.map((unit) => unit.ordinal), Array.from({ length: units.length }, (_, index) => index + 1), `${course.id} 学习单元必须连续`);

  for (const chapter of course.chapters || []) {
    assert.ok(chapterIds.has(chapter.id));
    for (const section of chapter.sections || []) {
      assert.equal(sectionIds.has(section.id), false, `小节 ID 不得跨课程重复：${section.id}`);
      sectionIds.add(section.id);
      assert.ok(Array.isArray(section.blocks), `${section.id} 必须有正文区块数组`);
      for (const block of section.blocks) {
        assert.equal(blockIds.has(block.id), false, `正文区块 ID 不得重复：${block.id}`);
        if (block.id) blockIds.add(block.id);
        assert.ok(String(block.body ?? "").trim() || Array.isArray(block.items), `${section.id} 正文区块不能是空内容`);
      }
      assert.ok(quizIds.has(section.quizId), `${section.id} 必须关联已存在的 Quiz`);
    }
  }
}

for (const quiz of quizzes) {
  assert.ok(courseIds.has(quiz.courseId), `${quiz.id} 必须关联已存在课程`);
  assert.ok(Array.isArray(quiz.questions) && quiz.questions.length > 0, `${quiz.id} 必须有题目`);
  collectIds(quiz.questions, `${quiz.id} 题目`);
  for (const question of quiz.questions) {
    assert.ok(validQuestionTypes.has(question.type), `${question.id} 题型不在 PRD 范围内`);
    assert.ok(Array.isArray(question.options), `${question.id} 必须显式声明 options`);
    assert.ok(Array.isArray(question.correct), `${question.id} 必须显式声明 correct`);
    if (question.type === "reflection") {
      assert.equal(question.options.length, 0, `${question.id} 自我判断题不得有选项`);
      assert.equal(question.correct.length, 0, `${question.id} 自我判断题不得按索引计分`);
      assert.ok(question.correctAnswer, `${question.id} 必须有参考判断`);
    }
  }
}

for (const job of seedJobs) {
  assert.ok(job.id && job.sourceId, "任务必须有稳定任务和来源 ID");
  assert.ok(validStatuses.has(job.status), `${job.id} 状态必须在契约内`);
  if (job.courseId) assert.ok(courseIds.has(job.courseId), `${job.id} 的 courseId 必须存在`);
  assert.ok(job.releaseVersion, `${job.id} 必须记录内容版本`);
}

assert.equal(seedState.learner.id, "learner-1", "默认学习者必须稳定");
assert.equal(seedState.schemaVersion, 1, "当前本地状态 schema 版本必须稳定");

assert.deepEqual(parseRoute("#/read/cisa-audit-foundation/cisa-charter"), { name: "reader", courseId: "cisa-audit-foundation", sectionId: "cisa-charter" });
assert.deepEqual(parseRoute("#/quiz/pi-course-v0.1/pi-ch01-u01/pi-quiz-ch01-u01"), { name: "quiz", courseId: "pi-course-v0.1", sectionId: "pi-ch01-u01", quizId: "pi-quiz-ch01-u01" });
assert.equal(formatRoute({ name: "reader", courseId: "cisa-audit-foundation", sectionId: "cisa-charter" }), "/read/cisa-audit-foundation/cisa-charter");
assert.deepEqual(getReturnRoute({ name: "reader" }), { name: "library" });
assert.deepEqual(getReturnRoute({ name: "quiz" }, { courseId: "cisa-audit-foundation", sectionId: "cisa-charter" }), { name: "reader", courseId: "cisa-audit-foundation", sectionId: "cisa-charter" });

const published = getPublishedCourses(seedState);
assert.deepEqual(published.map((course) => course.id), ["cisa-audit-foundation", "pi-course-v0.1", "fde-frontline-deployment"], "学习者读取模型只返回已发布课程");
assert.equal(validateState(seedState).valid, true, "当前 fixture 的课程关系必须可验证");
assert.equal(validatePublishedRelease(courses.find((course) => course.id === "cisa-audit-foundation")).valid, true, "已发布课程必须具备完整 release");
const cisaContext = resolveReleaseContext("cisa-audit-foundation", "cisa-charter", seedState);
assert.equal(cisaContext.releaseId, "release-cisa-audit-v0-2");
assert.equal(cisaContext.releaseVersion, "v0.2");
assert.equal(cisaContext.section.id, "cisa-charter");
assert.equal(publishedSectionContext("cisa-charter", seedState)?.course.id, "cisa-audit-foundation");

assert.deepEqual(getRecentLearning(seedState).map((course) => course.id), ["pi-course-v0.1", "cisa-audit-foundation"]);
const initialProgress = getCourseProgress(seedState, "pi-course-v0.1");
const openedState = openSection(seedState, "pi-course-v0.1", "pi-ch01-u01", "2026-08-02T10:00:00.000Z");
assert.equal(seedState.progress["pi-course-v0.1"].lastOpenedAt, "2026-08-02T09:10:00.000Z", "openSection 不得修改输入状态");
assert.equal(openedState.progress["pi-course-v0.1"].sectionId, "pi-ch01-u01");
assert.equal(openedState.progress["pi-course-v0.1"].releaseId, "pi-course-v0.1");
const firstPiUnit = getLearningUnits(courses.find((course) => course.id === "pi-course-v0.1"))[0];
assert.equal(getNextLearningUnit(courses.find((course) => course.id === "pi-course-v0.1"), firstPiUnit.section.id)?.ordinal, 2);
const completedState = saveSectionProgress(openedState, { courseId: "pi-course-v0.1", sectionId: "pi-ch01-u01", status: "reading", lastPosition: "section-complete", completionRate: 1 / 73, completedSectionIds: ["pi-ch01-u01"], timestamp: "2026-08-02T10:01:00.000Z" });
assert.equal(completedState.progress["pi-course-v0.1"].completionRate, 1 / 73);
const attemptState = recordQuizAttempt(completedState, { id: "attempt-test", courseId: "pi-course-v0.1", sectionId: "pi-ch01-u01", quizId: "pi-quiz-ch01-u01", questionId: "pi-q-ch01-u01", answer: null, isCorrect: null, releaseId: "release-pi-course-v0-1", releaseVersion: "v0.1" });
assert.equal(attemptState.attempts.at(-1).releaseId, "release-pi-course-v0-1");
assert.equal(submitQuizAnswer({ type: "reflection", options: [], correct: [], correctAnswer: "参考判断" }, []).isCorrect, null);
globalThis.window = { localStorage: { getItem: () => null, setItem: () => { throw new Error("storage unavailable"); } } };
const failingStore = createStore();
const failedPersistence = failingStore.update((state) => openSection(state, "pi-course-v0.1", "pi-ch01-u01"));
assert.equal(failedPersistence.persisted, false, "持久化失败必须显式返回 persisted=false");
assert.equal(failedPersistence.state.progress["pi-course-v0.1"].sectionId, "pi-ch01-u01", "持久化失败不能清空当前进度");

const cisaReaderHtml = renderReader({ state: seedState, route: { name: "reader", courseId: "cisa-audit-foundation", sectionId: "cisa-charter" } });
assert.match(cisaReaderHtml, /审计章程/);
assert.match(cisaReaderHtml, /理解检查/);
const cisaLibraryHtml = renderLibrary({ state: seedState });
const cisaSelectedState = { ...seedState, selectedCourseId: "cisa-audit-foundation" };
const selectedCourseRowHtml = renderCourseRow(courses.find((course) => course.id === "cisa-audit-foundation"), cisaSelectedState, 1);
const unselectedCourseRowHtml = renderCourseRow(courses.find((course) => course.id === "pi-course-v0.1"), cisaSelectedState, 2);
assert.doesNotMatch(selectedCourseRowHtml, /data-action="open-course"|继续|开始/, "左侧课程列表不应显示重复的学习入口");
assert.match(selectedCourseRowHtml, /class="course-record selected"/, "当前课程列表项必须带有选中状态");
assert.match(unselectedCourseRowHtml, /class="course-record"(?! selected)/, "非当前课程列表项不得带有选中状态");
assert.match(cisaLibraryHtml, /CISA 信息系统审计基础与实务/);
assert.equal((cisaLibraryHtml.match(/>课程列表<\/div>/g) || []).length, 1, "内容库必须有唯一的课程列表模块定位");
assert.match(cisaLibraryHtml, /class="library-list-column"/);
assert.match(cisaLibraryHtml, /为理解而整理/);
assert.match(cisaLibraryHtml, /保留来源依据。选择与你当前目标相关的课程开始学习。/);
assert.match(cisaLibraryHtml, /class="course-outline-header"/);
assert.match(cisaLibraryHtml, /class="course-outline-content"/);
assert.match(cisaLibraryHtml, /class="outline-tree"/);
assert.doesNotMatch(cisaLibraryHtml, /<h1>内容库<\/h1>|选择一门课程，从它的章节目录进入对应内容。/);
const cisaOutlineHtml = renderCourseOutline(courses.find((course) => course.id === "cisa-audit-foundation"), seedState);
assert.equal(courses.find((course) => course.id === "cisa-audit-foundation").description, "围绕审计授权、审计对象识别与风险驱动计划，建立信息系统审计的基本判断框架和实施思路。");
assert.equal(courses.find((course) => course.id === "pi-course-v0.1").description, "从任务循环、工具调用、上下文管理与安全边界出发，理解生产级 Coding Agent 的核心架构取舍。");
assert.equal(courses.find((course) => course.id === "fde-frontline-deployment").description, "从问题识别、真实数据与最小可行部署出发，理解 FDE 如何把 AI 能力转化为可验证、可持续的客户价值。");
assert.match(cisaOutlineHtml, /<p>围绕审计授权、审计对象识别与风险驱动计划，建立信息系统审计的基本判断框架和实施思路。<\/p>/);
assert.match(renderCourseOutline(courses.find((course) => course.id === "pi-course-v0.1"), seedState), /<p>从任务循环、工具调用、上下文管理与安全边界出发，理解生产级 Coding Agent 的核心架构取舍。<\/p>/);
assert.match(renderCourseOutline(courses.find((course) => course.id === "fde-frontline-deployment"), seedState), /<p>从问题识别、真实数据与最小可行部署出发，理解 FDE 如何把 AI 能力转化为可验证、可持续的客户价值。<\/p>/);
assert.doesNotMatch(cisaOutlineHtml, /<details class="outline-group" open>/, "课程目录首次进入必须默认全部折叠");
assert.match(cisaOutlineHtml, /data-action="expand-outline">全展开/);
assert.match(cisaOutlineHtml, /data-action="collapse-outline">全折叠/);
assert.doesNotMatch(cisaOutlineHtml, /outline-status|已发布/);
assert.match(cisaOutlineHtml, /<details class="outline-group">[\s\S]*风险、控制与审计判断基础/);
assert.equal(matchesCourseSearch(courses.find((course) => course.id === "cisa-audit-foundation"), "审计授权"), true);
assert.equal(matchesCourseSearch(courses.find((course) => course.id === "cisa-audit-foundation"), "不存在的课程概念"), false);
const cisaQuiz = quizzes.find((quiz) => quiz.id === "quiz-cisa-charter");
assert.match(renderQuiz({ state: seedState, route: { name: "quiz", courseId: "cisa-audit-foundation", sectionId: "cisa-charter", quizId: cisaQuiz.id }, quizSession: { quizId: cisaQuiz.id, index: 0, selected: [], checked: false, correct: false, recorded: false } }), /测验进度|检查答案/);

const piReflectionQuiz = quizzes.find((quiz) => quiz.id === "pi-quiz-050");
const piReflectionQuestion = piReflectionQuiz.questions[0];
const piReflectionGuidance = getReflectionGuidance(piReflectionQuestion);
assert.equal(piReflectionGuidance.label, "答题要点", "pi-book 开放题应展示题目对应的答题要点");
assert.equal(piReflectionGuidance.points.length, 4, "pi-book 开放题应覆盖问题、机制、取舍和边界");
assert.doesNotMatch(JSON.stringify(piReflectionGuidance), /无选项理解检查题|而不是只复述术语/);
const checkedPiReflectionHtml = renderQuiz({
  state: seedState,
  route: { name: "quiz", courseId: "pi-course-v0.1", sectionId: "pi-ch22-u02", quizId: piReflectionQuiz.id },
  quizSession: { quizId: piReflectionQuiz.id, index: 0, selected: [], checked: true, correct: false, recorded: true }
});
assert.match(checkedPiReflectionHtml, /答题要点/);
assert.match(checkedPiReflectionHtml, /输出尾部/);
assert.doesNotMatch(checkedPiReflectionHtml, /无选项理解检查题|而不是只复述术语/);

const cisaReflectionQuestion = quizzes.flatMap((quiz) => quiz.questions).find((question) => question.id === "q2.4.2");
const cisaReflectionGuidance = getReflectionGuidance(cisaReflectionQuestion);
assert.equal(cisaReflectionGuidance.label, "参考答案", "已有真实答案的开放题应优先展示参考答案");
assert.match(cisaReflectionGuidance.answer, /样本量增加不等于选择方法适当/);

const reviewJob = { id: "job-review-test", status: "review", releaseVersion: "v1.0", artifactSummary: { missing: [] } };
assert.equal(canApprove(reviewJob).allowed, true);
assert.equal(canApprove({ ...reviewJob, artifactSummary: { missing: ["章节" ] } }).allowed, false);
const approvedJob = approveJob(reviewJob, "已完成抽检。", "2026-08-02T10:02:00.000Z").job;
assert.equal(approvedJob.status, "approved");
assert.equal(canPublish(approvedJob).allowed, true);
const publishedJob = publishRelease(approvedJob, "learner-1", "2026-08-02T10:03:00.000Z").release;
assert.equal(publishedJob.status, "published");
assert.equal(archiveRelease(publishedJob, "2026-08-02T10:04:00.000Z").release.status, "archived");

console.log("learning-platform-data: PASS");
