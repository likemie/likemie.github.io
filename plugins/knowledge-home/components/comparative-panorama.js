import { h } from "preact"

// ---------------------------------------------------------------------------
// §01 Comparative Education Discipline Panorama ("比较教育学概述")
// Flour & Terracotta 4-zone interactive SVG architecture:
//   01 Discipline & History (Comparative Educations, history, self-critique)
//   02 Paradigms & Units (Scientific vs Humanistic, Nation-State -> Transnationalism)
//   03 Educational Transfer (Borrowing -> Externalization -> T-T-T -> Recontextualization -> Circular)
//   04 Political Geography & Global Governance (Complex, Sovereignty, Soft Power, Geopolitics, World-Systems)
// ---------------------------------------------------------------------------

const compLayers = [
  ["all", "全景视图", "完整呈现比较教育学四大视域与跨层关联"],
  ["discipline", "学科与历史", "学科复数性、比较史、发展转向与自我批判"],
  ["paradigm", "范式与尺度", "科学实证与人文传统、民族国家单位向方法论跨国主义跃升"],
  ["transfer", "教育转移", "政策借用、策略性外化、转移-翻译-转化（T-T-T）与政策中介"],
  ["geopolitics", "地缘与治理", "全球教育治理复合体、国家主权张力、地缘政治与世界体系"],
]

const compNodes = [
  // Zone 01: Discipline & History (x: 14..588, y: 12..214)
  {
    key: "comp-edus",
    title: "Comparative Educations",
    label: "复数的比较教育学",
    x: 142,
    y: 72,
    w: 176,
    kind: "hub",
    layers: ["all", "discipline", "paradigm"],
    badge: "核心构念 · Robert Cowen",
    desc: "比较教育并非单一静止的国家教育目录，而是在不同时代、语言与制度语境中不断重写自身边界的复数知识传统。",
  },
  {
    key: "comp-history",
    title: "Comparative History of Comparative Education",
    label: "比较教育比较史",
    x: 440,
    y: 72,
    w: 168,
    kind: "node",
    layers: ["all", "discipline"],
    badge: "学科史视角",
    desc: "追溯不同国家与语言圈如何建构各自的比较教育谱系，揭示“中心—边缘”叙事之外的多元学科起源。",
  },
  {
    key: "dev-turn",
    title: "Development Turn in Comparative Education",
    label: "发展转向",
    x: 112,
    y: 132,
    w: 132,
    kind: "node",
    layers: ["all", "discipline", "geopolitics"],
    badge: "后殖民历史转折",
    desc: "二战后后殖民语境下比较教育向国际发展援助与现代化规划倾斜，将全球南方纳入多边机构的量化规制体系。",
  },
  {
    key: "future-issues",
    title: "Hierarchy of Future Issues in Comparative Education",
    label: "未来议题层级",
    x: 298,
    y: 132,
    w: 144,
    kind: "node",
    layers: ["all", "discipline"],
    badge: "学科前瞻",
    desc: "辨析比较教育面向全球化、技术变革与不平等重构时的核心议题排序与理论紧迫性。",
  },
  {
    key: "cowen-2009",
    title: "Argument_Cowen(Ed.)_2009_Springer",
    label: "2009 国际手册",
    x: 492,
    y: 132,
    w: 140,
    kind: "node",
    layers: ["all", "discipline"],
    badge: "学科奠基文献",
    desc: "Cowen 与 Kazamias 主编《比较教育国际手册》（2009），系统梳理学科史、认识论、转移理论与全球化转向。",
  },
  {
    key: "four-sins",
    title: "Four Sins of Comparative Education",
    label: "比较教育四宗罪",
    x: 174,
    y: 184,
    w: 172,
    kind: "counter",
    layers: ["all", "discipline"],
    badge: "学科自我批判",
    desc: "警示去情境化照搬、忽视历史纵深、沦为政策工具及盲目追逐排名等比较教育研究中的常见误区。",
  },
  {
    key: "meliorism",
    title: "Educational Meliorism",
    label: "教育改良主义",
    x: 428,
    y: 184,
    w: 164,
    kind: "counter",
    layers: ["all", "discipline", "transfer"],
    badge: "批判反思",
    desc: "反思把比较研究简化为寻找“最佳实践”并直接改良本国教育的工具主义冲动，强调理解先于移植。",
  },

  // Zone 02: Paradigms & Units of Comparison (x: 612..1186, y: 12..214)
  {
    key: "sci-paradigm",
    title: "Scientific Paradigm",
    label: "科学实证范式",
    x: 714,
    y: 72,
    w: 148,
    kind: "node",
    layers: ["all", "paradigm"],
    badge: "认识论传统",
    desc: "追求跨国普遍规律、可操作化指标与统计因果推断，是国际大规模评估与实证比较的主导方法论底座。",
  },
  {
    key: "humanistic",
    title: "Humanistic Episteme",
    label: "人文解释传统",
    x: 898,
    y: 72,
    w: 148,
    kind: "node",
    layers: ["all", "paradigm"],
    badge: "认识论传统",
    desc: "承袭历史—文化解释学脉络，重视语言、文化符号与制度传统对教育意义的深层塑形。",
  },
  {
    key: "four-forms",
    title: "Four Forms of Understanding of Comparative Education",
    label: "四种理解形态",
    x: 1086,
    y: 72,
    w: 148,
    kind: "node",
    layers: ["all", "paradigm"],
    badge: "方法论谱系",
    desc: "区分不同认识论立场下比较教育对“理解”的界定，沟通描述、解释、批判与规范四重维度。",
  },
  {
    key: "nation-unit",
    title: "The Nation-State as the Unit of Comparison",
    label: "民族国家比较单位",
    x: 726,
    y: 132,
    w: 166,
    kind: "node",
    layers: ["all", "paradigm"],
    badge: "经典分析尺度",
    desc: "现代比较教育长期以主权民族国家作为默认比较容器，但全球化与区域化已不断突破单一国界。",
  },
  {
    key: "meth-transnat",
    title: "Methodological Transnationalism",
    label: "方法论跨国主义",
    x: 1018,
    y: 132,
    w: 176,
    kind: "hub",
    layers: ["all", "paradigm", "transfer", "geopolitics"],
    badge: "范式跃升 · Stone 2020",
    desc: "突破将国家视作孤立容器的方法论民族主义，把全球与国家界定为相互嵌入、彼此建构的关系性空间。",
  },
  {
    key: "meth-nat",
    title: "Methodological Nationalism",
    label: "方法论民族主义",
    x: 726,
    y: 184,
    w: 166,
    kind: "counter",
    layers: ["all", "paradigm"],
    badge: "尺度批判",
    desc: "批判将民族国家自然化为唯一社会与教育分析边界的研究盲区，忽视跨国网络与次国家差异。",
  },
  {
    key: "rel-space",
    title: "Relational Space",
    label: "关系性空间",
    x: 926,
    y: 184,
    w: 132,
    kind: "node",
    layers: ["all", "paradigm", "transfer"],
    badge: "空间转向",
    desc: "不再把空间视作固定地理容器，而视作由政策流动、数据网络与权力连接动态生产的关系拓扑。",
  },
  {
    key: "ref-society",
    title: "Reference Society",
    label: "参考社会",
    x: 1094,
    y: 184,
    w: 132,
    kind: "node",
    layers: ["all", "paradigm", "transfer"],
    badge: "参照建构",
    desc: "本国政策话语中被树立为榜样或警示的他国教育体系（如芬兰、新加坡），常随国内议程按需建构。",
  },

  // Zone 03: Educational Transfer, Borrowing & Transformation (x: 14..1186, y: 240..418)
  {
    key: "borrowing",
    title: "Policy Borrowing",
    label: "政策借用",
    x: 118,
    y: 306,
    w: 148,
    kind: "hub",
    layers: ["all", "transfer"],
    badge: "核心议题",
    desc: "考察一国为何及如何选择性引入他国教育政策，以及本土政治僵局如何触发对外部经验的动员。",
  },
  {
    key: "externalization",
    title: "Externalization",
    label: "策略性外化",
    x: 326,
    y: 306,
    w: 142,
    kind: "node",
    layers: ["all", "transfer", "paradigm"],
    badge: "系统论机制 · Schriewer",
    desc: "当内部合法性受阻时，本土教育系统策略性援引外部国际权威或他国经验，为国内改革提供“仿佛有效”的正当性。",
  },
  {
    key: "ttt",
    title: "Transfer Translation Transformation",
    label: "转移 · 翻译 · 转化（T-T-T）",
    x: 590,
    y: 306,
    w: 214,
    kind: "hub",
    layers: ["all", "transfer"],
    badge: "Cowen 核心三元框架",
    desc: "教育政策绝不会原封不动地跨境移动：它在转移（Transfer）中经历本土翻译（Translation），最终在制度土壤中发生形态转化（Transformation）。",
  },
  {
    key: "recontext",
    title: "Recontextualization",
    label: "再情境化",
    x: 856,
    y: 306,
    w: 138,
    kind: "node",
    layers: ["all", "transfer"],
    badge: "本土重塑机制",
    desc: "外来概念与改革方案进入新的学校与制度语境后，被地方行动者重新编码、剪裁并赋予本土意义。",
  },
  {
    key: "circular",
    title: "Circular Transfer",
    label: "循环转移",
    x: 1082,
    y: 306,
    w: 146,
    kind: "node",
    layers: ["all", "transfer"],
    badge: "双向流动",
    desc: "打破单向“输出—输入”线性假设，揭示教育理念在跨国往返、回流与多点互鉴中的持续变形。",
  },
  {
    key: "transfer-space",
    title: "Transfer Space",
    label: "转移空间",
    x: 388,
    y: 376,
    w: 148,
    kind: "node",
    layers: ["all", "transfer", "geopolitics"],
    badge: "全球–国家交界场域",
    desc: "国际组织与主权国家互动的中间场域：议程设置阶段借力外部权威，法定决策阶段则实施严苛政治过滤。",
  },
  {
    key: "brokerage",
    title: "Policy Brokerage",
    label: "政策中介",
    x: 644,
    y: 376,
    w: 148,
    kind: "node",
    layers: ["all", "transfer", "geopolitics"],
    badge: "跨国中介机制",
    desc: "国际组织将知识生产、方案推介与项目资助融为一体，在信息过载时代通过打包量化工具实施跨国影响。",
  },

  // Zone 04: Political Geography & Global Governance (x: 14..1186, y: 444..622)
  // Row 4A: Global Governance & Sovereignty (y = 502)
  {
    key: "sovereignty",
    title: "State Educational Sovereignty",
    label: "国家教育主权",
    x: 134,
    y: 502,
    w: 162,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "主权边界",
    desc: "主权国家在课程、认证、财政与法定法令出台阶段保有最终裁量权，与跨国规制力量构成持续张力。",
  },
  {
    key: "gov-complex",
    title: "Global Education Governing Complex",
    label: "全球教育治理复合体",
    x: 388,
    y: 502,
    w: 204,
    kind: "hub",
    layers: ["all", "geopolitics", "transfer"],
    badge: "核心构念 · Ydesen 2019",
    desc: "由 OECD、世界银行、UNESCO、UNICEF、GPE 五大国际组织连同私人慈善基金与商业资本共同构成的跨国规制网络。",
  },
  {
    key: "soft-power",
    title: "Soft Power by Hard Facts",
    label: "硬事实软权力",
    x: 644,
    y: 502,
    w: 154,
    kind: "counter",
    layers: ["all", "geopolitics", "transfer"],
    badge: "权力机制",
    desc: "非教育专门机构借助跨国统计、排名与比较指标，在无直接行政强制权下重塑各国教育议程。",
  },
  {
    key: "gov-numbers",
    title: "Governing by Numbers",
    label: "数字治理",
    x: 852,
    y: 502,
    w: 142,
    kind: "counter",
    layers: ["all", "geopolitics"],
    badge: "量化规制批判",
    desc: "以可量化、可比较、可标准化的绩效数据替代复杂政治辩论，将教育质量收束为指标竞争。",
  },
  {
    key: "gov-distance",
    title: "Governing at a Distance",
    label: "远处治理",
    x: 1060,
    y: 502,
    w: 148,
    kind: "counter",
    layers: ["all", "geopolitics"],
    badge: "间接规制机制",
    desc: "通过基准设定、同行评议与排名压力实现远距离规制，使地方与国家系统自我对标全球标准。",
  },

  // Row 4B: Macro-Theoretical & Geopolitical Foundations (y = 574)
  {
    key: "classical-geo",
    title: "Classical Geopolitics",
    label: "经典地缘政治",
    x: 106,
    y: 574,
    w: 142,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "地缘视角",
    desc: "从国家战略竞争、冷战阵营对抗与领土安全格局考察教育投入与科技人力动员的外部驱动力。",
  },
  {
    key: "critical-geo",
    title: "Critical Geopolitics",
    label: "批判地缘政治",
    x: 274,
    y: 574,
    w: 142,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "地缘视角",
    desc: "解构空间表征、地缘话语与安全化叙事如何建构“危机”“落后”与改革紧迫性。",
  },
  {
    key: "geo-knowledge",
    title: "Geopolitics of Knowledge",
    label: "知识地缘政治",
    x: 442,
    y: 574,
    w: 142,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "知识权力",
    desc: "揭示全球学术出版、语言霸权与智库网络中的不对称知识生产，追问谁的理论被普遍化。",
  },
  {
    key: "world-systems",
    title: "World-Systems Theory",
    label: "世界体系理论",
    x: 614,
    y: 574,
    w: 144,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "宏观结构理论",
    desc: "从核心—半边缘—边缘的全球资本主义分工结构剖析各国教育扩张与不平等再生产。",
  },
  {
    key: "dependency",
    title: "Dependency Theory",
    label: "依附理论",
    x: 776,
    y: 574,
    w: 128,
    kind: "node",
    layers: ["all", "geopolitics"],
    badge: "宏观结构理论",
    desc: "批判发展中国家在资金、课程标准与技术专家上对西方中心国家及多边银行的结构性依附。",
  },
  {
    key: "world-culture",
    title: "World Culture Theory",
    label: "世界文化理论",
    x: 934,
    y: 574,
    w: 142,
    kind: "node",
    layers: ["all", "geopolitics", "transfer"],
    badge: "新制度主义视角",
    desc: "解释全球范围内现代学校制度、课程门类与人权话语为何呈现出高度同构的趋同表象。",
  },
  {
    key: "eu-space",
    title: "European Education Space",
    label: "欧洲教育空间",
    x: 1096,
    y: 574,
    w: 142,
    kind: "node",
    layers: ["all", "geopolitics", "paradigm"],
    badge: "区域治理典范",
    desc: "以博洛尼亚进程与欧洲资格框架为例，展示超国家区域如何通过软法协调建构跨境教育空间。",
  },
]

const compEdges = [
  // Zone 01 internal
  {
    from: "comp-edus",
    to: "comp-history",
    d: "M 230 72 L 354 72",
    kind: "flow",
    layers: ["all", "discipline"],
    label: "重写学科边界",
    lx: 292,
    ly: 63,
  },
  {
    from: "comp-edus",
    to: "dev-turn",
    d: "M 112 89 L 112 117",
    kind: "flow",
    layers: ["all", "discipline", "geopolitics"],
  },
  {
    from: "comp-history",
    to: "cowen-2009",
    d: "M 492 86 L 492 117",
    kind: "flow",
    layers: ["all", "discipline"],
  },
  {
    from: "four-sins",
    to: "comp-edus",
    d: "M 174 170 L 174 91",
    kind: "counter",
    layers: ["all", "discipline"],
    label: "反身警醒",
    lx: 204,
    ly: 158,
  },
  {
    from: "meliorism",
    to: "comp-history",
    d: "M 428 170 L 428 88",
    kind: "counter",
    layers: ["all", "discipline", "transfer"],
  },

  // Zone 02 internal
  {
    from: "sci-paradigm",
    to: "humanistic",
    d: "M 788 72 L 822 72",
    kind: "counter-both",
    layers: ["all", "paradigm"],
  },
  {
    from: "humanistic",
    to: "four-forms",
    d: "M 972 72 L 1010 72",
    kind: "flow",
    layers: ["all", "paradigm"],
  },
  {
    from: "nation-unit",
    to: "meth-transnat",
    d: "M 809 132 L 928 132",
    kind: "bridge",
    layers: ["all", "paradigm", "transfer", "geopolitics"],
    label: "打破容器假设",
    lx: 868,
    ly: 122,
  },
  {
    from: "meth-nat",
    to: "nation-unit",
    d: "M 726 170 L 726 147",
    kind: "counter",
    layers: ["all", "paradigm"],
  },
  {
    from: "meth-transnat",
    to: "rel-space",
    d: "M 970 149 L 944 169",
    kind: "flow",
    layers: ["all", "paradigm", "transfer"],
  },
  {
    from: "meth-transnat",
    to: "ref-society",
    d: "M 1066 149 L 1084 169",
    kind: "flow",
    layers: ["all", "paradigm", "transfer"],
  },

  // Cross-lane: Zone 01/02 -> Zone 03 (routed right of Zone 03 title x=26..210!)
  {
    from: "meliorism",
    to: "externalization",
    d: "M 428 198 C 428 232, 326 226, 326 291",
    kind: "counter",
    layers: ["all", "discipline", "transfer"],
    label: "工具冲动反思",
    lx: 382,
    ly: 229,
  },
  {
    from: "rel-space",
    to: "recontext",
    d: "M 926 198 C 926 232, 856 226, 856 291",
    kind: "bridge",
    layers: ["all", "paradigm", "transfer"],
    label: "空间嵌入",
    lx: 892,
    ly: 229,
  },
  {
    from: "ref-society",
    to: "circular",
    d: "M 1094 198 L 1084 291",
    kind: "flow",
    layers: ["all", "paradigm", "transfer"],
    label: "参照流动",
    lx: 1090,
    ly: 229,
  },

  // Zone 03 Transfer Spine (horizontal y=306 + bottom anchors y=376)
  {
    from: "borrowing",
    to: "externalization",
    d: "M 192 306 L 253 306",
    kind: "flow",
    layers: ["all", "transfer"],
    label: "内部建构",
    lx: 223,
    ly: 296,
  },
  {
    from: "externalization",
    to: "ttt",
    d: "M 397 306 L 481 306",
    kind: "flow",
    layers: ["all", "transfer"],
    label: "跨界转译",
    lx: 439,
    ly: 296,
  },
  {
    from: "ttt",
    to: "recontext",
    d: "M 697 306 L 785 306",
    kind: "flow",
    layers: ["all", "transfer"],
    label: "本土重塑",
    lx: 741,
    ly: 296,
  },
  {
    from: "recontext",
    to: "circular",
    d: "M 925 306 L 1007 306",
    kind: "flow",
    layers: ["all", "transfer"],
    label: "双向回流",
    lx: 966,
    ly: 296,
  },
  {
    from: "externalization",
    to: "transfer-space",
    d: "M 352 320 L 376 361",
    kind: "flow",
    layers: ["all", "transfer", "geopolitics"],
  },
  {
    from: "ttt",
    to: "transfer-space",
    d: "M 510 323 L 430 362",
    kind: "flow",
    layers: ["all", "transfer", "geopolitics"],
  },
  {
    from: "ttt",
    to: "brokerage",
    d: "M 622 323 L 640 361",
    kind: "flow",
    layers: ["all", "transfer", "geopolitics"],
  },
  {
    from: "recontext",
    to: "brokerage",
    d: "M 810 320 L 700 362",
    kind: "flow",
    layers: ["all", "transfer", "geopolitics"],
  },

  // Cross-lane: Zone 03 -> Zone 04 (straight vertical pillars, zero crossings!)
  {
    from: "transfer-space",
    to: "gov-complex",
    d: "M 388 390 L 388 483",
    kind: "bridge",
    layers: ["all", "transfer", "geopolitics"],
    label: "全球–国家互动",
    lx: 388,
    ly: 433,
  },
  {
    from: "brokerage",
    to: "soft-power",
    d: "M 644 390 L 644 487",
    kind: "bridge",
    layers: ["all", "transfer", "geopolitics"],
    label: "工具打包规制",
    lx: 644,
    ly: 433,
  },
  {
    from: "circular",
    to: "gov-distance",
    d: "M 1082 320 L 1064 487",
    kind: "flow",
    layers: ["all", "transfer", "geopolitics"],
    label: "跨国对标",
    lx: 1072,
    ly: 433,
  },

  // Zone 04 internal (Row 4A tensions + Row 4B foundations)
  {
    from: "sovereignty",
    to: "gov-complex",
    d: "M 215 502 L 284 502",
    kind: "counter-both",
    layers: ["all", "geopolitics"],
    label: "主权张力",
    lx: 250,
    ly: 492,
  },
  {
    from: "gov-complex",
    to: "soft-power",
    d: "M 490 502 L 565 502",
    kind: "flow",
    layers: ["all", "geopolitics"],
    label: "硬事实",
    lx: 528,
    ly: 492,
  },
  {
    from: "soft-power",
    to: "gov-numbers",
    d: "M 721 502 L 779 502",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "gov-numbers",
    to: "gov-distance",
    d: "M 923 502 L 984 502",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "classical-geo",
    to: "sovereignty",
    d: "M 120 560 L 130 517",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "critical-geo",
    to: "gov-complex",
    d: "M 304 560 L 352 520",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "geo-knowledge",
    to: "gov-complex",
    d: "M 442 560 L 422 520",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "world-systems",
    to: "soft-power",
    d: "M 624 560 L 638 517",
    kind: "flow",
    layers: ["all", "geopolitics"],
  },
  {
    from: "world-culture",
    to: "gov-numbers",
    d: "M 910 560 L 870 517",
    kind: "flow",
    layers: ["all", "geopolitics", "transfer"],
  },
  {
    from: "eu-space",
    to: "gov-distance",
    d: "M 1084 560 L 1068 517",
    kind: "flow",
    layers: ["all", "geopolitics", "paradigm"],
  },
]

function renderSvg(nodes) {
  const renderNode = (node) => {
    const isHub = node.kind === "hub"
    const isCounter = node.kind === "counter"
    const hBox = isHub ? 34 : 26
    const inner = h(
      "g",
      {
        class: `ev-mm-node${isCounter ? " is-counter" : ""}${isHub ? " is-hub-rect" : ""}`,
        "data-comp-node": node.key,
        "data-comp-layers": node.layers.join(" "),
        "data-comp-label": node.label,
        "data-comp-badge": node.badge,
        "data-comp-desc": node.desc,
        "data-comp-has-link": String(Boolean(node.href)),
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
    return node.href
      ? h(
          "a",
          {
            href: node.href,
            class: "internal ev-mm-link comp-map-link",
            "data-no-popover": "true",
            "data-comp-link": node.key,
            "aria-label": `${node.label}（${node.badge}）`,
          },
          h("title", null, `${node.label} · ${node.badge} — ${node.desc}`),
          inner,
        )
      : inner
  }

  const markerEndFor = (kind) =>
    kind === "counter" || kind === "counter-both"
      ? "url(#comp-map-counter-arrow)"
      : "url(#comp-map-arrow)"
  const markerStartFor = (kind) =>
    kind === "counter-both" ? "url(#comp-map-counter-arrow)" : undefined

  return h(
    "svg",
    {
      class: "ev-mindmap-svg ev-intl-svg comp-map-svg",
      viewBox: "0 0 1200 634",
      role: "group",
      "aria-label": "比较教育学概述全景交互图：涵盖学科史、认识论范式、教育转移与地缘治理四大视域",
    },
    h(
      "defs",
      null,
      h(
        "linearGradient",
        { id: "comp-map-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
        h("stop", { offset: "0%", "stop-color": "#b45335" }),
        h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
      ),
      h(
        "marker",
        {
          id: "comp-map-arrow",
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
          id: "comp-map-counter-arrow",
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

    // 4 Conceptual Swimlanes
    h(
      "g",
      { class: "ev-pipe-lanes" },
      // Zone 01: Discipline & History
      h("rect", { x: 14, y: 12, width: 574, height: 202, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 30, class: "ev-pipe-lane-title" }, "01 · 学科史与自我反思（Discipline & History）"),
      // Zone 02: Paradigms & Units
      h("rect", { x: 612, y: 12, width: 574, height: 202, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 624, y: 30, class: "ev-pipe-lane-title" }, "02 · 认识论范式与比较尺度（Paradigms & Units）"),
      // Zone 03: Educational Transfer
      h("rect", { x: 14, y: 240, width: 1172, height: 178, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 258, class: "ev-pipe-lane-title" }, "03 · 教育转移、借用与转化（Transfer & T-T-T）"),
      // Zone 04: Political Geography & Global Governance
      h("rect", { x: 14, y: 444, width: 1172, height: 178, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 462, class: "ev-pipe-lane-title" }, "04 · 地缘政治与全球治理（Geopolitics & Governance）"),
    ),

    // Edges
    h(
      "g",
      { class: "ev-mm-edges ev-intl-edges comp-map-edges", fill: "none" },
      compEdges.map((edge) =>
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
          "data-comp-layers": edge.layers.join(" "),
          "marker-start": markerStartFor(edge.kind),
          "marker-end": markerEndFor(edge.kind),
        }),
      ),
    ),

    // Edge Labels
    h(
      "g",
      { class: "ev-intl-edge-labels comp-map-edge-labels" },
      compEdges
        .filter((edge) => edge.label)
        .map((edge) =>
          h(
            "text",
            {
              x: edge.lx,
              y: edge.ly,
              "text-anchor": "middle",
              class: `ev-edge-label${edge.kind === "counter" || edge.kind === "counter-both" ? " is-counter" : ""}`,
              "data-from": edge.from,
              "data-to": edge.to,
              "data-comp-layers": edge.layers.join(" "),
            },
            edge.label,
          ),
        ),
    ),

    // Nodes
    nodes.map(renderNode),
  )
}

export function renderComparativePanorama(hrefFor, find) {
  const nodes = compNodes.map((node) => {
    const page = find(node.title)
    return { ...node, href: page ? hrefFor(page) : undefined }
  })

  return h(
    "div",
    { class: "ev-intl-stage comp-map", "data-comp-stage": "true", "data-active-layer": "all" },
    h(
      "div",
      { class: "ev-intl-toolbar" },
      h(
        "div",
        { class: "ev-intl-filters", role: "group", "aria-label": "比较教育学视域筛选" },
        compLayers.map(([key, label, hint], index) =>
          h(
            "button",
            {
              type: "button",
              class: "ev-intl-filter",
              "data-comp-layer": key,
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
        h("span", { class: "ev-intl-swatch is-counter" }, "⇄ 批判与张力视角"),
      ),
    ),
    h("div", { class: "ev-intl-scroll" }, renderSvg(nodes)),
    h(
      "div",
      { class: "ev-intl-inspector", "data-comp-inspector": "true", "aria-live": "polite" },
      h("span", { class: "ev-intl-inspector-badge", "data-comp-badge-out": "true" }, "全景导览"),
      h(
        "p",
        { "data-comp-desc-out": "true" },
        "悬停任意节点高亮跨视域关联与学理定位，点击直接打开对应条目；切换上方标签可分别聚焦学科史、范式尺度、教育转移或地缘治理。",
      ),
    ),
  )
}

export const comparativePanoramaScript = `
function bindComparativePanorama() {
  const stage = document.querySelector('[data-comp-stage]')
  if (!stage || stage.dataset.bound) return
  stage.dataset.bound = 'true'
  const filterButtons = [...stage.querySelectorAll('[data-comp-layer]')]
  const nodes = [...stage.querySelectorAll('[data-comp-node]')]
  const edges = [...stage.querySelectorAll('.comp-map-edges path')]
  const edgeLabels = [...stage.querySelectorAll('.comp-map-edge-labels text')]
  const badgeOut = stage.querySelector('[data-comp-badge-out]')
  const descOut = stage.querySelector('[data-comp-desc-out]')
  const defaultBadge = badgeOut?.textContent ?? '全景导览'
  const defaultDesc = descOut?.textContent ?? ''

  const applyLayer = (layer) => {
    stage.dataset.activeLayer = layer
    filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.compLayer === layer)))
    const isAll = layer === 'all'
    nodes.forEach((n) => {
      const match = isAll || (n.dataset.compLayers || '').split(' ').includes(layer)
      n.classList.toggle('is-dimmed', !match)
    })
    edges.forEach((e) => {
      const match = isAll || (e.dataset.compLayers || '').split(' ').includes(layer)
      e.classList.toggle('is-dimmed', !match)
    })
    edgeLabels.forEach((t) => {
      const match = isAll || (t.dataset.compLayers || '').split(' ').includes(layer)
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
      const isRel = related.has(n.dataset.compNode)
      n.classList.toggle('is-connected', isRel)
      if (n.dataset.compNode === key) activeEl = n
    })
    if (activeEl && badgeOut && descOut) {
      badgeOut.textContent = activeEl.dataset.compLabel + ' · ' + activeEl.dataset.compBadge
      descOut.textContent = activeEl.dataset.compDesc + (activeEl.dataset.compHasLink === 'true' ? '（点击打开条目 ↗）' : '')
    }
  }

  filterButtons.forEach((btn) => btn.addEventListener('click', () => applyLayer(btn.dataset.compLayer)))
  stage.addEventListener('pointerover', (event) => {
    const node = event.target.closest('[data-comp-node]')
    if (node) focusNode(node.dataset.compNode)
  })
  stage.addEventListener('pointerleave', () => {
    const focused = document.activeElement?.closest('[data-comp-link]')?.dataset.compLink
    focusNode(focused || null)
  })
  stage.addEventListener('focusin', (event) => {
    const linkEl = event.target.closest('[data-comp-link]')
    if (linkEl) focusNode(linkEl.dataset.compLink)
  })
  stage.addEventListener('focusout', (event) => {
    if (!stage.contains(event.relatedTarget)) focusNode(null)
  })
}
document.addEventListener('nav', bindComparativePanorama)
bindComparativePanorama()
`

export const comparativePanoramaCss = `
.knowledge-comparative-page .comp-map {
  --ev-card-bg: #f1e9db;
  --ev-border: #dfd0bc;
  --ev-hairline: #dacab5;
  --ev-accent: #8f371d;
  --ev-ink: #22180f;
  --ev-muted: #655340;
  --ev-body: #3f3428;
  min-width: 0;
}
body[data-slug^="explore/"] .comp-map .ev-mm-hub-pill { fill: url(#comp-map-hub) !important; }
body[data-slug^="explore/"] .comp-map[data-hover-active="true"] [data-comp-node]:not(.is-connected) { opacity: 0.24 !important; }
body[data-slug^="explore/"] .comp-map[data-hover-active="true"] .comp-map-edges path:not(.is-connected),
body[data-slug^="explore/"] .comp-map[data-hover-active="true"] .comp-map-edge-labels text:not(.is-connected) { opacity: 0.12 !important; }
body[data-slug^="explore/"] .comp-map[data-hover-active="true"] .comp-map-edges path.is-connected { opacity: 1 !important; stroke-width: 2.2 !important; }
body[data-slug^="explore/"] .comp-map[data-hover-active="true"] [data-comp-node].is-connected { opacity: 1 !important; }
body[data-slug^="explore/"] .comp-map [data-comp-node],
body[data-slug^="explore/"] .comp-map .comp-map-edges path,
body[data-slug^="explore/"] .comp-map .comp-map-edge-labels text { transition: opacity 160ms ease, stroke-width 160ms ease !important; }
`
