import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const html = read("app/index.html");
const css = read("app/styles.css");
const app = read("app/app.js");
const screens = [
  "app/screens/home.js",
  "app/screens/library.js",
  "app/screens/reader.js",
  "app/screens/quiz.js",
  "app/screens/admin.js",
  "app/screens/review.js"
].map(read).join("\n");

assert.match(html, /class="site-header"/, "生产壳层必须使用顶部 Header");
assert.match(html, /class="primary-nav"/, "生产壳层必须有共享主导航");
assert.equal((html.match(/data-route="/g) || []).length, 2, "一级导航必须只有两个入口");
for (const route of ["library", "admin"]) assert.match(html, new RegExp(`data-route="${route}"`));
assert.doesNotMatch(html, /data-route="home"/);
assert.doesNotMatch(html, /class="sidebar"/, "生产壳层不得保留旧 Sidebar");
assert.match(html, /id="app-main"/);

assert.match(css, /--paper:\s*#f8f9fb/);
assert.match(css, /--accent:\s*#2547e0/);
assert.match(css, /--font-body/);
assert.match(css, /--font-mono/);
assert.match(css, /\.site-header/);
assert.match(css, /\.primary-nav/);
assert.doesNotMatch(html, /theme-toggle|切换主题/, "产品不提供黑夜模式切换入口");
assert.match(css, /@media \(max-width: 620px\)/);
assert.doesNotMatch(css, /--accent:\s*#c9523e/, "不得残留旧陶土红主色令牌");
assert.doesNotMatch(css, /linear-gradient|backdrop-filter/, "不得引入渐变或玻璃效果");

assert.match(app, /renderShell/);
assert.match(app, /data-action/);
assert.match(app, /searchInputValue/);
assert.match(app, /globalSearch\.addEventListener\("input"/);
assert.match(screens, /escapeHtml/);
assert.match(screens, /data-action="open-section"/);
assert.match(screens, /data-action="start-quiz"/);
assert.match(screens, /data-action="approve-job"/);
assert.match(screens, /data-action="publish-job"/);
assert.doesNotMatch(screens, /学习空间 · 内容优先/, "首页不显示额外的小字定位描述");
assert.doesNotMatch(screens, /从上次停下的地方，继续理解。/, "首页不显示额外的引导句");
assert.doesNotMatch(screens, /条记录 · 按最近打开|还没有打开过课程/, "首页不显示最近学习统计说明");
assert.doesNotMatch(screens, /home-note|把复杂知识拆成可以阅读、判断和回看的学习路径/, "首页不显示额外说明段落");
assert.match(screens, /course-record\$\{selected \? " selected" : ""\}/, "内容库课程行必须标示当前课程选中状态");
assert.match(css, /\.course-record\.selected \{[^}]*background-color: var\(--accent-wash-soft\);/, "当前课程使用低强度主题色底色");
assert.doesNotMatch(screens, /内容空间 · 已发布|data-action="filter"|filter-chip/, "内容库不显示领域筛选标签");
assert.doesNotMatch(app, /activeFilter|搜索功能将在后续版本开放/, "搜索不再是占位提示");
assert.doesNotMatch(screens, /内容空间 · 处理与发布|CONTENT SOURCE|PIPELINE/, "管理页不显示多余眉题或英文标签");
assert.match(css, /\.upload-controls \.primary-button \{ display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; height: 38px;/, "上传按钮文字必须垂直居中");
assert.match(css, /\.upload-controls \.primary-button[^}]*font-size: 12px;/, "上传按钮文字字号必须清晰可读");
assert.match(screens, /<span>上传 PDF<\/span><span aria-hidden="true">＋<\/span>/, "上传按钮文字和图标必须分开对齐");
assert.doesNotMatch(screens, /PROTOTYPE|合成数据|AI 头像|Ask AI/);

console.log("yage-ui-migration-contract: PASS");
