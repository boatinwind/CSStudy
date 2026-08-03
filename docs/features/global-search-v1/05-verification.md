# 学习平台全局搜索 v1 验证记录

## 1. 验证范围

本记录对应 `01-prd.md`、`02-research.md`、`03-plan.md` 和 `04-implement.md`，区分以下证据类型：

- 自动化/source evidence：Node 数据、静态契约、页面渲染、路由和安全转义检查。
- 浏览器/GUI evidence：本地 HTTP 页面中的实际输入、点击、焦点、URL、响应式和控制台观察。
- 未覆盖：没有实际运行或不能由当前证据证明的生产、跨浏览器和辅助技术结论。

## 2. 自动化验证

以下命令在最终修正后全部通过：

```text
node tests/global-search-contract.mjs
node tests/global-search-data.mjs
node tests/global-search-acceptance.mjs
node tests/learning-platform-contract.mjs
node tests/learning-platform-data.mjs
node tests/learning-platform-acceptance.mjs
node --check app/app.js
node --check app/router.js
node --check app/domain/search.js
node --check app/screens/search.js
node --check app/screens/reader.js
node --check app/screens/quiz.js
git diff --check
```

最终输出摘要：

| 检查 | 结果 |
| --- | --- |
| `global-search-contract` | `PASS` |
| `global-search-data` | `PASS` |
| `global-search-acceptance` | `PASS` |
| `learning-platform-contract` | `PASS` |
| `learning-platform-data` | `PASS` |
| `learning-platform-acceptance` | `PASS` |
| 6 个 JavaScript 文件 `node --check` | 全部通过 |
| `git diff --check` | 通过 |

自动化检查覆盖：

- 五类搜索实体、固定查询、中文短语、空格 AND、英文大小写、无结果。
- 已发布/不可见内容过滤、Quiz 课程和小节关系、稳定正文块 ID。
- 结果去重、过滤、摘要、命中范围和目标路由。
- 搜索页空态、无结果、加载态、错误态和重试动作的渲染契约。
- Reader/Quiz 目标定位、缺失目标降级、旧发布版本错误和返回搜索路由。
- 特殊字符安全转义，以及不调用网络/模型/向量搜索的静态限制。
- 原有学习平台合同、数据和验收回归。

## 3. 数据和本地性能基线

| 指标 | 当前值 |
| --- | ---: |
| 已发布课程 | 2 |
| 已发布小节 | 143 |
| 正文块 | 626 |
| 其中已有显式正文块 ID | 260 |
| 其中确定性派生正文块 ID | 366 |
| Quiz 题目 | 179 |
| 搜索文档 | 999 |
| 固定查询“审计章程”结果 | 8 |

在当前本地运行环境中，对固定查询执行 12 次同步搜索，观察值约为 6.06–13.97 ms，中位观察值约 6.91 ms。该数值只用于当前 fixture 和当前设备的基线记录，不代表生产 p95、QPS 或 SLA。

## 4. 浏览器验证

### 4.1 环境

- 服务：`http://127.0.0.1:8787/`
- 启动方式：`python3 -m http.server 8787 --directory app`
- 默认视口：`1280×720`
- 响应式视口：`375×812`，检查完成后恢复默认视口。
- 控制台错误/警告：空。

### 4.2 场景结果

| 场景 | 观察结果 |
| --- | --- |
| 首页输入预览 | “审计章程”出现 6 条以内预览，包含类型、标题、父级路径和完整结果入口 |
| Enter | 进入 `#/search`，查询写入 `q`，结果数量可见 |
| 内容库输入 | 内容库页面也能使用同一全局预览 |
| 类型/课程筛选 | 筛选值进入 URL，结果列表随之改变，刷新状态可恢复 |
| 课程/章节结果 | 课程和章节结果均进入正确的第一小节/对应小节 |
| 正文块 | 进入正确 Reader 小节并定位 `search-focus`，返回搜索结果保留上下文 |
| Quiz 题目 | 进入正确 Quiz，题目 `cisa-charter-q1` 获得焦点 |
| 无结果 | 显示无结果状态和原查询，不显示堆栈 |
| 空查询 | 显示空查询提示，不枚举结果 |
| 过期发布版本 | 显示“内容版本已经变化”，有返回搜索结果动作，不静默切换版本 |
| Escape | 预览隐藏，搜索输入重新获得焦点 |
| Cmd/Ctrl+K | 搜索输入获得焦点并选中当前文本 |
| 375px | `document.documentElement.clientWidth` 与 `scrollWidth` 均为 375，无横向溢出 |

## 5. 证据边界

- Node 测试不证明视觉布局、真实键盘焦点顺序或屏幕阅读器输出。
- 本地浏览器只证明当前 fixture、当前浏览器会话和当前视口的行为，不证明生产数据规模、发布系统时序、CDN、跨浏览器或线上权限变化。
- 当前浏览器控制会话没有形成可靠的上下键 GUI 事件证据；代码中已实现预览结果的 ArrowUp/ArrowDown 焦点处理，需在真实键盘或专用 E2E 环境补充。
- 加载/错误态已有明确渲染和单次重试动作契约，但本实现没有远程数据读取路径，因此没有真实运行时数据失败注入证据。
- 未运行屏幕阅读器，也没有生成项目级覆盖率报告；不能将这些内容写成已通过。
