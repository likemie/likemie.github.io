import { h } from "preact"

// ---------------------------------------------------------------------------
// Higher-Order Thinking & Assessment Topic Page (/explore/higher-order-assessment)
// Aligned with the Flour & Terracotta editorial design of /explore/evidence,
// /explore/methods, and /explore/comparative-education.
// ---------------------------------------------------------------------------

const sections = [
  ["panorama", "构念与测评全景", "Panorama"],
  ["frameworks", "素养框架", "Frameworks"],
  ["teaching", "教学与证据", "Pedagogy"],
  ["tools", "测评工具库", "Instruments"],
  ["discover", "随机发现", "Discover"],
]

const hoaLayers = [
  ["all", "全景视图", "完整呈现高阶能力理论根基、素养框架、核心构念与测评张力"],
  ["theory", "理论与框架", "布鲁姆/SOLO 分类学、认识论模型与 21 世纪前沿素养框架"],
  ["constructs", "核心能力群", "批判性思维、创造力、元认知与问题解决四大高阶构念"],
  ["assessment", "测评与效度", "情境测验、共识评估、量规、真实性评价与测量效度"],
  ["tensions", "测评张力", "评价反拨效应、学习代理指标、教学敏感性与信效度边界"],
]

// 35 verified vault entries in viewBox="0 0 1200 634"
const hoaNodes = [
  // Zone 01: Taxonomies & Epistemic Foundations (x: 14..588, y: 12..210)
  {
    key: "hots",
    title: "Higher-Order Thinking Skills",
    label: "高阶思维技能",
    x: 148,
    y: 72,
    w: 168,
    kind: "hub",
    layers: ["all", "theory", "constructs"],
    badge: "核心总构念",
    desc: "超越机械记忆与套用，指向分析、评价、创造、迁移与复杂问题解决的高阶认知能力群。",
  },
  {
    key: "bloom",
    title: "Bloom's Taxonomy",
    label: "布鲁姆分类学",
    x: 438,
    y: 72,
    w: 150,
    kind: "node",
    layers: ["all", "theory"],
    badge: "经典认知层级",
    desc: "将认知目标划分为记忆、理解、应用、分析、评价与创造六层，长期作为课程与命题蓝图基准。",
  },
  {
    key: "solo",
    title: "SOLO Taxonomy",
    label: "SOLO 分类理论",
    x: 112,
    y: 132,
    w: 138,
    kind: "node",
    layers: ["all", "theory", "assessment"],
    badge: "学习结果结构",
    desc: "从前结构、单点/多点结构到关联与抽象拓展，直接依据学生作答的复杂度评定思维水平。",
  },
  {
    key: "delphi",
    title: "APA Delphi Consensus on Critical Thinking",
    label: "APA 德尔菲共识",
    x: 300,
    y: 132,
    w: 152,
    kind: "node",
    layers: ["all", "theory", "constructs"],
    badge: "批判性思维界定",
    desc: "Facione 主持形成的跨学科专家共识，将批判性思维拆分为六项认知技能与对应思维倾向。",
  },
  {
    key: "four-p",
    title: "Four P Model of Creativity",
    label: "创造力 4P 模型",
    x: 492,
    y: 132,
    w: 148,
    kind: "node",
    layers: ["all", "theory", "constructs"],
    badge: "创造力框架",
    desc: "从人（Person）、过程（Process）、产品（Product）与环境压力（Press）四维定位创造力研究与测评切口。",
  },
  {
    key: "air",
    title: "AIR Model of Epistemic Cognition",
    label: "认识论认知 AIR 模型",
    x: 178,
    y: 184,
    w: 176,
    kind: "node",
    layers: ["all", "theory"],
    badge: "认识论基础 · Chinn",
    desc: "从认识目的（Aims）、认识理想（Ideals）与可靠过程（Reliable processes）剖析高阶推理的认识论前提。",
  },
  {
    key: "toulmin",
    title: "Toulmin's Argumentation Model",
    label: "图尔敏论证模型",
    x: 432,
    y: 184,
    w: 160,
    kind: "node",
    layers: ["all", "theory", "constructs"],
    badge: "论证结构分析",
    desc: "以主张、证据、理据、支撑、限定词与反驳六要素解剖非形式论证，是课堂论证评价的核心支架。",
  },

  // Zone 02: 21st-Century & Frontier Literacies (x: 612..1186, y: 12..210)
  {
    key: "skills-21",
    title: "21st Century Skills and Competencies Discourse",
    label: "21 世纪素养话语",
    x: 758,
    y: 72,
    w: 192,
    kind: "hub",
    layers: ["all", "theory"],
    badge: "全球政策话语",
    desc: "串联 P21、WEF 与 OECD 学习罗盘 2030 的跨国素养话语，推动高阶能力进入各国课程改革中心。",
  },
  {
    key: "eqf",
    title: "European Qualifications Framework",
    label: "欧洲资格框架 EQF",
    x: 1054,
    y: 72,
    w: 168,
    kind: "node",
    layers: ["all", "theory"],
    badge: "区域资格基准",
    desc: "以知识、技能与自主责任三维构建八级资格参照，6–8 级明确指向批判分析与前沿创新能力。",
  },
  {
    key: "pisa-ct",
    title: "PISA Creative Thinking",
    label: "PISA 创造性思维",
    x: 724,
    y: 132,
    w: 154,
    kind: "node",
    layers: ["all", "theory", "assessment"],
    badge: "跨国大规模测评",
    desc: "OECD 推出的跨国创造性思维测评，在文字表达、视觉表达与社会/科学问题解决情境中评定创意生成与改进。",
  },
  {
    key: "pisa-gc",
    title: "PISA Global Competence",
    label: "PISA 全球胜任力",
    x: 908,
    y: 132,
    w: 154,
    kind: "node",
    layers: ["all", "theory", "assessment"],
    badge: "跨国测评维度",
    desc: "考察学生在多元文化与全球议题中审视视角、跨文化沟通与负责任行动的复合素养。",
  },
  {
    key: "sel",
    title: "Social-Emotional Learning",
    label: "社会情感学习 SEL",
    x: 1090,
    y: 132,
    w: 150,
    kind: "node",
    layers: ["all", "theory", "constructs"],
    badge: "非认知与社会素养",
    desc: "聚焦情绪调节、共情、关系技能与负责任决策，与高阶认知能力共同支撑复杂协作任务。",
  },
  {
    key: "sci-lit",
    title: "Scientific Literacy",
    label: "科学素养",
    x: 706,
    y: 184,
    w: 124,
    kind: "node",
    layers: ["all", "theory"],
    badge: "交叉素养",
    desc: "在真实社会科学议题中评估证据可靠性、解释数据并审慎应对不确定性的核心素养。",
  },
  {
    key: "data-lit",
    title: "Data Literacy",
    label: "数据素养",
    x: 866,
    y: 184,
    w: 124,
    kind: "node",
    layers: ["all", "theory"],
    badge: "交叉素养",
    desc: "理解概率、风险、抽样偏差与可视化呈现，避免被表面精确的数据叙事误导。",
  },
  {
    key: "ai-lit",
    title: "AI Literacy",
    label: "人工智能素养",
    x: 1054,
    y: 184,
    w: 168,
    kind: "node",
    layers: ["all", "theory"],
    badge: "前沿素养",
    desc: "理解生成式与算法系统的能力边界、偏见风险与人机协同验证原则，重塑 AI 时代的高阶思维教学。",
  },

  // Zone 03: Core Higher-Order Constructs (x: 14..1186, y: 236..418)
  // Cluster 1: Critical Thinking (xCenter = 160)
  {
    key: "ct",
    title: "Critical Thinking",
    label: "批判性思维",
    x: 160,
    y: 294,
    w: 148,
    kind: "hub",
    layers: ["all", "constructs", "assessment"],
    badge: "4C 核心支柱",
    desc: "系统分析论证结构、权衡证据质量、识别隐含前提与偏误，并据此作出合理审慎判断。",
  },
  {
    key: "ct-disp",
    title: "Critical Thinking Disposition",
    label: "批判性思维倾向",
    x: 160,
    y: 344,
    w: 158,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "技能 vs 倾向",
    desc: "区分“能不能批判”与“愿不愿批判”：涵盖求真、开放心态、分析性与认知成熟度等稳定意愿。",
  },
  {
    key: "ct-inst",
    title: "Explicit Critical Thinking Instruction",
    label: "显性批判性思维教学",
    x: 160,
    y: 390,
    w: 158,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "教学干预证据",
    desc: "Abrami 等（2015）元分析证实，将思维原则显性化并结合课堂对话与真实情境任务，显著优于隐性浸润。",
  },

  // Cluster 2: Creativity (xCenter = 454)
  {
    key: "creativity",
    title: "Creativity",
    label: "创造力",
    x: 454,
    y: 294,
    w: 142,
    kind: "hub",
    layers: ["all", "constructs", "assessment"],
    badge: "4C 核心支柱",
    desc: "在具体任务与学科约束中产出兼具新颖性（Originality）与适切性（Effectiveness）的想法或作品。",
  },
  {
    key: "divergent",
    title: "Divergent Thinking",
    label: "发散思维",
    x: 382,
    y: 344,
    w: 112,
    kind: "node",
    layers: ["all", "constructs", "assessment"],
    badge: "创造潜能指标",
    desc: "围绕开放问题生成多维流畅、变通与独创构想的能力，是 TTCT 与 AUT 的核心测量维度。",
  },
  {
    key: "convergent",
    title: "Convergent Thinking",
    label: "聚敛思维",
    x: 526,
    y: 344,
    w: 112,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "筛选与收敛",
    desc: "在众多备选构想中依据约束条件筛选、整合与精炼出最优解，与发散思维相辅相成。",
  },
  {
    key: "crea-train",
    title: "Creativity Training",
    label: "创造力训练",
    x: 454,
    y: 390,
    w: 148,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "二阶元分析",
    desc: "Runco 等（2026）二阶元分析梳理认知策略、问题发现与探究活动对创造力表现的可塑性效应。",
  },

  // Cluster 3: Metacognition & Self-Regulation (xCenter = 746)
  {
    key: "metacog",
    title: "Metacognition",
    label: "元认知",
    x: 746,
    y: 294,
    w: 140,
    kind: "hub",
    layers: ["all", "constructs", "assessment"],
    badge: "高阶监控中枢",
    desc: "对自身认知过程的觉察、计划、监控与反思调节，是高阶思维跨情境迁移的关键杠杆。",
  },
  {
    key: "srl",
    title: "Self-Regulated Learning",
    label: "自我调节学习",
    x: 672,
    y: 344,
    w: 128,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "动机与策略协同",
    desc: "学习者主动设定目标、选择策略、监控进展并依据反馈调适认知与情绪投入的循环过程。",
  },
  {
    key: "cog-flex",
    title: "Cognitive Flexibility",
    label: "认知灵活性",
    x: 820,
    y: 344,
    w: 128,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "视角切换能力",
    desc: "在多变任务与非常规情境中打破思维定势、灵活转换表征框架与问题解决策略。",
  },
  {
    key: "eval-judge",
    title: "Evaluative Judgement",
    label: "评价性判断",
    x: 746,
    y: 390,
    w: 148,
    kind: "node",
    layers: ["all", "constructs", "assessment"],
    badge: "学习者评价能力",
    desc: "学生独立判断自身与他人作品质量高低的能力，连接形成性评价、标准内化与终身学习。",
  },

  // Cluster 4: Problem Solving & Collaboration (xCenter = 1040)
  {
    key: "prob-solv",
    title: "Problem Solving",
    label: "问题解决",
    x: 1040,
    y: 294,
    w: 144,
    kind: "hub",
    layers: ["all", "constructs", "assessment"],
    badge: "综合应用出口",
    desc: "面对无现成算法的结构不良问题，整合领域知识、推理策略与协作沟通形成可行方案。",
  },
  {
    key: "prob-find",
    title: "Problem Finding",
    label: "问题发现",
    x: 966,
    y: 344,
    w: 114,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "高阶起点",
    desc: "在模糊现实情境中敏锐识别并界定值得探究的问题，往往比套解既定问题更具创造性。",
  },
  {
    key: "comp-think",
    title: "Computational Thinking",
    label: "计算思维",
    x: 1110,
    y: 344,
    w: 124,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "结构化分解",
    desc: "通过问题分解、模式识别、抽象建模与算法设计解决复杂系统问题。",
  },
  {
    key: "coop-learn",
    title: "Cooperative Learning",
    label: "合作学习",
    x: 1040,
    y: 390,
    w: 148,
    kind: "node",
    layers: ["all", "constructs"],
    badge: "协作培养证据",
    desc: "依托结构化互赖（如拼图法 Jigsaw）与观点协商提升协作问题解决与高阶推理成效。",
  },

  // Zone 04: Assessment Paradigms, Tools & Tensions (x: 14..1186, y: 444..622)
  // Row 4A: Paradigms & Representative Tools (y = 502)
  {
    key: "hcta",
    title: "Halpern Critical Thinking Assessment",
    label: "HCTA 情境批判测评",
    x: 116,
    y: 502,
    w: 162,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "混合题型测验",
    desc: "结合开放建构作答与强制选择题，在日常真实情境中同时考察批判性思维的回忆与辨识技能。",
  },
  {
    key: "ttct",
    title: "Torrance Tests of Creative Thinking",
    label: "TTCT 托兰斯测验",
    x: 306,
    y: 502,
    w: 158,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "发散思维标杆",
    desc: "以言语与图形开放任务测量流畅性、变通性、独创性与精进性，是应用最广的创造潜能测验。",
  },
  {
    key: "cat",
    title: "Consensual Assessment Technique",
    label: "CAT 共识评估技术",
    x: 496,
    y: 502,
    w: 158,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "专家作品评定",
    desc: "由领域专家独立对真实创造性作品评分，避免将创造力还原为孤立的发散思维小测验。",
  },
  {
    key: "oecd-rubrics",
    title: "OECD Rubrics for Creativity and Critical Thinking",
    label: "OECD 思维评价量规",
    x: 688,
    y: 502,
    w: 162,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "课堂表现量规",
    desc: "以探究、想象、实作与反思四维描述课堂任务表现，支持教师在日常学科教学中开展形成性评估。",
  },
  {
    key: "authentic",
    title: "Authentic Assessment",
    label: "真实性评价",
    x: 882,
    y: 502,
    w: 158,
    kind: "hub",
    layers: ["all", "assessment", "tensions"],
    badge: "核心评价范式",
    desc: "通过复杂真实任务、表现性作品与学习档案袋收集高阶能力证据，克服纸笔选择测验的效度局限。",
  },
  {
    key: "formative",
    title: "Formative Assessment",
    label: "形成性评价",
    x: 1078,
    y: 502,
    w: 152,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "以评促学",
    desc: "在学习过程中持续收集证据并提供可操作反馈，引导师生即时调适教学策略与自我调节。",
  },

  // Row 4B: Psychometrics & Critical Tensions (y = 574)
  {
    key: "validity",
    title: "Test Validity",
    label: "测验效度",
    x: 102,
    y: 574,
    w: 126,
    kind: "node",
    layers: ["all", "assessment", "tensions"],
    badge: "测量基石",
    desc: "检验测评分数能否合理支持对目标高阶构念的推论，防止构念代表性不足或无关变异混入。",
  },
  {
    key: "irt",
    title: "Item Response Theory",
    label: "项目反应理论 IRT",
    x: 266,
    y: 574,
    w: 150,
    kind: "node",
    layers: ["all", "assessment"],
    badge: "现代心理测量",
    desc: "通过区分度、难度与能力潜变量建模实现等值比较与计算机自适应测验（CAT）。",
  },
  {
    key: "irr",
    title: "Inter-Rater Reliability",
    label: "评分者间信度",
    x: 444,
    y: 574,
    w: 146,
    kind: "node",
    layers: ["all", "assessment", "tensions"],
    badge: "开放题信度瓶颈",
    desc: "表现性任务、作文与作品评定高度依赖评分者校准，信度控制是高阶测评规模化的核心难题。",
  },
  {
    key: "feedback-lit",
    title: "Feedback Literacy",
    label: "反馈素养",
    x: 612,
    y: 574,
    w: 128,
    kind: "node",
    layers: ["all", "assessment", "constructs"],
    badge: "反馈转化为学习",
    desc: "学习者理解、评估并付诸行动利用反馈信息的能力，决定形成性评价能否真正促进高阶成长。",
  },
  {
    key: "backwash",
    title: "Assessment Backwash",
    label: "评价反拨效应",
    x: 782,
    y: 574,
    w: 150,
    kind: "counter",
    layers: ["all", "assessment", "tensions"],
    badge: "高利害风险",
    desc: "高利害考试会反向塑造课堂教学：若测评窄化为标准化套路，教学便会偏离真实高阶思维培养。",
  },
  {
    key: "proxies",
    title: "Proxies for Learning",
    label: "学习代理指标",
    x: 952,
    y: 574,
    w: 144,
    kind: "counter",
    layers: ["all", "assessment", "tensions"],
    badge: "测量还原风险",
    desc: "警示将难以直接观测的高阶素养简化为易测分数代理指标，导致“追逐指标而非学习本身”。",
  },
  {
    key: "inst-sens",
    title: "Instructional Sensitivity",
    label: "教学敏感性",
    x: 1110,
    y: 574,
    w: 132,
    kind: "counter",
    layers: ["all", "assessment", "tensions"],
    badge: "测评诊断局限",
    desc: "远端通用高阶测验往往对短期课堂教学改进不敏感，需区分近端课堂表现任务与远端迁移测验。",
  },
]

const hoaEdges = [
  // Zone 01 internal
  {
    from: "hots",
    to: "bloom",
    d: "M 232 72 L 361 72",
    kind: "flow",
    layers: ["all", "theory"],
    label: "认知层级",
    lx: 296,
    ly: 63,
  },
  { from: "hots", to: "solo", d: "M 122 89 L 114 117", kind: "flow", layers: ["all", "theory", "assessment"] },
  { from: "hots", to: "delphi", d: "M 206 89 L 274 117", kind: "flow", layers: ["all", "theory", "constructs"] },
  { from: "bloom", to: "four-p", d: "M 462 86 L 484 117", kind: "flow", layers: ["all", "theory", "constructs"] },
  { from: "air", to: "delphi", d: "M 224 170 L 276 147", kind: "flow", layers: ["all", "theory"] },
  { from: "toulmin", to: "delphi", d: "M 390 170 L 336 147", kind: "flow", layers: ["all", "theory", "constructs"] },

  // Zone 02 internal
  {
    from: "skills-21",
    to: "eqf",
    d: "M 854 72 L 968 72",
    kind: "flow",
    layers: ["all", "theory"],
    label: "资格对标",
    lx: 911,
    ly: 63,
  },
  { from: "skills-21", to: "pisa-ct", d: "M 744 89 L 730 117", kind: "flow", layers: ["all", "theory", "assessment"] },
  { from: "skills-21", to: "pisa-gc", d: "M 812 89 L 882 117", kind: "flow", layers: ["all", "theory", "assessment"] },
  { from: "eqf", to: "sel", d: "M 1068 86 L 1084 117", kind: "flow", layers: ["all", "theory", "constructs"] },
  { from: "pisa-ct", to: "sci-lit", d: "M 716 146 L 710 169", kind: "flow", layers: ["all", "theory"] },
  { from: "pisa-gc", to: "data-lit", d: "M 890 146 L 874 169", kind: "flow", layers: ["all", "theory"] },
  { from: "sel", to: "ai-lit", d: "M 1076 146 L 1062 169", kind: "flow", layers: ["all", "theory"] },

  // Cross-lane: Zone 01/02 -> Zone 03 (routed cleanly right of Zone 03 title x=26..290!)
  {
    from: "delphi",
    to: "ct",
    d: "M 300 146 C 300 226, 206 226, 180 275",
    kind: "bridge",
    layers: ["all", "theory", "constructs"],
    label: "界定构念",
    lx: 298,
    ly: 225,
  },
  {
    from: "four-p",
    to: "creativity",
    d: "M 492 146 C 492 224, 454 224, 454 275",
    kind: "bridge",
    layers: ["all", "theory", "constructs"],
    label: "四维切口",
    lx: 486,
    ly: 225,
  },
  {
    from: "pisa-ct",
    to: "metacog",
    d: "M 746 146 L 746 275",
    kind: "bridge",
    layers: ["all", "theory", "constructs"],
    label: "素养落地",
    lx: 746,
    ly: 225,
  },
  {
    from: "ai-lit",
    to: "prob-solv",
    d: "M 1054 198 L 1044 275",
    kind: "bridge",
    layers: ["all", "theory", "constructs"],
    label: "人机协同",
    lx: 1050,
    ly: 225,
  },

  // Zone 03 internal vertical chains
  { from: "ct", to: "ct-disp", d: "M 160 311 L 160 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "ct-disp", to: "ct-inst", d: "M 160 357 L 160 375", kind: "flow", layers: ["all", "constructs"] },
  { from: "creativity", to: "divergent", d: "M 424 311 L 396 329", kind: "flow", layers: ["all", "constructs", "assessment"] },
  { from: "creativity", to: "convergent", d: "M 484 311 L 512 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "divergent", to: "crea-train", d: "M 404 357 L 434 375", kind: "flow", layers: ["all", "constructs"] },
  { from: "convergent", to: "crea-train", d: "M 504 357 L 474 375", kind: "flow", layers: ["all", "constructs"] },
  { from: "metacog", to: "srl", d: "M 716 311 L 688 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "metacog", to: "cog-flex", d: "M 776 311 L 804 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "srl", to: "eval-judge", d: "M 696 357 L 726 375", kind: "flow", layers: ["all", "constructs", "assessment"] },
  { from: "cog-flex", to: "eval-judge", d: "M 796 357 L 766 375", kind: "flow", layers: ["all", "constructs"] },
  { from: "prob-solv", to: "prob-find", d: "M 1010 311 L 982 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "prob-solv", to: "comp-think", d: "M 1070 311 L 1094 329", kind: "flow", layers: ["all", "constructs"] },
  { from: "prob-find", to: "coop-learn", d: "M 988 357 L 1018 375", kind: "flow", layers: ["all", "constructs"] },
  { from: "comp-think", to: "coop-learn", d: "M 1090 357 L 1060 375", kind: "flow", layers: ["all", "constructs"] },

  // Cross-lane: Zone 03 -> Zone 04 (routed right of Zone 04 title x=26..245!)
  {
    from: "ct-inst",
    to: "hcta",
    d: "M 239 390 C 266 432, 116 462, 116 487",
    kind: "bridge",
    layers: ["all", "constructs", "assessment"],
    label: "思维取证",
    lx: 266,
    ly: 433,
  },
  {
    from: "crea-train",
    to: "cat",
    d: "M 454 403 C 454 446, 496 446, 496 487",
    kind: "bridge",
    layers: ["all", "constructs", "assessment"],
    label: "潜能与作品",
    lx: 476,
    ly: 433,
  },
  {
    from: "eval-judge",
    to: "oecd-rubrics",
    d: "M 746 403 C 746 446, 688 446, 688 487",
    kind: "bridge",
    layers: ["all", "constructs", "assessment"],
    label: "标准内化",
    lx: 718,
    ly: 433,
  },
  {
    from: "coop-learn",
    to: "authentic",
    d: "M 1040 403 C 1040 446, 882 446, 882 483",
    kind: "bridge",
    layers: ["all", "constructs", "assessment"],
    label: "真实任务",
    lx: 966,
    ly: 433,
  },

  // Zone 04 internal (Tools -> Psychometrics & Counter Tensions)
  { from: "hcta", to: "validity", d: "M 110 515 L 104 559", kind: "flow", layers: ["all", "assessment", "tensions"] },
  { from: "ttct", to: "irt", d: "M 290 515 L 272 559", kind: "flow", layers: ["all", "assessment"] },
  { from: "cat", to: "irr", d: "M 476 515 L 452 559", kind: "flow", layers: ["all", "assessment", "tensions"] },
  { from: "oecd-rubrics", to: "feedback-lit", d: "M 656 515 L 624 559", kind: "flow", layers: ["all", "assessment"] },
  { from: "authentic", to: "formative", d: "M 961 502 L 1000 502", kind: "flow", layers: ["all", "assessment"] },
  { from: "backwash", to: "authentic", d: "M 808 561 L 856 520", kind: "counter", layers: ["all", "assessment", "tensions"] },
  { from: "proxies", to: "authentic", d: "M 936 561 L 906 520", kind: "counter", layers: ["all", "assessment", "tensions"] },
  { from: "inst-sens", to: "formative", d: "M 1096 561 L 1084 517", kind: "counter", layers: ["all", "assessment", "tensions"] },
]

const frameworks = [
  {
    title: "P21 框架",
    date: "2009 · US",
    skills: ["基础学科核心", "4C 学习与创新技能", "信息、媒体与技术技能", "生活与职业技能"],
  },
  {
    title: "世界经济论坛技能框架",
    date: "2016 · WEF",
    skills: [
      ["Foundational Literacy and Numeracy", "基础素养（读写、数理与信息）"],
      "能力（批判性思维、创造力、沟通、协作）",
      "性格品质（好奇心、韧性与领导力）",
    ],
  },
  {
    title: "经合组织学习罗盘 2030",
    date: "2019 · OECD",
    skills: ["核心基础素养", "学生能动性（Student Agency）", "变革性胜任力（创造新价值、调和张力、承担责任）"],
  },
  {
    title: "欧洲资格框架（EQF）",
    date: "2008 / 2017 · EU",
    page: ["European Qualifications Framework", "欧洲资格框架"],
    skills: ["知识", "技能", "自主与责任", "6–8 级指向批判分析与前沿创新"],
  },
  {
    title: "英国皇家学会交叉素养蓝图",
    date: "2026 · UK",
    page: ["Argument_RoyalSociety_2026_ScienceForSociety_Ch01", "英国皇家学会交叉素养蓝图"],
    skills: [
      ["Scientific Literacy", "科学素养（评估证据）"],
      ["Data Literacy", "数据素养（风险与概率）"],
      ["AI Literacy", "人工智能素养"],
      "气候生态素养",
    ],
  },
  {
    title: "白宫 OSTP 制造公地与手艺素养",
    date: "2026 · US",
    page: ["Argument_Kratsios_2026_OSTP", "白宫 OSTP 制造公地与手艺素养"],
    skills: [
      ["Problem Solving", "现场排障与问题解决"],
      ["Process Knowledge", "默会过程知识"],
      ["Man-Computer Symbiosis", "人机协同验证"],
      "车间动手手艺",
    ],
  },
]

const teaching = [
  {
    code: "01",
    title: "批判性思维显性教学与课堂论证",
    summary:
      "Abrami 等（2015）元分析表明，把思维原则显性化并结合课堂对话、真实问题情境与导师反馈，效果显著高于隐性浸润；可结合 Ennis 课程类型学与 Kuhn 元认知发展研究对照阅读。",
    pages: [
      ["Explicit Critical Thinking Instruction", "显性批判性思维教学"],
      ["Ennis's Curricular Typology", "Ennis 课程类型学"],
      ["Argument_Abrami_2015_RER", "Abrami et al. (2015) · 批判性思维教学元分析"],
      ["Argument_Kuhn_2000_CD", "Kuhn (2000) · 元认知发展研究"],
    ],
  },
  {
    code: "02",
    title: "创造力训练与二阶元分析证据",
    summary:
      "从发散思维策略、问题发现与创意自我效能感切入，结合 Runco 等（2026）二阶元分析与《思维技能与创造力》（TSC）前沿实证，辨别训练效应与领域迁移边界。",
    pages: [
      ["Creativity Training", "创造力训练"],
      ["Creative Self-Efficacy", "创意自我效能感"],
      ["Argument_Runco_2026_CRJ", "Runco et al. (2026) · 创造力二阶元分析"],
      ["Argument_Guo_2025_TSC", "Guo (2025) · TSC 创造力实证"],
    ],
  },
  {
    code: "03",
    title: "合作学习、反馈素养与评价性判断",
    summary:
      "以结构化合作（如拼图法 Jigsaw）激发观点协商，借助形成性评价与反馈素养培养学习者的评价性判断，使高阶能力从教师外在评定内化为学生自主调控。",
    pages: [
      ["Cooperative Learning", "合作学习"],
      ["Jigsaw", "拼图法"],
      ["Evaluative Judgement", "评价性判断"],
      ["Argument_Gungor_2026_CP", "Güngör et al. (2026) · 合作学习二阶元分析"],
    ],
  },
  {
    code: "04",
    title: "高等教育核心素养与全课程整合评价",
    summary:
      "从单门课程考试转向专业层面的全课程评价设计（TESTA），结合 OECD 高等教育核心素养评价报告与 AEHE 实证，审视如何避免碎片化考核与反拨效应。",
    pages: [
      ["TESTA Project", "TESTA 全课程整合评价"],
      ["Authentic Assessment", "真实性评价"],
      ["Argument_Bouckaert_2023_OECD", "Bouckaert (2023) · OECD 高教素养评价"],
      ["Argument_SpronkenSmith_2024_AEHE", "Spronken-Smith (2024) · AEHE 高教评价"],
    ],
  },
]

const instrumentCategories = [
  ["all", "全部工具"],
  ["ct", "批判性思维测验"],
  ["creativity", "创造力测验与量表"],
  ["rubric", "量规、倾向与真实性评价"],
]

const instrumentShelf = [
  {
    title: "Halpern Critical Thinking Assessment",
    label: "霍尔珀恩批判性思维测评（HCTA）",
    cat: "ct",
    format: "开放作答 + 选择题",
    evidence: "基于日常真实情境，同时考察论证分析、假设检验、概率推理与决策的建构与辨识技能。",
  },
  {
    title: "California Critical Thinking Skills Test",
    label: "加州批判性思维技能测验（CCTST）",
    cat: "ct",
    format: "标准化多项选择",
    evidence: "源自 APA 德尔菲共识，测查分析、推论、评价、演绎与归纳五项核心技能。",
  },
  {
    title: "Cornell Critical Thinking Test",
    label: "康奈尔批判性思维测验（CCTT）",
    cat: "ct",
    format: "情境推理测验",
    evidence: "由 Ennis 等开发，涵盖归纳、演绎、观察可信度与隐含假设识别（X / Z 两级）。",
  },
  {
    title: "Watson-Glaser Critical Thinking Appraisal",
    label: "沃森-格拉泽批判性思维评定量表（WGCTA）",
    cat: "ct",
    format: "经典标准化测验",
    evidence: "历史最悠久的批判性思维测验之一，聚焦推论、假设辨认、演绎、解释与论证评估。",
  },
  {
    title: "Critical Thinking Assessment Test",
    label: "田纳西理工批判性思维测验（TTU-CAT）",
    cat: "ct",
    format: "开放情境表现任务",
    evidence: "由高校教师共同评分，强调信息整合、实证证据评估与创造性问题解决。",
  },
  {
    title: "Collegiate Learning Assessment",
    label: "大学生学习评估（CLA / CLA+）",
    cat: "ct",
    format: "真实表现性任务",
    evidence: "要求学生在限定资料库中撰写分析备忘录，衡量大学阶段高阶分析与书面论证增值。",
  },
  {
    title: "ETS HEIghten Critical Thinking Assessment",
    label: "ETS HEIghten 批判性思维测评",
    cat: "ct",
    format: "机考模块测评",
    evidence: "面向高等教育结果评估，区分分析性推理与综合性论证两类核心子构念。",
  },
  {
    title: "Ennis-Weir Critical Thinking Essay Test",
    label: "恩尼斯-韦尔批判性思维写作测验",
    cat: "ct",
    format: "开放短文评判",
    evidence: "要求受试者逐段评析一封存在多重逻辑谬误的来信，直接观察书面批判论证过程。",
  },
  {
    title: "Torrance Tests of Creative Thinking",
    label: "托兰斯创造性思维测验（TTCT）",
    cat: "creativity",
    format: "言语与图形开放任务",
    evidence: "以流畅性、变通性、独创性与精进性指标刻画个体发散思维潜能。",
  },
  {
    title: "Alternate Uses Test",
    label: "非常规用途测验（AUT）",
    cat: "creativity",
    format: "经典发散思维任务",
    evidence: "要求列举日常物品（如砖块、回形针）的多种新颖用途，广泛用于认知与神经创造力研究。",
  },
  {
    title: "Remote Associates Test",
    label: "远距联想测验（RAT）",
    cat: "creativity",
    format: "聚敛联想任务",
    evidence: "给出三个表面无关的词寻找共同联想词，测量创造性顿悟与聚敛整合能力。",
  },
  {
    title: "Evaluation of Potential for Creativity",
    label: "创造力潜能评估（EPoC）",
    cat: "creativity",
    format: "发散-整合双任务",
    evidence: "Lubart 等开发，同时在言语与图形领域分别测查发散探索与聚敛整合两种创造过程。",
  },
  {
    title: "Creative Achievement Questionnaire",
    label: "创造性成就问卷（CAQ）",
    cat: "creativity",
    format: "多领域成就自评",
    evidence: "覆盖艺术、科学、写作与发明等十个领域，测量真实生活中的创造性产出成就。",
  },
  {
    title: "Consensual Assessment Technique",
    label: "共识评估技术（CAT）",
    cat: "rubric",
    format: "领域专家独立评定",
    evidence: "由多位领域专家独立评定真实创造性作品的新颖性与适切性，被视为作品评价金标准。",
  },
  {
    title: "OECD Rubrics for Creativity and Critical Thinking",
    label: "经合组织创造力与批判性思维评价量规",
    cat: "rubric",
    format: "课堂观察与表现量规",
    evidence: "以探究、想象、实作与反思四维描述课堂作品与过程表现，连接课程教学与形成性评价。",
  },
  {
    title: "VALUE Rubrics",
    label: "AAC&U VALUE 高阶能力量规",
    cat: "rubric",
    format: "大学真实作品量规",
    evidence: "覆盖批判性思维、创造性思维、问题解决与书面沟通等 16 项本科核心学习成果。",
  },
  {
    title: "California Critical Thinking Disposition Inventory",
    label: "加州批判性思维倾向清单（CCTDI）",
    cat: "rubric",
    format: "态度与倾向自陈量表",
    evidence: "从求真、开放、分析、系统、自信、求知与成熟七维测量批判性思维的内在倾向。",
  },
  {
    title: "CALOHEE Assessment Reference Frameworks",
    label: "CALOHEE 欧洲高教评价参照框架",
    cat: "rubric",
    format: "学科能力参照矩阵",
    evidence: "将欧洲资格框架具体化为分学科的高阶能力评价指标与学习成果描述。",
  },
]

const pad = (index) => String(index + 1).padStart(2, "0")
const titleFor = (page) => page.frontmatter?.title ?? page.slug.split("/").pop()
const displayFor = (page) => page.frontmatter?.argument_display_title ?? titleFor(page)
const summaryFor = (page) =>
  String(page.frontmatter?.summary ?? "")
    .replace(/\[\[([^\]]+)\]\]/g, (_, target) => target.split("|").at(-1).replace(/\\$/, ""))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim()

function renderPanoramaSvg(findPage) {
  const renderNode = (node) => {
    const page = findPage(node.title)
    const isHub = node.kind === "hub"
    const isCounter = node.kind === "counter"
    const hBox = isHub ? 34 : 26
    const inner = h(
      "g",
      {
        class: `ev-mm-node${isCounter ? " is-counter" : ""}${isHub ? " is-hub-rect" : ""}`,
        "data-hoa-node": node.key,
        "data-hoa-layers": node.layers.join(" "),
        "data-hoa-label": node.label,
        "data-hoa-badge": node.badge,
        "data-hoa-desc": node.desc,
        "data-hoa-has-link": String(Boolean(page)),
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
        isCounter ? `⇄ ${node.label}` : node.label,
      ),
    )
    return page
      ? h(
          "a",
          {
            href: `/${page.slug}`,
            class: "internal ev-mm-link hoa-map-link",
            "data-no-popover": "true",
            "data-hoa-link": node.key,
            "aria-label": `${node.label}（${node.badge}）`,
          },
          h("title", null, `${node.label} · ${node.badge} — ${node.desc}`),
          inner,
        )
      : inner
  }

  return h(
    "svg",
    {
      class: "ev-mindmap-svg ev-intl-svg hoa-map-svg",
      viewBox: "0 0 1200 634",
      role: "group",
      "aria-label": "高阶能力与测评全景交互图：涵盖理论分类、素养框架、四大高阶能力与测评效度张力",
    },
    h(
      "defs",
      null,
      h(
        "linearGradient",
        { id: "hoa-map-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
        h("stop", { offset: "0%", "stop-color": "#b45335" }),
        h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
      ),
      h(
        "marker",
        {
          id: "hoa-map-arrow",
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
          id: "hoa-map-counter-arrow",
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

    // 4 Conceptual Swimlanes + 4 Construct Sub-Columns
    h(
      "g",
      { class: "ev-pipe-lanes" },
      h("rect", { x: 14, y: 12, width: 574, height: 198, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 30, class: "ev-pipe-lane-title" }, "01 · 理论根基与分类框架（Taxonomies & Epistemic）"),
      h("rect", { x: 612, y: 12, width: 574, height: 198, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 624, y: 30, class: "ev-pipe-lane-title" }, "02 · 素养话语与前沿素养（21st-Century Literacies）"),
      h("rect", { x: 14, y: 236, width: 1172, height: 182, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 254, class: "ev-pipe-lane-title" }, "03 · 核心高阶能力群（Core Higher-Order Constructs）"),
      ...[24, 316, 608, 900].map((x) =>
        h("rect", { x, y: 266, width: 276, height: 142, rx: 8, class: "ev-intl-sublane" }),
      ),
      h("rect", { x: 14, y: 444, width: 1172, height: 178, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 462, class: "ev-pipe-lane-title" }, "04 · 测评范式、工具谱系与效度张力（Assessment & Tensions）"),
    ),

    // Edges
    h(
      "g",
      { class: "ev-mm-edges ev-intl-edges hoa-map-edges", fill: "none" },
      hoaEdges.map((edge) =>
        h("path", {
          d: edge.d,
          class: [
            edge.kind === "counter" ? "is-counter" : "",
            edge.kind === "bridge" ? "is-bridge" : "",
          ]
            .filter(Boolean)
            .join(" "),
          "data-from": edge.from,
          "data-to": edge.to,
          "data-hoa-layers": edge.layers.join(" "),
          "marker-end":
            edge.kind === "counter" ? "url(#hoa-map-counter-arrow)" : "url(#hoa-map-arrow)",
        }),
      ),
    ),

    // Edge Labels
    h(
      "g",
      { class: "ev-intl-edge-labels hoa-map-edge-labels" },
      hoaEdges
        .filter((edge) => edge.label)
        .map((edge) =>
          h(
            "text",
            {
              x: edge.lx,
              y: edge.ly,
              "text-anchor": "middle",
              class: `ev-edge-label${edge.kind === "counter" ? " is-counter" : ""}`,
              "data-from": edge.from,
              "data-to": edge.to,
              "data-hoa-layers": edge.layers.join(" "),
            },
            edge.label,
          ),
        ),
    ),

    // Nodes
    hoaNodes.map(renderNode),
  )
}

export function renderAssessmentTopicPage({ pages = [], topicConfig, displayClass, findPage }) {
  const link = ([title, label], className = "") => {
    const page = findPage(title)
    return (
      page &&
      h(
        "a",
        { href: `/${page.slug}`, class: `internal ${className}`.trim(), key: title },
        label ?? title,
      )
    )
  }

  // Build topic scope dynamically from vault pages + curated entries
  const curatedTitles = new Set([
    ...hoaNodes.map((n) => n.title),
    ...instrumentShelf.map((i) => i.title),
    ...teaching.flatMap((t) => t.pages.map(([title]) => title)),
    ...frameworks.flatMap((f) => [
      f.page?.[0],
      ...f.skills.map((s) => (Array.isArray(s) ? s[0] : undefined)),
    ]),
    "Argument_Park_2026_TSC",
    "Argument_Zelinka_2022_SCD_subjectivity",
    "CER Framework",
    "Pragma-Dialectics",
    "Reflective Judgment Model",
    "Reflective Thinking",
    "Dynamic Assessment",
    "Learning Portfolio",
    "Generic Skills",
    "Threshold Hypothesis",
    "Scale Development",
    "Problem Solving Inventory",
    "Test for Creative Thinking-Drawing Production",
    "Runco Ideational Behavior Scale",
  ])
  curatedTitles.delete(undefined)

  const scope = pages.filter((p) => {
    const slug = p.slug ?? ""
    return (
      curatedTitles.has(titleFor(p)) ||
      slug.startsWith("wiki/concepts/competency-and-assessment/") ||
      slug.startsWith("wiki/instruments/tests/") ||
      slug.startsWith("wiki/instruments/rubrics/")
    )
  })

  const randomPools = [
    {
      label: "能力与测评概念",
      lettermark: "CONCEPTS",
      items: scope.filter((p) => p.slug.startsWith("wiki/concepts/")),
    },
    {
      label: "理论与分析框架",
      lettermark: "THEORIES",
      items: scope.filter((p) => p.slug.startsWith("wiki/theories/") || p.slug.startsWith("wiki/methods/")),
    },
    {
      label: "测评工具与量规",
      lettermark: "TOOLS",
      items: scope.filter((p) => p.slug.startsWith("wiki/instruments/")),
    },
    {
      label: "实证与综述文献",
      lettermark: "STUDIES",
      items: scope.filter((p) => p.slug.startsWith("wiki/arguments/")),
    },
  ]

  const sectionHead = (id, index, eyebrow, title, note, action) =>
    h(
      "header",
      { class: "ev-head" },
      h(
        "div",
        null,
        h("span", { class: "ev-eyebrow" }, h("b", null, `§${pad(index)}`), eyebrow),
        h("h2", { id: `hoa-${id}` }, title),
      ),
      h("div", { class: "ev-head-side" }, note && h("p", null, note), action),
    )

  return h(
    "div",
    {
      class: [displayClass, "knowledge-explore knowledge-topic-page knowledge-assessment-page hoa-page"]
        .filter(Boolean)
        .join(" "),
      "data-hoa-page": "true",
    },

    // --------------------------------------------------------------- Masthead Hero
    h(
      "header",
      { class: "hoa-hero" },
      h(
        "div",
        { class: "hoa-hero-copy" },
        h("p", { class: "hoa-kicker", lang: "en" }, "Higher-Order Thinking & Assessment"),
        h("h1", null, topicConfig?.title ?? "高阶能力及测评"),
        h(
          "p",
          null,
          "从布鲁姆与认识论根基出发，纵览批判性思维、创造力、元认知与问题解决四大能力群，对照跨国素养框架、教学元分析证据与真实性测评工具谱系。",
        ),
      ),
      h(
        "aside",
        { class: "hoa-hero-meta" },
        h("strong", null, String(scope.length || curatedTitles.size)),
        h("span", null, "个专题关联条目"),
        h("small", null, "构念 → 框架 → 教学 → 测评"),
      ),
      h(
        "nav",
        { class: "hoa-compass", "aria-label": "高阶能力及测评栏目" },
        sections.map(([id, label, english], index) =>
          h(
            "a",
            { href: `#hoa-${id}`, key: id },
            h("span", null, pad(index)),
            h("strong", null, label),
            h("small", null, english),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §01 Panorama
    h(
      "section",
      { class: "ev-section hoa-section" },
      sectionHead(
        "panorama",
        0,
        "Constructs & Assessment Panorama",
        "高阶能力与测评全景",
        "悬停任意节点查看学理定位与上下游逻辑，点击直接打开对应条目。",
      ),
      h(
        "div",
        { class: "ev-intl-stage hoa-map", "data-hoa-stage": "true", "data-active-layer": "all" },
        h(
          "div",
          { class: "ev-intl-toolbar" },
          h(
            "div",
            { class: "ev-intl-filters", role: "group", "aria-label": "高阶能力全景视角筛选" },
            hoaLayers.map(([key, label, hint], index) =>
              h(
                "button",
                {
                  type: "button",
                  class: "ev-intl-filter",
                  "data-hoa-layer": key,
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
            h("span", { class: "ev-intl-swatch is-counter" }, "⇄ 测评张力与风险"),
          ),
        ),
        h("div", { class: "ev-intl-scroll" }, renderPanoramaSvg(findPage)),
        h(
          "div",
          { class: "ev-intl-inspector", "data-hoa-inspector": "true", "aria-live": "polite" },
          h("span", { class: "ev-intl-inspector-badge", "data-hoa-badge-out": "true" }, "全景导览"),
          h(
            "p",
            { "data-hoa-desc-out": "true" },
            "悬停任意节点高亮关联脉络与概念定位，点击直接打开条目；切换上方标签可聚焦理论框架、四大核心能力群、测评工具或测量效度张力。",
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §02 Frameworks
    h(
      "section",
      { class: "ev-section hoa-section" },
      sectionHead(
        "frameworks",
        1,
        "Competency Frameworks",
        "素养框架对照",
        "横向比较六套代表性跨国与国家素养蓝图，观察核心能力的演进转向。",
      ),
      h(
        "div",
        { class: "hoa-framework-grid" },
        frameworks.map(({ title, date, page, skills }) =>
          h(
            "article",
            { class: "hoa-card", key: title },
            h("span", { class: "hoa-card-meta" }, date),
            h("h3", null, (page && link(page, "hoa-card-title-link")) || title),
            h(
              "ul",
              { class: "hoa-skill-list" },
              skills.map((skill) =>
                h(
                  "li",
                  { key: typeof skill === "string" ? skill : skill[1] },
                  typeof skill === "string" ? skill : (link(skill, "hoa-inline-link") ?? skill[1]),
                ),
              ),
            ),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §03 Teaching & Evidence
    h(
      "section",
      { class: "ev-section hoa-section" },
      sectionHead(
        "teaching",
        2,
        "Pedagogy & Meta-Analytic Evidence",
        "教学培养与实证证据",
        "把显性思维教学、创造力训练、合作学习与全课程评价的元分析证据并置阅读。",
      ),
      h(
        "div",
        { class: "hoa-teaching-grid" },
        teaching.map(({ code, title, summary, pages: items }) =>
          h(
            "article",
            { class: "hoa-teaching-card", key: title },
            h("span", { class: "hoa-card-meta" }, `TRACK ${code}`),
            h("h3", null, title),
            h("p", null, summary),
            h(
              "nav",
              { class: "hoa-chip-links", "aria-label": `${title}相关条目` },
              items.map((entry) => link(entry, "hoa-chip")),
            ),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §04 Instrument Shelf
    h(
      "section",
      { class: "ev-section hoa-section" },
      sectionHead(
        "tools",
        3,
        "Assessment Instrument Shelf",
        "测评工具谱系",
        "按批判性思维测验、创造力测验与真实性量规分类浏览库内 18 项代表性工具。",
      ),
      h(
        "div",
        { class: "hoa-shelf", "data-hoa-shelf": "true" },
        h(
          "div",
          { class: "ev-intl-filters hoa-shelf-filters", role: "group", "aria-label": "按工具类型筛选" },
          instrumentCategories.map(([key, label], index) =>
            h(
              "button",
              {
                type: "button",
                class: "ev-intl-filter",
                "data-hoa-cat": key,
                "aria-pressed": String(index === 0),
              },
              label,
            ),
          ),
        ),
        h(
          "div",
          { class: "hoa-tool-grid" },
          instrumentShelf
            .filter((item) => findPage(item.title))
            .map((item) =>
              h(
                "article",
                { class: "hoa-tool-card", "data-hoa-tool-cat": item.cat, key: item.title },
                h("span", { class: "hoa-card-meta" }, item.format),
                h("h3", null, link([item.title, item.label], "hoa-card-title-link")),
                h("p", null, item.evidence),
              ),
            ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §05 Random Discovery
    scope.length > 0 &&
      h(
        "section",
        { class: "ev-section hoa-section" },
        sectionHead(
          "discover",
          4,
          "Discover",
          "随机发现",
          "从本专题覆盖的概念、理论、测评工具与实证文献中随机抽取，每组一条。",
          h(
            "button",
            { type: "button", class: "ev-shuffle hoa-shuffle", "data-hoa-refresh": "discover" },
            "换一组 ↻",
          ),
        ),
        h(
          "div",
          { class: "hoa-draws", "aria-live": "polite", "aria-atomic": "true" },
          randomPools
            .filter((group) => group.items.length > 0)
            .map((group) =>
              h(
                "article",
                { class: "hoa-draw", "data-hoa-pool": "discover", key: group.label },
                h("h3", null, h("span", null, group.label), h("small", null, `${group.items.length} 条`)),
                group.items.map((page, index) =>
                  h(
                    "a",
                    {
                      class: "internal hoa-draw-item",
                      href: `/${page.slug}`,
                      "data-hoa-item": "true",
                      hidden: index > 0,
                      title: displayFor(page),
                    },
                    h("strong", null, displayFor(page)),
                    page.frontmatter?.summary &&
                      h("p", { class: "hoa-draw-summary" }, summaryFor(page)),
                    h(
                      "span",
                      { class: "hoa-draw-meta" },
                      page.frontmatter?.year ? `${page.frontmatter.year} ↗` : "打开条目 ↗",
                    ),
                  ),
                ),
              ),
            ),
        ),
      ),
  )
}

export const assessmentScript = `
function bindAssessmentPage() {
  const root = document.querySelector('[data-hoa-page]')
  if (!root || root.dataset.bound) return
  root.dataset.bound = 'true'

  // 1. Panorama layer filter + hover spotlight + inspector
  const stage = root.querySelector('[data-hoa-stage]')
  if (stage) {
    const filterButtons = [...stage.querySelectorAll('[data-hoa-layer]')]
    const nodes = [...stage.querySelectorAll('[data-hoa-node]')]
    const edges = [...stage.querySelectorAll('.hoa-map-edges path')]
    const edgeLabels = [...stage.querySelectorAll('.hoa-map-edge-labels text')]
    const badgeOut = stage.querySelector('[data-hoa-badge-out]')
    const descOut = stage.querySelector('[data-hoa-desc-out]')
    const defaultBadge = badgeOut?.textContent ?? '全景导览'
    const defaultDesc = descOut?.textContent ?? ''

    const applyLayer = (layer) => {
      stage.dataset.activeLayer = layer
      filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.hoaLayer === layer)))
      const isAll = layer === 'all'
      nodes.forEach((n) => n.classList.toggle('is-dimmed', !isAll && !(n.dataset.hoaLayers || '').split(' ').includes(layer)))
      edges.forEach((e) => e.classList.toggle('is-dimmed', !isAll && !(e.dataset.hoaLayers || '').split(' ').includes(layer)))
      edgeLabels.forEach((t) => t.classList.toggle('is-dimmed', !isAll && !(t.dataset.hoaLayers || '').split(' ').includes(layer)))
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
      edgeLabels.forEach((t) => t.classList.toggle('is-connected', t.dataset.from === key || t.dataset.to === key))
      stage.dataset.hoverActive = 'true'
      let activeEl = null
      nodes.forEach((n) => {
        const isRel = related.has(n.dataset.hoaNode)
        n.classList.toggle('is-connected', isRel)
        if (n.dataset.hoaNode === key) activeEl = n
      })
      if (activeEl && badgeOut && descOut) {
        badgeOut.textContent = activeEl.dataset.hoaLabel + ' · ' + activeEl.dataset.hoaBadge
        descOut.textContent = activeEl.dataset.hoaDesc + (activeEl.dataset.hoaHasLink === 'true' ? '（点击打开条目 ↗）' : '')
      }
    }

    filterButtons.forEach((btn) => btn.addEventListener('click', () => applyLayer(btn.dataset.hoaLayer)))
    stage.addEventListener('pointerover', (event) => {
      const node = event.target.closest('[data-hoa-node]')
      if (node) focusNode(node.dataset.hoaNode)
    })
    stage.addEventListener('pointerleave', () => {
      const focused = document.activeElement?.closest('[data-hoa-link]')?.dataset.hoaLink
      focusNode(focused || null)
    })
    stage.addEventListener('focusin', (event) => {
      const linkEl = event.target.closest('[data-hoa-link]')
      if (linkEl) focusNode(linkEl.dataset.hoaLink)
    })
    stage.addEventListener('focusout', (event) => {
      if (!stage.contains(event.relatedTarget)) focusNode(null)
    })
  }

  // 2. Instrument shelf category filter
  const shelf = root.querySelector('[data-hoa-shelf]')
  if (shelf) {
    const catButtons = [...shelf.querySelectorAll('[data-hoa-cat]')]
    const cards = [...shelf.querySelectorAll('[data-hoa-tool-cat]')]
    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.hoaCat
        catButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
        cards.forEach((card) => { card.hidden = cat !== 'all' && card.dataset.hoaToolCat !== cat })
      })
    })
  }

  // 3. Random discovery pools
  const rotate = (pool) => {
    const items = [...pool.querySelectorAll('[data-hoa-item]')]
    if (items.length < 2) return
    const current = items.findIndex((item) => !item.hidden)
    const next = (Math.max(0, current) + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length
    items.forEach((item, index) => { item.hidden = index !== next })
  }
  root.querySelectorAll('[data-hoa-pool]').forEach((pool) => rotate(pool))
  root.querySelector('[data-hoa-refresh="discover"]')?.addEventListener('click', () => {
    root.querySelectorAll('[data-hoa-pool="discover"]').forEach((pool) => rotate(pool))
  })
}
document.addEventListener('nav', bindAssessmentPage)
bindAssessmentPage()
`

export const assessmentCss = `
body[data-slug="explore/higher-order-assessment"] .breadcrumb-container,
body[data-slug="explore/higher-order-assessment"] .article-title { display: none; }
body[data-slug="explore/higher-order-assessment"] #quartz-body .center > hr { display: none; }
body[data-slug="explore/higher-order-assessment"] #quartz-body .page-header { margin: 0; }

body[data-slug^="explore/"] .hoa-page {
  --ev-ink: #1c1611;
  --ev-body: #3a2f25;
  --ev-muted: #5c4c3e;
  --ev-accent: #8f371d;
  --ev-gold: #8c560a;
  --ev-card-bg: #f3eadc;
  --ev-border: #d4c2aa;
  --ev-hairline: #dacab5;
  display: flex !important;
  flex-direction: column !important;
  gap: 2rem !important;
  margin: 0 !important;
  padding: 0 0 1.5rem !important;
  color: var(--ev-ink) !important;
}

/* Flat Masthead Hero matching /explore/evidence, /explore/methods, /explore/comparative-education */
body[data-slug^="explore/"] .hoa-hero {
  display: grid !important;
  grid-template-columns: minmax(0, 1.6fr) minmax(200px, 0.45fr) !important;
  align-items: end !important;
  gap: 0.9rem 2rem !important;
  padding: 0.15rem 0 1.15rem !important;
  border-bottom: 1px solid var(--ev-border) !important;
}
body[data-slug^="explore/"] .hoa-kicker {
  margin: 0 0 0.25rem !important;
  font-family: var(--codeFont) !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  letter-spacing: 0.12em !important;
  color: var(--ev-accent) !important;
  text-transform: uppercase !important;
}
body[data-slug^="explore/"] .hoa-hero-copy h1 {
  margin: 0 0 0.35rem !important;
  font-family: var(--headerFont) !important;
  font-size: clamp(1.7rem, 2.5vw, 2.15rem) !important;
  line-height: 1.18 !important;
  color: var(--ev-ink) !important;
}
body[data-slug^="explore/"] .hoa-hero-copy p:not(.hoa-kicker) {
  margin: 0 !important;
  font-size: 0.92rem !important;
  line-height: 1.6 !important;
  color: var(--ev-body) !important;
}
body[data-slug^="explore/"] .hoa-hero-meta {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-end !important;
  text-align: right !important;
  gap: 2px !important;
}
body[data-slug^="explore/"] .hoa-hero-meta strong {
  font-family: var(--headerFont) !important;
  font-size: 2.15rem !important;
  line-height: 1 !important;
  color: var(--ev-accent) !important;
  font-variant-numeric: tabular-nums !important;
}
body[data-slug^="explore/"] .hoa-hero-meta span { font-size: 12.5px !important; font-weight: 600 !important; color: var(--ev-ink) !important; }
body[data-slug^="explore/"] .hoa-hero-meta small {
  margin-top: 4px !important;
  padding-top: 4px !important;
  border-top: 1px solid var(--ev-hairline) !important;
  font-family: var(--codeFont) !important;
  font-size: 11px !important;
  color: var(--ev-muted) !important;
}

/* 5-column hairline compass strip */
body[data-slug^="explore/"] .hoa-compass {
  grid-column: 1 / -1 !important;
  display: grid !important;
  grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
  padding-top: 0.7rem !important;
  border-top: 1px solid var(--ev-hairline) !important;
}
body[data-slug^="explore/"] .hoa-compass a {
  display: flex !important;
  align-items: baseline !important;
  gap: 6px !important;
  padding: 4px 10px !important;
  border-left: 1px solid var(--ev-hairline) !important;
  color: var(--ev-ink) !important;
  text-decoration: none !important;
  background: none !important;
}
body[data-slug^="explore/"] .hoa-compass a:first-child { border-left: 0 !important; padding-left: 0 !important; }
body[data-slug^="explore/"] .hoa-compass a span { font-family: var(--codeFont) !important; font-size: 11px !important; font-weight: 700 !important; color: var(--ev-accent) !important; }
body[data-slug^="explore/"] .hoa-compass a strong { font-size: 13px !important; font-weight: 600 !important; }
body[data-slug^="explore/"] .hoa-compass a small { font-family: var(--codeFont) !important; font-size: 10px !important; color: var(--ev-muted) !important; margin-left: auto !important; }
body[data-slug^="explore/"] .hoa-compass a:hover strong { color: var(--ev-accent) !important; }

/* Section headers */
body[data-slug^="explore/"] .hoa-section { display: flex !important; flex-direction: column !important; gap: 12px !important; }
body[data-slug^="explore/"] .hoa-map .ev-mm-hub-pill { fill: url(#hoa-map-hub) !important; }
body[data-slug^="explore/"] .hoa-map[data-hover-active="true"] [data-hoa-node]:not(.is-connected) { opacity: 0.24 !important; }
body[data-slug^="explore/"] .hoa-map[data-hover-active="true"] .hoa-map-edges path:not(.is-connected),
body[data-slug^="explore/"] .hoa-map[data-hover-active="true"] .hoa-map-edge-labels text:not(.is-connected) { opacity: 0.12 !important; }
body[data-slug^="explore/"] .hoa-map[data-hover-active="true"] .hoa-map-edges path.is-connected { opacity: 1 !important; stroke-width: 2.2 !important; }
body[data-slug^="explore/"] .hoa-map[data-hover-active="true"] [data-hoa-node].is-connected { opacity: 1 !important; }
body[data-slug^="explore/"] .hoa-map [data-hoa-node],
body[data-slug^="explore/"] .hoa-map .hoa-map-edges path,
body[data-slug^="explore/"] .hoa-map .hoa-map-edge-labels text { transition: opacity 160ms ease, stroke-width 160ms ease !important; }

/* Grids: Frameworks (3-col), Teaching (2-col), Instrument Shelf (3-col), Discovery (4-col) */
body[data-slug^="explore/"] .hoa-framework-grid { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; }
body[data-slug^="explore/"] .hoa-teaching-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; }
body[data-slug^="explore/"] .hoa-shelf { display: flex !important; flex-direction: column !important; gap: 10px !important; }
body[data-slug^="explore/"] .hoa-tool-grid { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; }
body[data-slug^="explore/"] .hoa-draws { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 10px !important; }

body[data-slug^="explore/"] .hoa-card,
body[data-slug^="explore/"] .hoa-teaching-card,
body[data-slug^="explore/"] .hoa-tool-card,
body[data-slug^="explore/"] .hoa-draw {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  padding: 0.9rem 1rem !important;
  background: var(--ev-card-bg) !important;
  border: 1px solid var(--ev-border) !important;
  border-radius: 9px !important;
  transition: border-color 140ms ease, transform 140ms ease !important;
}
body[data-slug^="explore/"] .hoa-tool-card[hidden],
body[data-slug^="explore/"] .hoa-draw-item[hidden] { display: none !important; }
body[data-slug^="explore/"] .hoa-card:hover,
body[data-slug^="explore/"] .hoa-teaching-card:hover,
body[data-slug^="explore/"] .hoa-tool-card:hover,
body[data-slug^="explore/"] .hoa-draw:hover {
  border-color: var(--ev-accent) !important;
  transform: translateY(-1px) !important;
}
body[data-slug^="explore/"] .hoa-card-meta {
  font-family: var(--codeFont) !important;
  font-size: 10.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.06em !important;
  color: var(--ev-accent) !important;
}
body[data-slug^="explore/"] .hoa-card h3,
body[data-slug^="explore/"] .hoa-teaching-card h3,
body[data-slug^="explore/"] .hoa-tool-card h3 {
  margin: 0 !important;
  font-family: var(--headerFont) !important;
  font-size: 1rem !important;
  line-height: 1.35 !important;
  color: var(--ev-ink) !important;
}
body[data-slug^="explore/"] .hoa-card-title-link { color: inherit !important; background: none !important; padding: 0 !important; }
body[data-slug^="explore/"] .hoa-card-title-link:hover { color: var(--ev-accent) !important; }
body[data-slug^="explore/"] .hoa-teaching-card p,
body[data-slug^="explore/"] .hoa-tool-card p {
  margin: 0 !important;
  font-size: 12.5px !important;
  line-height: 1.55 !important;
  color: var(--ev-body) !important;
}
body[data-slug^="explore/"] .hoa-skill-list {
  margin: 2px 0 0 !important;
  padding: 0 0 0 1rem !important;
  list-style: disc !important;
  display: grid !important;
  gap: 3px !important;
  font-size: 12.5px !important;
  line-height: 1.5 !important;
  color: var(--ev-body) !important;
}
body[data-slug^="explore/"] .hoa-inline-link { color: var(--ev-accent) !important; background: none !important; padding: 0 !important; font-weight: 600 !important; }
body[data-slug^="explore/"] .hoa-chip-links { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; margin-top: auto !important; padding-top: 6px !important; border-top: 1px solid var(--ev-hairline) !important; }
body[data-slug^="explore/"] .hoa-chip {
  padding: 2px 9px !important;
  border-radius: 999px !important;
  border: 1px solid #cbb79d !important;
  background: #fffdf8 !important;
  color: var(--ev-ink) !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
}
body[data-slug^="explore/"] .hoa-chip:hover { border-color: var(--ev-accent) !important; color: var(--ev-accent) !important; }

/* Discovery cards */
body[data-slug^="explore/"] .hoa-draw h3 {
  display: flex !important;
  justify-content: space-between !important;
  align-items: baseline !important;
  margin: 0 !important;
  padding-bottom: 6px !important;
  border-bottom: 1px solid var(--ev-hairline) !important;
  font-size: 12px !important;
  color: var(--ev-accent) !important;
}
body[data-slug^="explore/"] .hoa-draw h3 small { font-family: var(--codeFont) !important; font-size: 11px !important; color: var(--ev-muted) !important; }
body[data-slug^="explore/"] .hoa-draw-item {
  display: flex !important;
  flex-direction: column !important;
  gap: 5px !important;
  color: var(--ev-ink) !important;
  background: none !important;
  padding: 0 !important;
}
body[data-slug^="explore/"] .hoa-draw-item strong { font-family: var(--headerFont) !important; font-size: 0.95rem !important; line-height: 1.35 !important; }
body[data-slug^="explore/"] .hoa-draw-item:hover strong { color: var(--ev-accent) !important; }
body[data-slug^="explore/"] .hoa-draw-summary {
  margin: 0 !important;
  font-size: 12px !important;
  line-height: 1.5 !important;
  color: var(--ev-muted) !important;
  display: -webkit-box !important;
  -webkit-box-orient: vertical !important;
  -webkit-line-clamp: 3 !important;
  overflow: hidden !important;
}
body[data-slug^="explore/"] .hoa-draw-meta { margin-top: auto !important; font-family: var(--codeFont) !important; font-size: 11px !important; color: var(--ev-accent) !important; }

@media (max-width: 1000px) {
  body[data-slug^="explore/"] .hoa-framework-grid,
  body[data-slug^="explore/"] .hoa-tool-grid,
  body[data-slug^="explore/"] .hoa-draws { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  body[data-slug^="explore/"] .hoa-compass { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
}
@media (max-width: 640px) {
  body[data-slug^="explore/"] .hoa-hero,
  body[data-slug^="explore/"] .hoa-framework-grid,
  body[data-slug^="explore/"] .hoa-teaching-grid,
  body[data-slug^="explore/"] .hoa-tool-grid,
  body[data-slug^="explore/"] .hoa-draws { grid-template-columns: 1fr !important; }
  body[data-slug^="explore/"] .hoa-compass { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
}
`
