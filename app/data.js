import { cisaGeneratedChapters, cisaGeneratedQuizzes, cisaGeneratedStats } from "./cisa-generated.js";
import { piBookCourse, piBookQuizzes, piBookSeedJob } from "./pi-course.js";

export const APP_VERSION = "learning-platform-v1";

const textBlock = (body) => ({ type: "paragraph", body });

const cisaOutlineChapters = [
  {
    id: "cisa-risk-controls",
    title: "风险、控制与审计判断基础",
    status: "draft",
    summary: "建立控制目标、风险评估、控制类型和审计判断之间的关系。",
    sourceChapter: "Chapter 1"
  },
  {
    id: "cisa-audit-execution",
    title: "审计执行与项目管理",
    status: "draft",
    summary: "从审计目标进入执行阶段，理解测试、抽样、发现和沟通。",
    sourceChapter: "Chapter 2"
  },
  {
    id: "cisa-audit-evidence",
    title: "审计证据、数据分析与报告",
    status: "draft",
    summary: "围绕证据可靠性、数据分析、报告和后续跟踪形成执行闭环。",
    sourceChapter: "Chapter 2"
  },
  {
    id: "cisa-it-governance",
    title: "企业 IT 治理",
    status: "draft",
    summary: "理解治理与管理的边界，以及 IT 战略如何连接业务目标。",
    sourceChapter: "Chapter 3"
  },
  {
    id: "cisa-risk-privacy-data",
    title: "企业风险、隐私与数据治理",
    status: "draft",
    summary: "把企业风险、隐私原则、数据分类和治理责任放进审计视角。",
    sourceChapter: "Chapter 3"
  },
  {
    id: "cisa-it-resources",
    title: "IT 资源与服务提供者管理",
    status: "draft",
    summary: "覆盖资源、外包、第三方服务、绩效指标和质量管理。",
    sourceChapter: "Chapter 4"
  },
  {
    id: "cisa-project-governance",
    title: "项目治理与商业论证",
    status: "draft",
    summary: "从项目角色、范围、估算和可行性理解系统获取前的治理。",
    sourceChapter: "Chapter 5"
  },
  {
    id: "cisa-development-controls",
    title: "系统开发方法与应用控制",
    status: "draft",
    summary: "理解 SDLC、开发方法、控制识别和数据完整性控制。",
    sourceChapter: "Chapter 5"
  },
  {
    id: "cisa-testing-release",
    title: "测试、迁移与上线控制",
    status: "draft",
    summary: "覆盖测试层级、切换策略、配置管理和上线后评审。",
    sourceChapter: "Chapter 6"
  },
  {
    id: "cisa-it-operations",
    title: "IT 运行控制",
    status: "draft",
    summary: "从作业、容量、事件、变更、补丁、服务级别和日志理解运行控制。",
    sourceChapter: "Chapter 7"
  },
  {
    id: "cisa-business-resilience",
    title: "业务连续性与灾难恢复",
    status: "draft",
    summary: "建立 BIA、备份恢复、BCP、DRP、RTO、RPO 和恢复测试的关系。",
    sourceChapter: "Chapter 8"
  },
  {
    id: "cisa-security-governance",
    title: "信息安全治理、物理安全与 IAM",
    status: "draft",
    summary: "从安全治理、物理环境、身份认证和访问管理理解信息资产保护。",
    sourceChapter: "Chapter 9"
  },
  {
    id: "cisa-network-data",
    title: "网络安全与数据保护",
    status: "draft",
    summary: "覆盖网络架构、分段、防火墙、VPN、无线网络和数据防泄漏。",
    sourceChapter: "Chapter 10"
  },
  {
    id: "cisa-crypto-cloud",
    title: "密码体系、云与新兴技术",
    status: "draft",
    summary: "理解密码、PKI、云服务模型、虚拟化、容器和新兴技术的审计关注点。",
    sourceChapter: "Chapter 11"
  },
  {
    id: "cisa-incident-forensics",
    title: "安全监测、事件响应与取证",
    status: "draft",
    summary: "从安全意识、监测、事件响应、证据保管链进入取证判断。",
    sourceChapter: "Chapter 12"
  }
];

const cisaCourse = {
  id: "cisa-audit-foundation",
  title: "CISA 信息系统审计基础与实务",
  domain: "信息系统审计",
  domainKey: "security-audit",
  description: "从审计授权、审计对象清单和风险驱动计划开始，建立信息系统审计的判断框架。",
  status: "published",
  releaseId: "release-cisa-audit-v0-2",
  releaseVersion: "v0.2",
  sourceId: "source-cisa-certified-info-systems-auditor",
  sourceTitle: "CISA - Certified Information Systems Auditor Study Guide",
  sourceFileName: "CISA_Certified_Info_Systems_Auditor_FULL.md",
  numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
  editorialStatus: "experimental_draft",
  publicationStatus: "published_with_review_notice",
  humanReviewRequired: true,
  generatedChapterCount: cisaGeneratedStats.chapters,
  chapters: [
    {
      id: "cisa-audit-planning",
      title: "审计授权与审计计划",
      status: "published",
      summary: "从授权、对象和风险开始，把审计计划变成可执行的项目。",
      sourceChapter: "Chapter 1 · Audit Planning",
      sections: [
        {
          id: "cisa-charter",
          title: "审计章程：审计职能从哪里获得授权",
          status: "published",
          lead: "信息系统审计并不是从检查日志开始。先要确认审计职能为什么存在、可以看什么，以及谁对它的范围负责。",
          sourceRefs: ["CISA-CH01-002", "CISA-CH01-003"],
          blocks: [
            textBlock("审计工作可能需要访问系统配置、业务记录、人员信息、合同、日志和管理决策。如果审计部门没有明确授权，被审计单位可能质疑访问范围、工作目的或报告对象。"),
            { type: "definition", title: "审计章程（Audit Charter）", body: "审计章程是定义内部审计职能目的、权力和责任的正式文件，并覆盖审计活动的总体范围。它解决的是职能层面的授权问题，而不是某一次审计的详细步骤。" },
            { type: "example", title: "四层文件关系", body: "审计章程\n↓ 定义长期权力与职责\n年度审计计划\n↓ 决定本周期审什么\n单项审计计划\n↓ 决定某个项目怎么审\n审计程序\n↓ 决定如何取得证据" },
            { type: "keypoints", title: "章程需要保持稳定", items: ["章程说明审计职能为什么存在", "年度项目、费用和人员安排属于计划层面", "报告关系支持独立性，但不能替代正式授权", "外包项目还需要业务约定书明确具体目标和责任"] },
            { type: "misconception", title: "常见误区", body: "章程越详细越好，或者有了章程就自动独立。章程、报告关系和项目约定解决的是不同问题。" }
          ],
          aids: {
            clear: "把审计章程想成审计职能的边界说明：它先说明这项职能被允许做什么，再由年度计划决定今年把时间放在哪里。",
            example: "下一年度新增云平台审计项目、调整预算，应该进入年度审计计划，而不是反复改写审计章程。",
            why: "没有稳定的授权，后面的范围、证据和报告都会在‘能不能看’这个问题上反复摇摆。"
          },
          relatedConcepts: ["Audit Charter", "Audit Plan", "Independence", "Engagement Letter"],
          quizId: "quiz-cisa-charter"
        },
        {
          id: "cisa-audit-universe",
          title: "从审计对象清单到年度审计计划",
          status: "published",
          lead: "审计资源通常有限，而组织中的流程、系统、部门和外部服务可能很多。计划的第一项困难不是如何测试，而是哪些对象值得优先测试。",
          sourceRefs: ["CISA-CH01-003", "CISA-CH01-006"],
          blocks: [
            textBlock("审计对象清单（Audit Universe）把组织中可能被纳入审计考虑的职能、流程、系统、单位或第三方关系放在同一张候选清单里。它不是年度计划，也不意味着每个对象都要在今年被审计。"),
            { type: "definition", title: "审计对象清单（Audit Universe）", body: "审计对象清单是组织内可被纳入审计考虑的对象总体清单。风险评估在这份候选清单上建立优先级，年度计划再把优先级转成具体项目。" },
            { type: "example", title: "一个简化的审计对象清单", body: "审计对象清单\n├── 客户服务流程\n├── 财务流程\n├── IT 服务\n│   ├── 身份访问管理\n│   ├── 变更管理\n│   └── 云平台运维\n└── 外部服务\n    ├── 数据中心服务商\n    └── SaaS 提供商" },
            { type: "keypoints", title: "计划需要回答", items: ["审计目标是什么", "范围覆盖哪些系统、流程或期间", "审计频率和优先级如何确定", "需要哪些人员、技能、预算或外部专家"] },
            { type: "misconception", title: "常见误区", body: "审计对象清单不是 IT 资产清单，也不是一张冻结不变的年度日历。新的监管要求、技术变更和前次审计结果都可能改变优先级。" }
          ],
          aids: {
            clear: "先把‘可能需要看什么’列成审计对象清单，再用风险、业务重要性和变化程度决定今年看什么。",
            example: "一次重大云迁移、权限异常或新的监管要求，都可能让云平台运维从候选对象变成年度高优先级项目。",
            why: "它把‘组织很大、什么都想看’转换成可解释的资源分配。"
          },
          relatedConcepts: ["Audit Universe", "Risk Assessment", "Audit Priority", "Resource Planning"],
          quizId: "quiz-cisa-universe"
        },
        {
          id: "cisa-business-applications",
          title: "理解业务应用：计划不能脱离审计对象",
          status: "published",
          lead: "风险驱动审计不是把同一张检查表套到所有系统上。审计人员需要先理解业务如何运行、交易如何流动，以及失败会造成什么影响。",
          sourceRefs: ["CISA-CH01-004"],
          blocks: [
            textBlock("原书用电子商务、EDI、POS、电子银行、EFT、图像处理和 AI/专家系统说明：不同业务应用具有不同架构、交易路径、依赖和审计目标。"),
            { type: "definition", title: "从业务过程走到审计目标", body: "业务过程和应用架构决定关键资产与依赖；威胁和脆弱性带来潜在影响；控制目标再把这些风险转成可执行的审计目标和范围。" },
            { type: "example", title: "EDI 出现重复订单时", body: "只检查网络加密并不够。还需要看交易授权、身份认证、入站和出站日志、段计数、顺序控制、确认、双方对账，以及异常如何进入处理流程。" },
            { type: "keypoints", title: "不同应用，不同关注点", items: ["POS 更关注卡数据和 PIN 保护", "电子银行依赖通信基础设施、认证、可用性和交易完整性", "EFT 需要关注资金传输、交换设备、日志和密钥验证", "AI 系统还要关注假设、公式、数据库和决策逻辑"] },
            { type: "misconception", title: "常见误区", body: "审计目标不等于风险列表。风险说明可能发生什么，审计目标说明要评价哪些控制或状态。" }
          ],
          aids: {
            clear: "先顺着一笔业务交易走一遍，再问它依赖哪些系统、数据和人员，审计范围自然会比‘检查系统安全’更具体。",
            example: "如果业务问题是重复订单，完整性控制和对账比单独检查加密更接近问题本身。",
            why: "只有理解业务应用，风险才能变成可执行的审计目标，而不是一串脱离场景的术语。"
          },
          relatedConcepts: ["Business Process", "Application Controls", "EDI", "Transaction Integrity"],
          quizId: "quiz-cisa-applications"
        },
        {
          id: "cisa-risk-driven-planning",
          title: "风险驱动审计：为什么高风险事项获得优先级",
          status: "published",
          lead: "当审计对象很多而资源有限时，平均分配资源并不等于有效。风险驱动计划把更多注意力投入潜在损失、合规偏差或运行问题更显著的领域。",
          sourceRefs: ["CISA-CH01-005", "CISA-CH01-006"],
          blocks: [
            textBlock("原书用简化关系帮助学习者理解风险：Risk = Probability × Impact，以及 Risk = Asset Value × Vulnerability × Threat。这些表达用于说明风险依赖多个因素，不是缺少统一量纲时的精确计量模型。"),
            { type: "definition", title: "固有风险、剩余风险和审计风险", body: "固有风险是不考虑控制时活动本身具有的风险；剩余风险是考虑控制后仍存在的风险；审计风险则关注审计程序未能发现重大问题的可能性。" },
            { type: "example", title: "风险响应的四种方向", body: "Mitigation / Reduction · 降低\nAvoidance · 避免\nAcceptance · 接受\nTransfer · 转移" },
            { type: "keypoints", title: "计划如何使用风险", items: ["固有风险高，通常需要更强的审计关注", "控制风险高时，不能过度依赖控制声明", "检测风险需要通过程序、抽样、能力和范围设计来降低", "风险接受是有意识的响应，不等于忽视风险"] },
            { type: "misconception", title: "公式的使用边界", body: "控制不会让风险自动归零，保险也不会让所有责任消失。风险评分应帮助判断，不能替代证据和审计判断。" }
          ],
          aids: {
            clear: "风险驱动不是给每个对象贴一个分数就结束，而是用风险决定审计对象、范围、频率、资源和程序强度。",
            example: "关键支付系统固有风险高，且过去控制多次未能发现异常时，计划不能只依赖控制声明，需要为执行阶段准备更强的证据程序。",
            why: "它解释了为什么有限的审计时间应该优先投入重要、变化大或控制失效后影响明显的领域。"
          },
          relatedConcepts: ["Inherent Risk", "Residual Risk", "Control Risk", "Detection Risk", "Risk Response"],
          quizId: "quiz-cisa-risk"
        },
        {
          id: "cisa-individual-assignment",
          title: "把年度计划落实为单项审计任务",
          status: "published",
          lead: "年度计划决定一段时期内优先开展哪些审计，但每个具体项目仍需要单独规划，才能把宽泛的项目名称变成可执行的工作边界。",
          sourceRefs: ["CISA-CH01-003", "CISA-CH02-001"],
          blocks: [
            textBlock("单项审计任务通常聚焦某一部门、流程、系统或其他具体对象。项目启动前，审计人员还要重新查看以前的审计报告、风险评估报告、监管要求、标准操作流程和技术要求。"),
            { type: "definition", title: "四项项目约束", body: "Objective 说明希望确认或评价什么；Scope 说明覆盖哪些对象和期间；Time 说明实施时点与关键节点；Resources 说明需要多少人员、技能、预算和外部专家。" },
            { type: "example", title: "从输入到输出", body: "输入：业务目标、监管要求、资源和实施条件\n处理：审阅政策、设置范围、分析风险、制定方法\n输出：观察结果、审计报告和建议" },
            { type: "keypoints", title: "范围要能执行", items: ["项目名称不能代替审计目标", "范围需要限定系统、控制主题和期间", "具体样本量和证据程序留给执行阶段", "新风险可以触发调整，但需要审批和沟通"] },
            { type: "misconception", title: "常见误区", body: "范围越大不代表保证越强。范围过宽可能稀释有限资源，让最重要的风险反而没有足够测试。" }
          ],
          aids: {
            clear: "年度计划像一张项目清单，单项审计计划则像一份施工图：它要说明这一次到底做什么、做到哪里、用什么资源完成。",
            example: "‘审计公司的云安全’太宽；‘评价指定云环境中高权限账号的申请、审批、复核和注销，覆盖最近六个月’才更接近可执行范围。",
            why: "清楚的目标和范围决定后续证据是否适当，也防止项目一开始就发生范围蔓延。"
          },
          relatedConcepts: ["Individual Audit Assignment", "Objective", "Scope", "Audit Resources"],
          quizId: "quiz-cisa-assignment"
        },
        {
          id: "cisa-plan-governance",
          title: "计划治理：批准、沟通、独立性与第三方资源",
          status: "published",
          lead: "审计计划不仅是技术安排，也是治理结果。谁批准、如何沟通、是否独立，以及如何管理外部专家，都会影响计划能否可靠执行。",
          sourceRefs: ["CISA-CH01-008", "CISA-CH01-009", "CISA-CH01-010"],
          blocks: [
            textBlock("原书强调，审计计划需要由相应管理或治理层审阅批准，并及时传达给高级管理层、业务利益相关方和内部审计团队。沟通是为了协调安排和资源，不是让被审计单位决定结论。"),
            { type: "definition", title: "第三方资源管理", body: "任命外部审计人员或专家前，需要考虑资质、经验、声誉、行业知识、独立性、利益冲突、工作方法、时间和成本；任命后还要通过合同、SLA 和 NDA 管理交付、保密与绩效。" },
            { type: "example", title: "外包不等于责任转移", body: "组织仍然需要明确目标和范围，评价独立性，保护敏感信息，监督质量，处理偏差，并对最终审计结果承担治理责任。" },
            { type: "keypoints", title: "计划治理的几个边界", items: ["业务目标对齐不等于迎合管理层", "计划沟通不等于允许削弱审计范围", "供应商资质不能替代利益冲突检查", "专业伦理仍然影响保密、胜任、勤勉和事实披露"] },
            { type: "misconception", title: "常见误区", body: "把审计活动外包给专业机构，只是获得能力或资源，不会自动把组织的监督责任一起外包出去。" }
          ],
          aids: {
            clear: "独立性不是不沟通，而是让审计判断不被被审计业务控制；计划沟通和独立判断可以同时存在。",
            example: "外部公司即使资质良好，只要同时为被审计系统的实施供应商提供咨询，就需要先检查潜在利益冲突。",
            why: "好的计划不仅知道审什么，也知道谁能批准、谁能监督，以及如何保护审计的可信度。"
          },
          relatedConcepts: ["IS Audit Function", "Independence", "SLA", "NDA", "Professional Ethics"],
          quizId: "quiz-cisa-governance"
        }
      ]
    },
    ...cisaGeneratedChapters
  ]
};

const cisaQuizzes = [
  {
    id: "quiz-cisa-charter",
    title: "审计章程 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-charter-q1", type: "single", typeLabel: "单项选择", prompt: "下一年度新增三个云平台审计项目并调整预算，最适合记录在哪份文件？", options: ["审计章程", "年度审计计划", "专业伦理守则", "控制目标"], correct: [1], explanation: "项目、周期和资源是年度计划层面的可变内容。", misconception: "不要把年度安排写成职能授权。", reference: "审计章程定义总体目的、权力和责任。" },
      { id: "cisa-charter-q2", type: "scenario", typeLabel: "情境题", prompt: "审计部门可以直接向审计委员会报告，但没有正式章程。业务部门拒绝提供系统资料。最准确的判断是什么？", options: ["汇报关系已经完全替代章程", "直接汇报有助于独立性，但不能替代正式授权", "审计人员不需要资料也能完成审计", "应该取消该审计项目"], correct: [1], explanation: "独立报告关系和正式授权解决的是不同问题。", misconception: "有独立汇报线不代表审计范围和访问权已经被清楚定义。", reference: "Audit Charter 与 Independence 需要同时理解。" }
    ]
  },
  {
    id: "quiz-cisa-universe",
    title: "审计对象清单 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-universe-q1", type: "multiple", typeLabel: "多项选择", prompt: "哪些信息可能改变某个对象的审计优先级？", options: ["新的监管要求", "风险因素变化", "业务流程的重要程度", "报告字体", "前次审计结果"], correct: [0, 1, 2, 4], explanation: "这些信息会影响风险、覆盖要求或审计频率。", misconception: "视觉格式不是审计对象风险因素。", reference: "Audit Universe 与 Risk Assessment 共同形成计划基础。" },
      { id: "cisa-universe-q2", type: "single", typeLabel: "单项选择", prompt: "审计人员审阅组织结构图，首先是为了理解什么？", options: ["服务器容量", "人员的权力和责任", "抽样置信水平", "报告模板"], correct: [1], explanation: "组织结构有助于识别流程所有者、审批责任和证据获取对象。", misconception: "组织结构图不是技术资产图。", reference: "计划阶段需要先理解责任和权限。" }
    ]
  },
  {
    id: "quiz-cisa-applications",
    title: "业务应用 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-applications-q1", type: "scenario", typeLabel: "情境题", prompt: "EDI 出现重复订单，但团队只计划检查网络加密。该计划最明显的不足是什么？", options: ["没有检查显示器亮度", "遗漏交易完整性和完整处理控制", "加密会让订单重复", "EDI 不需要审计"], correct: [1], explanation: "重复订单需要检查顺序控制、日志、确认、段计数和双方对账，而不只是传输保护。", misconception: "加密主要回应机密性或传输保护，不能单独证明交易没有重复或丢失。", reference: "Business Application Risk 与 Control Objective 必须对应。" },
      { id: "cisa-applications-q2", type: "trueFalse", typeLabel: "判断题", prompt: "计划审计 AI 系统时，只需要评价服务器和网络安全。", options: ["正确", "错误"], correct: [1], explanation: "还需要关注假设、公式、数据库和决策逻辑的适当性。", misconception: "业务应用的决策逻辑也是审计对象的一部分。", reference: "应用架构和业务目标共同决定审计范围。" }
    ]
  },
  {
    id: "quiz-cisa-risk",
    title: "风险驱动计划 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-risk-q1", type: "single", typeLabel: "单项选择", prompt: "系统有已知弱点，但没有重要业务价值，也没有可信威胁。最合理的判断是什么？", options: ["仅凭弱点认定为最高风险", "还需考虑资产价值、威胁和影响", "必须立即停止系统", "无需记录弱点"], correct: [1], explanation: "原书的简化风险表达要求综合资产、脆弱性、威胁和影响。", misconception: "单个弱点不能替代完整风险判断。", reference: "Risk = Asset Value × Vulnerability × Threat 是简化教学表达。" },
      { id: "cisa-risk-q2", type: "scenario", typeLabel: "情境题", prompt: "关键支付系统固有风险高，内部控制过去多次未能发现异常。计划阶段应如何理解？", options: ["完全依赖控制声明", "增强审计关注并为执行阶段准备适当证据程序", "因为有风险就不需要审计", "只查看系统颜色配置"], correct: [1], explanation: "高固有风险和较高控制风险意味着不能过度依赖既有控制。", misconception: "风险驱动并不等于直接预设审计结论。", reference: "计划决定关注强度，执行阶段再通过证据验证。" },
      { id: "cisa-risk-q3", type: "trueFalse", typeLabel: "判断题", prompt: "购买保险之后，相关风险和责任就全部消失了。", options: ["正确", "错误"], correct: [1], explanation: "保险是风险转移的示例，不等于所有风险和责任完全消失。", misconception: "风险转移仍需要持续治理和监督。", reference: "Risk Response 包括降低、避免、接受和转移。" }
    ]
  },
  {
    id: "quiz-cisa-assignment",
    title: "单项审计任务 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-assignment-q1", type: "single", typeLabel: "单项选择", prompt: "单项审计任务规划时，哪项信息最适合重点考虑？", options: ["出版社营销活动", "前次审计报告和当前监管要求", "审计报告预先确定的结论", "与审计对象无关的日志"], correct: [1], explanation: "前次结果和监管要求会直接影响项目目标、范围和风险理解。", misconception: "计划不能先写结论再寻找证据。", reference: "Individual Audit Assignment 需要重新理解具体环境。" },
      { id: "cisa-assignment-q2", type: "scenario", typeLabel: "情境题", prompt: "年度计划只写‘审计核心业务系统’，团队未明确目标和范围便开始抽样。主要问题是什么？", options: ["抽样永远不需要目标", "年度项目名称不能替代单项任务规划", "范围越宽越好", "应直接发布报告"], correct: [1], explanation: "没有目标、范围、期间和风险基础，就无法判断样本与证据是否适当。", misconception: "年度计划解决项目组合，单项计划解决具体项目。", reference: "Objective、Scope、Time 和 Resources 共同形成项目约束。" }
    ]
  },
  {
    id: "quiz-cisa-governance",
    title: "计划治理 · 理解检查",
    courseId: "cisa-audit-foundation",
    version: "v0.1",
    questions: [
      { id: "cisa-governance-q1", type: "single", typeLabel: "单项选择", prompt: "与外部审计公司签订 SLA 的主要目的是什么？", options: ["转移所有审计责任", "建立明确的绩效期望和责任", "替代 NDA", "允许供应商自行改变范围"], correct: [1], explanation: "SLA 用于明确交付、绩效标准和责任边界。", misconception: "外包不会自动转移组织的治理责任。", reference: "第三方审计人员需要被任命、管理和持续监督。" },
      { id: "cisa-governance-q2", type: "scenario", typeLabel: "情境题", prompt: "外部审计公司资质良好，但同时为被审计系统的实施供应商提供咨询。任命前最需要评价什么？", options: ["办公地点颜色", "独立性和潜在利益冲突", "报告字体", "是否能取消审计范围"], correct: [1], explanation: "资质良好不能替代独立性和利益冲突检查。", misconception: "专业能力和客观独立性是两项不同的判断。", reference: "Independence、SLA、NDA 和监督共同组成第三方管理。" }
    ]
  }
];

export const courses = [
  cisaCourse,
  piBookCourse,
  {
    id: "http-basic",
    title: "HTTP 基础",
    domain: "计算机网络",
    domainKey: "computer",
    description: "从请求与响应开始，理解互联网如何传递信息。",
    status: "published",
    releaseId: "release-http-1",
    releaseVersion: "v1.0",
    numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
    chapters: [
      {
        id: "http-request-response",
        title: "请求与响应",
        summary: "把一次 HTTP 往返拆开，看清每个字段在说什么。",
        sections: [
          {
            id: "http-request",
            title: "请求从哪里开始",
            status: "published",
            lead: "浏览器打开一个网页时，并不是把网页直接拿过来。它先表达想要什么，服务器再决定如何回答。",
            blocks: [
              textBlock("把 HTTP 想成一种约定好的表达方式，会比把它记成一串缩写更容易。请求是客户端在说“我想要什么”，响应是服务器在说“我能给你什么，以及结果如何”。"),
              { type: "definition", title: "请求决定意图", body: "Method、URL 和 Headers 帮助请求表达意图；服务器据此理解资源、动作和附加条件。" },
              { type: "example", title: "当你打开一篇文章", body: "GET /articles/42 HTTP/1.1\nHost: studyfield.example\nAccept: text/html" },
              { type: "keypoints", title: "记住这三件事", items: ["请求由客户端发出", "URL 指向资源", "Method 说明希望采取的动作"] },
              { type: "misconception", title: "常见误区", body: "请求不是一段自然语言，而是一组双方约定好位置和含义的字段。" }
            ],
            aids: {
              clear: "想象你去图书馆借书：你先告诉管理员书名和版本，这是请求。你没有把整座图书馆搬走，只是清楚表达了想找什么。",
              example: "提交登录表单、刷新评论、播放视频，都在重复同一种结构：客户端表达意图，服务器准备返回结果。",
              why: "一旦分清请求和响应，Method、Status Code、Cookie 等概念就不再是孤立的词，而会各自找到位置。"
            },
            relatedConcepts: ["Request", "Response", "Method", "URL"],
            quizId: "quiz-http-request"
          },
          {
            id: "http-response",
            title: "响应如何返回",
            status: "published",
            lead: "响应不仅带回内容，也带回服务器对这次请求的判断。",
            blocks: [
              textBlock("响应告诉客户端这次处理发生了什么。它通常包含状态码、响应头和响应体，三者共同组成服务器的回答。"),
              { type: "definition", title: "响应说明结果", body: "状态码给出结果类别，Headers 提供上下文，Body 携带实际内容。" },
              { type: "keypoints", title: "看响应时先问", items: ["处理成功了吗", "返回的内容是什么", "客户端还需要知道哪些条件"] }
            ],
            aids: {
              clear: "可以把响应想成借书柜台的回话：找到了、暂时没有，或者需要先补充信息。",
              example: "打开文章时，响应体可能是 HTML；请求图片时，响应体则会换成图片数据。",
              why: "理解响应的结构，能让你从浏览器开发者工具中读出网页为什么显示成现在的样子。"
            },
            relatedConcepts: ["Response", "Status Code", "Headers"],
            quizId: "quiz-http-request"
          },
          {
            id: "http-status",
            title: "状态码的语言",
            status: "published",
            lead: "状态码把复杂的处理结果压缩成一个稳定、可判断的信号。",
            blocks: [
              textBlock("200、404 和 500 不是需要孤立背下来的数字。它们是服务器对请求作出的简短判断，帮助客户端决定接下来怎么做。"),
              { type: "example", title: "三个常见结果", body: "200：处理成功\n404：找不到请求的资源\n500：服务器处理时发生问题" },
              { type: "keypoints", title: "先看类别，再看数字", items: ["2xx 表示成功", "4xx 通常与请求有关", "5xx 通常与服务器处理有关"] }
            ],
            aids: {
              clear: "状态码像一盏交通灯：它不解释整条道路，但先告诉你现在能不能继续。",
              example: "如果文章地址写错，服务器可能返回 404；如果服务器内部出错，可能返回 500。",
              why: "状态码让浏览器、脚本和人都能用同一种方式判断处理结果。"
            },
            relatedConcepts: ["Status Code", "Client Error", "Server Error"],
            quizId: "quiz-http-request"
          },
          {
            id: "http-cookie-session",
            title: "Cookie 与 Session",
            status: "published",
            lead: "当一次请求结束后，系统如何在下一次请求中认出你？",
            blocks: [
              textBlock("HTTP 本身可以是一来一回的请求与响应。Cookie 和 Session 则帮助应用在多次往返之间保留一点上下文。"),
              { type: "definition", title: "两者不在同一个位置", body: "Cookie 通常由浏览器保存并带回服务器；Session 通常表示服务器端保存的会话状态。" },
              { type: "keypoints", title: "不要混淆", items: ["Cookie 是客户端一侧的信息载体", "Session 是服务端一侧的会话状态", "两者常常配合使用"] }
            ],
            aids: {
              clear: "你可以把 Cookie 想成手里的取书凭条，把 Session 想成图书馆系统里对应的借阅记录。",
              example: "登录后再次打开个人页面，浏览器带回 Cookie，服务器据此找到对应的 Session。",
              why: "这组概念解释了为什么 HTTP 的一次次请求仍然能组成一个连续的登录体验。"
            },
            relatedConcepts: ["Cookie", "Session", "State"],
            quizId: "quiz-http-request"
          },
          {
            id: "http-summary",
            title: "小结与测验",
            status: "published",
            lead: "把一次 HTTP 往返重新说一遍，确认每个概念都回到它的位置。",
            blocks: [
              textBlock("请求表达意图，响应说明结果。Method、URL、Headers、Status Code、Cookie 和 Session 都是在这条主线上找到意义的。"),
              { type: "keypoints", title: "本章主线", items: ["客户端发送请求", "服务器返回响应", "状态码说明处理结果", "Cookie 与 Session 帮助保留上下文"] }
            ],
            aids: {
              clear: "如果只能留下一个画面，就记住一条清楚的往返：请求先说话，响应再回答。",
              example: "打开网页、提交表单和刷新评论，都是这条主线的不同场景。",
              why: "回到主线之后，后面的 HTTP 细节会变成可以放置的工具，而不是散乱的名词。"
            },
            relatedConcepts: ["Request", "Response", "Cookie", "Session"],
            quizId: "quiz-http-request"
          }
        ]
      }
    ]
  },
  {
    id: "probability-intuition",
    title: "用直觉理解概率",
    domain: "统计学",
    domainKey: "statistics",
    description: "把公式放回真实问题里，重新认识不确定性。",
    status: "published",
    releaseId: "release-probability-1",
    releaseVersion: "v1.0",
    numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
    chapters: [
      {
        id: "probability-foundation",
        title: "不确定性从哪里开始",
        summary: "从生活里的不确定性出发，理解概率到底在描述什么。",
        sections: [
          {
            id: "probability-uncertainty",
            title: "从不确定性开始",
            status: "published",
            lead: "概率不是为了把未来说得神秘，而是为了在信息不完整时做出更诚实的判断。",
            blocks: [
              textBlock("天气预报、抽样调查和产品测试都在处理同一件事：我们无法提前知道结果，但可以描述不同结果出现的可能性。"),
              { type: "definition", title: "概率描述可能性", body: "概率不是结果本身，而是基于当前信息对结果可能性的量化表达。" },
              { type: "example", title: "一枚硬币", body: "在理想条件下，正面和反面各有相同的机会。但一次具体投掷仍然只会出现一个结果。" },
              { type: "keypoints", title: "先分开两件事", items: ["可能性是对未来的描述", "结果是一次具体发生", "概率不会保证单次结果"] }
            ],
            aids: {
              clear: "概率像一张天气地图，它告诉你哪些路段更可能下雨，但不会替你决定今天哪一滴雨会落下来。",
              example: "抽签前我们可以说某人有多大机会被抽中，但不能把机会直接说成结果。",
              why: "把可能性和结果分开，是理解概率、统计推断和风险判断的第一步。"
            },
            relatedConcepts: ["Uncertainty", "Outcome", "Event"],
            quizId: "quiz-probability-intuition"
          },
          {
            id: "probability-language",
            title: "概率在说什么",
            status: "published",
            lead: "同一个概率数字，只有放回问题和样本空间里，才真正有意义。",
            blocks: [
              textBlock("概率需要一个明确的问题：我们在观察什么结果，所有可能的结果有哪些，当前信息支持怎样的判断？"),
              { type: "keypoints", title: "读懂概率句子", items: ["先确认事件是什么", "再确认所有可能结果", "最后理解数字比较的对象"] }
            ],
            aids: {
              clear: "先问‘什么事情发生了’，再问‘它有多可能’，概率就不容易脱离语境。",
              example: "‘下雨概率 60%’必须和地点、时间范围以及预报口径一起理解。",
              why: "概率语言的边界清楚，统计结论才不会被过度解读。"
            },
            relatedConcepts: ["Sample Space", "Event", "Probability"],
            quizId: "quiz-probability-intuition"
          },
          {
            id: "probability-conditional",
            title: "条件概率",
            status: "published",
            lead: "知道一条新信息之后，原来的判断可能需要重新计算。",
            blocks: [
              textBlock("条件概率关心的是：在已经知道某件事发生的前提下，另一件事发生的可能性如何变化。"),
              { type: "definition", title: "信息会改变分母", body: "条件概率不是凭空增加确定性，而是在新的信息范围内重新比较可能结果。" },
              { type: "keypoints", title: "注意条件", items: ["先写清楚已知条件", "不要把联合发生误读为单独发生", "新的信息可能改变判断"] }
            ],
            aids: {
              clear: "像是在一张地图上先圈出‘今天开门的店’，然后只在这个范围里重新寻找目标。",
              example: "知道一个人已经通过第一轮筛选后，再判断他通过第二轮的概率，问题已经换了范围。",
              why: "条件概率是理解贝叶斯推断、诊断和推荐系统的基础。"
            },
            relatedConcepts: ["Conditional Probability", "Bayes", "Evidence"],
            quizId: "quiz-probability-intuition"
          },
          {
            id: "probability-distribution",
            title: "分布与期望",
            status: "published",
            lead: "当我们把许多可能结果放在一起看，分布和期望就开始提供整体视角。",
            blocks: [
              textBlock("分布描述结果如何散开，期望则把不同结果和它们的概率压缩成一个长期平均意义上的位置。"),
              { type: "keypoints", title: "不要把期望当预言", items: ["期望是长期平均的概念", "单次结果可以远离期望", "分布比一个平均数包含更多信息"] }
            ],
            aids: {
              clear: "期望像许多次重复之后的重心，不是下一次一定会落到的点。",
              example: "投掷骰子的期望是 3.5，但没有一面写着 3.5。",
              why: "区分期望和单次结果，才能正确理解风险、收益和平均表现。"
            },
            relatedConcepts: ["Distribution", "Expected Value", "Variance"],
            quizId: "quiz-probability-intuition"
          },
          {
            id: "probability-summary",
            title: "小结与练习",
            status: "published",
            lead: "把不确定性、条件和长期平均放回同一条理解路径。",
            blocks: [
              textBlock("概率帮助我们在信息有限时表达可能性。条件概率说明新信息如何改变判断，分布和期望则把许多结果放到更长的时间尺度中理解。"),
              { type: "keypoints", title: "本章主线", items: ["先界定结果和范围", "再理解新信息如何改变判断", "最后区分平均意义与单次结果"] }
            ],
            aids: {
              clear: "先把问题边界画出来，再谈概率数字，直觉会比公式更可靠。",
              example: "天气、抽样、筛选和收益，都可以用这条主线重新描述。",
              why: "好的概率直觉不是猜得更准，而是知道自己正在根据哪些信息做判断。"
            },
            relatedConcepts: ["Uncertainty", "Condition", "Expectation"],
            quizId: "quiz-probability-intuition"
          }
        ]
      }
    ]
  },
  {
    id: "design-visibility",
    title: "信息如何被看见",
    domain: "设计理论",
    domainKey: "design",
    description: "从注意力、层级和节奏理解界面设计。",
    status: "published",
    releaseId: "release-design-1",
    releaseVersion: "v1.0",
    numbering: { scope: "course-release", unit: "published-section", format: "two-digit" },
    chapters: [
      {
        id: "design-attention",
        title: "注意力与层级",
        summary: "从第一眼看到什么开始，理解界面如何安排信息。",
        sections: [
          {
            id: "design-first-look",
            title: "先看见什么",
            status: "published",
            lead: "界面不是把所有信息同时摆出来，而是帮助人先看到最需要理解的部分。",
            blocks: [
              textBlock("当页面所有内容都同样大、同样重、同样明亮时，用户并不是看得更多，而是更难开始。设计首先要安排注意力的入口。"),
              { type: "definition", title: "层级是一种顺序", body: "层级告诉用户先看什么、接着看什么，以及哪些信息可以稍后再看。" },
              { type: "keypoints", title: "先安排入口", items: ["明确页面的主任务", "让标题和动作形成关系", "把次要信息放到它该在的位置"] }
            ],
            aids: {
              clear: "像一张地图先标出目的地，再标出道路和细节，阅读才有方向。",
              example: "一个好的课程页会先让你看见课程名称和目录，而不是先看见十个统计数字。",
              why: "注意力入口清楚，用户才会愿意继续理解后面的内容。"
            },
            relatedConcepts: ["Attention", "Hierarchy", "Primary Action"],
            quizId: "quiz-design-visibility"
          },
          {
            id: "design-hierarchy",
            title: "信息的层级",
            status: "published",
            lead: "层级不是装饰，而是信息之间的关系被看见的方式。",
            blocks: [
              textBlock("字号、间距、颜色、位置和重复都可以表达层级。真正重要的是它们共同传递同一套阅读顺序。"),
              { type: "keypoints", title: "层级的几种语言", items: ["大小表达重量", "间距表达分组", "颜色表达强调", "位置表达顺序"] }
            ],
            aids: {
              clear: "如果每句话都加粗，粗体就失去了强调作用；层级需要对比，也需要克制。",
              example: "课程标题、章节标题和正文之间的字号与间距差异，会让阅读路径自然出现。",
              why: "层级稳定，用户就不用每次重新猜页面结构。"
            },
            relatedConcepts: ["Contrast", "Grouping", "Reading Order"],
            quizId: "quiz-design-visibility"
          },
          {
            id: "design-rhythm",
            title: "节奏与留白",
            status: "published",
            lead: "留白不是空着不用，而是给理解留出换气的位置。",
            blocks: [
              textBlock("连续的文字、例子和动作如果没有节奏，用户会很快失去定位。留白、分段和重复结构让页面可以被分段理解。"),
              { type: "keypoints", title: "让内容有呼吸", items: ["一段只承担一个主要动作", "重复结构帮助形成预期", "留白把不同层级分开"] }
            ],
            aids: {
              clear: "书页里的空白不是浪费纸张，而是让上一句话和下一句话不挤在一起。",
              example: "阅读页在正文、例子和测验入口之间保留距离，用户更容易知道下一步是什么。",
              why: "节奏稳定能降低理解成本，让内容而不是界面成为注意力中心。"
            },
            relatedConcepts: ["Rhythm", "Whitespace", "Pacing"],
            quizId: "quiz-design-visibility"
          },
          {
            id: "design-structure",
            title: "把结构画出来",
            status: "published",
            lead: "结构先被理解，视觉才有机会变得自然。",
            blocks: [
              textBlock("界面的视觉选择应该服务于内容关系。先知道什么属于什么，再决定用什么尺寸、颜色和位置表达。"),
              { type: "keypoints", title: "从关系出发", items: ["先分清容器和内容", "再决定主次关系", "最后选择视觉语言"] }
            ],
            aids: {
              clear: "先整理书架上的分类，再决定书签的颜色；顺序反过来，页面会漂亮但难以使用。",
              example: "内容库把课程和目录放在同一上下文里，是因为它们共同回答‘我正在学什么’。",
              why: "结构清楚，视觉就不需要靠装饰反复解释自己。"
            },
            relatedConcepts: ["Structure", "Container", "Context"],
            quizId: "quiz-design-visibility"
          },
          {
            id: "design-summary",
            title: "小结与练习",
            status: "published",
            lead: "把注意力、层级和留白放回一次真实的阅读路径。",
            blocks: [
              textBlock("好的界面不是让所有东西都被看见，而是让重要的东西在正确的时刻被看见。"),
              { type: "keypoints", title: "本章主线", items: ["先安排注意力入口", "用层级表达阅读顺序", "用节奏和留白支持理解"] }
            ],
            aids: {
              clear: "设计的目标不是让页面更满，而是让人更少迷路。",
              example: "把首页、内容库和阅读器放进一条清楚的学习路径，就是信息层级的实际应用。",
              why: "当结构、内容和视觉对齐时，界面会显得自然，而不是刻意解释自己。"
            },
            relatedConcepts: ["Attention", "Hierarchy", "Whitespace"],
            quizId: "quiz-design-visibility"
          }
        ]
      }
    ]
  }
];

export const quizzes = [
  ...cisaQuizzes,
  ...cisaGeneratedQuizzes,
  ...piBookQuizzes,
  {
    id: "quiz-http-request",
    title: "请求与响应 · 理解检查",
    courseId: "http-basic",
    version: "v1.0",
    questions: [
      {
        id: "http-q1",
        type: "single",
        typeLabel: "单项选择",
        prompt: "HTTP 响应中，最直接用于表达处理结果的是哪一项？",
        options: ["Cookie", "Status Code", "URL", "Method"],
        correct: [1],
        explanation: "状态码把服务器处理请求的结果压缩成一个稳定的信号，例如 200、404 或 500。",
        misconception: "不要把 URL 或 Method 当成服务器已经处理完成后的结果。",
        reference: "响应说明结果，状态码是其中最直接的结果信号。"
      },
      {
        id: "http-q2",
        type: "trueFalse",
        typeLabel: "判断题",
        prompt: "Cookie 与 Session 都属于 HTTP 请求中的同一个字段。",
        options: ["正确", "错误"],
        correct: [1],
        explanation: "Cookie 通常由浏览器保存并带回服务器；Session 通常表示服务器端保存的会话状态。",
        misconception: "两者经常配合使用，但不在同一个位置，也不是同一个字段。",
        reference: "Cookie 与 Session 帮助多次请求保留上下文。"
      },
      {
        id: "http-q3",
        type: "scenario",
        typeLabel: "场景题",
        prompt: "你打开一个不存在的文章地址，服务器返回 404。这个状态最准确地说明了什么？",
        options: ["请求已经成功返回文章", "服务器找不到请求的资源", "浏览器没有发送请求", "用户一定没有登录"],
        correct: [1],
        explanation: "404 属于客户端请求相关的错误结果，表示当前地址对应的资源没有找到。",
        misconception: "404 不等于服务器完全没有响应；它本身就是一个响应结果。",
        reference: "状态码帮助客户端判断请求接下来应该如何处理。"
      }
    ]
  },
  {
    id: "quiz-probability-intuition",
    title: "概率直觉 · 理解检查",
    courseId: "probability-intuition",
    version: "v1.0",
    questions: [
      {
        id: "probability-q1",
        type: "single",
        typeLabel: "单项选择",
        prompt: "概率最适合用来描述什么？",
        options: ["一次结果一定会是什么", "信息有限时不同结果出现的可能性", "已经发生的结果本身", "一个人的确定性格"],
        correct: [1],
        explanation: "概率描述可能性，不会保证一次具体投掷或一次具体事件的结果。",
        misconception: "把可能性直接当成结果，是概率直觉中最常见的混淆。",
        reference: "概率需要放回明确的事件和样本范围中理解。"
      },
      {
        id: "probability-q2",
        type: "multiple",
        typeLabel: "多项选择",
        prompt: "理解一个概率句子时，哪些信息需要先确认？",
        options: ["事件是什么", "所有可能结果的范围", "当前信息和条件", "页面使用了什么字体"],
        correct: [0, 1, 2],
        explanation: "事件、范围和条件共同决定概率数字的含义。",
        misconception: "脱离问题语境单独看一个概率数字，容易造成过度解读。",
        reference: "概率语言必须和它描述的对象与条件绑定。"
      },
      {
        id: "probability-q3",
        type: "scenario",
        typeLabel: "场景题",
        prompt: "骰子的期望是 3.5。下一次投掷时，最准确的理解是什么？",
        options: ["下一次一定会得到 3.5", "长期重复的平均位置接近 3.5", "3.5 是骰子的一面", "期望等于最常出现的结果"],
        correct: [1],
        explanation: "期望表达长期平均意义上的位置，不是单次结果的预言。",
        misconception: "期望可以不是任何一次实际结果，正如标准骰子没有 3.5 这一面。",
        reference: "区分分布、期望和单次结果，是理解风险与收益的基础。"
      }
    ]
  },
  {
    id: "quiz-design-visibility",
    title: "信息如何被看见 · 理解检查",
    courseId: "design-visibility",
    version: "v1.0",
    questions: [
      {
        id: "design-q1",
        type: "multiple",
        typeLabel: "多项选择",
        prompt: "哪些方式可以帮助页面表达信息层级？",
        options: ["字号差异", "间距分组", "颜色强调", "让所有元素同样醒目"],
        correct: [0, 1, 2],
        explanation: "大小、间距、颜色和位置都可以表达层级，但需要共同传递清楚的阅读顺序。",
        misconception: "如果所有元素都同样醒目，强调就失去了意义。",
        reference: "层级是一种阅读顺序，不只是视觉装饰。"
      },
      {
        id: "design-q2",
        type: "trueFalse",
        typeLabel: "判断题",
        prompt: "留白只是没有内容的空间，对理解没有作用。",
        options: ["正确", "错误"],
        correct: [1],
        explanation: "留白把不同内容层级分开，让阅读可以换气，也帮助用户判断下一步。",
        misconception: "页面越满不代表信息越清楚，拥挤会提高理解成本。",
        reference: "节奏与留白共同支持内容阅读。"
      },
      {
        id: "design-q3",
        type: "scenario",
        typeLabel: "场景题",
        prompt: "一个课程首页同时放入十个统计卡和课程目录，用户不知道先看哪里。最优先的设计判断是什么？",
        options: ["增加更多颜色", "先明确主任务并安排注意力入口", "把所有文字改成大标题", "隐藏课程目录"],
        correct: [1],
        explanation: "先解决信息顺序和主任务，视觉细节才有实际作用。",
        misconception: "增加装饰不能替代清楚的结构，反而可能增加噪声。",
        reference: "设计首先要回答用户先看什么、接着做什么。"
      }
    ]
  },
  {
    id: "quiz-generated-placeholder",
    title: "内容导览 · 理解检查",
    courseId: null,
    version: "v1.0",
    questions: [
      {
        id: "generated-q1",
        type: "single",
        typeLabel: "单项选择",
        prompt: "已发布的学习内容应该从哪里读取？",
        options: ["当前发布版本", "未审核的生成草稿", "临时聊天回复", "任意旧版本"],
        correct: [0],
        explanation: "学习者只读取当前已审核、已发布的内容版本。",
        misconception: "未审核草稿不能混入正常学习流程。",
        reference: "内容发布版本决定学习者可见边界。"
      }
    ]
  }
];

export const seedJobs = [
  piBookSeedJob,
  {
    id: "job-cisa-audit-v0-1",
    sourceId: "source-cisa-certified-info-systems-auditor",
    sourceTitle: "《CISA - Certified Information Systems Auditor Study Guide》",
    fileName: "CISA_Certified_Info_Systems_Auditor_FULL.md",
    status: "published",
    stage: "1–16 章实验内容版本已发布",
    progress: 100,
    courseId: "cisa-audit-foundation",
    releaseVersion: "v0.2",
    note: "1–16 章正文已经纳入内容库并对学习者可见。第 2–16 章来自结构化课程内容包，保留实验稿和人工复核提示。",
    artifactSummary: { chapters: 16, concepts: 29 + cisaGeneratedStats.blocks, glossary: 29 + cisaGeneratedStats.blocks, explanations: cisaGeneratedStats.sections, examples: cisaGeneratedChapters.reduce((sum, chapter) => sum + chapter.sections.reduce((sectionSum, section) => sectionSum + section.blocks.filter((block) => block.type === "example").length, 0), 0), keypoints: cisaGeneratedChapters.reduce((sum, chapter) => sum + chapter.sections.reduce((sectionSum, section) => sectionSum + section.blocks.filter((block) => block.type === "keypoints").length, 0), 0), misconceptions: cisaGeneratedChapters.reduce((sum, chapter) => sum + chapter.sections.reduce((sectionSum, section) => sectionSum + section.blocks.filter((block) => block.type === "misconception").length, 0), 0), quizzes: 13 + cisaGeneratedStats.quizzes, missing: [] },
    updatedAt: "2026-08-01T10:30:00.000Z"
  },
  {
    id: "job-networking-book",
    sourceId: "source-networking-book",
    sourceTitle: "《Computer Networking: A Top-Down Approach》",
    fileName: "computer-networking.pdf",
    status: "processing",
    stage: "正在生成概念与章节测验",
    progress: 68,
    courseId: "http-basic",
    releaseVersion: "v1.0",
    note: "章节已解析，正在整理请求与响应相关概念。",
    artifactSummary: { chapters: 8, concepts: 42, glossary: 42, explanations: 42, examples: 25, keypoints: 42, misconceptions: 18, quizzes: 24, missing: [] },
    updatedAt: "2026-08-01T08:00:00.000Z"
  },
  {
    id: "job-statistics-book",
    sourceId: "source-statistics-book",
    sourceTitle: "《统计学的乐趣》",
    fileName: "statistics-fun.pdf",
    status: "review",
    stage: "等待人工审核",
    progress: 100,
    courseId: "probability-intuition",
    releaseVersion: "v1.0",
    note: "章节、概念、释义和测验题已生成，等待抽检。",
    artifactSummary: { chapters: 6, concepts: 31, glossary: 31, explanations: 31, examples: 19, keypoints: 31, misconceptions: 14, quizzes: 18, missing: [] },
    updatedAt: "2026-08-01T08:20:00.000Z"
  },
  {
    id: "job-design-book",
    sourceId: "source-design-book",
    sourceTitle: "《The Design of Everyday Things》",
    fileName: "design-of-everyday-things.pdf",
    status: "published",
    stage: "当前内容版本已发布",
    progress: 100,
    courseId: "design-visibility",
    releaseVersion: "v1.0",
    note: "当前版本已完成审核并对学习者可见。",
    artifactSummary: { chapters: 7, concepts: 38, glossary: 38, explanations: 38, examples: 21, keypoints: 38, misconceptions: 16, quizzes: 21, missing: [] },
    updatedAt: "2026-08-01T07:40:00.000Z"
  }
];

export const seedState = {
  schemaVersion: 1,
  learner: { id: "learner-1", displayName: "林默", domain: "计算机网络" },
  selectedCourseId: "http-basic",
  customCourses: [],
  courseOverrides: {},
  progress: {
    "http-basic": {
      courseId: "http-basic",
      sectionId: "http-request",
      status: "reading",
      completionRate: 0.46,
      completedSectionIds: [],
      lastPosition: "definition-box",
      lastOpenedAt: "2026-08-01T08:30:00.000Z"
    },
    "probability-intuition": {
      courseId: "probability-intuition",
      sectionId: "probability-uncertainty",
      status: "paused",
      completionRate: 0.2,
      completedSectionIds: [],
      lastPosition: "lead",
      lastOpenedAt: "2026-07-31T18:00:00.000Z"
    },
    "design-visibility": {
      courseId: "design-visibility",
      sectionId: "design-summary",
      status: "completed",
      completionRate: 1,
      completedSectionIds: ["design-first-look", "design-hierarchy", "design-rhythm", "design-structure", "design-summary"],
      lastPosition: "summary",
      lastOpenedAt: "2026-07-28T14:00:00.000Z"
    }
  },
  attempts: [],
  jobs: seedJobs,
  notices: []
};
