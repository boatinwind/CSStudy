import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const count = (value, pattern) => (value.match(pattern) || []).length;

const html = read("app/index.html");
const app = read("app/app.js");
const css = read("app/styles.css");

assert.equal(count(html, /id="global-search"/g), 1, "搜索输入必须只有一个");
assert.equal(count(html, /id="search-preview"/g), 1, "搜索预览必须只有一个");
assert.match(html, /id="global-search-trigger"/);
assert.match(html, /Type CMD\/Ctrl\+K to Search/);
assert.match(html, /<dialog[^>]+id="search-overlay"/);
assert.match(html, /aria-haspopup="dialog"/);
assert.match(html, /aria-expanded="false"/);
assert.match(html, /aria-labelledby="search-overlay-title"/);
assert.match(html, /aria-describedby="search-overlay-help"/);

assert.match(app, /function getSearchOverlayElements/);
assert.match(app, /function updateSearchTrigger/);
assert.match(app, /function openSearchOverlay/);
assert.match(app, /function closeSearchOverlay/);
assert.match(app, /dialog\.showModal\(\)/);
assert.match(app, /input\.focus\(\)/);
assert.match(app, /input\.select\(\)/);
assert.match(app, /document\.contains\(returnFocus\)/);
assert.match(app, /event\.isComposing/);
assert.match(app, /event\.key === "Escape" && dialog\?\.open/);
assert.match(app, /name === "open-search"/);
assert.match(app, /name === "open-search-result"/);
assert.match(app, /searchOverlay\?\.addEventListener\("cancel"/);
assert.match(app, /window\.addEventListener\("hashchange", \(\) => \{\n  closeSearchOverlay/);

assert.match(css, /\.search-trigger/);
assert.match(css, /\.search-overlay/);
assert.match(css, /\.search-overlay::backdrop/);
assert.match(css, /\.search-overlay-panel \.search-preview/);
assert.match(css, /@media \(max-width: 760px\)/);

console.log("global-search-shortcut-overlay-contract: PASS");
