import assert from "node:assert/strict";
import { fdeCourse, fdeQuizzes, fdeSectionCount, fdeSeedJob } from "../app/fde-course.js";
import { courses, quizzes, seedJobs } from "../app/data.js";
import { getLearningUnits } from "../app/store.js";

const sections = fdeCourse.chapters.flatMap((chapter) => chapter.sections || []);
const questions = fdeQuizzes.flatMap((quiz) => quiz.questions || []);
const sourceIds = new Set(sections.flatMap((section) => section.sourceRefs || []));
const quizById = new Map(fdeQuizzes.map((quiz) => [quiz.id, quiz]));

assert.equal(fdeCourse.id, "fde-frontline-deployment");
assert.equal(fdeCourse.status, "published");
assert.equal(fdeCourse.releaseId, "release-fde-frontline-v0-1");
assert.equal(fdeCourse.releaseVersion, "v0.1");
assert.equal(fdeCourse.sourceFileName, "FDE-前线部署工程师.pdf");
assert.equal(fdeCourse.chapters.length, 10, "课程应包含课程地图、8 个主模块和责任/度量模块");
assert.equal(sections.length, fdeSectionCount);
assert.equal(sections.length, 65, "PDF 主章节与附录应形成 65 个可读学习单元");
assert.equal(fdeQuizzes.length, sections.length, "每个学习单元应有一个理解检查");
assert.deepEqual(getLearningUnits(fdeCourse).map((unit) => unit.ordinal), Array.from({ length: 65 }, (_, index) => index + 1));
assert.equal(getLearningUnits(fdeCourse).at(-1).unitLabel, "65");

for (const chapter of fdeCourse.chapters) {
  assert.equal(chapter.status, "published", `${chapter.id} 必须已发布`);
  assert.ok(chapter.sections.length > 0, `${chapter.id} 必须有学习单元`);
}

for (const section of sections) {
  assert.equal(section.status, "published", `${section.id} 必须已发布`);
  assert.ok(section.lead.length >= 20, `${section.id} 必须有可读导语`);
  assert.ok(section.blocks.length >= 5, `${section.id} 必须有完整教学区块`);
  assert.ok(section.sourceRefs.length > 0, `${section.id} 必须保留页码来源锚点`);
  assert.ok(section.blocks.every((block) => String(block.body || "").trim().length >= 20 || (block.items || []).length >= 3), `${section.id} 不能用标题或空壳满足内容要求`);
  assert.ok(quizById.has(section.quizId), `${section.id} 必须链接理解检查`);
  assert.doesNotMatch(JSON.stringify(section), /这是无选项理解检查题|而不是只复述术语/);
}

for (const quiz of fdeQuizzes) {
  assert.equal(quiz.courseId, fdeCourse.id);
  assert.equal(quiz.questions.length, 1);
  for (const question of quiz.questions) {
    assert.ok(question.prompt.trim());
    assert.ok(question.sourceRefs.length > 0);
    assert.equal(question.manualReviewRequired, true);
    if (question.type === "reflection") {
      assert.deepEqual(question.options, []);
      assert.deepEqual(question.correct, []);
      assert.ok(question.correctAnswer || question.referencePoints?.length);
    } else {
      assert.equal(question.options.length, 4);
      assert.deepEqual(question.correct, [0]);
      assert.ok(question.explanation.trim());
    }
    assert.doesNotMatch(JSON.stringify(question), /官方题|真题|认证考试模拟题|这是无选项理解检查题/);
  }
}

const browser = fdeCourse.browserCollaboration;
assert.equal(browser.enabled, true);
assert.equal(browser.status, "partial");
assert.ok(browser.threadUrl.startsWith("https://chatgpt.com/"));
assert.equal(browser.stages.filter((stage) => stage.status === "captured").length, 2);
assert.ok(sourceIds.has("chatgpt-browser-supplement-2026-08-03"));
assert.ok(JSON.stringify(fdeCourse.chapters[0]).includes("supplemental_synthesis"));

assert.equal(courses.some((course) => course.id === fdeCourse.id), true);
assert.equal(quizzes.filter((quiz) => quiz.courseId === fdeCourse.id).length, fdeQuizzes.length);
assert.equal(seedJobs.some((job) => job.id === fdeSeedJob.id), true);
assert.equal(fdeSeedJob.artifactSummary.sections, sections.length);
assert.deepEqual(fdeSeedJob.artifactSummary.missing, []);

console.log(`fde-course-contract: PASS (${sections.length} sections, ${questions.length} questions)`);
