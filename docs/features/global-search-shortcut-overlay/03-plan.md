# 学习平台 · 全局搜索快捷入口与弹出层优化实施计划

## 0. 文档信息

| 项目 | 内容 |
| --- | --- |
| Feature | `global-search-shortcut-overlay` |
| 功能目录 | `docs/features/global-search-shortcut-overlay/` |
| 本文档 | `03-plan.md` |
| 上游文档 | `01-prd.md`、`02-research.md` |
| 当前状态 | 待实现 |
| 计划目标 | 让默认快捷键提示可发现，并让 `Cmd/Ctrl+K` 打开明确的搜索对话框 |
| 实现边界 | 只改现有全局搜索入口、弹出层状态、焦点、响应式样式和专项契约检查 |

> 本计划严格执行 `01-prd.md` 和 `02-research.md` 的推荐方案：默认搜索触发器、单一真实搜索输入、原生 `dialog` 弹出层、现有搜索语义复用。
>
> 不得借本次实现新增搜索历史、推荐、AI、远程搜索、复杂查询、管理员搜索、搜索结果字段或无关页面重构。

## 1. 计划依据与冻结决策

### 1.1 冻结决策

| 决策 | 具体内容 |
| --- | --- |
| 默认提示 | 空查询且搜索层关闭时显示浅色文案 `Type CMD/Ctrl+K to Search` |
| 打开方式 | 点击默认搜索触发器或按 `Cmd/Ctrl+K`，打开同一个原生 `dialog` |
| 输入数量 | 页面中只保留一个真实 `#global-search` 输入，不复制输入框 |
| 预览数量 | 只保留一个 `#search-preview`，继续调用现有 `renderGlobalSearchPreview()` |
| 查询状态 | 继续使用现有 `searchInputValue` 和搜索路由，不新增持久化搜索状态 |
| 关闭方式 | Escape 关闭；进入搜索结果或目标页面时关闭；不实现遮罩点击关闭 |
| 焦点规则 | 打开后焦点进入输入框并选中现有查询；关闭后回到打开前焦点，失效时回到触发器 |
| 编辑保护 | 其他 input、textarea、select、contenteditable 或输入法组合输入期间不抢占焦点 |
| 搜索领域 | 不修改 `app/domain/search.js`、结果页、查询语义、路由参数和发布可见性 |

### 1.2 明确不做

- 不改变课程、章节、小节、正文块和 Quiz 题目的搜索结果；
- 不改变 `global-search-v1` 的 URL、筛选、深链接、定位、错误或返回规则；
- 不新增服务端接口、索引、数据库、模型或网络请求；
- 不增加搜索历史、帮助面板、推荐、热门搜索、平台设置或遮罩点击关闭；
- 不新增主题切换，产品固定使用浅色主题；不重构导航、Reader、Quiz 或管理页面；
- 不把静态契约测试描述成真实键盘或屏幕阅读器验收。

## 2. 模块拆分

| 模块 | 职责 | 主要文件 | 依赖 | 不负责 |
| --- | --- | --- | --- | --- |
| M1 默认入口 | 显示搜索框样式触发器、浅色快捷键提示和当前查询摘要 | `app/index.html`、`app/app.js`、`app/styles.css` | 现有全局外壳和 `searchInputValue` | 不处理搜索匹配 |
| M2 搜索对话框 | 提供原生 `dialog`、单一搜索输入、预览容器和可访问说明 | `app/index.html`、`app/styles.css` | `modal-root`、现有预览渲染 | 不生成第二套结果 |
| M3 打开/关闭状态 | 管理打开原因、临时焦点、显示/关闭、查询选中和预览清理 | `app/app.js` | M1、M2、现有路由 | 不持久化搜索层状态 |
| M4 快捷键与编辑保护 | 处理 `Cmd/Ctrl+K`、Escape、输入法组合和其他编辑控件保护 | `app/app.js` | M3、现有 `handleGlobalShortcut()` | 不接管无关快捷键 |
| M5 路由联动 | 在 Enter、结果打开、hashchange 时关闭搜索层，保留既有路由 | `app/app.js` | 现有 `navigate()`、`parseRoute()` | 不修改路由格式 |
| M6 视觉与响应式 | 默认入口、对话框、背景、预览和窄屏布局 | `app/styles.css` | 现有主题变量和 760px 媒体查询 | 不做全局换肤 |
| M7 专项契约 | 验证文案、DOM、行为代码和样式边界，并运行回归检查 | `tests/global-search-shortcut-overlay-contract.mjs` | M1–M6 | 不替代浏览器验收 |

## 3. 文件变更清单

### 3.1 允许新增或修改的文件

| 文件 | 变更类型 | 允许范围 |
| --- | --- | --- |
| `app/index.html` | 修改 | 将顶部真实输入调整为搜索触发器；在 `modal-root` 增加单一搜索 `dialog`、输入、预览和可访问说明 |
| `app/app.js` | 修改 | 增加搜索层临时状态、打开/关闭/焦点恢复、触发器同步、快捷键保护和路由关闭联动；保留现有搜索事件 |
| `app/styles.css` | 修改 | 增加触发器、dialog、背景、面板、输入、预览定位和窄屏规则；复用现有颜色变量 |
| `tests/global-search-shortcut-overlay-contract.mjs` | 新增 | 对入口文案、dialog 标记、打开/关闭逻辑、编辑保护和 CSS 契约做静态检查 |
| `docs/features/global-search-shortcut-overlay/04-implement.md` | 新增 | 实现完成后记录实际修改、阶段验收、测试结果和未覆盖证据 |

### 3.2 明确不得修改的相关文件

| 文件/范围 | 原因 |
| --- | --- |
| `app/domain/search.js` | 搜索匹配、排序、摘要和结果数据不在本 Feature 范围 |
| `app/router.js` | 搜索路由和返回上下文不在本 Feature 范围 |
| `app/screens/search.js` | 结果页、预览内容和异常状态由 `global-search-v1` 提供 |
| `app/screens/reader.js`、`app/screens/quiz.js` | 目标定位和学习流程不变 |
| `app/data.js`、`app/domain/content.js` | 不新增数据结构和可见性规则 |
| `app/screens/home.js`、无关 CSS | 当前工作区已有无关未提交修改，必须保留，不在本 Feature 中重构 |

## 4. 核心函数与状态契约

### 4.1 核心函数

| 函数/处理点 | 职责 | 输入 | 输出/副作用 | 验收方式 |
| --- | --- | --- | --- | --- |
| `updateSearchTrigger()` | 根据现有查询更新默认触发器文案和可访问名称 | `searchInputValue` | 更新触发器文本，不写入搜索查询 | 静态契约 + 浏览器清空/输入检查 |
| `openSearchOverlay()` | 打开 dialog，保存原焦点，聚焦并选中搜索输入，刷新预览 | 当前活动元素、当前路由和 store 状态 | dialog 可见，输入获得焦点，原查询保留 | 浏览器点击/快捷键检查 |
| `closeSearchOverlay()` | 关闭 dialog，清理预览，恢复焦点 | 是否恢复焦点 | dialog 关闭，焦点回退，查询不被静默清除 | Escape/路由浏览器检查 |
| `getSearchOverlayElements()` | 读取触发器、dialog、输入和预览 DOM | 无 | 返回当前 DOM 元素或安全空值 | 静态契约检查 |
| `handleGlobalShortcut()` | 处理 Arrow、Escape、Cmd/Ctrl+K，并保护可编辑控件 | 键盘事件 | 调用打开/关闭或现有预览焦点逻辑 | 静态契约 + 浏览器检查 |
| `render()` 路由联动 | 路由变化后关闭搜索层并保留现有查询/目标流程 | 当前 hash 路由 | 关闭遮挡层，再渲染现有页面 | 结果打开、浏览器返回检查 |

> 以上是产品和模块层面的函数契约，不是实现代码。具体函数签名可以在实现时保持同等职责，但不得把搜索匹配逻辑迁入入口模块。

### 4.2 逻辑状态

| 状态 | 字段 | 生命周期 | 规则 |
| --- | --- | --- | --- |
| 搜索层状态 | `dialog.open` 或等价打开标记 | 当前页面会话 | 关闭时不写入 URL，不持久化 |
| 打开原因 | 键盘或鼠标 | 一次打开周期 | 只用于行为记录/调试，不展示为业务数据 |
| 原焦点 | 可恢复的当前元素 | 一次打开周期 | 元素失效时回退到 `global-search-trigger` |
| 查询 | 现有 `searchInputValue` | 复用现有内存状态和搜索路由 | 提示文案不能进入查询 |
| 预览 | 现有 `#search-preview` 内容 | 搜索层打开期间 | 继续由 `renderGlobalSearchPreview()` 生成 |

### 4.3 DOM 契约

| 标识 | 语义 | 默认状态 | 打开状态 |
| --- | --- | --- | --- |
| `global-search-trigger` | 顶部搜索入口按钮 | 可见、显示浅色提示 | 保持可见但不抢占输入焦点 |
| `search-overlay` | 搜索对话框 | 关闭 | 打开且具有明确名称 |
| `global-search` | 唯一真实搜索输入 | 位于关闭的 dialog 内 | 自动聚焦 |
| `search-preview` | 唯一搜索预览容器 | 隐藏或无内容 | 按现有条件显示 |
| `search-overlay-help` | Escape 和层语义说明 | 仅由 dialog 引用 | 辅助技术可读取 |

## 5. 页面流程

### 5.1 默认到打开

```text
学习页面
  → 顶部搜索触发器显示 Type CMD/Ctrl+K to Search
  → 点击触发器或按 Cmd/Ctrl+K
  → 保存当前焦点
  → 打开 search-overlay dialog
  → 聚焦并选中 global-search
  → 输入或复用已有查询
```

### 5.2 输入到结果

```text
dialog 已打开
  → 输入查询
  → 复用现有 search-preview
  → Enter
  → 复用现有 search 路由
  → 路由变化时关闭 dialog
  → 进入既有结果页/Reader/Quiz 目标
```

### 5.3 关闭与恢复

```text
dialog 已打开
  → Escape
  → 关闭 dialog
  → 清理预览可见状态
  → 查询仍按现有内存规则保留
  → 焦点返回打开前元素；元素失效则返回触发器
```

## 6. 开发顺序与阶段验收

### 阶段 P0：文档和门禁确认

**任务**：确认 `01-prd.md`、`02-research.md` 和本计划的范围一致，冻结统一提示文案、单输入、原生 dialog、Escape 和不改搜索结果的决策。

**允许改动**：本 Feature 文档目录。

**验收方式**：

- `rg` 能找到 `FR-01` 至 `FR-08`、推荐/不推荐方案、文件清单、核心函数和阶段验收；
- 计划明确没有 `app/domain/search.js`、`app/router.js`、`app/screens/search.js` 的实现任务；
- `git status` 确认既有 `app/screens/home.js`、`app/styles.css` 修改保持不变；主题反馈对应的壳层契约调整单独记录在实现文件中。

### 阶段 P1：入口与 dialog DOM

**任务**：修改 `app/index.html`：

1. 用搜索框样式的 `global-search-trigger` 作为默认入口；
2. 在 `modal-root` 增加原生 `search-overlay` dialog；
3. 在 dialog 内放置唯一 `global-search` 输入和唯一 `search-preview`；
4. 增加可访问名称和 Escape 说明；
5. 默认显示精确提示文案，但不把提示作为 input value。

**验收方式**：

- 静态专项测试通过：唯一搜索输入、唯一预览、触发器、dialog、提示文案和可访问属性均存在；
- `node --check app/app.js` 不因 DOM 变更失败；
- 浏览器加载首页时触发器可见，dialog 默认关闭，页面无横向溢出。

### 阶段 P2：打开、关闭与焦点管理

**任务**：修改 `app/app.js`：

1. 增加搜索层元素读取和临时焦点状态；
2. 实现统一 `openSearchOverlay()`，点击和快捷键共用；
3. 打开时显示 dialog、聚焦输入并选中当前查询；
4. 实现统一 `closeSearchOverlay()`，Escape 和路由联动共用；
5. 关闭时清理预览、更新入口文案并恢复焦点；
6. 保留现有 Enter、预览上下键、结果打开和返回逻辑。

**验收方式**：

- 静态专项测试检查 `showModal`/关闭、焦点恢复、`Cmd/Ctrl+K`、Escape、输入法组合和编辑控件保护契约；
- 浏览器验证点击触发器、Cmd+K、Ctrl+K、Escape、重复打开和结果打开；
- 现有 `global-search-contract`、`global-search-data`、`global-search-acceptance` 全部通过。

### 阶段 P3：视觉与响应式样式

**任务**：修改 `app/styles.css`：

1. 将默认触发器做成搜索框样式，并让提示使用浅色变量；
2. 为 dialog、面板、背景、输入和预览定义明确层级和尺寸；
3. 复用现有 `--paper`、`--ink`、`--rule`、`--shadow` 和主题变量；
4. 为 760px 以下和 375px 左右视口定义不溢出的搜索层布局；
5. 保持搜索结果页、Reader、Quiz 和无关页面样式不变。

**验收方式**：

- 静态测试检查触发器、dialog、预览、焦点和媒体查询样式存在；
- 浏览器验证浅色主题、桌面宽度、375px 窄屏无横向溢出；
- 打开层有明显视觉边界，关闭层不改变页面布局。

### 阶段 P4：专项检查与回归

**任务**：新增 `tests/global-search-shortcut-overlay-contract.mjs`，并运行专项、原功能和语法检查；整理实际结果到 `04-implement.md`。

**验收方式**：

- 新专项契约检查通过；
- 原有全局搜索三项测试通过；
- 原有学习平台三项回归测试通过；
- 修改文件的 `git diff --check` 通过；
- `app/app.js` 和 `app/index.html`、`app/styles.css` 的实际浏览器检查结果与 `04-implement.md` 一致；
- 未将静态检查描述成真实屏幕阅读器或跨浏览器证明，未覆盖项单独列出。

## 7. 测试矩阵

| 测试层级 | 覆盖内容 | 计划命令/方式 | 通过标准 |
| --- | --- | --- | --- |
| 静态契约 | 文案、唯一输入、dialog、ARIA、打开/关闭函数、编辑保护、CSS | `node tests/global-search-shortcut-overlay-contract.mjs` | 输出 `PASS`，无断言失败 |
| 搜索回归 | 查询、结果、筛选、目标定位、异常 | `node tests/global-search-contract.mjs`、`node tests/global-search-data.mjs`、`node tests/global-search-acceptance.mjs` | 三项均通过 |
| 平台回归 | 首页、内容库、Reader、Quiz、学习状态和数据契约 | `node tests/learning-platform-contract.mjs`、`node tests/learning-platform-data.mjs`、`node tests/learning-platform-acceptance.mjs` | 三项均通过 |
| 语法 | 修改后的 JavaScript | `node --check app/app.js` | 退出码 0 |
| 差异 | 文件尾随空白和 patch 质量 | `git diff --check` | 无输出、退出码 0 |
| 浏览器 | 默认提示、点击、Cmd/Ctrl+K、焦点、Escape、结果打开、编辑保护、375px | 本地 HTTP 页面真实操作 | 每一项与 FR/NFR 验收标准一致 |
| 辅助技术 | dialog 名称、输入名称、打开/关闭和焦点 | 屏幕阅读器人工检查 | 能理解当前层、输入和关闭方式 |

## 8. 实现完成定义

只有同时满足以下条件，才可以在 `04-implement.md` 中标记实现完成：

1. 默认入口显示浅色 `Type CMD/Ctrl+K to Search`，输入或清空行为符合 PRD；
2. 点击和 `Cmd/Ctrl+K` 都打开同一个 dialog，并自动聚焦唯一输入；
3. Escape 能关闭并恢复焦点，进入结果或路由变化时不留下遮挡层；
4. 其他编辑控件和输入法组合输入不会被抢焦点；
5. 现有搜索预览、结果、筛选、深链接和学习流程回归通过；
6. 桌面和 375px 窄屏无横向溢出，浅色主题颜色可读；
7. 专项契约、原有测试、语法和 diff 检查通过；
8. `04-implement.md` 诚实记录真实浏览器、屏幕阅读器和跨浏览器尚未覆盖的部分；
9. 没有修改 PRD 范围外文件或新增未批准功能。
