export const cisaGeneratedBatch1012 = {
  "chapters": [
    {
      "chapter_id": "10",
      "title": "测试、迁移与上线控制",
      "domain": "Domain 3",
      "source_chapter": "Chapter 6 - Information Systems Implementation",
      "source_line_range": "4608-5016",
      "learning_objectives": [
        "区分测试类型",
        "评价验收和缺陷",
        "比较切换策略",
        "理解上线后评审与配置发布"
      ],
      "sections": [
        {
          "section_id": "10.1",
          "title": "测试策略：不同层级回答不同问题",
          "blocks": [
            {
              "type": "paragraph",
              "title": "测试不是单一活动",
              "content": "原书列出单元、集成、系统、验收、回归、白盒、黑盒、Alpha、Beta 等测试。它们不是互相替代的名称，而是从对象、目的和参与者角度回答不同问题。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "单元、集成与系统测试",
              "content": "单元测试验证独立程序组件；集成测试验证组件和接口共同工作；系统测试评价完整系统是否满足规定要求。较低层测试通过不能证明端到端业务流程正确。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "白盒与黑盒",
              "content": "白盒测试依据内部代码和逻辑设计案例；黑盒测试从输入和预期输出评价功能，不依赖实现细节。二者关注面不同，可以结合。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "测试环境与生产环境",
              "content": "测试应尽可能代表生产条件，但不能未经保护复制敏感生产数据。环境差异、测试数据和配置都需要记录。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "测试通过等于没有缺陷",
              "content": "测试只能对已覆盖条件提供证据。范围不足、数据单一或预期结果错误都会形成未发现风险。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q10.1.1",
              "type": "single_choice",
              "question": "多个模块单独运行正常，但模块间数据传递失败。哪类测试最可能发现问题？",
              "correct_answer": 1,
              "explanation": "集成测试专门关注组件和接口协作。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "options": [
                "单元测试",
                "集成测试",
                "代码格式检查",
                "培训测试"
              ]
            }
          ]
        },
        {
          "section_id": "10.2",
          "title": "用户验收、回归与上线判断",
          "blocks": [
            {
              "type": "definition",
              "title": "用户验收测试",
              "content": "最终验收测试由业务用户确认系统是否满足业务需求和可接受标准。技术团队完成测试不能替代业务对流程和结果的确认。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "回归测试",
              "content": "系统修复或变更后，回归测试检查已有功能是否受到意外影响。变更越接近共享组件，回归范围通常越需要扩展。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "Alpha 与 Beta",
              "content": "Alpha 测试通常在开发组织控制环境中进行；Beta 测试由有限外部或实际用户在更接近真实环境下使用。两者不能替代正式验收和上线授权。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "缺陷与上线决策",
              "content": "并非所有缺陷都必须在上线前消除，但未解决缺陷应分类、评估影响、明确责任并获得适当风险接受。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "测试证据",
              "content": "审计应检查测试计划、案例、数据、预期结果、实际结果、缺陷、复测、批准和需求覆盖。",
              "source_refs": [
                "CISA-CH06-TEST"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q10.2.1",
              "type": "scenario",
              "question": "开发团队表示所有技术测试通过，但业务用户尚未确认关键结算流程。可以上线吗？",
              "correct_answer": "不能仅凭技术测试决定；关键业务需求需要适当用户验收和授权。",
              "explanation": "验收关注业务适用性，与技术测试目的不同。",
              "source_refs": [
                "CISA-CH06-TEST"
              ]
            }
          ]
        },
        {
          "section_id": "10.3",
          "title": "系统迁移与切换策略",
          "blocks": [
            {
              "type": "comparison",
              "title": "并行、分阶段与直接切换",
              "content": "并行切换让新旧系统同时运行，风险较低但成本和对账负担高；分阶段切换按模块或地点推进，便于控制影响但接口复杂；直接切换速度快、成本较低，但失败时业务影响最大。",
              "source_refs": [
                "CISA-CH06-MIGRATION"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "迁移控制链",
              "content": "迁移需要数据映射、清洗、转换、完整性验证、授权、试运行、对账、异常处理和回退。迁移成功不能只以程序无报错判断，还需证明业务记录完整准确。",
              "source_refs": [
                "CISA-CH06-MIGRATION"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "并行结果不一致",
              "content": "新旧系统并行期间结果不同，团队不能随意选择“看起来正确”的一方，应按预设对账规则定位数据、逻辑或时间差异。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "boundary",
              "title": "回退计划",
              "content": "回退不是一句“恢复旧系统”，还要明确触发条件、数据同步、责任人、时间限制和业务沟通。",
              "source_refs": [
                "CISA-CH06-MIGRATION"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "直接切换一定错误",
              "content": "直接切换风险较高，但在适当场景和充分准备下仍可能被选择。审计判断应基于业务影响和控制，而不是绝对禁止。",
              "source_refs": [
                "CISA-CH06-MIGRATION"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q10.3.1",
              "type": "single_choice",
              "question": "哪种切换方式通常提供最强的新旧结果比较能力？",
              "correct_answer": 0,
              "explanation": "并行运行允许同期比较，但成本更高。",
              "source_refs": [
                "CISA-CH06-MIGRATION"
              ],
              "options": [
                "并行切换",
                "直接切换",
                "无计划切换",
                "仅培训"
              ]
            }
          ]
        },
        {
          "section_id": "10.4",
          "title": "上线后评审、配置与发布管理",
          "blocks": [
            {
              "type": "definition",
              "title": "上线后评审",
              "content": "上线后评审检查系统是否实现预期目标、成本和收益，控制是否有效，遗留问题是否得到处理，以及是否需要改进。",
              "source_refs": [
                "CISA-CH06-PIR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "配置管理与发布管理",
              "content": "配置管理识别并控制系统组件、版本和基线；发布管理计划、批准和部署一组变更。配置准确性为发布和故障恢复提供基础。",
              "source_refs": [
                "CISA-CH06-CONFIG"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "受控发布",
              "content": "发布应经过构建、测试、批准、部署、验证和必要的回退。职责分离有助于防止开发人员未经授权直接改变生产环境。",
              "source_refs": [
                "CISA-CH06-CONFIG"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "上线不是项目终点",
              "content": "系统进入生产后仍需监控、支持、缺陷处理和收益验证。项目关闭不应导致未解决风险失去责任人。",
              "source_refs": [
                "CISA-CH06-PIR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "配置清单只是资产清单",
              "content": "配置管理还关注组件关系、版本、状态和变更历史，不只是设备数量。",
              "source_refs": [
                "CISA-CH06-CONFIG"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q10.4.1",
              "type": "scenario",
              "question": "上线成功后项目立即关闭，没有验证预期收益和遗留问题。缺少什么活动？",
              "correct_answer": "上线后评审。",
              "explanation": "上线后评审用于确认目标、控制和改进事项。",
              "source_refs": [
                "CISA-CH06-PIR"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "测试从组件、接口、系统到业务验收逐层提供证据；迁移需要数据验证和回退；上线后评审确认价值与控制；配置和发布管理维持生产环境的完整性。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q10.c1",
          "type": "scenario",
          "question": "新系统测试充分，但迁移后历史余额不一致。问题为何不能被“测试通过”覆盖？",
          "correct_answer": "功能测试和数据迁移验证是不同控制目标；需要对迁移数据完整性和对账单独取证。",
          "explanation": "不同测试和控制提供不同保证。",
          "source_refs": [
            "CISA-CH06-TEST",
            "CISA-CH06-MIGRATION"
          ]
        }
      ],
      "generation_warnings": [
        "原书测试阶段图和切换图未解析。"
      ],
      "manual_review_items": [
        "复核 sociability test 的原文定义和译法。"
      ]
    },
    {
      "chapter_id": "11",
      "title": "IT 运行控制",
      "domain": "Domain 4",
      "source_chapter": "Chapter 7 - Information Systems Operations",
      "source_line_range": "5017-5748",
      "learning_objectives": [
        "管理技术资产",
        "理解性能和作业控制",
        "区分事件与问题",
        "评价变更和日志"
      ],
      "sections": [
        {
          "section_id": "11.1",
          "title": "技术组件、资产与影子 IT",
          "blocks": [
            {
              "type": "paragraph",
              "title": "运行控制的对象",
              "content": "原书从服务器、存储、终端和其他技术组件开始，强调运行审计需要知道组织拥有什么、由谁负责、如何配置和使用。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "IT 资产管理",
              "content": "IT 资产管理覆盖资产获取、登记、配置、使用、维护和处置。完整资产信息是补丁、许可、容量和事件响应的基础。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "影子 IT",
              "content": "影子 IT 是未经正式批准或管理的技术、应用或服务。它可能满足业务快速需求，但绕过采购、安全、备份、隐私和退出控制。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "资产到控制",
              "content": "资产清单应与所有者、配置、关键性、位置、许可和生命周期状态连接。发现未知资产后，还需确定业务用途和责任，而不是只加入表格。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "自动发现等于资产管理",
              "content": "扫描工具能发现部分设备和软件，但不能自动确认业务所有权、数据分类和处置责任。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q11.1.1",
              "type": "scenario",
              "question": "扫描发现一个云端数据库，但资产台账没有记录。首要后续动作是什么？",
              "correct_answer": "确认业务用途、所有者、数据和风险，并纳入治理。",
              "explanation": "仅记录 IP 或名称不足以管理未知资产。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ]
            }
          ]
        },
        {
          "section_id": "11.2",
          "title": "性能、容量与作业调度",
          "blocks": [
            {
              "type": "mechanism",
              "title": "性能管理",
              "content": "性能管理通过基线、指标、趋势和阈值识别资源瓶颈。瞬时高负载不一定是问题，持续趋势和业务影响更重要。",
              "source_refs": [
                "CISA-CH07-PERFORMANCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "容量管理",
              "content": "容量管理确保处理、存储和网络资源能够满足当前与未来需求，同时避免长期过度配置。它需要结合业务增长和服务目标。",
              "source_refs": [
                "CISA-CH07-PERFORMANCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "作业调度",
              "content": "作业调度控制批处理任务的顺序、依赖、时间和异常处理。关键作业需要运行日志、完成检查、失败告警和重启规则。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "作业完成但业务不完整",
              "content": "批处理显示成功，但上游文件少了一批数据。仅检查程序退出码无法发现业务完整性问题，还需要记录数、控制总数或对账。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "boundary",
              "title": "容量与韧性",
              "content": "容量不足会影响服务，但冗余和灾难恢复属于更广的韧性设计，将在第 12 章展开。",
              "source_refs": [
                "CISA-CH07-PERFORMANCE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q11.2.1",
              "type": "single_choice",
              "question": "哪项最能发现批处理输入不完整？",
              "correct_answer": 2,
              "explanation": "控制总数或记录数对账关注业务完整性。",
              "source_refs": [
                "CISA-CH07-COMPONENT"
              ],
              "options": [
                "只检查服务器开机",
                "只检查程序启动",
                "比较预期和实际记录总数",
                "增加屏幕亮度"
              ]
            }
          ]
        },
        {
          "section_id": "11.3",
          "title": "事件、问题与服务级别",
          "blocks": [
            {
              "type": "comparison",
              "title": "事件与问题",
              "content": "事件管理目标是尽快恢复服务；问题管理寻找重复事件的根本原因并防止复发。关闭事件不代表根本问题已经解决。",
              "source_refs": [
                "CISA-CH07-INCIDENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "事件处理流程",
              "content": "事件需要记录、分类、优先级、分派、升级、恢复、沟通和关闭验证。优先级应结合影响和紧急程度，而不是仅按报告顺序。",
              "source_refs": [
                "CISA-CH07-INCIDENT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "服务级别管理",
              "content": "服务级别管理把业务需要转化为服务目标，并监控实际表现。服务指标应反映用户和业务结果。",
              "source_refs": [
                "CISA-CH07-SLM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "事件管理与安全事件响应",
              "content": "一般 IT 事件管理关注服务恢复；涉及攻击、证据和法律问题时，需要进入第 16 章的安全事件响应流程。两者应有明确转接条件。",
              "source_refs": [
                "CISA-CH07-INCIDENT"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "快速关闭工单就是高质量",
              "content": "过早关闭可能掩盖复发和用户影响。应验证恢复并分析趋势。",
              "source_refs": [
                "CISA-CH07-INCIDENT"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q11.3.1",
              "type": "scenario",
              "question": "同一故障每周重复发生，每次都在十分钟内恢复。最缺少什么？",
              "correct_answer": "问题管理和根因处理。",
              "explanation": "快速恢复满足事件目标，但不能替代消除重复原因。",
              "source_refs": [
                "CISA-CH07-INCIDENT"
              ]
            }
          ]
        },
        {
          "section_id": "11.4",
          "title": "变更、补丁、配置与日志",
          "blocks": [
            {
              "type": "mechanism",
              "title": "受控变更",
              "content": "变更管理应包括申请、影响和风险评估、授权、测试、实施、验证和回退。紧急变更可简化事前流程，但需要记录和事后复核。",
              "source_refs": [
                "CISA-CH07-CHANGE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "变更、补丁与配置",
              "content": "变更管理控制生产环境修改；补丁管理聚焦识别、评估、测试和部署厂商修复；配置管理维护组件和基线。三者相互依赖但不能混用。",
              "source_refs": [
                "CISA-CH07-CHANGE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "日志生命周期",
              "content": "日志管理包括确定记录内容、收集、传输、时间同步、保护、保存、分析和处置。日志需要防止未授权修改，并与调查和监控目标对应。",
              "source_refs": [
                "CISA-CH07-LOG"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "记录更多不一定更好",
              "content": "过量日志会增加成本和噪声；记录不足又无法追踪事件。日志范围应由风险、法律和业务需求决定。",
              "source_refs": [
                "CISA-CH07-LOG"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "紧急变更不需要审批",
              "content": "紧急流程是加速控制，不是取消责任。事后评审用于检查合理性和结果。",
              "source_refs": [
                "CISA-CH07-CHANGE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q11.4.1",
              "type": "single_choice",
              "question": "紧急变更完成后最重要的补充控制是什么？",
              "correct_answer": 1,
              "explanation": "事后复核用于确认变更必要、适当且记录完整。",
              "source_refs": [
                "CISA-CH07-CHANGE"
              ],
              "options": [
                "删除记录",
                "及时事后复核",
                "永久绕过测试",
                "由开发人员自行关闭"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "运行控制从可见的资产和责任开始，借助性能、容量和作业控制维持服务，通过事件与问题管理恢复并改进，再以变更、配置、补丁和日志保护生产环境的稳定与可追溯性。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q11.c1",
          "type": "scenario",
          "question": "系统频繁故障、每次快速恢复、变更记录不全且资产关系未知。为什么不能只提高服务台响应速度？",
          "correct_answer": "问题涉及根因、变更和配置可见性，响应速度只解决局部恢复。",
          "explanation": "运行控制需要多个过程协同。",
          "source_refs": [
            "CISA-CH07-INCIDENT",
            "CISA-CH07-CHANGE",
            "CISA-CH07-COMPONENT"
          ]
        }
      ],
      "generation_warnings": [
        "原书网络管理工具和数据库结构图未展开。"
      ],
      "manual_review_items": [
        "复核 Change Management 标题在 Markdown 中的行定位。"
      ]
    },
    {
      "chapter_id": "12",
      "title": "业务连续性与灾难恢复",
      "domain": "Domain 4",
      "source_chapter": "Chapter 8 - Business Resilience",
      "source_line_range": "5749-6372",
      "learning_objectives": [
        "执行 BIA",
        "评价备份恢复",
        "区分 BCP/DRP/RTO/RPO",
        "选择站点和测试"
      ],
      "sections": [
        {
          "section_id": "12.1",
          "title": "业务影响分析：先确定必须恢复什么",
          "blocks": [
            {
              "type": "definition",
              "title": "业务影响分析",
              "content": "业务影响分析（BIA）识别关键业务过程、依赖资源、中断影响和可接受中断时间，为连续性和恢复策略提供依据。",
              "source_refs": [
                "CISA-CH08-BIA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "BIA 信息链",
              "content": "流程所有者识别关键活动和依赖，分析不同中断持续时间的财务、运营、法律和声誉影响，再确定恢复优先级和目标。技术系统重要性应从业务影响推导。",
              "source_refs": [
                "CISA-CH08-BIA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "BIA 与风险评估",
              "content": "BIA 主要回答中断会造成什么影响以及多快需要恢复；风险评估回答哪些事件可能发生及其可能性。两者相互支持但目的不同。",
              "source_refs": [
                "CISA-CH08-BIA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "共享依赖",
              "content": "两个看似独立的业务流程都依赖同一身份服务。若 BIA 只逐个分析应用，可能低估共享服务中断的集中影响。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "所有系统都要求立即恢复",
              "content": "恢复目标应由业务影响和成本决定。统一最高等级会导致策略不可执行且成本失控。",
              "source_refs": [
                "CISA-CH08-BIA"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q12.1.1",
              "type": "single_choice",
              "question": "确定系统恢复优先级的最可靠基础是什么？",
              "correct_answer": 2,
              "explanation": "恢复优先级应来自关键业务过程和中断影响。",
              "source_refs": [
                "CISA-CH08-BIA"
              ],
              "options": [
                "设备价格",
                "开发语言",
                "业务影响分析",
                "管理员偏好"
              ]
            }
          ]
        },
        {
          "section_id": "12.2",
          "title": "备份、恢复与数据可用性",
          "blocks": [
            {
              "type": "comparison",
              "title": "完整、增量与差异备份",
              "content": "完整备份复制全部选定数据；增量备份保存自上次任何备份后的变化，备份快但恢复可能需要多组介质；差异备份保存自上次完整备份后的变化，恢复通常比增量简单但备份量逐日增加。",
              "source_refs": [
                "CISA-CH08-BACKUP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "备份控制链",
              "content": "有效备份需要定义范围、频率、保留、介质保护、异地存放、加密、访问和恢复测试。备份作业显示成功不能证明数据可恢复。",
              "source_refs": [
                "CISA-CH08-BACKUP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "备份与高可用",
              "content": "备份用于恢复数据，不自动提供不中断服务；集群和冗余可以提高可用性，但错误或恶意删除也可能同步，因此仍需要独立备份。",
              "source_refs": [
                "CISA-CH08-BACKUP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "不可恢复的成功备份",
              "content": "备份任务每天成功，但加密密钥未被保存，灾难时无法解密。这说明恢复测试必须覆盖完整恢复链。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "keypoints",
              "title": "审计证据",
              "content": "检查备份日志、异常处理、介质清单、异地保护、恢复测试结果和测试中发现问题的整改。",
              "source_refs": [
                "CISA-CH08-BACKUP"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q12.2.1",
              "type": "scenario",
              "question": "备份日志持续成功，但从未做恢复测试。可以认为恢复能力有效吗？",
              "correct_answer": "不能。需要通过恢复测试验证数据、介质、密钥和程序可用。",
              "explanation": "备份完成与可恢复是两个不同控制目标。",
              "source_refs": [
                "CISA-CH08-BACKUP"
              ]
            }
          ]
        },
        {
          "section_id": "12.3",
          "title": "BCP、DRP 与恢复目标",
          "blocks": [
            {
              "type": "comparison",
              "title": "BCP 与 DRP",
              "content": "业务连续性计划（BCP）关注在中断期间维持或恢复关键业务；灾难恢复计划（DRP）更集中于 IT 设施、系统和数据恢复。DRP 是业务连续性安排的重要组成部分。",
              "source_refs": [
                "CISA-CH08-BCP",
                "CISA-CH08-DRP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "RTO 与 RPO",
              "content": "恢复时间目标（RTO）表示中断后恢复服务的目标时间；恢复点目标（RPO）表示可接受的数据丢失时间范围。二者应来自 BIA，并影响技术和成本。",
              "source_refs": [
                "CISA-CH08-RTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "目标到方案",
              "content": "较短 RTO 通常需要更快速的设施、自动化和预置资源；较短 RPO 需要更频繁复制或备份。目标越严格，成本通常越高，因此必须与业务影响平衡。",
              "source_refs": [
                "CISA-CH08-RTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "目标不是承诺本身",
              "content": "写出 RTO/RPO 不证明能够实现。组织还需配置方案、人员、依赖和测试，并验证实际恢复时间和数据点。",
              "source_refs": [
                "CISA-CH08-RTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "RTO 是可丢失数据量",
              "content": "RTO 关注恢复时间；RPO 关注数据恢复点。二者不可互换。",
              "source_refs": [
                "CISA-CH08-RTO"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q12.3.1",
              "type": "single_choice",
              "question": "业务最多允许丢失 15 分钟交易数据，这对应什么目标？",
              "correct_answer": 1,
              "explanation": "RPO 表示可接受的数据丢失时间窗口。",
              "source_refs": [
                "CISA-CH08-RTO"
              ],
              "options": [
                "RTO",
                "RPO",
                "SLA 响应时间",
                "备份保留期"
              ]
            }
          ]
        },
        {
          "section_id": "12.4",
          "title": "恢复站点与连续性测试",
          "blocks": [
            {
              "type": "comparison",
              "title": "热、温、冷站点",
              "content": "热站点预置设备和数据，恢复较快、成本较高；温站点具有部分设施，需要进一步配置；冷站点主要提供场地和基础条件，恢复时间最长。镜像站点提供更接近实时的能力。",
              "source_refs": [
                "CISA-CH08-SITE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "测试方法的强度",
              "content": "清单复核和结构化走查风险较低；桌面推演检验角色和决策；模拟和平行测试更接近运行；全面中断测试最真实但业务风险最高。测试方法应循序渐进并与风险匹配。",
              "source_refs": [
                "CISA-CH08-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "测试后的改进",
              "content": "测试应记录实际时间、失败步骤、依赖、人员表现和数据结果，并更新计划、培训和资源。只完成演练而不整改，不能形成持续改进。",
              "source_refs": [
                "CISA-CH08-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "第三方恢复能力",
              "content": "依赖供应商时，应评价其恢复目标、测试证据、资源冲突和客户优先级。合同承诺不能替代实际能力验证。",
              "source_refs": [
                "CISA-CH08-DRP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "最昂贵站点一定最好",
              "content": "站点选择应与 RTO、RPO、业务影响和预算匹配。过度方案会浪费资源，低配方案则无法实现目标。",
              "source_refs": [
                "CISA-CH08-SITE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q12.4.1",
              "type": "scenario",
              "question": "组织每年只阅读一次 BCP 文档，没有角色演练或技术恢复。主要不足是什么？",
              "correct_answer": "无法验证人员决策、依赖和实际恢复能力。",
              "explanation": "文件复核只能检查文档存在，不能证明计划可执行。",
              "source_refs": [
                "CISA-CH08-TEST"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "业务韧性从 BIA 确定关键过程和恢复目标，以备份、冗余、BCP 和 DRP 建立能力，再通过不同强度的测试验证并改进。恢复目标、方案和成本必须相互一致。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q12.c1",
          "type": "scenario",
          "question": "组织购买热站点，但关键供应商和身份服务不在恢复范围内。为何仍可能无法达到 RTO？",
          "correct_answer": "恢复依赖未被完整识别，单个站点能力不能补偿端到端依赖缺失。",
          "explanation": "BIA 和计划必须覆盖共享服务与第三方依赖。",
          "source_refs": [
            "CISA-CH08-BIA",
            "CISA-CH08-SITE"
          ]
        }
      ],
      "generation_warnings": [
        "备份容量和恢复站点比较表需原 PDF 复核。"
      ],
      "manual_review_items": [
        "复核各测试方式的原书排序和术语。"
      ]
    }
  ],
  "generation_warnings": [],
  "manual_review_items": [],
  "batch_status": {
    "completed_chapters": [
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "pending_chapters": [
      13,
      14,
      15,
      16
    ],
    "publication_status": "experimental_draft",
    "human_review_required": true
  }
}
