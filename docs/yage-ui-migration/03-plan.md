# CyberStudy · Yage 风格界面迁移实施计划

## 文档信息

| 项目 | 内容 |
| --- | --- |
| Feature | `yage-ui-migration` |
| 依据 | `docs/yage-ui-migration/01-prd.md`、`docs/yage-ui-migration/02-research.md` |
| 视觉依据 | `docs/design/yage-style-baseline.md`、`docs/design/yage-home-prototype.html` |
| 文档状态 | Draft · 待确认 |
| 当前阶段 | Plan，仅拆分模块、文件、数据、顺序和验收，不进入实现 |
| 核心目标 | 在不改变课程内容、题目、答案、学习状态、发布边界和路由语义的前提下迁移全站界面风格 |

> 本计划只安排界面层迁移。它不授权新增搜索、AI 助教、推荐、主题以外的用户功能、数据层替换、前端框架迁移或课程内容改写。

## 1. 执行边界与前置闸门

### 1.1 本计划覆盖

- 全局冷灰纸面、深墨文字、cobalt blue、Sans/Mono、细规则线、轻量圆角和主题令牌。
- 左侧 Sidebar 到顶部横向导航的共享页面壳层迁移。
- 学习首页、内容库、阅读器、测验/反馈和内容管理页面的表现层迁移。
- 浅色/深色主题语义、375px 窄屏、桌面布局、键盘焦点和状态可见性。
- 以稳定 ID 为索引的内容完整性护栏和页面级浏览器验收。

### 1.2 本计划不覆盖

- 课程正文、章节、小节、概念、题目、选项、答案、解释、参考答案和答题要点的任何内容变更。
- `app/store.js` 的持久化策略、远程数据库、PDF 处理、模型调用或内容生产流水线。
- `app/router.js` 的路由格式、学习主流程、发布版本和学习进度业务规则重构。
- 新增全局搜索、推荐、聊天 AI、知识图谱、统计面板、游戏化、社交或其他 PRD 外功能。
- 为了换肤而引入 React、Next.js、Tailwind、CSS-in-JS 或新的构建系统。
- 修改 `app/data.js`、`app/pi-course*.js`、CISA 课程数据和题库内容；除非验收发现明确的数据契约错误，否则这些文件只读。

### 1.3 前置闸门：主题范围必须先确认

Research 已发现：PRD FR-08 要求浅色/深色主题，但当前生产 `app/index.html` 和 `app/app.js` 没有主题入口或主题状态。实施前必须记录 Q-01 的决定：

| 决定 | 计划影响 |
| --- | --- |
| 确认主题属于本轮 | 执行 M1 的主题状态、切换控件和双主题验收；新增 `app/ui/theme.js` |
| 确认本轮只做浅色迁移 | 不新增主题切换控件；需要先同步更新 PRD/Research 的范围记录，M1 只实现浅色令牌 |

在 Q-01 没有关闭前，不开始任何生产实现。除该闸门外，本计划默认保留 FR-08 的主题范围，不自行缩减或扩展 PRD。

## 2. 模块拆分

### 2.1 模块总览

| 模块 | 责任 | 主要文件 | 依赖 |
| --- | --- | --- | --- |
| M0 内容与行为护栏 | 固定当前真实内容、动作、路由和状态基线，防止换肤误改业务 | `app/data.js`、`app/store.js`、`app/router.js`、现有 tests、新增迁移测试 | PRD/Research、Q-01 |
| M1 全局视觉令牌与主题 | 统一颜色、字体、间距、边界、主题变量和焦点语义 | `app/styles.css`、`app/ui/theme.js`（主题纳入时）、`app/index.html` | M0、baseline |
| M2 共享页面壳层与导航 | 用顶部 Header 承载品牌、三个入口、搜索入口和主题工具；保持路由契约 | `app/index.html`、`app/app.js`、`app/styles.css` | M1 |
| M3 学习首页与内容库 | 将表格/卡片倾向收敛为编号化纵向记录和轻量目录 | `app/screens/home.js`、`app/screens/library.js`、`app/styles.css` | M1、M2、M0 |
| M4 阅读器 | 收窄 prose 正文列、整理目录上下文和正文区块层级 | `app/screens/reader.js`、`app/ui/common.js`、`app/styles.css` | M1、M2、M3 |
| M5 测验与反馈 | 保留题型和反馈内容，迁移题目、选项、参考答案/答题要点的编辑式表达 | `app/screens/quiz.js`、`app/ui/common.js`、`app/styles.css` | M1、M2、M4 |
| M6 内容管理与审核状态 | 统一上传、处理队列、审核详情和发布状态的视觉表达 | `app/screens/admin.js`、`app/screens/review.js`、`app/ui/status.js`、`app/styles.css` | M1、M2、M0 |
| M7 响应式与可访问性 | 验证桌面/375px、键盘焦点、状态文字和窄屏导航 | `app/styles.css`、相关 screen 文件、迁移测试 | M2–M6 |
| M8 分层验收与实现记录 | 运行现有业务测试、新增 UI 契约/内容护栏和浏览器验收，记录结果 | `tests/*`、`docs/yage-ui-migration/04-implement.md`（实现阶段才创建） | M0–M7 |

### 2.2 模块依赖关系

```text
M0 内容与行为护栏
  ↓
M1 全局视觉令牌与主题
  ↓
M2 共享页面壳层与导航
  ├──────────────┬──────────────┐
  ↓              ↓              ↓
M3 首页/内容库   M4 阅读器       M6 内容管理
  ↓              ↓
  └──────→ M5 测验与反馈
                 ↓
        M7 响应式/可访问性
                 ↓
        M8 分层验收与记录
```

### 2.3 模块边界规则

1. 页面 screen 只负责读取已有 state/domain 结果、生成内容视图和保留动作标记，不直接改变课程数据。
2. `router.js` 继续负责 hash 路由和返回路径；UI 迁移不得复制路由规则。
3. `store.js` 和 `app/domain/*` 继续负责状态、发布版本、学习进度和内容可见性；视觉模块不接管业务规则。
4. `styles.css` 通过全局语义令牌表达颜色、字体、间距、主题和响应式，不在页面中散落新的主色常量。
5. `escapeHtml`、正文富文本受控渲染、题型判定、发布边界和稳定 ID 语义保持不变。
6. 新增的主题状态只能表达 `light`/`dark` 视觉偏好，不得写入课程、进度或发布数据。
7. 原型中的合成课程、原型搜索结果和 toast 文案不得进入生产 screen 或 data。

## 3. 文件变更计划

### 3.1 需要新增的文件

| 文件 | 责任 | 主要内容 | 不应承载 |
| --- | --- | --- | --- |
| `app/ui/theme.js` | 主题偏好读取、应用和切换（仅在 Q-01 确认纳入时新增） | 主题枚举、初始主题解析、`applyTheme`、`toggleTheme` 的纯 UI 状态边界 | 课程数据、学习进度、路由或内容生成 |
| `tests/yage-ui-migration-contract.mjs` | 检查共享壳层、视觉令牌、禁止范围和动作契约 | 顶部导航数量、核心入口、主题边界、旧品牌/旧主色禁入、screen 动作标记和 CSS 基线检查 | 代替浏览器视觉验收，或修改生产数据 |
| `tests/yage-ui-migration-content.mjs` | 验证视觉迁移没有损失用户可见内容 | 按稳定 ID 生成内容投影、检查课程/正文/题目/反馈字段和 renderer 输入不变 | 新增课程内容、修改 fixture 或承担业务状态规则 |

`docs/yage-ui-migration/04-implement.md` 不在本阶段创建；只有实际开始实施并完成阶段验收后，才记录实现证据。

### 3.2 需要修改的文件

| 文件 | 修改责任 | 明确不改变的边界 |
| --- | --- | --- |
| `app/index.html` | 将品牌、三个入口、搜索入口和主题工具组织为共享顶部 Header；保留 `app-main`、toast、modal root 和原生文件输入挂载点 | 不增加新的一级入口、聊天框、统计面板或内容数据 |
| `app/app.js` | 让 `renderShell(route)` 继续同步当前入口；接入主题动作（若纳入）；保持现有事件委托和 screen 渲染入口 | 不重写 router、store、学习流程、上传/审核/发布业务函数 |
| `app/styles.css` | 替换全局令牌，重做 Header、列表、prose、反馈、管理状态、主题、焦点和断点样式 | 不在 CSS 中改变内容文本、路由、状态值或数据顺序 |
| `app/screens/home.js` | 保留真实最近学习数据、状态、进度和动作，调整为编辑式纵向记录视图 | 不创建原型课程、推荐数据或新搜索逻辑 |
| `app/screens/library.js` | 保留课程筛选、课程选择、目录归属和已有动作，调整列表和目录的视觉层级 | 不改变已发布过滤、课程目录数据或课程选择规则 |
| `app/screens/reader.js` | 保留正文区块、标题、来源相关内容、目录、理解检查和下一段动作，调整阅读列结构 | 不改写/截断/翻译正文，不新增 AI 解释面板 |
| `app/screens/quiz.js` | 保留题型、题干、选项、答案、反馈、参考答案/答题要点和继续动作，调整容器与层级 | 不改变提交判定、自我判断题语义或答题保存逻辑 |
| `app/screens/admin.js` | 保留内容源、任务状态、上传和已有操作，调整列表和状态表现 | 不改变 PDF 校验、任务状态转换或发布权限 |
| `app/screens/review.js` | 保留审核摘要、审核说明、批准/退回/发布动作，调整编辑式审核布局 | 不增加绕过审核的入口，不修改 release 规则 |
| `app/ui/common.js` | 仅在需要时统一空状态、错误状态、进度条、按钮和焦点相关的共享表现类 | 不改变 escape、进度计算、错误语义和业务数据 |
| `app/ui/status.js` | 仅补齐新视觉所需的状态表现映射，保留现有状态文案和语义 | 不新增状态值、不改变状态转换 |
| `tests/learning-platform-contract.mjs` | 更新受 UI 壳层变化影响的静态契约断言，保留三入口、内容安全和既有禁止项 | 不删除业务/内容护栏，不把旧 Sidebar 结构继续当成硬契约 |
| `tests/learning-platform-data.mjs` | 继续验证真实课程、稳定 ID、release、学习单元和题目内容 | 不把视觉测试混入 domain 数据规则 |
| `tests/learning-platform-acceptance.mjs` | 保留真实内容和流程验收，必要时增加改版后页面入口仍能到达的断言 | 不把视觉样式字符串当作业务验收 |

### 3.3 明确不应修改的文件

- `app/router.js`：只作为路由行为基线，除非验收发现与导航壳层的既有契约冲突，不计划修改。
- `app/store.js`：不替换 localStorage，不新增主题以外的持久化状态。
- `app/domain/content.js`、`app/domain/learning.js`、`app/domain/release.js`、`app/domain/jobs.js`：不因换肤重写业务规则。
- `app/data.js`、`app/pi-course-full.js`、`app/pi-course-alignment.js`、`app/pi-course-quiz-bank.js`、CISA 课程数据：不改课程正文、题目、答案、来源和发布数据。
- `docs/yage-ui-migration/01-prd.md`、`02-research.md`：作为需求和调研依据，不在实现中被静默扩大或缩小。
- `docs/design/yage-home-prototype.html`：只作为视觉参考，不作为生产 screen 或数据源。

## 4. 核心数据结构

本功能不新增课程、章节、题目、学习记录或发布数据结构。计划中的数据结构分为“只读业务对象”和“纯界面 view model”。

### 4.1 保持不变的业务对象

| 对象 | 关键字段 | 用途 | 本计划规则 |
| --- | --- | --- | --- |
| Course | `id`、`title`、`domainKey`、`description`、`status`、`releaseId`、`releaseVersion`、`chapters` | 首页、内容库、阅读器上下文 | 只读，不因换肤改字段和值 |
| Chapter | `id`、`title`、`summary`、`status`、`sections` | 目录和阅读上下文 | 归属、标题、顺序不变 |
| Section | `id`、`title`、`status`、`blocks`、`quizId`、来源字段 | 学习单元和正文 | 稳定 ID、标题、正文、编号语义不变 |
| ContentBlock | `id`、`type`、`title`、`body`、`items`、来源字段 | 阅读器正文、要点和例子 | 不改写、截断、翻译或重排 |
| Quiz/Question | `id`、`type`、`prompt`、`options`、`correct`、`explanation`、`correctAnswer`、`referencePoints` | 测验和反馈 | 只改变视觉容器，不改变题目语义 |
| CourseProgress | `courseId`、`sectionId`、`status`、`completionRate`、`lastPosition`、`lastOpenedAt`、release 字段 | 首页和恢复阅读 | 只读展示，保存规则不变 |
| ProcessingJob/Release | `id`、`status`、`stage`、`artifactSummary`、`releaseVersion` 等 | 内容管理状态 | 只改状态呈现，不改状态转换 |

### 4.2 计划新增的纯界面 view model

| View model | 字段 | 来源 | 用途 |
| --- | --- | --- | --- |
| `ShellViewModel` | `routeName`、`activeRoute`、`crumbLabel`、`theme` | router、主题状态 | 顶部 Header 和当前入口 |
| `HomeRowViewModel` | `courseId`、`title`、`domain`、`statusLabel`、`completionRate`、`action` | `getRecentLearning`、`getCourseProgress`、status UI | 最近学习记录 |
| `LibraryCourseViewModel` | `courseId`、`title`、`domain`、`status`、`summary`、`selected`、`outline` | `getPublishedCourses`、`getCurrentCourseOutline` | 内容库列表和目录 |
| `ReaderViewModel` | `courseId`、`releaseId`、`chapterId`、`sectionId`、`unitLabel`、`title`、`lead`、`blocks`、`nextSectionId` | `resolveReleaseContext`、`getLearningUnits` | 阅读器 |
| `QuizViewModel` | `courseId`、`sectionId`、`quizId`、`question`、`questionIndex`、`feedback`、`reflection` | `findQuiz`、`isReflectionQuestion`、现有 quiz session | 测验和反馈 |
| `AdminRowViewModel` | `jobId`、`sourceTitle`、`stage`、`statusLabel`、`progressOrDate`、`recoveryAction` | `state.jobs`、`getJobRecoveryAction`、status UI | 内容管理和审核 |
| `ThemePreference` | `mode: light | dark` | 纯界面偏好 | 主题令牌选择；不得混入学习 state |

### 4.3 内容完整性投影

新增迁移测试只建立只读 `VisibleContentProjection`，不进入生产数据：

| 层级 | 必须投影的字段 |
| --- | --- |
| Course | `id`、`releaseId`、`releaseVersion`、`title`、`domain`、`description` |
| Chapter/Section | `id`、父级 ID、`title`、`status`、显示顺序、`unitLabel` |
| ContentBlock | `id`、`type`、`title`、`body`、`items`、来源引用 |
| Quiz/Question | `id`、题型、题干、选项、正确答案、解释、参考答案/答题要点 |
| Learning state | 课程/小节 ID、release 上下文、状态、进度、最近位置 |

验收只允许结构/HTML 换行发生变化，不允许上述语义字段、稳定 ID、顺序或值发生变化。

## 5. 核心函数与责任

### 5.1 保留并复用的现有函数

| 函数 | 文件 | 计划处理 |
| --- | --- | --- |
| `parseRoute`、`navigate`、`formatRoute`、`getReturnRoute` | `app/router.js` | 保持原实现和路由语义，只作为壳层验收依赖 |
| `renderRoute`、`renderShell`、`handleClick` | `app/app.js` | 保持事件委托；`renderShell`负责共享导航激活态 |
| `getRecentLearning`、`getCourseProgress`、`openSection`、`saveSectionProgress` | `app/domain/learning.js` | 保持数据和学习位置规则，不因 UI 改写 |
| `getPublishedCourses`、`getLearningUnits`、`publishedSectionContext` | `app/domain/content.js` | 保持课程/小节读取、发布过滤和连续编号 |
| `resolveReleaseContext`、`isLearnerVisible` | `app/domain/release.js` | 保持版本和学习者可见边界 |
| `renderHome`、`renderLibrary`、`renderReader`、`renderQuiz`、`renderAdmin`、`renderReviewDrawer` | `app/screens/*` | 只调整 view model 到 HTML 的表现结构和 class/aria 语义 |
| `escapeHtml`、`progressBar`、`renderEmptyState`、`renderErrorState` | `app/ui/common.js` | 保持内容转义、进度数值和错误文案语义 |
| `statusLabel`、`jobStatusLabel`、`statusClass` | `app/ui/status.js` | 保持状态值和文案；只补视觉映射所需的统一类 |

### 5.2 计划新增或明确的函数

| 函数 | 文件 | 责任 | 边界 |
| --- | --- | --- | --- |
| `getInitialTheme` | `app/ui/theme.js` | 从纯 UI 偏好或系统偏好确定初始主题 | 不读取或修改课程/学习数据 |
| `applyTheme` | `app/ui/theme.js` | 将主题应用到根节点的语义属性 | 只切换 CSS 令牌 |
| `toggleTheme` | `app/ui/theme.js` | 返回下一个主题并更新 UI 偏好 | 不触发路由、不重渲染课程内容 |
| `buildHomeRowViewModel` | `app/screens/home.js` 或共享 UI 辅助 | 将真实 recent/progress 变成首页记录所需字段 | 不生成摘要、课程或进度 |
| `buildLibraryCourseViewModel` | `app/screens/library.js` | 将已发布课程和目录变成列表/目录视图 | 不重新排序课程业务数据 |
| `buildReaderViewModel` | `app/screens/reader.js` | 将 release context 和 learning unit 变成阅读器视图 | 不改正文 block 内容 |
| `buildQuizViewModel` | `app/screens/quiz.js` | 将现有 quiz session 和题目变成题目/反馈视图 | 不改答案判定和自我判断语义 |
| `projectVisibleContent` | `tests/yage-ui-migration-content.mjs` | 按稳定 ID 生成只读内容投影 | 仅测试使用，不进入 app |
| `assertUiActionContract` | `tests/yage-ui-migration-contract.mjs` | 检查路由/动作标记和页面入口未丢失 | 不以静态检查替代浏览器验收 |

若后续发现现有 screen 已能直接完成 view model 映射，不强制新增 `build*ViewModel` 函数；计划要求的是责任边界，不要求为了命名而增加无意义包装层。

## 6. 页面流程

### 6.1 全局进入与导航

```text
打开当前 hash
  → parseRoute
  → 读取现有 state
  → renderShell：品牌、三个入口、工具、当前激活态
  → renderRoute：输出对应 screen
```

主题切换（若 Q-01 纳入）只改变根节点主题和控件状态，不改变当前 hash、课程、阅读位置或 Quiz session。

### 6.2 学习者流程

```text
学习首页
  → getRecentLearning / getCourseProgress
  → 选择“继续/开始/回顾”
  → openCourse / openSection
  → 阅读器
  → 开始理解检查
  → Quiz / 参考答案或答题要点 / 即时反馈
  → 下一题或下一学习单元
  → 回到准确位置或学习首页
```

### 6.3 内容库流程

```text
内容库
  → getPublishedCourses
  → 选择课程
  → 当前课程目录切换
  → 选择 published section
  → 阅读器
```

目录只允许展示当前课程的章节和小节；过滤、选择和打开行为保持现有业务逻辑。

### 6.4 内容管理流程

```text
内容管理
  → 查看内容源/处理队列
  → 查看审核详情
  → 批准或退回
  → 已批准内容发布
  → 学习者只读取 published release
```

本计划只改变每一步的视觉表达和状态可见性，不改变 PDF 校验、任务状态转换、审核条件、发布条件或归档规则。

## 7. 开发顺序与阶段验收

### 阶段 P0：确认范围并建立内容护栏

**目标**：在任何 UI 改动前关闭主题范围和内容基线问题。

**涉及文件/动作**：

- 只读审查 `01-prd.md`、`02-research.md`、`app/index.html`、`app/styles.css`、`app/screens/*`、现有 tests。
- 记录 Q-01 的主题决定。
- 新增 `tests/yage-ui-migration-content.mjs` 的内容投影设计和 `tests/yage-ui-migration-contract.mjs` 的契约范围；不修改课程数据。

**验收方式**：

- `01-prd.md` 的内容零损失约束与 `02-research.md` 的推荐方案没有冲突。
- Q-01 有明确决定；未决定时不得进入后续生产实现。
- 现有 `node tests/learning-platform-contract.mjs`、`node tests/learning-platform-data.mjs`、`node tests/learning-platform-acceptance.mjs` 全部通过。
- 内容投影字段覆盖课程、章节、小节、正文、Quiz、反馈、稳定 ID、状态和进度。

### 阶段 P1：全局视觉令牌与基础可访问性

**目标**：先建立单一颜色/字体/边界/间距语义，避免页面迁移过程中各自发明样式。

**涉及文件**：

- 修改 `app/styles.css`。
- 若主题纳入，新增 `app/ui/theme.js`，修改 `app/index.html` 和 `app/app.js` 接入主题控件。
- 修改 `tests/yage-ui-migration-contract.mjs`。

**验收方式**：

- 浅色页面使用冷灰纸面、深墨正文和 cobalt blue，不残留陶土红作为主强调色。
- 标题/正文 Sans、元信息 Mono 的层级可被观察；默认圆角、规则线和阴影符合 baseline。
- 所有可操作控件有可见 focus ring，状态不只依赖颜色。
- 若主题纳入：浅色/深色共享布局，切换不丢 hash、课程位置、表单状态和 Quiz session。
- 运行静态契约测试，确认未新增 AI、搜索、图谱、游戏化或其他范围外入口。

### 阶段 P2：共享顶部壳层与导航

**目标**：完成品牌、三个入口、搜索入口和主题工具的顶部结构迁移，保持路由行为。

**涉及文件**：

- 修改 `app/index.html`。
- 修改 `app/app.js` 中的 `renderShell` 和必要的主题事件接入。
- 修改 `app/styles.css`。
- 只读验证 `app/router.js`。
- 修改 `tests/learning-platform-contract.mjs`、`tests/yage-ui-migration-contract.mjs`。

**验收方式**：

- 页面只显示“学习首页”“内容库”“内容管理”三个核心入口，当前路由激活态正确。
- 点击三个入口后 URL/hash、页面标题/当前位置和内容同步；阅读器/测验返回路径不变。
- 搜索入口仍保持当前行为，不新增真实搜索逻辑。
- 桌面导航低高度、横向排列；375px 下入口仍可发现、可键盘访问且不被裁剪。
- 现有三个学习主流程路由和管理端路由均可直接打开。

### 阶段 P3：学习首页与内容库

**目标**：将首页和内容库从表格/卡片倾向迁移为编号化纵向记录和轻量目录。

**涉及文件**：

- 修改 `app/screens/home.js`、`app/screens/library.js`。
- 修改 `app/styles.css`。
- 必要时只调整 `app/ui/common.js` 的共享空状态/进度表现类。

**验收方式**：

- 首页只显示真实的最近学习记录；课程名称、领域、状态、进度、顺序和继续目标与改版前一致。
- 无学习记录时显示真实空状态，不出现原型数据。
- 内容库只显示可见的已发布课程；选中课程后目录只属于当前课程。
- 列表采用细分隔线和标题/摘要/元信息层级，不形成厚重卡片网格。
- Pi Agent 与 CISA 的首页/内容库真实路径可打开；375px 下标题、动作和目录不溢出。
- `tests/yage-ui-migration-content.mjs` 的课程、章节、小节和学习状态投影通过。

### 阶段 P4：阅读器

**目标**：让正文成为主角，完成 prose 列、课程上下文、目录和正文区块的 Yage 风格表达。

**涉及文件**：

- 修改 `app/screens/reader.js` 的表现结构和 aria 语义。
- 修改 `app/styles.css`。
- 复用 `app/domain/content.js`、`app/domain/release.js`、`app/domain/learning.js`，不改业务实现。

**验收方式**：

- Pi Agent 和 CISA 均能从内容库进入正确课程/章节/小节，稳定 ID、学习单元编号和发布版本上下文不变。
- 正文、lead、例子、要点、必要误区和理解检查入口的文本与顺序不变。
- 桌面正文符合约 680px prose 意图；窄屏单列、标题自然换行、无横向溢出。
- 目录 active 状态、返回内容库、下一段和理解检查动作保持一致。
- 代码、长链接、特殊字符和正文换行不会撑破布局。
- 浏览器验收覆盖加载失败、未发布/归档小节和目录暂未准备好状态。

### 阶段 P5：测验与反馈

**目标**：保留题型和反馈语义，使用低干扰编辑式结构呈现题目、选项和参考答案/答题要点。

**涉及文件**：

- 修改 `app/screens/quiz.js`。
- 修改 `app/styles.css`，必要时调整 `app/ui/common.js` 的反馈共享表现类。
- 复用 `app/domain/learning.js` 的 `submitQuizAnswer`、自我判断和答题记录规则。

**验收方式**：

- 单选、多选、判断、场景题和自我判断题均可按现有流程完成。
- 普通题未选答案时仍提示选择；自我判断题仍不显示选项、不按普通题计对错。
- 题干、选项、解释、参考答案/答题要点与原数据一致；不出现无关模型过程说明。
- 正确、错误、需要回看等状态有文字和视觉信号，反馈块不使用大面积警告红、渐变或游戏化积分。
- 答题保存成功/失败的提示和 release 上下文不变。
- 浏览器验收至少覆盖一个普通题、一个自我判断题和一个答题保存失败状态。

### 阶段 P6：内容管理、审核与状态

**目标**：统一内容源、处理队列、审核详情和发布状态的视觉表达，保留管理员操作边界。

**涉及文件**：

- 修改 `app/screens/admin.js`、`app/screens/review.js`。
- 只在视觉需要时修改 `app/ui/status.js` 和 `app/styles.css`。
- 复用 `app/domain/jobs.js`、`app/domain/release.js` 和 `app/app.js` 的状态转换。

**验收方式**：

- 内容管理能清楚显示处理、待审核、已批准、已发布、失败和归档状态，文字不只依赖颜色。
- 查看、审核、批准、退回、发布、归档和恢复动作的目标对象与结果不变。
- 上传入口、错误信息、缺失产物和审核说明内容不被改写。
- 未发布内容不进入学习者内容库；发布后学习者读取正确 release；归档后历史学习记录保留。
- 浏览器验收覆盖至少一个真实已发布源、一个待审核源和一个失败源。

### 阶段 P7：响应式、主题和全站一致性

**目标**：在所有页面完成桌面/375px、浅色/深色、键盘和状态一致性收口。

**涉及文件**：

- `app/styles.css`、必要的 screen 文件和 `app/ui/theme.js`。
- `tests/yage-ui-migration-contract.mjs`。

**验收方式**：

- 学习首页、内容库、阅读器、测验、内容管理在桌面宽度和 375px 下均无横向溢出。
- 主题切换（若纳入）在所有页面保持同一布局、当前路由、内容和交互语义。
- 键盘可以完成导航、课程选择、目录进入、阅读返回、测验提交、主题切换和管理端主要动作。
- 深色/浅色下正文、元信息、状态、焦点和边界均清晰可读。
- 页面不出现旧陶土红主色、Yage 品牌内容、原型合成数据、AI 聊天界面或范围外入口。

### 阶段 P8：最终分层验收与记录

**目标**：在不混淆业务和视觉证据的前提下完成最终验收，并在实现阶段记录结果。

**涉及文件/动作**：

- 运行 `tests/learning-platform-contract.mjs`。
- 运行 `tests/learning-platform-data.mjs`。
- 运行 `tests/learning-platform-acceptance.mjs`。
- 运行 `tests/yage-ui-migration-contract.mjs`。
- 运行 `tests/yage-ui-migration-content.mjs`。
- 使用浏览器验收首页、内容库、Pi/CISA 阅读器、普通题/自我判断题、管理端状态、主题和 375px。
- 实现阶段新增或更新 `docs/yage-ui-migration/04-implement.md`，记录每阶段通过、未覆盖项和阻塞项。

**验收方式**：

- 所有既有业务测试和新增 UI/内容护栏测试通过。
- 浏览器证据能证明主要流程、窄屏、键盘、主题和异常状态，不把静态测试当作视觉证明。
- 内容投影证明课程、正文、题目、答案、反馈、稳定 ID、顺序、状态和进度没有损失。
- `git diff --check` 通过，变更只涉及本计划列出的界面、测试和文档文件。
- `04-implement.md` 只记录真实完成的验收，不把原型或计划写成已实现能力。

## 8. 阶段验收矩阵

| PRD 需求 | 主要阶段 | 必须证明的结果 |
| --- | --- | --- |
| FR-01 全局视觉令牌 | P1、P7 | 颜色、字体、间距、圆角、规则线和主题语义统一 |
| FR-02 顶部导航 | P2、P7 | 三入口、激活态、路由、键盘和窄屏可用 |
| FR-03 学习首页 | P3、P7 | 真实最近学习、状态、进度和动作不变 |
| FR-04 内容库 | P3、P7 | 课程列表、发布边界、目录归属和动作不变 |
| FR-05 阅读器 | P4、P7 | 正文内容、编号、目录、返回和理解入口不变 |
| FR-06 测验反馈 | P5、P7 | 题型、答案、解释、参考答案/要点和保存行为不变 |
| FR-07 内容管理 | P6、P7 | 状态、审核、发布、归档和异常边界不变 |
| FR-08 主题 | P0、P1、P7 | 先关闭 Q-01；纳入时完成双主题且不丢页面状态 |
| FR-09 响应式/键盘 | P1、P2、P4–P7 | 桌面/375px 无溢出，主要动作键盘可达 |
| FR-10 内容完整性 | P0、P3–P8 | 稳定 ID 内容投影和真实页面读取均无损失 |

## 9. 风险控制与停止条件

### 9.1 每阶段都必须停止检查的条件

- 发现课程正文、题目、答案、要点、状态或进度发生变化。
- 发现 `data-route`、`data-action`、release context 或学习位置目标发生变化。
- 发现新增了 PRD 未要求的搜索、AI、推荐、统计、图谱或游戏化 UI。
- 发现无法在窄屏显示核心入口或正文产生横向溢出。
- 发现主题/字体决定未确认但实现已经开始依赖它。
- 现有业务测试失败且原因不能明确归因于测试断言本身。

### 9.2 允许继续的条件

- 失败只限于当前阶段的视觉断言，且内容/业务护栏仍然通过。
- 变更文件在本计划列出的界面、测试或文档范围内。
- 通过浏览器检查确认没有覆盖用户已有未提交工作。

## 10. 计划完成定义

本计划不是实现完成。只有后续实施阶段同时满足以下条件，才可在 `04-implement.md` 标记完成：

1. 所有纳入范围的模块完成对应阶段验收。
2. 现有课程、正文、题目、答案、要点、状态、进度和发布边界没有变化。
3. 全站视觉符合 baseline，且没有把原型合成数据或 Yage 品牌内容带入生产。
4. 桌面、375px、键盘和（若纳入）浅色/深色主题均有浏览器证据。
5. 既有业务测试、新增 UI 契约和内容完整性测试全部通过。
6. `04-implement.md` 只记录实际实施结果，不将本计划、原型或调研结论冒充实现证据。
