import assert from "node:assert/strict";
import { courses, quizzes, seedState } from "../app/data.js";
import { getLearningUnits } from "../app/store.js";
import { getReflectionGuidance, renderQuiz } from "../app/screens/quiz.js";
import { renderReader } from "../app/screens/reader.js";

function projectVisibleContent(course, courseQuizzes) {
  const quizById = new Map(courseQuizzes.map((quiz) => [quiz.id, quiz]));
  return {
    id: course.id,
    releaseId: course.releaseId,
    releaseVersion: course.releaseVersion,
    title: course.title,
    domain: course.domain,
    description: course.description,
    chapters: (course.chapters || []).map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      status: chapter.status,
      sections: (chapter.sections || []).map((section) => ({
        id: section.id,
        title: section.title,
        status: section.status,
        blocks: (section.blocks || []).map((block) => ({
          id: block.id,
          type: block.type,
          title: block.title || "",
          body: block.body || "",
          items: block.items || []
        })),
        quiz: section.quizId
          ? quizById.get(section.quizId)?.questions.map((question) => ({
              id: question.id,
              type: question.type,
              prompt: question.prompt,
              options: question.options || [],
              correct: question.correct || [],
              correctAnswer: question.correctAnswer || "",
              explanation: question.explanation || "",
              referencePoints: question.referencePoints || []
            })) || []
          : []
      }))
    }))
  };
}

function assertUnique(ids, label) {
  assert.equal(new Set(ids).size, ids.length, `${label} 不得重复`);
}

const publishedCourses = courses.filter((course) => course.status === "published");
assert.deepEqual(
  publishedCourses.map((course) => course.id),
  ["cisa-audit-foundation", "pi-course-v0.1", "fde-frontline-deployment"],
  "视觉迁移只能使用当前真实已发布课程"
);

for (const course of publishedCourses) {
  const courseQuizzes = quizzes.filter((quiz) => quiz.courseId === course.id);
  const projection = projectVisibleContent(course, courseQuizzes);
  const sections = course.chapters.flatMap((chapter) => chapter.sections || []);
  const blocks = sections.flatMap((section) => section.blocks || []);
  const questions = courseQuizzes.flatMap((quiz) => quiz.questions || []);
  const units = getLearningUnits(course);

  assert.ok(projection.title.trim(), `${course.id} 必须保留课程标题`);
  assert.ok(sections.length > 0, `${course.id} 必须保留可见小节`);
  assert.ok(blocks.every((block) => String(block.body || "").trim() || block.items.some((item) => String(item).trim())), `${course.id} 的正文区块不得为空`);
  assert.ok(questions.every((question) => String(question.prompt || "").trim()), `${course.id} 的题干不得为空`);
  assertUnique(sections.map((section) => section.id), `${course.id} 小节 ID`);
  assertUnique(blocks.map((block) => block.id).filter(Boolean), `${course.id} 已存在正文区块 ID`);
  assertUnique(questions.map((question) => question.id), `${course.id} 题目 ID`);
  assert.deepEqual(units.map((unit) => unit.ordinal), Array.from({ length: units.length }, (_, index) => index + 1), `${course.id} 学习单元编号必须连续`);

  const firstSection = units[0]?.section;
  assert.ok(firstSection, `${course.id} 必须有首个学习单元`);
  const readerStateBefore = JSON.stringify(seedState);
  const readerMarkup = renderReader({ state: seedState, route: { name: "reader", courseId: course.id, sectionId: firstSection.id } });
  assert.match(readerMarkup, new RegExp(course.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `${course.id} 阅读器必须显示课程标题`);
  assert.equal(JSON.stringify(seedState), readerStateBefore, `${course.id} 阅读器渲染不得修改 state`);

  const quiz = courseQuizzes.find((item) => item.id === firstSection.quizId);
  if (quiz) {
    const quizStateBefore = JSON.stringify(seedState);
    const quizMarkup = renderQuiz({
      state: seedState,
      route: { name: "quiz", courseId: course.id, sectionId: firstSection.id, quizId: quiz.id },
      quizSession: { quizId: quiz.id, index: 0, selected: [], checked: false, correct: false, recorded: false }
    });
    assert.match(quizMarkup, /quiz-card/, `${course.id} 测验必须保留题目容器`);
    assert.equal(JSON.stringify(seedState), quizStateBefore, `${course.id} 测验渲染不得修改 state`);
  }
}

const reflection = quizzes
  .flatMap((quiz) => quiz.questions || [])
  .find((question) => question.type === "reflection");
assert.ok(reflection, "必须保留至少一个自我判断题作为内容完整性样本");
const guidance = getReflectionGuidance(reflection);
assert.ok(guidance.answer || guidance.points.length, "自我判断题必须保留参考答案或答题要点");
assert.doesNotMatch(guidance.explanation, /这是无选项理解检查题/, "反馈不得恢复无关的通用元说明");

console.log("yage-ui-migration-content: PASS");

export { projectVisibleContent };
