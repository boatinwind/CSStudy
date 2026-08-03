# 学习平台 v1 · Implementation Plan

## 文档信息

| 项目 | 内容 |
| --- | --- |
| Feature | learning-platform-v1 |
| 依据 | docs/learning-platform-v1/01-prd.md、docs/learning-platform-v1/02-research.md |
| 文档状态 | Draft · 待确认 |
| 当前阶段 | Plan，仅拆分模块、顺序、文件、数据和验收，不进入实现 |
| 目标 | 在不扩大主 PRD 范围的前提下，形成可执行的第一版学习平台计划 |
| 当前基线 | 已有浏览器原型、课程 fixture、localStorage 演示数据和验收脚本；后续工作应复用并验证，不无理由重写 |
| 独立边界 | docs/learning-platform-v1/05-content-pipeline-prd.md 不在本计划中展开；这里只实现主 PRD 所需的内容上传、任务状态、审核和发布边界 |

> 本计划把主 PRD 拆成可独立验收的模块。它不授权新增聊天 AI、独立知识图谱、游戏化统计、真实全局搜索、普通学习者自动生成课程或其他 PRD 外功能。
>
> 如果某一项已经在 docs/learning-platform-v1/04-implement.md 中有证据，实施时应复用现有实现并补充验证，不重复重做。

## 1. 执行边界

### 1.1 计划目标

本计划需要覆盖主 PRD 的：

- 学习首页、最近学习、内容库和当前课程目录；
- 阅读器、正文区块、理解入口和章节测验；
- 学习进度、答题记录和准确位置恢复；
- PDF 内容源、处理任务、状态、失败和重复上传；
- 生成内容审核、批准、发布、归档和版本一致性；
- stable ID、课程内连续学习单元编号和题目外键；
- 空状态、错误状态、保存失败、归档和窄屏/键盘验收。

### 1.2 计划不包含

- 聊天式 AI 助教、实时解释按钮或 AI 头像；
- 独立学习进度页；
- 独立知识图谱或跨课程关系图；
- 连续天数、积分、徽章、排行榜和游戏化任务；
- 普通学习者上传后自动生成课程；
- 真实全局搜索；
- 多租户、支付、社交、评论和课程市场；
- 本计划阶段内自行确定 Cloudflare、数据库、PDF/OCR 或模型供应商；
- 把内容生产流水线的完整 Workflow、Queue、Prompt Bundle 和深度质量门禁重新扩展到本文件；
- 在没有关闭 Research 待确认项之前接入真实生产数据库、OCR 或模型服务。

### 1.3 当前基线处理原则

当前仓库已经有：

- app/index.html：应用外壳；
- app/styles.css：Clear Study Hall 样式和响应式规则；
- app/data.js：课程、正文、题目和任务种子数据；
- app/store.js：localStorage 状态层和课程查询；
- app/app.js：路由、渲染、阅读、测验、上传、审核、发布和错误状态；
- tests/learning-platform-contract.mjs：静态契约检查；
- tests/learning-platform-acceptance.mjs：数据和行为验收；
- tests/fixtures/：PDF、损坏 PDF、非 PDF 和审核相关夹具；
- docs/learning-platform-v1/04-implement.md：当前实现证据。

计划默认保留这些产品行为和视觉基线，只将责任拆清、补充数据契约和验收证据。内容数据文件如 app/pi-course-full.js、app/pi-course-alignment.js、app/pi-course-quiz-bank.js 和 CISA 生成数据属于已有课程 fixture，不能为了重构目录而改写内容。

## 2. 模块拆分

### 2.1 模块总览

| 模块 | 责任 | 主要文件 | 依赖 |
| --- | --- | --- | --- |
| M0 契约与 fixture | 固定课程、发布、题型、状态和异常数据边界 | app/data.js、app/pi-course*.js、tests/fixtures/、tests/learning-platform-data.mjs | PRD 数据结构 |
| M1 应用外壳与路由 | 页面挂载、hash 路由、当前页面和返回路径 | app/index.html、app/router.js、app/app.js | M0 |
| M2 内容读取模型 | 课程、章节、小节、正文、Quiz、已发布过滤和连续编号 | app/domain/content.js、app/domain/release.js、app/data.js | M0 |
| M3 学习状态 | 最近学习、课程/小节进度、阅读位置和答题记录 | app/domain/learning.js、app/store.js | M2 |
| M4 学习者页面 | 首页、内容库、阅读器、理解入口、测验和反馈 | app/screens/home.js、library.js、reader.js、quiz.js、app/styles.css | M1–M3 |
| M5 内容任务 | PDF 选择、校验、任务状态、失败、重复和演示处理 | app/domain/jobs.js、app/screens/admin.js、app/store.js | M0、M2 |
| M6 审核与发布 | 审核抽屉、批准/退回、发布版本、归档和学习者可见边界 | app/screens/review.js、app/domain/release.js、app/domain/jobs.js | M2、M5 |
| M7 通用 UI 与错误 | 状态文案、toast、空状态、错误状态、HTML 转义和焦点 | app/ui/common.js、app/ui/status.js、app/styles.css | M1–M6 |
| M8 验收与证据 | 静态、数据、浏览器、响应式、键盘和控制台验收 | tests/learning-platform-contract.mjs、tests/learning-platform-acceptance.mjs、docs/learning-platform-v1/04-implement.md | M1–M7 |
| M9 生产适配边界 | 为未来远程数据、对象存储和真实处理器保留替换点 | app/adapters/storage.js、app/adapters/content-service.js，是否新增待确认 | Research 待确认项；不在当前原型阶段接入 |

### 2.2 模块之间的依赖关系

~~~text
M0 契约与 fixture
  ↓
M1 外壳与路由 ───────────────┐
  ↓                         │
M2 内容读取模型              │
  ↓                         │
M3 学习状态                  │
  ↓                         │
M4 学习者页面                │
                            │
M5 内容任务 ────────────────┤
  ↓                         │
M6 审核与发布                │
  ↓                         │
M7 通用 UI、错误和可访问性 ──┘
  ↓
M8 分层验收与 implement 记录

M9 生产适配边界只能在 Research 待确认项关闭后进入单独计划。
~~~

### 2.3 模块边界规则

1. 页面模块只负责读取 view model 和派发用户动作，不直接修改 localStorage 或远程数据。
2. domain 模块负责业务规则，不拼接大量 HTML。
3. store 负责状态读取、规范化、持久化和订阅，不决定页面文案。
4. release 模块负责已发布可见性、版本和回滚边界，不负责正文排版。
5. jobs 模块负责任务阶段和失败恢复，不负责学习者端导航。
6. 题目和进度只能通过 stable ID 关联，不通过数组位置关联。
7. 任何内部状态都必须经由状态文案模块转换后再展示给用户。
8. 外部服务适配器必须可替换；未确认的服务不能直接散落在页面代码中。

## 3. 文件变更计划

### 3.1 需要新增的文件

| 文件 | 责任 | 何时新增 | 不应承载的内容 |
| --- | --- | --- | --- |
| app/router.js | 解析 hash、生成导航目标、处理非法路由和返回 | M1 | 课程业务规则和 HTML 大片段 |
| app/domain/content.js | 课程、章节、小节、正文和 Quiz 的查询与 view model | M2 | localStorage 细节和页面事件 |
| app/domain/learning.js | 进度、最近学习、阅读位置、答题记录和自我判断语义 | M3 | DOM 渲染 |
| app/domain/release.js | release 可见性、版本上下文、归档和发布前检查 | M2/M6 | PDF 解析和模型调用 |
| app/domain/jobs.js | 文件校验、任务创建、阶段状态、失败和恢复动作 | M5 | 学习者页面 |
| app/ui/common.js | escapeHtml、toast、通用按钮/空状态/错误状态 view model | M7 | 课程或任务业务规则 |
| app/ui/status.js | 内部状态到学习者/管理员文案、颜色和动作的映射 | M7 | 修改任务状态 |
| app/screens/home.js | 学习首页和最近学习视图 | M4 | 保存进度和课程查询实现 |
| app/screens/library.js | 课程列表、筛选和当前课程目录 | M4 | 修改课程数据 |
| app/screens/reader.js | 阅读器、正文区块、理解入口和阅读错误状态 | M4 | 直接调用模型 |
| app/screens/quiz.js | Quiz、题目、反馈、下一题和自我判断流程 | M4 | 直接写状态存储 |
| app/screens/admin.js | 内容管理、上传入口、处理队列和任务详情 | M5 | 发布业务规则 |
| app/screens/review.js | 审核详情、审核说明、批准/退回和发布入口 | M6 | 直接覆盖课程数据 |
| tests/learning-platform-data.mjs | 纯数据、ID、release、编号和状态规则检查 | M0/M2/M3 | 浏览器专属断言 |

### 3.2 需要修改的文件

| 文件 | 修改责任 | 不应改变的边界 |
| --- | --- | --- |
| app/index.html | 保持应用挂载点、语义结构、原生控件和必要的 aria 结构 | 不增加聊天栏、图谱入口或统计仪表盘 |
| app/styles.css | 统一页面、表格、阅读正文、目录、错误、焦点和 375px 响应式样式 | 不通过新增装饰卡改变产品定位 |
| app/data.js | 固定主 PRD 所需的数据 shape、seed 状态和示例课程 | 不新增 PRD 外课程、题型或导航 |
| app/store.js | 将当前状态存储与 domain 查询分离，保留 localStorage 适配边界 | 不把 localStorage 宣称为生产多用户数据库 |
| app/app.js | 变成路由/应用协调入口，逐步移出页面和业务函数 | 不在入口中继续堆叠所有 HTML、状态和规则 |
| tests/learning-platform-contract.mjs | 增加文件边界、状态、稳定 ID 和禁止功能契约 | 不用静态正则替代真实流程验收 |
| tests/learning-platform-acceptance.mjs | 增加主流程、版本、异常、保存失败和无实时模型调用检查 | 不把页面可加载当作全部通过 |
| docs/learning-platform-v1/04-implement.md | 记录每个阶段实际证据、未覆盖项和阻塞原因 | 不把本地演示能力写成生产能力 |

### 3.3 不应在本计划中修改的文件

- docs/learning-platform-v1/01-prd.md：除非用户明确修改需求，否则只读；
- docs/learning-platform-v1/02-research.md：作为本计划依据，不用实现结果反向改写研究结论；
- docs/learning-platform-v1/05-content-pipeline-prd.md：独立内容生产子系统，不在本计划中扩展；
- app/pi-course-full.js、app/pi-course-quiz-bank.js 和 CISA 生成数据：除非验收发现明确的数据契约或错配问题，否则不做内容重写；
- 现有 fixture：只在新增异常验收需要时补充，不删除已有 fixture。

## 4. 核心数据结构

以下结构是产品层和 domain 层的契约。具体数据库表、API 或供应商结构不在本计划中确定。

### 4.1 内容域

~~~text
ContentSource
  id
  title
  author
  fileName
  sourceVersion
  status
  createdAt

Course
  id
  title
  domainKey
  description
  status
  releaseId
  releaseVersion
  numbering
  chapters[]

Chapter
  id
  courseId
  position
  title
  summary
  status
  sections[]

Section
  id
  chapterId
  stableKey
  position
  title
  status
  learningObjective
  contentBlocks[]
  quizId
  sourceRefs[]

ContentBlock
  id
  sectionId
  type
  position
  title
  body
  sourceRefs[]
  version

Quiz
  id
  courseId
  sectionId
  releaseId
  version
  questions[]

Question
  id
  quizId
  type
  prompt
  options[]
  correctAnswer
  explanation
  sourceRefs[]

Option
  id
  questionId
  text
  isCorrect
  feedback
~~~

业务规则：

- Course、Chapter、Section、Quiz、Question 和 ContentBlock 都有稳定 id；
- sectionId、quizId、questionId 只能引用实际存在的实体；
- status 不等同于 release 状态；
- Section 的显示编号由当前发布版本的可学习小节顺序计算；
- unit number 不写入标题，不作为外键；
- Quiz 不通过 sections[i] 和 quizzes[i] 关联；
- 自我判断题使用明确题型，answer 和 isCorrect 可以为 null。

### 4.2 学习域

~~~text
Learner
  id
  displayName

Enrollment
  learnerId
  courseId
  startedAt
  lastOpenedAt

CourseProgress
  learnerId
  courseId
  releaseId
  releaseVersion
  sectionId
  status
  completionRate
  completedSectionIds[]
  lastPosition
  lastOpenedAt

SectionProgress
  learnerId
  courseId
  sectionId
  releaseId
  releaseVersion
  readPosition
  completed
  lastOpenedAt

QuizAttempt
  id
  learnerId
  courseId
  sectionId
  quizId
  questionId
  releaseId
  releaseVersion
  answer
  isCorrect
  viewedReferenceJudgment
  answeredAt
~~~

业务规则：

- 最近学习是由 Enrollment、CourseProgress 和 SectionProgress 推导的视图，不额外创建重复的 recent 实体；
- 进度必须包含 courseId、sectionId 和 release 上下文；
- 从首页继续必须回到准确的课程和小节；
- 保存失败不能改变本地当前页面为“已保存”；
- 自我判断题记录查看参考判断，不强行记录对错。

### 4.3 处理、审核与发布域

~~~text
ProcessingJob
  id
  sourceId
  courseId
  stage
  status
  progress
  missingArtifacts[]
  error
  startedAt
  updatedAt
  finishedAt

GeneratedArtifact
  id
  jobId
  entityType
  entityId
  contentVersion
  sourceRefs[]
  generationStatus

ReviewItem
  id
  jobId
  entityType
  entityId
  reviewerId
  decision
  note
  reviewedAt

ContentRelease
  id
  courseId
  version
  status
  sourceVersion
  approvedAt
  publishedAt
  supersedesReleaseId
~~~

业务规则：

- 处理状态、审核状态和发布状态不得互相冒充；
- failed、review、draft 和 archived 不进入学习者课程列表；
- release 发布后不可变；
- 新版本通过新的 release 进入审核；
- 归档不删除历史进度和历史版本；
- 发布前必须有可追溯的来源、审核和版本信息。

## 5. 核心函数契约

函数名是计划级契约，用于划分责任；是否保留同名实现，以当前代码和后续评审为准。

### 5.1 路由与应用协调

| 函数 | 所属模块 | 输入 | 输出/责任 | 验收 |
| --- | --- | --- | --- | --- |
| parseRoute | router.js | location.hash | 标准化 route object | 非法 hash 进入明确错误/默认页 |
| navigate | router.js | route object | 更新 hash 或返回目标 | 首页、内容库、阅读器、测验和管理页可直接打开 |
| renderRoute | app.js | route、state | 调用对应 screen renderer | 页面和导航选中态同步 |
| getReturnRoute | router.js | 当前 route、上下文 | 可用返回目标 | 从阅读器/测验/错误状态可返回内容库或首页 |

### 5.2 内容与发布读取

| 函数 | 所属模块 | 输入 | 输出/责任 | 验收 |
| --- | --- | --- | --- | --- |
| getCourses | content.js | state、筛选条件 | 课程集合 | 不把管理员任务直接混入学习课程 |
| getPublishedCourses | content.js/release.js | state | 仅 published 课程 | 草稿、处理中、待审核和归档不出现 |
| findCourse | content.js | courseId、state | Course 或 null | 不存在时进入空/错误状态 |
| findChapter | content.js | course、chapterId | Chapter 或 null | 章节必须属于当前课程 |
| findSection | content.js | course、sectionId | Section + chapter 或 null | section 不得跨课程读取 |
| getLearningUnits | content.js | published course | section、chapter、ordinal、total | 只编号可学习 published section，跨章节连续 |
| resolveReleaseContext | release.js | courseId、releaseId、state | 当前可读 release context | 目录、阅读器、Quiz 共用同一版本 |
| isLearnerVisible | release.js | course/release/status | boolean | 学习者只读已发布版本 |

### 5.3 学习状态和答题

| 函数 | 所属模块 | 输入 | 输出/责任 | 验收 |
| --- | --- | --- | --- | --- |
| getCourseProgress | learning.js | state、courseId | 规范化 CourseProgress | 无记录返回安全空状态 |
| getRecentLearning | learning.js | state、limit | 最近学习 view model | 只按真实打开记录排序，不虚构数据 |
| openSection | learning.js | learner、course、section、position | 更新阅读/最近打开状态 | 返回首页能回到准确小节 |
| saveSectionProgress | learning.js | progress patch | 持久化结果 | 失败时返回 persisted=false，不伪装成功 |
| recordQuizAttempt | learning.js | attempt input | 答题记录和保存结果 | 绑定 learner、section、quiz、release |
| isReflectionQuestion | quiz.js | question | boolean | 自我判断题不要求选项、不计普通对错 |
| submitQuizAnswer | quiz.js | quiz、question、answer | feedback model | 未选择答案提示；已提交显示相关解释 |
| getNextLearningUnit | learning.js | course、sectionId | 下一可学习 section 或 null | 最后一节完成后有回到学习路径的出口 |

### 5.4 内容任务和审核

| 函数 | 所属模块 | 输入 | 输出/责任 | 验收 |
| --- | --- | --- | --- | --- |
| validatePdfFile | jobs.js | File | valid、reason、metadata | 非 PDF、损坏、超限都有明确原因 |
| createProcessingJob | jobs.js | source metadata | ProcessingJob | 重复内容不覆盖旧任务 |
| updateJobStatus | jobs.js | jobId、stage/status patch | 新任务状态 | 状态和文案一致，失败可恢复 |
| getJobMissingArtifacts | jobs.js | job | missing artifact list | 部分失败在审核摘要中可见 |
| getReviewModel | review.js | job、course | 审核 view model | 章节、正文、Quiz、来源和版本可见 |
| canApprove | release.js | job、review state | boolean + blockers | 未满足审核条件不能批准 |
| approveJob | release.js | jobId、review note | approved state | 保留审核说明和更新时间 |
| rejectJob | release.js | jobId、review note | review/failed state | 退回后不进入学习者课程库 |
| canPublish | release.js | release candidate | boolean + blockers | 未批准或缺失内容不能发布 |
| publishRelease | release.js | candidate、publisher | immutable published release | 学习者课程库出现完整版本 |
| archiveRelease | release.js | releaseId | archived state | 归档后不再进入新学习路径，历史记录保留 |

### 5.5 通用 UI 和验证

| 函数 | 所属模块 | 输入 | 输出/责任 | 验收 |
| --- | --- | --- | --- | --- |
| escapeHtml | ui/common.js | external text | safe text | 来源文件名、任务错误和审核备注不形成 XSS |
| statusLabel | ui/status.js | internal status、role | product copy | 学习者和管理员看到适合自己的文案 |
| renderEmptyState | ui/common.js | title、reason、action | HTML/view | 无记录、无课程、无目录均有去向 |
| renderErrorState | ui/common.js | error code、context | HTML/view | 错误可理解并可恢复 |
| showToast | ui/common.js | message、severity | transient feedback | 保存/提交/上传失败不静默 |
| validateState | data/validation | state | errors/warnings | fixture 不含孤儿 Quiz、空 release 或坏关系 |
| validatePublishedRelease | release.js | release | blockers/warnings | 发布前阻断缺失内容、错误外键和版本混用 |

## 6. 页面和状态流程

### 6.1 路由表

| 页面 | 逻辑路由 | 数据输入 | 主要动作 |
| --- | --- | --- | --- |
| 学习首页 | #/home | learner、published courses、recent learning | 继续学习、进入内容库 |
| 内容库 | #/library | published courses、domain filters、current course | 筛选、选择课程、进入小节 |
| 阅读器 | #/read/:courseId/:sectionId | release context、outline、section、content blocks | 返回、切换小节、进入理解检查/测验 |
| 章节测验 | #/quiz/:courseId/:sectionId/:quizId | same release context、quiz、attempt state | 作答、查看反馈、下一题、回看 |
| 内容管理 | #/admin | source、jobs、published releases | 上传、查看任务、打开审核 |
| 审核详情 | #/admin/review/:jobId | job、generated artifacts、review state | 审核、退回、批准、发布 |

### 6.2 学习者主流程

~~~text
#/home
  ├─ 有最近记录 → 读取准确 courseId / sectionId / releaseId
  │                → #/read/:courseId/:sectionId
  └─ 无最近记录 → #/library

#/library
  → 选择已发布课程
  → 当前课程目录重建
  → 选择可学习小节
  → #/read/:courseId/:sectionId

#/read
  → 读取同一 release context
  → 显示正文和当前目录
  → 保存打开位置
  → 理解检查 / 章节测验

#/quiz
  → 读取同一 section、quiz、release
  → 提交选择题或查看自我判断参考
  → 保存 QuizAttempt
  → 下一题 / 回看 / 下一学习单元 / 回到学习路径
~~~

页面流程验收：

- 课程切换会同步替换标题、领域、章节和小节；
- 阅读器和测验不会读取另一个课程或另一个 release 的数据；
- 最近学习动作不会回到泛化首页；
- 最后一节完成后有明确出口；
- 失效 course、chapter、section、quiz 都有返回动作。

### 6.3 管理员主流程

~~~text
#/admin
  → 选择 PDF
  → 文件校验
     ├─ 失败 → failed job + 原因 + 重新提交
     └─ 成功 → processing job
                  → 处理阶段展示
                  → review required
                  → #/admin/review/:jobId

#/admin/review
  → 查看来源、章节、正文、Quiz、缺失产物、版本
  → 填写审核说明
     ├─ 退回 → review/failed state，不进入学习者列表
     └─ 批准 → approved
                  → 创建/确认发布版本
                  → 发布
                  → published course 可进入内容库
                  → 归档旧版本时保留历史数据
~~~

页面流程验收：

- 上传失败不会清空已填写的必要信息；
- 任务状态、阶段、错误和 missing artifacts 一致；
- 待审核、处理中和失败内容不进入学习者内容库；
- 发布必须指向明确 release；
- 归档不删除历史进度；
- 新版本不静默替换当前阅读上下文。

### 6.4 异常流程

| 异常 | 处理模块 | 页面动作 | 验收 |
| --- | --- | --- | --- |
| 没有最近记录 | learning/home | 空状态 → 内容库 | 无虚构记录 |
| 没有已发布课程 | content/library | 空状态 → 管理入口或返回 | 不显示半成品 |
| 目录为空 | content/reader | 目录暂未准备好 → 返回 | 不生成不可点击树 |
| section 无效 | release/reader | 内容不可用 → 内容库 | 不显示空正文 |
| PDF 不支持/损坏/超限 | jobs/admin | failed + 原因 + 重新提交 | 旧 release 不受影响 |
| 重复上传 | jobs | 重复提示 + 查看旧任务/创建新草稿 | 不覆盖旧版本 |
| 部分处理失败 | jobs/review | missing artifacts + 重试/退回 | 学习者只读完整发布版本 |
| 正文区块缺失 | reader | 展示其他正文 + 返回/理解检查 | 不实时生成占位 |
| Quiz 提交失败 | quiz/learning | 保留答案 + 重试 | 不错误标记完成 |
| 进度保存失败 | learning/store | 保留页面 + 未保存提示 | 不伪装成功 |
| release 发生变化 | release/reader | 保持当前上下文 + 新版本提示 | 不中途换文 |
| 生成服务不可用 | jobs | 管理员暂停/失败 | 学习者仍可读已发布内容 |
| 窄屏不足 | UI | 纵向布局 | 375px 无横向溢出 |

## 7. 开发顺序与逐步验收

### Phase 0：锁定契约和基线

**目的**：在修改代码前冻结主 PRD 的数据、状态和范围，避免实现过程中自由发挥。

**涉及文件**：

- 只读：docs/learning-platform-v1/01-prd.md、02-research.md；
- 修改：tests/learning-platform-contract.mjs；
- 新增：tests/learning-platform-data.mjs；
- 必要时补充：tests/fixtures/；
- 不修改：05-content-pipeline-prd.md。

**需要确认的契约**：

- 三项一级导航；
- Course → Chapter → Section 层级；
- CourseRelease 和学习者可见条件；
- section.id 与 quiz.sectionId 外键；
- unit number 只展示；
- 四类选择题和无选项自我判断语义；
- 任务、审核、发布和归档状态；
- EX-01 至 EX-13 的恢复动作。

**验收方式**：

1. 数据结构检查发现任何孤儿 Quiz、孤儿 section、重复 ID 或无效 release 时失败；
2. 静态契约检查确认没有新增 Chat、Knowledge Graph、游戏化或实时学习生成入口；
3. 形成一张 FR/NFR/EX 到 Phase 和测试文件的映射表；
4. 在没有确认项的地方记录 blocker，不用默认值掩盖。

**完成条件**：契约文件和 fixture 可以被测试读取；范围外功能没有出现在计划文件或新增数据中。

### Phase 1：应用外壳、路由和模块边界

**目的**：让页面入口、路由和模块责任清晰，保留当前原生模块和静态部署能力。

**文件**：

- 新增：app/router.js；
- 新增：app/ui/common.js、app/ui/status.js；
- 修改：app/index.html、app/app.js、app/styles.css；
- 修改：tests/learning-platform-contract.mjs、tests/learning-platform-acceptance.mjs。

**核心函数**：

- parseRoute；
- navigate；
- renderRoute；
- getReturnRoute；
- escapeHtml；
- statusLabel；
- renderEmptyState；
- renderErrorState；
- showToast。

**开发顺序**：

1. 先定义 route object 和非法路由行为；
2. 再把主导航和页面挂载从 app.js 中固定下来；
3. 再统一空状态、错误状态、toast 和状态文案；
4. 最后保持现有页面在 route 切换后仍可进入。

**验收方式**：

- 直接打开首页、内容库、阅读器、测验、内容管理和审核地址都能得到确定页面；
- 当前导航选中态与页面内容同步；
- 非法 course、section、quiz 路径进入可恢复错误页；
- 内部状态不直接暴露给学习者；
- 375px 下主导航和主要动作没有横向溢出；
- 控制台无未处理异常。

**完成条件**：路由和通用 UI 通过静态检查和浏览器入口检查；不新增导航项。

### Phase 2：内容读取模型与课程目录

**目的**：建立单一课程上下文，确保内容库、目录、阅读器和测验读取同一套内容规则。

**文件**：

- 新增：app/domain/content.js、app/domain/release.js；
- 修改：app/data.js、app/store.js；
- 修改：app/screens/library.js；
- 修改：app/app.js；
- 修改：tests/learning-platform-data.mjs、tests/learning-platform-acceptance.mjs。

**核心函数**：

- getCourses；
- getPublishedCourses；
- findCourse；
- findChapter；
- findSection；
- getLearningUnits；
- resolveReleaseContext；
- isLearnerVisible；
- getCurrentCourseOutline。

**开发顺序**：

1. 先验证 Course/Chapter/Section/Quiz/Release 的 ID 和关系；
2. 再把 published 过滤放在读取模型，而不是页面临时过滤；
3. 再实现 unit number 计算；
4. 最后接入内容库课程选择和目录切换。

**验收方式**：

- HTTP、概率、设计理论切换时标题、领域、章节和小节全部同步改变；
- CISA 仍为 16 章、70 个可学习单元；
- Pi Agent 仍为 33 章、73 个可学习单元；
- 草稿、处理中、待审核、失败和归档内容不会进入学习者课程列表；
- unit number 在课程内跨章节连续；
- 重排课程目录不会改变 section.id 或 Quiz 关系；
- 目录为空时显示明确状态和返回动作。

**完成条件**：数据层和目录层通过纯数据检查与浏览器课程切换检查。

### Phase 3：学习首页、最近学习和内容库体验

**目的**：完成学习者发现内容和准确继续学习的入口。

**文件**：

- 新增/修改：app/screens/home.js；
- 修改：app/screens/library.js、app/domain/learning.js、app/styles.css；
- 修改：app/store.js、app/app.js；
- 修改：tests/learning-platform-acceptance.mjs。

**核心函数**：

- getRecentLearning；
- getCourseProgress；
- renderHome；
- renderLibrary；
- renderCourseCard；
- renderCourseOutline；
- getPrimaryLearningAction。

**开发顺序**：

1. 先实现无记录和无已发布课程的空状态；
2. 再从真实进度生成最近学习 view model；
3. 再实现课程筛选和当前课程选中态；
4. 最后接入继续学习动作。

**验收方式**：

- 首页默认显示真实的 3–5 条最近记录，不生成虚假数据；
- 最近记录显示内容、状态、进度条和一个主要动作；
- 主要动作回到准确课程和小节；
- 首页不出现今日重点、AI 推荐、连续天数、徽章和排行榜；
- 内容库只显示已发布课程；
- 筛选后当前课程和目录上下文仍一致；
- 无课程和无记录均有可用去向。

**完成条件**：SC-01、SC-02、SC-03、FR-02、FR-03 和 EX-01、EX-02 通过。

### Phase 4：阅读器、正文区块和测验

**目的**：形成“阅读 → 理解 → 测验 → 反馈 → 继续”的主学习闭环。

**文件**：

- 新增/修改：app/screens/reader.js、app/screens/quiz.js；
- 新增/修改：app/domain/learning.js；
- 修改：app/data.js、app/styles.css、app/app.js；
- 修改：tests/learning-platform-data.mjs、tests/learning-platform-acceptance.mjs；
- 必要时补充：tests/fixtures/。

**核心函数**：

- renderReader；
- renderContentBlock；
- renderUnderstandingEntry；
- renderQuiz；
- isReflectionQuestion；
- submitQuizAnswer；
- getQuizFeedback；
- getNextLearningUnit；
- saveSectionProgress；
- recordQuizAttempt。

**开发顺序**：

1. 先实现 section 和 content block 的可读渲染；
2. 再接入目录内小节切换和当前 unit label；
3. 再实现单选、多选、判断和场景题；
4. 再实现无选项自我判断；
5. 最后连接反馈、回看、下一小节和保存失败状态。

**验收方式**：

- 阅读器显示当前课程目录、章节、小节和正文；
- 定义、例子、要点和误区直接可读；
- 阅读器没有聊天栏、AI 标签、概念侧栏或实时生成按钮；
- 正文区块缺失时不显示 AI 占位，也不发起实时生成；
- 未选择答案时普通题型不能提交，并显示非惩罚提示；
- 自我判断题无需选择答案，查看参考判断即可进入反馈；
- 提交后只展示当前题目相关的解释；
- 题目只读取当前 section 和 release 的内容；
- 完成当前题目后有下一题、回看、下一学习单元或返回学习路径的出口。

**完成条件**：SC-04、SC-05、FR-05、FR-06、FR-07、EX-04、EX-08、EX-09、EX-10、EX-12 通过。

### Phase 5：学习进度、答题记录和版本上下文

**目的**：让最近学习、阅读位置、答题记录和 release 一致性成为可验证的数据行为。

**文件**：

- 修改：app/domain/learning.js、app/domain/release.js、app/store.js；
- 修改：app/screens/home.js、reader.js、quiz.js；
- 修改：tests/learning-platform-data.mjs、tests/learning-platform-acceptance.mjs；
- 修改：docs/learning-platform-v1/04-implement.md。

**核心函数**：

- openSection；
- saveSectionProgress；
- getCourseProgress；
- recordQuizAttempt；
- resolveReleaseContext；
- getRecentLearning；
- isReleaseVisible；
- handlePersistenceFailure。

**开发顺序**：

1. 先保证每次读取带 courseId、sectionId、releaseId 和 releaseVersion；
2. 再保存小节打开位置和完成状态；
3. 再保存 QuizAttempt；
4. 再模拟 localStorage 保存失败；
5. 最后验证新版本、归档和历史进度。

**验收方式**：

- 刷新后最近学习、阅读位置和进度仍可恢复；
- 保存失败时当前正文和答案保留，并明确提示未保存；
- 答题记录绑定当前 learner、section、quiz 和 release；
- 新发布版本不会中途静默替换当前阅读内容；
- 归档后历史记录保留，但课程不再进入新的学习路径；
- 不存在或已归档的位置显示不可用状态；
- 学习流程不触发实时模型或内容生成请求。

**完成条件**：FR-08、FR-11、NFR-02、NFR-03、EX-09、EX-10、EX-11、EX-12 通过。

### Phase 6：内容源上传和处理任务

**目的**：实现主 PRD 要求的管理员内容入口和可观察的演示任务边界，不在本阶段接入真实 PDF/OCR/模型服务。

**文件**：

- 新增/修改：app/domain/jobs.js；
- 新增/修改：app/screens/admin.js；
- 修改：app/store.js、app/app.js、app/styles.css；
- 修改：tests/learning-platform-contract.mjs、tests/learning-platform-acceptance.mjs；
- 使用/补充：tests/fixtures/。

**核心函数**：

- validatePdfFile；
- createProcessingJob；
- updateJobStatus；
- getJobMissingArtifacts；
- getJobRecoveryAction；
- renderAdmin；
- renderJobRow；
- renderJobDetails。

**开发顺序**：

1. 先校验 PDF 文件类型、文件头、大小和重复任务；
2. 再创建可追踪 ProcessingJob；
3. 再展示待处理、处理中、待审核、失败和归档状态；
4. 再展示阶段、进度、错误和缺失产物；
5. 最后连接确定性本地适配器，确保页面不依赖实时模型。

**验收方式**：

- 有效 PDF 从待处理进入处理中和待审核；
- 非 PDF、损坏 PDF、超限 PDF 有明确失败任务；
- 重复上传不覆盖已有任务或已发布版本；
- 任务显示来源文件、当前阶段、版本、更新时间和缺失产物；
- 部分失败时管理员知道失败阶段和下一步动作；
- 关闭生成能力后，已有 published course 仍可阅读和测验；
- 学习者内容库不出现 processing、review、failed 任务。

**完成条件**：FR-09、EX-05、EX-06、EX-07、EX-12 和 NFR-06 的本地边界通过。

### Phase 7：审核、发布、归档和学习者可见边界

**目的**：把管理员处理结果和学习者课程库之间的边界固化为 release 规则。

**文件**：

- 新增/修改：app/screens/review.js；
- 修改：app/domain/release.js、app/domain/jobs.js、app/screens/admin.js；
- 修改：app/store.js、app/app.js、app/styles.css；
- 修改：tests/learning-platform-data.mjs、tests/learning-platform-acceptance.mjs；
- 修改：docs/learning-platform-v1/04-implement.md。

**核心函数**：

- getReviewModel；
- canApprove；
- approveJob；
- rejectJob；
- canPublish；
- publishRelease；
- archiveRelease；
- isLearnerVisible；
- getPublishedCourses。

**开发顺序**：

1. 先展示待审核课程的章节、正文、Quiz、来源、缺失项和版本；
2. 再保存审核说明和决定；
3. 再阻止未批准或有阻断问题的内容进入发布；
4. 再创建明确的 ContentRelease；
5. 再让学习者读取 published release；
6. 最后验证归档、历史记录和新版本差异边界。

**验收方式**：

- 管理员可以打开审核详情；
- 可以批准、退回并留下审核说明；
- 未批准内容不能进入内容库；
- 发布指向明确 release，学习者看到完整课程结构；
- 新版本不覆盖旧版本；
- 归档后课程从学习者列表和新目录消失；
- 历史进度仍保留 release 关联；
- release、课程、目录、阅读器、Quiz 使用同一版本上下文。

**完成条件**：FR-10、FR-11、NFR-05、EX-04、EX-06、EX-07、EX-11 通过。

### Phase 8：质量、响应式、可访问性和证据闭环

**目的**：完成全部主 PRD 验收，不用“页面能打开”代替真实证据。

**文件**：

- 修改：app/styles.css、app/index.html、app/ui/common.js、app/ui/status.js；
- 修改：tests/learning-platform-contract.mjs；
- 修改：tests/learning-platform-data.mjs；
- 修改：tests/learning-platform-acceptance.mjs；
- 必要时新增：tests/fixtures/keyboard/、tests/fixtures/version/；
- 更新：docs/learning-platform-v1/04-implement.md。

**验收顺序**：

1. 运行数据契约和关系检查；
2. 运行静态功能契约检查；
3. 验证首页、内容库、阅读器、测验、管理和审核主流程；
4. 验证所有 EX-01 至 EX-13；
5. 验证 375px、平板和桌面视口；
6. 验证键盘焦点、原生控件、Enter 操作和返回路径；
7. 检查控制台错误、未处理 Promise 和外部网络/模型调用；
8. 将每个 FR、NFR、EX 的结果和证据写入 04-implement.md。

**验收方式**：

- FR-01 至 FR-12 全部有浏览器或数据层证据；
- NFR-01 至 NFR-06 全部有对应检查；
- EX-01 至 EX-13 全部通过或记录真实阻塞；
- 375px 主流程无横向溢出；
- 关键页面无未处理控制台错误；
- 学习者流程无实时生成依赖；
- 不能把静态 fixture 检查写成 GUI 已验证。

**完成条件**：04-implement.md 记录通过项、证据、未覆盖项和阻塞原因，且没有隐藏的“实现中”状态。

### Phase 9：生产适配器（条件阶段，不在当前原型实现）

**目的**：只在 Research 待确认项关闭后，把本地存储和确定性内容服务替换成已批准的生产适配器。

**启动条件**：

- 已确认生产部署目标；
- 已确认账号、权限和角色；
- 已确认远程关系数据库；
- 已确认对象存储和 PDF 访问策略；
- 已确认 PDF/OCR 方案；
- 已确认模型供应商、预算、数据区域和保留政策；
- 已确认任务重试、取消、死信和审计要求。

**候选文件，仅在启动条件满足后创建**：

- app/adapters/storage.js：统一读取/写入 Course、Progress、Attempt、Job 和 Release；
- app/adapters/content-service.js：统一上传、任务状态、审核和发布 API；
- app/adapters/source-storage.js：原始 PDF、页面和大型产物的对象存储边界；
- tests/integration/learning-platform-api.mjs：跨浏览器和发布读取验证；
- tests/fixtures/golden/pi-agent/；
- tests/fixtures/golden/cisa/。

**不在本阶段直接确定**：

- D1、Postgres 或其他数据库的最终选择；
- R2 或其他对象存储的最终选择；
- OCR/解析器供应商；
- 模型供应商和提示词版本；
- 多用户协作编辑；
- 真实生产 Workflows/Queues 配置。

**验收方式**：

- 刷新和多浏览器读取一致；
- 学习者 API 只返回 active published release；
- 发布、归档和回滚不破坏历史数据；
- 上传和处理失败可恢复；
- 原始来源、生成产物、审核和发布可追溯；
- 生产服务不可用时，学习者已有 published course 仍能按产品规则处理，而不是显示空白或临时生成。

**完成条件**：所有 Research 待确认项有决策记录；若仍有 blocker，Phase 9 不得开始。

## 8. 验收映射矩阵

### 8.1 功能需求映射

| PRD 需求 | 主阶段 | 主要文件/函数 | 验收证据 |
| --- | --- | --- | --- |
| FR-01 一级导航 | Phase 1 | router.js、index.html、renderRoute | 页面入口、选中态和返回路径 |
| FR-02 学习首页 | Phase 3 | home.js、learning.js、getRecentLearning | 3–5 条真实记录、空状态、继续动作 |
| FR-03 内容库 | Phase 2–3 | content.js、library.js、getPublishedCourses | 发布过滤、领域筛选、空状态 |
| FR-04 当前课程目录 | Phase 2–3 | content.js、library.js、getCurrentCourseOutline | 三门课程切换和目录隔离 |
| FR-05 阅读器 | Phase 4 | reader.js、content.js、resolveReleaseContext | 正文、目录、失效小节和返回 |
| FR-06 正文整理/理解 | Phase 4 | reader.js、renderContentBlock | 定义、例子、要点、误区直接呈现 |
| FR-07 章节测验 | Phase 4–5 | quiz.js、learning.js、submitQuizAnswer | 四类题型、自我判断、反馈和下一步 |
| FR-08 学习进度 | Phase 3–5 | learning.js、store.js | 最近学习、位置、答题和保存失败 |
| FR-09 上传/预处理队列 | Phase 6 | jobs.js、admin.js | PDF 校验、状态、失败、重复和可追踪 |
| FR-10 审核/发布 | Phase 7 | review.js、release.js | 批准、退回、发布和审核说明 |
| FR-11 版本一致性 | Phase 2、5、7 | release.js、content.js、learning.js | release context、归档、历史进度 |
| FR-12 连续编号 | Phase 2 | getLearningUnits、content.js | 课程内连续、section.id 不变 |

### 8.2 非功能需求映射

| PRD 需求 | 主阶段 | 验收 |
| --- | --- | --- |
| NFR-01 视觉与交互 | Phase 1、3、4、8 | 视觉基线检查，禁止新增统计/AI/图谱 UI |
| NFR-02 学习连续性 | Phase 5、7、8 | 无实时模型依赖，发布内容可稳定读取 |
| NFR-03 成本与缓存 | Phase 5、6、9 | 学习动作无生成，内容可复用，生产调用有适配边界 |
| NFR-04 响应式/可访问性 | Phase 1、4、8 | 375px、桌面、键盘和焦点验证 |
| NFR-05 可追溯/安全 | Phase 2、6、7、9 | source/release/review/权限字段可追溯 |
| NFR-06 错误/恢复 | Phase 1、5、6、7、8 | EX-01 至 EX-13 全部验证 |

### 8.3 异常映射

| 异常 | 主要阶段 | 必须证明的行为 |
| --- | --- | --- |
| EX-01、EX-02 | Phase 3 | 空状态不虚构数据，有可用入口 |
| EX-03、EX-04、EX-08 | Phase 2、4、7 | 目录/小节/正文缺失可见且可返回 |
| EX-05、EX-06、EX-07 | Phase 6、7 | 上传失败、重复、部分失败不影响旧发布版本 |
| EX-09、EX-10 | Phase 5 | 答案/正文保留，失败不伪装成功 |
| EX-11、EX-12 | Phase 5、7、9 | 版本不静默替换，模型不可用不影响已发布学习 |
| EX-13 | Phase 8 | 375px 下主流程可操作且无横向溢出 |

## 9. 开发依赖与阻塞条件

### 9.1 可以先做的部分

不依赖外部供应商即可继续：

- data contract 和 fixture；
- 路由和页面模块拆分；
- 课程/章节/小节/Quiz 查询；
- 最近学习、进度和答题数据规则；
- 阅读器和测验；
- 本地确定性任务状态；
- 审核和发布 UI；
- 错误、响应式、键盘和静态/浏览器验收。

### 9.2 必须先确认的部分

以下事项如果未确认，只能保留 adapter boundary，不能进入真实接入：

- 单用户还是多角色/多用户；
- 生产部署目标；
- 远程数据库和对象存储；
- PDF/OCR 供应商；
- 模型供应商、预算、隐私和数据保留；
- 任务队列、重试、取消和死信；
- 发布审批人和回滚权限；
- 内容源授权和删除规则。

### 9.3 依赖顺序

~~~text
范围/数据契约
  → 本地读取模型
  → 学习者页面
  → 学习记录和版本
  → 管理任务状态
  → 审核与发布
  → 分层验收
  → 生产适配器（待确认后）
~~~

不能跳过数据/版本契约直接接入模型或上传服务；不能跳过审核和发布边界让学习者读取生成中数据。

## 10. 变更控制

### 10.1 允许的实现内调整

- 在不改变用户行为和数据关系的前提下拆分 app.js；
- 为提高可测试性增加 domain 函数；
- 为了响应式、焦点和错误状态调整 CSS；
- 为了 fixture 验收补充最小测试数据；
- 为了替换 localStorage 增加 adapter boundary，但不自行接入未确认供应商。

### 10.2 需要回到 PRD/Research 的变化

以下变化不能在实施中自行加入：

- 新增聊天 AI、知识图谱、游戏化或全局搜索；
- 新增题型、课程层级或内容区块类型；
- 改变自我判断题的无选项语义；
- 改变 release 不可变和学习者只读规则；
- 把普通学习者上传变成自动生成；
- 引入多租户、支付、社交或协作编辑；
- 将本地演示能力描述为真实解析/OCR/模型服务；
- 因框架偏好重写整个前端。

如确实需要上述变化，必须先更新 01-prd.md，再重新执行 Research 和 Plan。

## 11. Plan 完成定义

本计划通过评审的条件：

1. 每个 PRD 功能需求都有明确主阶段、文件、函数和验收方式；
2. 每个非功能需求和异常场景都有验证阶段；
3. 文件变更表明确新增、修改和不应修改的文件；
4. 数据结构明确实体、稳定 ID、版本和关系边界；
5. 页面流程覆盖学习者、管理员、审核、发布和错误恢复；
6. 开发顺序没有跳过契约、版本或审核边界；
7. Research 中的部署、数据库、PDF/OCR、模型和权限待确认项没有被擅自定案；
8. 计划没有新增主 PRD 范围外功能；
9. 实现完成后必须在 docs/learning-platform-v1/04-implement.md 记录实际证据，而不是直接修改本计划为“完成”；
10. 当前文档本身不产生代码、配置或外部服务变更。
