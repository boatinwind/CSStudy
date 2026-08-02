export const cisaGeneratedBatch69 = {
  "chapters": [
    {
      "chapter_id": "6",
      "title": "企业风险、隐私与数据治理",
      "domain": "Domain 2",
      "source_chapter": "Chapter 3 - IT Governance",
      "source_line_range": "3167-3527",
      "learning_objectives": [
        "理解 ERM 闭环",
        "区分风险分析与风险处理",
        "解释隐私生命周期",
        "评价数据治理与分类"
      ],
      "sections": [
        {
          "section_id": "6.1",
          "title": "企业风险管理：把风险放回业务目标中",
          "blocks": [
            {
              "type": "paragraph",
              "title": "风险管理的组织语境",
              "content": "企业风险管理（Enterprise Risk Management，ERM）不是由某一个安全团队单独维护的风险清单。原书把它放在企业 IT 治理之后，强调风险管理需要与组织目标、治理结构和决策过程连接。只有先明确组织希望实现什么，才能判断哪些不确定性会妨碍目标、哪些机会值得承担风险。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "风险管理过程",
              "content": "风险管理通常包括建立环境、识别风险、分析风险、评价优先级、选择处理方式以及持续监控。风险识别关注可能发生什么；风险分析关注可能性和影响；风险评价决定风险是否需要处理以及处理顺序。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从风险识别到风险处置",
              "content": "风险管理形成一个闭环：业务目标确定评价基准，资产、流程和依赖关系帮助识别风险，定性或定量分析形成优先级，管理层结合风险偏好选择降低、避免、接受或转移，随后通过指标和复核检查剩余风险是否仍在可接受范围。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "审计师的角色边界",
              "content": "IS 审计师可以评价风险管理过程是否完整、方法是否一致、重大风险是否得到适当升级，但不应替代业务管理层承担风险所有权，也不应替管理层决定风险偏好。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "风险登记完成等于风险管理完成",
              "content": "风险登记册只是记录载体。若没有责任人、处置计划、期限、剩余风险判断和持续监控，风险仍可能停留在描述层面。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q6.1.1",
              "type": "scenario",
              "question": "某部门建立了风险清单，但没有责任人、处置期限或复核机制。最核心的缺陷是什么？",
              "correct_answer": "风险管理没有形成从识别到处置和监控的闭环。",
              "explanation": "风险清单只能说明已识别事项，不能证明风险已经被管理。",
              "source_refs": [
                "CISA-CH03-ERM"
              ]
            }
          ]
        },
        {
          "section_id": "6.2",
          "title": "风险分析、风险偏好与处理选择",
          "blocks": [
            {
              "type": "comparison",
              "title": "定性与定量分析",
              "content": "定性分析使用高、中、低等等级表达风险，便于快速比较，但容易受评分口径和判断差异影响。定量分析尝试使用数值估计概率、损失或成本，更便于成本效益判断，但依赖可靠数据和假设。两种方法可以结合使用。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "风险偏好与风险容忍度",
              "content": "风险偏好反映组织为实现目标愿意承担的总体风险水平；风险容忍度把这种意愿落实到具体业务或指标的可接受偏差。原书强调风险处理不能脱离组织风险文化和承受能力。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "四类风险处理",
              "content": "降低通过控制减少可能性或影响；避免通过停止或改变活动消除相关暴露；转移通过合同、保险或第三方分担部分后果；接受是在充分了解风险后决定不再增加处理措施。接受不是忽略，而是明确的管理决定。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "处理方案的比较",
              "content": "某低价值内部工具存在短暂中断风险。若修复成本远高于损失，管理层可能接受风险；若工具支撑关键交易，则可能通过冗余和恢复机制降低风险；若服务由第三方提供，还可以在合同中分配部分责任，但组织仍需承担业务连续性责任。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "keypoints",
              "title": "判断重点",
              "content": "处理选择应考虑风险水平、控制成本、法律和合同义务、业务影响以及剩余风险；不能仅依据技术团队的便利性。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q6.2.1",
              "type": "single_choice",
              "question": "管理层明知某风险存在，评估其影响可接受并正式记录不追加控制，这属于哪种处理？",
              "correct_answer": 1,
              "explanation": "这是经过判断后的风险接受，不是风险遗漏。",
              "source_refs": [
                "CISA-CH03-ERM"
              ],
              "options": [
                "风险避免",
                "风险接受",
                "风险转移",
                "风险检测"
              ]
            }
          ]
        },
        {
          "section_id": "6.3",
          "title": "隐私计划：从法规要求到数据处理控制",
          "blocks": [
            {
              "type": "paragraph",
              "title": "隐私不是单一技术控制",
              "content": "原书把隐私计划放在治理和法规遵循的语境中。隐私保护不仅涉及加密或访问控制，还涉及收集目的、数据主体权利、使用限制、披露、保存期限、跨境处理以及组织问责。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "隐私计划",
              "content": "隐私计划是一组用于识别个人信息、明确合法处理目的、建立责任、实施保护措施并监督持续遵循的治理与控制活动。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "隐私生命周期",
              "content": "审计隐私计划时，应沿数据生命周期追踪：数据从何处收集、为什么收集、谁可以使用、是否向第三方披露、保存多久、如何更正或删除、最终如何处置。每个阶段都需要与政策、通知、同意、合同和技术控制相对应。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "隐私与信息安全",
              "content": "信息安全侧重机密性、完整性和可用性；隐私进一步关注个人信息是否以适当目的和方式被处理。数据即使被严密加密，也可能因超出原始目的使用而构成隐私治理问题。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "boundary",
              "title": "法规名称与适用性",
              "content": "原书列举隐私相关法规和术语，但具体法规是否适用于某组织取决于司法辖区、业务类型和数据处理活动。本课程不在附件之外扩展最新法规要求。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q6.3.1",
              "type": "scenario",
              "question": "一家公司对个人数据进行了强加密，但将数据用于未告知的营销分析。为什么仍可能存在隐私问题？",
              "correct_answer": "安全控制不能替代处理目的、透明度和使用限制要求。",
              "explanation": "隐私评价不仅检查数据是否被保护，还检查数据为何以及如何被使用。",
              "source_refs": [
                "CISA-CH03-PRIVACY"
              ]
            }
          ]
        },
        {
          "section_id": "6.4",
          "title": "数据治理与分类：让责任和保护强度相匹配",
          "blocks": [
            {
              "type": "definition",
              "title": "数据治理",
              "content": "数据治理通过角色、政策、标准和决策机制，明确数据的所有权、质量、分类、使用、保存和处置责任。它关注谁有权作出数据决策，以及这些决策如何被执行和监督。",
              "source_refs": [
                "CISA-CH03-DATA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "数据分类的控制逻辑",
              "content": "分类首先识别数据价值、敏感性和法律要求，再为不同等级规定访问、传输、存储、备份、共享和销毁要求。分类标签只有与实际控制联动，才具有治理意义。",
              "source_refs": [
                "CISA-CH03-DATA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "数据所有者与保管者",
              "content": "数据所有者通常负责确定分类和访问要求；数据保管者负责按照要求运行存储、备份和技术控制。二者职责不同，不能因为 IT 部门保存数据，就默认 IT 部门拥有业务数据的最终决策权。",
              "source_refs": [
                "CISA-CH03-DATA"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "分类失效场景",
              "content": "某文档被标记为机密，但仍允许通过个人邮箱发送，说明标签没有转化为传输限制、访问审批或监控规则。审计应同时检查分类规则和执行控制。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "分类越细越成熟",
              "content": "分类层级过多可能导致人员无法稳定判断。有效分类应足够区分风险，又能被一致理解和执行。",
              "source_refs": [
                "CISA-CH03-DATA"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q6.4.1",
              "type": "single_choice",
              "question": "哪项最能证明数据分类制度实际有效？",
              "correct_answer": 2,
              "explanation": "分类需要驱动访问、传输和保存等具体控制。",
              "source_refs": [
                "CISA-CH03-DATA"
              ],
              "options": [
                "分类政策篇幅很长",
                "所有数据都标为最高级",
                "分类结果与访问和传输控制联动",
                "分类由 IT 部门单独决定"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "企业风险管理把风险与目标、责任和决策连接；隐私计划沿个人数据生命周期建立合法处理和保护；数据治理通过所有权、分类和控制联动把原则落实到日常使用。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q6.c1",
          "type": "scenario",
          "question": "组织对所有风险统一要求“立即消除”，这一做法有什么问题？",
          "correct_answer": "忽略风险偏好、成本效益和不同处理方式，且现实中无法消除所有风险。",
          "explanation": "风险管理需要选择与业务目标和承受能力相匹配的处理方式。",
          "source_refs": [
            "CISA-CH03-ERM"
          ]
        }
      ],
      "generation_warnings": [
        "原书隐私法规表格在 Markdown 中可能扁平化，未扩展外部法规细节。"
      ],
      "manual_review_items": [
        "复核原书风险分析方法和隐私术语表的行列对应。"
      ]
    },
    {
      "chapter_id": "7",
      "title": "IT 资源与服务提供者管理",
      "domain": "Domain 2",
      "source_chapter": "Chapter 4 - IT Management",
      "source_line_range": "3528-3957",
      "learning_objectives": [
        "评价 IT 人力和财务资源",
        "理解外包尽调",
        "审计合同与 SLA",
        "评价绩效和质量"
      ],
      "sections": [
        {
          "section_id": "7.1",
          "title": "IT 资源管理：能力、成本与职责的平衡",
          "blocks": [
            {
              "type": "paragraph",
              "title": "资源管理的审计视角",
              "content": "IT 资源不仅包括硬件和软件，也包括人员、预算、知识和外部服务。原书将人力资源管理、IT 管理和财务管理放在同一主题下，说明资源决策必须同时服务业务目标、风险控制和持续运行。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "人员生命周期控制",
              "content": "人员管理应覆盖招聘和背景核验、岗位职责、培训、绩效、岗位变动、离职和继任安排。访问权限应随岗位变化及时调整，关键岗位还需要职责分离、强制休假或轮岗等控制。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "集中与分散的 IT 管理",
              "content": "集中管理有利于统一标准、规模效益和控制；分散管理更接近业务需求，但可能导致重复投资和控制不一致。审计重点不是固定选择一种结构，而是评价结构是否与组织规模、业务模式和治理要求匹配。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "预算不是唯一绩效指标",
              "content": "控制成本需要透明和授权，但仅以削减成本评价 IT 可能牺牲可靠性、安全和服务质量。财务管理应结合业务价值和风险。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "技术人员充足就不存在资源风险",
              "content": "技能结构、关键人员依赖、知识留存和继任能力同样重要。人数充足不代表能力与业务需求匹配。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q7.1.1",
              "type": "scenario",
              "question": "关键系统只有一名管理员了解恢复流程。即使人员数量总体充足，仍存在哪类资源风险？",
              "correct_answer": "关键人员依赖和知识连续性风险。",
              "explanation": "资源管理需要评价技能分布和继任安排，而非只看总人数。",
              "source_refs": [
                "CISA-CH04-RESOURCE"
              ]
            }
          ]
        },
        {
          "section_id": "7.2",
          "title": "服务提供者获取：外包前先理解责任",
          "blocks": [
            {
              "type": "definition",
              "title": "外包决策",
              "content": "外包是由外部服务提供者承担部分 IT 活动。原书要求在外包前评价业务需求、成本、能力、风险、合规、服务连续性和供应商状况。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从需求到选择",
              "content": "外包过程应先定义服务需求和控制要求，再识别候选供应商、进行尽调、比较方案、审批选择并签订合同。若需求定义不清，后续 SLA 很难弥补范围模糊。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "尽调关注点",
              "content": "供应商的财务稳定性、专业能力、人员和设施、信息安全、合规能力、历史表现、分包安排、灾难恢复和退出能力都可能影响选择。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "外包不转移最终责任",
              "content": "服务可以外包，管理责任和业务风险不能完全外包。组织仍需确定目标、监督服务、处理异常并确保法律和合同要求得到满足。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "低价方案的隐性风险",
              "content": "供应商报价最低，但不允许审计、没有明确恢复目标且数据退出格式不清。即使短期成本较低，也可能形成监督、连续性和供应商锁定风险。",
              "source_refs": [],
              "origin": "editorial_example"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q7.2.1",
              "type": "single_choice",
              "question": "外包评估中，哪项最能降低未来供应商锁定风险？",
              "correct_answer": 3,
              "explanation": "明确数据返还、迁移协助和终止安排有助于退出。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "options": [
                "只比较首年价格",
                "减少服务指标",
                "允许无限期自动续约",
                "明确退出和数据返还条款"
              ]
            }
          ]
        },
        {
          "section_id": "7.3",
          "title": "合同、SLA 与持续监督",
          "blocks": [
            {
              "type": "comparison",
              "title": "合同与 SLA",
              "content": "合同规定总体权利、义务、保密、责任、审计权和终止条件；SLA 将服务质量转化为可衡量指标，如可用性、响应时间和问题解决时限。SLA 应支持合同目标，而不是独立存在。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "服务监控闭环",
              "content": "组织应收集服务指标、检查例外和趋势、召开服务评审、跟踪整改并在重大偏差时升级。只接收供应商月报但不验证数据，不足以证明监督有效。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "第三方审计报告",
              "content": "第三方审计报告可以提供对供应商控制的独立信息，但使用者仍需检查报告范围、期间、例外、补充用户控制和自身服务是否在覆盖范围内。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "报告不能替代组织控制",
              "content": "供应商报告可能只覆盖部分系统或期间，也可能要求客户实施特定控制。组织不能因为获得报告就停止本地风险评估和监督。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "SLA 达标等于风险可接受",
              "content": "指标可能设计不完整。例如总体可用性达标，仍可能在关键业务时段发生中断。指标需要与业务影响对应。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q7.3.1",
              "type": "scenario",
              "question": "供应商提供无保留意见的控制报告，但报告期间早于当前服务变更。审计人员应如何处理？",
              "correct_answer": "检查变更后的控制覆盖和桥接信息，不能直接把旧报告当作当前保证。",
              "explanation": "报告的范围和期间必须与当前服务风险匹配。",
              "source_refs": [
                "CISA-CH04-OUTSOURCE"
              ]
            }
          ]
        },
        {
          "section_id": "7.4",
          "title": "绩效度量、质量保证与持续改进",
          "blocks": [
            {
              "type": "definition",
              "title": "绩效指标",
              "content": "绩效指标将目标转化为可观察结果。原书要求指标具有相关性、可测量性、一致性和可操作性，并能够支持管理决策。",
              "source_refs": [
                "CISA-CH04-PERFORMANCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从目标到指标",
              "content": "先明确业务和服务目标，再选择能够反映结果和过程的指标，设定基线和目标值，持续收集数据并分析偏差。指标产生异常后，应触发调查和改进，而不是只用于展示。",
              "source_refs": [
                "CISA-CH04-PERFORMANCE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "质量保证与质量管理",
              "content": "质量保证偏向评价过程是否按标准执行，并预防缺陷；质量管理覆盖更广，包括质量规划、控制、保证和持续改进。两者都不应等同于最终检查。",
              "source_refs": [
                "CISA-CH04-QUALITY"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "指标反作用",
              "content": "服务台以“关闭工单数量”作为唯一绩效指标，人员可能过早关闭问题以提高数字。有效指标还需要结合重新打开率、解决质量和用户影响。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "keypoints",
              "title": "指标审计判断",
              "content": "审计应检查指标定义、数据来源、计算方法、责任人、阈值、报告对象和异常后的行动。",
              "source_refs": [
                "CISA-CH04-PERFORMANCE"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q7.4.1",
              "type": "single_choice",
              "question": "哪个指标设计最可能导致不当行为？",
              "correct_answer": 0,
              "explanation": "单一数量指标可能鼓励牺牲质量。",
              "source_refs": [
                "CISA-CH04-PERFORMANCE"
              ],
              "options": [
                "只按关闭工单数量奖励",
                "结合响应、质量和复发率",
                "设置指标责任人",
                "定期复核指标"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "IT 资源管理关注能力、成本和连续性；外包从需求、尽调和合同开始，并通过 SLA、审计报告和持续监控形成闭环；绩效指标和质量管理应服务业务结果，而不是制造表面达标。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q7.c1",
          "type": "scenario",
          "question": "供应商所有 SLA 均达标，但业务连续两次在月底结算时中断。最合理的结论是什么？",
          "correct_answer": "现有指标可能未覆盖关键业务时段或业务结果，需要重新评价 SLA 设计。",
          "explanation": "指标达标并不自动证明服务满足业务目标。",
          "source_refs": [
            "CISA-CH04-OUTSOURCE",
            "CISA-CH04-PERFORMANCE"
          ]
        }
      ],
      "generation_warnings": [
        "第三方报告类型和合同条款表格需与原 PDF 复核。"
      ],
      "manual_review_items": [
        "复核外包风险降低选项及第三方报告分类。"
      ]
    },
    {
      "chapter_id": "8",
      "title": "项目治理与商业论证",
      "domain": "Domain 3",
      "source_chapter": "Chapter 5 - Information Systems Acquisition and Development",
      "source_line_range": "3958-4232",
      "learning_objectives": [
        "理解项目治理角色",
        "区分 OBS 与 WBS",
        "评价估算方法",
        "审计商业论证和可行性"
      ],
      "sections": [
        {
          "section_id": "8.1",
          "title": "项目治理：先明确谁决定、谁负责",
          "blocks": [
            {
              "type": "paragraph",
              "title": "项目失败不只源于技术",
              "content": "原书从项目管理结构和角色责任开始，说明系统项目需要清晰的治理、业务参与和决策机制。技术按计划完成，并不代表项目实现了业务目标。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "项目治理",
              "content": "项目治理是指导、监督和决策项目的一组结构与责任，包括发起人、指导委员会、项目经理、业务所有者、用户和技术团队。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "发起人与项目经理",
              "content": "项目发起人提供业务支持、资源和重大决策；项目经理负责日常计划、协调、进度、成本和问题管理。项目经理不能代替业务发起人决定项目是否仍具有商业价值。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "职责清晰如何降低风险",
              "content": "角色和权限明确后，需求、变更、验收、风险升级和预算决策才有稳定责任链。职责模糊会导致关键决定无人承担，或技术团队替业务作出价值判断。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "项目属于 IT 部门",
              "content": "信息系统项目通常改变业务流程，因此业务所有者和最终用户必须参与需求、测试和验收。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q8.1.1",
              "type": "single_choice",
              "question": "谁最适合对项目持续商业价值和重大资源支持承担高层责任？",
              "correct_answer": 0,
              "explanation": "项目发起人负责业务支持和重大决策。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "options": [
                "项目发起人",
                "程序员",
                "测试人员",
                "供应商销售"
              ]
            }
          ]
        },
        {
          "section_id": "8.2",
          "title": "目标分解、OBS 与 WBS",
          "blocks": [
            {
              "type": "definition",
              "title": "项目目标",
              "content": "项目目标应说明期望结果，并能够与范围、时间、成本和质量要求连接。模糊目标会使后续验收缺乏判断标准。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "OBS 与 WBS",
              "content": "组织分解结构（OBS）从组织和责任角度展示谁参与项目；工作分解结构（WBS）把交付物和工作逐层拆分。OBS 回答“谁负责”，WBS 回答“要完成什么工作”。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "从目标到可管理工作",
              "content": "项目先确定业务目标和范围，再将交付物分解为可估算、可分配和可跟踪的工作包，并把工作包映射到责任角色。这样才能形成进度、预算和风险管理基础。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "WBS 不是时间表",
              "content": "WBS 描述工作结构，进度计划还需要考虑任务顺序、依赖、资源和持续时间。把列表写得很细并不自动形成可执行计划。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "职责与工作错位",
              "content": "数据迁移被列入 WBS，但 OBS 中没有明确业务数据所有者负责清洗和确认，项目可能在上线前才发现数据质量无人决策。",
              "source_refs": [],
              "origin": "editorial_example"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q8.2.1",
              "type": "scenario",
              "question": "项目列出了完整任务清单，但多个任务发生争议时无人决策。缺少的主要内容是什么？",
              "correct_answer": "任务与责任角色、决策权限之间的映射。",
              "explanation": "WBS 需要与 OBS 和治理责任结合。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ]
            }
          ]
        },
        {
          "section_id": "8.3",
          "title": "成本、规模估算与项目评价",
          "blocks": [
            {
              "type": "paragraph",
              "title": "估算的目的",
              "content": "估算用于支持预算、人员和进度决策。原书介绍成本和软件规模估算方法，重点不是追求绝对准确，而是使用一致假设、历史数据和适当方法减少盲目承诺。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "估算改进路径",
              "content": "早期信息有限时估算范围较宽；随着需求和设计明确，应持续更新。实际结果与估算差异应被分析并用于后续项目。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "财务评价方法",
              "content": "原书介绍回收期、净现值和内部收益率等项目评价思想。回收期关注收回投资所需时间；净现值考虑未来现金流的时间价值；不同方法可能给出不同排序，因此还需结合风险和战略价值。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "财务回报不是唯一标准",
              "content": "合规、安全或基础设施项目可能主要用于降低风险，不能只按直接收入评价。相反，声称“战略重要”也不能替代成本、风险和可行性分析。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "精确数字意味着可靠估算",
              "content": "早期估算即使写到个位，也可能建立在不稳定假设上。审计更应关注方法、依据、复核和变更。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q8.3.1",
              "type": "single_choice",
              "question": "为什么项目估算应随需求明确而更新？",
              "correct_answer": 2,
              "explanation": "信息增加后应修正假设和范围，保持计划现实。",
              "source_refs": [
                "CISA-CH05-PROJECT"
              ],
              "options": [
                "为了始终降低预算",
                "为了隐藏早期偏差",
                "为了反映更可靠的信息",
                "为了避免项目审批"
              ]
            }
          ]
        },
        {
          "section_id": "8.4",
          "title": "商业论证与可行性分析",
          "blocks": [
            {
              "type": "definition",
              "title": "商业论证",
              "content": "商业论证说明项目为什么值得开展，包括业务问题、预期收益、成本、风险、备选方案、资源和与战略目标的关系。它应贯穿项目，而不是只用于立项审批。",
              "source_refs": [
                "CISA-CH05-BUSINESSCASE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "持续验证商业价值",
              "content": "项目环境、成本和收益假设变化时，治理层应重新评价商业论证。若项目不再可行，继续投入只因为已经花费大量成本，会放大损失。",
              "source_refs": [
                "CISA-CH05-BUSINESSCASE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "可行性分析",
              "content": "可行性分析通常从技术、经济、运营、法律和进度等角度判断方案能否实施。不同维度相互影响：技术可行但用户无法接受，项目仍可能失败。",
              "source_refs": [
                "CISA-CH05-BUSINESSCASE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "审计师参与边界",
              "content": "IS 审计师可以评价商业论证过程、假设、控制需求和风险是否充分，但不应拥有项目方案或承担管理决策责任，以免影响后续独立评价。",
              "source_refs": [
                "CISA-CH05-BUSINESSCASE"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "沉没成本判断",
              "content": "项目成本已超支，预期收益显著下降。继续项目的理由不能只是“已经投入很多”；应基于剩余成本、未来收益、风险和替代方案重新判断。",
              "source_refs": [],
              "origin": "editorial_example"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q8.4.1",
              "type": "scenario",
              "question": "审计师亲自选择供应商并批准商业论证，之后又负责项目审计。主要风险是什么？",
              "correct_answer": "承担管理决策会削弱后续审计独立性。",
              "explanation": "审计师可以提供控制建议，但不应拥有项目决策。",
              "source_refs": [
                "CISA-CH05-BUSINESSCASE"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "项目治理通过明确目标、角色和决策责任建立方向；OBS 和 WBS 分别连接责任与工作；估算和财务评价支持资源判断；商业论证与可行性分析需要在项目生命周期中持续验证。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q8.c1",
          "type": "scenario",
          "question": "项目按期交付，但业务部门拒绝使用。应从哪些前期环节寻找原因？",
          "correct_answer": "检查业务参与、需求、运营可行性、验收标准和商业论证是否充分。",
          "explanation": "按期交付只证明部分项目管理目标达成，不证明业务价值实现。",
          "source_refs": [
            "CISA-CH05-PROJECT",
            "CISA-CH05-BUSINESSCASE"
          ]
        }
      ],
      "generation_warnings": [
        "项目估算和财务评价公式在 Markdown 中可能存在格式损失。"
      ],
      "manual_review_items": [
        "复核原书项目评价方法表格和公式。"
      ]
    },
    {
      "chapter_id": "9",
      "title": "系统开发方法与应用控制",
      "domain": "Domain 3",
      "source_chapter": "Chapter 5 - Information Systems Acquisition and Development",
      "source_line_range": "4233-4607",
      "learning_objectives": [
        "比较 SDLC 方法",
        "建立需求可追溯性",
        "理解应用控制",
        "评价遗留系统与决策支持风险"
      ],
      "sections": [
        {
          "section_id": "9.1",
          "title": "开发生命周期：控制应在什么时候进入",
          "blocks": [
            {
              "type": "paragraph",
              "title": "开发控制的时间问题",
              "content": "系统开发生命周期（SDLC）把需求、设计、开发、测试、实施和维护组织为可管理阶段。控制越晚加入，修改成本和遗漏风险通常越高，因此审计关注点应从立项和需求阶段开始。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "SDLC",
              "content": "SDLC 是用于规划、获取、开发、测试、实施和维护信息系统的结构化过程。原书介绍多种模型，具体选择取决于需求稳定性、风险和组织能力。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "顺序模型与迭代模型",
              "content": "顺序模型阶段边界清晰，适合需求较稳定的情形，但后期发现需求错误时调整成本高；迭代或敏捷方法通过较短周期持续交付和反馈，但需要积极的业务参与、变更管理和持续测试。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "方法名称不等于控制有效",
              "content": "采用敏捷、瀑布或其他模型本身不能保证质量。审计应评价角色、交付物、审批、测试和追踪是否适合所选方法。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "敏捷不需要文档",
              "content": "迭代方法可以减少无价值文档，但需求、决策、测试和变更仍需要可追溯证据。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q9.1.1",
              "type": "single_choice",
              "question": "评价开发方法时，最重要的判断是什么？",
              "correct_answer": 1,
              "explanation": "应检查方法是否与风险、需求和控制要求匹配，而不是偏好名称。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "options": [
                "是否使用最新术语",
                "过程和控制是否适合项目",
                "文档页数是否最多",
                "团队规模是否最大"
              ]
            }
          ]
        },
        {
          "section_id": "9.2",
          "title": "需求、设计与可追溯性",
          "blocks": [
            {
              "type": "mechanism",
              "title": "需求到测试的链条",
              "content": "业务需求应被分析、批准并转化为系统和控制设计，随后映射到测试和验收。可追溯性使组织能够证明每项关键需求已被实现和验证，也能识别没有业务依据的功能。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "控制识别与设计",
              "content": "控制设计是在开发过程中确定哪些措施用于保证输入、处理、输出、接口和数据的完整性、授权与可用性。控制目标应先于具体技术选择。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "需求遗漏的后果",
              "content": "系统要求交易必须经过双人审批，但设计文档和测试案例中没有对应控制。即使功能测试全部通过，也不能证明授权目标实现。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "boundary",
              "title": "用户需求与技术规格",
              "content": "业务用户负责确认业务需求和验收结果，技术团队负责转化和实现。双方都不能完全替代对方。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "审计关注",
              "content": "检查需求来源、批准、版本、变更、设计映射、测试覆盖和未解决事项，重点关注关键控制要求是否从头到尾可追踪。",
              "source_refs": [
                "CISA-CH05-SDLC",
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q9.2.1",
              "type": "scenario",
              "question": "一项关键审批需求已记录，但测试中没有相关案例。最直接的控制缺陷是什么？",
              "correct_answer": "需求与测试之间缺少可追溯性，无法证明控制得到验证。",
              "explanation": "需求存在不等于控制实现和测试完成。",
              "source_refs": [
                "CISA-CH05-SDLC",
                "CISA-CH05-CONTROL"
              ]
            }
          ]
        },
        {
          "section_id": "9.3",
          "title": "应用控制：输入、处理和输出的完整性",
          "blocks": [
            {
              "type": "definition",
              "title": "应用控制",
              "content": "应用控制是嵌入特定业务系统和交易流程的控制，用于保证数据经过授权、完整、准确并及时处理。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "输入—处理—输出",
              "content": "输入控制检查数据格式、范围、完整性和授权；处理控制检查计算、顺序、文件和批次完整性；输出控制确保结果完整、准确并只提供给适当人员。接口控制还需检查系统之间传输的一致性。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "校验位、奇偶校验与校验和",
              "content": "校验位通常用于发现数字输入中的转位或抄录错误；奇偶校验用于发现二进制传输中的部分错误；校验和基于数据计算值并在传输或存储后比较。它们能发现某些错误，但不是加密或身份认证。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "检测错误不等于纠正错误",
              "content": "多数完整性检查只能提示数据可能出错，需要后续拒绝、纠正或人工处理。控制设计必须说明异常如何处置。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "自动化控制无需复核",
              "content": "自动化控制依赖程序逻辑、配置和主数据。若逻辑错误，系统可能一致地处理错误结果。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q9.3.1",
              "type": "single_choice",
              "question": "校验位最适合用于什么目的？",
              "correct_answer": 0,
              "explanation": "原书将其用于发现转位和抄录类错误。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "options": [
                "发现数字输入错误",
                "加密敏感数据",
                "验证用户身份",
                "保证系统可用性"
              ]
            }
          ]
        },
        {
          "section_id": "9.4",
          "title": "再工程、逆向工程与决策支持",
          "blocks": [
            {
              "type": "comparison",
              "title": "再工程与逆向工程",
              "content": "逆向工程从现有系统分析其设计和结构；再工程对现有系统进行检查和改造，以改善可维护性或迁移到新环境。二者都可能用于遗留系统，但目标和输出不同。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "遗留系统改造风险",
              "content": "缺乏原始文档、关键人员离开和隐藏业务规则会增加转换风险。审计应关注基线、测试、数据完整性和回退安排。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "决策支持系统",
              "content": "决策支持系统帮助管理层分析信息和比较方案。它依赖数据质量、模型假设和用户判断，不应被理解为自动替管理层作出正确决定。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "决策树的作用",
              "content": "决策树将条件和可能结果表示为分支，便于展示决策逻辑。审计关注条件、数据、规则和结果是否完整、批准并保持更新。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "模型输出天然客观",
              "content": "模型可能因输入数据、假设或规则错误产生误导性结果。自动化不会消除判断风险。",
              "source_refs": [
                "CISA-CH05-CONTROL"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q9.4.1",
              "type": "scenario",
              "question": "遗留系统没有完整文档，团队准备直接重写并一次性切换。审计最应关注什么？",
              "correct_answer": "业务规则识别、数据完整性、充分测试和回退安排。",
              "explanation": "文档缺失会提高遗漏隐藏规则和转换错误的风险。",
              "source_refs": [
                "CISA-CH05-SDLC"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "系统开发控制从需求开始，贯穿设计、实现和测试；方法选择必须与风险匹配；应用控制保护输入、处理和输出完整性；遗留系统和决策模型需要特别关注隐藏规则、数据和假设。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q9.c1",
          "type": "scenario",
          "question": "系统所有功能测试均通过，但关键控制需求未进入设计。为什么仍不能验收？",
          "correct_answer": "功能测试不能补偿控制需求遗漏，系统可能完成业务功能但不满足授权或完整性目标。",
          "explanation": "验收需要追溯业务与控制需求，而非只统计测试通过率。",
          "source_refs": [
            "CISA-CH05-SDLC",
            "CISA-CH05-CONTROL"
          ]
        }
      ],
      "generation_warnings": [
        "原书校验示例和决策树图片未可靠解析。"
      ],
      "manual_review_items": [
        "复核校验位、奇偶校验和校验和示例。"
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
      9
    ],
    "pending_chapters": [
      10,
      11,
      12,
      13,
      14,
      15,
      16
    ],
    "publication_status": "experimental_draft",
    "human_review_required": true
  }
}
