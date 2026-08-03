import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const html = read("app/index.html");
const app = read("app/app.js");
const router = read("app/router.js");
const reader = read("app/screens/reader.js");
const quiz = read("app/screens/quiz.js");
const search = read("app/domain/search.js");
const searchScreen = read("app/screens/search.js");
const css = read("app/styles.css");

assert.match(html, /id="global-search"/);
assert.match(html, /aria-label="搜索/);
assert.match(html, /id="search-preview"/);
assert.match(app, /renderSearch/);
assert.match(app, /getSearchPreviewResults/);
assert.match(app, /metaKey|ctrlKey/);
assert.match(app, /ArrowDown/);
assert.match(app, /event.key === "Escape"/);
assert.match(app, /open-search-result|search-filter/);
assert.match(router, /parts\[0\] === "search"/);
assert.match(router, /focus/);
assert.match(router, /releaseId/);
assert.match(router, /returnType|returnCourseId/);
assert.match(search, /buildSearchDocuments/);
assert.match(search, /searchDocuments/);
assert.match(search, /getStableBlockId/);
assert.match(search, /isSearchDocumentVisible/);
assert.match(searchScreen, /renderSearch/);
assert.match(searchScreen, /renderSearchPreview/);
assert.match(searchScreen, /data-search-state="loading"/);
assert.match(searchScreen, /data-search-state="error"/);
assert.match(searchScreen, /<mark>/);
assert.match(reader, /data-search-block-id/);
assert.match(reader, /route\.releaseId/);
assert.match(quiz, /data-question-id/);
assert.match(quiz, /route\.focus/);
assert.match(css, /search-preview/);
assert.match(css, /search-result/);
assert.match(css, /search-focus/);
assert.match(css, /@media \(max-width: 760px\)/);

assert.doesNotMatch(app + search + searchScreen, /fetch\(|XMLHttpRequest|WebSocket|EventSource/);
assert.doesNotMatch(app + search + searchScreen, /embedding|向量|聊天式|同义词/);

console.log("global-search-contract: PASS");
