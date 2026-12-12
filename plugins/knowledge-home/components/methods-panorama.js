import { h } from "preact"

// ---------------------------------------------------------------------------
// § Research Spine Panorama ("从选题到可信结论")
// Re-architected around methodological logic:
//   01 Framing & Conceptualization (Topic -> Literature -> Research Question [Hub] -> Proposal)
//   02 Three Parallel Vertical Research Tracks (Design -> Sampling & Data -> Analysis):
//      - Qualitative (Inductive & Iterative)
//      - Quantitative (Operationalization & Causal Inference)
//      - Mixed Methods (Dual-Source Integration & Metainferences)
//   03 Quality Appraisal & Credible Conclusion (Track-aligned validity/trustworthiness -> Contribution)
//   04 Ethics & Reflexivity Guardrails (Throughout the entire cycle)
// ---------------------------------------------------------------------------

const routes = [
  { key: "qualitative", title: "Qualitative Research", label: "质性路径", subtitle: "归纳探索 · 迭代取证", x: 208 },
  { key: "quantitative", title: "Quantitative Research", label: "量化路径", subtitle: "操作化 · 因果推断", x: 600 },
  { key: "mixed", title: "Mixed Methods Research", label: "混合路径", subtitle: "双源整合 · 元推论", x: 992 },
]

// Exact non-overlapping node blueprint in viewBox="0 0 1200 660"
const spineNodes = [
  // Zone 01: Framing & Conceptualization (x: 14..1186, y: 12..136)
  {
    key: "topic",
    title: "Research Topic",
    label: "研究选题",
    x: 146,
    y: 62,
    w: 136,
    owner: "topic",
    kind: "node",
    badge: "01 · 选题与边界",
    desc: "从实践困惑、政策议题或理论争鸣中确立研究主题，并初步界定其学科与现实意义。",
  },
  {
    key: "scope",
    title: "Research Scope",
    label: "范围与可行性",
    x: 146,
    y: 106,
    w: 136,
    owner: "topic",
    kind: "node",
    badge: "01 · 选题与边界",
    desc: "收窄研究边界，结合时间、伦理、准入与资料条件评估研究可行性。",
  },
  {
    key: "lit-review",
    title: "Literature Review",
    label: "文献综述",
    x: 414,
    y: 62,
    w: 136,
    owner: "review",
    kind: "node",
    badge: "02 · 综述与论证",
    desc: "批判性综合既有研究脉络、方法传统与核心分歧，明确本研究要回应的知识缺口。",
  },
  {
    key: "lit-search",
    title: "Literature Search",
    label: "文献检索",
    x: 414,
    y: 106,
    w: 136,
    owner: "review",
    kind: "node",
    badge: "02 · 综述与论证",
    desc: "按可复核的检索策略与纳入边界系统搜集核心文献，避免选择性引用。",
  },
  {
    key: "question",
    title: "Research Question",
    label: "研究问题",
    x: 706,
    y: 62,
    w: 162,
    owner: "question",
    kind: "hub",
    badge: "核心枢纽 · 驱动路径选择",
    desc: "整个研究的灵魂枢纽：问“意义与过程”导向质性，问“分布与因果效应”导向量化，两者兼顾导向混合方法。",
  },
  {
    key: "purpose",
    title: "Research Purpose",
    label: "研究目的",
    x: 706,
    y: 106,
    w: 136,
    owner: "question",
    kind: "node",
    badge: "03 · 问题界定",
    desc: "阐明研究旨在探索、解释、验证还是评价，使问题陈述与后续设计保持逻辑一致。",
  },
  {
    key: "proposal",
    title: "Research Proposal",
    label: "研究方案",
    x: 1016,
    y: 62,
    w: 144,
    owner: "review",
    kind: "node",
    badge: "前置论证",
    desc: "将选题、文献缺口、研究问题、拟采用设计及伦理预案整合为可接受同行评议的完整计划。",
  },
  {
    key: "unit",
    title: "Unit of Analysis",
    label: "分析单位",
    x: 1016,
    y: 106,
    w: 144,
    owner: "sample",
    kind: "node",
    badge: "层级界定",
    desc: "明确推论落脚于学生个体、课堂、学校还是政策系统，避免跨层级生态谬误。",
  },

  // Zone 02 · Track 1: Qualitative Research (x: 24..392, xCenter=208)
  {
    key: "qual",
    title: "Qualitative Research",
    label: "质性研究",
    x: 208,
    y: 222,
    w: 154,
    owner: "design",
    route: "qualitative",
    kind: "hub",
    badge: "质性路径 · 范式入口",
    desc: "在自然情境中深入理解行动者的意义建构、互动过程与制度语境，设计可随田野发现动态调适。",
  },
  {
    key: "case-study",
    title: "Case Study",
    label: "案例研究",
    x: 96,
    y: 268,
    w: 96,
    owner: "design",
    route: "qualitative",
    kind: "node",
    badge: "质性设计",
    desc: "在真实边界系统内综合多源资料，深入剖析“如何”与“为何”发生的复杂教育现象。",
  },
  {
    key: "ethnography",
    title: "Ethnography",
    label: "民族志",
    x: 208,
    y: 268,
    w: 88,
    owner: "design",
    route: "qualitative",
    kind: "node",
    badge: "质性设计",
    desc: "通过长期浸入式参与观察与深描，揭示学校或社群内部的文化规范与日常实践逻辑。",
  },
  {
    key: "grounded-theory",
    title: "Grounded Theory",
    label: "扎根理论",
    x: 318,
    y: 268,
    w: 96,
    owner: "design",
    route: "qualitative",
    kind: "node",
    badge: "质性设计",
    desc: "通过持续比较与理论抽样，从一手田野资料中自下而上建构中层解释理论。",
  },
  {
    key: "purposeful-sampling",
    title: "Purposeful Sampling",
    label: "目的性抽样",
    x: 126,
    y: 332,
    w: 136,
    owner: "sample",
    route: "qualitative",
    kind: "node",
    badge: "质性抽样",
    desc: "依据信息丰富度与理论相关性刻意选取关键个案或受访者，而非追求统计代表性。",
  },
  {
    key: "saturation",
    title: "Saturation",
    label: "理论饱和",
    x: 290,
    y: 332,
    w: 136,
    owner: "sample",
    route: "qualitative",
    kind: "node",
    badge: "取样终止准则",
    desc: "当新增资料不再涌现新的核心类属或属性维度时停止取样，是质性抽样与分析联动的标尺。",
  },
  {
    key: "interview",
    title: "Qualitative Interview",
    label: "质性访谈",
    x: 96,
    y: 368,
    w: 96,
    owner: "collection",
    route: "qualitative",
    kind: "node",
    badge: "质性取证",
    desc: "通过半结构或深度访谈探察受访者的经验叙事、主观诠释与隐性动机。",
  },
  {
    key: "observation",
    title: "Observation Method",
    label: "观察法",
    x: 208,
    y: 368,
    w: 88,
    owner: "collection",
    route: "qualitative",
    kind: "node",
    badge: "质性取证",
    desc: "直接记录课堂互动、身体语言与现场行为，捕捉“所言”与“所行”之间的张力。",
  },
  {
    key: "documentary",
    title: "Documentary Analysis",
    label: "文献资料分析",
    x: 318,
    y: 368,
    w: 100,
    owner: "collection",
    route: "qualitative",
    kind: "node",
    badge: "质性取证",
    desc: "系统解析政策文本、教案、会议纪要与历史档案中的制度话语与演变轨迹。",
  },
  {
    key: "coding",
    title: "Coding in Qualitative Research",
    label: "质性编码",
    x: 126,
    y: 434,
    w: 136,
    owner: "analysis",
    route: "qualitative",
    kind: "node",
    badge: "质性分析",
    desc: "对文本进行逐级概念化标注、归类与提炼，并与田野取证形成往返迭代循环。",
  },
  {
    key: "thematic",
    title: "Thematic Analysis",
    label: "主题分析",
    x: 290,
    y: 434,
    w: 136,
    owner: "analysis",
    route: "qualitative",
    kind: "node",
    badge: "质性分析",
    desc: "识别、组织并阐释跨文本反复浮现的意义模式与核心主题结构。",
  },
  {
    key: "qca",
    title: "Qualitative Content Analysis",
    label: "质性内容分析",
    x: 208,
    y: 470,
    w: 162,
    owner: "analysis",
    route: "qualitative",
    kind: "node",
    badge: "质性分析",
    desc: "依托编码框架对文本材料进行系统分类与情境化诠释，兼顾结构严谨与意义深度。",
  },

  // Zone 02 · Track 2: Quantitative Research (x: 416..784, xCenter=600)
  {
    key: "quant",
    title: "Quantitative Research",
    label: "量化研究",
    x: 600,
    y: 222,
    w: 154,
    owner: "design",
    route: "quantitative",
    kind: "hub",
    badge: "量化路径 · 范式入口",
    desc: "将理论构念操作化为可测量变量，依托标准化测量、抽样与统计模型检验假设与因果效应。",
  },
  {
    key: "operationalization",
    title: "Operationalization",
    label: "变量与操作化",
    x: 486,
    y: 268,
    w: 108,
    owner: "question",
    route: "quantitative",
    kind: "node",
    badge: "量化前置 · 概念转指标",
    desc: "把抽象教育构念转化为可观测指标与明确变量关系，并据此提出可证伪的研究假设。",
  },
  {
    key: "rct",
    title: "Randomised Controlled Trials",
    label: "实验 / RCT",
    x: 600,
    y: 268,
    w: 96,
    owner: "design",
    route: "quantitative",
    kind: "node",
    badge: "因果设计",
    desc: "通过随机分配平衡混淆因素，是识别教育干预净因果效应的代表性实验设计。",
  },
  {
    key: "survey-quasi",
    title: "Survey Research",
    label: "调查 / 准实验",
    x: 714,
    y: 268,
    w: 108,
    owner: "design",
    route: "quantitative",
    kind: "node",
    badge: "观察与准实验设计",
    desc: "在无法随机分组时，依托大规模抽样调查或双重差分、断点回归等准实验设计估计关联与效应。",
  },
  {
    key: "sampling-frame",
    title: "Sampling Frame",
    label: "总体与抽样框",
    x: 518,
    y: 332,
    w: 138,
    owner: "sample",
    route: "quantitative",
    kind: "node",
    badge: "概率抽样基础",
    desc: "界定目标总体并编制可抽取的抽样框，依托随机/分层抽样保障样本对总体的统计代表性。",
  },
  {
    key: "sample-size",
    title: "Sample Size Determination",
    label: "样本量估计",
    x: 682,
    y: 332,
    w: 138,
    owner: "sample",
    route: "quantitative",
    kind: "node",
    badge: "统计功效规划",
    desc: "结合预期效应量、显著性水平与统计检验力计算所需样本规模，防止功效不足。",
  },
  {
    key: "questionnaire",
    title: "Questionnaire",
    label: "问卷与测验",
    x: 518,
    y: 368,
    w: 138,
    owner: "collection",
    route: "quantitative",
    kind: "node",
    badge: "标准化取证",
    desc: "通过结构化问卷、量表或标准化测验采集大规模可比数值数据。",
  },
  {
    key: "pilot",
    title: "Pilot Testing",
    label: "预试与信度",
    x: 682,
    y: 368,
    w: 138,
    owner: "collection",
    route: "quantitative",
    kind: "node",
    badge: "工具检验",
    desc: "在正式施测前进行小样本预试，排查题项歧义并检验测量工具的信度与初步效度。",
  },
  {
    key: "descriptive",
    title: "Descriptive Analysis",
    label: "描述性分析",
    x: 518,
    y: 434,
    w: 138,
    owner: "analysis",
    route: "quantitative",
    kind: "node",
    badge: "数据探索",
    desc: "检查变量分布、集中趋势、离散度与缺失模式，为后续推断建模奠定基础。",
  },
  {
    key: "regression",
    title: "Multiple Regression",
    label: "多元回归 / 建模",
    x: 682,
    y: 434,
    w: 138,
    owner: "analysis",
    route: "quantitative",
    kind: "node",
    badge: "统计推断",
    desc: "在控制协变量条件下估计自变量与结果变量的净关系，或进行多层/因果统计建模。",
  },
  {
    key: "ci",
    title: "Confidence Interval",
    label: "置信区间",
    x: 518,
    y: 470,
    w: 138,
    owner: "analysis",
    route: "quantitative",
    kind: "node",
    badge: "不确定性报告",
    desc: "呈现参数估计的精确度范围，避免仅依赖单一 p 值阈值作出武断二元判断。",
  },
  {
    key: "effect-size",
    title: "Effect Size",
    label: "效应量",
    x: 682,
    y: 470,
    w: 138,
    owner: "analysis",
    route: "quantitative",
    kind: "node",
    badge: "实质意义衡量",
    desc: "量化干预效果或变量关联的实际幅度，是评估教育实践意义与跨研究元分析的基础。",
  },

  // Zone 02 · Track 3: Mixed Methods Research (x: 808..1176, xCenter=992)
  {
    key: "mixed",
    title: "Mixed Methods Research",
    label: "混合方法研究",
    x: 992,
    y: 222,
    w: 162,
    owner: "design",
    route: "mixed",
    kind: "hub",
    badge: "混合路径 · 范式入口",
    desc: "有意识地结合质性与量化视角，通过互补、解释或探索顺序获得单一方法难以抵达的整体洞见。",
  },
  {
    key: "convergent",
    title: "Convergent Design",
    label: "聚敛式设计",
    x: 880,
    y: 268,
    w: 98,
    owner: "design",
    route: "mixed",
    kind: "node",
    badge: "混合设计",
    desc: "同步收集质性与量化资料并分别分析，再将两类结果并置比对以检验收敛或分歧。",
  },
  {
    key: "explanatory",
    title: "Explanatory Sequential Design",
    label: "解释性序列",
    x: 992,
    y: 268,
    w: 102,
    owner: "design",
    route: "mixed",
    kind: "node",
    badge: "混合设计 · 量→质",
    desc: "先量化测得总体模式或异常值，再以质性追踪解释统计结果背后的作用机制。",
  },
  {
    key: "exploratory",
    title: "Exploratory Sequential Design",
    label: "探索性序列",
    x: 1104,
    y: 268,
    w: 98,
    owner: "design",
    route: "mixed",
    kind: "node",
    badge: "混合设计 · 质→量",
    desc: "先通过质性探索提炼本土构念或题项，再开发量表并以量化样本检验其普适性。",
  },
  {
    key: "parallel-sampling",
    title: "Parallel Mixed Methods Sampling",
    label: "平行混合抽样",
    x: 910,
    y: 332,
    w: 140,
    owner: "sample",
    route: "mixed",
    kind: "node",
    badge: "混合抽样",
    desc: "在同一阶段并行实施概率抽样与目的性抽样，服务于聚敛式双源资料比对。",
  },
  {
    key: "seq-sampling",
    title: "Sequential Mixed Methods Sampling",
    label: "序列混合抽样",
    x: 1074,
    y: 332,
    w: 140,
    owner: "sample",
    route: "mixed",
    kind: "node",
    badge: "混合抽样",
    desc: "依据第一阶段分析结果（如极端个案或典型群体）动态确定第二阶段的抽样对象。",
  },
  {
    key: "mm-case",
    title: "Mixed Methods Case Study Design",
    label: "混合方法案例",
    x: 910,
    y: 368,
    w: 140,
    owner: "collection",
    route: "mixed",
    kind: "node",
    badge: "复杂情境取证",
    desc: "将混合资料嵌套于单个或多个边界清晰的教育案例内，呈现全景机制证据。",
  },
  {
    key: "focus-group",
    title: "Focus Group",
    label: "焦点小组",
    x: 1074,
    y: 368,
    w: 140,
    owner: "collection",
    route: "mixed",
    kind: "node",
    badge: "互动取证",
    desc: "借助群体对话激发多元观点碰撞，常用于量化前导探索或结果反馈解释。",
  },
  {
    key: "integration",
    title: "Integration in Mixed Methods",
    label: "混合方法整合",
    x: 910,
    y: 434,
    w: 140,
    owner: "analysis",
    route: "mixed",
    kind: "node",
    badge: "混合核心环节",
    desc: "通过连接、构建、合并或嵌入策略，使质性与量化证据产生实质对话而非简单拼盘。",
  },
  {
    key: "joint-display",
    title: "Joint Display",
    label: "联合展示",
    x: 1074,
    y: 434,
    w: 140,
    owner: "analysis",
    route: "mixed",
    kind: "node",
    badge: "整合可视化工具",
    desc: "以并置表格或矩阵同时呈现统计指标与质性引文，直观暴露一致、互补与矛盾之处。",
  },
  {
    key: "metainferences",
    title: "Metainferences",
    label: "元推论",
    x: 992,
    y: 470,
    w: 154,
    owner: "analysis",
    route: "mixed",
    kind: "node",
    badge: "高阶整合结论",
    desc: "在质性与量化各自推论之上，经由整合而形成的超越单一路径的整体理论判断。",
  },

  // Zone 03: Quality Appraisal & Credible Conclusion (x: 14..788, y: 522..648)
  {
    key: "trustworthiness",
    title: "Trustworthiness",
    label: "质性可信赖性",
    x: 106,
    y: 572,
    w: 142,
    owner: "quality",
    route: "qualitative",
    kind: "check",
    badge: "质性质量准则",
    desc: "从可信度、可迁移性、可依赖性与可确认性四维检验质性诠释的严谨程度。",
  },
  {
    key: "triangulation",
    title: "Triangulation",
    label: "三角验证",
    x: 266,
    y: 572,
    w: 132,
    owner: "quality",
    kind: "check",
    badge: "多源交叉检验",
    desc: "通过多资料来源、多研究者、多方法或多理论视角的交叉比对，降低单一偏差。",
  },
  {
    key: "internal-validity",
    title: "Internal Validity",
    label: "内部效度",
    x: 422,
    y: 572,
    w: 132,
    owner: "quality",
    route: "quantitative",
    kind: "check",
    badge: "因果归因审查",
    desc: "审查所观察的结果变化能否可靠归因于研究干预，而非混淆变量、成熟或流失威胁。",
  },
  {
    key: "external-validity",
    title: "External Validity",
    label: "外部效度",
    x: 576,
    y: 572,
    w: 132,
    owner: "quality",
    route: "quantitative",
    kind: "check",
    badge: "推广边界审查",
    desc: "评估研究发现向不同人群、学校情境与时间条件下迁移外推的适用边界。",
  },
  {
    key: "member-checking",
    title: "Member Checking",
    label: "成员核查",
    x: 716,
    y: 572,
    w: 108,
    owner: "quality",
    route: "qualitative",
    kind: "check",
    badge: "参与者校验",
    desc: "将初步编码或解释反馈给研究参与者核验，校准研究者诠释与当事人经验的偏差。",
  },
  {
    key: "reliability",
    title: "Reliability",
    label: "测量信度",
    x: 162,
    y: 620,
    w: 140,
    owner: "quality",
    route: "quantitative",
    kind: "check",
    badge: "一致性检验",
    desc: "检验量表、测验或编码方案在跨时间、跨题项与跨评分者间的一致性与稳定性。",
  },
  {
    key: "conclusion",
    title: "Research Contribution",
    label: "可信结论与研究贡献",
    x: 422,
    y: 620,
    w: 206,
    owner: "quality",
    kind: "hub",
    badge: "终点 · 经得起审查的知识主张",
    desc: "在明确方法边界、呈现不确定性与回应伦理责任的基础上，形成可对话理论与实践的可信结论。",
  },
  {
    key: "construct-validity",
    title: "Construct Validity",
    label: "构念效度",
    x: 682,
    y: 620,
    w: 140,
    owner: "quality",
    route: "quantitative",
    kind: "check",
    badge: "概念与测量对齐",
    desc: "审查操作化指标是否真正测到了所要研究的理论构念，避免测量窄化或概念漂移。",
  },

  // Zone 04: Ethics & Reflexivity Guardrails (x: 806..1186, y: 522..648)
  {
    key: "ethics",
    title: "Research Ethics",
    label: "研究伦理",
    x: 904,
    y: 572,
    w: 148,
    owner: "ethics",
    kind: "check",
    badge: "全程伦理护栏",
    desc: "贯穿选题、准入、取证与发表全过程，权衡研究收益与对师生及弱势群体的潜在风险。",
  },
  {
    key: "reflexivity",
    title: "Reflexivity",
    label: "研究者反思",
    x: 1086,
    y: 572,
    w: 148,
    owner: "ethics",
    kind: "check",
    badge: "立场自省",
    desc: "持续审视研究者自身身份、价值预设与权力关系如何塑造提问、互动及资料诠释。",
  },
  {
    key: "consent",
    title: "Informed Consent",
    label: "知情同意",
    x: 904,
    y: 620,
    w: 148,
    owner: "ethics",
    kind: "check",
    badge: "参与者权利",
    desc: "确保参与者（及未成年学生监护人）在充分知情下自愿参与并保有随时退出权。",
  },
  {
    key: "anonymity",
    title: "Anonymity in Research",
    label: "研究中的匿名",
    x: 1086,
    y: 620,
    w: 148,
    owner: "ethics",
    kind: "check",
    badge: "隐私保护",
    desc: "在数据存储、分析与报告写作中通过去标识化与匿名化处理，防止参与者身份泄露。",
  },
]

// Clean, non-crossing edges with labels placed strictly in open whitespace!
const spineEdges = [
  // Zone 01 horizontal flow (y=62) + vertical anchors
  {
    from: "topic",
    to: "lit-review",
    d: "M 214 62 L 344 62",
    kind: "flow",
    label: "定位缺口",
    lx: 279,
    ly: 53,
  },
  {
    from: "lit-review",
    to: "question",
    d: "M 482 62 L 623 62",
    kind: "flow",
    label: "凝练问题",
    lx: 552,
    ly: 53,
  },
  {
    from: "question",
    to: "proposal",
    d: "M 787 62 L 942 62",
    kind: "flow",
    label: "论证可行",
    lx: 865,
    ly: 53,
  },
  { from: "topic", to: "scope", d: "M 146 76 L 146 90", kind: "flow" },
  { from: "lit-search", to: "lit-review", d: "M 414 92 L 414 78", kind: "flow" },
  { from: "purpose", to: "question", d: "M 706 92 L 706 81", kind: "flow" },
  { from: "proposal", to: "unit", d: "M 1016 76 L 1016 90", kind: "flow" },

  // Cross-lane: Research Question -> 3 Research Tracks (routed cleanly from below Research Purpose through y=148 gutter, unobstructed by Zone 02 title!)
  {
    from: "question",
    to: "qual",
    d: "M 642 119 C 540 148, 224 138, 208 203",
    kind: "bridge",
    route: "qualitative",
    label: "探索意义与过程",
    lx: 356,
    ly: 147,
  },
  {
    from: "question",
    to: "quant",
    d: "M 706 119 C 706 148, 600 138, 600 203",
    kind: "bridge",
    route: "quantitative",
    label: "检验关系与因果",
    lx: 650,
    ly: 147,
  },
  {
    from: "question",
    to: "mixed",
    d: "M 770 119 C 830 148, 992 138, 992 203",
    kind: "bridge",
    route: "mixed",
    label: "互补与双源整合",
    lx: 890,
    ly: 147,
  },

  // Track 1 (Qualitative) internal progression + Iterative Feedback Loop
  {
    from: "qual",
    to: "ethnography",
    d: "M 208 239 L 208 253",
    kind: "flow",
    route: "qualitative",
  },
  {
    from: "ethnography",
    to: "purposeful-sampling",
    d: "M 208 282 L 208 314",
    kind: "flow",
    route: "qualitative",
    label: "目的抽样与田野进入",
    lx: 208,
    ly: 303,
  },
  {
    from: "observation",
    to: "coding",
    d: "M 208 382 L 208 416",
    kind: "flow",
    route: "qualitative",
    label: "归纳编码与主题提炼",
    lx: 208,
    ly: 404,
  },
  // Clean left-edge bidirectional iterative loop (Data <-> Coding)
  {
    from: "interview",
    to: "coding",
    d: "M 48 368 C 30 368, 30 434, 56 434",
    kind: "feedback-both",
    route: "qualitative",
    label: "迭代取证",
    lx: 70,
    ly: 404,
  },

  // Track 2 (Quantitative) internal progression
  {
    from: "quant",
    to: "rct",
    d: "M 600 239 L 600 253",
    kind: "flow",
    route: "quantitative",
  },
  {
    from: "rct",
    to: "sampling-frame",
    d: "M 600 282 L 600 314",
    kind: "flow",
    route: "quantitative",
    label: "抽样规划与标准化施测",
    lx: 600,
    ly: 303,
  },
  {
    from: "questionnaire",
    to: "descriptive",
    d: "M 600 382 L 600 416",
    kind: "flow",
    route: "quantitative",
    label: "统计推断与效应估计",
    lx: 600,
    ly: 404,
  },

  // Track 3 (Mixed Methods) internal progression
  {
    from: "mixed",
    to: "explanatory",
    d: "M 992 239 L 992 253",
    kind: "flow",
    route: "mixed",
  },
  {
    from: "explanatory",
    to: "parallel-sampling",
    d: "M 992 282 L 992 314",
    kind: "flow",
    route: "mixed",
    label: "平行或序列双源取证",
    lx: 992,
    ly: 303,
  },
  {
    from: "mm-case",
    to: "integration",
    d: "M 992 382 L 992 416",
    kind: "flow",
    route: "mixed",
    label: "实质整合与元推论",
    lx: 992,
    ly: 404,
  },

  // Cross-lane: 3 Tracks -> Zone 03 Quality Appraisal (routed through y=508 gutter, all entering right of x=190!)
  {
    from: "qca",
    to: "trustworthiness",
    d: "M 208 484 C 208 510, 208 548, 160 558",
    kind: "bridge",
    route: "qualitative",
    label: "可信赖性审查",
    lx: 208,
    ly: 511,
  },
  {
    from: "effect-size",
    to: "internal-validity",
    d: "M 600 484 C 600 510, 422 504, 422 556",
    kind: "bridge",
    route: "quantitative",
    label: "效度与推广边界",
    lx: 512,
    ly: 511,
  },
  {
    from: "metainferences",
    to: "triangulation",
    d: "M 950 484 C 950 510, 266 504, 266 556",
    kind: "bridge",
    route: "mixed",
    label: "交叉三角验证",
    lx: 716,
    ly: 511,
  },

  // Zone 03 internal convergence -> Credible Conclusion Hub
  { from: "reliability", to: "conclusion", d: "M 232 620 L 317 620", kind: "flow" },
  { from: "construct-validity", to: "conclusion", d: "M 612 620 L 527 620", kind: "flow" },
  { from: "internal-validity", to: "conclusion", d: "M 422 586 L 422 601", kind: "flow" },

  // Clean feedback & ethics guardrail arrows (ZERO label collisions!)
  {
    from: "ethics",
    to: "conclusion",
    d: "M 830 572 C 804 572, 804 620, 754 620",
    kind: "feedback",
    label: "伦理约束",
    lx: 797,
    ly: 598,
  },
  {
    from: "reflexivity",
    to: "mixed",
    d: "M 1160 572 C 1188 572, 1188 510, 1188 212 C 1188 186, 1184 186, 1176 186",
    kind: "feedback",
    label: "反思与重审设计",
    lx: 1094,
    ly: 511,
  },
]

const ethicsNote = "研究伦理与研究者反思贯穿选题、设计、取证、分析与结论报告全过程。"

function panelGroups(topic) {
  const { stages } = topic
  return [
    { key: "topic", title: stages[0].title, item: stages[0] },
    { key: "review", title: stages[1].title, item: stages[1] },
    { key: "question", title: stages[2].title, item: stages[2] },
    { key: "sample", title: stages[3].title, item: stages[3] },
    { key: "design", title: stages[4].title, item: stages[4] },
    { key: "collection", title: stages[5].title, item: stages[5] },
    { key: "analysis", title: stages[6].title, item: stages[6] },
    { key: "quality", title: stages[7].title, item: stages[7] },
    { key: "ethics", title: "研究伦理与研究者反思", item: { ...topic.ethics, note: ethicsNote } },
  ]
}

function resolveNodes(hrefFor, find) {
  return spineNodes.map((node) => {
    const page = find(node.title)
    return {
      ...node,
      href: page ? hrefFor(page) : `#methods-detail-${node.owner}`,
      hasEntry: Boolean(page),
    }
  })
}

function renderSvgChart(nodes) {
  const renderNode = (node) => {
    const isHub = node.kind === "hub"
    const isCheck = node.kind === "check"
    const hBox = isHub ? 34 : 26
    const shape = h(
      "g",
      {
        class: `ev-mm-node${isCheck ? " is-counter" : ""}${isHub ? " is-hub-rect" : ""}`,
        "data-intl-node": node.key,
        "data-map-route": node.route,
        "data-map-owner": node.owner,
        "data-map-label": node.label,
        "data-map-badge": node.badge,
        "data-map-desc": node.desc,
        "data-map-has-entry": String(node.hasEntry),
      },
      h("rect", {
        x: node.x - node.w / 2,
        y: node.y - hBox / 2,
        width: node.w,
        height: hBox,
        rx: isHub ? 17 : 7,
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
        isCheck ? `⇄ ${node.label}` : node.label,
      ),
    )
    return h(
      "a",
      {
        href: node.href,
        class: "ev-mm-link method-map-link",
        "data-router-ignore": "",
        "data-no-popover": "true",
        "data-map-detail": node.href.startsWith("#") ? node.owner : undefined,
        "aria-label": `${node.label}（${node.badge}）`,
      },
      h("title", null, `${node.label} · ${node.badge} — ${node.desc}`),
      shape,
    )
  }

  const markerEndFor = (kind) =>
    kind === "feedback" || kind === "feedback-both"
      ? "url(#method-map-loop-arrow)"
      : "url(#method-map-arrow)"
  const markerStartFor = (kind) =>
    kind === "feedback-both" ? "url(#method-map-loop-arrow)" : undefined

  const laneLink = (key, title, x, y, w) =>
    h(
      "a",
      {
        class: "method-map-group-link",
        href: `#methods-detail-${key}`,
        "data-router-ignore": "",
        "data-no-popover": "true",
        "data-map-detail": key,
        "aria-label": `查看${title}的阶段说明与延伸阅读`,
      },
      h("rect", { x: x + 4, y: y + 2, width: w - 8, height: 24, rx: 6 }),
      h("text", { x: x + 14, y: y + 18, class: "ev-pipe-lane-title" }, `${title}  ↘`),
    )

  return h(
    "svg",
    {
      class: "ev-mindmap-svg ev-intl-svg method-map-svg",
      viewBox: "0 0 1200 660",
      role: "group",
      "aria-label": "从选题到可信结论的研究过程全景交互图，所有节点可悬停查看逻辑并点击打开条目",
    },
    h(
      "defs",
      null,
      h(
        "linearGradient",
        { id: "method-map-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
        h("stop", { offset: "0%", "stop-color": "#b45335" }),
        h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
      ),
      h(
        "marker",
        {
          id: "method-map-arrow",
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
          id: "method-map-loop-arrow",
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

    // 4 Conceptual Swimlanes + 3 Vertical Track Sub-columns
    h(
      "g",
      { class: "ev-pipe-lanes" },
      // Zone 01: Framing & Conceptualization
      h("rect", { x: 14, y: 12, width: 1172, height: 124, rx: 10, class: "ev-pipe-lane" }),
      // Zone 02: Three Parallel Vertical Research Tracks
      h("rect", { x: 14, y: 160, width: 1172, height: 338, rx: 10, class: "ev-pipe-lane" }),
      // 3 Track Sub-columns inside Zone 02
      ...routes.map((r) =>
        h(
          "g",
          { "data-map-route": r.key },
          h("rect", {
            x: r.x - 184,
            y: 188,
            width: 368,
            height: 300,
            rx: 9,
            class: "ev-intl-sublane",
          }),
          h(
            "text",
            { x: r.x, y: 200, "text-anchor": "middle", class: "ev-intl-sublane-title" },
            r.subtitle,
          ),
        ),
      ),
      // Zone 03: Quality Appraisal & Credible Conclusion
      h("rect", { x: 14, y: 524, width: 774, height: 126, rx: 10, class: "ev-pipe-lane" }),
      // Zone 04: Ethics & Reflexivity Guardrails
      h("rect", { x: 806, y: 524, width: 380, height: 126, rx: 10, class: "ev-pipe-lane" }),
    ),

    // Clickable Zone Titles (open bottom reading drawer for that stage)
    laneLink("question", "01 · 选题、文献奠基与研究问题", 14, 12, 260),
    laneLink("design", "02 · 三大研究路径", 14, 160, 156),
    laneLink("quality", "03 · 质量审查与可信结论", 14, 524, 178),
    laneLink("ethics", "04 · 研究伦理与研究者反思（全程护栏）", 806, 524, 340),

    // Directed, Bridge & Feedback Edges
    h(
      "g",
      { class: "ev-mm-edges ev-intl-edges", fill: "none" },
      spineEdges.map((edge) =>
        h("path", {
          d: edge.d,
          class: [
            edge.kind === "feedback" || edge.kind === "feedback-both" ? "is-counter" : "",
            edge.kind === "bridge" ? "is-bridge" : "",
          ]
            .filter(Boolean)
            .join(" "),
          "data-from": edge.from,
          "data-to": edge.to,
          "data-map-route": edge.route,
          "marker-start": markerStartFor(edge.kind),
          "marker-end": markerEndFor(edge.kind),
        }),
      ),
    ),

    // Edge Labels (rendered above edges with warm halo stroke; strictly positioned in open space)
    h(
      "g",
      { class: "ev-intl-edge-labels" },
      spineEdges
        .filter((edge) => edge.label)
        .map((edge) =>
          h(
            "text",
            {
              x: edge.lx,
              y: edge.ly,
              "text-anchor": "middle",
              class: `ev-edge-label${edge.kind === "feedback" || edge.kind === "feedback-both" ? " is-counter" : ""}`,
              "data-from": edge.from,
              "data-to": edge.to,
              "data-map-route": edge.route,
            },
            edge.label,
          ),
        ),
    ),

    // All 40 Interactive Nodes
    nodes.map(renderNode),
  )
}

function renderMobileLayout(nodes) {
  const sections = [
    { key: "question", title: "01 · 选题、文献与研究问题", filter: (n) => !n.route && n.y < 140 },
    { key: "design", title: "02A · 质性路径（设计 → 抽样取证 → 分析）", route: "qualitative", filter: (n) => n.route === "qualitative" && n.y < 510 },
    { key: "design", title: "02B · 量化路径（操作化 → 抽样施测 → 统计）", route: "quantitative", filter: (n) => n.route === "quantitative" && n.y < 510 },
    { key: "design", title: "02C · 混合路径（设计 → 双源取证 → 整合）", route: "mixed", filter: (n) => n.route === "mixed" && n.y < 510 },
    { key: "quality", title: "03 · 质量审查与可信结论", filter: (n) => n.owner === "quality" },
    { key: "ethics", title: "04 · 研究伦理与研究者反思", filter: (n) => n.owner === "ethics" },
  ]
  return h(
    "div",
    { class: "method-map-mobile" },
    h(
      "nav",
      { class: "method-map-mobile-loops", "aria-label": "迭代与复核关系" },
      h("a", { href: "#methods-detail-collection", "data-map-detail": "collection" }, "质性取证 ↔ 编码迭代"),
      h("a", { href: "#methods-detail-quality", "data-map-detail": "quality" }, "质量审查 → 可信结论"),
      h("a", { href: "#methods-detail-ethics", "data-map-detail": "ethics" }, "伦理与反思 ↪ 重审设计"),
    ),
    sections.map((sec) =>
      h(
        "section",
        { class: "method-map-mobile-group", "data-map-route": sec.route },
        h(
          "a",
          {
            href: `#methods-detail-${sec.key}`,
            class: "method-map-mobile-title",
            "data-map-detail": sec.key,
            "data-router-ignore": "",
          },
          `${sec.title} ↘`,
        ),
        h(
          "div",
          { class: "method-map-mobile-nodes", "data-map-route": sec.route },
          nodes.filter(sec.filter).map((node) =>
            h(
              "a",
              {
                href: node.href,
                "data-router-ignore": "",
                "data-map-detail": node.href.startsWith("#") ? node.owner : undefined,
                "data-intl-node": node.key,
                "data-map-route": node.route,
                class: node.kind ? `is-${node.kind}` : undefined,
              },
              node.label,
              h("span", { "aria-hidden": "true" }, node.href.startsWith("#") ? "↓" : "↗"),
            ),
          ),
        ),
      ),
    ),
  )
}

export function renderMethodsPanorama(topic, hrefFor, find, renderReading = () => null) {
  const nodes = resolveNodes(hrefFor, find)
  const groups = panelGroups(topic)

  return h(
    "div",
    { class: "ev-intl-stage method-map", "data-method-map": "" },
    h(
      "div",
      { class: "ev-intl-toolbar" },
      h(
        "div",
        { class: "ev-intl-filters", role: "group", "aria-label": "突出显示研究路径" },
        [
          { key: "all", label: "全景视图" },
          ...routes.map(({ key, label }) => ({ key, label })),
        ].map(({ key, label }) =>
          h(
            "button",
            {
              type: "button",
              class: "ev-intl-filter",
              "data-method-path": key,
              "aria-pressed": String(key === "all"),
            },
            label,
          ),
        ),
        h(
          "button",
          {
            type: "button",
            class: "ev-intl-filter",
            "data-method-feedback": "",
            "aria-pressed": "false",
          },
          "迭代与复核",
        ),
      ),
      h(
        "div",
        { class: "ev-intl-legend" },
        h("span", { class: "ev-intl-swatch is-hub" }, "核心枢纽"),
        h("span", { class: "ev-intl-swatch is-counter" }, "⇄ 质量审查与伦理护栏"),
      ),
    ),
    h("div", { class: "ev-intl-scroll method-map-desktop" }, renderSvgChart(nodes)),
    renderMobileLayout(nodes),
    h(
      "div",
      { class: "ev-intl-inspector", "data-map-inspector": "true", "aria-live": "polite" },
      h("span", { class: "ev-intl-inspector-badge", "data-map-inspector-label": "" }, "全景导览"),
      h(
        "p",
        { "data-map-inspector-note": "" },
        "悬停任意节点高亮上下游逻辑与方法定位，点击直接打开对应条目；切换上方标签可聚焦质性、量化、混合路径或迭代复核机制。",
      ),
    ),
    h(
      "details",
      { class: "method-map-drawer-wrap", "data-map-drawer-wrap": "" },
      h(
        "summary",
        { class: "method-map-drawer-toggle" },
        h("span", null, "阶段延伸阅读与随机抽卡"),
        h("small", null, "点击上方分区标题（↘）或展开此处查看各阶段推荐条目"),
      ),
      h(
        "div",
        { class: "method-map-drawer", "data-map-drawer": "" },
        groups.map(({ key, title, item }) =>
          h(
            "section",
            {
              id: `methods-detail-${key}`,
              "data-map-panel": key,
              tabIndex: -1,
              hidden: key !== "question",
            },
            h(
              "div",
              { class: "method-map-detail-head" },
              h("h3", null, title),
              h("a", { href: "#methods-panorama", "data-router-ignore": "" }, "返回图首 ↑"),
            ),
            h("p", null, item.note),
            item.branches
              ? h(
                  "div",
                  { class: "method-map-detail-branches" },
                  item.branches.map((branch) =>
                    h(
                      "section",
                      null,
                      h("h4", null, branch.label),
                      h("p", null, branch.note),
                      renderReading(branch, branch.label),
                    ),
                  ),
                )
              : renderReading(item, title),
          ),
        ),
      ),
    ),
  )
}

export const methodsPanoramaScript = `
function bindMethodsPanorama() {
  const map = document.querySelector('[data-method-map]')
  if (!map || map.dataset.bound) return
  map.dataset.bound = 'true'
  const nodes = [...map.querySelectorAll('.method-map-svg [data-intl-node]')]
  const edges = [...map.querySelectorAll('.ev-intl-edges path')]
  const edgeLabels = [...map.querySelectorAll('.ev-intl-edge-labels text')]
  const routeItems = [...map.querySelectorAll('[data-map-route]')]
  const panels = [...map.querySelectorAll('[data-map-panel]')]
  const drawerWrap = map.querySelector('[data-map-drawer-wrap]')
  const controls = [...map.querySelectorAll('[data-method-path]')]
  const feedback = map.querySelector('[data-method-feedback]')
  const label = map.querySelector('[data-map-inspector-label]')
  const note = map.querySelector('[data-map-inspector-note]')
  const initial = [label?.textContent ?? '全景导览', note?.textContent ?? '']
  let view = 'all'
  let showFeedback = false
  let active = null

  const draw = () => {
    const key = active?.dataset.intlNode
    const related = new Set(key ? [key] : [])
    edges.forEach((edge) => {
      const { from, to } = edge.dataset
      const connected = !!key && (from === key || to === key)
      edge.classList.toggle('is-connected', connected)
      if (connected) { related.add(from); related.add(to) }
    })
    edgeLabels.forEach((t) => {
      t.classList.toggle('is-connected', !!key && (t.dataset.from === key || t.dataset.to === key))
    })
    nodes.forEach((node) => node.classList.toggle('is-connected', related.has(node.dataset.intlNode)))
    routeItems.forEach((item) => item.classList.toggle('is-dimmed',
      view !== 'all' && item.dataset.mapRoute && item.dataset.mapRoute !== view))
    if (key) map.dataset.hoverActive = 'true'
    else delete map.dataset.hoverActive
    if (showFeedback) map.dataset.feedbackActive = 'true'
    else delete map.dataset.feedbackActive

    if (key && label && note) {
      label.textContent = active.dataset.mapLabel + ' · ' + active.dataset.mapBadge
      note.textContent = active.dataset.mapDesc + (active.dataset.mapHasEntry === 'true' ? '（点击打开条目 ↗）' : '')
    } else if (label && note) {
      label.textContent = showFeedback ? '迭代与复核机制' : initial[0]
      note.textContent = showFeedback
        ? '青灰色连线突出展示质性取证与编码的往返迭代、质量准则对结论的审查，以及伦理与反思对设计的全程回溯。'
        : initial[1]
    }
  }

  const nodeFor = (target) => target?.closest?.('[data-intl-node]')
    ?? target?.closest?.('.method-map-link')?.querySelector('[data-intl-node]')
  const preview = (target) => {
    const node = nodeFor(target)
    if (node === active) return
    active = node
    draw()
  }
  const selectPanel = (key, focus = false) => {
    const panel = panels.find((item) => item.dataset.mapPanel === key)
    if (!panel) return
    if (drawerWrap) drawerWrap.open = true
    panels.forEach((item) => { item.hidden = item !== panel })
    if (focus) {
      const hash = '#' + panel.id
      if (location.hash !== hash) history.pushState(null, '', hash)
      panel.focus({ preventScroll: true })
      panel.scrollIntoView({ block: 'nearest' })
    }
  }
  const fromHash = () => {
    if (location.hash.startsWith('#methods-detail-')) selectPanel(location.hash.slice(16))
  }
  map.addEventListener('click', (event) => {
    const link = event.target.closest('[data-map-detail]')
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    selectPanel(link.dataset.mapDetail, true)
  })
  controls.forEach((button) => button.addEventListener('click', () => {
    view = button.dataset.methodPath
    controls.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
    draw()
  }))
  feedback?.addEventListener('click', () => {
    showFeedback = !showFeedback
    feedback.setAttribute('aria-pressed', String(showFeedback))
    draw()
  })
  map.addEventListener('pointerover', (event) => preview(event.target))
  map.addEventListener('pointerleave', () => preview(document.activeElement))
  map.addEventListener('focusin', (event) => preview(event.target))
  map.addEventListener('focusout', (event) => {
    if (!map.contains(event.relatedTarget)) preview(null)
  })
  fromHash()
  window.addEventListener('hashchange', fromHash)
  window.addCleanup?.(() => window.removeEventListener('hashchange', fromHash))
}
document.addEventListener('nav', bindMethodsPanorama)
bindMethodsPanorama()
`

export const methodsPanoramaCss = `
.knowledge-methods-page .method-map {
  --ev-card-bg: #f1e9db;
  --ev-border: #dfd0bc;
  --ev-hairline: #dacab5;
  --ev-accent: #8f371d;
  --ev-ink: #22180f;
  --ev-muted: #655340;
  --ev-body: #3f3428;
  min-width: 0;
}
body[data-slug^="explore/"] .method-map .ev-mm-hub-pill { fill: url(#method-map-hub) !important; }
body[data-slug^="explore/"] .method-map .ev-intl-sublane-title { font-size: 9.5px !important; }
.method-map-group-link rect { fill: transparent; }
.method-map-group-link:hover rect, .method-map-group-link:focus-visible rect { fill: #a3472b14; }
.method-map-group-link:hover text, .method-map-group-link:focus-visible text { text-decoration: underline; }
.method-map .is-dimmed { opacity: .20 !important; }
.method-map[data-feedback-active="true"] .ev-intl-edges path:not(.is-counter),
.method-map[data-feedback-active="true"] .ev-intl-edge-labels text:not(.is-counter) { opacity: .20 !important; }
.method-map[data-feedback-active="true"] .ev-intl-edges path.is-counter { opacity: 1 !important; stroke-width: 2.3 !important; }
.method-map-drawer-wrap {
  border-top: 1px solid var(--ev-hairline);
  padding-top: 6px;
}
.method-map-drawer-toggle {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 2px;
  cursor: pointer;
  list-style: none;
  font-size: 12px;
  font-weight: 700;
  color: var(--ev-accent);
}
.method-map-drawer-toggle::-webkit-details-marker { display: none; }
.method-map-drawer-toggle small { font-weight: 500; font-size: 11px; color: var(--ev-muted); }
.method-map-drawer {
  padding: .65rem .8rem .3rem;
  color: var(--ev-body);
  --methods-signal: #8f371d;
  --methods-panel-muted: #655340;
}
.method-map [data-map-panel] { scroll-margin-top: 5rem; }
.method-map [data-map-panel][hidden] { display: none !important; }
.method-map-detail-head { display: flex; justify-content: space-between; flex-wrap: wrap; align-items: center; gap: .5rem; }
.method-map .method-map-drawer :is(h3, h4, p) { color: #31241d; margin: .25rem 0; }
.method-map .method-map-drawer h3 { font-size: 1.05rem; }
.method-map .method-map-drawer p { font-size: .85rem; line-height: 1.6; }
.method-map .method-map-drawer a { color: #8f371d; }
.method-map-detail-head > a, .method-map-mobile-title, .method-map-mobile-loops > a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: .8rem;
  font-weight: 700;
}
.method-map-detail-branches { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .65rem; margin-top: .55rem; }
.method-map-detail-branches > section { border-inline-start: 1px solid var(--ev-hairline); padding-inline-start: .65rem; }
.method-map-mobile .method-map-mobile-title { color: #8f371d; }
.method-map-mobile-loops { display: none; flex-wrap: wrap; gap: .35rem .8rem; }
.method-map[data-feedback-active="true"] .method-map-mobile-loops { display: flex; }
.method-map-mobile-loops > a { color: #305663; }
.method-map-link { cursor: pointer; }
.method-map-link:focus-visible rect { stroke: #2b586b !important; stroke-width: 2.6 !important; }
.method-map .ev-intl-filter:focus-visible, .method-map a:focus-visible { outline: 2px solid #2b586b; outline-offset: 3px; }
.method-map-mobile { display: none; }
.knowledge-methods-page .method-map-entry {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--methods-signal);
  font-size: .9rem;
  font-weight: 700;
}
.knowledge-methods-page :is(#methods-panorama, [data-method-stage], [data-method-design]) { scroll-margin-top: 6rem; }
:root[saved-theme="dark"] .knowledge-methods-page :is(.knowledge-methods-hero-copy, .knowledge-methods-roadmap-head) {
  --methods-ink-deep: var(--dark);
  --methods-muted-deep: var(--darkgray);
}
:root[saved-theme="dark"] .knowledge-methods-page .method-map-entry { --methods-signal: #e5a46c; }
@media (max-width: 760px) {
  body[data-slug^="explore/"] .method-map .method-map-desktop { display: none !important; }
  .method-map-mobile { display: grid; gap: .6rem; }
  .method-map-detail-branches { grid-template-columns: 1fr; }
  .method-map-mobile-group {
    padding: .55rem;
    background: #f8f3e9;
    border: 1px solid #dfd0bc;
    border-radius: .6rem;
  }
  .method-map-mobile-nodes { display: flex; flex-wrap: wrap; gap: .35rem; }
  .method-map-mobile-nodes > [data-intl-node] {
    display: inline-flex;
    align-items: center;
    gap: .3rem;
    min-height: 40px;
    padding: .3rem .55rem;
    border: 1px solid #cbb79d;
    border-radius: .4rem;
    background: #fffdf8;
    color: #22180f;
    font-size: .8rem;
    font-weight: 650;
    text-decoration: none;
  }
  .method-map-mobile-nodes > .is-hub { background: #8f371d; border-color: #8f371d; color: #fffdf8; }
  .method-map-mobile-nodes > .is-check { background: #e5ecef; border-color: #92aab5; color: #1f3c47; }
  body[data-slug^="explore/"] .method-map .ev-intl-filter { min-height: 40px !important; }
  body[data-slug^="explore/"] .method-map .ev-intl-inspector { flex-wrap: wrap !important; }
}
@media (max-width: 360px) {
  body[data-slug="explore/methods"] .ed-nav-inner { flex-wrap: wrap; }
  body[data-slug="explore/methods"] .ed-nav-actions { margin-left: auto; }
}
@media (prefers-reduced-motion: reduce) {
  body[data-slug^="explore/"] .method-map * { transition: none !important; }
}
`
