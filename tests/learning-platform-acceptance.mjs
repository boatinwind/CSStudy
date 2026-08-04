import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const html = read("app/index.html");
const data = read("app/data.js");
const app = [
  read("app/app.js"),
  read("app/router.js"),
  read("app/ui/common.js"),
  read("app/ui/status.js"),
  read("app/domain/content.js"),
  read("app/domain/learning.js"),
  read("app/domain/release.js"),
  read("app/domain/jobs.js"),
  read("app/screens/home.js"),
  read("app/screens/library.js"),
  read("app/screens/reader.js"),
  read("app/screens/quiz.js"),
  read("app/screens/admin.js"),
  read("app/screens/review.js")
].join("\n");
const store = read("app/store.js");
const { courses, quizzes, seedJobs, seedState } = await import("../app/data.js");
const { createStore, getLearningUnits, getRecentCourses } = await import("../app/store.js");
const { isReflectionQuestion, submitQuizAnswer } = await import("../app/domain/learning.js");

assert.match(html, /赛博学习/);
assert.doesNotMatch(html, /要点式学习/);
assert.doesNotMatch(app, /要点式学习/);

const seededRecentCourses = getRecentCourses(seedState);
assert.deepEqual(courses.map((course) => course.id), ["cisa-audit-foundation", "pi-course-v0.1", "fde-frontline-deployment"], "运行时内容库只保留真实课程");
assert.deepEqual(seedJobs.map((job) => job.id), ["job-pi-course-v0-1", "job-fde-frontline-v0-1", "job-cisa-audit-v0-1"], "内容管理队列只保留真实内容源");
assert.equal(quizzes.every((quiz) => ["cisa-audit-foundation", "pi-course-v0.1", "fde-frontline-deployment"].includes(quiz.courseId)), true, "运行时题目不能挂载到已移除的示例课程");
assert.deepEqual(
  seededRecentCourses.map((course) => course.id),
  ["pi-course-v0.1", "cisa-audit-foundation"],
  "首页初始学习记录必须只展示实际学习过的 Pi Agent 与 CISA 内容"
);
assert.equal(seededRecentCourses.every((course) => seedState.progress[course.id]?.lastOpenedAt), true, "最近学习必须由有效的最近打开时间推导");

const legacyState = {
  ...seedState,
  selectedCourseId: "http-basic",
  progress: {
    ...seedState.progress,
    "http-basic": {
      courseId: "http-basic",
      status: "reading",
      completionRate: 0.46,
      lastOpenedAt: "2026-08-01T08:30:00.000Z"
    }
  },
  jobs: [
    ...seedJobs,
    { id: "job-networking-book", status: "processing" },
    { id: "job-statistics-book", status: "review" },
    { id: "job-design-book", status: "published" }
  ]
};
globalThis.window = { localStorage: { getItem: () => JSON.stringify(legacyState), setItem: () => {} } };
const migratedState = createStore().getState();
assert.equal(migratedState.progress["http-basic"], undefined, "旧的演示学习记录不能继续伪装成最近学习");
assert.equal(migratedState.selectedCourseId, "pi-course-v0.1", "旧的默认课程应迁移到实际学习课程");
assert.deepEqual(migratedState.jobs.map((job) => job.id), ["job-pi-course-v0-1", "job-fde-frontline-v0-1", "job-cisa-audit-v0-1"], "旧的示例内容源不能继续出现在内容管理队列");

const cisaCourse = courses.find((course) => course.id === "cisa-audit-foundation");
assert.ok(cisaCourse, "CISA 课程必须可被运行时数据读取");
assert.equal(cisaCourse.status, "published");
assert.equal(cisaCourse.chapters.length, 16, "CISA 课程应包含完整 16 章");
assert.equal(cisaCourse.chapters[0].sections.length, 6, "CISA 首个发布章节应包含 6 个可阅读小节");
assert.equal(cisaCourse.chapters.every((chapter) => chapter.status === "published"), true, "16 章都应对学习者可见");
assert.equal(cisaCourse.chapters.slice(1).every((chapter) => chapter.sections.length > 0 && chapter.sections.every((section) => section.status === "published")), true, "第2至16章都应有可阅读小节");
assert.equal(cisaCourse.publicationStatus, "published_with_review_notice");
assert.equal(cisaCourse.humanReviewRequired, true, "实验内容仍需保留人工复核提示");
assert.deepEqual(cisaCourse.numbering, { scope: "course-release", unit: "published-section", format: "two-digit" }, "编号规则应按课程发布版本的小节计算");
const learningUnits = getLearningUnits(cisaCourse);
assert.equal(learningUnits.length, 70, "CISA 当前发布版本应有 70 个可点击学习单元");
assert.deepEqual(learningUnits.map((unit) => unit.ordinal), Array.from({ length: 70 }, (_, index) => index + 1), "学习单元编号必须跨章节连续");
assert.equal(learningUnits[0].unitLabel, "01", "第一个学习单元应显示两位编号");
assert.equal(learningUnits.find((unit) => unit.section.id === "cisa-chapter-15-section-02")?.unitLabel, "63", "第15章第2节应继续使用全课程编号");
assert.equal(learningUnits.at(-1).unitLabel, "70", "最后一个学习单元应显示总数范围内的编号");
assert.equal(quizzes.filter((quiz) => quiz.courseId === "cisa-audit-foundation").length, 70, "CISA 16章的每个小节都应有理解检查入口");
assert.ok(quizzes.filter((quiz) => quiz.courseId === "cisa-audit-foundation").flatMap((quiz) => quiz.questions).length >= 90, "CISA 全课程应包含完整测验题内容");
const cisaQuestions = quizzes.filter((quiz) => quiz.courseId === "cisa-audit-foundation").flatMap((quiz) => quiz.questions);
const reflectionQuestions = cisaQuestions.filter((question) => question.type === "reflection");
assert.ok(reflectionQuestions.length > 0, "无选项的情境题应保留为自我判断题");
assert.equal(reflectionQuestions.every((question) => question.options.length === 0 && question.correct.length === 0), true, "自我判断题不应要求选择选项");
assert.ok(reflectionQuestions.find((question) => question.id === "q2.4.2")?.correctAnswer, "样本选择自我判断题必须提供参考判断");
assert.equal(quizzes.filter((quiz) => quiz.courseId === "cisa-audit-foundation").slice(6).flatMap((quiz) => quiz.questions).every((question) => question.misconception === "" && question.reference === ""), true, "生成题没有题目专属误区时不应填入通用注释或内部标签");
assert.equal(seedJobs.find((job) => job.id === "job-cisa-audit-v0-1")?.status, "published", "CISA 发布记录必须进入内容管理队列");
assert.deepEqual(seedJobs.find((job) => job.id === "job-cisa-audit-v0-1")?.artifactSummary.missing, [], "已发布的16章内容不应再标记缺失章节");
assert.equal(courses.filter((course) => course.status === "published").every((course) => course.numbering?.unit === "published-section"), true, "已发布课程都应使用小节学习单元编号");

const piCourse = courses.find((course) => course.id === "pi-course-v0.1");
assert.ok(piCourse, "pi-book 课程必须可被运行时数据读取");
assert.equal(piCourse.status, "published");
assert.equal(piCourse.publicationStatus, "published_with_review_notice");
assert.equal(piCourse.editorialStatus, "experimental_draft");
assert.equal(piCourse.humanReviewRequired, true);
assert.equal(piCourse.gate2, "not_passed");
assert.equal(piCourse.chapters.length, 33, "pi-book 题库应覆盖 33 章");
assert.equal(piCourse.chapters.every((chapter) => chapter.status === "published"), true, "pi-book 33 章都应进入已发布学习目录");
const piUnits = getLearningUnits(piCourse);
assert.equal(piUnits.length, 73, "pi-book 题库应形成 73 个学习单元");
assert.deepEqual(piUnits.map((unit) => unit.ordinal), Array.from({ length: 73 }, (_, index) => index + 1), "pi-book 学习单元编号必须跨章节连续");
assert.equal(piUnits[0].unitLabel, "01");
assert.equal(piUnits.at(-1).unitLabel, "73");
const piQuizzes = quizzes.filter((quiz) => quiz.courseId === "pi-course-v0.1");
assert.equal(piQuizzes.length, 73, "每个 pi-book 学习单元都应有一道理解检查");
assert.equal(new Set(piQuizzes.map((quiz) => quiz.id)).size, 73, "pi-book 题目 ID 不得重复");
const piQuizById = new Map(piQuizzes.map((quiz) => [quiz.id, quiz]));
assert.equal(piUnits.every((unit) => piQuizById.has(unit.section.quizId)), true, "每个 pi-book 小节都必须能解析到对应测验");
const piQuestions = piQuizzes.flatMap((quiz) => quiz.questions);
const piReflections = piQuestions.filter((question) => question.type === "reflection");
assert.equal(piReflections.length, 14, "pi-book 自我判断题应保留无选项语义");
assert.equal(piReflections.every((question) => question.options.length === 0 && question.correct.length === 0 && question.correctAnswer), true, "pi-book 自我判断题必须通过参考判断进入解释");
assert.equal(piReflections.every((question) => question.referencePoints?.length === 4), true, "pi-book 自我判断题必须有题目对应的答题要点");
assert.equal(piQuestions.filter((question) => question.type === "single").every((question) => question.options.length === 4 && question.correct.length === 1), true, "pi-book 单项选择题必须有四个选项和一个正确答案");
assert.doesNotMatch(JSON.stringify({ course: piCourse, quizzes: piQuizzes }), /CISA|cisa-audit-foundation|cisa-/, "pi-book 导入不得混入 CISA 课程内容");
const piSections = piCourse.chapters.flatMap((chapter) => chapter.sections);
assert.equal(piSections.every((section) => section.blocks.length > 0), true, "每个 pi-book 学习单元都必须有真实正文");
assert.equal(piSections.reduce((total, section) => total + section.blocks.length, 0), 260, "pi-book 应包含 248 个原始正文块和 12 个对齐正文块");
assert.equal(new Set(piSections.flatMap((section) => section.blocks.map((block) => block.id))).size, 260, "pi-book 正文块 ID 不得重复");
assert.equal(piSections.every((section) => section.blocks.every((block) => block.body.trim().length > 0)), true, "pi-book 每个正文块都必须有正文");
assert.equal(piSections.every((section) => section.blocks.reduce((total, block) => total + block.body.trim().length, 0) >= 200), true, "pi-book 每个学习单元的正文总量必须足以概括核心知识点");
assert.equal(piSections.every((section) => section.blocks.every((block) => block.sourceRefs.length > 0)), true, "pi-book 每个正文块都必须保留来源引用");
assert.equal(piSections.every((section) => section.sourceRefs.length > 0), true, "每个 pi-book 学习单元都必须保留来源引用");
assert.deepEqual(
  piSections.filter((section) => section.contentAlignment === "generated_missing_source_section").map((section) => section.id),
  ["pi-ch01-u03", "pi-ch06-u03"],
  "只有两个题库缺失 source section 需要使用补写正文"
);
assert.deepEqual(
  piSections.filter((section) => section.contentImportStatus === "imported_with_supplemental").map((section) => section.id),
  ["pi-ch04-u02", "pi-ch08-u01"],
  "额外 source section 必须挂到正确的同章主单元"
);
const piJob = seedJobs.find((job) => job.id === "job-pi-course-v0-1");
assert.ok(piJob, "pi-book 导入记录必须进入内容管理队列");
assert.equal(piJob.status, "published");
assert.equal(piJob.artifactSummary.chapters, 33);
assert.equal(piJob.artifactSummary.quizzes, 73);
assert.equal(piJob.artifactSummary.contentBlocks, 260);
assert.deepEqual(piJob.artifactSummary.missing, []);

assert.equal((data.match(/status: "published"/g) || []).length >= 2, true, "至少需要两个真实已发布课程");
assert.ok(courses.find((course) => course.id === "cisa-audit-foundation"));
assert.ok(courses.find((course) => course.id === "pi-course-v0.1"));
assert.match(data, /release-cisa-audit-v0-2/);
assert.match(data, /status: "draft"/);
assert.match(data, /type: "single"/);
assert.match(data, /type: "multiple"/);
assert.match(data, /type: "trueFalse"/);
assert.match(data, /type: "scenario"/);
for (const status of ["processing", "review", "approved", "published", "failed", "archived"]) {
  assert.match(store + app, new RegExp(`"${status}"|status: "${status}"`), `${status} 状态必须有处理边界`);
}
assert.match(app, /local deterministic|本地确定性演示|内容处理完成/);
assert.doesNotMatch(app, /fetch\(|XMLHttpRequest|WebSocket|EventSource/);
assert.match(app, /PDF 文件内容无法读取/);
assert.match(app, /未覆盖已发布版本/);
assert.match(app, /目录暂未准备好/);
assert.match(app, /答案已检查，但答题记录暂未保存/);
assert.match(app, /内容版本/);
assert.match(app, /openSection\(nextSection\.id\)/);
assert.match(app, /return getNextLearningUnit\(context\.course, sectionId\)\?\.section \|\| null/);
assert.match(app, /继续下一段/);
assert.match(app, /if \(!answer\.length\)/, "普通题型未选择答案时必须阻止提交");
assert.match(app, /answer: isReflectionQuestion\(question\) \? null : result\.selected/, "自我判断题提交时应记录为空答案");
assert.match(app, /isCorrect: isReflectionQuestion\(question\) \? null : result\.isCorrect/, "自我判断题不应被记录为答对或答错");
assert.match(app, /getLearningUnits/);
assert.match(app, /getNextLearningUnit/);
assert.match(app, /unitLabel/);
assert.match(app, /学习单元/);
assert.doesNotMatch(app, /不要只记住术语，回到题目中的业务条件重新判断/);

const reflectionContract = { type: "reflection", options: [], correct: [], correctAnswer: "参考判断" };
assert.equal(isReflectionQuestion(reflectionContract), true);
assert.equal(submitQuizAnswer(reflectionContract, []).valid, true, "自我判断题无需选择答案");
assert.equal(submitQuizAnswer({ type: "single", options: ["A"], correct: [0] }, []).valid, false, "普通题型仍需选择答案");

await import("./learning-platform-contract.mjs");
console.log("learning-platform-acceptance: PASS");
