import { findQuiz, getLearningUnits, publishedSectionContext } from "../domain/content.js";
import { resolveReleaseContext } from "../domain/release.js";
import { isReflectionQuestion } from "../domain/learning.js";
import { formatRoute, getReturnRoute } from "../router.js";
import { escapeHtml, progressBar, renderErrorState } from "../ui/common.js";

const genericReflectionAnswer = (value) => {
  const answer = String(value ?? "").trim();
  return answer.startsWith("参考判断：答案应围绕") && answer.includes("而不是只复述术语")
    ? ""
    : answer;
};

const cleanReflectionExplanation = (value) => String(value ?? "")
  .replace(/这是无选项理解检查题，用于判断学习者是否能从概念记忆推进到架构分析。?/g, "")
  .trim();

export function getReflectionGuidance(question) {
  const answer = genericReflectionAnswer(question?.correctAnswer);
  const points = Array.isArray(question?.referencePoints)
    ? question.referencePoints.map((point) => String(point ?? "").trim()).filter(Boolean)
    : [];
  return {
    label: answer ? "参考答案" : "答题要点",
    answer,
    points,
    explanation: cleanReflectionExplanation(question?.explanation)
  };
}

function renderReflectionFeedback(question) {
  const guidance = getReflectionGuidance(question);
  const answer = guidance.answer ? `<p>${escapeHtml(guidance.answer)}</p>` : "";
  const points = guidance.points.length > 0
    ? `<ul class="feedback-points">${guidance.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`
    : "";
  const explanation = guidance.explanation
    ? `<p class="feedback-explanation">解析：${escapeHtml(guidance.explanation)}</p>`
    : "";
  return `<div class="feedback visible correct"><strong>${guidance.label}</strong>${answer}${points}${explanation}</div>`;
}

export function renderQuiz({ state, route, quizSession }) {
  const context = route.courseId
    ? resolveReleaseContext(route.courseId, route.sectionId, state, route.releaseId || null)
    : publishedSectionContext(route.sectionId, state);
  const quiz = findQuiz(route.quizId);
  if (!quiz || !context?.course || !context?.section || context.section.quizId !== quiz.id) {
    const errorAction = route.from === "search"
      ? { route: formatRoute(getReturnRoute(route)), label: "返回搜索结果" }
      : undefined;
    return renderErrorState("找不到这组测验", "这组题目可能尚未发布，或已经被新的内容版本替换。", errorAction);
  }
  const focusIndex = route.focus ? quiz.questions.findIndex((candidate) => candidate.id === route.focus) : -1;
  const questionIndex = focusIndex >= 0 ? focusIndex : quizSession.index;
  const question = quiz.questions[questionIndex];
  if (!question) return renderErrorState("测验内容为空", "当前版本没有可用题目，请返回课程目录。 ");
  const selected = new Set(quizSession.selected);
  const reflection = isReflectionQuestion(question);
  const sectionSequence = getLearningUnits(context.course);
  const currentUnit = sectionSequence.find((item) => item.section.id === context.section.id);
  const hasNextSection = sectionSequence.findIndex((item) => item.section.id === context.section.id) < sectionSequence.length - 1;
  const feedback = quizSession.checked
    ? reflection
      ? renderReflectionFeedback(question)
      : `<div class="feedback visible ${quizSession.correct ? "correct" : "incorrect"}"><strong>${quizSession.correct ? "答对了 · 这个概念已经站稳。" : "还差一点 · 看看为什么。"}</strong><p>${escapeHtml(question.explanation)}</p></div>`
    : "";
  const answerAction = quizSession.checked ? "next-question" : "check-quiz";
  const answerLabel = quizSession.checked
    ? (questionIndex === quiz.questions.length - 1 ? (hasNextSection ? "继续下一段　→" : "完成课程　→") : "下一题　→")
    : (reflection ? "查看参考判断　→" : "检查答案　→");
  const answerList = reflection
    ? ""
    : `<div class="answer-list" role="group" aria-label="答案选项">${question.options.map((option, index) => `<button class="answer-option${selected.has(index) ? " selected" : ""}${quizSession.checked && question.correct.includes(index) ? " correct" : ""}${quizSession.checked && selected.has(index) && !question.correct.includes(index) ? " incorrect" : ""}" data-action="answer" data-answer-index="${index}" aria-pressed="${selected.has(index)}"><span class="answer-index">${String.fromCharCode(65 + index)}</span><span class="answer-copy">${escapeHtml(option)}</span></button>`).join("")}</div>`;
  const returnRoute = getReturnRoute(route, { fallback: { name: "library" } });
  const backMarkup = route.from === "search"
    ? `<button class="quiet-button" data-action="return-route" data-route-path="${escapeHtml(formatRoute(returnRoute))}">←　返回搜索结果</button>`
    : `<button class="quiet-button" data-action="quiz-back" data-course-id="${escapeHtml(context.course.id)}" data-section-id="${escapeHtml(context.section.id)}">←　回到阅读</button>`;
  const focusNotice = route.focus && focusIndex < 0 ? `<p class="search-target-note" role="status">原搜索题目已不可用，已打开这组测验。</p>` : "";
  return `<section class="screen quiz-screen" id="screen-quiz"><div class="quiz-wrap"><div class="quiz-heading"><div class="quiz-course"><span class="small-label">章节测验</span><strong>${escapeHtml(quiz.title.split("·")[0])}</strong></div><div class="quiz-meta"><span class="small-label">学习单元 ${escapeHtml(currentUnit?.unitLabel || "--")} / ${escapeHtml(currentUnit?.total || "0")}</span><span class="small-label">第 ${questionIndex + 1} 题 / 共 ${quiz.questions.length} 题</span></div></div><div class="quiz-progress">${progressBar((questionIndex + 1) / quiz.questions.length, "测验进度")}</div>${focusNotice}<div class="quiz-card${route.focus === question.id ? " search-focus" : ""}" data-question-id="${escapeHtml(question.id)}" tabindex="-1"><div class="question-type">${escapeHtml(question.typeLabel)}</div><h1 class="question-text" id="quiz-question-title">${escapeHtml(question.prompt)}</h1>${answerList}${feedback.replaceAll('<div class="feedback ', '<div role="status" aria-live="polite" class="feedback ')}<div class="quiz-actions">${backMarkup}<button class="primary-button" data-action="${answerAction}">${answerLabel}</button></div></div></div></section>`;
}
