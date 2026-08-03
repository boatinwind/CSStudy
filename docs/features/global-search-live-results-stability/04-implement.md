# 全局搜索实时结果稳定性实现记录

## 1. 实现结论

本次实现严格按照 `03-plan.md` 执行，完成“稳定搜索头部 + 独立结果区”的局部更新方案。

已实现的行为：

- 搜索输入框和 `#search-preview` 结果容器在一次搜索会话内保持同一 DOM 节点。
- 连续输入时只更新 `#search-preview` 的内部内容，不重建 dialog、面板、输入框或结果容器外层。
- 中文输入法组合期间不提交结果重绘，组合确认后按确认文本更新结果区。
- 结果项保留实体稳定 ID，键盘导航聚焦时禁止页面跟随滚动，只在结果区内保证可见。
- 结果区承担内部纵向滚动，搜索面板外壳不再承担结果滚动，并预留稳定滚动条空间。
- 空查询、有结果和无结果状态沿用既有搜索数据、字段、顺序、高亮和导航语义。

未新增搜索算法、后端请求、索引、搜索历史、推荐、分析埋点或其他 PRD 范围外功能。

## 2. 分阶段实现与检查

| 阶段 | 完成内容 | 阶段检查 |
| --- | --- | --- |
| P0 | 确认工作区基线、允许修改文件和现有搜索回归范围 | 现有搜索契约、数据、验收、语法检查通过 |
| P1 | 在初始 HTML 中建立唯一且稳定的结果容器 | 稳定 DOM 契约、快捷键契约、`git diff --check` 通过 |
| P2 | 让 `renderSearchPreview()` 只渲染结果区内部内容；改用 `preview.innerHTML` 局部更新 | 稳定 DOM 契约、既有搜索契约/数据/验收通过；本地浏览器确认输入框和结果容器引用保持不变 |
| P3 | 增加输入法组合状态、明确输入处理函数、稳定键盘焦点和结果 ID | 稳定 DOM 契约、快捷键契约、语法检查通过；浏览器确认连续输入、ArrowDown、Escape 行为 |
| P4 | 将结果区改为独立滚动区域并保留窄屏高度规则 | CSS 稳定性契约、全量回归和 `git diff --check` 通过；浏览器确认结果区滚动不推动页面 |
| P5 | 完成最终回归、差异审查和本文档记录 | 下方自动化检查全部通过 |

## 3. 修改文件

本功能直接修改或新增以下文件：

- `app/index.html`
  - 保留唯一搜索输入框。
  - 将唯一 `#search-preview` 固定为初始 HTML 中的 `listbox` 结果容器。
  - 保留既有搜索入口和中文快捷键提示。
  - 更新静态资源版本号，确保新样式和脚本生效。
- `app/app.js`
  - `renderGlobalSearchPreview()` 只更新结果容器内部内容和显示状态。
  - 增加 `resetSearchPreviewScroll()`，仅在查询变化时重置结果区滚动位置。
  - 增加普通输入、`compositionstart`、`compositionend` 的独立处理函数。
  - 键盘导航使用 `focus({ preventScroll: true })` 和结果区内的 nearest 滚动。
- `app/screens/search.js`
  - `renderSearchPreview()` 不再生成结果容器外层。
  - 预览结果增加现有实体 ID 对应的 `data-search-result-id`。
- `app/styles.css`
  - 搜索面板外壳改为隐藏溢出。
  - 结果区承担内部纵向滚动并使用 `scrollbar-gutter: stable`。
  - 保留桌面尺寸和现有浅色视觉基线，补充窄屏结果区高度约束。
- `tests/global-search-live-results-stability-contract.mjs`
  - 新增稳定 DOM、局部渲染、输入法、焦点、键盘导航、内部滚动和窄屏 CSS 契约。
- `docs/features/global-search-live-results-stability/04-implement.md`
  - 本实现记录。

本次未修改 `app/domain/search.js`、路由、数据源、其他页面渲染文件或依赖配置。

## 4. 自动化测试结果

以下命令均通过：

```text
node tests/global-search-live-results-stability-contract.mjs
node tests/global-search-shortcut-overlay-contract.mjs
node tests/global-search-contract.mjs
node tests/global-search-data.mjs
node tests/global-search-acceptance.mjs
node --check app/app.js
git diff --check
```

结果：

- `global-search-live-results-stability-contract: PASS`
- `global-search-shortcut-overlay-contract: PASS`
- `global-search-contract: PASS`
- `global-search-data: PASS`
- `global-search-acceptance: PASS`
- `node --check app/app.js` 无输出且退出码为 0。
- `git diff --check` 无输出且退出码为 0。

## 5. 浏览器运行检查

在本地页面完成以下检查：

- 连续输入 `信息系统审计基础与实务` 后，`dialog.open` 为 `true`，`document.activeElement` 仍为 `#global-search`，输入框位置和结果容器 ID 未变化。
- 输入 `审计` 时，桌面视口下结果区 `clientHeight` 为 478、`scrollHeight` 为 603，说明滚动由结果区承担。
- 在结果区内滚动后，结果区 `scrollTop` 从 0 变为 125，页面 `scrollY` 保持 0。
- 在有结果、无结果、空查询之间切换时，输入框 bounding rect 保持不变；结果区按既有语义显示结果、无结果或隐藏。
- ArrowDown 后活动元素为带 `data-search-result-id` 的结果项，页面滚动位置保持 0。
- Escape 后 dialog 关闭、结果区隐藏、焦点恢复到 `#global-search-trigger`。

当前浏览器控制接口未提供独立的 375px 视口调整操作，因此窄屏部分以 CSS 静态契约覆盖了 `@media (max-width: 760px)` 下的结果区高度规则；未将这项静态证据扩大解释为真实 375px GUI 视觉验收。真实中文输入法组合事件也未在当前自动化输入环境中模拟，组合事件处理由静态契约和代码路径覆盖。

## 6. 本次定位问题复核

对照实际页面后确认，线上旧版本的 dialog 使用了浏览器默认的 `margin: auto` 居中方式：`top: 0`、`bottom: 0`，结果高度变化时顶部会随高度重新计算。例如无结果时顶部约为 217px，有结果时顶部约为 16px。

本次补充将搜索 dialog 明确写为 `inset: 20px auto auto 50%`、`margin: 0`，窄屏对应为 `inset: 12px auto auto 50%`。本地页面复核结果为：有结果和无结果两种状态下 dialog 顶部均为 20px，输入框顶部均为 40.27px，变化只发生在下方结果区。资源版本同步更新为 `styles.css?v=9`。

## 7. 已知问题与后续建议

- 当前搜索结果仍是现有本地同步筛选，本次没有引入异步请求或防抖；这符合 PRD 的范围和当前数据规模。
- 真实移动端设备和真实中文输入法仍需在目标设备上做一次人工验收，重点确认输入法候选框、窄屏高度和系统滚动手势。
- 如果后续数据规模或搜索计算成本发生变化，应先补充性能基线，再单独评估轻量 debounce；不应以 debounce 替代本次的稳定 DOM 边界。
