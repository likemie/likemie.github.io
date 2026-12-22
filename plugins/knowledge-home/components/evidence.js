import { h } from "preact"

// ---------------------------------------------------------------------------
// Curated entries. Every title must match a wiki entry title exactly; entries
// that are missing at build time are skipped, never rendered as dead links.
// ---------------------------------------------------------------------------

const concepts = [
  [
    "Evidence-Based Education",
    "循证教育",
    "研究证据在教育政策与实践中应占何种位置，以及因果证据、专业判断与地方语境如何平衡。",
  ],
  [
    "Evidence-Based Policy-Making",
    "循证决策",
    "源自循证医学的决策范式，以实验评估与系统评价作为配置公共资源的依据。",
  ],
  [
    "Evidence-Informed Practice",
    "证据知情实践",
    "把研究证据视为多元决策资源之一，以专业判断整合研究、系统数据与课堂数据。",
  ],
  [
    "Research Utilization",
    "研究利用",
    "研究进入政策与实践的路径与机制，从单向推送演进到协同生产与证据生态。",
  ],
  ["Evidence Standards", "证据标准", "中介机构筛选和评定研究可信度的方法准则与功效判定体系。"],
  [
    "Evidence Ecosystem",
    "证据生态系统",
    "研究者、决策者、实践者与中介机构在多向反馈中共同推动证据演化。",
  ],
]

const methods = [
  {
    key: "produce",
    code: "01",
    title: "产生证据",
    note: "效果是怎样识别出来的？",
    review:
      "随机分配与准实验设计用于识别干预效果；实施与过程评估进一步考察干预如何开展，以及结果出现的情境。阅读时，把效果估计与实施过程放在一起。",
    items: [
      ["Randomised Controlled Trials", "随机对照试验", "Critique of Randomized Controlled Trials"],
      ["Quasi-Experimental Designs", "准实验设计"],
      ["Regression Discontinuity Design", "断点回归设计"],
      ["Cluster Randomized Trials", "集群随机试验"],
      ["Single-Case Design", "单一个案实验设计"],
      ["Implementation and Process Evaluation", "实施与过程评估", "Black Box RCTs"],
      ["Random Assignment", "随机分配"],
      ["True Experimental Design", "真实验设计"],
      ["Efficacy Trial", "效力试验"],
      ["Effectiveness Trial", "实效试验"],
      ["Multi-Arm Trial", "多臂试验"],
      ["Mixed Methods Experimental Design", "混合方法实验设计"],
      ["Intent-to-Treat Analysis", "意向治疗分析"],
      ["Propensity Score Matching", "倾向得分匹配"],
      ["Difference-in-Differences", "双重差分"],
    ],
  },
  {
    key: "synthesize",
    code: "02",
    title: "综合证据",
    note: "多项研究可以合并成什么结论？",
    review:
      "系统综述明确检索与筛选过程，元分析合并可比较的研究结果，主题综合整合质性发现。阅读综合结论时，还需要检查研究之间的差异及结论的适用情境。",
    items: [
      ["Meta-analysis", "元分析", "Critique of Meta-analysis"],
      ["Meta-meta-analysis", "元-元分析", "Critique of Meta-meta-analysis"],
      ["Systematic Review", "系统综述"],
      ["Research Synthesis", "研究综合"],
      ["Thematic Synthesis", "主题综合"],
      ["PRISMA", "PRISMA 报告规范"],
      ["Narrative Synthesis", "叙事综合"],
      ["Framework Synthesis", "框架综合"],
      ["Umbrella Review", "伞状综述"],
      ["Comparative Meta-synthesis", "比较性元综合"],
      ["Three-Level Meta-Analysis", "三层元分析"],
      ["Random-Effects Model", "随机效应模型"],
    ],
  },
  {
    key: "appraise",
    code: "03",
    title: "评价证据",
    note: "效果有多大，结论有多可信？",
    review:
      "效应量描述效果或关联的大小；效度框架与评级工具检查结论的依据。评读时分别判断研究能否支持其推论，以及结论可以推广到哪些人群和情境。",
    items: [
      ["Effect Size", "效应量", "Critique of Effect Size"],
      ["Campbellian Validity Framework", "坎贝尔效度框架"],
      ["EEF Padlock Security Rating", "EEF 挂锁评级"],
      ["Weight of Evidence Framework", "证据权重框架"],
      ["AMSTAR", "AMSTAR 系统评价质量工具"],
      ["Mixed Methods Appraisal Tool", "MMAT 混合方法评价工具"],
      ["Internal Validity", "内部效度"],
      ["External Validity", "外部效度"],
      ["Construct Validity", "构念效度"],
      ["Publication Bias", "发表偏倚"],
      ["Threats to Internal Validity", "内部效度威胁"],
      ["Threats to External Validity", "外部效度威胁"],
      ["Study Design and Implementation Assessment Device", "Study DIAD 研究设计与实施评价工具"],
      ["Gating Procedure", "门控程序"],
    ],
  },
]

const critiqueLabels = {
  "Critique of Randomized Controlled Trials": "随机对照试验批判",
  "Black Box RCTs": "黑箱随机对照试验",
  "Critique of Meta-analysis": "元分析批判",
  "Critique of Meta-meta-analysis": "元-元分析批判",
  "Critique of Effect Size": "效应量批判",
}

// These are reading stages, not a claim that every intermediary uses one fixed workflow.
const stages = [
  [
    "形成问题",
    "从学校与研究者共同关心的问题出发，明确证据要服务的判断。",
    "Research-Practice Partnership",
    "研究-实践伙伴关系",
  ],
  ["检索筛选", "界定研究范围，按公开的纳入规则寻找与筛选研究。", "Systematic Review", "系统综述"],
  [
    "审查综合",
    "检查研究设计与实施质量，再组织能够支持判断的研究结果。",
    "Research Synthesis",
    "研究综合",
  ],
  [
    "转译交流",
    "通过知识中介和专业交流，让研究与政策、学校实践发生联系。",
    "Knowledge Mediation",
    "知识中介",
  ],
  [
    "实施调适",
    "在具体学校中实施干预，记录实施过程与情境条件。",
    "Implementation Fidelity",
    "实施忠实度",
  ],
  [
    "使用反馈",
    "考察研究怎样进入判断，并持续检查证据使用的质量。",
    "Research Utilization Models",
    "研究利用模型",
  ],
]

const stageTopics = [
  [
    ["Research-Practice Partnership", "研究-实践伙伴关系", "研究者与实践者怎样持续协作。"],
    ["School Enquiry Cycle", "学校探究循环", "结合校内数据与研究证据，界定学校要解决的问题。"],
  ],
  [
    [
      "Evidence Standards",
      "证据标准",
      "哪些设计与报告可以进入审查。",
      ["Local Knowledge in Evidence-Based Policy", "政策中的地方知识"],
    ],
    [
      "PRISMA",
      "PRISMA 报告规范",
      "公开记录检索、筛选与纳入研究的过程。",
      ["Publication Bias", "发表偏倚"],
    ],
  ],
  [
    [
      "Study Design and Implementation Assessment Device",
      "研究设计与实施评估工具",
      "逐项检查研究设计与实施质量。",
    ],
    ["EEF Padlock Security Rating", "EEF 挂锁评级", "阅读研究可信度评级的依据。"],
  ],
  [
    [
      "Educational Brokerage Agency",
      "教育中介机构",
      "机构怎样连接研究与实践。",
      ["Democratising Evidence", "证据民主化"],
    ],
    ["Knowledge Mediation", "知识中介", "通过转译与沟通连接知识生产和使用。"],
  ],
  [
    [
      "Implementation Fidelity",
      "实施忠实度",
      "干预实施与原方案怎样保持一致。",
      ["Black Box RCTs", "黑箱随机对照试验"],
    ],
    [
      "Engineered Evidence",
      "工程化证据",
      "把证据用于具体方案时，连同实践中的情境知识一起阅读。",
      ["Practice-Based Evidence", "基于实践的证据"],
    ],
  ],
  [
    ["Research Utilization Models", "研究利用模型", "研究进入决策的不同路径。"],
    [
      "Quality Use of Research Evidence Framework",
      "研究证据质量使用框架",
      "怎样判断研究证据是否得到高质量使用。",
      ["Poor Research Use", "劣质研究使用"],
    ],
  ],
]

const mechanisms = [
  ["Educational Brokerage Agency", "教育中介机构"],
  ["Research-Practice Partnership", "研究-实践伙伴关系"],
  ["Quality Use of Research Evidence Framework", "研究证据质量使用框架"],
  ["Implementation Fidelity", "实施忠实度"],
  ["Research Utilization Models", "研究利用模型"],
  ["Knowledge Mediation", "知识中介"],
]

const useReadings = {
  "Research-Practice Partnership": [
    ["Engagement in and with Research", "教师科研参与"],
    ["Action Research", "行动研究"],
    ["Research Purpose", "研究目的"],
  ],
  "School Enquiry Cycle": [
    ["Research Question", "研究问题"],
    ["Practice-Based Evidence", "基于实践的证据"],
  ],
  "Evidence Standards": [
    ["Gating Procedure", "门控程序"],
    ["What Works Clearinghouse", "WWC 清算中心"],
    ["Every Student Succeeds Act", "ESSA 证据层级"],
  ],
  PRISMA: [
    ["Systematic Review", "系统综述"],
    ["Literature Search", "文献检索"],
  ],
  "Study Design and Implementation Assessment Device": [
    ["Campbellian Validity Framework", "坎贝尔效度框架"],
    ["Mixed Methods Appraisal Tool", "MMAT 混合评价"],
    ["AMSTAR", "AMSTAR 质量工具"],
  ],
  "EEF Padlock Security Rating": [
    ["Weight of Evidence Framework", "证据权重框架"],
    ["Research Synthesis", "研究综合"],
    ["Gorard's Trustworthiness Sieve", "可信度筛子"],
  ],
  "Educational Brokerage Agency": [
    ["Knowledge Mobilisation", "知识动员"],
    ["EEF Teaching and Learning Toolkit", "EEF 教学工具包"],
    ["Research Schools Network", "研究学校网络"],
  ],
  "Knowledge Mediation": [
    ["Research Knowledge Mobilisation Model", "研究知识动员模型"],
    ["Policy Brokerage", "政策中介"],
  ],
  "Implementation Fidelity": [
    ["Implementation and Process Evaluation", "实施与过程评估"],
    ["External Validity", "外部效度"],
  ],
  "Engineered Evidence": [["Local Knowledge in Evidence-Based Policy", "政策中的地方知识"]],
  "Research Utilization Models": [
    ["Four Generations of Research Use", "研究使用的四代演进"],
    ["Push and Pull Models of Knowledge Mobilisation", "知识动员的推拉模型"],
    ["Evidence-Informed Practice", "证据知情实践"],
  ],
  "Quality Use of Research Evidence Framework": [
    ["Profession-Sensitive Conceptualisations of Research Use", "专业敏感型研究使用"],
  ],
}

const voices = [
  ["Robert Slavin", "倡导", "证据本位改革"],
  ["John Hattie", "综合", "可见的学习"],
  ["Chris Brown", "使用", "证据知情学校"],
  ["Stephen Gorard", "审查", "研究可信度筛子"],
  ["Ray Pawson", "评估", "实在论综合"],
  ["Nancy Cartwright", "质疑", "证据外推"],
  ["Gert Biesta", "批判", "教育目的"],
]

const fixedCases = [
  [
    "Education Endowment Foundation",
    "EEF",
    "英国",
    "资助与工具包",
    "从试验资助到学校里的教学工具包。",
    [
      "EEF Teaching and Learning Toolkit",
      "Research Schools Network",
      "EEF Padlock Security Rating",
    ],
  ],
  [
    "What Works Clearinghouse",
    "WWC",
    "美国",
    "清算中心",
    "从研究审查标准到面向教师的实践指南。",
    [
      "Institute of Education Sciences",
      "Every Student Succeeds Act",
      "Study Design and Implementation Assessment Device",
    ],
  ],
  [
    "Visible Learning",
    "Visible Learning",
    "新西兰",
    "元分析框架",
    "把八百多项元分析排成影响因素序列。",
    ["John Hattie", "Visible Learning Meta-X", "Meta-meta-analysis"],
  ],
  [
    "Evidence for ESSA",
    "Evidence for ESSA",
    "美国",
    "项目检索",
    "按 ESSA 证据层级检索可采用的教学项目。",
    ["Robert Slavin", "Best Evidence Encyclopedia", "Every Student Succeeds Act"],
  ],
]

const caseBrands = {
  "Education Endowment Foundation": [
    "eef-logo.svg",
    "https://educationendowmentfoundation.org.uk/",
    "EEF 官网",
  ],
  "What Works Clearinghouse": ["wwc-logo.png", "https://ies.ed.gov/ncee/wwc/", "WWC 官网"],
  "Visible Learning": [
    "visible-learning-logo.svg",
    "https://www.visiblelearningmetax.com/",
    "Visible Learning MetaX 官网",
  ],
  "Evidence for ESSA": [
    "essa-logo.svg",
    "https://www.evidenceforessa.org/",
    "Evidence for ESSA 官网",
  ],
}

// Countries and functions were traced from wiki bodies and their cited Arguments.
// This pool contains organizations; policy texts, portals and projects stay in context links.
const institutions = [
  [
    "EPPI-Centre",
    "政策与实践证据信息协调中心",
    "英国",
    "研究综合",
    "开展系统综述方法研究，连接政策与实践。",
  ],
  [
    "What Works Network",
    "有效性中心网络",
    "英国",
    "证据协作",
    "连接不同公共政策领域的有效性中心。",
  ],
  [
    "Centre for the Use of Research and Evidence in Education",
    "教育研究与证据使用中心",
    "英国",
    "教师专业学习",
    "面向教师转译研究，支持专业学习。",
  ],
  [
    "Institute for Effective Education",
    "有效教育研究所",
    "英国",
    "干预研究",
    "连接教育干预研究与学校实践。",
  ],
  [
    "Evidence-Based Teachers Network",
    "循证教师网络",
    "英国",
    "教师网络",
    "连接教师与循证教学实践。",
  ],
  ["Education Media Centre", "教育媒体中心", "英国", "公共传播", "为教育新闻报道提供研究证据。"],
  [
    "Education Endowment Foundation",
    "教育捐赠基金会",
    "英国",
    "资助与工具包",
    "资助独立评估，向学校提供教学证据。",
  ],
  [
    "What Works Clearinghouse",
    "有效干预清算中心",
    "美国",
    "研究审查",
    "按公开标准审查教育干预研究；阅读条目中的运行沿革。",
  ],
  [
    "Institute of Education Sciences",
    "教育科学研究所",
    "美国",
    "教育科研",
    "教育研究资助与证据基础设施的制度入口。",
  ],
  [
    "Clearing House Unterricht",
    "教学研究清算中心",
    "德国",
    "元分析转译",
    "将教学元分析转译为面向教师教育者的简要评介。",
  ],
  [
    "Danish Clearinghouse for Educational Research",
    "教育研究清算中心",
    "丹麦",
    "历史机构",
    "系统综述中介案例；Burns 与 Schuller（2022）追踪其关闭。",
  ],
  [
    "Kunnskapssenter for utdanning",
    "教育知识中心",
    "挪威",
    "研究综合",
    "综合教育研究，并纳入实践者参与。",
  ],
  [
    "Swedish Institute for Educational Research",
    "瑞典教育研究所",
    "瑞典",
    "综述与资助",
    "通过系统综述和实践者对话识别研究需求。",
  ],
  [
    "Swiss Coordination Centre for Research in Education",
    "教育研究协调中心",
    "瑞士",
    "研究协调",
    "连接联邦与州的教育研究及政策需求。",
  ],
  [
    "Netherlands Initiative for Education Research",
    "荷兰教育研究倡议",
    "荷兰",
    "科研资助与协调",
    "统筹教育研究及资助，并通过 Kennisrotonde 回应实践问题。",
  ],
  [
    "Top Institute for Evidence-Based Education Research",
    "证据本位教育研究顶尖研究所",
    "荷兰",
    "跨大学研究",
    "把干预评价与知识传播连接到教师培训。",
  ],
  [
    "National Institute for Educational Policy Research",
    "国立教育政策研究所",
    "日本",
    "政策研究",
    "连接教育研究与国家教育政策需求。",
  ],
  [
    "Education Reform Initiative",
    "教育改革倡议",
    "土耳其",
    "政策中介",
    "依托大学与民间基金会支持开展教育政策研究。",
  ],
  [
    "Canadian Council on Learning",
    "加拿大学习委员会",
    "加拿大",
    "历史机构",
    "跨省知识中介案例；Burns 与 Schuller（2022）追踪其关闭。",
  ],
  [
    "Australian Education Research Organisation",
    "澳大利亚教育研究组织",
    "澳大利亚",
    "国家证据机构",
    "支持教育证据生成与实践转化。",
  ],
  [
    "Evidence for Learning",
    "证据学习中心",
    "澳大利亚",
    "工具包本土化",
    "把教学证据综合转译到澳大利亚学校语境。",
  ],
  [
    "Centre for Evidence and Implementation",
    "证据与实施中心",
    "澳大利亚 / 跨国",
    "实施支持",
    "开展研究综合与评估，支持公共服务中的证据实施。",
  ],
  [
    "SUMMA",
    "拉美和加勒比教育研究与创新实验室",
    "智利 / 拉美",
    "区域中介",
    "连接区域教育研究、教学工具包与本土评估。",
  ],
  [
    "Campbell Collaboration",
    "坎贝尔协作组织",
    "全球",
    "系统综述协作",
    "生产与传播教育和社会政策领域的系统综述。",
  ],
  [
    "Evidence for Education Network",
    "教育证据网络",
    "全球",
    "跨国证据网络",
    "连接教育证据机构，支持工具本土化与知识交流。",
  ],
  [
    "Centre for Educational Research and Innovation",
    "教育研究与创新中心",
    "OECD",
    "教育研发",
    "通过跨国研究探索教育研究与政策实践的联系。",
  ],
  [
    "Building Evidence in Education",
    "构建教育证据工作组",
    "全球",
    "捐助协调",
    "协调教育研究与评估的证据准则。",
  ],
  ["BHP Foundation", "必和必拓基金会", "跨国", "慈善资助", "资助 EEF 的全球教学证据合作项目。"],
]

const practiceNetworks = [
  ["Forschungsmonitor Schule", "学校研究监测平台", "德国", "面向教师与教师教育者评介教育研究。"],
  [
    "Knowledge Network for Applied Education Research",
    "应用教育研究知识网络",
    "加拿大",
    "连接安大略省研究者与学校的知识动员网络。",
  ],
  ["Research Schools Network", "研究学校网络", "英国", "由学校支持证据使用与专业学习。"],
  ["ResearchED", "researchED", "英国 / 跨国", "通过会议连接教师与研究者。"],
  ["Kennisrotonde", "知识环岛", "荷兰", "NRO 面向实践问题的研究问答门户。"],
  ["Best Evidence Synthesis", "最佳证据综合项目", "新西兰", "以研究综合连接教育政策与实践。"],
]

const international = [
  {
    key: "network",
    title: "Evidence for Education Network",
    label: "教育证据网络",
    role: "跨国协作网络",
    note: "从全球研究综合到本土教学工具，沿合作机构、合作项目与资助关系阅读证据的跨国转译。",
    entries: [
      ["Education Endowment Foundation", "EEF", "英国 · 网络协调", "教学工具包与研究评估经验。"],
      ["SUMMA", "SUMMA", "拉美和加勒比 · 区域合作", "连接区域教育研究与本土教学实践。"],
      [
        "Evidence for Learning",
        "Evidence for Learning",
        "澳大利亚 · 本土转译",
        "在澳大利亚语境中使用与转译教学证据。",
      ],
    ],
    links: [
      ["Building a Global Evidence Ecosystem for Teaching", "合作项目 · 构建全球教学证据生态系统"],
      ["BHP Foundation", "项目资助 · 必和必拓基金会"],
    ],
  },
  {
    key: "synthesis",
    title: "Campbell Collaboration",
    label: "坎贝尔协作组织",
    role: "国际研究综合协作",
    note: "组织教育与社会政策领域的系统综述，综合分散研究，为政策与实践提供研究依据。",
    entries: [
      ["Systematic Review", "系统综述", "主要研究形式", "按明确规程检索、筛选与综合研究。"],
      ["Meta-analysis", "元分析", "定量综合方法", "对可比较的研究结果进行统计合并。"],
    ],
    links: [
      ["EPPI-Centre", "相关研究中心 · EPPI-Centre"],
      ["Kunnskapssenter for utdanning", "各国综述机构 · 挪威教育知识中心"],
      ["Swedish Institute for Educational Research", "各国综述机构 · 瑞典教育研究所"],
    ],
  },
  {
    key: "policy",
    title: "OECD",
    label: "经济合作与发展组织",
    role: "政府间政策研究",
    note: "从组织、研究中心到具体项目，考察各国研究如何参与教育政策与实践。",
    entries: [
      [
        "Centre for Educational Research and Innovation",
        "CERI",
        "所属研究中心",
        "教育研究与创新中心开展跨国教育研发。",
      ],
      [
        "Strengthening the Impact of Education Research Project",
        "强化教育研究影响力项目",
        "CERI 研究项目",
        "研究教育证据的使用、中介活动及其支持条件。",
      ],
    ],
    links: [
      [
        "EU Evidence-Informed Education Policy Initiatives",
        "区域政策延伸 · 欧盟证据知情教育政策倡议",
      ],
    ],
  },
  {
    key: "donors",
    title: "Building Evidence in Education",
    label: "构建教育证据工作组",
    role: "多边捐助协调 · BE2",
    note: "协调教育研究与评估的证据准则。阅读这条路径，可以同时关注评估标准和教育援助中的资金安排。",
    entries: [["World Bank", "世界银行", "BE2 发起方之一", "教育研究与发展援助的组织入口。"]],
    links: [["Global Partnership for Education", "教育援助延伸 · 全球教育伙伴关系"]],
  },
]

// The random library also includes the six networks, portals and programmes requested by the user.
// Existing programmes reached through evidence agencies, intervention entries and their Arguments.
const evidenceProjects = [
  ["Enhanced Core Reading Instruction", "增强型核心阅读教学", "多层阅读干预"],
  ["Lindamood Phoneme Sequencing", "林达穆德音素序列项目", "读写干预"],
  ["Read, Write, & Type", "读写与打字", "技术辅助读写"],
  ["Butterfly Phonics", "蝴蝶自然拼读", "读写干预"],
  ["Early Reading Intervention", "早期阅读干预", "读写干预"],
  ["Targeted Reading Intervention", "目标阅读干预", "读写干预"],
  ["Early Steps", "早期起步", "读写干预"],
  ["Intensive Reading Remediation", "密集阅读补救", "读写干预"],
  ["Reach", "Reach 读写干预", "读写干预"],
  ["Perry Beeches", "佩里比奇斯辅导项目", "个别辅导"],
  ["Start Making a Reader Today", "今日起步做读者", "志愿者伴读"],
  ["FocusMath", "聚焦数学", "数学干预"],
  ["Numbers Count", "数数算算", "数学干预"],
  ["Math Recovery", "数学恢复方案", "数学干预"],
  ["Catch Up Numeracy", "Catch Up 数学辅导", "数学干预"],
  ["Galaxy Math", "银河数学", "数学干预"],
  ["Pirate Math", "海盗数学", "数学干预"],
  ["Tutor-Assisted Math Problem Solving", "助教辅助数学问题解决", "数学干预"],
  ["Cooperative Integrated Reading and Composition", "合作整合阅读与写作 CIRC", "合作读写方案"],

  ["Success for All", "人人成功", "读写干预"],
  ["Reading Recovery", "阅读恢复方案", "读写干预"],
  ["Reading Rescue", "阅读营救", "读写干预"],
  ["Sound Partners", "声音伙伴", "读写干预"],
  ["Lightning Squad", "闪电读写小组", "读写干预"],
  ["Open Court Reading", "开放式阅读", "课程方案"],
  ["Peer-Assisted Learning Strategies", "同伴辅助学习策略", "同伴辅导"],
  ["SPARK Literacy", "SPARK 读写项目", "读写干预"],
  ["QuickReads", "极速阅读", "读写干预"],
  ["ROOTS", "数学根基方案", "数学干预"],
  ["Number Rockets", "数字火箭", "数学干预"],
  ["Fraction Face-Off!", "分数对决", "数学干预"],
  ["Literacy Octopus", "识字八爪鱼", "证据传播试验"],
  ["Feedback Action Research Trial", "反馈行动研究试验", "教师研究试验"],
  ["Incentivised Pay and Coaching Trial", "教师绩效激励与辅导试验", "试验案例 · 已终止"],
  ["Tennessee STAR Project 1985-1989", "田纳西 STAR 班级规模试验", "历史试验"],
  ["Investing in Innovation Program", "创新投资项目 i3", "资助计划"],
  ["Education Innovation and Research", "教育创新与研究计划 EIR", "资助计划"],
  ["Comprehensive School Reform Program", "全面学校改革计划", "资助计划"],
  ["Monash Q Project", "莫纳什 Q 项目", "研究使用"],
  ["Teacher Choices", "教师选择", "评估资助"],
  ["Researching School Choices", "研究学校选择", "评估资助"],
  ["Building a Global Evidence Ecosystem for Teaching", "全球教学证据生态项目", "跨国协作"],
  ["Strengthening the Impact of Education Research Project", "强化教育研究影响力项目", "研究使用"],
  ["Best Evidence Synthesis", "最佳证据综合项目", "研究综合"],
]
const projectMetadata = new Map(
  evidenceProjects.map(([title, label, kind]) => [title, { label, kind }]),
)

const institutionPool = [
  ...institutions,
  ...practiceNetworks.map(([title, label, country, note], index) => [
    title,
    label,
    country,
    ["研究门户", "知识动员网络", "学校网络", "教师会议网络", "知识问答门户", "研究综合项目"][index],
    note,
  ]),
]

// ---------------------------------------------------------------------------
// §04 International panorama (Steiner-Khamsi et al., 2024 + transnational
// evidence networks). Every node links to a verified wiki entry when present.
// ---------------------------------------------------------------------------

const intlLayers = [
  ["all", "全景视图", "完整呈现四大层级与全部关联"],
  ["bigfive", "五大国际组织", "OECD、世界银行、GPE、UNESCO、UNICEF 工具包与利基"],
  ["alliances", "同盟与竞争", "BE2 排他同盟 vs 学习数据协定 LDC，以及慈善基金争夺"],
  ["networks", "循证协作网络", "EEN、EEF 工具包、SUMMA/E4L/NRO、坎贝尔与 CERI 案例桥接"],
  ["national", "国家过滤与批判", "方法论跨国主义、转移空间、外化机制与数字治理 2.0 批判"],
]

const intlNodes = [
  // Zone 01: Funders & Global Education Governing Complex (x: 14..430, y: 12..184)
  {
    key: "gates",
    title: "Bill & Melinda Gates Foundation",
    label: "盖茨基金会",
    x: 108,
    y: 68,
    w: 132,
    kind: "funder",
    layers: ["all", "bigfive", "alliances"],
    badge: "私人慈善资本",
    desc: "比尔及梅琳达·盖茨基金会等私人慈善资本深度资助五大国际组织（尤其 OECD 非成员国测评扩张），加剧多边机构间的赠款与利基竞争。",
  },
  {
    key: "bhp",
    title: "BHP Foundation",
    label: "必和必拓基金会",
    x: 318,
    y: 68,
    w: 144,
    kind: "funder",
    layers: ["all", "alliances", "networks"],
    badge: "跨国慈善资助",
    desc: "资助 EEF 发起“构建全球教学证据生态系统”合作项目，支撑教学工具包在拉美、澳大利亚等地区的跨国本土转译。",
  },
  {
    key: "complex",
    title: "Global Education Governing Complex",
    label: "全球教育治理复合体",
    x: 128,
    y: 146,
    w: 184,
    kind: "hub",
    layers: ["all", "bigfive", "alliances", "national"],
    badge: "核心构念 · Ydesen 2019",
    desc: "由五大国际组织连同成员国、跨国企业与私人慈善基金会构成的跨国规制网络，将可量化、可比较、可标准化的知识武器化以问责各国政府。",
  },
  {
    key: "brokerage",
    title: "Policy Brokerage",
    label: "政策中介",
    x: 334,
    y: 146,
    w: 118,
    kind: "node",
    layers: ["all", "bigfive", "alliances", "national"],
    badge: "供给侧机制",
    desc: "超越中立的“知识中介”：当国际组织集内部知识生产、政策方案推介与项目资助于一体，并借量化硬事实构筑理性表象时，即演化为政治化的政策中介。",
  },

  // Zone 02: Transnational Evidence Networks (x: 446..1186, y: 12..184)
  {
    key: "eco_proj",
    title: "Building a Global Evidence Ecosystem for Teaching",
    label: "全球教学证据生态",
    x: 536,
    y: 68,
    w: 140,
    kind: "node",
    layers: ["all", "networks"],
    badge: "跨国合作项目",
    desc: "由 BHP Foundation 资助、EEF 统筹的跨国项目，推动循证教学工具包的国际共享，并直接演化出教育证据网络（EEN）。",
  },
  {
    key: "een",
    title: "Evidence for Education Network",
    label: "EEN 教育证据网络",
    x: 748,
    y: 68,
    w: 162,
    kind: "hub",
    layers: ["all", "networks"],
    badge: "跨国循证协作网络",
    desc: "连接全球多国教育证据中介机构的协作网络，围绕教学与学习工具包开展本土化转译、评估经验互鉴与实践推广。",
  },
  {
    key: "eef",
    title: "Education Endowment Foundation",
    label: "EEF 英国 · 协调",
    x: 536,
    y: 146,
    w: 140,
    kind: "node",
    layers: ["all", "networks", "bigfive"],
    badge: "网络协调 / OECD 案例",
    desc: "英国教育捐赠基金会：既承担 EEN 网络协调与工具包供给，也是 OECD/CERI“强化教育研究影响力项目”重点剖析的循证中介案例。",
  },
  {
    key: "toolkit",
    title: "EEF Teaching and Learning Toolkit",
    label: "教学与学习工具包",
    x: 748,
    y: 146,
    w: 148,
    kind: "node",
    layers: ["all", "networks"],
    badge: "共享转译资源",
    desc: "以效应量、成本与挂锁评级汇总教学干预证据，是 EEN 跨国协作中最核心的共同资源与本土转译载体。",
  },
  {
    key: "summa",
    title: "SUMMA",
    label: "SUMMA · 拉美",
    x: 944,
    y: 52,
    w: 118,
    kind: "node",
    layers: ["all", "networks"],
    badge: "区域证据伙伴",
    desc: "拉美和加勒比教育研究与创新实验室，负责将全球教学证据与工具包转译适配至拉美区域语境。",
  },
  {
    key: "e4l",
    title: "Evidence for Learning",
    label: "E4L · 澳大利亚",
    x: 944,
    y: 102,
    w: 118,
    kind: "node",
    layers: ["all", "networks"],
    badge: "国别转译伙伴",
    desc: "澳大利亚证据学习中心，围绕教学工具包开展本土语境下的研究综合与学校实践支持。",
  },
  {
    key: "nro",
    title: "Netherlands Initiative for Education Research",
    label: "NRO · 荷兰",
    x: 944,
    y: 152,
    w: 118,
    kind: "node",
    layers: ["all", "networks"],
    badge: "科研资助与中介",
    desc: "荷兰教育研究倡议，统筹教育研究资助并与 EEN 伙伴开展跨国证据中介交流。",
  },
  {
    key: "campbell",
    title: "Campbell Collaboration",
    label: "坎贝尔协作组织",
    x: 1108,
    y: 68,
    w: 128,
    kind: "node",
    layers: ["all", "networks"],
    badge: "国际系统综述协作",
    desc: "生产与传播教育和社会政策领域的国际系统综述与元分析，为各国清算中心提供方法学与综述基础。",
  },
  {
    key: "eppi",
    title: "EPPI-Centre",
    label: "EPPI-Centre",
    x: 1108,
    y: 146,
    w: 128,
    kind: "node",
    layers: ["all", "networks"],
    badge: "综述方法学中心",
    desc: "伦敦大学学院政策与实践证据信息协调中心，长期推动系统综述方法创新与跨国证据综合协作。",
  },

  // Zone 03: The "Big Five" IOs & Rival Alliances (x: 14..1186, y: 204..474)
  // Col 1: GPE (xCenter = 134)
  {
    key: "gpe",
    title: "Global Partnership for Education",
    label: "GPE 全球教育伙伴关系",
    x: 134,
    y: 280,
    w: 184,
    kind: "hub",
    layers: ["all", "bigfive", "alliances"],
    badge: "多方资金 · 区域同侪互学",
    desc: "名义上为多利益相关者平台，实质由西方核心捐助国主导；通过国家教育计划（ESP）赠款与联合部门审查协调发展中国家教育援助。",
  },
  {
    key: "kix",
    title: "Knowledge and Innovation Exchange",
    label: "KIX 知识与创新交流",
    x: 134,
    y: 342,
    w: 164,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "GPE 区域知识枢纽",
    desc: "GPE 在全球南方设立 4 大区域知识中介枢纽（Regional Hubs），推动区域内部同侪互学并将中介触角嵌入发展中国家教育部。",
  },
  {
    key: "sdg4",
    title: "UN Sustainable Development Goals",
    label: "SDG 4 · 协同修辞",
    x: 134,
    y: 404,
    w: 152,
    kind: "node",
    layers: ["all", "bigfive", "alliances"],
    badge: "共同议程表象",
    desc: "五大组织在公开话语中共同承诺推进联合国 2030 可持续发展目标（SDG 4），但表面多边协作之下隐藏着排他性同盟与利基争夺。",
  },

  // Col 2: OECD (xCenter = 366)
  {
    key: "oecd",
    title: "OECD",
    label: "OECD 经合组织",
    x: 366,
    y: 280,
    w: 156,
    kind: "hub",
    layers: ["all", "bigfive", "alliances", "networks", "national"],
    badge: "经济协调 · 外向国别对照",
    desc: "从冷战“经济北约”演化为跨国指标帝国；WERD 实证显示其报告高度依赖外向型国别横向对照，借软法与排名实施远程规制。",
  },
  {
    key: "pisa",
    title: "PISA",
    label: "PISA / TALIS / PIAAC",
    x: 366,
    y: 340,
    w: 170,
    kind: "node",
    layers: ["all", "bigfive", "national"],
    badge: "旗舰测评产品矩阵",
    desc: "以 PISA 为核心，衍生 TALIS、PIAAC 与 PISA-D，并通过非成员国扩张将量化排名与“命名与羞辱”常规化。",
  },
  {
    key: "eag",
    title: "Education at a Glance",
    label: "INES · 教育概览",
    x: 366,
    y: 388,
    w: 156,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "跨国指标体系",
    desc: "始于 1980 年代 INES 指标项目与 1992 年《教育概览》（EAG），连同 Education GPS 构筑起不可逆转的跨国统计参照系。",
  },
  {
    key: "ceri",
    title: "Strengthening the Impact of Education Research Project",
    label: "CERI · 研究影响力",
    x: 366,
    y: 438,
    w: 162,
    kind: "node",
    layers: ["all", "bigfive", "networks"],
    badge: "CERI 循证研究项目",
    desc: "OECD 教育研究与创新中心（CERI）开展的跨国项目，考察各国证据中介机制，并将英国 EEF 作为核心案例加以讨论。",
  },

  // Col 3: World Bank (xCenter = 598)
  {
    key: "wb",
    title: "World Bank",
    label: "World Bank 世界银行",
    x: 598,
    y: 280,
    w: 176,
    kind: "hub",
    layers: ["all", "bigfive", "alliances", "national"],
    badge: "经济协调 · 自指实践仓库",
    desc: "1980 年脱离 UNESCO 人文路线后，依托放贷附加条件与 1,120 项教育回报率数据库，以高度自指的方式向全球南方推销定制处方。",
  },
  {
    key: "saber",
    title: "Systems Approach for Better Education Results",
    label: "SABER · 最佳实践仓库",
    x: 598,
    y: 340,
    w: 172,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "总部集权评估工具",
    desc: "改善教育成果系统分析法（SABER）：取代去中心化的 GDN 构想，将数据库设计与指标维护权集中于华盛顿总部，反复自我引证。",
  },
  {
    key: "wdi",
    title: "World Development Indicators",
    label: "WDI 1,600指标 · PRSPs",
    x: 598,
    y: 388,
    w: 176,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "量化扩张与贷款条件",
    desc: "世行教育指标库从 1989 年 116 项激增至 2018 年 1,600 项，结合《减贫战略文件》（PRSPs）与 RCTs 实施结构调整规制。",
  },
  {
    key: "be2",
    title: "Building Evidence in Education",
    label: "BE2 构建教育证据工作组",
    x: 598,
    y: 440,
    w: 184,
    kind: "alliance",
    layers: ["all", "bigfive", "alliances"],
    badge: "排他性同盟 · WB+FCDO+USAID",
    desc: "世界银行联合英国 FCDO 与美国 USAID 组建的排他性捐助协调同盟，旨在统一教育评估证据准则并与联合国系统形成割据。",
  },

  // Col 4: UNESCO (xCenter = 830)
  {
    key: "unesco",
    title: "UNESCO",
    label: "UNESCO 教科文组织",
    x: 830,
    y: 280,
    w: 172,
    kind: "hub",
    layers: ["all", "bigfive", "alliances"],
    badge: "专门教育 · 人权规范倡导",
    desc: "坚守人文主义教育哲学与受教育基本人权，以道德威权与国际公约制衡经济组织将教育还原为人力资本与回报率的倾向。",
  },
  {
    key: "gemr",
    title: "Global Education Monitoring Report",
    label: "GEMR 全球监测报告",
    x: 830,
    y: 340,
    w: 162,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "SDG 4 监测旗舰",
    desc: "《全球教育监测报告》负责追踪 SDG 4 全球进展，连同国际教育规划研究所（IIEP）提供规范性倡导与技术援助。",
  },
  {
    key: "uis",
    title: "UNESCO Institute for Statistics",
    label: "UIS 统计研究所",
    x: 830,
    y: 388,
    w: 146,
    kind: "node",
    layers: ["all", "bigfive", "alliances"],
    badge: "联合国官方统计",
    desc: "联合国教科文组织统计研究所，承担跨国教育数据标准与 SDG 4 官方指标监测，与 UNICEF 联合参与学习数据协定。",
  },

  // Col 5: UNICEF (xCenter = 1062)
  {
    key: "unicef",
    title: "UNICEF",
    label: "UNICEF 儿童基金会",
    x: 1062,
    y: 280,
    w: 168,
    kind: "hub",
    layers: ["all", "bigfive", "alliances"],
    badge: "儿童权利 · 实地前沿议题",
    desc: "深入战乱与边缘群体一线，以实地调查为证据底色，持续开拓前沿蓝海议题以在拥挤的全球治理市场中维持组织利基。",
  },
  {
    key: "mics",
    title: "Multiple Indicator Cluster Surveys",
    label: "MICS 多指标聚类调查",
    x: 1062,
    y: 340,
    w: 168,
    kind: "node",
    layers: ["all", "bigfive"],
    badge: "实地家庭抽样数据",
    desc: "聚焦最弱势与边缘化儿童群体的实地入户调查工具，为儿童权利保护与危机情境教育干预提供一手数据。",
  },
  {
    key: "sel",
    title: "Social-Emotional Learning",
    label: "SEL 社会情感学习",
    x: 1062,
    y: 388,
    w: 158,
    kind: "node",
    layers: ["all", "bigfive", "alliances"],
    badge: "组织利基争夺案例",
    desc: "UNICEF 率先将 SEL 推向全球政策议程；其号召力得到验证后，OECD 与 UNESCO 迅速跨界推出各自测评框架，挤压先发利基。",
  },

  // Shared UN Rival Alliance spanning Col 4 & Col 5 (xCenter = 946)
  {
    key: "ldc",
    title: "Learning Data Compact",
    label: "学习数据协定 LDC",
    x: 946,
    y: 440,
    w: 186,
    kind: "alliance",
    layers: ["all", "bigfive", "alliances"],
    badge: "制衡同盟 · UNESCO+UNICEF",
    desc: "UNESCO 与 UNICEF 联合设立的跨国数据协作机制，在学习数据监测主导权上与世界银行牵头的 BE2 同盟形成实质割据与制衡。",
  },

  // Zone 04: Global-National Relational Space & Critical Lenses (x: 14..1186, y: 494..638)
  {
    key: "transnat",
    title: "Methodological Transnationalism",
    label: "方法论跨国主义",
    x: 120,
    y: 548,
    w: 152,
    kind: "node",
    layers: ["all", "national"],
    badge: "认识论基石 · Stone 2020",
    desc: "打破将国家视作孤立容器的方法论民族主义与线性霸权假设，将全球与国家界定为相互依存、彼此嵌入的关系性空间。",
  },
  {
    key: "transfer_sp",
    title: "Transfer Space",
    label: "转移空间 · 464→22 法令过滤",
    x: 386,
    y: 548,
    w: 222,
    kind: "node",
    layers: ["all", "national"],
    badge: "周期性政治过滤",
    desc: "议程设置阶段借力外部权威打破僵局，法定决策阶段实施严苛筛选：挪威 5 个专家委员会列 464 篇文献，最终法令仅留 22 篇（95.3% 损耗，20 篇集中于 OECD DeSeCo 审查组）。",
  },
  {
    key: "extern",
    title: "Externalization",
    label: "策略性外化 · 芬兰奇迹",
    x: 668,
    y: 548,
    w: 184,
    kind: "node",
    layers: ["all", "national"],
    badge: "系统论机制 · Luhmann",
    desc: "外部影响取决于内部建构：本土决策者按需将“芬兰 PISA 奇迹”等参考社会建构为“仿佛有效”的外部客观裁判，以化解国内政治僵局。",
  },
  {
    key: "eu_eip",
    title: "EU Evidence-Informed Education Policy Initiatives",
    label: "欧盟证据知情政策倡议",
    x: 916,
    y: 548,
    w: 180,
    kind: "node",
    layers: ["all", "networks", "national"],
    badge: "区域政策转化案例",
    desc: "欧盟层面的证据知情教育政策倡议，呈现跨国指标、区域协调网络与成员国自主过滤之间的互动。",
  },
  {
    key: "steiner_arg",
    title: "Argument_Steiner-Khamsi_2024_CE",
    label: "Steiner-Khamsi 2024",
    x: 1104,
    y: 548,
    w: 144,
    kind: "hub",
    layers: ["all", "bigfive", "alliances", "national"],
    badge: "核心理论文献 · CE 2024",
    desc: "Steiner-Khamsi, Martens & Ydesen (2024) 提出“数字治理 2.0”比较研究纲领，完整剖析五大国际组织政策中介与国家过滤机制。",
  },

  // Bottom Row: 5 Slate-Teal Critical / Power Tension Nodes (y = 606)
  {
    key: "numbers",
    title: "Governing by Numbers",
    label: "数字治理 2.0",
    x: 126,
    y: 606,
    w: 146,
    kind: "counter",
    layers: ["all", "bigfive", "national"],
    badge: "批判视角",
    desc: "超越早期去情境化测验排名，关注信息过载时代中介机构如何通过工具打包、数字脚手架与理性表象实施规制。",
  },
  {
    key: "soft_power",
    title: "Soft Power by Hard Facts",
    label: "硬事实软权力",
    x: 358,
    y: 606,
    w: 150,
    kind: "counter",
    layers: ["all", "bigfive", "alliances", "national"],
    badge: "批判视角 · Niemann & Martens",
    desc: "非教育专门机构（30 个涉教 IOs 中经济类占 1/3）借助量化统计与跨国排名，在无直接立法权下对主权国家施展强大软权力。",
  },
  {
    key: "exclusion",
    title: "Technologies of Exclusion",
    label: "排除性技术",
    x: 590,
    y: 606,
    w: 144,
    kind: "counter",
    layers: ["all", "bigfive", "national"],
    badge: "批判视角",
    desc: "面对教育领域“专业知识民主化”带来的公众质疑，中介机构以 RCTs 与复杂心理测量模型构筑唯有专家方能解读的统计壁垒。",
  },
  {
    key: "dist_gov",
    title: "Governing at a Distance",
    label: "远处治理",
    x: 822,
    y: 606,
    w: 136,
    kind: "counter",
    layers: ["all", "bigfive", "national"],
    badge: "批判视角",
    desc: "通过标准化指标、同行评议与跨国基准比较，无需直接行政命令即可持续重塑各国教育议程与治理逻辑。",
  },
  {
    key: "crit_pisa",
    title: "Critique of PISA",
    label: "PISA 批判",
    x: 1054,
    y: 606,
    w: 142,
    kind: "counter",
    layers: ["all", "bigfive", "national"],
    badge: "批判视角",
    desc: "反思大规模国际测评对教育目的的窄化、去情境化比较局限以及“命名与羞辱”机制对本土课程生态的扭曲。",
  },
]

const intlEdges = [
  // Zone 01 internal & cross-lane
  {
    from: "gates",
    to: "complex",
    d: "M 108 82 L 108 126",
    kind: "flow",
    layers: ["all", "bigfive", "alliances"],
    label: "慈善资助",
    lx: 108,
    ly: 107,
  },
  {
    from: "complex",
    to: "brokerage",
    d: "M 220 146 L 273 146",
    kind: "flow",
    layers: ["all", "bigfive", "alliances", "national"],
    label: "一体运作",
    lx: 247,
    ly: 137,
  },
  {
    from: "bhp",
    to: "eco_proj",
    d: "M 390 68 L 464 68",
    kind: "flow",
    layers: ["all", "alliances", "networks"],
    label: "项目资助",
    lx: 427,
    ly: 58,
  },

  // Zone 02 internal (EEN & Campbell)
  {
    from: "eef",
    to: "eco_proj",
    d: "M 536 132 L 536 84",
    kind: "flow",
    layers: ["all", "networks"],
    label: "项目发起",
    lx: 536,
    ly: 111,
  },
  {
    from: "eco_proj",
    to: "een",
    d: "M 606 68 L 665 68",
    kind: "flow",
    layers: ["all", "networks"],
    label: "网络沿革",
    lx: 636,
    ly: 58,
  },
  {
    from: "eef",
    to: "toolkit",
    d: "M 606 146 L 672 146",
    kind: "flow",
    layers: ["all", "networks"],
    label: "共同资源",
    lx: 639,
    ly: 137,
  },
  {
    from: "een",
    to: "toolkit",
    d: "M 748 86 L 748 130",
    kind: "flow",
    layers: ["all", "networks"],
    label: "本土转译",
    lx: 748,
    ly: 111,
  },
  {
    from: "een",
    to: "summa",
    d: "M 829 60 C 856 54, 862 52, 883 52",
    kind: "flow",
    layers: ["all", "networks"],
  },
  {
    from: "een",
    to: "e4l",
    d: "M 829 72 C 856 84, 862 102, 883 102",
    kind: "flow",
    layers: ["all", "networks"],
    label: "区域伙伴",
    lx: 858,
    ly: 92,
  },
  {
    from: "een",
    to: "nro",
    d: "M 829 80 C 856 114, 862 152, 883 152",
    kind: "flow",
    layers: ["all", "networks"],
  },
  {
    from: "campbell",
    to: "eppi",
    d: "M 1108 82 L 1108 130",
    kind: "both",
    layers: ["all", "networks"],
    label: "综述协作",
    lx: 1108,
    ly: 109,
  },

  // Cross-lane: Zone 01/02 -> Zone 03
  {
    from: "complex",
    to: "gpe",
    d: "M 128 164 L 128 260",
    kind: "flow",
    layers: ["all", "bigfive", "alliances"],
    label: "复合体核心",
    lx: 128,
    ly: 196,
  },
  {
    from: "brokerage",
    to: "oecd",
    d: "M 334 160 C 334 196, 366 196, 366 260",
    kind: "flow",
    layers: ["all", "bigfive", "alliances"],
    label: "工具打包",
    lx: 356,
    ly: 196,
  },
  {
    from: "brokerage",
    to: "wb",
    d: "M 360 160 C 360 194, 598 194, 598 260",
    kind: "flow",
    layers: ["all", "bigfive", "alliances"],
  },
  // Key bridge: EEF -> OECD/CERI (routed cleanly down the vertical gutter x=482 between Col 2 & Col 3)
  {
    from: "eef",
    to: "ceri",
    d: "M 536 160 C 536 194, 482 194, 482 230 L 482 422 C 482 438, 470 438, 449 438",
    kind: "bridge",
    layers: ["all", "bigfive", "networks"],
    label: "研究案例",
    lx: 482,
    ly: 315,
  },

  // Zone 03 internal vertical chains
  { from: "gpe", to: "kix", d: "M 134 298 L 134 326", kind: "flow", layers: ["all", "bigfive"] },
  { from: "kix", to: "sdg4", d: "M 134 356 L 134 388", kind: "flow", layers: ["all", "bigfive", "alliances"] },
  { from: "oecd", to: "pisa", d: "M 366 298 L 366 324", kind: "flow", layers: ["all", "bigfive", "national"] },
  { from: "pisa", to: "eag", d: "M 366 354 L 366 372", kind: "flow", layers: ["all", "bigfive"] },
  { from: "eag", to: "ceri", d: "M 366 402 L 366 422", kind: "flow", layers: ["all", "bigfive", "networks"] },
  { from: "wb", to: "saber", d: "M 598 298 L 598 324", kind: "flow", layers: ["all", "bigfive"] },
  { from: "saber", to: "wdi", d: "M 598 354 L 598 372", kind: "flow", layers: ["all", "bigfive"] },
  { from: "wdi", to: "be2", d: "M 598 402 L 598 424", kind: "flow", layers: ["all", "bigfive", "alliances"] },
  { from: "unesco", to: "gemr", d: "M 830 298 L 830 324", kind: "flow", layers: ["all", "bigfive"] },
  { from: "gemr", to: "uis", d: "M 830 354 L 830 372", kind: "flow", layers: ["all", "bigfive", "alliances"] },
  { from: "uis", to: "ldc", d: "M 830 402 C 830 422, 872 422, 898 426", kind: "flow", layers: ["all", "bigfive", "alliances"] },
  { from: "unicef", to: "mics", d: "M 1062 298 L 1062 324", kind: "flow", layers: ["all", "bigfive"] },
  { from: "mics", to: "sel", d: "M 1062 354 L 1062 372", kind: "flow", layers: ["all", "bigfive", "alliances"] },
  { from: "sel", to: "ldc", d: "M 1062 402 C 1062 422, 1020 422, 994 426", kind: "flow", layers: ["all", "bigfive", "alliances"] },

  // Rival coalition tension: BE2 <-> LDC (open 160px gap between x=690 and x=853!)
  {
    from: "be2",
    to: "ldc",
    d: "M 692 440 L 851 440",
    kind: "counter-both",
    layers: ["all", "bigfive", "alliances"],
    label: "排他同盟制衡",
    lx: 772,
    ly: 430,
  },

  // Cross-lane: Zone 03 -> Zone 04
  {
    from: "oecd",
    to: "transfer_sp",
    d: "M 366 474 L 366 532",
    kind: "flow",
    layers: ["all", "bigfive", "national"],
    label: "硬事实供给",
    lx: 366,
    ly: 486,
  },
  {
    from: "wb",
    to: "extern",
    d: "M 598 474 C 598 488, 668 486, 668 532",
    kind: "flow",
    layers: ["all", "bigfive", "national"],
    label: "外化动员",
    lx: 650,
    ly: 486,
  },

  // Zone 04 internal relational flow
  {
    from: "transnat",
    to: "transfer_sp",
    d: "M 196 548 L 273 548",
    kind: "flow",
    layers: ["all", "national"],
    label: "关系空间",
    lx: 235,
    ly: 538,
  },
  {
    from: "transfer_sp",
    to: "extern",
    d: "M 497 548 L 574 548",
    kind: "both",
    layers: ["all", "national"],
    label: "仿佛有效",
    lx: 536,
    ly: 538,
  },
  {
    from: "extern",
    to: "eu_eip",
    d: "M 760 548 L 824 548",
    kind: "flow",
    layers: ["all", "networks", "national"],
    label: "区域转译",
    lx: 792,
    ly: 538,
  },

  // Bottom critical lenses pointing up into the governance layers
  {
    from: "numbers",
    to: "transnat",
    d: "M 126 592 L 126 564",
    kind: "counter",
    layers: ["all", "bigfive", "national"],
  },
  {
    from: "soft_power",
    to: "transfer_sp",
    d: "M 358 592 L 358 564",
    kind: "counter",
    layers: ["all", "bigfive", "alliances", "national"],
  },
  {
    from: "exclusion",
    to: "extern",
    d: "M 590 592 C 590 578, 636 578, 636 564",
    kind: "counter",
    layers: ["all", "bigfive", "national"],
  },
  {
    from: "dist_gov",
    to: "eu_eip",
    d: "M 822 592 C 822 578, 868 578, 868 564",
    kind: "counter",
    layers: ["all", "bigfive", "national"],
  },
  {
    from: "crit_pisa",
    to: "steiner_arg",
    d: "M 1054 592 C 1054 578, 1084 578, 1084 564",
    kind: "counter",
    layers: ["all", "bigfive", "national"],
  },
]

const conceptContrasts = {
  "Evidence-Based Education": ["Critique of Evidence-Based Education", "循证教育批判"],
  "Evidence-Based Policy-Making": ["Policy-Based Evidence-Making", "基于政策的证据制造"],
  "Evidence Standards": ["Local Knowledge in Evidence-Based Policy", "证据本位政策中的地方知识"],
  "Evidence Ecosystem": ["Evidence Backlash", "证据反弹"],
}

const ladder = [
  ["Meta-analysis", "系统综述与元分析", 4],
  ["Randomised Controlled Trials", "随机对照试验", 3],
  ["Quasi-Experimental Designs", "准实验设计", 2],
  ["Practice-Based Evidence", "实践中的经验", 1],
]

const sections = [
  ["methods", "产生与评价", "Production"],
  ["transfer", "传播与使用", "Transfer"],
  ["cases", "各国案例", "Cases"],
  ["international", "国际机构与协作", "International"],
  ["discover", "随机发现", "Discover"],
  ["latest", "最新条目", "Latest"],
]

// ---------------------------------------------------------------------------

const titleFor = (page) => page.frontmatter?.title ?? page.slug.split("/").pop()
const hrefFor = (page) => `/${page.slug}`
const displayFor = (page) => page.frontmatter?.argument_display_title ?? titleFor(page)
const linksOf = (page) => (Array.isArray(page.links) ? page.links : Object.keys(page.links ?? {}))
const pad = (index) => String(index + 1).padStart(2, "0")

export function evidenceTopicData(pages) {
  const byTitle = new Map(pages.map((page) => [titleFor(page), page]))
  const find = (title) => byTitle.get(title)
  const inbound = new Map()
  for (const page of pages) {
    for (const slug of new Set(linksOf(page))) inbound.set(slug, (inbound.get(slug) ?? 0) + 1)
  }
  const countFor = (page) => (page ? (inbound.get(page.slug) ?? 0) : 0)
  const curated = new Set([
    ...evidenceProjects.map(([title]) => title),
    ...concepts.map(([title]) => title),
    ...methods.flatMap((group) => group.items.flatMap(([title, , critique]) => [title, critique])),
    ...stages.map(([, , title]) => title),
    ...stageTopics.flatMap((topics) =>
      topics.flatMap(([title, , , critique]) => [title, critique?.[0]]),
    ),
    ...mechanisms.map(([title]) => title),
    ...Object.values(useReadings).flatMap((entries) => entries.map(([title]) => title)),
    "Poor Research Use",
    ...Object.entries(conceptContrasts).flatMap(([title, [counter]]) => [title, counter]),
    "What Works Movement",
    "Engineered Evidence",
    "Practice-Based Evidence",
    "Democratising Evidence",
    "Evidence Era",
    ...voices.map(([title]) => title),
    ...fixedCases.flatMap(([title, , , , , related]) => [title, ...related]),
    ...institutions.map(([title]) => title),
    ...intlNodes.map((node) => node.title),
    "International Large-Scale Assessments",
    "Education-for-Mandates",
    "Warehousing of Good Practices",
    "Finnish PISA Miracle",
    "Global Development Network",
    "Governing at a Distance",
    "Critique of PISA",
    ...practiceNetworks.map(([title]) => title),
    ...international.flatMap((group) => [
      group.title,
      ...group.entries.map(([title]) => title),
      ...group.links.map(([title]) => title),
    ]),
    "Educational Evidence Clearinghouses",
    "Research Utilization Models",
    "Professional Judgment",
    "Evidence-Informed Decision-Making",
  ])
  curated.delete(undefined)
  const roots = [
    "Evidence-Based Education",
    "Critique of Evidence-Based Education",
    "Educational Evidence Clearinghouses",
    "Educational Brokerage Agency",
    "Research Utilization",
    ...fixedCases.map(([title]) => title),
  ]
    .map(find)
    .filter(Boolean)
  // Follow evidence-specific entries to their Arguments, including reverse links.
  // Broad organizations (OECD, World Bank, funders) do not seed unrelated research.
  const seedTitles = new Set([
    ...evidenceProjects.map(([title]) => title),
    ...concepts.map(([title]) => title),
    ...mechanisms.map(([title]) => title),
    ...institutions.map(([title]) => title),
    ...practiceNetworks.map(([title]) => title),
    "Critique of Evidence-Based Education",
    "Educational Evidence Clearinghouses",
  ])
  const evidenceSeeds = pages.filter(
    (page) => seedTitles.has(titleFor(page)) && titleFor(page) !== "BHP Foundation",
  )
  const seedSlugs = new Set([...roots, ...evidenceSeeds].map((page) => page.slug))
  const argumentSlugs = new Set(
    [...roots, ...evidenceSeeds].flatMap((page) =>
      linksOf(page).filter((slug) => slug.startsWith("wiki/arguments/")),
    ),
  )
  const scope = pages.filter(
    (page) =>
      curated.has(titleFor(page)) ||
      argumentSlugs.has(page.slug) ||
      (page.slug.startsWith("wiki/arguments/") &&
        linksOf(page).some((slug) => seedSlugs.has(slug))),
  )
  const dateFor = (page) => page.dates?.modified ?? page.dates?.created
  const latest = [...scope]
    .sort((first, second) => (dateFor(second)?.getTime() ?? 0) - (dateFor(first)?.getTime() ?? 0))
    .slice(0, 6)
  return { find, scope, latest, dateFor, countFor }
}

export function renderEvidenceTopicPage({ pages, displayClass }) {
  const { find, scope, latest, dateFor, countFor } = evidenceTopicData(pages)
  const link = (title, label, className = "") => {
    const page = find(title)
    return (
      page && h("a", { href: hrefFor(page), class: `internal ${className}`.trim() }, label ?? title)
    )
  }
  const count = (title) => countFor(find(title))
  const head = (id, index, eyebrow, title, note, action) =>
    h(
      "header",
      { class: "ev-head" },
      h(
        "div",
        null,
        h("span", { class: "ev-eyebrow" }, h("b", null, `§${pad(index)}`), eyebrow),
        h("h2", { id: `evidence-${id}` }, title),
      ),
      h("div", { class: "ev-head-side" }, note && h("p", null, note), action),
    )
  const summaryFor = (page) =>
    String(page.frontmatter?.summary ?? "")
      .replace(/\[\[([^\]]+)\]\]/g, (_, target) => target.split("|").at(-1).replace(/\\$/, ""))
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
  const randomGroup = (label, candidates) =>
    candidates.length > 0 &&
    h(
      "article",
      { class: "ev-draw", "data-evidence-pool": "discover", "data-discovery-category": label },
      h("span", { class: "ev-lettermark", "aria-hidden": "true" }, ({ "概念": "IDEAS", "方法与工具": "METHOD", "人物": "PEOPLE", "研究文献": "READ", "循证项目": "PROJECT" })[label]),
      h("h3", null, h("span", null, label), h("small", null, `${candidates.length} 条`)),
      candidates.map((page, index) =>
        h(
          "a",
          {
            class: "internal ev-draw-item",
            href: hrefFor(page),
            "data-evidence-item": true,
            hidden: index > 0,
            title: displayFor(page),
            "aria-label": `${projectMetadata.get(titleFor(page))?.label ?? displayFor(page)} · ${displayFor(page)}`,
          },
          h("strong", null, projectMetadata.get(titleFor(page))?.label ?? displayFor(page)),
          page.frontmatter?.summary &&
            h("p", { class: "ev-draw-summary", title: summaryFor(page) }, summaryFor(page)),
          h(
            "span",
            { class: "ev-draw-meta" },
            projectMetadata.get(titleFor(page))?.kind ??
              (page.frontmatter?.year ? `${page.frontmatter.year}` : "打开条目"),
            " ↗",
          ),
        ),
      ),
    )
  const contrast = (title) => {
    const pair = conceptContrasts[title]
    return pair && link(pair[0], pair[1], "ev-counter")
  }
  const renderGraphNode = (title, label, x, y, w = 124, isCounter = false, isHub = false) => {
    const page = find(title)
    const hBox = isHub ? 38 : 28
    const inner = h(
      "g",
      { class: `ev-mm-node ${isCounter ? "is-counter" : ""} ${isHub ? "is-hub-rect" : ""}` },
      h("rect", {
        x: x - w / 2,
        y: y - hBox / 2,
        width: w,
        height: hBox,
        rx: isHub ? 19 : 7,
        class: isHub ? "ev-mm-hub-pill" : "ev-mm-pill",
      }),
      h(
        "text",
        {
          x,
          y: y + (isHub ? 4.5 : 4),
          "text-anchor": "middle",
          class: isHub ? "ev-mm-hub-label" : "ev-mm-label",
        },
        isCounter ? `⇄ ${label}` : label,
      ),
    )
    return page
      ? h(
          "a",
          { href: hrefFor(page), class: "internal ev-mm-link", "aria-label": label },
          h("title", null, `${label} · ${title}`),
          inner,
        )
      : inner
  }

  const edgeLabel = (x, y, text, isCounter = false) =>
    h(
      "text",
      {
        x,
        y,
        "text-anchor": "middle",
        class: `ev-edge-label ${isCounter ? "is-counter" : ""}`,
      },
      text,
    )

  const pipelineMap = () =>
    h(
      "svg",
      {
        class: "ev-mindmap-svg ev-pipeline-svg",
        viewBox: "0 0 640 284",
        role: "group",
        "aria-label": "从单一研究到可信证据的有向逻辑图，9个节点可点击阅读",
      },
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: "ev-pipe-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", "stop-color": "#b45335" }),
          h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
        ),
        h(
          "marker",
          {
            id: "ev-pipe-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#9e7d5a" }),
        ),
        h(
          "marker",
          {
            id: "ev-pipe-counter-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#5f7f8c" }),
        ),
      ),
      // Three conceptual stage lanes
      h(
        "g",
        { class: "ev-pipe-lanes", "text-anchor": "middle" },
        h("rect", { x: 10, y: 10, width: 174, height: 176, rx: 10, class: "ev-pipe-lane" }),
        h("rect", { x: 228, y: 10, width: 178, height: 176, rx: 10, class: "ev-pipe-lane" }),
        h("rect", { x: 450, y: 10, width: 180, height: 176, rx: 10, class: "ev-pipe-lane" }),
        h("text", { x: 97, y: 29, class: "ev-pipe-lane-title" }, "01 · 产生（效果与机制）"),
        h("text", { x: 317, y: 29, class: "ev-pipe-lane-title" }, "02 · 综合与审查"),
        h("text", { x: 540, y: 29, class: "ev-pipe-lane-title" }, "03 · 评价与确立"),
      ),
      // Directed edges with explicit relationship labels
      h(
        "g",
        { class: "ev-mm-edges", fill: "none" },
        // RCT -> Meta-analysis
        h("path", { d: "M 168 68 L 240 68", "marker-end": "url(#ev-pipe-arrow)" }),
        // IPE -> Evidence Standards
        h("path", { d: "M 168 150 L 244 150", "marker-end": "url(#ev-pipe-arrow)" }),
        // Meta-analysis -> Evidence Standards (down)
        h("path", { d: "M 317 82 L 317 134", "marker-end": "url(#ev-pipe-arrow)" }),
        // Meta-analysis -> Effect Size
        h("path", { d: "M 392 68 L 478 68", "marker-end": "url(#ev-pipe-arrow)" }),
        // Evidence Standards -> EBE
        h("path", { d: "M 388 150 L 466 150", "marker-end": "url(#ev-pipe-arrow)" }),
        // Effect Size -> EBE (down)
        h("path", { d: "M 540 82 L 540 129", "marker-end": "url(#ev-pipe-arrow)" }),
        // 3 targeted critique arrows pointing straight up to each stage
        h("path", {
          d: "M 97 236 L 97 166",
          class: "is-counter",
          "marker-end": "url(#ev-pipe-counter-arrow)",
        }),
        h("path", {
          d: "M 317 236 L 317 166",
          class: "is-counter",
          "marker-end": "url(#ev-pipe-counter-arrow)",
        }),
        h("path", {
          d: "M 540 236 L 540 172",
          class: "is-counter",
          "marker-end": "url(#ev-pipe-counter-arrow)",
        }),
      ),
      // Explicit edge labels
      edgeLabel(204, 60, "净效应合并"),
      edgeLabel(206, 142, "补充情境机制"),
      edgeLabel(353, 111, "质量审查"),
      edgeLabel(435, 60, "量化效果"),
      edgeLabel(427, 142, "确立可信依据"),
      edgeLabel(574, 108, "支撑排序"),
      edgeLabel(97, 212, "忽视为何起效", true),
      edgeLabel(317, 212, "合并数据失真", true),
      edgeLabel(540, 212, "窄化教育目的", true),
      // Nodes
      renderGraphNode("Randomised Controlled Trials", "随机对照试验 / 准实验", 97, 68, 142),
      renderGraphNode("Implementation and Process Evaluation", "实施与过程评估", 97, 150, 142),
      renderGraphNode("Meta-analysis", "系统综述与元分析", 317, 68, 150),
      renderGraphNode("Evidence Standards", "证据标准与效度", 317, 150, 142),
      renderGraphNode("Effect Size", "效应量", 540, 68, 120),
      renderGraphNode("Evidence-Based Education", "循证教育", 540, 150, 142, false, true),
      // Bottom targeted critique nodes
      renderGraphNode("Black Box RCTs", "黑箱 RCT", 97, 254, 116, true),
      renderGraphNode("Publication Bias", "发表偏倚", 317, 254, 118, true),
      renderGraphNode("Critique of Evidence-Based Education", "循证教育批判", 540, 254, 138, true),
    )

  const ecosystemMap = () =>
    h(
      "svg",
      {
        class: "ev-mindmap-svg ev-ecosystem-svg",
        viewBox: "0 0 640 320",
        role: "group",
        "aria-label": "决策与证据生态图，展示政策推送和实践整合两条路径",
      },
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: "ev-eco-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", "stop-color": "#b45335" }),
          h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
        ),
        h(
          "marker",
          {
            id: "ev-eco-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#9e7d5a" }),
        ),
        h(
          "marker",
          {
            id: "ev-eco-counter-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#5f7f8c" }),
        ),
      ),
      // Two horizontal paradigm bands
      h(
        "g",
        { class: "ev-pipe-lanes" },
        h("rect", { x: 138, y: 58, width: 374, height: 64, rx: 10, class: "ev-pipe-lane" }),
        h("rect", { x: 10, y: 146, width: 506, height: 104, rx: 10, class: "ev-pipe-lane" }),
        h("text", { x: 150, y: 73, class: "ev-pipe-lane-title" }, "自上而下 · 政策推送"),
        h("text", { x: 22, y: 161, class: "ev-pipe-lane-title" }, "双向协商 · 实践整合"),
      ),
      // Directed edges
      h(
        "g",
        { class: "ev-mm-edges", fill: "none" },
        // Research Evidence -> Brokerage
        h("path", { d: "M 106 96 L 154 96", "marker-end": "url(#ev-eco-arrow)" }),
        // Brokerage -> EBPM
        h("path", { d: "M 282 96 L 348 96", "marker-end": "url(#ev-eco-arrow)" }),
        // Research synthesis, professional judgment and local knowledge inform decisions
        h("path", {
          d: "M 78 110 C 118 137, 150 126, 181 192",
          "marker-end": "url(#ev-eco-arrow)",
        }),
        h("path", { d: "M 105 189 Q 120 189 135 201", "marker-end": "url(#ev-eco-arrow)" }),
        h("path", { d: "M 105 227 Q 120 227 135 215", "marker-end": "url(#ev-eco-arrow)" }),
        // Evidence-informed decision-making -> practice
        h("path", { d: "M 245 208 L 271 208", "marker-end": "url(#ev-eco-arrow)" }),
        // EIP <-> Research Utilization (bidirectional)
        h("path", {
          d: "M 383 208 L 411 208",
          "marker-start": "url(#ev-eco-arrow)",
          "marker-end": "url(#ev-eco-arrow)",
        }),
        // EBPM -> Ecosystem hub
        h("path", {
          d: "M 484 96 C 516 96, 520 136, 536 142",
          "marker-end": "url(#ev-eco-arrow)",
        }),
        // RU -> Ecosystem hub
        h("path", {
          d: "M 509 208 C 524 208, 524 165, 536 160",
          "marker-end": "url(#ev-eco-arrow)",
        }),
        // Top failure tension: PBEM -> EBPM
        h("path", {
          d: "M 416 38 L 416 80",
          class: "is-counter",
          "marker-end": "url(#ev-eco-counter-arrow)",
        }),
        // Bottom failure tensions: Evidence Backlash -> EIP & Poor Research Use -> RU
        h("path", {
          d: "M 327 278 L 327 224",
          class: "is-counter",
          "marker-end": "url(#ev-eco-counter-arrow)",
        }),
        h("path", {
          d: "M 461 278 L 461 224",
          class: "is-counter",
          "marker-end": "url(#ev-eco-counter-arrow)",
        }),
      ),
      // Explicit edge labels
      edgeLabel(130, 88, "筛选转译"),
      edgeLabel(131, 123, "与情境对话"),
      edgeLabel(315, 88, "政策供给"),
      edgeLabel(119, 211, "权衡"),
      edgeLabel(259, 200, "实施"),
      edgeLabel(397, 200, "反馈"),
      edgeLabel(516, 102, "制度"),
      edgeLabel(526, 217, "演化"),
      edgeLabel(456, 54, "政治工具化", true),
      edgeLabel(327, 268, "忽视自主与语境", true),
      edgeLabel(461, 268, "机械套用", true),
      // Nodes
      renderGraphNode("Research Synthesis", "研究综合", 60, 96, 92),
      renderGraphNode("Educational Brokerage Agency", "教育中介机构", 220, 96, 124),
      renderGraphNode("Evidence-Based Policy-Making", "循证决策 EBPM", 416, 96, 132),
      renderGraphNode("Professional Judgment", "专业判断", 62, 189, 86),
      renderGraphNode("Local Knowledge in Evidence-Based Policy", "地方知识", 62, 227, 86),
      renderGraphNode("Evidence-Informed Decision-Making", "证据知情决策", 191, 208, 108),
      renderGraphNode("Evidence-Informed Practice", "证据知情实践 EIP", 327, 208, 108),
      renderGraphNode("Research Utilization", "研究利用 / RPP", 461, 208, 96),
      // Right convergence hub
      renderGraphNode("Evidence Ecosystem", "证据生态系统", 584, 150, 102, false, true),
      // Top & bottom tension nodes
      renderGraphNode("Policy-Based Evidence-Making", "基于政策的证据制造", 416, 22, 168, true),
      renderGraphNode("Evidence Backlash", "证据反弹", 327, 294, 108, true),
      renderGraphNode("Poor Research Use", "劣质研究使用", 461, 294, 128, true),
    )

  const methodsDrawing = pipelineMap()
  const evidenceDrawing = ecosystemMap()
  const internationalMap = () => {
    const renderIntlNode = (node) => {
      const page = find(node.title)
      const isHub = node.kind === "hub"
      const isCounter = node.kind === "counter"
      const isAlliance = node.kind === "alliance"
      const hBox = isHub ? 36 : 28
      const cls = [
        "ev-mm-node",
        isCounter ? "is-counter" : "",
        isHub ? "is-hub-rect" : "",
        isAlliance ? "is-alliance" : "",
      ]
        .filter(Boolean)
        .join(" ")
      const inner = h(
        "g",
        {
          class: cls,
          "data-intl-node": node.key,
          "data-intl-layers": node.layers.join(" "),
          "data-intl-badge": node.badge,
          "data-intl-label": node.label,
          "data-intl-desc": node.desc,
          "data-intl-has-link": String(Boolean(page)),
        },
        h("rect", {
          x: node.x - node.w / 2,
          y: node.y - hBox / 2,
          width: node.w,
          height: hBox,
          rx: isHub ? 18 : 7,
          class: isHub ? "ev-mm-hub-pill" : "ev-mm-pill",
        }),
        h(
          "text",
          {
            x: node.x,
            y: node.y + (isHub ? 4.5 : 4),
            "text-anchor": "middle",
            class: isHub ? "ev-mm-hub-label" : "ev-mm-label",
          },
          isCounter ? `⇄ ${node.label}` : node.label,
        ),
      )
      return page
        ? h(
            "a",
            {
              href: hrefFor(page),
              class: "internal ev-mm-link ev-intl-link",
              "aria-label": `${node.label}（${node.badge}）`,
              "data-intl-link": node.key,
              "data-no-popover": "true",
            },
            h("title", null, `${node.label} · ${node.badge} — ${node.desc}`),
            inner,
          )
        : inner
    }

    const markerEndFor = (kind) =>
      kind === "counter" || kind === "counter-both"
        ? "url(#ev-intl-counter-arrow)"
        : "url(#ev-intl-arrow)"
    const markerStartFor = (kind) =>
      kind === "both"
        ? "url(#ev-intl-arrow)"
        : kind === "counter-both"
          ? "url(#ev-intl-counter-arrow)"
          : undefined

    return h(
      "svg",
      {
        class: "ev-mindmap-svg ev-intl-svg",
        viewBox: "0 0 1200 650",
        role: "group",
        "aria-label":
          "国际教育证据治理与跨国协作全景交互图（结合 Steiner-Khamsi et al., 2024），所有节点可悬停高亮并点击阅读",
      },
      h(
        "defs",
        null,
        h(
          "linearGradient",
          { id: "ev-intl-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", "stop-color": "#b45335" }),
          h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
        ),
        h(
          "marker",
          {
            id: "ev-intl-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#9e7d5a" }),
        ),
        h(
          "marker",
          {
            id: "ev-intl-counter-arrow",
            viewBox: "0 0 8 8",
            refX: "6.5",
            refY: "4",
            markerWidth: "5.5",
            markerHeight: "5.5",
            orient: "auto-start-reverse",
          },
          h("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: "#5f7f8c" }),
        ),
      ),
      // 4 Conceptual Swimlanes + 5 Big-Five IO Sub-Columns
      h(
        "g",
        { class: "ev-pipe-lanes" },
        // Zone 01: Funders & Complex
        h("rect", { x: 14, y: 12, width: 416, height: 172, rx: 10, class: "ev-pipe-lane" }),
        h(
          "text",
          { x: 26, y: 30, class: "ev-pipe-lane-title" },
          "01 · 资助底座与治理复合体（Funders & Brokerage）",
        ),
        // Zone 02: Transnational Evidence Networks
        h("rect", { x: 446, y: 12, width: 740, height: 172, rx: 10, class: "ev-pipe-lane" }),
        h(
          "text",
          { x: 458, y: 30, class: "ev-pipe-lane-title" },
          "02 · 跨国循证协作与综述网络（Transnational Evidence Networks）",
        ),
        // Zone 03: The "Big Five" IOs
        h("rect", { x: 14, y: 204, width: 1172, height: 270, rx: 10, class: "ev-pipe-lane" }),
        h(
          "text",
          { x: 26, y: 222, class: "ev-pipe-lane-title" },
          "03 · 五大国际组织：差异化中介工具包、利基竞争与排他性同盟（The Big Five IOs · 30 个涉教 IOs 中经济组织占 33.3%）",
        ),
        // 5 Big-Five subtle sub-columns
        ...[
          [24, "多方资金 · 区域同侪互学"],
          [256, "经济协调 · 外向国别对照"],
          [488, "经济协调 · 自指实践仓库"],
          [720, "专门教育 · 人权规范倡导"],
          [952, "儿童权利 · 实地前沿议题"],
        ].map(([x, subtitle]) =>
          h(
            "g",
            null,
            h("rect", { x, y: 234, width: 220, height: 228, rx: 8, class: "ev-intl-sublane" }),
            h(
              "text",
              { x: x + 110, y: 250, "text-anchor": "middle", class: "ev-intl-sublane-title" },
              subtitle,
            ),
          ),
        ),
        // Zone 04: Global-National Relational Space & Critical Lenses
        h("rect", { x: 14, y: 494, width: 1172, height: 144, rx: 10, class: "ev-pipe-lane" }),
        h(
          "text",
          { x: 26, y: 512, class: "ev-pipe-lane-title" },
          "04 · 全球–国家关系性空间与批判透镜（Methodological Transnationalism & Critical Lenses）",
        ),
      ),
      // Directed & Tension Edges
      h(
        "g",
        { class: "ev-mm-edges ev-intl-edges", fill: "none" },
        intlEdges.map((edge) =>
          h("path", {
            d: edge.d,
            class: [
              edge.kind === "counter" || edge.kind === "counter-both" ? "is-counter" : "",
              edge.kind === "bridge" ? "is-bridge" : "",
            ]
              .filter(Boolean)
              .join(" "),
            "data-from": edge.from,
            "data-to": edge.to,
            "data-intl-layers": edge.layers.join(" "),
            "marker-start": markerStartFor(edge.kind),
            "marker-end": markerEndFor(edge.kind),
          }),
        ),
      ),
      // Crisp Edge Labels
      h(
        "g",
        { class: "ev-intl-edge-labels" },
        intlEdges
          .filter((edge) => edge.label)
          .map((edge) =>
            h(
              "text",
              {
                x: edge.lx,
                y: edge.ly,
                "text-anchor": "middle",
                class: `ev-edge-label ${edge.kind === "counter" || edge.kind === "counter-both" ? "is-counter" : ""}`,
                "data-from": edge.from,
                "data-to": edge.to,
                "data-intl-layers": edge.layers.join(" "),
              },
              edge.label,
            ),
          ),
      ),
      // All 32 Clickable & Hover-Interactive Nodes
      intlNodes.map(renderIntlNode),
    )
  }
  const methodEntry = ([title, label, critique], props = {}) =>
    find(title) &&
    h(
      "li",
      props,
      h(
        "a",
        { href: hrefFor(find(title)), class: "internal ev-method-main" },
        h("strong", null, label),
        h("span", { lang: "en" }, title),
      ),
      h("em", { "aria-label": `${count(title)} 次库内引用` }, count(title)),
      critique &&
        find(critique) &&
        link(critique, critiqueLabels[critique], "ev-counter"),
    )
  const [lead, ...rest] = concepts.filter(([title]) => find(title))

  return h(
    "div",
    {
      class: [displayClass, "knowledge-explore knowledge-topic-page ev-page"]
        .filter(Boolean)
        .join(" "),
    },
    // ----------------------------------------------------------------- hero
    h(
      "header",
      { class: "ev-hero" },
      h("span", { class: "ev-lettermark", "aria-hidden": "true" }, "EVIDENCE"),
      h(
        "nav",
        { class: "ev-hero-nav", "aria-label": "专题位置" },
        h("a", { href: "/", class: "knowledge-route-back" }, "← 返回首页"),
        h("span", null, "专题 03 · Evidence-Based Education"),
      ),
      h(
        "div",
        { class: "ev-hero-copy" },
        h("p", { class: "ev-kicker" }, "Evidence Ledger"),
        h("h1", null, "循证教育"),
        h(
          "p",
          null,
          "从“什么算证据”进入：研究如何产生和评价证据，清算中心如何把它送进学校与政策，以及这套逻辑为何不断受到质疑。",
        ),
      ),
      h(
        "aside",
        { class: "ev-hero-meta" },
        h("strong", null, String(scope.length)),
        h("span", null, "个专题关联条目"),
        h("small", null, "产生 → 审查 → 使用 → 质疑"),
      ),
      h(
        "figure",
        { class: "ev-ladder" },
        h(
          "figcaption",
          null,
          h("b", null, link("What Works Movement", "证据等级与什么有效")),
          h("span", null, "常见排序方式；数字为库内引用次数，青灰胶囊为反面批判视角。"),
        ),
        h(
          "ol",
          null,
          ladder.map(([title, label, level]) => {
            const page = find(title)
            return (
              page &&
              h(
                "li",
                { style: `--ev-level:${level}` },
                h(
                  "a",
                  { href: hrefFor(page), class: "internal" },
                  h(
                    "span",
                    { class: "ev-pips", "aria-hidden": "true" },
                    [1, 2, 3, 4].map((pip) => h("i", { class: pip <= level ? "on" : "" })),
                  ),
                  h("strong", null, label),
                  h("em", null, `${countFor(page)}`),
                ),
              )
            )
          }),
        ),
      ),
      h(
        "nav",
        { class: "ev-compass", "aria-label": "循证教育栏目" },
        sections.map(([id, label, english], index) =>
          h(
            "a",
            { href: `#evidence-${id}` },
            h("span", null, pad(index)),
            h("strong", null, label),
            h("small", null, english),
          ),
        ),
      ),
    ),
    // -------------------------------------------------------------- methods
    h(
      "section",
      { class: "ev-section ev-methods" },
      head(
        "methods",
        0,
        "Production & Appraisal",
        "证据的产生与评价",
        "点击展开研究环节，右侧概念图节点可直接点开阅读。",
      ),
      h(
        "div",
        { class: "ev-section-split" },
        h(
          "div",
          { class: "ev-method-chapters" },
          methods.map((group, index) =>
            h(
              "details",
              { class: "ev-method-chapter", open: index === 0, "data-evidence-chapter": group.key },
              h(
                "summary",
                {
                  "aria-controls": `evidence-chapter-${group.key}`,
                  "aria-expanded": String(index === 0),
                },
                h("span", { class: "ev-chapter-number" }, group.code),
                h(
                  "span",
                  { class: "ev-chapter-heading" },
                  h("strong", null, group.title),
                  h("span", null, group.note),
                ),
                h("span", { class: "ev-chapter-toggle", "aria-hidden": "true" }, "+"),
              ),
              h(
                "div",
                { id: `evidence-chapter-${group.key}`, class: "ev-chapter-body" },
                h(
                  "div",
                  { class: "ev-method-review" },
                  h("h3", null, "怎样读这一环节"),
                  h("p", null, group.review),
                ),
                h(
                  "div",
                  { class: "ev-method-row" },
                  h(
                    "ol",
                    { class: "ev-method-readings ev-method-fixed", "data-method-fixed": group.key },
                    group.items
                      .slice(0, 2)
                      .map((item) => methodEntry(item, { "data-fixed-reading": true })),
                  ),
                  h(
                    "div",
                    { class: "ev-method-draw" },
                    h(
                      "div",
                      { class: "ev-method-random-heading" },
                      h(
                        "button",
                        {
                          type: "button",
                          class: "ev-shuffle",
                          "data-evidence-refresh": `methods-${group.key}`,
                          "aria-label": `${group.title}：换一条（${group.items.slice(2).filter(([title]) => find(title)).length} 条候选）`,
                          title: `换一条 · ${group.items.slice(2).filter(([title]) => find(title)).length} 条候选`,
                        },
                        "换一条 ↻",
                      ),
                    ),
                    h(
                      "ol",
                      {
                        class: "ev-method-readings ev-method-random",
                        "data-evidence-pool": `methods-${group.key}`,
                        "aria-live": "polite",
                        "aria-atomic": "true",
                      },
                      group.items
                        .slice(2)
                        .filter(([title]) => find(title))
                        .map((item, index) =>
                          methodEntry(item, { "data-evidence-item": true, hidden: index > 0 }),
                        ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          "aside",
          { class: "ev-diagram-aside" },
          h(
            "header",
            { class: "ev-diagram-head" },
            h("span", { class: "ev-tag" }, "思维导图 · 证据生产与标准"),
            h("small", null, "点击任意节点打开条目"),
          ),
          methodsDrawing,
        ),
      ),
    ),
    // ------------------------------------------------------------- transfer
    h(
      "section",
      { class: "ev-section ev-transfer" },
      head(
        "transfer",
        1,
        "Clearinghouses & Use",
        "证据的传播与使用",
        "从形成问题到课堂反馈，右侧导图呈现证据进入决策的生态。",
      ),
      h(
        "div",
        { class: "ev-section-split" },
        h(
          "div",
          { class: "ev-transfer-main" },
          h(
            "div",
            { class: "ev-transfer-intro" },
            h(
              "div",
              null,
              h("h3", null, link("Educational Evidence Clearinghouses", "教育证据清算中心")),
              h("p", null, "按阅读环节连接研究、证据中介与学校实践。"),
            ),
          ),
          h(
            "div",
            { class: "ev-flow" },
            h(
              "div",
              {
                class: "ev-flow-steps",
                role: "group",
                "aria-label": "证据传播与使用的六个阅读环节",
                "data-evidence-tabs": "process",
              },
              stages.map(([title], index) =>
                h(
                  "button",
                  {
                    type: "button",
                    "data-evidence-tab": `stage-${index}`,
                    "aria-pressed": "true",
                    "aria-controls": `evidence-panel-stage-${index}`,
                  },
                  h("span", null, pad(index)),
                  h("strong", null, title),
                ),
              ),
            ),
            stages.map(([title, note, target, targetLabel], index) =>
              h(
                "section",
                {
                  id: `evidence-panel-stage-${index}`,
                  class: "ev-flow-panel",
                  "data-evidence-panel": `stage-${index}`,
                },
                h(
                  "header",
                  { class: "ev-stage-intro" },
                  h("span", null, `环节 ${pad(index)} / 06`),
                  h("h3", null, title),
                  h("p", null, note),
                ),
                h(
                  "div",
                  { class: "ev-stage-readings" },
                  stageTopics[index].map(
                    ([topic, label, comment, critique]) =>
                      find(topic) &&
                      h(
                        "div",
                        { class: "ev-stage-entry" },
                        h("h4", null, link(topic, label)),
                        h("p", null, comment),
                        h(
                          "nav",
                          { class: "ev-stage-links", "aria-label": `${label}延伸阅读` },
                          (useReadings[topic] ?? []).map(([related, text]) => link(related, text)),
                          critique && link(critique[0], critique[1], "ev-counter"),
                        ),
                      ),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          "aside",
          { class: "ev-diagram-aside" },
          h(
            "header",
            { class: "ev-diagram-head" },
            h("span", { class: "ev-tag" }, "思维导图 · 决策与证据生态"),
            h("small", null, h("span", { class: "ev-scroll-hint" }, "左右滑动，"), "点击节点阅读"),
          ),
          h("div", { class: "ev-ecosystem-scroll" }, evidenceDrawing),
        ),
      ),
    ),
    // ---------------------------------------------------------------- cases
    h(
      "section",
      { class: "ev-section ev-cases" },
      head(
        "cases",
        2,
        "Institutions & Cases",
        "各国机构与案例",
        "从四个案例进入，也可随机认识一家证据机构。",
      ),
      h(
        "div",
        { class: "ev-case-grid" },
        fixedCases.map(([title, label, country, kind, note, related]) => {
          if (!find(title)) return null
          const [image, source, sourceLabel] = caseBrands[title]
          return h(
            "article",
            { class: "ev-case" },
            h(
              "a",
              { class: "ev-case-logo", href: source, "aria-label": `访问${sourceLabel}` },
              h("img", { src: `/static/evidence/${image}`, alt: `${title} logo`, loading: "lazy" }),
            ),
            h("p", { class: "ev-case-meta" }, `${country} · ${kind}`),
            h("h3", null, link(title, label)),
            h("p", null, note),
            h(
              "nav",
              { "aria-label": `${label}相关条目` },
              related.map((target) => link(target)),
            ),
          )
        }),
      ),
      h(
        "div",
        { class: "ev-institution-draw" },
        h("span", { class: "ev-lettermark", "aria-hidden": "true" }, "INSTITUTIONS"),
        h(
          "div",
          { class: "ev-institution-intro" },
          h("h3", null, "认识证据机构"),
          h("p", null, "从证据机构、实践网络及知识服务中随机抽取三条，了解其工作与制度背景。"),
          h(
            "button",
            { type: "button", class: "ev-shuffle", "data-evidence-refresh": "institutions" },
            "换一批 ↻",
          ),
        ),
        h(
          "div",
          {
            "data-evidence-pool": "institutions",
            "data-evidence-limit": 3,
            class: "ev-institution-pool",
            "aria-live": "polite",
            "aria-atomic": "true",
          },
          institutionPool
            .filter(([title]) => find(title))
            .map(([title, label, country, role, note], index) =>
              h(
                "article",
                { "data-evidence-item": true, hidden: index >= 3 },
                h("p", { class: "ev-institution-meta" }, `${country} · ${role}`),
                h("h3", null, link(title, label)),
                h("p", { lang: "en" }, title),
                h("p", null, note),
                link(title, "阅读条目 ↗", "ev-action"),
              ),
            ),
        ),
      ),
    ),
    // -------------------------------------------------------- international
    h(
      "section",
      { class: "ev-section ev-international" },
      head(
        "international",
        3,
        "International",
        "国际机构与协作",
        "结合 Steiner-Khamsi 等（2024）数字治理 2.0 框架，呈现五大国际组织、跨国循证网络与国家过滤的完整国际图景。",
      ),
      h(
        "div",
        { class: "ev-intl-stage", "data-intl-stage": "true", "data-active-layer": "all" },
        h(
          "div",
          { class: "ev-intl-toolbar" },
          h(
            "div",
            {
              class: "ev-intl-filters",
              role: "group",
              "aria-label": "国际图景视角筛选",
            },
            intlLayers.map(([key, label, hint], index) =>
              h(
                "button",
                {
                  type: "button",
                  class: "ev-intl-filter",
                  "data-intl-layer": key,
                  "aria-pressed": String(index === 0),
                  title: hint,
                },
                label,
              ),
            ),
          ),
          h(
            "div",
            { class: "ev-intl-legend" },
            h("span", { class: "ev-intl-swatch is-hub" }, "核心枢纽"),
            h("span", { class: "ev-intl-swatch is-alliance" }, "排他/制衡同盟"),
            h("span", { class: "ev-intl-swatch is-counter" }, "⇄ 批判透镜"),
            link("Argument_Steiner-Khamsi_2024_CE", "Steiner-Khamsi 2024 ↗", "ev-intl-ref"),
          ),
        ),
        h("div", { class: "ev-intl-scroll" }, internationalMap()),
        h(
          "div",
          { class: "ev-intl-inspector", "data-intl-inspector": "true", "aria-live": "polite" },
          h("span", { class: "ev-intl-inspector-badge", "data-intl-badge-out": "true" }, "全景导览"),
          h(
            "p",
            { "data-intl-desc-out": "true" },
            "悬停或聚焦任意节点高亮关联脉络与学理说明，点击直接打开对应条目；切换上方标签可聚焦五大组织、同盟制衡、循证网络或国家过滤。",
          ),
        ),
      ),
      h(
        "nav",
        { class: "ev-oecd-readings", "aria-label": "国际图景延伸阅读" },
        link("Education-for-Mandates", "使命性教育嵌入"),
        link("Warehousing of Good Practices", "最佳实践仓库"),
        link("International Large-Scale Assessments", "国际大规模评估"),
        link("Finnish PISA Miracle", "芬兰 PISA 奇迹"),
        link("Global Development Network", "全球发展网络 GDN"),
        link("Critique of PISA", "PISA 批判", "ev-counter"),
      ),
    ),
    // ------------------------------------------------------------- discover
    h(
      "section",
      { class: "ev-section ev-discover" },
      head(
        "discover",
        4,
        "Discover",
        "随机发现",
        "从专题范围内随机抽取，每组一条。",
        h(
          "button",
          { type: "button", class: "ev-shuffle", "data-evidence-refresh": "discover" },
          "换一组 ↻",
        ),
      ),
      h(
        "div",
        { class: "ev-draws", "aria-live": "polite", "aria-atomic": "true" },
        randomGroup(
          "概念",
          scope.filter((page) => page.slug.startsWith("wiki/concepts/")),
        ),
        randomGroup(
          "方法与工具",
          scope.filter((page) => /^wiki\/(methods|instruments|theories)\//.test(page.slug)),
        ),
        randomGroup(
          "人物",
          scope.filter((page) => page.slug.startsWith("wiki/persons/")),
        ),
        randomGroup(
          "研究文献",
          scope.filter((page) => page.slug.startsWith("wiki/arguments/")),
        ),
        randomGroup("循证项目", evidenceProjects.map(([title]) => find(title)).filter(Boolean)),
      ),
    ),
    // --------------------------------------------------------------- latest
    h(
      "section",
      { class: "ev-section ev-latest" },
      head("latest", 5, "Latest", "最新条目", "本专题相关条目的最近更新。"),
      h(
        "ol",
        { class: "ev-latest-list" },
        latest.map((page) =>
          h(
            "li",
            null,
            h(
              "a",
              { href: hrefFor(page), class: "internal" },
              dateFor(page) &&
                h(
                  "time",
                  { dateTime: dateFor(page).toISOString() },
                  dateFor(page).toLocaleDateString("zh-CN", { timeZone: "Asia/Shanghai" }),
                ),
              h("strong", null, displayFor(page)),
            ),
          ),
        ),
      ),
    ),
  )
}

export const evidenceScript = `
function bindEvidencePage() {
  const root = document.querySelector('.ev-page')
  if (!root || root.dataset.bound) return
  root.dataset.bound = 'true'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const animate = (element, frames, duration = 320) => {
    if (!reduced && element?.animate) element.animate(frames, { duration, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }
  const chapterMotion = new Map()
  const chapters = [...root.querySelectorAll('[data-evidence-chapter]')]
  const setChapter = (chapter, expanded) => {
    const start = chapter.getBoundingClientRect().height
    chapterMotion.get(chapter)?.cancel()
    chapterMotion.delete(chapter)
    chapter.dataset.expanded = String(expanded)
    chapter.querySelector('summary').setAttribute('aria-expanded', String(expanded))
    if (reduced || !chapter.animate) { chapter.open = expanded; return }
    chapter.open = true
    const end = expanded ? chapter.scrollHeight : chapter.querySelector('summary').getBoundingClientRect().height
    const motion = chapter.animate([{ height: start + 'px' }, { height: end + 'px' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' })
    chapterMotion.set(chapter, motion)
    motion.finished.then(() => {
      if (chapterMotion.get(chapter) !== motion) return
      chapter.open = expanded
      chapterMotion.delete(chapter)
    }).catch(() => {})
  }
  chapters.forEach((chapter) => {
    chapter.dataset.expanded = String(chapter.open)
    chapter.querySelector('summary').addEventListener('click', (event) => {
      event.preventDefault()
      const expanded = chapter.dataset.expanded !== 'true'
      if (expanded) chapters.forEach((other) => { if (other !== chapter && other.dataset.expanded === 'true') setChapter(other, false) })
      setChapter(chapter, expanded)
    })
  })
  window.addCleanup?.(() => { chapterMotion.forEach((motion) => motion.cancel()); chapterMotion.clear() })
  const select = (container, key, focus) => {
    container.querySelectorAll('[data-evidence-tab]').forEach((button) => {
      const active = button.dataset.evidenceTab === key
      button.setAttribute('aria-pressed', String(active))
      const panel = root.querySelector('#' + button.getAttribute('aria-controls'))
      if (!panel) return
      const entering = active && panel.hidden
      panel.hidden = !active
      if (entering && focus) animate(panel, [{ opacity: .3, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }])
    })
    container.style.setProperty('--ev-step', [...container.querySelectorAll('[data-evidence-tab]')].findIndex((b) => b.dataset.evidenceTab === key))
  }
  root.querySelectorAll('[data-evidence-tabs]').forEach((container) => {
    const buttons = [...container.querySelectorAll('[data-evidence-tab]')]
    if (!buttons.length) return
    select(container, buttons[0].dataset.evidenceTab)
    container.addEventListener('click', (event) => {
      const button = event.target.closest('[data-evidence-tab]')
      if (button) select(container, button.dataset.evidenceTab, true)
    })
    container.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
      const index = buttons.indexOf(document.activeElement)
      if (index < 0) return
      event.preventDefault()
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + step + buttons.length) % buttons.length
      buttons[next].focus()
      select(container, buttons[next].dataset.evidenceTab, true)
    })
  })
  root.querySelectorAll('[data-intl-stage]').forEach((stage) => {
    const filterButtons = [...stage.querySelectorAll('[data-intl-layer]')]
    const nodes = [...stage.querySelectorAll('[data-intl-node]')]
    const edges = [...stage.querySelectorAll('.ev-intl-edges path')]
    const edgeLabels = [...stage.querySelectorAll('.ev-intl-edge-labels text')]
    const badgeOut = stage.querySelector('[data-intl-badge-out]')
    const descOut = stage.querySelector('[data-intl-desc-out]')
    const defaultBadge = badgeOut?.textContent ?? '全景导览'
    const defaultDesc = descOut?.textContent ?? ''

    const applyLayer = (layer) => {
      stage.dataset.activeLayer = layer
      filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.intlLayer === layer)))
      const isAll = layer === 'all'
      nodes.forEach((n) => {
        const match = isAll || (n.dataset.intlLayers || '').split(' ').includes(layer)
        n.classList.toggle('is-dimmed', !match)
      })
      edges.forEach((e) => {
        const match = isAll || (e.dataset.intlLayers || '').split(' ').includes(layer)
        e.classList.toggle('is-dimmed', !match)
      })
      edgeLabels.forEach((t) => {
        const match = isAll || (t.dataset.intlLayers || '').split(' ').includes(layer)
        t.classList.toggle('is-dimmed', !match)
      })
    }

    const focusNode = (key) => {
      if (!key) {
        stage.removeAttribute('data-hover-active')
        nodes.forEach((n) => n.classList.remove('is-connected'))
        edges.forEach((e) => e.classList.remove('is-connected'))
        edgeLabels.forEach((t) => t.classList.remove('is-connected'))
        if (badgeOut) badgeOut.textContent = defaultBadge
        if (descOut) descOut.textContent = defaultDesc
        return
      }
      const related = new Set([key])
      edges.forEach((e) => {
        const connected = e.dataset.from === key || e.dataset.to === key
        e.classList.toggle('is-connected', connected)
        if (connected) { related.add(e.dataset.from); related.add(e.dataset.to) }
      })
      edgeLabels.forEach((t) => {
        t.classList.toggle('is-connected', t.dataset.from === key || t.dataset.to === key)
      })
      stage.dataset.hoverActive = 'true'
      let activeEl = null
      nodes.forEach((n) => {
        const isRel = related.has(n.dataset.intlNode)
        n.classList.toggle('is-connected', isRel)
        if (n.dataset.intlNode === key) activeEl = n
      })
      if (activeEl && badgeOut && descOut) {
        badgeOut.textContent = activeEl.dataset.intlLabel + ' · ' + activeEl.dataset.intlBadge
        descOut.textContent = activeEl.dataset.intlDesc + (activeEl.dataset.intlHasLink === 'true' ? '（点击打开条目 ↗）' : '')
      }
    }

    filterButtons.forEach((btn) => btn.addEventListener('click', () => applyLayer(btn.dataset.intlLayer)))
    stage.addEventListener('pointerover', (event) => {
      const node = event.target.closest('[data-intl-node]')
      if (node) focusNode(node.dataset.intlNode)
    })
    stage.addEventListener('pointerleave', () => {
      const focused = document.activeElement?.closest('[data-intl-link]')?.dataset.intlLink
      focusNode(focused || null)
    })
    stage.addEventListener('focusin', (event) => {
      const linkEl = event.target.closest('[data-intl-link]')
      if (linkEl) focusNode(linkEl.dataset.intlLink)
    })
    stage.addEventListener('focusout', (event) => {
      if (!stage.contains(event.relatedTarget)) focusNode(null)
    })
  })
  const rotate = (container, animated) => {
    const items = [...container.querySelectorAll('[data-evidence-item]')]
    if (items.length < 2) return
    const limit = Math.min(items.length, Number(container.dataset.evidenceLimit) || 1)
    if (limit > 1) {
      const previous = items.filter((item) => !item.hidden)
      const shuffled = [...items]
      for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]] }
      const selected = shuffled.slice(0, limit)
      if (animated && items.length > limit && selected.every((item) => previous.includes(item))) {
        selected[limit - 1] = shuffled.find((item) => !previous.includes(item))
      }
      items.forEach((item) => { item.hidden = !selected.includes(item) })
      if (animated) selected.forEach((item) => animate(item, [{ opacity: .2, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }]))
      return
    }
    const current = items.findIndex((item) => !item.hidden)
    const next = animated ? (Math.max(0, current) + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length : Math.floor(Math.random() * items.length)
    items.forEach((item, index) => { item.hidden = index !== next })
    if (animated) animate(items[next], [{ opacity: .2, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }])
  }
  root.querySelectorAll('[data-evidence-pool]').forEach((pool) => rotate(pool, false))
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-evidence-refresh]')
    if (!button) return
    root.querySelectorAll('[data-evidence-pool]').forEach((pool) => {
      if (pool.dataset.evidencePool === button.dataset.evidenceRefresh) rotate(pool, true)
    })
  })
  const compass = [...root.querySelectorAll('.ev-compass a')]
  const heads = [...root.querySelectorAll('.ev-section h2[id]')]
  const mark = () => {
    const current = heads.reduce((selected, item) => item.getBoundingClientRect().top <= innerHeight * .35 ? item : selected, null)
    compass.forEach((anchor) => {
      if (current && anchor.hash.slice(1) === current.id) anchor.setAttribute('aria-current', 'location')
      else anchor.removeAttribute('aria-current')
    })
  }
  let frame = 0
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(() => { mark(); frame = 0 }) }
  document.addEventListener('scroll', onScroll, { passive: true, capture: true })
  mark()
  window.addCleanup?.(() => { document.removeEventListener('scroll', onScroll, { capture: true }); cancelAnimationFrame(frame) })
  if (!reduced && 'IntersectionObserver' in window) {
    root.classList.add('ev-motion')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('ev-in')
      observer.unobserve(entry.target)
    }), { threshold: 0.12 })
    root.querySelectorAll('.ev-ladder, .ev-section').forEach((element) => {
      if (element.getBoundingClientRect().top < innerHeight * .9) element.classList.add('ev-in')
      else observer.observe(element)
    })
    addEventListener('beforeprint', () => root.querySelectorAll('.ev-ladder, .ev-section').forEach((element) => element.classList.add('ev-in')))
    window.addCleanup?.(() => observer.disconnect())
  }
}
document.addEventListener('nav', bindEvidencePage)
bindEvidencePage()
`

export const evidenceCss = `
body[data-slug="explore/evidence"] .breadcrumb-container, body[data-slug="explore/evidence"] .article-title { display: none; }
body[data-slug="explore/evidence"] #quartz-body .center > hr { display: none; }
body[data-slug="explore/evidence"] #quartz-body .page-header { margin: 0; }
.ev-page {
  --ev-ink: var(--dark);
  --ev-muted: var(--darkgray);
  --ev-line: color-mix(in srgb, var(--dark) 13%, transparent);
  --ev-rule: color-mix(in srgb, var(--dark) 6%, transparent);
  --ev-signal: #a35d12;
  --ev-signal-soft: color-mix(in srgb, var(--ev-signal) 11%, var(--light));
  --ev-doubt: #8e3b46;
  --ev-doubt-soft: color-mix(in srgb, var(--ev-doubt) 9%, var(--light));
  --ev-card: color-mix(in srgb, var(--light) 94%, var(--dark));
  --ev-mono: var(--codeFont), ui-monospace, monospace;
  color: var(--ev-ink);
  display: grid;
  gap: clamp(2.6rem, 5vw, 4rem);
  font-family: var(--bodyFont);
  padding-bottom: 1rem;
}
:root[saved-theme="dark"] .ev-page { --ev-signal: #e2a35a; --ev-doubt: #e08a96; --ev-card: color-mix(in srgb, var(--light) 90%, var(--dark)); --ev-signal-soft: color-mix(in srgb, var(--ev-signal) 12%, var(--light)); --ev-doubt-soft: color-mix(in srgb, var(--ev-doubt) 10%, var(--light)); }
.ev-page *, .ev-page *::before, .ev-page *::after { box-sizing: border-box; min-width: 0; }
.ev-transfer .ev-diagram-aside { container-type: inline-size; }
.ev-ecosystem-scroll { display: flex; align-items: center; flex: 1 0 auto; overflow-x: auto; }
.ev-ecosystem-svg a:focus-visible { outline: 2px solid var(--ev-accent); outline-offset: 2px; }
.ev-transfer .ev-scroll-hint { display: none; }
@container (width < 480px) {
  .ev-page .ev-ecosystem-svg { min-width: 640px; }
  .ev-transfer .ev-scroll-hint { display: inline; }
}
.ev-page h1, .ev-page h2, .ev-page h3, .ev-page h4, .ev-page p, .ev-page ol, .ev-page ul, .ev-page figure { margin: 0; padding: 0; color: inherit; }
.ev-page ol, .ev-page ul { list-style: none; }
.ev-page li { margin: 0; }
.ev-page h1, .ev-page h2, .ev-page h3, .ev-page h4 { font-family: var(--headerFont); text-wrap: balance; }
.ev-page a { color: inherit; text-decoration: none; background: none; font-weight: inherit; }
:where(.ev-page) a.internal { background: none; padding: 0; border-radius: 0; }
.ev-page [hidden] { display: none !important; }
.ev-page a:focus-visible, .ev-page button:focus-visible { outline: 2px solid var(--ev-signal); outline-offset: 3px; border-radius: 6px; }
.ev-page button { font: inherit; color: inherit; cursor: pointer; }
.ev-page [lang="en"] { font-feature-settings: "kern"; }
.ev-page em { font-style: normal; }

/* hero ------------------------------------------------------------------ */
.ev-hero {
  position: relative; overflow: hidden; display: grid; gap: 1.6rem 2.4rem;
  grid-template-columns: minmax(0, 1fr) minmax(15rem, 0.42fr);
  padding: clamp(1.25rem, 4vw, 3rem); border-radius: 14px;
  border: 1px solid color-mix(in srgb, var(--ev-signal) 26%, var(--lightgray));
  background:
    radial-gradient(circle at 92% 0%, color-mix(in srgb, var(--ev-signal) 20%, transparent), transparent 34%),
    linear-gradient(160deg, color-mix(in srgb, var(--light) 93%, var(--ev-signal)), var(--light) 70%);
}
.ev-hero::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: repeating-linear-gradient(180deg, transparent 0 31px, var(--ev-rule) 31px 32px);
  mask-image: linear-gradient(100deg, transparent 8%, #000 55%, transparent 98%);
}
.ev-hero > * { position: relative; z-index: 1; }
.ev-hero-nav { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.ev-hero-nav > span { color: var(--ev-muted); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.13em; text-transform: uppercase; }
.ev-hero-copy { align-self: end; }
.ev-kicker { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 0.76rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
.ev-hero-copy h1 { font-size: clamp(2.7rem, 6vw, 5.7rem); letter-spacing: -0.045em; line-height: 0.96; margin: 0.4rem 0 1.1rem; }
.ev-hero-copy > p:last-child { color: var(--ev-muted); font-size: clamp(1rem, 1.6vw, 1.15rem); line-height: 1.75; max-width: 40rem; }
.ev-hero-meta { align-self: end; display: grid; border-left: 1px solid var(--ev-line); padding: 0.3rem 0 0.3rem 1.25rem; }
.ev-hero-meta strong { font-family: var(--headerFont); font-size: clamp(2.6rem, 5vw, 4.4rem); font-weight: 500; letter-spacing: -0.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.ev-hero-meta span { color: var(--ev-muted); font-size: 0.86rem; margin-top: 0.45rem; }
.ev-hero-meta small { color: var(--ev-signal); border-top: 1px solid var(--ev-line); font-family: var(--ev-mono); font-size: 0.72rem; margin-top: 1rem; padding-top: 0.75rem; }

.ev-ladder { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(10rem, 0.32fr) 1fr; gap: 1rem 2rem; align-items: center; border-top: 1px solid var(--ev-line); padding-top: 1.3rem; }
.ev-ladder figcaption { display: grid; gap: 0.3rem; }
.ev-ladder figcaption b { font-family: var(--headerFont); font-size: 1.05rem; }
.ev-ladder figcaption span { color: var(--ev-muted); font-size: 0.82rem; line-height: 1.55; }
.ev-ladder ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.6rem; }
.ev-ladder li a { display: grid; grid-template-columns: 1fr auto; gap: 0.5rem 0.6rem; height: 100%; min-height: 5.2rem; align-content: space-between; padding: 0.8rem 0.9rem; border: 1px solid var(--ev-line); border-radius: 10px; background: color-mix(in srgb, var(--light) 70%, transparent); backdrop-filter: blur(8px); transition: border-color 180ms ease, transform 180ms ease, background 180ms ease; }
.ev-ladder li a:hover { border-color: var(--ev-signal); transform: translateY(-2px); background: var(--ev-signal-soft); }
.ev-ladder strong { grid-column: 1 / -1; font-size: 0.92rem; line-height: 1.35; }
.ev-ladder em { grid-row: 1; grid-column: 2; color: var(--ev-muted); font-family: var(--ev-mono); font-size: 0.68rem; }
.ev-pips { grid-row: 1; display: flex; gap: 3px; align-items: end; }
.ev-pips i { width: 7px; height: 14px; border-radius: 2px; background: var(--ev-line); }
.ev-pips i:nth-child(2) { height: 17px; } .ev-pips i:nth-child(3) { height: 20px; } .ev-pips i:nth-child(4) { height: 23px; }
.ev-pips i.on { background: var(--ev-signal); }
.ev-motion .ev-ladder:not(.ev-in) .ev-pips i.on { transform: scaleY(0.15); }
.ev-pips i { transform-origin: bottom; transition: transform 520ms cubic-bezier(.2,.8,.2,1); }
.ev-ladder li:nth-child(2) .ev-pips i { transition-delay: 80ms; } .ev-ladder li:nth-child(3) .ev-pips i { transition-delay: 160ms; } .ev-ladder li:nth-child(4) .ev-pips i { transition-delay: 240ms; }

.ev-compass { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--ev-line); }
.ev-compass a { display: grid; grid-template-columns: auto 1fr; gap: 0.1rem 0.6rem; align-items: baseline; padding: 0.8rem 0.8rem 0.7rem; border-left: 1px solid var(--ev-line); position: relative; transition: color 160ms ease; }
.ev-compass a:nth-child(4n + 1) { border-left: 0; padding-left: 0; }
.ev-compass a:nth-child(n + 5) { border-top: 1px solid var(--ev-line); }
.ev-compass a::before { content: ""; position: absolute; top: -1px; left: 0; right: 0; height: 2px; background: var(--ev-signal); transform: scaleX(0); transform-origin: left; transition: transform 240ms ease; }
.ev-compass a[aria-current]::before, .ev-compass a:hover::before { transform: scaleX(1); }
.ev-compass span { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 0.68rem; }
.ev-compass strong { font-size: 0.9rem; }
.ev-compass small { grid-column: 2; color: var(--ev-muted); font-size: 0.7rem; letter-spacing: 0.04em; }

/* section heads ---------------------------------------------------------- */
.ev-section { display: grid; gap: 1.1rem; scroll-margin-top: 1.5rem; }
.ev-head { display: flex; align-items: end; justify-content: space-between; gap: 1rem 2rem; padding-bottom: 0.9rem; border-bottom: 1px solid var(--ev-line); }
.ev-head h2 { font-size: clamp(1.7rem, 3vw, 2.35rem); letter-spacing: -0.03em; line-height: 1.15; margin-top: 0.35rem; scroll-margin-top: 1.5rem; }
.ev-eyebrow { display: inline-flex; gap: 0.6rem; align-items: baseline; color: var(--ev-muted); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.13em; text-transform: uppercase; }
.ev-eyebrow b { color: var(--ev-signal); font-family: var(--ev-mono); font-weight: 600; letter-spacing: 0.04em; }
.ev-head-side { display: flex; align-items: end; gap: 1rem; }
.ev-head-side p { color: var(--ev-muted); font-size: 0.86rem; line-height: 1.6; max-width: 22rem; text-align: right; }
.ev-tag { display: inline-block; justify-self: start; color: var(--ev-signal); border: 1px solid color-mix(in srgb, var(--ev-signal) 40%, transparent); border-radius: 999px; padding: 0.1rem 0.6rem; font-size: 0.72rem; font-weight: 700; }
.ev-page .ev-action, .ev-page .ev-shuffle { display: inline-flex; align-items: center; justify-self: start; min-height: 44px; padding: 0.55rem 1.1rem; border-radius: 999px; border: 1px solid var(--ev-ink); background: var(--ev-ink); color: var(--light); font-size: 0.9rem; font-weight: 700; white-space: nowrap; transition: transform 160ms ease, background 160ms ease; }
.ev-page .ev-action:hover, .ev-page .ev-shuffle:hover { transform: translateY(-2px); background: var(--ev-signal); border-color: var(--ev-signal); color: var(--light); }

/* concepts --------------------------------------------------------------- */
.ev-concept-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.6fr); gap: 1rem; }
.ev-page .ev-concept-lead { display: flex; flex-direction: column; gap: 0.5rem; min-height: 100%; padding: 1.6rem; border-radius: 12px; background: var(--ev-signal-soft); border: 1px solid color-mix(in srgb, var(--ev-signal) 30%, transparent); transition: transform 180ms ease; }
.ev-page .ev-concept-lead:hover { transform: translateY(-3px); }
.ev-concept-lead .ev-tag { align-self: flex-start; }
.ev-concept-lead h3 { font-size: clamp(1.8rem, 3vw, 2.4rem); letter-spacing: -0.03em; margin-top: 0; padding-top: 0; }
.ev-concept-lead > span[lang] { color: var(--ev-muted); font-size: 0.85rem; }
.ev-concept-lead p { font-size: 0.95rem; line-height: 1.7; }
.ev-concept-lead em { color: var(--ev-muted); font-size: 0.8rem; border-top: 1px solid var(--ev-line); padding-top: 0.7rem; margin-top: 0.4rem; }
.ev-concept-lead em b { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 1rem; }
.ev-ledger { border-top: 1px solid var(--ev-line); }
.ev-ledger a { display: grid; grid-template-columns: minmax(10rem, 0.8fr) minmax(0, 1.3fr) 3.2rem; gap: 0.4rem 1.2rem; align-items: baseline; padding: 0.95rem 0.4rem; border-bottom: 1px solid var(--ev-line); transition: background 160ms ease, padding 160ms ease; }
.ev-ledger a:hover { background: color-mix(in srgb, var(--ev-signal) 7%, transparent); padding-left: 0.8rem; }
.ev-ledger-name { display: grid; gap: 0.1rem; }
.ev-ledger-name strong { font-size: 1.02rem; }
.ev-ledger-name span, .ev-method-main span { color: var(--ev-muted); font-size: 0.76rem; }
.ev-ledger p { color: var(--ev-muted); font-size: 0.86rem; line-height: 1.6; }
.ev-ledger em { color: var(--ev-ink); font-family: var(--ev-mono); font-size: 0.82rem; text-align: right; font-variant-numeric: tabular-nums; }

/* methods ---------------------------------------------------------------- */
.ev-page .ev-counter { display: inline-flex; flex-wrap: wrap; gap: 0.1rem 0.5rem; align-items: baseline; justify-self: start; padding: 0.35rem 0.7rem; border-radius: 8px; background: var(--ev-doubt-soft); color: var(--ev-doubt); font-size: 0.82rem; font-weight: 600; transition: transform 160ms ease; }
.ev-counter span { font-size: 0.66rem; letter-spacing: 0.08em; opacity: 0.85; }
a.ev-counter:hover { transform: translateX(3px); }
.ev-page .ev-counter.is-empty { background: none; padding: 0; }

/* transfer --------------------------------------------------------------- */
.ev-flow { display: grid; grid-template-rows: auto 1fr; gap: 0.9rem; padding: 1.2rem; border: 1px solid var(--ev-line); border-radius: 12px; background: var(--ev-card); }
.ev-flow-steps { --ev-step: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); position: relative; }
.ev-flow-steps::before, .ev-flow-steps::after { content: ""; position: absolute; top: 21px; left: 10%; height: 2px; background: var(--ev-line); right: 10%; }
.ev-flow-steps::after { right: auto; width: calc(var(--ev-step) * 20%); background: var(--ev-signal); transition: width 360ms cubic-bezier(.2,.8,.2,1); }
.ev-flow-steps button { position: relative; z-index: 1; display: grid; justify-items: center; gap: 0.45rem; min-height: 44px; padding: 0 0.2rem 0.3rem; border: 0; background: none; text-align: center; }
.ev-flow-steps span { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--ev-line); background: var(--light); font-family: var(--ev-mono); font-size: 0.78rem; transition: background 200ms ease, color 200ms ease, border-color 200ms ease; }
.ev-flow-steps strong { font-size: 0.84rem; line-height: 1.35; color: var(--ev-muted); }
.ev-flow-steps button[aria-pressed="true"] span { background: var(--ev-signal); border-color: var(--ev-signal); color: var(--light); }
.ev-flow-steps button[aria-pressed="true"] strong { color: var(--ev-ink); }
.ev-flow-steps button:hover span { border-color: var(--ev-signal); }
.ev-flow-panel { display: grid; gap: 0.35rem; align-content: start; padding: 1.1rem 1.2rem; border-radius: 10px; background: var(--light); border-left: 3px solid var(--ev-signal); }
.ev-flow-panel > span { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 0.72rem; }
.ev-flow-panel h4 { font-size: 1.15rem; }
.ev-flow-panel p { color: var(--ev-muted); font-size: 0.92rem; }
.ev-flow-panel a { justify-self: start; margin-top: 0.3rem; font-size: 0.9rem; font-weight: 700; border-bottom: 1px solid var(--ev-signal); }
.ev-flow-panel a:hover { color: var(--ev-signal); }

/* cases ------------------------------------------------------------------ */
.ev-case-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.8rem; }
.ev-case { display: grid; grid-template-rows: auto auto auto 1fr auto; gap: 0.45rem; padding: 1rem; border: 1px solid var(--ev-line); border-radius: 12px; background: var(--ev-card); transition: transform 180ms ease, border-color 180ms ease; }
.ev-case:hover { transform: translateY(-3px); border-color: color-mix(in srgb, var(--ev-signal) 45%, transparent); }
.ev-page .ev-case-logo { display: flex; align-items: center; justify-content: center; height: 72px; margin-bottom: 0.4rem; padding: 0.8rem 1rem; border-radius: 8px; background: #fff; }
.ev-page .ev-case-logo img { display: block; height: 44px; width: 100%; max-width: 100%; object-fit: contain; margin: 0; border-radius: 0; }
.ev-case-meta { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 0.7rem; }
.ev-case h3 { font-size: 1.2rem; }
.ev-case h3 a:hover { color: var(--ev-signal); }
.ev-case > p:not(.ev-case-meta) { color: var(--ev-muted); font-size: 0.86rem; line-height: 1.6; }
.ev-case nav { display: grid; gap: 0.15rem; border-top: 1px solid var(--ev-line); padding-top: 0.6rem; }
.ev-case nav a { font-size: 0.8rem; color: var(--ev-muted); padding: 0.15rem 0; }
.ev-case nav a::before { content: "→ "; color: var(--ev-signal); }
.ev-case nav a:hover { color: var(--ev-ink); }
/* discover --------------------------------------------------------------- */

.ev-draws { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1rem; }
.ev-draw { display: flex; flex-direction: column; min-width: 0; padding: 1rem; border: 1px solid color-mix(in srgb,var(--ev-signal) 18%,var(--ev-line)); border-radius: 0.7rem; background: var(--ev-card); }
.ev-draw:last-child { grid-column: span 2; }
.ev-draw h3 { display: flex; justify-content: space-between; gap: 0.6rem; align-items: baseline; margin: 0 0 0.8rem; font-family: var(--bodyFont); font-size: 1.05rem; }
.ev-draw h3 small { white-space: nowrap; font-size: 0.85rem; font-weight: 400; color: var(--ev-signal); }
.ev-draw-item { display: flex; flex-direction: column; min-width: 0; height: 12rem; gap: 0.55rem; }
.ev-draw-item strong { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; overflow-wrap: anywhere; font-family: var(--headerFont); font-size: 1rem; line-height: 1.5; flex-shrink: 0; }
.ev-draw-summary { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; margin: 0 !important; font-size: 0.9rem; font-weight: 400; color: var(--ev-ink); line-height: 1.65; flex-shrink: 0; }
.ev-draw-meta { margin-top: auto; padding-top: 0.25rem; font-size: 0.82rem; color: var(--ev-muted); }
.ev-draw-item:hover strong { color: var(--ev-signal); }
@media (max-width: 1000px) { .ev-draws { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media (max-width: 600px) { .ev-draws { grid-template-columns: 1fr; } .ev-draw:last-child { grid-column: auto; } .ev-draw-item { height: 12rem; } }

/* latest ----------------------------------------------------------------- */
.ev-latest-list { border-top: 1px solid var(--ev-line); }
.ev-latest-list a { display: grid; grid-template-columns: 7rem minmax(0, 1fr); gap: 1rem; align-items: baseline; padding: 0.75rem 0.2rem; border-bottom: 1px solid var(--ev-line); transition: padding 160ms ease; }
.ev-latest-list a:hover { padding-left: 0.6rem; }
.ev-latest-list time { color: var(--ev-signal); font-family: var(--ev-mono); font-size: 0.76rem; font-variant-numeric: tabular-nums; }
.ev-latest-list strong { font-size: 0.95rem; line-height: 1.5; }

/* entrance --------------------------------------------------------------- */
.ev-motion .ev-section:not(.ev-in) > * { opacity: 0; transform: translateY(14px); }
.ev-motion .ev-section > * { transition: opacity 520ms ease, transform 520ms cubic-bezier(.2,.8,.2,1); }
.ev-motion .ev-section > *:nth-child(2) { transition-delay: 70ms; } .ev-motion .ev-section > *:nth-child(3) { transition-delay: 140ms; } .ev-motion .ev-section > *:nth-child(4) { transition-delay: 210ms; }

/* Refined evidence components -------------------------------------------- */
.ev-evidence-drawing { display: block; width: 100%; min-height: 160px; max-height: 260px; flex: 1 1 auto; color: var(--ev-signal); margin: 0.5rem 0 1rem; }
.ev-concept-lead .ev-counter { margin-top: 0.5rem; }
.ev-ledger > li { padding-bottom: 0.65rem; border-bottom: 1px solid var(--ev-line); }
.ev-ledger > li > a.internal:not(.ev-counter) { border-bottom: 0; }
.ev-ledger > li > .ev-counter { margin-left: 0.4rem; }
.ev-ledger .ev-counter { display: inline-flex; grid-template-columns: none; }
.ev-institution-draw { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.5fr); gap: 2rem; padding: 1.5rem; background: var(--ev-signal-soft); border-radius: 12px; }
.ev-institution-intro { display: grid; gap: 0.7rem; align-content: start; }
.ev-institution-intro h3 { font-size: 1.25rem; }
.ev-institution-intro p { color: var(--ev-muted); font-size: 0.9rem; }
.ev-institution-pool { min-height: 13.5rem; }
.ev-institution-pool article { display: grid; gap: 0.65rem; align-content: start; }
.ev-institution-pool h3 { font-size: clamp(1.4rem, 2.4vw, 1.8rem); line-height: 1.35; }
.ev-institution-pool p { font-size: 0.95rem; }
.ev-institution-pool p[lang] { color: var(--ev-muted); font-size: 0.88rem; overflow-wrap: anywhere; }
.ev-institution-meta { color: var(--ev-signal); font-size: 0.85rem; }
.ev-institution-pool .ev-action { margin-top: 0.4rem; }
.ev-compass { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 860px) {
  .ev-method-review, .ev-flow-panel { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .ev-institution-pool { min-height: 16rem; }
  .ev-evidence-drawing { max-height: 200px; }
}

/* Reading chapters ------------------------------------------------------- */
.ev-method-chapters { display: grid; gap: 0.8rem; }
.ev-method-chapter { overflow: hidden; border-radius: 12px; background: var(--ev-card); }
.ev-method-chapter > summary { display: grid; grid-template-columns: 2rem minmax(0,1fr) auto 1.5rem; align-items: center; gap: 1rem; padding: 1.2rem 1.4rem; cursor: pointer; list-style: none; min-height: 100px; }
.ev-method-chapter > summary::-webkit-details-marker { display: none; }
.ev-chapter-number { color: var(--ev-signal); font-variant-numeric: tabular-nums; }
.ev-chapter-heading { display: grid; gap: 0.3rem; }
.ev-chapter-heading > strong { font-family: var(--headerFont); font-size: 1.35rem; }
.ev-chapter-heading > span, .ev-method-chapter summary > small { color: var(--ev-muted); font-size: 0.9rem; }
.ev-chapter-toggle { color: var(--ev-signal); font-size: 1.5rem; transition: transform 250ms ease; text-align: center; }
.ev-method-chapter[data-expanded="true"] > summary, .ev-method-chapter[open]:not([data-expanded]) > summary { background: var(--ev-signal-soft); }
.ev-method-chapter[data-expanded="true"] .ev-chapter-toggle, .ev-method-chapter[open]:not([data-expanded]) .ev-chapter-toggle { transform: rotate(45deg); }
.ev-method-chapter summary:hover { background: var(--ev-signal-soft); }
.ev-method-chapter summary:focus-visible { outline: 2px solid var(--ev-signal); outline-offset: -3px; }
.ev-chapter-body { display: grid; gap: 1.4rem; padding: 1.4rem; }
.ev-method-review { display: grid; grid-template-columns: 8rem minmax(0,1fr); gap: 1rem; }
.ev-method-review h3 { font-size: 0.95rem; color: var(--ev-signal); padding-top: 0.15rem; }
.ev-method-review p { font-size: 1rem; line-height: 1.75; }
.ev-method-readings { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 0.75rem 1.5rem; }
.ev-method-readings > li { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 0.5rem 0.8rem; align-content: start; padding: 0.9rem 0; border-top: 1px solid var(--ev-line); }
.ev-method-main { display: grid; gap: 0.2rem; }
.ev-method-main strong { font-size: 1rem; }
.ev-method-main > span { font-size: 0.84rem; color: var(--ev-muted); }
.ev-method-readings em { color: var(--ev-muted); font-size: 0.85rem; font-variant-numeric: tabular-nums; }
.ev-method-readings .ev-counter { grid-column: 1 / -1; }
/* Concepts integrated into use stages ------------------------------------ */
.ev-transfer-intro { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }
.ev-transfer-intro h3 { font-size: 1.3rem; }
.ev-transfer-intro p { color: var(--ev-muted); font-size: 0.95rem; margin-top: 0.4rem; }
.ev-flow-steps { grid-template-columns: repeat(6,minmax(0,1fr)); gap: 0.6rem; }
.ev-flow-steps::before, .ev-flow-steps::after { display: none; }
.ev-flow-panel { grid-template-columns: minmax(0,0.8fr) minmax(0,1.25fr); gap: 1.5rem 2rem; padding: 1.4rem; }
.ev-stage-intro { display: grid; gap: 0.5rem; align-content: start; }
.ev-stage-intro > span { color: var(--ev-signal); font-size: 0.85rem; }
.ev-stage-intro h3 { font-size: 1.6rem; }
.ev-stage-intro p { font-size: 1rem; line-height: 1.75; }
.ev-stage-intro a { font-size: 0.9rem; }
.ev-stage-readings { display: grid; align-content: start; gap: 1.4rem; }
.ev-stage-entry h4 { font-size: 1.05rem; }
.ev-stage-entry > p { font-size: 0.92rem; color: var(--ev-muted); margin-top: 0.4rem; }
.ev-stage-entry .ev-counter { margin-top: 0.7rem; border: 0; }
.ev-stage-links { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; }
.ev-stage-links a { font-size: 0.9rem; color: var(--ev-signal); border: 0; }
@media (max-width: 860px) {
  .ev-method-review, .ev-flow-panel { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .ev-method-chapter > summary { grid-template-columns: minmax(0,1fr) auto 1.2rem; gap: 0.6rem; padding: 1rem; }
  .ev-chapter-number { display: none; }
  .ev-chapter-heading > strong { font-size: 1.25rem; }
  .ev-chapter-heading > span { font-size: 0.85rem; }
  .ev-method-chapter summary > small { font-size: 0.8rem; }
  .ev-chapter-body { padding: 1rem; }
  .ev-method-readings { grid-template-columns: 1fr; }
  .ev-flow-steps { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 0.9rem 0.4rem; }
  .ev-flow-panel { padding: 1rem; }
  .ev-transfer-intro { align-items: start; flex-direction: column; gap: 0.7rem; }
  .ev-institution-draw { grid-template-columns: 1fr; }
}

/* Rendered evidence lens ------------------------------------------------- */
.ev-lens-drawing { --ev-lens-highlight: color-mix(in srgb,var(--ev-signal) 35%,var(--light)); --ev-lens-depth: color-mix(in srgb,var(--ev-signal) 10%,var(--light)); overflow: visible; }
.ev-lens-orbit { fill: none; stroke: var(--ev-signal); stroke-width: 0.8; opacity: 0.14; }
.ev-lens-links > g > path { stroke: var(--ev-signal); stroke-width: 1.3; opacity: 0.3; }
.ev-lens-links > g > .ev-lens-signal { stroke-width: 2.3; stroke-dasharray: 4 26; opacity: 0.9; animation: ev-evidence-stream 8s linear infinite; }
.ev-lens-links > g:nth-child(2) > .ev-lens-signal { animation-delay: -2s; }
.ev-lens-links > g:nth-child(3) > .ev-lens-signal { animation-delay: -4s; }
.ev-lens-aura { fill: var(--ev-signal); opacity: 0.06; transform-box: fill-box; transform-origin: center; animation: ev-lens-breathe 5s ease-in-out infinite; }
.ev-lens-rim { fill: var(--ev-lens-depth); stroke: var(--ev-signal); stroke-width: 1; opacity: 0.5; }
.ev-lens-core, .ev-lens-source > circle:last-child { stroke: var(--ev-signal); stroke-width: 1.4; }
.ev-lens-icons { stroke: var(--ev-signal); stroke-width: 2.2; }
.ev-lens-hit { fill: transparent; stroke: transparent; stroke-width: 2; transition: fill 180ms ease, stroke 180ms ease; }
.ev-lens-link { cursor: pointer; }
.ev-lens-link:hover .ev-lens-hit, .ev-lens-link:focus-visible .ev-lens-hit { fill: color-mix(in srgb,var(--ev-signal) 7%,transparent); stroke: var(--ev-signal); }
.ev-lens-link:focus-visible { outline: none; }
.ev-lens-labels { fill: var(--ev-ink); font-family: var(--bodyFont); font-size: 23px; font-weight: 600; }
.ev-lens-labels .ev-lens-decision { font-size: 24px; fill: var(--ev-ink); }
@keyframes ev-evidence-stream { to { stroke-dashoffset: -120; } }
@keyframes ev-lens-breathe { 50% { transform: scale(1.13); opacity: 0.1; } }
/* EEN clickable association graph ---------------------------------------- */
.ev-een-hub { background: var(--ev-signal-soft); padding: 1.5rem; border-radius: 12px; }
.ev-een-heading, .ev-oecd-heading { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
.ev-een-heading h3, .ev-oecd-heading h3 { font-size: 1.6rem; }
.ev-een-heading [lang], .ev-oecd-heading [lang] { color: var(--ev-muted); font-size: 0.9rem; margin-top: 0.4rem; }
.ev-een-heading > p, .ev-oecd-heading > p { font-size: 0.98rem; line-height: 1.7; }
.ev-network-canvas { position: relative; width: 100%; min-width: 0; aspect-ratio: 1000 / 660; min-height: 33rem; margin-top: 0.6rem; }
.ev-network-edges { width: 100%; height: 100%; position: absolute; inset: 0; pointer-events: none; overflow: visible; }
.ev-network-edge path { fill: none; stroke: var(--ev-signal); stroke-width: 1.6; opacity: 0.35; transition: opacity 200ms ease; }
.ev-network-edge.is-context > path { stroke-dasharray: 5 7; }
.ev-network-edge .ev-network-stream { stroke-dasharray: 2 20; stroke-width: 2.5; opacity: 0.6; animation: ev-evidence-stream 12s linear infinite; }
.ev-network-nodes { position: absolute; inset: 0; }
.ev-graph-position { position: absolute; left: var(--node-x); top: var(--node-y); width: 22%; transform: translate(-50%,-50%); }
.ev-graph-position.is-hub { width: 28%; z-index: 2; }
.ev-page .ev-graph-node { display: grid; justify-items: center; gap: 0.45rem; text-align: center; padding: 1rem 0.7rem; border-radius: 12px; background: var(--light); box-shadow: 0 5px 18px color-mix(in srgb,var(--ev-ink) 5%,transparent); border: 1px solid color-mix(in srgb,var(--ev-signal) 28%,transparent); transition: transform 200ms ease, opacity 200ms ease, border-color 200ms ease; }
.ev-graph-node strong { font-size: 1rem; line-height: 1.35; }
.ev-graph-node span { font-size: 0.83rem; line-height: 1.4; color: var(--ev-muted); }
.ev-page .ev-graph-node.is-hub { padding: 1.4rem 0.7rem; background: var(--ev-ink); color: var(--light); border-color: var(--ev-signal); }
.ev-graph-node.is-hub strong { font-size: 2rem; }
.ev-graph-node.is-hub span { color: var(--light); opacity: 0.85; font-size: 0.95rem; }
.ev-graph-node.is-project { border-style: dashed; }
.ev-graph-node.is-resource { border-color: var(--ev-doubt); }
.ev-page .ev-graph-node:hover, .ev-page .ev-graph-node:focus-visible { transform: translateY(-4px); border-color: var(--ev-signal); }
.ev-network-figure[data-active="true"] .ev-graph-node:not(.is-connected) { opacity: 0.35; }
.ev-network-figure[data-active="true"] .ev-network-edge:not(.is-connected) path { opacity: 0.08; }
.ev-network-figure .ev-network-edge.is-connected path { opacity: 0.95; stroke-width: 2.8; }
/* OECD projects and analytic concepts ------------------------------------ */
.ev-oecd { display: grid; gap: 1.4rem; margin-top: 1rem; }
@media (max-width: 860px) { .ev-een-heading, .ev-oecd-heading { grid-template-columns: 1fr; gap: 0.7rem; } }
@media (max-width: 600px) {
  .ev-een-hub { padding: 1rem; }
  .ev-network-canvas { aspect-ratio: auto; min-height: 0; margin-top: 1.4rem; }
  .ev-network-edges { display: none; }
  .ev-network-nodes { position: static; display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 0.7rem; }
  .ev-graph-position, .ev-graph-position.is-hub { position: static; transform: none; width: auto; }
  .ev-graph-position.is-hub { grid-column: 1 / -1; grid-row: 1; }
  .ev-page .ev-graph-node { height: 100%; padding: 0.9rem 0.6rem; }
  .ev-graph-node strong { font-size: 0.95rem; }
  .ev-graph-node.is-hub strong { font-size: 1.6rem; }
}

/* Fixed anchors, sampled reading pools and OECD relationship map */
.ev-method-label { font-size: 0.95rem; color: var(--ev-muted); margin: 0; }
.ev-method-label small { font-size: 0.82rem; font-weight: 400; margin-left: 0.8rem; }
.ev-method-random-heading { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-top: 1.2rem; }
.ev-method-random-heading .ev-shuffle { padding: 0.5rem 0.9rem; font-size: 0.85rem; }
.ev-oecd-network .ev-network-canvas { aspect-ratio: 1; min-height: 52rem; }
.ev-oecd-network .ev-graph-position { width: 26%; }
.ev-oecd-network .ev-graph-position.is-hub { width: 30%; }
.ev-oecd-network .ev-graph-node.is-project { border-style: solid; }
.ev-graph-node.is-lens { border-color: var(--ev-doubt); border-style: dashed; }
.ev-network-edge.is-lens path { stroke: var(--ev-doubt); }
.ev-oecd-readings { display: flex; flex-wrap: wrap; gap: 0.6rem 1.2rem; align-items: center; margin-top: 1rem; }
.ev-oecd-readings > a { font-size: 0.9rem; }
@media (max-width: 600px) {
  .ev-oecd-network .ev-network-canvas { min-height: 0; aspect-ratio: auto; }
  .ev-oecd-network .ev-graph-position, .ev-oecd-network .ev-graph-position.is-hub { width: auto; }
  .ev-method-label small { display: block; margin: 0.3rem 0 0; }
  .ev-method-random-heading { align-items: start; }
}


/* Three readings on one line */
.ev-method-row { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 1.1rem; }
.ev-method-fixed { grid-column: span 2; gap: 1.1rem; margin: 0 !important; }
.ev-method-fixed > li { padding: 0; border-top: 0; }
.ev-method-fixed-label { grid-column: 1 / -1; min-height: 3rem; display: flex; align-items: start; padding-top: 0.3rem; }
.ev-method-fixed .ev-method-main, .ev-method-random .ev-method-main { border-top: 1px solid var(--ev-line); padding-top: 0.9rem; }
.ev-method-fixed em { padding-top: 0.9rem; border-top: 1px solid var(--ev-line); }
.ev-method-draw { min-width: 0; }
.ev-method-random-heading { margin: 0; gap: 0.4rem; align-items: start; min-height: 3.5rem; }
.ev-method-random-heading .ev-method-label { font-size: 0.85rem; }
.ev-method-label small { display: block; margin: 0.25rem 0 0; font-size: 0.82rem; }
.ev-method-random-heading .ev-shuffle { padding: 0.4rem 0.6rem; white-space: nowrap; font-size: 0.82rem; }
.ev-method-random { grid-template-columns: 1fr; margin: 0 !important; }
.ev-method-random > li { padding: 0; border-top: 0; }
.ev-method-random em { padding-top: 0.9rem; border-top: 1px solid var(--ev-line); }
@media (max-width: 600px) {
  .ev-method-row { grid-template-columns: 1fr; gap: 1rem; }
  .ev-method-fixed { grid-column: auto; grid-template-columns: 1fr; }
  .ev-method-fixed-label { min-height: 1.5rem; }
  .ev-method-random-heading { min-height: 2.7rem; }

  .ev-draw h3 { font-size: 0.85rem; }

  .ev-draw-item span { font-size: 0.82rem; }
}

/* responsive ------------------------------------------------------------- */
@media (max-width: 1100px) {
  .ev-case-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 860px) {
  .ev-hero { grid-template-columns: 1fr; }
  .ev-hero-meta { border-left: 0; border-top: 1px solid var(--ev-line); padding: 1rem 0 0; grid-template-columns: auto 1fr; column-gap: 1rem; align-items: end; }
  .ev-hero-meta small { grid-column: 1 / -1; }
  .ev-ladder { grid-template-columns: 1fr; }
  .ev-ladder ol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ev-head { flex-direction: column; align-items: start; }
  .ev-head-side { width: 100%; justify-content: space-between; }
  .ev-head-side p { text-align: left; }
  .ev-concept-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .ev-hero-nav { flex-direction: column; align-items: start; gap: 0.3rem; }
  .ev-compass { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ev-compass a, .ev-compass a:nth-child(4n + 1) { border-left: 0; padding-left: 0; border-top: 1px solid var(--ev-line); }
  .ev-compass a:nth-child(-n + 2) { border-top: 0; }
  .ev-ledger a { grid-template-columns: minmax(0, 1fr) 2.6rem; }
  .ev-ledger a p { grid-column: 1 / -1; grid-row: 2; }
  .ev-flow { padding: 0.9rem; }
  .ev-flow-steps span { width: 38px; height: 38px; }
  .ev-flow-steps::before, .ev-flow-steps::after { top: 19px; }
  .ev-flow-steps strong { font-size: 0.72rem; }
  .ev-case-grid { grid-template-columns: 1fr; }
  .ev-latest-list a { grid-template-columns: 1fr; gap: 0.2rem; }
}
@media (prefers-reduced-motion: reduce) {
  .ev-page *, .ev-page *::before, .ev-page *::after { transition: none !important; animation: none !important; }
  .ev-page a:hover, .ev-page button:hover, .ev-case:hover { transform: none !important; }
}

/* Compact reading cards and a movable international map. */
.ev-draw { position: relative; overflow: hidden; background-image: radial-gradient(ellipse at 0 0,color-mix(in srgb,var(--ev-signal) 9%,transparent),transparent 75%),repeating-linear-gradient(0deg,transparent,transparent 5px,color-mix(in srgb,var(--ev-ink) 2%,transparent) 6px); transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease; }
.ev-draw:hover, .ev-draw:focus-within { transform: translateY(-3px); border-color: var(--ev-signal); box-shadow: 0 10px 24px color-mix(in srgb,var(--ev-signal) 10%,transparent); }
.ev-draw::before { content: ""; position: absolute; width: 45%; height: 100%; inset: 0 auto 0 -60%; pointer-events: none; background: linear-gradient(105deg,transparent,color-mix(in srgb,var(--ev-signal) 8%,transparent),transparent); transform: skewX(-14deg); transition: transform 700ms ease; }
.ev-draw:hover::before { transform: translateX(420%) skewX(-14deg); }
.ev-international-toolbar { display: flex; justify-content: space-between; gap: 1rem; align-items: start; }
.ev-international-toolbar p { font-size: 0.9rem; line-height: 1.65; max-width: 38rem; }
.ev-international-toolbar button { white-space: nowrap; }
.ev-international-network { overflow: auto; max-height: 85vh; border-radius: 12px; background: var(--ev-signal-soft); scrollbar-color: var(--ev-signal) transparent; }
.ev-international-network .ev-network-canvas { aspect-ratio: 1000 / 1420; min-height: 70rem; margin: 0; }
.ev-international-network .ev-graph-position { width: 24%; }
.ev-international-network .ev-graph-position.is-hub { width: 28%; }
.ev-node-handle { position: absolute; top: 3px; right: 4px; width: 30px; height: 28px; padding: 0; border: 0; border-radius: 6px; color: var(--ev-signal); background: transparent; cursor: grab; touch-action: none; font-size: 1.2rem; opacity: 0.6; }
.ev-node-handle:hover, .ev-node-handle:focus-visible { opacity: 1; background: var(--ev-signal-soft); outline: 2px solid var(--ev-signal); }
.ev-graph-position.is-dragging { z-index: 5; }
.ev-graph-position.is-dragging .ev-node-handle { cursor: grabbing; }
.ev-international-network[data-active="true"] .ev-graph-node:not(.is-connected) { opacity: 0.65; }
.ev-international-network .ev-graph-node { padding-top: 1.7rem; }
.ev-international-network .ev-graph-node:hover { transform: none; }
@media (max-width: 600px) {
  .ev-international-toolbar { flex-wrap: wrap; }
  .ev-international-network .ev-network-canvas { min-width: 700px; height: 1240px; min-height: 1240px; aspect-ratio: auto; }
  .ev-international-network .ev-network-edges { display: block; }
  .ev-international-network .ev-network-nodes { position: absolute; display: block; }
  .ev-international-network .ev-graph-position, .ev-international-network .ev-graph-position.is-hub { position: absolute; transform: translate(-50%,-50%); width: 24%; }
  .ev-international-network .ev-graph-position.is-hub { width: 28%; }
  .ev-international-network .ev-graph-node { height: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .ev-draw, .ev-draw::before { transition: none; }
  .ev-draw:hover, .ev-draw:focus-within, .ev-draw:hover::before { transform: none; }
  .ev-draw::before { display: none; }
}
/* Remove reading-status headers without reserving their old rows. */
.ev-method-chapter > summary { grid-template-columns: 2rem minmax(0,1fr) 1.5rem; }
.ev-method-draw { display: flex; flex-direction: column; }
.ev-method-random { order: 1; }
.ev-method-random-heading { order: 2; justify-content: flex-end; min-height: 0; margin-top: .5rem; }
.ev-method-random-heading .ev-shuffle { min-height: 36px; }
.ev-chapter-body { position: relative; isolation: isolate; }
.ev-chapter-body::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(circle,color-mix(in srgb,var(--ev-signal) 18%,transparent) .65px,transparent .9px); background-size: 7px 7px; mask-image: linear-gradient(135deg,transparent 45%,#000); opacity: .65; }
@media (max-width: 600px) {
 .ev-method-chapter > summary { grid-template-columns: minmax(0,1fr) 1.2rem; }
 .ev-method-random-heading .ev-shuffle { min-height: 44px; }
}
@media print { .ev-chapter-body::before { display: none; } }

/* Oversized type echoes the comparative atlas without adding content labels. */
.ev-page .ev-lettermark { position: absolute; pointer-events: none; user-select: none; font-family: var(--headerFont); font-weight: 800; line-height: .8; letter-spacing: -.07em; color: color-mix(in srgb,var(--ev-ink) 5%,transparent); z-index: 0; }
.ev-page .ev-hero > .ev-lettermark { bottom: -.1em; left: .05em; font-size: clamp(5.4rem,14vw,11rem); }
.ev-institution-draw { position: relative; isolation: isolate; overflow: hidden; gap: 1.25rem; padding: 1.2rem; border: 1px solid var(--ev-line); background: radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ev-signal) 7%,transparent),transparent 65%),linear-gradient(120deg,var(--light),var(--ev-card)); box-shadow: inset 0 1px color-mix(in srgb,var(--ev-ink) 5%,transparent); }
.ev-institution-draw > .ev-lettermark { bottom: -.06em; left: -.03em; font-size: clamp(3.8rem,9vw,7rem); white-space: nowrap; }
.ev-institution-intro, .ev-institution-pool { position: relative; z-index: 1; }
.ev-institution-intro h3 { font-size: 1.1rem; }
.ev-institution-intro p { font-size: .82rem; line-height: 1.6; }
.ev-institution-pool { min-height: 11rem; }
.ev-institution-pool article { gap: .45rem; }
.ev-institution-pool h3 { font-size: clamp(1.15rem,2vw,1.5rem); }
.ev-institution-pool p { font-size: .86rem; }
.ev-international-network { background: linear-gradient(145deg,var(--light),var(--ev-card)); border: 1px solid var(--ev-line); }
.ev-international-network .ev-network-canvas { isolation: isolate; background-image: linear-gradient(var(--ev-rule) 1px,transparent 1px),linear-gradient(90deg,var(--ev-rule) 1px,transparent 1px); background-size: 64px 64px; }
.ev-network-canvas > .ev-lettermark { top: 3%; left: 2%; font-size: clamp(4rem,11vw,9rem); line-height: .9; white-space: pre; color: color-mix(in srgb,var(--ev-ink) 3.5%,transparent); }
.ev-network-edges { z-index: 1; }
.ev-network-nodes { z-index: 2; }
.ev-draws { gap: .75rem; }
.ev-draw { padding: .8rem; isolation: isolate; background: linear-gradient(140deg,color-mix(in srgb,var(--light) 98%,var(--ev-signal)),var(--ev-card)); border-color: var(--ev-line); box-shadow: inset 0 1px color-mix(in srgb,var(--ev-ink) 5%,transparent); }
.ev-draw::before { display: none; }
.ev-draw > .ev-lettermark { right: -.05em; bottom: -.08em; font-size: 4.7rem; white-space: nowrap; color: color-mix(in srgb,var(--ev-signal) 7%,transparent); }
.ev-draw > h3, .ev-draw-item { position: relative; z-index: 1; }
.ev-draw h3 { font-size: .8rem; margin-bottom: .55rem; }
.ev-draw h3 small { font-family: var(--ev-mono); font-size: .7rem; }
.ev-draw-item { height: 7.4rem; gap: .35rem; }
.ev-draw-item strong { font-size: .88rem; line-height: 1.45; -webkit-line-clamp: 2; }
.ev-draw-summary { font-size: .79rem; line-height: 1.5; -webkit-line-clamp: 2; color: var(--ev-muted); }
.ev-draw-meta { font-size: .72rem; padding-top: .1rem; }
.ev-draw:hover, .ev-draw:focus-within { transform: translateY(-2px); box-shadow: inset 0 1px color-mix(in srgb,var(--ev-ink) 9%,transparent),0 5px 14px color-mix(in srgb,var(--ev-ink) 5%,transparent); }
@media (max-width: 600px) {
 .ev-institution-draw { gap: 1rem; }
 .ev-institution-pool { min-height: 0; }
 .ev-draws { gap: .6rem; }
 .ev-draw-item { height: 7.4rem; }
 .ev-draw h3 { font-size: .8rem; }
 .ev-draw-item strong { font-size: .88rem; }
}
@media (prefers-reduced-motion: reduce) { .ev-draw:hover, .ev-draw:focus-within { transform: none; } }
@media print { .ev-lettermark { display: none; } }

`
