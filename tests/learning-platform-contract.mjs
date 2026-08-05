import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const html = read("app/index.html");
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
const data = read("app/data.js");
const store = read("app/store.js");
const css = read("app/styles.css");
const prd = read("docs/learning-platform-v1/01-prd.md");
const typographyBaseline = read("docs/design/typography-baseline.md");

assert.match(html, /赛博学习/);
assert.match(html, /<title>赛博学习<\/title>/, "浏览器标题必须使用项目名称");
assert.match(html, /class="brand-logo"[^>]+src="\.\/assets\/cyberstudy-logo\.png"/, "页面品牌位必须使用项目图标");
assert.match(html, /rel="icon" type="image\/png" href="\.\/assets\/cyberstudy-logo\.png"/, "浏览器图标必须使用项目图标");
assert.equal(fs.existsSync(path.join(root, "app/assets/cyberstudy-logo.png")), true, "项目图标资源必须存在");
assert.doesNotMatch(html, /要点式学习/);
assert.doesNotMatch(app, /要点式学习/);

assert.equal((html.match(/data-route="/g) || []).length, 2, "一级导航必须只有两个入口");
assert.doesNotMatch(html, /data-route="home"/);
assert.match(html, /data-route="library"/);
assert.match(html, /data-route="admin"/);
assert.equal((html.match(/class="nav-link/g) || []).length, 2, "主导航按钮必须只有两个");
assert.doesNotMatch(html, /AI 已隐身|今日重点|连续学习|排行榜/);
assert.match(app, /data-action="select-course"/);
assert.match(app, /data-action="open-section"/);
assert.match(app, /data-action="start-quiz"/);
assert.match(app, /data-action="expand-outline"/);
assert.match(app, /data-action="collapse-outline"/);
assert.match(app, /<details class="outline-group/);
assert.match(app, /setOutlineGroupsOpen/);
assert.match(app, /class="library-list-column"[^>]*aria-label="课程列表"/);
assert.match(app, /class="library-module-header"><div class="mono-label">课程列表<\/div>/);
assert.match(app, /class="library-intro"><h2>为理解而整理<\/h2><p>课程从书籍、PDF 等材料中整理而来/);
assert.match(app, /class="course-outline-header"/);
assert.match(app, /<p>\$\{escapeHtml\(course\.description\)\}<\/p>/, "当前课程说明必须复用课程 description");
assert.doesNotMatch(app, /courseRowChapterMap|alignmentState/);
assert.doesNotMatch(app, /class="outline-status"/, "课程目录不显示多余状态标签");
assert.doesNotMatch(app, /<h1>内容库<\/h1>/, "内容库页面不重复显示页面标题");
assert.doesNotMatch(app, /选择一门课程，从它的章节目录进入对应内容。/, "内容库页面不显示多余说明");
assert.match(app, /data-action="publish-job"/);
assert.match(store, /localStorage/);
assert.doesNotMatch(app, /预生成内容 · 无实时调用/);
assert.doesNotMatch(app, /CURRENT CONCEPT|THE CORE IDEA|AN EXAMPLE|KEY POINTS|COMMON MISUNDERSTANDING/);
assert.doesNotMatch(app, /data-action="aid"/);
assert.doesNotMatch(app, /concept-tags|concept-tag/);
assert.doesNotMatch(app, /读到这里了吗|完成后，首页会保留这次阅读位置/);
assert.doesNotMatch(app, /理解检查 · \$\{escapeHtml\(quiz\.title\.split\("·"\)\[0\]\)\}|确认你真的理解了/);
assert.doesNotMatch(app, /常见误区：/);
assert.doesNotMatch(app, /关联知识：/);
assert.match(app, /reader-next/);
assert.doesNotMatch(app, /<span class="mono-label">课程目录<\/span>/);
assert.match(app, /publishedSectionContext/);
assert.match(app, /resolveReleaseContext/);
assert.match(app, /parseRoute/);
assert.match(app, /renderRoute/);
assert.match(app, /retry-job/);
assert.match(app, /reviewNote/);
assert.match(app, /releaseVersion/);
assert.match(app, /archive-job/);
assert.match(app, /内容读取失败/);
assert.match(store, /courseOverrides/);
assert.match(prd, /不触发默认实时生成/);

for (const courseId of ["cisa-audit-foundation"]) {
  assert.match(data, new RegExp(`id: "${courseId}"`), `${courseId} 必须存在`);
}
assert.match(data, /piBookCourse/);
assert.match(data, /piBookQuizzes/);
assert.match(data, /piBookSeedJob/);
assert.match(data, /CISA_Certified_Info_Systems_Auditor_FULL\.md/);
assert.match(data, /审计授权与审计计划/);
assert.match(data, /审计对象清单（Audit Universe）/);
assert.doesNotMatch(data, /审计宇宙/);
assert.match(data, /source-cisa-certified-info-systems-auditor/);
assert.match(app, /outline-placeholder/);
assert.match(app, /chapters \|\| \[\]\)\.filter/);
for (const type of ["single", "multiple", "trueFalse", "scenario"]) {
  assert.match(data, new RegExp(`type: "${type}"`), `${type} 题型必须存在`);
}
for (const status of ["processing", "review", "approved", "published", "failed", "archived"]) {
  assert.match(store, new RegExp(`"${status}"`), `${status} 状态必须有数据边界`);
}

assert.match(css, /@media \(max-width: 760px\)/);
assert.match(css, /scrollbar-width: none/);
assert.match(css, /--type-body-size: 16\.5px/);
assert.match(css, /--type-page-title-size: 34px/);
assert.match(css, /\.home-intro h1 \{[^}]*font-size: clamp\(32px, 4\.6vw, 50px\);/);
assert.match(css, /\.brand-mark \{[^}]*font-size: 16px;/);
assert.match(css, /\.brand-logo \{[^}]*width: 36px;[^}]*height: 36px;/, "页面图标必须固定尺寸并参与品牌布局");
assert.match(css, /\.outline-item \{[^}]*font-size: 14px;/, "课程目录小节文字必须清晰可读");
assert.doesNotMatch(css, /\.outline-item\.active::before/, "激活小节不得通过伪元素制造额外缩进");
assert.match(css, /\.outline-item\.active \{[^}]*background: var\(--accent-wash\)/, "激活小节必须通过高亮状态区分");
assert.match(css, /\.outline-controls \{/);
assert.match(css, /\.outline-control \{/);
assert.match(css, /\.library-layout \{[^}]*--library-header-height: 192px;[^}]*grid-template-rows: var\(--library-header-height\) auto;/, "内容库桌面布局必须固定课程信息头部区域高度");
assert.match(css, /\.library-list-column, \.course-outline \{[^}]*grid-row: 1 \/ -1;[^}]*grid-template-rows: subgrid;/, "课程列表和当前课程必须共享模块级轨道");
assert.match(css, /\.library-list-column \{[^}]*border-top: 1px solid var\(--rule\);/, "课程列表模块必须与当前课程模块具有一致的顶部边界线");
assert.match(css, /\.library-intro \{[^}]*margin-top: 22px;/, "课程列表说明必须位于课程列表标题下方");
assert.match(css, /\.library-intro h2 \{[^}]*font-size: 18px;/, "课程列表说明标题必须与当前课程标题同为 18px");
assert.match(css, /\.library-list \{[^}]*border-top: 1px solid var\(--rule-soft\);/, "课程列表内容起点必须与右侧章节目录具有一致的分割线");
assert.doesNotMatch(css, /\.course-outline h2 \{[^}]*min-height:/, "当前课程标题必须按实际行数自然布局");
assert.match(css, /\.course-outline-header > p \{[^}]*max-width: 520px;[^}]*margin: 6px 0 0;[^}]*color: var\(--ink-soft\);[^}]*font-size: 12px;[^}]*line-height: 1\.6;/, "当前课程说明必须与左侧课程描述使用同一套文字样式");
assert.match(css, /\.course-outline-header > p \{[^}]*min-height: calc\(3 \* 1\.6em\);/, "当前课程说明必须为三行说明预留稳定高度");
assert.match(css, /\.course-outline-content \.outline-tree \{[^}]*margin-top: 0;/, "章节内容起点不得依赖额外固定偏移");
assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*\.library-list-column, \.course-outline \{ display: block;[^}]*grid-row: auto;/, "窄屏必须取消桌面共享轨道");
assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*\.course-outline-header > p \{ min-height: 0; \}/, "窄屏课程说明必须恢复自然高度");
assert.match(css, /\.outline-group\[open\] > \.outline-chapter::after/, "可折叠章节必须显示展开状态");
assert.match(css, /\.primary-nav \.nav-link \{[^}]*font-size: 13\.5px;/);
assert.match(css, /\.learning-record-action \.text-button \{[^}]*font-size: 12px;/);
assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*\.learning-record-action \.text-button \{ font-size: 11px; \}/);
assert.match(css, /\.course-outline-content > \.text-button \{[^}]*font-size: 12px;/);
assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*\.course-outline-content > \.text-button \{[^}]*font-size: 11px;/);
assert.match(css, /\.learning-record-index \{[^}]*font-size: 11px;/);
assert.match(css, /\.learning-record-main > \.mono-label \{[^}]*font-size: 11px;/);
assert.doesNotMatch(app, /class="recent-status"/);
assert.doesNotMatch(app, /class="course-status/);
assert.match(css, /\.course-record \{[^}]*grid-template-columns: 34px minmax\(0, 1fr\);/);
assert.doesNotMatch(css, /\.course-record > \.text-button/, "左侧课程列表不应保留重复的继续入口");
assert.match(css, /\.reader-article h1 \{[^}]*font-family: var\(--sans\);[^}]*font-size: var\(--type-page-title-size\);[^}]*font-weight: 700/s);
assert.match(typographyBaseline, /Typography Baseline/);
assert.match(prd, /FR-01：一级导航与页面进入/);
assert.match(prd, /FR-11：已发布内容与版本一致性/);
assert.match(prd, /FR-12：课程内学习单元连续编号/);
assert.match(prd, /自我判断题没有选项，用户点击“查看参考判断”即可进入解释/);
assert.match(prd, /EX-13/);

console.log("learning-platform-contract: PASS");
