export const cisaGeneratedBatch25 = {
  "chapters": [
    {
      "chapter_id": "chapter-02",
      "number": 2,
      "title": "风险、控制与审计判断基础",
      "source_scope": [
        "Original Chapter 1: Types of Controls",
        "Original Chapter 1: Risk-Based Audit Planning"
      ],
      "learning_objectives": [
        "建立风险的资产—威胁—脆弱性—影响关系",
        "区分固有风险与剩余风险",
        "区分控制类型、目标和措施",
        "理解审计风险及风险驱动审计方法"
      ],
      "sections": [
        {
          "section_id": "2.1",
          "title": "风险、威胁与脆弱性：风险判断的基本结构",
          "blocks": [
            {
              "type": "paragraph",
              "title": "风险为什么必须拆开理解",
              "content": "审计计划需要回答的不只是“有没有问题”，而是问题发生的可能性、造成的影响以及组织是否已采取足够措施。原书用 Probability × Impact 和 Asset Value × Vulnerability × Threat 两组简化表达说明：风险不是单一弱点，也不是单一威胁，而是多个条件共同作用的结果。",
              "source_refs": [
                "CISA-CH01-RISK-1362-1420"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "威胁与脆弱性",
              "content": "脆弱性（Vulnerability）是系统、流程或控制中的弱点；威胁（Threat）是可能利用该弱点并造成不利结果的因素。原书通常把弱编码、缺少防病毒和弱访问控制列为脆弱性，把攻击者、恶意软件、犯罪活动和自然灾害列为威胁。",
              "source_refs": [
                "CISA-CH01-RISK-1377-1420"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从资产到风险优先级",
              "content": "风险判断可以按“资产价值—脆弱性—威胁—影响”的顺序展开。资产没有重要价值时，即使存在明显弱点，其业务风险也可能有限；重要资产即使尚未发生事件，也可能因高概率威胁和高影响而进入审计重点。",
              "source_refs": [
                "CISA-CH01-RISK-1377-1420"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 互联网测试系统",
              "content": "一个公开测试系统存在弱口令，但不存放真实数据，也不连接生产环境。该弱点仍应记录，但其风险不能仅凭“弱口令”三个字直接判为最高等级；还需评估资产价值、攻击路径和潜在影响。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "boundary",
              "title": "简化公式的边界",
              "content": "原书公式用于建立概念关系，不代表所有风险都能用统一数值准确计算。定性评估中的高、中、低，以及定量评估中的金额或概率，都必须有一致口径和可复核依据。",
              "source_refs": [
                "CISA-CH01-RISK-1377-1420"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“发现脆弱性就等于发现高风险”是不完整判断；“没有已知攻击就没有威胁”也不成立。审计人员需要把技术事实放回业务目标、资产和影响中解释。",
              "source_refs": [
                "CISA-CH01-RISK-1377-1420"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q2.1.1",
              "type": "single_choice",
              "question": "某系统存在严重配置弱点，但不承载重要业务，也与生产网络隔离。最合理的审计判断是？",
              "correct_answer": 1,
              "explanation": "弱点需要记录，但风险优先级仍需结合资产价值、威胁可达性和影响。",
              "source_refs": [
                "CISA-CH01-RISK-1377-1420"
              ],
              "options": [
                "直接认定为最高风险",
                "继续评估资产、威胁和影响",
                "忽略该弱点",
                "只检查是否购买保险"
              ]
            },
            {
              "quiz_id": "q2.1.2",
              "type": "scenario",
              "question": "业务部门声称“从未发生过攻击，所以不存在风险”。请指出其判断缺陷。",
              "correct_answer": "未发生事件不等于不存在威胁、脆弱性或潜在影响；风险评估关注未来不确定事件及其对目标的影响。",
              "explanation": "风险是潜在事件和不确定性对目标的影响，不能只用历史事件数量判断。",
              "source_refs": [
                "CISA-CH01-RISK-1362-1420"
              ]
            }
          ]
        },
        {
          "section_id": "2.2",
          "title": "固有风险、控制与剩余风险",
          "blocks": [
            {
              "type": "definition",
              "title": "固有风险与剩余风险",
              "content": "固有风险（Inherent Risk）是未考虑控制或缓解措施时活动本身具有的风险；剩余风险（Residual Risk）是在控制实施后仍然存在的风险。原书也用 Gross Risk 和 Net Risk 对应说明二者。",
              "source_refs": [
                "CISA-CH01-RISK-1420-1445"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "控制如何改变风险",
              "content": "控制不是简单消除风险，而是降低事件发生概率、降低影响、提高发现能力或加快恢复。风险评估必须先理解固有风险，再评价控制设计和运行情况，最后判断剩余风险是否符合组织风险偏好。",
              "source_refs": [
                "CISA-CH01-RISK-1420-1497"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "comparison",
              "title": "控制存在与控制有效",
              "content": "“有制度”“有系统功能”只能证明控制可能存在。控制是否有效，还要看设计是否回应风险、是否被正确执行、是否留下证据，以及例外是否被处理。这个区分为后续合规测试和实质性测试提供基础。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1361",
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "example",
              "title": "补偿控制",
              "content": "原书以小型组织无法完整实施职责分离为例：当一个人必须承担多个角色时，可通过详细日志复核加强监督。日志复核并未创造真正的职责分离，但可补偿其中一部分风险。",
              "source_refs": [
                "CISA-CH01-CONTROL-1320-1361"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "剩余风险公式",
              "content": "原书使用 Residual Risk = Inherent Risk - Control 作为简化表达。课程将其理解为“控制降低风险后仍有剩余”，不把 Control 当作可与风险直接相减的统一数值。",
              "source_refs": [
                "CISA-CH01-RISK-1420-1445"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "实施控制不等于风险归零；购买保险不等于所有责任和业务影响都转移；补偿控制也不必然与原控制具有完全相同的效果。",
              "source_refs": [
                "CISA-CH01-RISK-1497-1559",
                "CISA-CH01-CONTROL-1320-1361"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q2.2.1",
              "type": "single_choice",
              "question": "审计人员在评价剩余风险前，最需要完成哪项工作？",
              "correct_answer": 2,
              "explanation": "必须理解固有风险并评价控制的设计和运行，才能判断控制后剩余风险。",
              "source_refs": [
                "CISA-CH01-RISK-1420-1497"
              ],
              "options": [
                "只查看事故数量",
                "只确认制度存在",
                "评价固有风险与控制有效性",
                "直接接受业务部门结论"
              ]
            },
            {
              "quiz_id": "q2.2.2",
              "type": "scenario",
              "question": "组织因人员有限无法完整职责分离，但由独立负责人每日复核关键操作日志。该措施应如何理解？",
              "correct_answer": "它属于补偿控制，可降低缺少职责分离带来的风险，但仍需评价复核覆盖、及时性和异常处理。",
              "explanation": "补偿控制是替代措施，不应被视为与原控制天然等效。",
              "source_refs": [
                "CISA-CH01-CONTROL-1320-1361"
              ]
            }
          ]
        },
        {
          "section_id": "2.3",
          "title": "控制类型、控制目标与控制措施",
          "blocks": [
            {
              "type": "definition",
              "title": "内部控制",
              "content": "内部控制是通过政策、程序、实践和组织结构保护资产、支持业务目标并对风险进行预防、发现和纠正的过程。原书强调控制提供的是合理保证，而不是绝对保证。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1361"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "预防、检测、纠正与威慑",
              "content": "预防控制在事件发生前阻止或降低发生机会，例如访问控制、职责分离和交易授权；检测控制在事件发生后发现异常，例如日志监控和内部审计；纠正控制减少事件影响并恢复正常，例如备份、灾难恢复和事件响应；威慑控制通过警告影响行为，例如监控标识。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1320"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "控制链条",
              "content": "一个完整控制体系往往不是四选一。预防控制降低事件发生率，检测控制缩短发现时间，纠正控制限制损失并恢复业务，威慑控制影响潜在行为。审计时需要判断各类控制是否共同覆盖风险生命周期。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1320"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "definition",
              "title": "控制目标与控制措施",
              "content": "控制目标说明为什么实施控制，例如保护资产、提高运行效率或遵守法规；控制措施是实现该目标的具体行动，例如限制敏感数据访问或实施职责分离。",
              "source_refs": [
                "CISA-CH01-CONTROL-1320-1361"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "门禁与警示牌",
              "content": "原书用上锁房门和“禁止进入”标识说明预防与威慑的区别：门锁直接阻止进入；警示牌只是发出警告，行为人仍可选择忽略。",
              "source_refs": [
                "CISA-CH01-CONTROL-1290-1320"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“检测到异常就等于纠正异常”混淆了检测和纠正；“控制数量多就更有效”忽略了控制目标、设计质量和重复冗余。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1361"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q2.3.1",
              "type": "multiple_choice",
              "question": "哪些属于纠正控制？",
              "correct_answer": [
                1,
                2,
                3
              ],
              "explanation": "业务连续性、灾难恢复和备份均用于事件后的恢复或影响控制。",
              "source_refs": [
                "CISA-CH01-CONTROL-1275-1290"
              ],
              "options": [
                "访问控制",
                "业务连续性计划",
                "灾难恢复计划",
                "备份程序"
              ]
            },
            {
              "quiz_id": "q2.3.2",
              "type": "scenario",
              "question": "系统部署了异常告警，但没有处理责任人和恢复程序。控制链条缺少什么？",
              "correct_answer": "告警属于检测控制；仍缺少明确的响应和恢复类纠正控制。",
              "explanation": "发现异常不等于已经降低影响或恢复业务。",
              "source_refs": [
                "CISA-CH01-CONTROL-1252-1320"
              ]
            }
          ]
        },
        {
          "section_id": "2.4",
          "title": "审计风险与风险驱动审计方法",
          "blocks": [
            {
              "type": "definition",
              "title": "审计风险",
              "content": "审计风险是审计人员在审计过程中未能发现重大错误的风险。原书将其表示为 Inherent Risk × Control Risk × Detection Risk。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1484"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "控制风险与检测风险",
              "content": "控制风险是内部控制未能防止或发现问题的风险；检测风险是审计程序未能发现问题的风险，并会受到审计人员选择程序、样本和证据方法的影响。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1484"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "风险如何影响审计资源",
              "content": "高固有风险或高控制风险通常要求审计人员投入更多关注，减少不适当依赖，并设计更有针对性的测试。检测风险则需要通过适当抽样、审计程序、人员能力和证据质量进行管理。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1497"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "mechanism",
              "title": "风险驱动审计步骤",
              "content": "原书的风险驱动路径包括获取行业、法规、业务风险和前次审计信息；了解控制环境及控制风险；执行合规测试评价控制；再按范围执行实质性测试。风险评估本身包括识别关键资产和流程、识别威胁与脆弱性、分析影响、排序并选择风险处理。",
              "source_refs": [
                "CISA-CH01-RISK-1465-1497"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "审计人员的保证边界",
              "content": "原书用“watchdog, not a bloodhound”说明审计人员依赖标准程序、指南和组织提供的信息，不承担穷尽所有问题的无限调查责任。审计提供合理保证，而不是绝对保证。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1465"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "关键要点",
              "content": "风险驱动不是简单挑选技术漏洞；还要考虑财务损失、合规偏差和运行低效。风险评估应定期、可比较、可重复，并适应风险因素变化。",
              "source_refs": [
                "CISA-CH01-RISK-1362-1559"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q2.4.1",
              "type": "single_choice",
              "question": "关键系统固有风险高，控制过去多次失效。计划阶段最合理的做法是？",
              "correct_answer": 3,
              "explanation": "固有风险和控制风险均较高时，应提高审计关注并设计更有力的执行程序。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1497"
              ],
              "options": [
                "降低样本量",
                "完全依赖管理层声明",
                "取消审计",
                "增加审计关注并降低不适当依赖"
              ]
            },
            {
              "quiz_id": "q2.4.2",
              "type": "scenario",
              "question": "审计人员扩大了样本，但样本选择始终避开异常交易。检测风险是否得到有效降低？",
              "correct_answer": "没有。样本量增加不等于选择方法适当；偏差选择仍可能使重大问题未被发现。",
              "explanation": "检测风险取决于程序设计和执行质量，不只取决于数量。",
              "source_refs": [
                "CISA-CH01-RISK-1445-1484",
                "CISA-CH02-SAMPLING-1922-2009"
              ]
            }
          ]
        }
      ]
    },
    {
      "chapter_id": "chapter-03",
      "number": 3,
      "title": "审计执行与项目管理",
      "source_scope": [
        "Original Chapter 2: Audit Project Management",
        "Original Chapter 2: Audit Testing and Sampling Methodology"
      ],
      "learning_objectives": [
        "理解审计目标和三阶段闭环",
        "选择适当抽样方法",
        "区分合规与实质性测试",
        "管理范围、沟通和执行记录"
      ],
      "sections": [
        {
          "section_id": "3.1",
          "title": "从计划进入执行：审计项目的目标与阶段",
          "blocks": [
            {
              "type": "paragraph",
              "title": "执行阶段的任务",
              "content": "审计执行把已经批准的目标和范围转化为数据收集、控制评价、结果验证和报告。原书把审计项目分为规划、执行和报告三个阶段，并要求按逻辑顺序推进。",
              "source_refs": [
                "CISA-CH02-PM-1816-1922"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "审计目标",
              "content": "审计目标是审计活动预期实现的结果。原书列举的典型目标包括确认内部控制是否存在、评价控制有效性、确认法律法规遵循，并对重大事项的覆盖提供合理保证。",
              "source_refs": [
                "CISA-CH02-PM-1836-1850"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "三阶段闭环",
              "content": "规划阶段进行风险评估、确定目标与范围、理解环境和设计程序；执行阶段收集资料、评价控制、验证并记录结果；报告阶段形成草稿、与管理层沟通、发布正式报告并跟踪整改。",
              "source_refs": [
                "CISA-CH02-PM-1850-1922"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "目标、范围和程序不能互换",
              "content": "目标说明要得出什么判断；范围说明判断覆盖到哪里；程序说明如何取得证据。把检查清单直接当成目标，容易导致执行了大量步骤却无法回答核心审计问题。",
              "source_refs": [
                "CISA-CH02-PM-1836-1922"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 访问权限审计",
              "content": "目标可以是评价高权限账号控制是否有效；范围可限定某系统和六个月期间；程序则包括取得账号清单、抽样检查审批和复核记录、核对离职人员状态。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“执行阶段发现什么就审什么”会造成范围失控；“报告是最后才考虑的文书工作”也不准确，因为执行记录必须能够支持最终结论。",
              "source_refs": [
                "CISA-CH02-PM-1816-1922"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q3.1.1",
              "type": "single_choice",
              "question": "以下哪项最准确地描述审计目标？",
              "correct_answer": 0,
              "explanation": "目标是审计活动希望实现的结果，不是程序列表或项目日程。",
              "source_refs": [
                "CISA-CH02-PM-1836-1850"
              ],
              "options": [
                "审计希望实现的结果",
                "所有待检查文件的清单",
                "报告排版规则",
                "项目成员通讯录"
              ]
            },
            {
              "quiz_id": "q3.1.2",
              "type": "scenario",
              "question": "团队已经完成大量配置检查，却无法说明这些检查支持哪个审计结论。根本问题是什么？",
              "correct_answer": "审计程序没有与明确的审计目标和范围建立对应关系。",
              "explanation": "程序应服务于目标并产生支持结论的证据。",
              "source_refs": [
                "CISA-CH02-PM-1836-1922"
              ]
            }
          ]
        },
        {
          "section_id": "3.2",
          "title": "抽样：从有限样本推断总体",
          "blocks": [
            {
              "type": "definition",
              "title": "抽样与总体",
              "content": "抽样是在无法因时间和成本检查全部总体时，从总体中选择部分项目进行评价。样本应支持对总体特征作出合理判断，但始终存在样本不能真实代表总体的风险。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1922-2009"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "统计与非统计抽样",
              "content": "统计抽样使用概率方法，使每个单位具有被选中的机会，并可客观量化误差概率；非统计抽样依赖审计人员经验和判断，通常用于选择重要或高风险项目。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1928-1973"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "属性与变量抽样",
              "content": "属性抽样回答“有多少符合”，通常以比例表示，并常用于合规测试；变量抽样回答“金额或数量有多少”，通常用于实质性测试。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1928-1973"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "Stop-or-Go 与 Discovery Sampling",
              "content": "Stop-or-Go 适用于预计错误很少、控制较强的情况，可在达到条件时尽早停止；Discovery Sampling 用于寻找欺诈或重大异常，一旦发现单个错误，可能触发对总体更严重的判断和扩大调查。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1928-1973"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "样本量与风险因素",
              "content": "原书将置信水平、预期错误率和可容忍错误率与样本量联系起来。通常，期望更高置信度或预计错误更多时，需要更大的样本；可容忍错误越低，也会要求更谨慎的样本设计。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1973-2009"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "抽样不是随机挑几条",
              "content": "统计抽样强调概率和客观性；判断抽样也必须有明确选择依据。无论哪一种，审计人员都应记录总体定义、抽样方法、样本规模和例外处理。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1922-2009"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q3.2.1",
              "type": "single_choice",
              "question": "需要客观量化抽样误差概率时，应优先使用哪种方法？",
              "correct_answer": 1,
              "explanation": "统计抽样使用概率法并可客观量化错误概率。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1928-1973"
              ],
              "options": [
                "判断抽样",
                "统计抽样",
                "仅选择最大金额项目",
                "便利抽样"
              ]
            },
            {
              "quiz_id": "q3.2.2",
              "type": "multiple_choice",
              "question": "哪些因素通常会推动样本量增加？",
              "correct_answer": [
                0,
                1,
                3
              ],
              "explanation": "更高置信要求、更高预期错误率和较差控制环境通常需要更大样本。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1973-2009"
              ],
              "options": [
                "要求更高置信度",
                "预计错误率较高",
                "可容忍错误显著提高",
                "控制环境较差"
              ]
            }
          ]
        },
        {
          "section_id": "3.3",
          "title": "合规测试与实质性测试：先看控制，再看结果",
          "blocks": [
            {
              "type": "definition",
              "title": "合规测试",
              "content": "合规测试用于判断控制是否按规定存在并运行。原书举例包括检查审批记录、访问控制执行和其他控制程序遵循情况。",
              "source_refs": [
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "实质性测试",
              "content": "实质性测试直接评价交易、余额或结果的完整性、准确性和有效性，可能包括分析性程序和详细项目检查。",
              "source_refs": [
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "两类测试如何衔接",
              "content": "风险驱动审计通常先了解控制并执行合规测试。如果控制运行可靠，可以在适当情况下依赖控制；若控制失效，则需要调整审计方法并增加对结果本身的实质性验证。",
              "source_refs": [
                "CISA-CH01-RISK-1465-1497",
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "comparison",
              "title": "属性与变量",
              "content": "原书将属性抽样与合规测试、变量抽样与实质性测试建立常见对应关系。该对应有助于理解测试目的，但实际项目仍需根据总体性质和审计目标确定方法。",
              "source_refs": [
                "CISA-CH02-SAMPLING-1928-2009",
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 付款控制",
              "content": "合规测试可以检查高额付款是否都有双人审批；实质性测试可以进一步核对付款金额、收款方和合同是否真实准确。前者评价控制执行，后者评价交易结果。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "控制执行合规不等于所有交易结果一定正确；发现一笔错误也不自动证明整个控制体系无效。审计结论需要结合样本、例外性质和总体风险。",
              "source_refs": [
                "CISA-CH02-TEST-2009-2100"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q3.3.1",
              "type": "single_choice",
              "question": "检查所有高风险付款是否有规定审批，主要属于哪类测试？",
              "correct_answer": 0,
              "explanation": "该程序评价控制是否按要求运行，属于合规测试。",
              "source_refs": [
                "CISA-CH02-TEST-2009-2100"
              ],
              "options": [
                "合规测试",
                "实质性测试",
                "容量测试",
                "灾难恢复测试"
              ]
            },
            {
              "quiz_id": "q3.3.2",
              "type": "scenario",
              "question": "审批控制运行良好，但审计人员发现合同金额与付款金额不一致。应如何理解？",
              "correct_answer": "控制合规并不能替代对交易结果的实质性验证；需要调查差异并评价是否影响控制依赖和总体结论。",
              "explanation": "两类测试回答不同问题，应结合使用。",
              "source_refs": [
                "CISA-CH02-TEST-2009-2100"
              ]
            }
          ]
        },
        {
          "section_id": "3.4",
          "title": "项目沟通、范围控制与执行记录",
          "blocks": [
            {
              "type": "mechanism",
              "title": "项目管理适用于审计",
              "content": "原书把资源分配、范围和标准确定、证据评价、结论形成和管理层报告都视为审计项目活动。项目负责人需要协调时间、人员、专业能力和利益相关方沟通。",
              "source_refs": [
                "CISA-CH02-PM-1836-1922"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "执行记录的作用",
              "content": "审计观察必须经过验证，并与相关证据一起记录。记录不仅用于内部复核，也用于解释结论如何形成、管理层如何回应以及后续如何跟踪。",
              "source_refs": [
                "CISA-CH02-PM-1850-1922",
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "范围变化",
              "content": "执行中发现新风险时，可以重新评估范围，但不应在没有记录和适当沟通的情况下无限扩张。范围变化可能影响时间、资源和报告表述。",
              "source_refs": [
                "CISA-CH02-PM-1836-1922"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "keypoints",
              "title": "关键要点",
              "content": "重大事项应及时沟通；事实需要在报告前与相关方核实；项目状态、证据缺口和范围限制应透明记录；审计结论必须与已完成程序相匹配。",
              "source_refs": [
                "CISA-CH02-PM-1816-1922",
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“与管理层讨论发现”不等于让管理层决定审计结论；“已采取纠正行动”也不意味着可以从报告中删除原发现。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q3.4.1",
              "type": "scenario",
              "question": "执行中发现一个不在原范围内但可能影响关键目标的问题。团队应如何处理？",
              "correct_answer": "记录发现，评估其重大性和对原目标的影响，与适当负责人沟通，并按治理程序决定是否调整范围或另立项目。",
              "explanation": "范围可以调整，但必须受目标、资源和治理约束。",
              "source_refs": [
                "CISA-CH02-PM-1836-1922"
              ]
            },
            {
              "quiz_id": "q3.4.2",
              "type": "true_false",
              "question": "被审计单位在报告前已修复问题，因此审计报告应删除该发现。",
              "correct_answer": false,
              "explanation": "原书指出，即使已采取纠正行动，也应报告发现并说明已采取的措施。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2441"
              ]
            }
          ]
        }
      ]
    },
    {
      "chapter_id": "chapter-04",
      "number": 4,
      "title": "审计证据、数据分析与报告",
      "source_scope": [
        "Original Chapter 2: Audit Evidence Collection Techniques",
        "Data Analytics",
        "Reporting and Communication",
        "CSA",
        "Agile Auditing",
        "Quality Assurance",
        "Use of AI"
      ],
      "learning_objectives": [
        "评价证据可靠性",
        "选择证据收集方法",
        "理解 CAATs 与持续审计",
        "形成报告并跟踪整改",
        "理解 CSA、敏捷、质量保证和 AI 的边界"
      ],
      "sections": [
        {
          "section_id": "4.1",
          "title": "审计证据：结论为什么可信",
          "blocks": [
            {
              "type": "definition",
              "title": "审计证据",
              "content": "审计证据是支持审计观察、判断和结论的信息。原书强调证据必须与审计目标相关，并具有足够可靠性，才能形成合理结论。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2217"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "证据可靠性的判断",
              "content": "一般而言，来自独立外部来源的证据比内部生成的信息更可靠；审计人员直接取得的证据通常比间接陈述更可靠；书面和正式记录通常比口头说明更容易复核。内部证据的可靠性还取决于相关控制是否有效。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2107-2180"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "充分性与适当性",
              "content": "证据数量多不等于质量高。审计人员既要考虑是否有足够证据覆盖问题，也要考虑证据是否相关、可靠并能够支持具体结论。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "example",
              "title": "证据组合",
              "content": "对访问权限控制的评价，可以组合账号清单、审批记录、系统配置、操作日志和访谈。访谈可解释流程，但通常不应单独替代系统记录和书面证据。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2107-2180"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "boundary",
              "title": "管理层声明",
              "content": "管理层声明是证据来源之一，但其独立性有限。对高风险结论，应尽可能通过系统记录、观察、重新执行或外部材料进行佐证。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2107-2180"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“截图就一定可靠”忽略了截图来源、时间和完整性；“证据越多越好”也可能造成大量无关材料掩盖关键判断。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q4.1.1",
              "type": "single_choice",
              "question": "以下哪项通常具有更高证据可靠性？",
              "correct_answer": 2,
              "explanation": "审计人员直接从系统取得并可复核的记录，通常比口头陈述更可靠。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2107-2180"
              ],
              "options": [
                "未经记录的口头说明",
                "业务人员转述",
                "审计人员直接取得的系统记录",
                "匿名聊天截图"
              ]
            },
            {
              "quiz_id": "q4.1.2",
              "type": "scenario",
              "question": "团队收集了数百页材料，但没有一项能证明控制实际运行。问题是什么？",
              "correct_answer": "证据数量可能充分，但适当性不足；材料与控制运行结论缺乏相关性。",
              "explanation": "审计证据必须同时考虑数量、相关性和可靠性。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ]
            }
          ]
        },
        {
          "section_id": "4.2",
          "title": "证据收集、异常与舞弊线索",
          "blocks": [
            {
              "type": "mechanism",
              "title": "证据收集技术",
              "content": "原书列举的证据取得方式包括访谈、观察、检查文件与记录、重新执行、确认和使用计算机辅助审计技术。不同方法适合回答不同问题，通常需要交叉验证。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "观察与重新执行",
              "content": "观察能看到某个时点的实际操作，但人员可能因被观察而改变行为；重新执行则由审计人员独立重复控制或计算，更直接验证处理结果，但成本通常更高。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "mechanism",
              "title": "发现舞弊或违法迹象时",
              "content": "原书要求审计人员对舞弊、违规和违法行为保持警觉，并按照组织政策和适当层级报告。审计人员不应越权承担完整司法调查，但必须保护证据并避免不当披露。",
              "source_refs": [
                "CISA-CH02-FRAUD-2180-2217"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "事实、迹象和结论",
              "content": "异常交易可能是错误、控制例外或舞弊线索。没有充分证据前，课程不把异常直接表述为舞弊。报告应清楚区分已验证事实、风险影响和仍需调查的事项。",
              "source_refs": [
                "CISA-CH02-FRAUD-2180-2217"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 非工作时间操作",
              "content": "日志显示管理员在非工作时间大量导出数据。这是需要核实的异常：可能是获批维护，也可能是未经授权活动。审计人员应检查变更单、审批、操作内容和数据去向，而不是仅凭时间判断舞弊。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "keypoints",
              "title": "关键要点",
              "content": "证据链条应能回答谁、何时、做了什么、依据什么、结果如何；重大异常应及时升级；敏感调查信息应限制知悉范围。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2217"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q4.2.1",
              "type": "scenario",
              "question": "发现异常交易后，业务负责人要求审计人员立即在报告中写成“舞弊”。应如何处理？",
              "correct_answer": "先保留和验证证据，按政策升级，并区分异常迹象与已证实舞弊；没有充分依据不能直接下结论。",
              "explanation": "审计结论必须由可靠、相关证据支持。",
              "source_refs": [
                "CISA-CH02-FRAUD-2180-2217"
              ]
            },
            {
              "quiz_id": "q4.2.2",
              "type": "multiple_choice",
              "question": "哪些方法有助于交叉验证控制？",
              "correct_answer": [
                0,
                1,
                2,
                3
              ],
              "explanation": "访谈、记录检查、观察和重新执行可从不同角度验证控制。",
              "source_refs": [
                "CISA-CH02-EVIDENCE-2101-2180"
              ],
              "options": [
                "访谈流程人员",
                "检查系统记录",
                "观察实际操作",
                "重新执行控制"
              ]
            }
          ]
        },
        {
          "section_id": "4.3",
          "title": "数据分析、CAATs 与持续审计",
          "blocks": [
            {
              "type": "definition",
              "title": "数据分析与 CAATs",
              "content": "数据分析用于从大量数据中识别趋势、异常和控制问题。计算机辅助审计技术（CAATs）帮助审计人员提取、测试和分析数据，扩大覆盖范围并提高处理效率。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2217-2365"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "典型用途",
              "content": "原书将 CAATs 用于测试交易、重新计算、识别重复或异常记录、选择样本以及持续分析。其价值在于处理人工难以覆盖的大规模数据，但结果仍依赖输入数据和测试逻辑。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2217-2265"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "使用 CAATs 的前提",
              "content": "使用前需要确认数据完整性、字段含义、访问权限和工具逻辑；还要避免修改生产数据，并保存脚本、参数和结果，使分析能够复核。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2232-2265"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "持续审计与持续监控",
              "content": "持续审计由审计职能使用自动化方法更频繁地评价风险和控制；持续监控通常由管理层持续观察业务和控制运行。二者可共享技术，但责任主体和保证目的不同。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2265-2365"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 重复付款分析",
              "content": "审计人员可按供应商、发票号、金额和日期组合识别疑似重复付款。结果只是候选异常，还需结合冲销、分期付款和业务说明进行核实。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "自动化分析不是自动形成审计结论；全量数据也可能因字段缺失、抽取错误或规则偏差产生错误结果。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2217-2365"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q4.3.1",
              "type": "single_choice",
              "question": "CAATs 输出大量异常记录后，下一步最合理的行动是？",
              "correct_answer": 2,
              "explanation": "分析结果需要结合数据质量、业务规则和支持证据验证。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2217-2265"
              ],
              "options": [
                "直接认定全部为舞弊",
                "删除异常数据",
                "验证数据、规则和业务背景",
                "立即发布报告"
              ]
            },
            {
              "quiz_id": "q4.3.2",
              "type": "true_false",
              "question": "持续监控和持续审计使用自动化技术，因此二者责任主体和目的完全相同。",
              "correct_answer": false,
              "explanation": "持续监控通常属于管理责任；持续审计属于独立保证活动。",
              "source_refs": [
                "CISA-CH02-ANALYTICS-2265-2365"
              ]
            }
          ]
        },
        {
          "section_id": "4.4",
          "title": "报告、沟通与整改跟踪",
          "blocks": [
            {
              "type": "mechanism",
              "title": "退出会议",
              "content": "原书把退出会议用于讨论事实、消除误解、确认观察和管理层回应。会议不是讨价还价删除有依据发现，而是提高事实准确性和报告可理解性。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2415"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "审计报告的目标",
              "content": "审计报告用于正式传达范围、限制、目标、期间、发现、建议，以及对控制环境充分性、有效性和效率的意见。报告质量直接影响审计可信度。",
              "source_refs": [
                "CISA-CH02-REPORT-2381-2415"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从发现到建议",
              "content": "发现应说明实际情况、适用标准或预期、原因、影响以及建议。原书强调，即使被审计单位在报告前已经采取纠正行动，也应保留发现并说明已采取措施。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "definition",
              "title": "后续跟踪",
              "content": "后续活动用于验证管理层是否按约定实施整改。跟踪应依据管理层承诺的完成日期，并把状态报告到适当管理层级。",
              "source_refs": [
                "CISA-CH02-REPORT-2415-2441"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "审计建议与管理责任",
              "content": "审计人员可以提出建议并评价整改，但具体风险接受和业务措施通常由管理层负责。审计人员应保持独立，避免直接成为被审计控制的所有者。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“整改已承诺”等于“问题已关闭”是错误的；关闭需要验证实际实施和效果。报告过度使用技术术语，也可能使管理层无法理解风险。",
              "source_refs": [
                "CISA-CH02-REPORT-2365-2441"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q4.4.1",
              "type": "single_choice",
              "question": "后续审计的主要目标是什么？",
              "correct_answer": 1,
              "explanation": "原书明确将后续活动用于验证整改措施是否实施。",
              "source_refs": [
                "CISA-CH02-REPORT-2415-2441"
              ],
              "options": [
                "重新编写所有审计程序",
                "验证整改措施",
                "删除已修复发现",
                "替代管理层风险接受"
              ]
            },
            {
              "quiz_id": "q4.4.2",
              "type": "scenario",
              "question": "业务部门已口头承诺三个月内整改。审计团队立即将问题关闭。主要缺陷是什么？",
              "correct_answer": "承诺不等于实施；应按约定日期取得证据，验证整改是否完成并有效。",
              "explanation": "后续跟踪必须基于实际纠正行动，而不是仅凭承诺。",
              "source_refs": [
                "CISA-CH02-REPORT-2415-2441"
              ]
            }
          ]
        },
        {
          "section_id": "4.5",
          "title": "CSA、敏捷审计、质量保证与 AI 辅助",
          "blocks": [
            {
              "type": "definition",
              "title": "控制自我评估",
              "content": "控制自我评估（CSA）由流程所有者和员工主动评价本流程风险与控制，目的是增强控制责任、提高风险意识并聚焦高风险过程。",
              "source_refs": [
                "CISA-CH02-CSA-2441-2484"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "CSA 不替代独立审计",
              "content": "原书反复强调 CSA 可增强审计责任，但不能替代独立审计。流程所有者的自评有助于持续监控，独立审计仍需客观评价。",
              "source_refs": [
                "CISA-CH02-CSA-2441-2484"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "敏捷审计",
              "content": "敏捷审计把较大审计工作拆成较短、可管理的迭代或 sprint，通过频繁沟通和持续调整，更快识别风险并响应环境变化。",
              "source_refs": [
                "CISA-CH02-AGILE-2484-2550"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "传统与敏捷",
              "content": "传统审计通常以较固定范围和阶段推进；敏捷审计强调较短周期、增量交付和持续反馈。敏捷不表示取消审计标准、证据要求或独立性。",
              "source_refs": [
                "CISA-CH02-AGILE-2484-2550"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "mechanism",
              "title": "质量保证",
              "content": "原书把审计委员会监督、审计人员持续教育、审计职能绩效监控和持续改进视为审计质量保证的重要组成。质量保证关注审计是否遵循标准并实现目标。",
              "source_refs": [
                "CISA-CH02-QA-2550-2629"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "AI 辅助审计",
              "content": "原书认为 AI 可加快大数据分析、识别异常并支持持续监控，同时带来隐私、偏差、数据质量、技术依赖和解释性风险。应保持人工监督、验证数据质量、更新模型并由审计人员作最终判断。",
              "source_refs": [
                "CISA-CH02-AI-2629-2744"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q4.5.1",
              "type": "single_choice",
              "question": "CSA 的合理定位是什么？",
              "correct_answer": 2,
              "explanation": "CSA 增强流程所有者的控制责任，但不替代独立审计。",
              "source_refs": [
                "CISA-CH02-CSA-2441-2484"
              ],
              "options": [
                "完全替代内部审计",
                "只用于低风险流程",
                "增强控制监控并保留独立审计",
                "由外部审计独占实施"
              ]
            },
            {
              "quiz_id": "q4.5.2",
              "type": "scenario",
              "question": "AI 工具将一批交易标记为高风险，审计人员未检查数据和模型逻辑便直接形成结论。违反了什么原则？",
              "correct_answer": "缺少数据质量验证、透明性和人工监督；AI 输出只能作为审计分析输入，不能自动替代专业判断。",
              "explanation": "原书要求保持人工监督并验证 AI 输出。",
              "source_refs": [
                "CISA-CH02-AI-2629-2744"
              ]
            }
          ]
        }
      ]
    },
    {
      "chapter_id": "chapter-05",
      "number": 5,
      "title": "企业 IT 治理",
      "source_scope": [
        "Original Chapter 3: EGIT",
        "IT Standards, Policies, and Procedures",
        "Organizational Structure",
        "Enterprise Architecture"
      ],
      "learning_objectives": [
        "区分治理和管理",
        "理解政策体系层级",
        "识别主要治理角色",
        "解释企业架构和安全架构",
        "明确 IS 审计师治理评价边界"
      ],
      "sections": [
        {
          "section_id": "5.1",
          "title": "企业 IT 治理：决策权、价值与监督",
          "blocks": [
            {
              "type": "definition",
              "title": "EGIT",
              "content": "企业 IT 治理（Enterprise Governance of IT，EGIT）是企业治理的一部分，关注董事会和高级管理层如何确保 IT 支持组织战略、创造价值并管理风险。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "治理与管理",
              "content": "原书区分治理和管理：治理负责评价利益相关方需要、设定方向并监督结果；管理根据治理方向规划、建设、运行和监控活动。治理更关注“做正确的事”，管理更关注“正确地执行”。",
              "source_refs": [
                "CISA-CH03-EGIT-2795-2830"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "EGIT 的关键关注",
              "content": "有效 EGIT 需要战略对齐、价值交付、风险管理、资源管理和绩效衡量。董事会不能把 IT 仅视为技术部门事务，因为重大 IT 投资、信息安全和数字依赖会影响企业目标。",
              "source_refs": [
                "CISA-CH03-EGIT-2765-2851"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "IS 审计师的角色",
              "content": "IS 审计师评价治理结构、决策流程、政策和绩效信息是否足以支持业务目标，同时保持独立，不替代董事会或管理层制定战略。",
              "source_refs": [
                "CISA-CH03-EGIT-2830-2878"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "治理不是日常运维",
              "content": "董事会不需要审批每个技术变更，但应确保职责、风险偏好、重大投资和监督机制明确。治理过度下沉会模糊责任，治理缺位则会使 IT 决策与业务脱节。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“IT 治理由 CIO 单独负责”忽视了董事会和高级管理层责任；“技术系统稳定就说明治理有效”也忽略了价值、风险和战略对齐。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q5.1.1",
              "type": "single_choice",
              "question": "下列哪项最符合治理职责？",
              "correct_answer": 0,
              "explanation": "治理评价需要、设定方向并监督结果；具体执行属于管理。",
              "source_refs": [
                "CISA-CH03-EGIT-2795-2830"
              ],
              "options": [
                "设定 IT 方向并监督价值与风险",
                "执行每日备份",
                "配置单台服务器",
                "处理每个服务台工单"
              ]
            },
            {
              "quiz_id": "q5.1.2",
              "type": "scenario",
              "question": "企业所有 IT 决策均由技术部门自行决定，董事会只在事故后听取报告。主要治理缺陷是什么？",
              "correct_answer": "缺少董事会和高级管理层对战略对齐、风险、资源和绩效的持续方向与监督。",
              "explanation": "EGIT 不能仅在事故后被动介入。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ]
            }
          ]
        },
        {
          "section_id": "5.2",
          "title": "政策、标准、程序与指南：从方向到执行",
          "blocks": [
            {
              "type": "comparison",
              "title": "四层文件",
              "content": "政策表达管理层方向和原则；标准是为符合框架或认证必须遵循的要求；程序给出支持政策目标的详细步骤；指南提供推荐做法、示例和执行建议。",
              "source_refs": [
                "CISA-CH03-POLICY-2912-3040"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "层级关系",
              "content": "政策回答组织要求什么，标准规定最低或强制要求，程序说明如何操作，指南帮助在具体情境下实施。下层文件应与上层方向一致，并根据技术和法规变化更新。",
              "source_refs": [
                "CISA-CH03-POLICY-2912-3040"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "definition",
              "title": "信息安全政策",
              "content": "信息安全政策体现管理层保护信息资产的承诺。原书要求审计人员检查其是否得到高级管理层批准、是否记录并传达给相关用户和第三方、是否适合组织实际情况。",
              "source_refs": [
                "CISA-CH03-POLICY-2940-3010"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "政策内容与复核",
              "content": "信息安全政策应涉及风险管理、原则和合规要求、培训、角色责任、业务连续性和相关文档。政策应至少按原书建议定期或在环境重大变化时复核，并保留版本历史和明确所有者。",
              "source_refs": [
                "CISA-CH03-POLICY-2917-3010"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "自上而下与自下而上",
              "content": "自上而下由高级管理层从业务目标和主要风险出发，可提高全组织一致性；自下而上从流程和员工实际风险出发，更能反映操作层需求。原书建议二者互补使用。",
              "source_refs": [
                "CISA-CH03-POLICY-3010-3040"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“发布政策即完成实施”忽略了沟通、培训、签收和执行验证；“程序比政策更重要”也混淆了方向与操作。",
              "source_refs": [
                "CISA-CH03-POLICY-2912-3040"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q5.2.1",
              "type": "single_choice",
              "question": "规定所有管理员必须使用多因素认证的强制性要求，最可能属于哪一层？",
              "correct_answer": 1,
              "explanation": "标准通常表达为满足政策或框架而必须遵守的强制要求。",
              "source_refs": [
                "CISA-CH03-POLICY-2912-2940"
              ],
              "options": [
                "政策",
                "标准",
                "指南",
                "项目章程"
              ]
            },
            {
              "quiz_id": "q5.2.2",
              "type": "scenario",
              "question": "总部制定了统一政策，但一线流程无法执行其中部分要求。合理改进方式是什么？",
              "correct_answer": "保留自上而下的业务方向，同时吸收流程所有者基于风险评估提出的自下而上要求，修订标准或程序。",
              "explanation": "原书认为两种方法互补。",
              "source_refs": [
                "CISA-CH03-POLICY-3010-3040"
              ]
            }
          ]
        },
        {
          "section_id": "5.3",
          "title": "治理组织：董事会、战略委员会与 IT Steering Committee",
          "blocks": [
            {
              "type": "definition",
              "title": "组织结构",
              "content": "组织结构规定任务、责任和权力如何安排与协调。对审计而言，结构决定决策权、问责关系和升级路径。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "董事会与委员会",
              "content": "董事会承担企业治理主要责任；战略委员会向董事会提供 IT 倡议和长期方向建议；IT Steering Committee 确保 IT 部门和项目支持业务目标与优先级，并监控具体服务和项目实施。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "IT Strategy Committee 与 IT Steering Committee",
              "content": "战略委员会更接近董事会和长期方向，关注 IT 如何支持企业战略；Steering Committee 更偏管理层和实施监督，关注优先级、资源以及项目和服务是否支持业务计划。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "项目治理角色",
              "content": "项目 Steering Committee 监控成本、进度和重大问题；项目 Sponsor 代表业务并承担系统和数据所有权相关责任；用户管理参与需求和用户验收；开发管理提供技术实现支持。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "委员会不替代责任人",
              "content": "委员会可以协调和监督，但具体数据所有权、业务验收、技术实现和风险接受仍需明确到相应角色。多人参与不应导致责任无人承担。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“IT Steering Committee 决定所有企业战略”混淆了战略与实施监督；“项目 Sponsor 只是提供预算”也忽略了其业务所有权和需求责任。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q5.3.1",
              "type": "single_choice",
              "question": "哪个机构更侧重确保 IT 服务和项目支持业务优先级？",
              "correct_answer": 2,
              "explanation": "原书把 IT Steering Committee 与业务要求、项目实施和优先级监督联系起来。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ],
              "options": [
                "服务台",
                "开发团队",
                "IT Steering Committee",
                "单个系统管理员"
              ]
            },
            {
              "quiz_id": "q5.3.2",
              "type": "scenario",
              "question": "项目技术上线成功，但用户管理从未参与验收。治理上最明显的缺口是什么？",
              "correct_answer": "缺少业务用户对功能是否满足需求的确认，技术完成不能替代用户接受。",
              "explanation": "原书将用户管理与项目所有权及用户验收联系起来。",
              "source_refs": [
                "CISA-CH03-ORG-3040-3123"
              ]
            }
          ]
        },
        {
          "section_id": "5.4",
          "title": "企业架构与安全架构：让局部系统服从整体",
          "blocks": [
            {
              "type": "definition",
              "title": "企业架构",
              "content": "企业架构用于描述组织的业务、信息、应用和技术如何组合，以支持当前和未来目标。它为系统投资、集成和标准化提供整体视角。",
              "source_refs": [
                "CISA-CH03-EA-3123-3160"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "企业安全架构",
              "content": "企业安全架构把安全原则、控制和技术能力嵌入总体架构，使身份、网络、数据和应用控制能够一致支持风险要求。",
              "source_refs": [
                "CISA-CH03-EA-3133-3160"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "开放系统架构",
              "content": "原书把开放系统架构与可互操作、可移植和使用公开标准联系起来。开放性可减少对单一供应商的依赖，但也需要治理接口、标准和安全边界。",
              "source_refs": [
                "CISA-CH03-EA-3140-3160"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "架构如何支持治理",
              "content": "没有架构视角时，各部门可能独立采购系统，造成重复能力、不兼容数据和控制不一致。治理通过架构原则、标准和审查机制，把局部项目决策与企业目标联系起来。",
              "source_refs": [
                "CISA-CH03-EA-3123-3160"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "boundary",
              "title": "架构不是静态图纸",
              "content": "架构需要随着业务、技术和风险变化更新。仅有架构图但没有决策流程、标准和实施约束，不能证明架构得到执行。",
              "source_refs": [
                "CISA-CH03-EA-3123-3160"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "常见误区",
              "content": "“开放系统天然更安全”没有来源支持；开放性主要描述标准和互操作特征，安全仍依赖设计和控制。",
              "source_refs": [
                "CISA-CH03-EA-3140-3160"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q5.4.1",
              "type": "scenario",
              "question": "两个业务部门分别采购功能相近且数据格式不兼容的系统。企业架构应提供什么价值？",
              "correct_answer": "通过业务、信息、应用和技术整体视角识别重复能力、集成需求和标准约束，支持一致决策。",
              "explanation": "企业架构用于让局部投资与整体目标和标准协调。",
              "source_refs": [
                "CISA-CH03-EA-3123-3160"
              ]
            },
            {
              "quiz_id": "q5.4.2",
              "type": "true_false",
              "question": "采用开放标准后，系统无需再实施安全控制。",
              "correct_answer": false,
              "explanation": "开放系统架构强调互操作和公开标准，不代表自动满足安全要求。",
              "source_refs": [
                "CISA-CH03-EA-3140-3160"
              ]
            }
          ]
        },
        {
          "section_id": "5.5",
          "title": "信息安全治理与审计边界",
          "blocks": [
            {
              "type": "mechanism",
              "title": "有效信息安全治理",
              "content": "原书将信息安全治理与管理层支持、明确责任、政策、风险管理、资源、培训和绩效监督联系起来。安全目标应与企业目标和风险要求一致。",
              "source_refs": [
                "CISA-CH03-EGIT-2830-2878",
                "CISA-CH03-POLICY-2940-3010"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "审计关注点",
              "content": "IS 审计师应评价治理结构是否明确、政策是否适当、责任是否落实、关键指标是否可用，以及治理活动是否实际运行。审计师不应替代管理层成为政策所有者或风险决策者。",
              "source_refs": [
                "CISA-CH03-EGIT-2830-2878"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "[Editorial Example] 安全委员会只汇报漏洞数量",
              "content": "如果委员会只统计漏洞总数，却不连接关键业务、整改时效和剩余风险，指标可能无法支持治理决策。审计应评价指标是否反映目标和风险，而不是只确认报表存在。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "boundary",
              "title": "治理评价与技术测试",
              "content": "治理审计关注方向、责任、决策和监督；具体防火墙、身份、密码和事件控制将在后续章节深入。治理层发现可引导技术审计范围，但不能替代技术证据。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "keypoints",
              "title": "关键要点",
              "content": "治理决定方向和问责，管理负责执行；政策体系把方向转成要求；组织结构明确决策权；企业架构协调局部与整体；审计提供独立评价而不接管治理。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-3160"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q5.5.1",
              "type": "single_choice",
              "question": "IS 审计师评价 EGIT 时，最不适当的角色是？",
              "correct_answer": 3,
              "explanation": "审计师应独立评价，不应成为被审计治理机制的责任所有者。",
              "source_refs": [
                "CISA-CH03-EGIT-2830-2878"
              ],
              "options": [
                "评价职责是否明确",
                "检查政策是否执行",
                "审查绩效信息",
                "代替管理层批准风险接受"
              ]
            },
            {
              "quiz_id": "q5.5.2",
              "type": "scenario",
              "question": "安全委员会每月收到大量技术指标，但无法说明其与业务目标的关系。治理问题是什么？",
              "correct_answer": "绩效信息没有与企业目标、风险和决策需要对齐，难以支持有效监督。",
              "explanation": "EGIT 要求价值、风险和绩效与业务方向相连。",
              "source_refs": [
                "CISA-CH03-EGIT-2745-2878"
              ]
            }
          ]
        }
      ]
    }
  ],
  "generation_warnings": [
    {
      "code": "PAGE_NUMBER_UNAVAILABLE",
      "severity": "medium",
      "message": "正文没有可靠逐段页码，使用原章节、小节和 Markdown 行区间。"
    },
    {
      "code": "TABLE_FLATTENING",
      "severity": "high",
      "message": "原书表格在 Markdown 中扁平化，本批对表格内容进行了语义重组，需原 PDF 复核。"
    },
    {
      "code": "FIGURE_UNAVAILABLE",
      "severity": "high",
      "message": "Figure 2.x、3.x 图形本体未可靠解析，未推测图中未写入正文的内容。"
    },
    {
      "code": "FONT_MAPPING_ARTIFACTS",
      "severity": "medium",
      "message": "存在 、ndings、exible 等字符污染，只有上下文确定时才规范化。"
    },
    {
      "code": "SOURCE_FORMULA_SIMPLIFICATION",
      "severity": "medium",
      "message": "风险、置信水平等公式按原书教学表达使用，未外推为通用精确模型。"
    }
  ],
  "manual_review_items": [
    {
      "id": "MR-B1-001",
      "severity": "high",
      "description": "对照原 PDF 复核 Tables 2.1–2.14 和 Chapter 3 的委员会、政策表格列关系。"
    },
    {
      "id": "MR-B1-002",
      "severity": "high",
      "description": "检查 Figure 2.x、3.1、3.2 等是否含有课程未覆盖的关键关系。"
    },
    {
      "id": "MR-B1-003",
      "severity": "medium",
      "description": "复核原书置信系数示例，避免将样本比例与统计置信水平过度等同。"
    },
    {
      "id": "MR-B1-004",
      "severity": "medium",
      "description": "复核 Discovery Sampling 中“发现一个错误即总体均为舞弊/异常”的表述强度。"
    },
    {
      "id": "MR-B1-005",
      "severity": "medium",
      "description": "确认 EGIT 治理与管理用语的中文统一译法。"
    }
  ],
  "batch_status": {
    "completed_chapters": [
      2,
      3,
      4,
      5
    ],
    "pending_chapters": [
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16
    ]
  }
}
