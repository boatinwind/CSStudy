import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const count = (value, pattern) => (value.match(pattern) || []).length;

const html = read("app/index.html");
const app = read("app/app.js");
const searchScreen = read("app/screens/search.js");
const styles = read("app/styles.css");

assert.equal(count(html, /id="global-search"/g), 1, "搜索输入必须只有一个");
assert.equal(count(html, /id="search-preview"/g), 1, "搜索结果容器必须只有一个");
assert.match(
  html,
  /<div class="search-preview" id="search-preview"[^>]*role="listbox"[^>]*aria-label="搜索预览"[^>]*hidden>/,
  "搜索结果容器必须在初始 DOM 中拥有稳定语义"
);
assert.match(html, /class="search-overlay search-overlay-empty"/, "搜索弹层初始状态必须只显示搜索栏");
assert.match(html, /aria-controls="search-preview"/);
assert.match(html, /id="global-search" type="search" autocomplete="off"/, "搜索输入不得调用浏览器历史建议");
assert.match(html, /class="search-box search-overlay-box"/);
assert.doesNotMatch(app, /preview\.outerHTML\s*=/, "结果更新不得替换结果容器外层");
assert.match(app, /preview\.innerHTML\s*=\s*renderSearchPreview/);
assert.match(app, /dialog\?\.classList\.add\("search-overlay-empty"\)/, "空查询时必须收起搜索结果区域");
assert.match(app, /dialog\?\.classList\.remove\("search-overlay-empty"\)/, "有查询时必须展开搜索结果区域");
assert.match(app, /function openSearchOverlay\(\) \{[\s\S]*?searchInputValue = "";[\s\S]*?input\.value = "";/, "打开搜索弹层时必须清空上次查询");
assert.match(app, /function closeSearchOverlay\(\{ restoreFocus = true \} = \{\}\) \{[\s\S]*?searchInputValue = "";[\s\S]*?input\.value = "";/, "关闭搜索弹层时不得保留查询历史");
assert.match(app, /let searchEscapePending = false;/, "搜索弹层必须记录 ESC 二次确认状态");
assert.match(app, /function handleSearchEscape\(\)/, "搜索弹层必须有独立的 ESC 交互处理");
assert.match(app, /searchEscapePending = true;[\s\S]*?search-overlay-shake/, "第一次 ESC 必须只触发摇动反馈");
assert.match(app, /if \(searchEscapePending\) \{[\s\S]*?closeSearchOverlay\(\);/, "第二次 ESC 才能关闭搜索弹层");
assert.match(styles, /\.search-overlay\.search-overlay-shake \{[^}]*animation: search-overlay-shake 320ms ease-in-out;/, "搜索弹层必须提供摇动反馈动画");
assert.match(styles, /@keyframes search-overlay-shake/, "搜索弹层必须定义摇动动画");
assert.match(searchScreen, /export function renderSearchPreview/);
assert.doesNotMatch(searchScreen, /<div class="search-preview" id="search-preview"/, "结果渲染不得生成结果容器外层");
assert.match(searchScreen, /data-search-result-id/, "预览结果必须带有稳定标识");

assert.match(app, /let searchCompositionActive = false;/, "搜索必须记录输入法组合状态");
assert.match(app, /function handleGlobalSearchInput\(event\)/, "搜索输入应使用独立事件处理函数");
assert.match(app, /function handleGlobalSearchCompositionStart\(\)/, "搜索必须处理 compositionstart");
assert.match(app, /function handleGlobalSearchCompositionEnd\(event\)/, "搜索必须处理 compositionend");
assert.match(app, /globalSearch\.addEventListener\("input", handleGlobalSearchInput\);/);
assert.match(app, /globalSearch\.addEventListener\("compositionstart", handleGlobalSearchCompositionStart\);/);
assert.match(app, /globalSearch\.addEventListener\("compositionend", handleGlobalSearchCompositionEnd\);/);

const inputHandler = app.match(/function handleGlobalSearchInput\(event\) \{([\s\S]*?)\n\}/)?.[1] || "";
assert.match(inputHandler, /if \(searchCompositionActive \|\| event\.isComposing\) return;/, "组合输入期间不得刷新结果");
assert.match(inputHandler, /renderGlobalSearchPreview\(parseRoute\(\), store\.getState\(\), \{ resetScroll: true \}\)/, "普通输入应只触发结果区更新并重置结果滚动");
assert.doesNotMatch(inputHandler, /(?:^|[^A-Za-z])render\(\)/, "输入事件不得触发页面整体 render");

const compositionEndHandler = app.match(/function handleGlobalSearchCompositionEnd\(event\) \{([\s\S]*?)\n\}/)?.[1] || "";
assert.match(compositionEndHandler, /searchCompositionActive = false;/);
assert.match(compositionEndHandler, /renderGlobalSearchPreview\(parseRoute\(\), store\.getState\(\), \{ resetScroll: true \}\)/);
assert.match(app, /links\[nextIndex\]\.focus\(\{ preventScroll: true \}\);/, "键盘导航不得让页面随焦点跳动");
assert.match(app, /links\[nextIndex\]\.scrollIntoView\?\.\(\{ block: "nearest", behavior: "auto" \}\);/, "键盘导航只应在结果区内保证结果可见");
assert.match(styles, /\.search-overlay-panel\s*\{[^}]*overflow: hidden;/s, "搜索层外壳不得承担结果滚动");
assert.match(styles, /\.search-overlay-panel \.search-preview\s*\{[^}]*overflow-y: auto;/s, "结果区必须承担内部纵向滚动");
assert.match(styles, /\.search-overlay-panel \.search-preview\s*\{[^}]*scrollbar-gutter: stable;/s, "结果区必须预留稳定滚动条空间");
assert.match(styles, /\.search-overlay-panel \.search-preview\[hidden\]\s*\{\s*display: none;\s*\}/, "空查询时结果容器必须真正隐藏");
assert.match(styles, /\.search-overlay\.search-overlay-empty\s*\{[^}]*height: auto;/s, "空查询时搜索弹层高度必须收缩到搜索栏");
assert.match(styles, /\.search-overlay\s*\{[^}]*height: min\(75vh, calc\(100vh - 32px\)\);/s, "搜索 dialog 高度应匹配视口的 3\/4");
assert.match(styles, /\.search-overlay-panel\s*\{[^}]*height: 100%;/s, "搜索层内容应填满 dialog");
assert.match(styles, /\.search-overlay-panel \.search-preview\s*\{[^}]*max-height: none;/s, "结果区应在固定高度 dialog 内独立滚动");
assert.match(styles, /@media \(max-width: 760px\) \{[\s\S]*\.search-overlay\s*\{[^}]*height: min\(75vh, calc\(100vh - 24px\)\);/s, "窄屏搜索 dialog 高度也应匹配视口的 3\/4");
assert.match(styles, /\.search-overlay\s*\{[^}]*inset: 20px auto auto 50%;/s, "搜索 dialog 必须从顶部固定定位");
assert.match(styles, /\.search-overlay\s*\{[^}]*margin: 0;/s, "搜索 dialog 不得使用默认 auto margin 居中");
assert.match(styles, /@media \(max-width: 760px\) \{[\s\S]*\.search-overlay\s*\{[^}]*inset: 12px auto auto 50%;/s, "窄屏搜索 dialog 也必须从顶部固定定位");

console.log("global-search-live-results-stability-contract: PASS");
