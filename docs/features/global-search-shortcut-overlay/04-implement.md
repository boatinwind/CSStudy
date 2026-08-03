# 学习平台 · 全局搜索快捷入口与弹出层优化实施记录

## 文档信息

| 项目 | 内容 |
| --- | --- |
| Feature | `global-search-shortcut-overlay` |
| 上游文档 | `01-prd.md`、`02-research.md`、`03-plan.md` |
| 实现状态 | 已完成代码实现；已按反馈固定为浅色主题，部分真实辅助技术和跨浏览器验收待补充 |
| 实现日期 | 2026-08-03 |
| 实现边界 | 仅实现快捷键提示、搜索层打开/关闭、焦点管理、响应式样式和回归检查 |

> 本记录只描述按 `03-plan.md` 完成的实现和证据，不新增 PRD 范围外功能。现有搜索查询、预览、结果、筛选、深链接、目标定位和异常语义均沿用 `global-search-v1`。

## 1. 实现摘要

已将顶部常驻搜索输入调整为搜索触发器：空查询时显示浅色提示 `使用CMD/Ctrl + K进行搜索`。点击触发器或按 `Cmd/Ctrl+K` 会打开同一个原生搜索 `dialog`，并将焦点和选择范围交给唯一的 `#global-search` 输入。

Escape、原生对话框取消事件、搜索提交、搜索结果打开和路由变化均复用统一的关闭逻辑；关闭时清理预览状态并在原焦点仍存在时恢复焦点，否则回退到搜索触发器。

本次没有修改搜索领域、路由定义、结果页、Reader、Quiz、内容模型、发布可见性、数据持久化或远程请求。

## 1.1 后续范围修正：固定浅色主题

根据后续界面反馈，产品不需要黑夜模式。本次同步移除了顶部主题切换入口、主题切换运行逻辑、深色主题样式和不再使用的主题模块；页面固定使用现有浅色设计令牌。搜索入口和搜索层功能不受影响。

根据新的界面反馈，搜索层改为页面上方的单一搜索框，只保留搜索输入和已有结果预览；移除 `Knowledge navigation`、`搜索学习内容`、`Esc 关闭` 和额外说明文本。

针对 Escape 后搜索触发器焦点环造成上下蓝线的问题，保留焦点恢复和键盘可访问性，改用触发器内部的浅色焦点状态，不再绘制向外偏移的蓝色描边。

## 2. 按阶段记录

| 阶段 | 实际完成内容 | 验收结果 |
| --- | --- | --- |
| P0 文档和门禁 | 依据 PRD、Research 和 Plan 冻结单输入、原生 dialog、统一打开/关闭动作和范围边界 | 通过；实现文件与计划一致，既有无关修改保留 |
| P1 入口与 dialog DOM | 增加 `global-search-trigger`；在 `modal-root` 增加 `search-overlay`、唯一搜索输入、唯一预览和可访问说明 | 通过专项契约和浏览器 DOM 状态检查 |
| P2 打开、关闭与焦点 | 增加触发器同步、统一打开/关闭函数、焦点保存/恢复、`Cmd/Ctrl+K`、Escape、输入法保护和路由关闭联动 | 通过专项契约；浏览器已验证点击、Meta+K、Control+K、Escape 和提交关闭 |
| P3 视觉与响应式 | 增加触发器、dialog、遮罩、面板、输入、预览和 760px 以下响应式样式 | 通过 CSS 契约；375px 浏览器验证无横向溢出 |
| P4 专项检查与回归 | 新增入口层专项契约，运行搜索、学习平台、语法和差异检查 | 全部通过 |

## 3. 修改文件

### 3.1 本 Feature 新增或修改

| 文件 | 修改内容 |
| --- | --- |
| `app/index.html` | 顶部搜索触发器；页面上方的原生搜索 dialog；唯一 `#global-search`、`#search-preview`；ARIA 名称 |
| `app/app.js` | 搜索层元素读取、触发器状态同步、打开/关闭、焦点恢复、快捷键和路由联动 |
| `app/styles.css` | 搜索触发器、顶部 dialog、遮罩、面板、预览和窄屏样式 |
| `app/ui/theme.js` | 删除不再使用的浅色/深色主题切换模块 |
| `tests/global-search-shortcut-overlay-contract.mjs` | 新增静态 DOM、行为和 CSS 契约检查 |
| `tests/yage-ui-migration-contract.mjs` | 将共享壳层契约调整为不提供主题切换入口；原有其他未提交断言保留 |
| `docs/features/global-search-shortcut-overlay/01-prd.md` | 本 Feature PRD（上游文档，按当前任务已存在） |
| `docs/features/global-search-shortcut-overlay/02-research.md` | 本 Feature 调研记录（上游文档，按当前任务已存在） |
| `docs/features/global-search-shortcut-overlay/03-plan.md` | 本 Feature 实施计划（上游文档，按当前任务已存在） |
| `docs/features/global-search-shortcut-overlay/04-implement.md` | 本实现记录 |

### 3.2 明确未修改

以下搜索和学习流程文件没有被本 Feature 修改：

- `app/domain/search.js`
- `app/router.js`
- `app/screens/search.js`
- `app/screens/reader.js`
- `app/screens/quiz.js`
- `app/data.js`
- `app/domain/content.js`

工作区中原先已有的无关修改也保留：`app/screens/home.js`，`tests/yage-ui-migration-contract.mjs` 中原有的首页说明断言改动，以及 `app/styles.css` 中原有的首页说明样式删除改动。未处理原先已有的 `docs/07-report.md`。

## 4. PRD 对照完成度

| PRD 功能点 | 状态 | 已完成/未覆盖证据 |
| --- | --- | --- |
| FR-01 默认快捷键提示 | 已完成 | 静态检查确认精确文案；初始页面浏览器快照可见；键盘清空后 Escape 可恢复默认提示；375px 无横向溢出 |
| FR-02 `Cmd/Ctrl+K` 打开搜索层 | 已完成 | 浏览器分别验证 `Meta+K` 和 `Control+K`，均打开 dialog 并将焦点置于 `global-search`；静态检查覆盖重复打开和编辑保护路径 |
| FR-03 鼠标打开与统一入口 | 已完成 | 浏览器点击唯一“打开搜索”入口，dialog 打开且焦点进入输入；代码共用 `openSearchOverlay()` |
| FR-04 输入与即时预览 | 已完成 | 唯一输入/预览 DOM 和既有 `renderGlobalSearchPreview()` 保持；搜索专项回归通过；浏览器提交有效查询进入结果路由 |
| FR-05 Escape 关闭与焦点恢复 | 已完成 | 浏览器验证 Escape 关闭、预览隐藏、焦点回到 `global-search-trigger`；统一关闭逻辑覆盖原生 cancel 事件 |
| FR-06 编辑控件保护 | 部分完成 | 静态契约确认 `isEditableTarget` 和 `event.isComposing` 保护存在；尚未用真实正文/Quiz 编辑控件和中文输入法完成人工浏览器验证 |
| FR-07 查询、返回与搜索上下文 | 已完成 | 现有搜索 contract/data/acceptance 全部通过；浏览器验证提交后 hash 为 `#/search?q=...` 且 dialog 关闭；未改路由和结果领域文件 |
| FR-08 打开状态可感知 | 部分完成 | 浏览器 DOM 快照确认 dialog 打开、输入聚焦、ARIA 名称和 Escape 说明存在；尚未完成屏幕阅读器和多浏览器人工验收 |

### 4.1 非功能需求对照

| 非功能需求 | 状态 | 证据边界 |
| --- | --- | --- |
| NFR-01 可访问性 | 部分完成 | 原生 dialog、ARIA 名称、输入名称、焦点和 Escape 已实现并做 DOM/键盘检查；屏幕阅读器未验证 |
| NFR-02 键盘兼容 | 部分完成 | 当前浏览器已验证 Meta+K、Control+K 和静态编辑保护；真实 macOS/Windows/Linux 环境与编辑控件回归未全部覆盖 |
| NFR-03 响应式 | 已完成 | 375×812 视口下 dialog 宽度约 351px、面板约 349px、输入约 273px，页面无横向溢出；验证后已恢复默认视口 |
| NFR-04 交互响应 | 已完成 | 打开、聚焦和关闭在本地浏览器即时完成；实现未新增远程请求或整页刷新 |
| NFR-05 状态一致性 | 已完成 | 复用现有搜索状态、预览函数和路由；三项搜索回归测试通过 |
| NFR-06 安全渲染 | 已完成 | 提示为固定文本；查询继续走既有搜索渲染和转义路径；数据与验收回归通过 |
| NFR-07 可维护性 | 已完成 | 改动集中于入口 DOM、app 层状态和 CSS；未改搜索领域或内容模型 |
| NFR-08 可回归 | 部分完成 | 自动化回归和本地浏览器核心流程通过；屏幕阅读器、跨浏览器和编辑控件实测仍待补充 |

## 5. 测试结果

以下命令均退出码为 0：

| 检查 | 结果 |
| --- | --- |
| `node tests/global-search-shortcut-overlay-contract.mjs` | PASS |
| `node tests/global-search-contract.mjs` | PASS |
| `node tests/global-search-data.mjs` | PASS |
| `node tests/global-search-acceptance.mjs` | PASS |
| `node tests/learning-platform-contract.mjs` | PASS |
| `node tests/learning-platform-data.mjs` | PASS |
| `node tests/learning-platform-acceptance.mjs` | PASS |
| `node --check app/app.js` | PASS |
| `git diff --check` | PASS |

## 6. 浏览器验证结果

使用本地 HTTP 页面完成了以下交互检查：

- 初始首页显示 `使用CMD/Ctrl + K进行搜索`，搜索层默认关闭。
- 点击搜索入口后，`dialog.open === true`，焦点为 `global-search`，入口 `aria-expanded` 为 `true`。
- `Meta+K` 和 `Control+K` 均能打开搜索层并聚焦输入。
- Escape 能关闭搜索层、隐藏预览并恢复触发器焦点。
- 输入 `审计` 后按 Enter，进入 `#/search?q=%E5%AE%A1%E8%AE%A1`，搜索层关闭。
- 路由变化时搜索层关闭，输入的 `aria-expanded` 和预览状态不会残留为打开状态。
- 375px × 812px 视口下搜索层和输入可用，页面无横向溢出；验证后已恢复默认视口。
- 本地首页快照中不存在 `#theme-toggle`，根节点保持 `data-theme="light"`，且已移除深色主题 CSS 规则。
- 搜索层位于页面上方，仅显示单一搜索框；既定英文眉题、中文标题和额外关闭说明均不存在。

以上浏览器验证证明本地 Chromium 类浏览器中的核心交互，不等同于屏幕阅读器或所有浏览器的完整兼容性证明。

## 7. 已知问题和未覆盖项

1. 尚未在真实 macOS、Windows、Linux 三类环境分别验证系统级快捷键冲突与浏览器拦截行为。
2. 尚未使用屏幕阅读器验证原生 dialog 的朗读顺序、模态隔离和焦点返回语义。
3. 尚未在正文编辑控件、Quiz 答案控件和中文输入法组合输入中完成手工浏览器回归；代码已保留对应保护条件。
4. 原生 `dialog` 的浏览器兼容性仍应在产品支持的浏览器矩阵中补做验收。
5. 本实现没有增加关闭按钮、遮罩点击关闭、搜索历史或快捷键帮助面板；这些不在当前 PRD 范围内。

## 8. 下一步建议

1. 在目标浏览器和屏幕阅读器上补做 NFR-01、NFR-02、NFR-08 的人工验收。
2. 用真实正文输入和 Quiz 控件验证 `Cmd/Ctrl+K` 不抢焦点，并覆盖中文输入法组合状态。
3. 若浏览器矩阵出现原生 dialog 行为差异，先记录具体失败验收，再按 Research 中的备选方案评估，不提前引入第二套弹层实现。
4. 在确认上述人工验收结果后，再决定是否把本 Feature 标记为完全通过并进入发布流程。
