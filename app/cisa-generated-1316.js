export const cisaGeneratedBatch1316 = {
  "chapters": [
    {
      "chapter_id": "13",
      "title": "信息安全治理、物理安全与 IAM",
      "domain": "Domain 5",
      "source_chapter": "Chapter 9 - Information Asset Security and Control",
      "source_line_range": "6373-7054",
      "learning_objectives": [
        "评价安全治理",
        "理解物理环境控制",
        "掌握 IAM 生命周期",
        "比较现代身份机制",
        "识别生物和 ICS 边界"
      ],
      "sections": [
        {
          "section_id": "13.1",
          "title": "信息安全治理与管理框架",
          "blocks": [
            {
              "type": "paragraph",
              "title": "安全控制需要治理基础",
              "content": "原书从信息安全管理框架开始，要求审计人员评价政策、职责、风险评估、控制实施、监控和改进是否形成体系。单项工具有效不能证明整体安全治理有效。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "框架审计路径",
              "content": "从业务目标和风险出发，检查安全政策和责任，再检查控制是否实施、指标和事件是否被监控、管理层是否复核并推动改进。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "框架与具体技术",
              "content": "框架定义方向和管理机制；防火墙、IAM 和加密等是具体控制。只有框架没有执行会流于形式，只有工具没有治理会产生控制碎片。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "keypoints",
              "title": "审计重点",
              "content": "检查高层支持、角色、政策批准、风险对齐、例外管理、培训、指标和持续改进。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "通过一次认证等于持续安全",
              "content": "认证或评估只反映特定范围和时间，组织仍需持续运行和监控控制。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q13.1.1",
              "type": "scenario",
              "question": "组织购买多种安全工具，但无人负责例外和风险接受。最主要的治理缺陷是什么？",
              "correct_answer": "安全责任和决策机制不明确。",
              "explanation": "工具不能替代治理责任。",
              "source_refs": [
                "CISA-CH09-FRAMEWORK"
              ]
            }
          ]
        },
        {
          "section_id": "13.2",
          "title": "物理与环境控制",
          "blocks": [
            {
              "type": "comparison",
              "title": "物理访问与环境控制",
              "content": "物理访问控制阻止未授权人员接近设施和设备；环境控制减少火灾、水、温度、电力和其他环境事件的影响。两类控制共同保护信息资产。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "分层物理防护",
              "content": "场地边界、门禁、身份验证、访客管理、监控、机房限制和设备保护形成多层控制。访问记录需要被复核，并与人员权限变化同步。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "环境检测与抑制",
              "content": "烟、水、温湿度和电力监测用于早期发现；报警、灭火、备用电源和应急程序用于限制影响。控制选择需要避免对人员和设备造成额外风险。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "CCTV 的控制类型",
              "content": "摄像头可能产生威慑和检测作用，但若无人监控、记录无法保存或画面不可用，其控制效果会下降。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "门禁系统取代访客管理",
              "content": "技术门禁不能自动保证陪同、临时权限、尾随和访问目的得到控制。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q13.2.1",
              "type": "single_choice",
              "question": "安装水浸探测器主要属于哪类控制目的？",
              "correct_answer": 1,
              "explanation": "它用于发现环境异常。",
              "source_refs": [
                "CISA-CH09-PHYSICAL"
              ],
              "options": [
                "预防所有泄漏",
                "检测水风险",
                "加密数据",
                "恢复数据库"
              ]
            }
          ]
        },
        {
          "section_id": "13.3",
          "title": "身份与访问管理：从身份生命周期到最小权限",
          "blocks": [
            {
              "type": "definition",
              "title": "IAM",
              "content": "身份与访问管理（IAM）控制身份建立、认证、授权、使用、复核和注销，目标是让适当主体在适当时间获得适当访问。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "身份生命周期",
              "content": "加入组织时建立身份并按岗位授权；岗位变化时及时调整；离职或合作结束时撤销；期间通过定期复核和日志检查发现过度权限和异常使用。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "默认拒绝与允许全部",
              "content": "默认拒绝要求明确授权后才开放，能够减少未考虑访问；允许全部再逐项限制更易出现遗漏。原书把默认拒绝作为更安全的基线。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "认证因素",
              "content": "知识因素是用户知道的内容，持有因素是用户拥有的对象，生物因素是用户自身特征。多因素认证要求来自不同因素类别，而不是重复两个密码。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "认证成功等于授权合理",
              "content": "认证只确认身份，授权还需判断该身份是否应访问特定资源。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q13.3.1",
              "type": "single_choice",
              "question": "密码加安全问题是否构成真正的双因素认证？",
              "correct_answer": 1,
              "explanation": "两者都属于知识因素。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "options": [
                "是，两个步骤即可",
                "否，属于同一因素类别",
                "是，只要答案不同",
                "无法判断"
              ]
            }
          ]
        },
        {
          "section_id": "13.4",
          "title": "SSO、零信任、PAM 与身份联邦",
          "blocks": [
            {
              "type": "comparison",
              "title": "SSO 的收益与集中风险",
              "content": "单点登录减少重复认证和密码负担，但认证服务成为关键依赖。一旦身份被攻破，攻击者可能访问多个应用，因此需要强认证、会话和监控控制。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "零信任",
              "content": "原书将零信任描述为不因网络位置自动信任访问，而持续基于身份、设备和上下文进行验证和授权。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "PAM",
              "content": "特权访问管理控制高权限账号的授权、保管、使用、会话和审计。共享管理员密码会削弱责任追踪。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "目录、FIM 与 IDaaS",
              "content": "目录服务集中管理身份；联合身份管理允许不同组织或域建立信任并交换身份声明；身份即服务由外部服务提供身份能力。不同模式都需要信任、协议、可用性和退出控制。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "零信任不是单一产品",
              "content": "它需要身份、设备、网络、应用和监控协同，购买某个产品不能自动完成治理转变。",
              "source_refs": [
                "CISA-CH09-IAM"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q13.4.1",
              "type": "scenario",
              "question": "公司启用 SSO 后取消了敏感应用的额外风险控制。主要问题是什么？",
              "correct_answer": "SSO 扩大单一身份失陷的影响，需要更强认证和上下文控制。",
              "explanation": "便利性不能替代高风险访问控制。",
              "source_refs": [
                "CISA-CH09-IAM"
              ]
            }
          ]
        },
        {
          "section_id": "13.5",
          "title": "生物识别与工业控制环境",
          "blocks": [
            {
              "type": "definition",
              "title": "生物识别误差",
              "content": "原书使用错误接受率和错误拒绝率评价生物识别准确性，并以交叉错误率帮助比较系统。降低一种错误可能提高另一种错误。",
              "source_refs": [
                "CISA-CH09-BIOMETRIC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "生物识别过程控制",
              "content": "采集、模板生成、存储、匹配和异常处理都需要保护。生物特征无法像密码一样轻易更换，因此模板泄露具有长期影响。",
              "source_refs": [
                "CISA-CH09-BIOMETRIC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "活体检测与攻击",
              "content": "照片、复制特征或重放可能欺骗系统，控制需要结合活体检测、环境保护和其他因素。",
              "source_refs": [
                "CISA-CH09-BIOMETRIC"
              ],
              "origin": "source_fact"
            },
            {
              "type": "paragraph",
              "title": "工业控制系统",
              "content": "原书单独提示工业控制系统具有运行安全和可用性要求。审计需要考虑设备寿命、变更限制、网络隔离和对物理过程的影响，不能直接照搬普通办公 IT 做法。",
              "source_refs": [
                "CISA-CH09-ICS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "更严格认证始终更好",
              "content": "认证强度还需考虑可用性、人员安全和业务场景。控制应与风险匹配。",
              "source_refs": [
                "CISA-CH09-BIOMETRIC"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q13.5.1",
              "type": "scenario",
              "question": "生物模板泄露为何比普通密码泄露更难处理？",
              "correct_answer": "生物特征难以更换，泄露可能产生长期风险。",
              "explanation": "模板保护是生物识别控制的重要部分。",
              "source_refs": [
                "CISA-CH09-BIOMETRIC"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "信息安全从治理框架和责任开始，以物理和环境控制保护设施，通过 IAM 生命周期、最小权限和现代身份机制控制逻辑访问；生物识别和工业环境还需要针对其不可替换性和物理影响设计控制。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q13.c1",
          "type": "scenario",
          "question": "离职账号已停用，但共享管理员账号密码未改。为何身份生命周期仍不完整？",
          "correct_answer": "共享特权凭据仍可能被离职人员掌握，且无法可靠追责。",
          "explanation": "注销需要覆盖个人和共享、特权访问。",
          "source_refs": [
            "CISA-CH09-IAM"
          ]
        }
      ],
      "generation_warnings": [
        "生物识别精度图和物理控制示意图缺失。"
      ],
      "manual_review_items": [
        "复核零信任、IDaaS 和 FIM 的原书措辞。"
      ]
    },
    {
      "chapter_id": "14",
      "title": "网络安全与数据保护",
      "domain": "Domain 5",
      "source_chapter": "Chapter 10 - Network Security and Control",
      "source_line_range": "7055-7855",
      "learning_objectives": [
        "理解网络层次和分段",
        "评价防火墙",
        "审计 VPN 与无线",
        "理解邮件与 DLP"
      ],
      "sections": [
        {
          "section_id": "14.1",
          "title": "网络结构、协议与分段",
          "blocks": [
            {
              "type": "paragraph",
              "title": "网络审计从连接关系开始",
              "content": "原书从 OSI 层、网络设备、物理介质和协议介绍网络控制。审计人员需要理解流量如何经过设备和边界，才能判断控制是否部署在正确位置。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "OSI 与设备定位",
              "content": "分层模型帮助区分物理传输、网络寻址、传输连接和应用服务。设备名称不能单独证明控制能力，还需检查其实际工作层和配置。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "网络分段",
              "content": "网络分段把系统和用户划分到不同区域，并通过边界控制限制通信。其目的包括缩小攻击传播范围、保护敏感系统和提高监控清晰度。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "VLAN 与安全分段",
              "content": "VLAN 可以提供逻辑隔离，但若路由和访问规则允许任意互通，就不能单独构成有效安全边界。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ],
              "origin": "editorial_explanation"
            },
            {
              "type": "misconception",
              "title": "有网络图就代表网络受控",
              "content": "网络图需要及时更新，并与设备配置和实际流量一致。过期图可能误导审计。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q14.1.1",
              "type": "scenario",
              "question": "两个 VLAN 之间允许任意双向访问。能否认为敏感系统已有效分段？",
              "correct_answer": "不能。逻辑划分需要配合路由和访问控制。",
              "explanation": "名称上的分段不等于通信被限制。",
              "source_refs": [
                "CISA-CH10-NETWORK"
              ]
            }
          ]
        },
        {
          "section_id": "14.2",
          "title": "防火墙与边界控制",
          "blocks": [
            {
              "type": "comparison",
              "title": "防火墙类型",
              "content": "包过滤依据地址、端口和协议；状态检测跟踪连接状态；电路级关注会话建立；应用级检查应用内容。下一代防火墙和统一威胁管理集成更多检测能力。",
              "source_refs": [
                "CISA-CH10-FIREWALL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "规则管理",
              "content": "防火墙规则应有业务依据、所有者、最小开放范围、期限和复核。变更需测试和批准，过期或重复规则应清理。",
              "source_refs": [
                "CISA-CH10-FIREWALL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "防火墙不是唯一边界",
              "content": "加密流量、内部威胁、错误配置和绕过路径可能降低效果。防火墙需要与端点、身份、分段和监控结合。",
              "source_refs": [
                "CISA-CH10-FIREWALL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "宽泛规则",
              "content": "为解决连接问题临时开放 any-to-any 后未设到期时间，可能长期暴露不必要服务。临时规则同样需要责任和自动复核。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "规则越多越安全",
              "content": "复杂规则集增加冲突和不可见性。安全来自明确、最小和可验证的规则。",
              "source_refs": [
                "CISA-CH10-FIREWALL"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q14.2.1",
              "type": "single_choice",
              "question": "哪项最能证明防火墙规则仍然必要？",
              "correct_answer": 2,
              "explanation": "业务所有者和用途复核能够确认持续需要。",
              "source_refs": [
                "CISA-CH10-FIREWALL"
              ],
              "options": [
                "规则存在多年",
                "规则数量很多",
                "定期业务复核",
                "设备价格昂贵"
              ]
            }
          ]
        },
        {
          "section_id": "14.3",
          "title": "VPN、无线与远程通信",
          "blocks": [
            {
              "type": "definition",
              "title": "VPN",
              "content": "虚拟专用网络通过公共网络建立受保护的通信通道，可用于站点间或远程访问。安全依赖加密、认证、密钥、终端和配置。",
              "source_refs": [
                "CISA-CH10-VPN"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "隧道保护的范围",
              "content": "VPN 保护通信通道，不自动证明连接端点安全。受感染终端可以通过加密隧道访问内部资源。",
              "source_refs": [
                "CISA-CH10-VPN"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "无线安全",
              "content": "无线控制包括强认证和加密、适当密钥管理、接入点配置、覆盖范围、非法接入点检测和日志监控。隐藏 SSID 或 MAC 过滤只能提供有限保护。",
              "source_refs": [
                "CISA-CH10-WIRELESS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "预共享密钥与动态密钥",
              "content": "共享静态密钥管理简单，但人员变化和泄露后需要整体更换；动态或基于用户的密钥更利于追责和生命周期管理。",
              "source_refs": [
                "CISA-CH10-WIRELESS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "隐藏 SSID 即安全",
              "content": "网络名称仍可能被发现，安全应依赖强认证、加密和监控。",
              "source_refs": [
                "CISA-CH10-WIRELESS"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q14.3.1",
              "type": "scenario",
              "question": "远程员工通过强加密 VPN 接入，但终端已感染恶意软件。为什么仍有风险？",
              "correct_answer": "VPN 只保护通道，不能消除端点被控制的风险。",
              "explanation": "远程访问需要通道与端点控制共同作用。",
              "source_refs": [
                "CISA-CH10-VPN"
              ]
            }
          ]
        },
        {
          "section_id": "14.4",
          "title": "电子邮件安全与数据防泄漏",
          "blocks": [
            {
              "type": "paragraph",
              "title": "电子邮件的多重风险",
              "content": "电子邮件同时承载身份欺骗、恶意附件、链接、敏感数据外发和社会工程风险，需要网关、身份、终端、用户和监控共同控制。",
              "source_refs": [
                "CISA-CH10-EMAIL"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "DLP",
              "content": "数据防泄漏（DLP）识别敏感数据并依据策略监控或阻止其在终端、网络和存储中的不当使用或传输。",
              "source_refs": [
                "CISA-CH10-DLP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "DLP 工作链",
              "content": "先定义和发现敏感数据，再建立匹配规则和上下文条件，对事件告警、阻止、隔离或升级。规则需要调优，否则可能产生大量误报或漏报。",
              "source_refs": [
                "CISA-CH10-DLP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "DLP 与数据治理",
              "content": "DLP 依赖准确的数据分类、所有权和处理规则。若组织不知道哪些数据敏感、谁可以使用，工具很难独立作出正确判断。",
              "source_refs": [
                "CISA-CH10-DLP"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "阻止所有外发最安全",
              "content": "过度阻断可能妨碍合法业务并促使绕过。控制需要结合风险、授权和例外流程。",
              "source_refs": [
                "CISA-CH10-DLP"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q14.4.1",
              "type": "single_choice",
              "question": "DLP 大量误报时，首要应检查什么？",
              "correct_answer": 1,
              "explanation": "分类和规则条件决定检测质量。",
              "source_refs": [
                "CISA-CH10-DLP"
              ],
              "options": [
                "删除所有日志",
                "数据分类和规则设计",
                "关闭身份认证",
                "增加邮件容量"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "网络控制需要从真实连接和流量路径出发，以分段和边界规则限制传播，通过 VPN 和无线控制保护远程通信，并以电子邮件与 DLP 控制降低社会工程和敏感数据外泄风险。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q14.c1",
          "type": "scenario",
          "question": "组织部署了防火墙和 DLP，但数据分类不完整、规则长期不复核。主要风险是什么？",
          "correct_answer": "技术控制缺乏业务依据，可能同时产生漏控和误阻断。",
          "explanation": "网络和数据保护需要治理信息与持续规则管理。",
          "source_refs": [
            "CISA-CH10-FIREWALL",
            "CISA-CH10-DLP"
          ]
        }
      ],
      "generation_warnings": [
        "OSI 设备映射表和防火墙图需要原 PDF 复核。"
      ],
      "manual_review_items": [
        "复核原书无线控制建议中可能已过时的技术表述，但不得外部改写。"
      ]
    },
    {
      "chapter_id": "15",
      "title": "密码体系、云与新兴技术",
      "domain": "Domain 5",
      "source_chapter": "Chapter 11 - Public Key Cryptography and Other Emerging Technologies",
      "source_line_range": "7856-8448",
      "learning_objectives": [
        "理解密码机制",
        "评价 PKI",
        "审计云共享责任",
        "识别移动和 IoT 边界"
      ],
      "sections": [
        {
          "section_id": "15.1",
          "title": "对称、非对称加密与哈希",
          "blocks": [
            {
              "type": "comparison",
              "title": "对称与非对称加密",
              "content": "对称加密使用同一密钥加密和解密，速度较快但密钥分发困难；非对称加密使用公钥和私钥，便于密钥交换和数字签名，但计算开销更高。实际系统常结合使用。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "哈希",
              "content": "哈希函数将消息转换为固定长度摘要，主要用于完整性验证。哈希不是可逆加密，不能用于恢复原文。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "混合加密",
              "content": "常见机制是使用非对称方法安全交换会话密钥，再用对称方法加密大量数据，从而兼顾密钥管理和性能。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "加密不保证所有安全属性",
              "content": "加密可以保护机密性，但密钥管理、身份认证、完整性和端点安全仍需其他控制。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "哈希就是压缩后的加密",
              "content": "哈希设计用于单向摘要，不是为了隐藏后再解密。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q15.1.1",
              "type": "single_choice",
              "question": "为什么实际系统常结合对称与非对称方法？",
              "correct_answer": 2,
              "explanation": "非对称便于交换密钥，对称适合高效加密数据。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "options": [
                "为了取消密钥",
                "为了让哈希可逆",
                "兼顾密钥分发和性能",
                "为了避免身份验证"
              ]
            }
          ]
        },
        {
          "section_id": "15.2",
          "title": "PKI、证书与信任链",
          "blocks": [
            {
              "type": "definition",
              "title": "PKI",
              "content": "公钥基础设施（PKI）通过证书、认证机构、注册机构、目录和撤销机制把公钥与身份关联。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "CA 与 RA",
              "content": "认证机构（CA）签发和管理证书；注册机构（RA）协助验证申请者身份。职责可以由同一组织承担，但控制目的不同。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "证书生命周期",
              "content": "证书需要申请、身份验证、签发、分发、使用、更新、撤销和到期处理。私钥保护是信任链的重要基础。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "证书有效不等于主体可信",
              "content": "证书证明某公钥与经验证身份的关联，并不保证该主体的业务行为或系统没有被攻破。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "公钥必须保密",
              "content": "公钥可以公开；私钥必须受到严格保护。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q15.2.1",
              "type": "single_choice",
              "question": "证书私钥泄露后最适当的处理是什么？",
              "correct_answer": 1,
              "explanation": "需要撤销证书并重新建立密钥。",
              "source_refs": [
                "CISA-CH11-PKI"
              ],
              "options": [
                "继续使用到期",
                "撤销并更换",
                "公开更多副本",
                "只修改用户名"
              ]
            }
          ]
        },
        {
          "section_id": "15.3",
          "title": "云服务、虚拟化与容器",
          "blocks": [
            {
              "type": "comparison",
              "title": "云部署与服务模型",
              "content": "原书区分公有、私有、混合等部署模式，以及基础设施、平台和软件服务。服务模型不同，客户与提供者的控制责任边界也不同。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "云审计责任映射",
              "content": "审计需要明确数据、身份、配置、日志、备份、漏洞和连续性由哪一方负责，并通过合同、配置和证据验证责任是否落实。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "虚拟化与容器",
              "content": "虚拟化在共享物理资源上运行隔离的虚拟系统；容器共享更多宿主资源并封装应用及依赖。两者提高资源效率，也引入管理平面、镜像、隔离和配置风险。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "供应商安全不等于客户配置安全",
              "content": "云提供者可能保护底层设施，但客户仍可能因身份、存储权限或网络配置错误暴露数据。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "迁移到云即完成灾难恢复",
              "content": "云可以提供恢复能力，但仍需架构、数据复制、目标和测试。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q15.3.1",
              "type": "scenario",
              "question": "SaaS 供应商负责平台运行，客户是否仍需管理用户权限？",
              "correct_answer": "需要。服务模型不会消除客户对身份、授权和数据使用的责任。",
              "explanation": "审计应明确共享责任。",
              "source_refs": [
                "CISA-CH11-CLOUD"
              ]
            }
          ]
        },
        {
          "section_id": "15.4",
          "title": "移动、IoT 与其他新兴技术",
          "blocks": [
            {
              "type": "paragraph",
              "title": "连接扩大了控制边界",
              "content": "移动设备和 IoT 将数据和计算扩展到传统机房之外，带来设备身份、远程管理、丢失、补丁、通信和物理暴露风险。",
              "source_refs": [
                "CISA-CH11-EMERGING"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "移动设备控制",
              "content": "组织需要建立设备登记、认证、加密、远程锁定或擦除、应用管理、更新和数据隔离。自带设备还需要明确组织与个人数据边界。",
              "source_refs": [
                "CISA-CH11-EMERGING"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "IoT 的资源限制",
              "content": "部分设备能力有限、生命周期长且难以更新，普通终端控制可能无法直接应用。采购和架构阶段的安全要求尤其重要。",
              "source_refs": [
                "CISA-CH11-EMERGING"
              ],
              "origin": "source_fact"
            },
            {
              "type": "paragraph",
              "title": "量子与同态加密",
              "content": "原书介绍量子密码和同态加密作为新兴主题。本课程仅保留其概念定位，不扩展附件未提供的成熟度、算法和最新产业状态。",
              "source_refs": [
                "CISA-CH11-CRYPTO"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "新技术风险完全新颖",
              "content": "许多风险仍可回到身份、配置、数据、供应商、可用性和生命周期等基本控制问题。",
              "source_refs": [
                "CISA-CH11-EMERGING"
              ],
              "origin": "editorial_explanation"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q15.4.1",
              "type": "scenario",
              "question": "某 IoT 设备无法安装常规安全代理。应如何理解？",
              "correct_answer": "需要采用与设备能力匹配的网络隔离、身份、配置和生命周期控制，不能简单视为无需控制。",
              "explanation": "技术限制改变控制形式，不消除风险。",
              "source_refs": [
                "CISA-CH11-EMERGING"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "密码体系通过对称、非对称、哈希和 PKI 提供不同安全属性；云、虚拟化和容器改变责任边界；移动和 IoT 扩大资产与生命周期范围。审计判断需要回到密钥、身份、配置、数据和持续控制。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q15.c1",
          "type": "scenario",
          "question": "系统使用强加密，但私钥存储在公开代码库。为什么整体控制仍失败？",
          "correct_answer": "密码算法强度不能补偿密钥管理失败。",
          "explanation": "密钥生命周期是加密控制的一部分。",
          "source_refs": [
            "CISA-CH11-CRYPTO",
            "CISA-CH11-PKI"
          ]
        }
      ],
      "generation_warnings": [
        "密码流程、PKI 和云模型图片未解析。"
      ],
      "manual_review_items": [
        "量子密码、同态加密和 DNSSEC 仅按原书范围保留，需审核术语。"
      ]
    },
    {
      "chapter_id": "16",
      "title": "安全监测、事件响应与取证",
      "domain": "Domain 5",
      "source_chapter": "Chapter 12 - Security Event Management",
      "source_line_range": "8449-9535",
      "learning_objectives": [
        "评价意识计划",
        "理解测试和威胁情报",
        "比较监测工具",
        "掌握事件响应",
        "理解证据保管链"
      ],
      "sections": [
        {
          "section_id": "16.1",
          "title": "安全意识与人的控制环境",
          "blocks": [
            {
              "type": "paragraph",
              "title": "意识计划的目的",
              "content": "安全意识计划使员工理解威胁、政策、报告责任和安全行为。原书强调不同参与者和方法，说明培训应与岗位风险和实际行为连接。",
              "source_refs": [
                "CISA-CH12-AWARENESS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "计划生命周期",
              "content": "识别目标群体和风险，设计内容和方式，实施培训，测试理解和行为，再根据事件、测试和反馈更新。仅记录出席率不足以证明有效。",
              "source_refs": [
                "CISA-CH12-AWARENESS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "意识、培训与教育",
              "content": "意识让人员注意风险；培训教授完成特定任务的方法；教育建立更深入的知识和判断。不同角色需要不同深度。",
              "source_refs": [
                "CISA-CH12-AWARENESS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "example",
              "title": "钓鱼演练指标",
              "content": "只统计点击率可能忽略员工是否及时报告和后续改进。有效评价应结合行为趋势、报告速度和重复风险。",
              "source_refs": [],
              "origin": "editorial_example"
            },
            {
              "type": "misconception",
              "title": "培训责任属于员工个人",
              "content": "管理层需要提供清晰政策、可用报告渠道和适当控制，不能把所有失败归因于用户。",
              "source_refs": [
                "CISA-CH12-AWARENESS"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q16.1.1",
              "type": "single_choice",
              "question": "哪项最能评价安全意识计划的实际效果？",
              "correct_answer": 2,
              "explanation": "行为和报告变化比单纯出席更能反映效果。",
              "source_refs": [
                "CISA-CH12-AWARENESS"
              ],
              "options": [
                "培训页数",
                "邮件数量",
                "行为与事件趋势",
                "会议室大小"
              ]
            }
          ]
        },
        {
          "section_id": "16.2",
          "title": "攻击方法、测试与威胁情报",
          "blocks": [
            {
              "type": "paragraph",
              "title": "理解攻击是为了评价控制",
              "content": "原书列出多种攻击方法和技术，其教学目的不是指导实施，而是帮助审计人员识别暴露、检测和响应需求。",
              "source_refs": [
                "CISA-CH12-ATTACK"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "安全测试",
              "content": "安全测试通过漏洞扫描、配置检查、渗透测试和其他技术发现弱点。不同方法的授权、范围、深度和业务风险不同。",
              "source_refs": [
                "CISA-CH12-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "渗透测试授权",
              "content": "渗透测试可能影响系统和数据，必须有正式授权、范围、时间、通信和停止条件。发现漏洞后还需整改和复测。",
              "source_refs": [
                "CISA-CH12-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "威胁情报",
              "content": "威胁情报收集并分析与攻击者、技术、指标和趋势有关的信息，用于改进预防、检测和响应。信息必须与组织环境相关并经过评价。",
              "source_refs": [
                "CISA-CH12-TEST"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "扫描无高危即安全",
              "content": "扫描受工具、凭据、覆盖和时间限制，只提供特定范围证据。",
              "source_refs": [
                "CISA-CH12-TEST"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q16.2.1",
              "type": "scenario",
              "question": "未经业务授权直接在生产系统进行渗透测试，主要问题是什么？",
              "correct_answer": "可能造成业务和法律风险，且缺少正式范围和停止条件。",
              "explanation": "安全测试本身也需要治理控制。",
              "source_refs": [
                "CISA-CH12-TEST"
              ]
            }
          ]
        },
        {
          "section_id": "16.3",
          "title": "监测工具：IDS、IPS、蜜罐与告警判断",
          "blocks": [
            {
              "type": "comparison",
              "title": "IDS 与 IPS",
              "content": "入侵检测系统（IDS）识别并告警可疑活动；入侵防御系统（IPS）还可以主动阻断。主动阻断能够更快限制攻击，但误报可能影响合法业务。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "蜜罐与蜜网",
              "content": "蜜罐和蜜网是为吸引和观察攻击活动而设置的受控资源，可帮助了解攻击行为，但需要隔离和监控，避免被用于攻击其他系统。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "告警处理链",
              "content": "工具产生事件后，需要关联上下文、确定严重程度、分派调查、记录结论并反馈规则。没有人员和流程，告警可能被淹没。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "检测覆盖",
              "content": "加密流量、未知资产、日志缺失和规则配置都会形成盲区。监测效果需要通过测试和事件复盘验证。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "告警越多越安全",
              "content": "过量低质量告警会消耗分析资源。有效监测强调相关性、优先级和可行动性。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q16.3.1",
              "type": "single_choice",
              "question": "IPS 相比 IDS 的主要额外能力是什么？",
              "correct_answer": 1,
              "explanation": "IPS 能根据规则主动阻断，但需管理误报影响。",
              "source_refs": [
                "CISA-CH12-MONITOR"
              ],
              "options": [
                "只生成报表",
                "主动阻断",
                "替代日志",
                "保证零攻击"
              ]
            }
          ]
        },
        {
          "section_id": "16.4",
          "title": "事件响应：从识别到恢复与复盘",
          "blocks": [
            {
              "type": "definition",
              "title": "事件响应",
              "content": "事件响应是对安全事件进行准备、识别、分析、控制、清除、恢复和总结的过程。",
              "source_refs": [
                "CISA-CH12-IR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "definition",
              "title": "CSIRT",
              "content": "计算机安全事件响应团队（CSIRT）协调技术、业务、法律、通信和管理活动。角色、联系渠道和升级标准应预先确定。",
              "source_refs": [
                "CISA-CH12-IR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "控制与恢复的平衡",
              "content": "遏制措施应限制攻击扩散，同时考虑证据、服务和业务影响。立即关机可能停止攻击，也可能破坏易失证据，因此需要按计划和场景判断。",
              "source_refs": [
                "CISA-CH12-IR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "事件关闭",
              "content": "服务恢复不代表事件完成。仍需确认威胁清除、风险接受、通知、证据保存和经验改进。",
              "source_refs": [
                "CISA-CH12-IR"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "响应团队只由安全人员组成",
              "content": "重大事件通常需要业务、法务、人力、通信和供应商参与。",
              "source_refs": [
                "CISA-CH12-IR"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q16.4.1",
              "type": "scenario",
              "question": "发现受感染服务器后立即断电是否总是最佳选择？",
              "correct_answer": "不是。需要结合遏制、业务影响和易失证据决定。",
              "explanation": "事件响应措施必须按场景平衡多个目标。",
              "source_refs": [
                "CISA-CH12-IR"
              ]
            }
          ]
        },
        {
          "section_id": "16.5",
          "title": "证据收集、保管链与计算机取证",
          "blocks": [
            {
              "type": "definition",
              "title": "保管链",
              "content": "保管链记录证据从识别、收集、转移、存储、分析到提交的每次接触和状态，用于证明证据完整性和责任连续性。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "mechanism",
              "title": "取证原则",
              "content": "应使用适当工具和程序获取副本、记录时间和人员、保护原始介质、验证完整性并保存详细操作记录。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "comparison",
              "title": "运行恢复与证据保存",
              "content": "运行团队可能希望尽快重装恢复，取证需要先保存证据。事件计划应预先定义何时启动取证以及谁有权决定。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "boundary",
              "title": "审计师与专业取证人员",
              "content": "IS 审计师可以评价流程和证据控制，但复杂调查可能需要具备专业法律和技术能力的人员。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "origin": "source_fact"
            },
            {
              "type": "misconception",
              "title": "复制文件即可证明证据可靠",
              "content": "若没有完整记录、完整性验证和受控存储，复制文件可能无法证明未被改变。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "origin": "source_fact"
            }
          ],
          "quizzes": [
            {
              "quiz_id": "q16.5.1",
              "type": "single_choice",
              "question": "保管链的核心目的是什么？",
              "correct_answer": 2,
              "explanation": "它证明证据处理过程和完整性连续。",
              "source_refs": [
                "CISA-CH12-FORENSICS"
              ],
              "options": [
                "提高网络速度",
                "替代备份",
                "记录证据控制和接触历史",
                "删除原始介质"
              ]
            }
          ]
        }
      ],
      "chapter_summary": "安全事件管理从人员意识和测试发现风险，以 IDS、IPS 和诱捕技术形成监测，再通过 CSIRT 协调遏制、清除和恢复；涉及调查时，保管链和取证程序保护证据完整性。",
      "comprehensive_quizzes": [
        {
          "quiz_id": "q16.c1",
          "type": "scenario",
          "question": "组织快速恢复了受攻击系统，但没有保存证据或复盘。哪些目标未完成？",
          "correct_answer": "威胁和影响可能未充分确认，法律或调查证据缺失，控制改进也无法形成。",
          "explanation": "恢复只是事件响应的一部分。",
          "source_refs": [
            "CISA-CH12-IR",
            "CISA-CH12-FORENSICS"
          ]
        }
      ],
      "generation_warnings": [
        "攻击方法列表、监测工具图和取证流程图未解析。"
      ],
      "manual_review_items": [
        "所有攻击技术仅用于防御性理解；复核取证术语和证据顺序。"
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
      12,
      13,
      14,
      15,
      16
    ],
    "pending_chapters": [],
    "publication_status": "experimental_draft",
    "human_review_required": true
  }
}
