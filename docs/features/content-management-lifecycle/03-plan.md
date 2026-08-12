# 内容管理页：课程生成与发布生命周期 Plan

## 1. 文档信息

| 项目 | 内容 |
| --- | --- |
| Feature | `content-management-lifecycle` |
| 文档状态 | Draft · 实现计划，尚未进入实现 |
| 上游 PRD | [01-prd.md](./01-prd.md) |
| 上游 Research | [02-research.md](./02-research.md) |
| 计划目标 | 将内容管理页从“处理队列”改为低频课程生命周期工作台 |

本文只描述模块、文件、函数、数据结构、页面流程、开发顺序和验收方式，不包含实现代码。

## 2. 实现边界

### 2.1 本次必须实现

1. 用“课程来源记录 + 当前课程版本”替代“处理队列”页面结构。
2. 保留并明确课程生命周期：导入/生成、预览/调整、审批、发布、内容库使用。
3. 用显式状态和能力矩阵控制按钮及页面动作。
4. 明确区分无来源、处理中暂无产物、失败和生成无有效内容。
5. 失败重试产生新生成尝试，不覆盖失败记录或已发布版本。
6. 草稿预览和调整与已发布版本隔离。
7. 继承内容库的冷灰纸面、深墨文字、单一蓝色、细规则线、编号化元信息和内容优先视觉语言。
8. 保持桌面双栏和移动端自然单列布局。

### 2.2 明确不实现

- 不增加处理队列、队列排名、等待数量、实时监控指标或并发编排。
- 不接入新的 PDF 解析服务、大模型、向量数据库、WebSocket、事件流或消息队列。
- 不增加学习者端功能，不修改内容库、阅读器、测验和全局搜索的业务流程。
- 不增加标签筛选、统计仪表盘、排行榜、通知中心、多人协作或复杂权限系统。
- 不直接编辑或覆盖学习者正在使用的已发布课程。
- 不把无有效内容标记为成功，也不生成可发布的空课程。

### 2.3 计划默认假设与阻塞项

Research 中仍有若干待确认事项。为了形成可执行计划，本计划暂按以下最小安全边界拆分；若产品确认不同，需要先更新本文件再实现：

| 事项 | 本计划默认值 | 若不确认的影响 |
| --- | --- | --- |
| 调整范围 | `review` 状态支持课程标题、简介、章节/学习单元结构，以及已生成正文和理解检查内容的必要修正 | 无法确定草稿编辑器的字段和验收范围 |
| 并行生成 | 允许来源记录存在多个状态，但页面不表达队列；每次导入创建独立生成尝试 | 若限制单任务，需要补充上传入口的阻断规则 |
| 失败恢复 | 保留失败记录，重新导入创建新尝试；本次不实现自动重放原始 PDF | 若要同源自动重生成，需要额外的源文件存储合同 |
| 有效内容门槛 | 至少一个可阅读章节/学习单元、一个非空正文块；理解检查缺失时必须显示缺失并阻断批准 | 需要改变 `review` 进入门槛和测试夹具 |
| 预览方式 | 复用课程/章节/学习单元语义，管理端以结构化预览和调整视图呈现；不直接复用学习者操作流程 | 若要求完全复用阅读器，需要另行设计管理操作入口 |

上述默认值不增加 PRD 外功能，只是把 PRD 已要求的“预览和调整”落实为最小可验收边界。

## 3. 模块拆分

### M01：生命周期状态与能力矩阵

负责把来源记录状态转换为页面可执行能力，避免按钮各自判断。

覆盖状态：`empty`、`processing`、`failed`、`review`、`approved`、`published`、`archived`。

核心职责：

- 判定状态文案和当前阶段。
- 判定是否可以预览、调整、批准、发布、打开内容库或重新导入。
- 判定 `processing` 但暂无产物、`failed` 和 `no-effective-content` 的显示语义。
- 阻断非法状态转换。

### M02：课程来源记录与生成尝试

负责将现有底层 `jobs` 记录转换为以来源为中心的记录，不再将数组直接当作队列渲染。

核心职责：

- 创建一次 PDF 生成尝试。
- 保存来源文件名、阶段、进度、错误、产物摘要和时间。
- 失败重试创建新尝试并关联原来源。
- 选取默认当前来源，按更新时间保持稳定排序。

### M03：课程草稿与发布版本隔离

负责生成结果的草稿存储、草稿调整、批准快照和发布版本。

核心职责：

- 将有效生成产物保存为未发布课程草稿。
- 只允许 `review` 草稿调整。
- 保存调整后仍保持 `review`。
- 批准绑定当前草稿版本。
- 发布生成不可变发布版本。
- 保证草稿、失败尝试和发布版本互不覆盖。

### M04：内容管理页面视图模型与渲染

负责内容管理页的两栏结构和不同生命周期状态的页面表达。

核心职责：

- 左侧“课程来源”列表。
- 右侧“当前课程”详情。
- 生成入口。
- 生命周期阶段和唯一主动作。
- 预览、调整、审核说明、缺失项和发布信息。
- 无来源、处理中、失败和无有效内容的明确状态视图。

### M05：上传、状态恢复与页面动作

负责将浏览器事件连接到生命周期域，不改变学习者端流程。

核心职责：

- PDF 选择和已有校验复用。
- 创建生成尝试并持久化。
- 从已持久化状态恢复页面。
- 处理完成后按有效内容门槛进入 `review` 或 `failed`。
- 将审核、发布、归档和内容库入口连接到现有路由。

### M06：视觉、响应式与可访问性

负责只针对内容管理页的样式调整。

核心职责：

- 清除队列式卡片和统计仪表盘表达。
- 复用内容库设计令牌。
- 维持细规则线、留白、编号和 Mono 元信息。
- 桌面双栏、移动端单列。
- 状态和操作的键盘访问、文本说明和焦点可见性。

### M07：契约、行为与浏览器验收

负责验证状态、版本隔离、页面文案和视觉关系。

核心职责：

- 领域纯函数测试。
- 页面结构契约测试。
- 生命周期行为验收。
- 真实浏览器中的桌面/移动端视觉检查。

## 4. 文件变更清单

### 4.1 新增文件

| 文件 | 作用 |
| --- | --- |
| `app/domain/content-management.js` | 生命周期能力、空/失败状态分类、来源记录视图模型、有效内容门槛 |
| `app/domain/course-draft.js` | 草稿快照、草稿调整、草稿完整性和发布前版本绑定 |
| `tests/content-management-lifecycle-contract.mjs` | 页面结构、状态文案、按钮边界和设计基线契约 |
| `tests/content-management-lifecycle-acceptance.mjs` | 上传、状态转移、失败恢复、草稿隔离和发布可见性验收 |
| `docs/features/content-management-lifecycle/04-implement.md` | 实现完成后记录阶段完成、检查结果和未完成项；本阶段不创建内容 |

### 4.2 修改文件

| 文件 | 修改范围 |
| --- | --- |
| `app/screens/admin.js` | 从队列渲染改为课程来源列表 + 当前课程详情；按视图模型渲染各状态和主动作 |
| `app/screens/review.js` | 将现有审核摘要扩展为结构化课程预览、草稿调整、缺失项和审核操作 |
| `app/domain/jobs.js` | 补齐来源/尝试字段、错误类别、无有效内容判定所需的产物摘要和新尝试语义；保留已有 PDF 校验 |
| `app/domain/release.js` | 复用并收紧审批/发布门禁，确保批准对象与发布对象是同一草稿版本 |
| `app/app.js` | 连接上传、生成完成、失败恢复、草稿保存、审核、发布和内容库跳转；移除页面对临时队列语义的依赖 |
| `app/store.js` | 持久化草稿/尝试的最小字段，补充 schema 迁移和旧状态兼容；学习者查询不读取未发布草稿 |
| `app/ui/status.js` | 增加管理端阶段文案、错误类别文案和能力显示所需的稳定标签 |
| `app/styles.css` | 内容管理页布局、状态、预览调整区域、失败/空状态、响应式和可访问焦点样式 |

### 4.3 明确不修改文件

以下文件不属于本功能范围，除非验收发现直接阻断生命周期可见性，否则不修改：

- `app/screens/library.js`
- `app/screens/home.js`
- `app/screens/reader.js`
- `app/screens/quiz.js`
- `app/domain/search.js`
- `app/router.js`：沿用现有 `/admin` 和 `/admin/review/:jobId` 路由，不新增页面路由
- `app/index.html`：沿用现有站点标题、Logo 和资源加载
- `app/data.js`：不新增示例课程；状态测试使用测试夹具

本功能不新增 npm 依赖。

## 5. 核心数据结构

### 5.1 课程来源记录

页面层使用 PRD 定义的 `CourseSourceRecord`。已有 `job` 可以作为底层来源/尝试记录，但渲染前必须经过转换，不能直接暴露队列语义。

```text
CourseSourceRecord {
  id: string
  sourceId: string
  sourceTitle: string
  fileName: string
  status: processing | failed | review | approved | published | archived
  stage: string
  progress: number | null
  error: string | null
  errorStage: string | null
  errorCode: invalid-file | read-failed | generation-failed | no-effective-content | duplicate | null
  draftId: string | null
  courseId: string | null
  releaseId: string | null
  releaseVersion: string | null
  artifactSummary: {
    chapters: number
    learningUnits: number
    contentBlocks: number
    quizzes: number
    missing: string[]
  }
  createdAt: string
  updatedAt: string
  reviewedAt: string | null
  publishedAt: string | null
}
```

`empty` 不作为来源记录持久化状态；没有记录时由页面视图模型推导 `no-source`。

### 5.2 生成尝试

失败重试需要独立尝试标识。它不是新的用户功能，而是实现 PRD 中“失败不覆盖原记录”的最小数据结构。

```text
GenerationAttempt {
  id: string
  sourceId: string
  previousAttemptId: string | null
  fileName: string
  status: processing | failed | review | approved | published | archived
  stage: string
  progress: number | null
  errorCode: string | null
  errorMessage: string | null
  draftId: string | null
  releaseId: string | null
  updatedAt: string
}
```

页面来源列表可以按 `sourceId` 聚合尝试，当前详情展示该来源的最新尝试；失败记录仍可在详情中追溯。

### 5.3 课程草稿

```text
CourseDraft {
  id: string
  sourceId: string
  attemptId: string
  revision: number
  status: review | approved
  title: string
  description: string
  chapters: Chapter[]
  artifactSummary: ArtifactSummary
  sourceRefs: SourceRef[]
  reviewNote: string
  createdAt: string
  updatedAt: string
  approvedAt: string | null
}
```

草稿仅供管理端预览和调整，不进入 `getPublishedCourses`、阅读器、测验或学习者搜索。

### 5.4 发布版本

沿用已有课程发布结构和 `releaseId/releaseVersion`：

```text
ContentRelease {
  courseId: string
  releaseId: string
  releaseVersion: string
  status: published | archived
  sourceId: string
  draftId: string
  publishedAt: string
  publisher: string
}
```

发布必须引用被批准的 `draftId` 和对应 `revision`，不能只根据 `courseId` 判断。

### 5.5 页面视图模型

```text
ContentManagementViewModel {
  sourceRecords: CourseSourceRecord[]
  selectedSourceId: string | null
  currentSource: CourseSourceRecord | null
  currentDraft: CourseDraft | null
  currentRelease: ContentRelease | null
  emptyState: no-source | processing-without-artifact | failed | no-effective-content | none
  capabilities: {
    canPreview: boolean
    canAdjust: boolean
    canApprove: boolean
    canPublish: boolean
    canOpenLibrary: boolean
    canRetry: boolean
  }
}
```

## 6. 核心函数规划

### 6.1 `app/domain/content-management.js`

| 函数 | 责任 | 纯函数要求 |
| --- | --- | --- |
| `getCourseSourceRecords(state)` | 将持久化来源/尝试按来源聚合并按更新时间排序 | 不修改 state |
| `buildContentManagementViewModel(state, selectedSourceId)` | 构建页面所需的来源、当前草稿、发布版本和能力矩阵 | 不产生副作用 |
| `getLifecycleCapabilities(record, draft, release)` | 根据状态和完整性门槛计算按钮能力 | 不依赖 DOM |
| `classifyContentState(record)` | 区分 `no-source`、`processing-without-artifact`、`failed`、`no-effective-content` | 结果可测试 |
| `validateEffectiveContent(artifactOrDraft)` | 检查章节/学习单元、非空正文和理解检查缺失 | 返回阻断项，不抛出页面错误 |
| `getPrimaryAction(viewModel)` | 返回当前唯一主动作及其文案 | 不重复状态判断 |
| `createRetryAttempt(state, sourceId, fileMetadata)` | 保留旧失败记录并创建新尝试 | 返回新 state，不覆盖旧记录 |

### 6.2 `app/domain/course-draft.js`

| 函数 | 责任 | 关键规则 |
| --- | --- | --- |
| `createCourseDraft(attempt, generatedArtifacts)` | 从有效产物创建 `review` 草稿 | 无有效内容不得创建可审核草稿 |
| `updateCourseDraft(draft, patch)` | 保存标题、简介、章节/学习单元、正文和理解检查调整 | 返回新对象，revision 递增 |
| `validateCourseDraft(draft)` | 检查结构、正文、题目和来源引用 | 返回 `allowed/blockers` |
| `approveCourseDraft(draft, reviewNote)` | 将当前 revision 标记为 `approved` | 只接受完整的 `review` 草稿 |
| `reopenDraftAfterEdit(draft, patch)` | 已批准版本发生调整时创建新的 `review` 草稿 | 不修改已批准快照 |
| `toPublishCandidate(draft)` | 生成与 revision 绑定的发布候选 | 不写入 learner 状态 |

### 6.3 `app/domain/jobs.js`

| 函数 | 责任 | 关键规则 |
| --- | --- | --- |
| `validatePdfFile(file)` | 保留现有格式、大小和 PDF 签名校验 | 错误必须可读 |
| `createProcessingJob(file, overrides)` | 创建新的生成尝试 | 不覆盖相同来源的旧记录 |
| `completeProcessingAttempt(attempt, artifacts)` | 根据有效内容检查进入 `review` 或 `failed` | 无有效内容使用 `no-effective-content` |
| `failProcessingAttempt(attempt, error)` | 写入阶段、错误类别和错误信息 | 不创建空课程 |
| `getJobMissingArtifacts(job)` | 返回稳定的缺失项列表 | 供预览和批准门禁共用 |

### 6.4 `app/domain/release.js`

| 函数 | 责任 | 关键规则 |
| --- | --- | --- |
| `canApproveDraft(draft)` | 检查当前草稿是否可批准 | 必须是完整的 `review` revision |
| `approveDraft(draft, reviewNote)` | 产生已批准草稿快照 | 审批对象固定到 revision |
| `canPublishDraft(draft)` | 检查已批准草稿是否可发布 | 不接受被修改的 revision |
| `publishDraft(draft, publisher)` | 产生不可变 `ContentRelease` | 学习者只看到发布成功后的版本 |
| `archiveRelease(release)` | 归档既有发布版本 | 只允许已发布版本归档 |

已有 `canApprove`、`approveJob`、`canPublish`、`publishRelease` 的兼容行为需要在实现时保留，或通过适配层迁移，不能直接删除既有发布门禁。

## 7. 页面流程

### P01：首次进入，无来源

```text
进入 /admin
  → sourceRecords 为空
  → 显示“还没有课程来源”
  → 显示“生成课程”说明和“导入 PDF”
  → 不显示统计数字、空章节树或发布动作
```

### P02：导入并生成

```text
点击“导入 PDF”
  → 校验文件
  → 校验失败：保留失败原因，不进入 processing
  → 校验成功：创建新 GenerationAttempt
  → 持久化 processing 状态
  → 页面选中当前来源
  → 显示阶段、进度和更新时间
  → 隐藏预览、调整、批准、发布
```

### P03：生成完成

```text
生成器写入结果
  → validateEffectiveContent
  → 有效：创建 review 草稿，显示预览/调整/批准
  → 无效：创建 failed 尝试，errorCode = no-effective-content
  → 页面不创建空课程，不显示预览和发布
```

### P04：预览与调整

```text
选择 review 来源
  → 打开结构化课程预览
  → 调整标题/简介/章节/学习单元/正文/理解检查
  → 保存草稿 revision
  → 重新验证完整性
  → 状态保持 review
  → 记录审核说明
```

### P05：审批与发布

```text
review 草稿
  → 通过完整性检查
  → 批准当前 revision
  → 进入 approved
  → 发布当前 approved revision
  → 创建 ContentRelease
  → 更新来源记录为 published
  → 显示版本、发布时间和“在内容库查看”
```

任一门禁失败时，保留当前状态并显示阻断原因；不得显示成功 toast 或切换为发布状态。

### P06：失败与重试

```text
failed / no-effective-content
  → 显示失败阶段、错误原因、文件名、更新时间
  → 隐藏预览/批准/发布
  → 重新导入 PDF
  → 创建新的 GenerationAttempt
  → 保留旧失败记录和既有 published release
```

### P07：已发布课程使用

```text
published
  → 显示 releaseVersion、publishedAt、来源和当前课程
  → 点击“在内容库查看”
  → 进入已有 /library
  → 学习者读取已发布内容
```

内容管理页不直接启动学习者阅读流程。

## 8. 开发顺序与阶段验收

每个阶段先写或补齐对应测试，再进入实现；每完成一阶段必须运行该阶段检查。除非明确说明，不修改无关页面。

### 阶段 0：实现前合同冻结

**工作内容**

- 确认本计划默认值是否成立，尤其是调整字段、并行生成、失败重试、有效内容门槛和预览方式。
- 检查现有未提交改动，避免覆盖用户已有工作。
- 建立本功能测试文件的初始失败断言。

**涉及文件**

- 新增 `tests/content-management-lifecycle-contract.mjs`
- 新增 `tests/content-management-lifecycle-acceptance.mjs`

**验收方式**

- `git status --short` 已记录基线，未覆盖既有改动。
- 测试明确覆盖 PRD 的 CM-01～CM-07 和 NFR-01～NFR-06。
- 未开始修改生产实现。

### 阶段 1：生命周期纯函数和有效内容门槛

**工作内容**

- 新增 `app/domain/content-management.js`。
- 新增 `app/domain/course-draft.js`。
- 补充 `app/domain/jobs.js` 的错误类别、尝试和有效内容判断适配。
- 保留 `app/domain/release.js` 的既有门禁语义，并让它绑定草稿 revision。

**验收方式**

- 单元/合同测试覆盖所有状态的 capabilities 矩阵。
- 明确验证：处理中不可预览/审批/发布；失败不可预览/审批/发布；无有效内容进入失败；完整 review 草稿才能批准；approved 才能发布。
- 验证失败重试创建新尝试，旧失败记录和已发布版本不变。
- `node --check` 覆盖新增和修改的 JS 文件。

### 阶段 2：状态持久化与兼容迁移

**工作内容**

- 修改 `app/store.js`，增加草稿/尝试最小字段和 schema 迁移。
- 修改 `app/app.js` 的状态更新路径，使生成阶段、失败、草稿保存、批准和发布都能重新进入页面后恢复。
- 保持学习者查询只读取已发布课程。

**验收方式**

- 通过测试夹具模拟刷新/重新创建 store，状态、错误和更新时间不丢失。
- 旧状态仍能加载，既有真实课程和发布记录不消失。
- 草稿不出现在 `getPublishedCourses`、阅读器、测验和学习者搜索结果中。
- 发布失败时状态仍为 `approved`；新版本失败时旧发布版本仍可用。

### 阶段 3：内容管理页面骨架

**工作内容**

- 修改 `app/screens/admin.js`。
- 保留 `/admin` 和 `/admin/review/:jobId` 现有路由，不新增路由。
- 将“处理队列”改为“课程来源”。
- 实现左侧来源记录、右侧当前课程详情和状态主动作。
- 将 `empty` 视图从没有 jobs 的隐式空白改为明确的 `no-source` 视图。

**验收方式**

- 页面 DOM 不再出现“处理队列”、队列数量、队列排名等文案。
- 首次无来源时只出现生成说明和导入 PDF，不出现假统计或空章节列表。
- 选择来源后，右侧详情与选中来源一致；刷新后默认选中规则稳定。
- 课程来源记录只表达生命周期，不建立来源编号与章节编号的行级绑定。

### 阶段 4：导入、处理中、失败和无有效内容视图

**工作内容**

- 修改 `app/app.js` 的上传和生成完成事件。
- 修改 `app/screens/admin.js` 的状态详情渲染。
- 修改 `app/ui/status.js` 的管理端阶段和错误标签。
- 保留 `validatePdfFile`；将校验错误、读取错误、生成错误和无有效内容错误分别展示。

**验收方式**

- 合法 PDF 进入 `processing`，显示文件名、阶段、进度和更新时间。
- 非 PDF、超限、不可读取文件显示可理解错误，不进入可发布流程。
- processing 暂无产物时没有空课程预览，也没有审批/发布按钮。
- failed 和 no-effective-content 显示失败阶段、错误原因和重新导入动作。
- 重新导入不会删除旧失败记录，也不会覆盖已发布版本。

### 阶段 5：课程草稿预览与调整

**工作内容**

- 修改 `app/screens/review.js`，将审核摘要扩展为结构化预览和调整区域。
- 使用 `app/domain/course-draft.js` 保存标题、简介、章节/学习单元、正文和理解检查的必要调整。
- 显示来源信息、产物摘要、缺失项和当前草稿 revision。
- 调整保存后保持 `review`，保存失败不伪造成功状态。

**验收方式**

- review 草稿能显示课程标题、简介、章节/学习单元结构、正文产物摘要、理解检查摘要和来源信息。
- 修改草稿后 revision/更新时间变化，状态仍为 review。
- processing、failed、no-effective-content 不可进入空白预览。
- 草稿修改不会改变已发布课程、发布版本或学习者搜索结果。
- 缺失关键产物时明确显示阻断项，批准不可执行。

### 阶段 6：审批、发布与内容库使用

**工作内容**

- 修改 `app/domain/release.js` 和 `app/app.js` 的批准/发布连接。
- 发布动作绑定当前草稿 revision，生成不可变 `ContentRelease`。
- 已发布状态显示版本、发布时间和“在内容库查看”。
- 继续复用现有内容库入口，不修改内容库页面。

**验收方式**

- 只有完整 review 草稿能批准。
- 只有 approved 当前 revision 能发布。
- 发布成功后内容库出现该课程；发布前草稿不可被学习者看到。
- 发布失败保留 approved，旧发布版本继续可用。
- “在内容库查看”打开的课程与当前 releaseId/releaseVersion 一致。
- 归档行为保持既有发布门禁，不改变学习者历史记录语义。

### 阶段 7：视觉、响应式和可访问性验收

**工作内容**

- 修改 `app/styles.css`，只覆盖内容管理页相关样式。
- 复用现有 CSS 变量，不新增主题色、渐变、重阴影或统计卡视觉。
- 增加桌面双栏、移动端单列、状态焦点和错误文本样式。

**验收方式**

- 桌面端首屏能同时看懂生成入口、课程来源和当前课程状态。
- 视觉上不出现处理队列、卡片堆叠、仪表盘或 AI 聊天式元素。
- 当前课程选中态使用内容库一致的浅蓝底色，主操作使用现有 accent 蓝。
- 约 375px 视口下自然单列，无横向溢出和桌面空白占位。
- 键盘可聚焦导入、来源选择、预览、调整、批准、发布和内容库入口；状态不只依赖颜色。
- 真实浏览器截图与 DOM/字符串检查分开记录，不能用静态测试替代视觉验收。

### 阶段 8：回归、文档和交付检查

**工作内容**

- 完善两个新增测试文件。
- 更新 `docs/features/content-management-lifecycle/04-implement.md`。
- 检查现有内容库、阅读器、测验、搜索和发布回归。

**验收方式**

- 运行内容管理专属合同和验收测试。
- 运行现有学习平台合同/验收测试和全局搜索测试。
- 运行所有新增/修改 JS 的 `node --check`。
- `git diff --check` 无空白错误。
- `04-implement.md` 逐阶段记录完成项、检查命令、浏览器验证结果和未完成阻塞项。
- 交付前确认没有新增 PRD 外功能、没有修改无关页面、没有引入新依赖。

## 9. 测试矩阵

| 类别 | 必须覆盖的场景 | 主要位置 |
| --- | --- | --- |
| 状态纯函数 | 7 个生命周期状态、能力矩阵、主动作 | `content-management-lifecycle` domain tests |
| 有效内容 | 空章节、空正文、缺失题目、完整产物 | `content-management-lifecycle-acceptance.mjs` |
| 上传校验 | 非 PDF、超限、损坏 PDF、合法 PDF、重复来源 | `jobs` / acceptance |
| 失败恢复 | 保留失败记录、新尝试、旧发布版本不变 | `jobs` / store / acceptance |
| 草稿 | 创建、修改、revision、保存失败、缺失阻断 | `course-draft` / review acceptance |
| 审批发布 | review → approved → published，非法转移被阻断 | `release` / acceptance |
| 可见性 | 草稿和失败不可见，发布后内容库可见 | content/release acceptance |
| 页面结构 | 不出现队列语义，状态动作与文案一致 | `content-management-lifecycle-contract.mjs` |
| 视觉 | 两栏、移动单列、选中态、错误文本、无溢出 | 真实浏览器检查 |
| 回归 | 内容库、阅读器、测验、搜索不受影响 | 现有项目测试集 |

## 10. 开发顺序总览

```text
阶段 0  冻结边界与测试合同
  ↓
阶段 1  生命周期纯函数 / 有效内容门槛
  ↓
阶段 2  持久化 / 草稿与尝试迁移
  ↓
阶段 3  内容管理两栏页面骨架
  ↓
阶段 4  上传 / 处理中 / 失败 / 无有效内容
  ↓
阶段 5  草稿预览与调整
  ↓
阶段 6  审批 / 发布 / 内容库入口
  ↓
阶段 7  视觉 / 响应式 / 可访问性
  ↓
阶段 8  回归 / 04-implement.md / 交付检查
```

不得跳过阶段 1 的状态门禁和阶段 2 的版本隔离，直接从 CSS 开始；否则页面可能视觉上完成，但仍然存在空课程发布和已发布版本被覆盖的核心风险。

## 11. 计划完成标准

本计划只有在以下条件全部满足后才算实现完成：

1. 页面使用课程来源记录和当前课程版本，而不是处理队列。
2. 课程生命周期可以从导入走到内容库使用。
3. 处理中、失败、无有效内容、待审核、已批准和已发布的动作边界清楚。
4. 草稿调整与已发布版本隔离，发布对象绑定被批准 revision。
5. 失败重试不覆盖旧记录或已发布版本。
6. 视觉和响应式符合内容库 baseline。
7. 每个阶段的验收方式均已执行并记录。
8. 未新增 PRD 范围外功能，未重构无关代码。

