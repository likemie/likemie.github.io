import { h } from "preact"

// ---------------------------------------------------------------------------
// Interactive Research Atlas (/wiki/research-map)
// Dynamically computed from all vault pages; unified Flour & Terracotta style.
// ---------------------------------------------------------------------------

const atlasLayers = [
  ["all", "全景星图", "六大研究专题与跨专题核心枢纽全景"],
  ["macro", "比较与全球治理", "比较教育、全球教育治理、政策借用与数字治理脉络"],
  ["evidence", "循证与研究方法", "循证教育、因果推断、元分析与研究设计方法论"],
  ["pedagogy", "课程与高阶测评", "课程教学、高阶思维、真实性评价与 21 世纪素养框架"],
]

// 6 Topic Hubs + 18 Cross-Cutting Conceptual Bridges in viewBox="0 0 1200 540"
const atlasNodes = [
  // Top Row: 3 Macro / Policy Topic Hubs (y = 104)
  {
    key: "t-comp",
    label: "比较教育学",
    href: "/explore/comparative-education",
    x: 204,
    y: 104,
    w: 162,
    kind: "hub",
    layers: ["all", "macro"],
    badge: "专题 02 · 比较视域",
    desc: "从复数的比较教育史、方法论跨国主义与 T-T-T 转移框架出发，理解制度与政策如何跨国移动与再情境化。",
  },
  {
    key: "t-gov",
    label: "全球教育治理",
    href: "/explore/governance",
    x: 600,
    y: 104,
    w: 166,
    kind: "hub",
    layers: ["all", "macro", "evidence"],
    badge: "专题 04 · 治理复合体",
    desc: "追踪 OECD、世界银行、UNESCO、UNICEF 与 GPE 等国际组织如何借由指标、排名与资助工具实施跨国治理。",
  },
  {
    key: "t-ev",
    label: "循证教育",
    href: "/explore/evidence",
    x: 996,
    y: 104,
    w: 154,
    kind: "hub",
    layers: ["all", "evidence", "macro"],
    badge: "专题 03 · 证据生态",
    desc: "围绕“什么算证据”，连接试验设计、系统综述、清算中心（EEF / WWC）与证据使用生态及批判反思。",
  },

  // Bottom Row: 3 Micro / Methods & Learning Topic Hubs (y = 436)
  {
    key: "t-hoa",
    label: "高阶能力及测评",
    href: "/explore/higher-order-assessment",
    x: 204,
    y: 436,
    w: 174,
    kind: "hub",
    layers: ["all", "pedagogy", "macro"],
    badge: "专题 06 · 素养与测量",
    desc: "纵览批判性思维、创造力、元认知与问题解决四大高阶构念，对照跨国素养框架与 18 项代表性测评工具。",
  },
  {
    key: "t-curr",
    label: "学习科学与课堂教学",
    href: "/explore/curriculum",
    x: 600,
    y: 436,
    w: 188,
    kind: "hub",
    layers: ["all", "pedagogy", "evidence"],
    badge: "专题 05 · 课堂现场",
    desc: "从记忆与练习、教师指导、课堂对话和学习反馈进入教学研究，比较不同工具记录的课堂现象。",
  },
  {
    key: "t-meth",
    label: "教育研究方法",
    href: "/explore/methods",
    x: 996,
    y: 436,
    w: 166,
    kind: "hub",
    layers: ["all", "evidence", "pedagogy"],
    badge: "专题 01 · 方法论底座",
    desc: "从选题与研究问题出发，贯通质性、量化与混合方法三条研究路径，直至效度审查、伦理护栏与可信结论。",
  },

  // Top Horizontal Bridges (y = 52 & y = 156)
  {
    key: "b-borrow",
    title: "Policy Borrowing",
    label: "政策借用",
    x: 402,
    y: 54,
    w: 124,
    kind: "node",
    layers: ["all", "macro"],
    badge: "跨专题枢纽 · 比较 ↔ 治理",
    desc: "连接比较教育与全球治理的核心议题：主权国家如何在本土僵局中策略性动员外部参考社会与国际权威。",
  },
  {
    key: "b-transnat",
    title: "Methodological Transnationalism",
    label: "方法论跨国主义",
    x: 402,
    y: 156,
    w: 146,
    kind: "node",
    layers: ["all", "macro"],
    badge: "跨专题枢纽 · 尺度转向",
    desc: "打破民族国家容器假设，将全球与国家界定为彼此嵌入的关系性空间。",
  },
  {
    key: "b-brokerage",
    title: "Policy Brokerage",
    label: "政策中介",
    x: 798,
    y: 54,
    w: 124,
    kind: "node",
    layers: ["all", "macro", "evidence"],
    badge: "跨专题枢纽 · 治理 ↔ 循证",
    desc: "当国际组织与中介机构集知识生产、方案推介与项目资助于一体，证据综合便转化为政治化的政策中介。",
  },
  {
    key: "b-numbers",
    title: "Governing by Numbers",
    label: "数字治理",
    x: 798,
    y: 156,
    w: 132,
    kind: "counter",
    layers: ["all", "macro", "evidence"],
    badge: "批判枢纽 · 治理 ↔ 循证",
    desc: "反思以量化指标、跨国排名与硬事实替代公共价值辩论的远程规制逻辑。",
  },

  // Middle Vertical & Diagonal Cross-Topic Bridges (y = 236 & y = 304)
  {
    key: "b-21c",
    title: "21st Century Skills and Competencies Discourse",
    label: "21 世纪素养话语",
    x: 132,
    y: 236,
    w: 154,
    kind: "node",
    layers: ["all", "macro", "pedagogy"],
    badge: "跨专题枢纽 · 比较 ↔ 高阶",
    desc: "跨国素养话语如何借由 P21、OECD 学习罗盘与各国课改重塑高阶能力培养目标。",
  },
  {
    key: "b-pisa-ct",
    title: "PISA Creative Thinking",
    label: "PISA 创造性思维",
    x: 288,
    y: 304,
    w: 146,
    kind: "node",
    layers: ["all", "macro", "pedagogy"],
    badge: "跨专题枢纽 · 治理 ↔ 测评",
    desc: "国际大规模测评从读写数理向创造性思维等高阶素养扩展的前沿战场。",
  },
  {
    key: "b-gegc",
    title: "Global Education Governing Complex",
    label: "全球教育治理复合体",
    x: 504,
    y: 236,
    w: 172,
    kind: "node",
    layers: ["all", "macro"],
    badge: "核心枢纽 · 治理中枢",
    desc: "五大国际组织、私人慈善资本与商业公司共同构成的跨国规制网络。",
  },
  {
    key: "b-recontext",
    title: "Recontextualization",
    label: "再情境化",
    x: 504,
    y: 304,
    w: 132,
    kind: "node",
    layers: ["all", "macro", "pedagogy"],
    badge: "跨专题枢纽 · 治理 ↔ 课程",
    desc: "全球政策与标准进入地方学校与课堂后，必然经历教师与行动者的转译与本土重塑。",
  },
  {
    key: "b-eip",
    title: "Evidence-Informed Practice",
    label: "证据知情实践",
    x: 704,
    y: 236,
    w: 144,
    kind: "node",
    layers: ["all", "evidence", "pedagogy"],
    badge: "跨专题枢纽 · 循证 ↔ 教学",
    desc: "把研究证据、教师专业判断与地方课堂情境并置权衡，避免机械套用“什么有效”。",
  },
  {
    key: "b-rpp",
    title: "Research-Practice Partnership",
    label: "研究-实践伙伴关系",
    x: 704,
    y: 304,
    w: 156,
    kind: "node",
    layers: ["all", "evidence", "pedagogy"],
    badge: "跨专题枢纽 · 循证 ↔ 教学",
    desc: "研究者与学校建立长期双向协作，共同界定问题并推动证据在课堂中的演化。",
  },
  {
    key: "b-rct",
    title: "Randomised Controlled Trials",
    label: "随机对照试验",
    x: 920,
    y: 236,
    w: 138,
    kind: "node",
    layers: ["all", "evidence"],
    badge: "跨专题枢纽 · 循证 ↔ 方法",
    desc: "循证教育因果识别的核心实验设计，亦面临“黑箱 RCT”与外部效度推广争议。",
  },
  {
    key: "b-meta",
    title: "Meta-analysis",
    label: "系统综述与元分析",
    x: 1072,
    y: 304,
    w: 150,
    kind: "node",
    layers: ["all", "evidence"],
    badge: "跨专题枢纽 · 循证 ↔ 方法",
    desc: "系统合并多项实证研究的效应量估计，支撑 EEF 工具包与 Visible Learning 等综合框架。",
  },

  // Bottom Horizontal Bridges (y = 392 & y = 486)
  {
    key: "b-hots",
    title: "Higher-Order Thinking Skills",
    label: "高阶思维技能",
    x: 402,
    y: 392,
    w: 136,
    kind: "node",
    layers: ["all", "pedagogy"],
    badge: "跨专题枢纽 · 高阶 ↔ 课程",
    desc: "批判性思维、创造力与元认知如何在学科课程与日常课堂对话中被显性教授。",
  },
  {
    key: "b-auth",
    title: "Authentic Assessment",
    label: "真实性评价",
    x: 402,
    y: 486,
    w: 136,
    kind: "counter",
    layers: ["all", "pedagogy"],
    badge: "评价张力 · 高阶 ↔ 课程",
    desc: "以复杂真实任务与作品量规对抗高利害纸笔考试的评价反拨效应。",
  },
  {
    key: "b-ipe",
    title: "Implementation and Process Evaluation",
    label: "实施与过程评估",
    x: 798,
    y: 392,
    w: 146,
    kind: "node",
    layers: ["all", "evidence", "pedagogy"],
    badge: "跨专题枢纽 · 课程 ↔ 方法",
    desc: "不只问干预“是否有效”，更追问在课堂现场“为何有效、对谁有效、在何种条件下失效”。",
  },
  {
    key: "b-validity",
    title: "Internal Validity",
    label: "内部与外部效度",
    x: 798,
    y: 486,
    w: 146,
    kind: "counter",
    layers: ["all", "evidence", "pedagogy"],
    badge: "方法论张力 · 课程 ↔ 方法",
    desc: "在严谨的因果归因与真实教育情境的可迁移性之间持续保持方法论清醒。",
  },
]

const atlasEdges = [
  // Top bridges
  { from: "t-comp", to: "b-borrow", d: "M 264 87 C 304 54, 318 54, 338 54", kind: "flow", layers: ["all", "macro"] },
  { from: "b-borrow", to: "t-gov", d: "M 464 54 C 492 54, 506 66, 536 87", kind: "flow", layers: ["all", "macro"] },
  { from: "t-comp", to: "b-transnat", d: "M 264 121 C 304 156, 312 156, 327 156", kind: "flow", layers: ["all", "macro"] },
  { from: "b-transnat", to: "t-gov", d: "M 475 156 C 498 156, 512 142, 536 121", kind: "flow", layers: ["all", "macro"] },

  { from: "t-gov", to: "b-brokerage", d: "M 664 87 C 698 54, 712 54, 734 54", kind: "flow", layers: ["all", "macro", "evidence"] },
  { from: "b-brokerage", to: "t-ev", d: "M 860 54 C 892 54, 908 66, 938 87", kind: "flow", layers: ["all", "macro", "evidence"] },
  { from: "t-gov", to: "b-numbers", d: "M 664 121 C 698 156, 712 156, 730 156", kind: "counter", layers: ["all", "macro", "evidence"] },
  { from: "b-numbers", to: "t-ev", d: "M 864 156 C 896 156, 910 142, 938 121", kind: "counter", layers: ["all", "macro", "evidence"] },

  // Vertical bridges
  { from: "t-comp", to: "b-21c", d: "M 176 121 L 140 221", kind: "flow", layers: ["all", "macro", "pedagogy"] },
  { from: "b-21c", to: "t-hoa", d: "M 140 249 L 176 417", kind: "flow", layers: ["all", "macro", "pedagogy"] },
  { from: "t-gov", to: "b-pisa-ct", d: "M 544 121 C 440 212, 336 226, 294 289", kind: "bridge", layers: ["all", "macro", "pedagogy"] },
  { from: "b-pisa-ct", to: "t-hoa", d: "M 276 317 L 220 417", kind: "bridge", layers: ["all", "macro", "pedagogy"] },

  { from: "t-gov", to: "b-gegc", d: "M 580 121 L 518 221", kind: "flow", layers: ["all", "macro"] },
  { from: "b-gegc", to: "b-recontext", d: "M 504 249 L 504 289", kind: "flow", layers: ["all", "macro", "pedagogy"] },
  { from: "b-recontext", to: "t-curr", d: "M 518 317 L 578 417", kind: "flow", layers: ["all", "macro", "pedagogy"] },

  { from: "t-ev", to: "b-eip", d: "M 946 121 C 846 188, 746 188, 714 221", kind: "bridge", layers: ["all", "evidence", "pedagogy"] },
  { from: "b-eip", to: "b-rpp", d: "M 704 249 L 704 289", kind: "flow", layers: ["all", "evidence", "pedagogy"] },
  { from: "b-rpp", to: "t-curr", d: "M 690 317 L 622 417", kind: "bridge", layers: ["all", "evidence", "pedagogy"] },

  { from: "t-ev", to: "b-rct", d: "M 974 121 L 928 221", kind: "flow", layers: ["all", "evidence"] },
  { from: "b-rct", to: "t-meth", d: "M 928 249 L 974 417", kind: "flow", layers: ["all", "evidence"] },
  { from: "t-ev", to: "b-meta", d: "M 1018 121 L 1066 289", kind: "flow", layers: ["all", "evidence"] },
  { from: "b-meta", to: "t-meth", d: "M 1066 317 L 1018 417", kind: "flow", layers: ["all", "evidence"] },

  // Bottom bridges
  { from: "t-hoa", to: "b-hots", d: "M 274 419 C 304 392, 316 392, 332 392", kind: "flow", layers: ["all", "pedagogy"] },
  { from: "b-hots", to: "t-curr", d: "M 470 392 C 498 392, 510 402, 536 419", kind: "flow", layers: ["all", "pedagogy"] },
  { from: "t-hoa", to: "b-auth", d: "M 274 453 C 304 486, 316 486, 332 486", kind: "counter", layers: ["all", "pedagogy"] },
  { from: "b-auth", to: "t-curr", d: "M 470 486 C 498 486, 510 472, 536 453", kind: "counter", layers: ["all", "pedagogy"] },

  { from: "t-curr", to: "b-ipe", d: "M 664 419 C 696 392, 708 392, 723 392", kind: "flow", layers: ["all", "evidence", "pedagogy"] },
  { from: "b-ipe", to: "t-meth", d: "M 871 392 C 900 392, 912 402, 934 419", kind: "flow", layers: ["all", "evidence", "pedagogy"] },
  { from: "t-curr", to: "b-validity", d: "M 664 453 C 696 486, 708 486, 723 486", kind: "counter", layers: ["all", "evidence", "pedagogy"] },
  { from: "b-validity", to: "t-meth", d: "M 871 486 C 900 486, 912 472, 934 453", kind: "counter", layers: ["all", "evidence", "pedagogy"] },
]

const entryTypes = [
  {
    key: "concepts",
    label: "概念",
    en: "Concepts",
    prefix: "wiki/concepts/",
    href: "/bases/concepts",
    role: "界定领域内反复出现却常被默认理解的关键词，辨析概念边界与不同文献中的用法演变。",
    color: "var(--rm-concepts, #8f371d)",
  },
  {
    key: "arguments",
    label: "论证",
    en: "Arguments",
    prefix: "wiki/arguments/",
    href: "/bases/arguments",
    role: "把单篇论文、专著章节或政策报告拆解为研究问题、理论工具、证据链、核心发现与局限。",
    color: "var(--rm-arguments, #b45335)",
  },
  {
    key: "facts",
    label: "事实",
    en: "Facts",
    prefix: "wiki/facts/",
    href: "/bases/facts",
    role: "按国家、地区与国际组织记录具体政策、改革、机构与历史事件，让抽象概念落回真实制度现场。",
    color: "var(--rm-facts, #8c560a)",
  },
  {
    key: "persons",
    label: "人物",
    en: "Persons",
    prefix: "wiki/persons/",
    href: "/bases/persons",
    role: "记录学者、思想家与政策行动者及其学术谱系与关系网络，看见知识背后的携带者。",
    color: "var(--rm-persons, #a86b24)",
  },
  {
    key: "theories",
    label: "理论",
    en: "Theories",
    prefix: "wiki/theories/",
    href: "/bases/theories",
    role: "梳理分析框架、内部构件与解释机制，把孤立材料组织成可比较、可反驳的研究问题。",
    color: "var(--rm-theories, #5f7f8c)",
  },
  {
    key: "methods",
    label: "方法",
    en: "Methods",
    prefix: "wiki/methods/",
    href: "/bases/methods",
    role: "汇集定量、质性与混合研究设计、因果推断、综述方法与效度检验，厘清“有效”的成立条件。",
    color: "var(--rm-methods, #3d6370)",
  },
  {
    key: "instruments",
    label: "测量工具",
    en: "Instruments",
    prefix: "wiki/instruments/",
    href: "/bases/instruments",
    role: "集中记录测验、量表、问卷、量规与课堂观察协议，把抽象构念落到可观测的数据采集上。",
    color: "var(--rm-instruments, #6b5540)",
  },
]

// Equirectangular projection: lon [-180..180] -> x [0..1000], lat [80..-58] -> y [10..470]
const projLonLat = (lon, lat) => [
  Math.round(((lon + 180) / 360) * 10000) / 10,
  Math.round(((80 - lat) / 138) * 4600) / 10 + 10,
]

const worldLandmasses = [
  "M33.3,56.7 L55.6,40.0 L122.2,46.7 L172.2,50.0 L236.1,46.7 L272.2,66.7 L283.3,103.3 L322.2,80.0 L347.2,103.3 L333.3,126.7 L305.6,136.7 L288.9,160.0 L275.0,193.3 L269.4,176.7 L250.0,180.0 L230.6,190.0 L230.6,213.3 L255.6,223.3 L269.4,243.3 L283.3,250.0 L266.7,243.3 L244.4,226.7 L208.3,210.0 L194.4,196.7 L175.0,170.0 L155.6,136.7 L152.8,113.3 L125.0,86.7 L83.3,76.7 L44.4,93.3 L38.9,73.3 Z",
  "M355.6,76.7 L383.3,76.7 L411.1,50.0 L450.0,26.7 L433.3,6.7 L355.6,6.7 L311.1,23.3 L344.4,50.0 Z",
  "M283.3,246.7 L300.0,236.7 L327.8,243.3 L361.1,273.3 L402.8,296.7 L394.4,323.3 L386.1,350.0 L366.7,363.3 L350.0,390.0 L327.8,406.7 L316.7,430.0 L311.1,456.7 L297.2,450.0 L294.4,416.7 L302.8,376.7 L302.8,336.7 L275.0,293.3 L277.8,270.0 Z",
  "M475.0,153.3 L475.0,133.3 L494.4,133.3 L486.1,116.7 L505.6,106.7 L522.2,96.7 L527.8,86.7 L533.3,93.3 L541.7,96.7 L555.6,93.3 L566.7,86.7 L577.8,76.7 L583.3,56.7 L577.8,43.3 L555.6,43.3 L538.9,50.0 L527.8,63.3 L513.9,73.3 L516.7,83.3 L530.6,80.0 L533.3,90.0 L547.2,90.0 L552.8,76.7 L558.3,63.3 L566.7,60.0 L561.1,76.7 L577.8,76.7 L588.9,80.0 L611.1,60.0 L661.1,46.7 L666.7,93.3 L633.3,123.3 L611.1,126.7 L600.0,123.3 L583.3,123.3 L577.8,140.0 L566.7,150.0 L561.1,153.3 L555.6,143.3 L544.4,136.7 L538.9,126.7 L544.4,143.3 L533.3,136.7 L525.0,130.0 L513.9,133.3 L508.3,136.7 L500.0,146.7 L486.1,156.7 Z",
  "M483.3,110.0 L486.1,96.7 L483.3,83.3 L494.4,83.3 L502.8,100.0 L502.8,106.7 L494.4,110.0 Z",
  "M472.2,103.3 L475.0,93.3 L483.3,93.3 L483.3,103.3 Z",
  "M433.3,63.3 L438.9,56.7 L461.1,56.7 L461.1,63.3 Z",
  "M452.8,226.7 L455.6,206.7 L472.2,173.3 L483.3,156.7 L527.8,153.3 L530.6,166.7 L569.4,170.0 L591.7,173.3 L608.3,206.7 L619.4,236.7 L641.7,236.7 L636.1,263.3 L613.9,283.3 L611.1,316.7 L597.2,356.7 L577.8,386.7 L550.0,390.0 L538.9,350.0 L533.3,296.7 L525.0,263.3 L505.6,256.7 L477.8,260.0 L455.6,240.0 Z",
  "M622.2,360.0 L630.6,360.0 L638.9,326.7 L636.1,316.7 L622.2,336.7 Z",
  "M577.8,140.0 L600.0,153.3 L622.2,153.3 L633.3,176.7 L655.6,190.0 L663.9,203.3 L644.4,223.3 L622.2,233.3 L608.3,206.7 L597.2,183.3 L600.0,156.7 L575.0,153.3 L577.8,140.0 L611.1,126.7 L633.3,123.3 L666.7,93.3 L661.1,46.7 L705.6,33.3 L791.7,20.0 L875.0,36.7 L966.7,56.7 L994.4,60.0 L950.0,80.0 L944.4,103.3 L933.3,106.7 L894.4,96.7 L875.0,130.0 L858.3,143.3 L858.3,160.0 L850.0,160.0 L844.4,143.3 L833.3,146.7 L838.9,173.3 L830.6,193.3 L816.7,203.3 L800.0,206.7 L802.8,233.3 L788.9,243.3 L777.8,233.3 L786.1,273.3 L777.8,260.0 L772.2,223.3 L755.6,203.3 L744.4,203.3 L722.2,243.3 L713.9,250.0 L702.8,213.3 L688.9,196.7 L669.4,193.3 L655.6,190.0 L633.3,176.7 Z",
  "M861.1,173.3 L863.9,163.3 L877.8,163.3 L888.9,156.7 L891.7,140.0 L902.8,130.0 L894.4,126.7 L888.9,140.0 L880.6,153.3 L866.7,160.0 L861.1,166.7 Z",
  "M833.3,203.3 L838.9,193.3 L836.1,193.3 L833.3,200.0 Z",
  "M833.3,230.0 L838.9,216.7 L850.0,246.7 L841.7,253.3 L833.3,236.7 Z",
  "M763.9,260.0 L772.2,266.7 L791.7,296.7 L786.1,296.7 L769.4,273.3 Z",
  "M802.8,273.3 L825.0,256.7 L830.6,273.3 L822.2,290.0 L808.3,286.7 Z",
  "M794.4,296.7 L816.7,303.3 L816.7,300.0 L794.4,296.7 Z",
  "M816.7,350.0 L838.9,336.7 L861.1,316.7 L877.8,316.7 L880.6,326.7 L894.4,313.3 L905.6,340.0 L925.0,363.3 L919.4,390.0 L905.6,406.7 L883.3,393.3 L863.9,383.3 L838.9,390.0 L819.4,390.0 L813.9,363.3 Z",
  "M902.8,413.3 L911.1,413.3 L908.3,420.0 L902.8,420.0 Z",
  "M980.6,393.3 L994.4,403.3 L986.1,413.3 L983.3,406.7 Z",
  "M977.8,413.3 L983.3,416.7 L972.2,430.0 L963.9,430.0 L972.2,420.0 Z",
]

const worldViews = [
  { key: "global", label: "全球视图", viewBox: "0 0 1000 480" },
  { key: "europe", label: "聚焦欧洲", viewBox: "430 28 215 162" },
  { key: "apac", label: "聚焦亚太", viewBox: "680 110 320 340" },
  { key: "americas", label: "聚焦美洲", viewBox: "70 35 370 435" },
]

// [zh, en, lon, lat, showLabelGlobal, dx, dy] — null lon/lat means supranational/cross-regional
const regionLabels = {
  global: ["全球 / 跨国组织", "Global IOs", null, null],
  eu: ["欧盟", "European Union", null, null],
  multi: ["多国比较", "Multi-country", null, null],
  europe: ["欧洲", "Europe", null, null],
  "latin-america": ["拉丁美洲", "Latin America", null, null],
  africa: ["非洲", "Africa", null, null],
  asia: ["亚洲", "Asia", null, null],
  "east-asia": ["东亚", "East Asia", null, null],
  us: ["美国", "United States", -98, 39, true, 0, -22],
  canada: ["加拿大", "Canada", -106, 56, false, 0, -14],
  mexico: ["墨西哥", "Mexico", -102, 23, false, 0, 16],
  chile: ["智利", "Chile", -71, -33, false, -18, 4],
  brazil: ["巴西", "Brazil", -51, -14, false, 18, 4],
  argentina: ["阿根廷", "Argentina", -64, -36, false, 18, 4],
  peru: ["秘鲁", "Peru", -75, -10, false, -16, 4],
  bolivia: ["玻利维亚", "Bolivia", -63.6, -16.3, false, 16, 4],
  ecuador: ["厄瓜多尔", "Ecuador", -78.2, -1.8, false, -20, 4],
  venezuela: ["委内瑞拉", "Venezuela", -66.6, 6.4, false, 18, -6],
  paraguay: ["巴拉圭", "Paraguay", -58.4, -23.4, false, 18, 4],
  haiti: ["海地", "Haiti", -72.3, 19.0, false, 16, -6],
  eswatini: ["斯威士兰", "Eswatini", 31.5, -26.5, false, 20, 4],
  uae: ["阿联酋", "UAE", 53.8, 23.4, false, 16, 4],
  pakistan: ["巴基斯坦", "Pakistan", 69.3, 30.4, false, -20, 4],
  myanmar: ["缅甸", "Myanmar", 96.0, 21.9, false, -18, 4],
  cambodia: ["柬埔寨", "Cambodia", 104.9, 12.6, false, 18, 4],
  brunei: ["文莱", "Brunei", 114.7, 4.5, false, 18, -6],
  uk: ["英国", "United Kingdom", -2, 54, true, -24, -8],
  ireland: ["爱尔兰", "Ireland", -8, 53, false, -18, 4],
  france: ["法国", "France", 2, 46.5, false, -14, 14],
  netherlands: ["荷兰", "Netherlands", 5.5, 52.5, false, 0, -12],
  belgium: ["比利时", "Belgium", 4.5, 50.6, false, -12, 10],
  germany: ["德国", "Germany", 10.5, 51, true, 24, 6],
  switzerland: ["瑞士", "Switzerland", 8.2, 46.8, false, 0, 14],
  austria: ["奥地利", "Austria", 14.5, 47.5, false, 14, 10],
  denmark: ["丹麦", "Denmark", 10, 56, false, 0, -12],
  norway: ["挪威", "Norway", 9, 62, false, -18, -6],
  sweden: ["瑞典", "Sweden", 16, 62, false, 0, -12],
  finland: ["芬兰", "Finland", 26, 64, true, 26, -6],
  spain: ["西班牙", "Spain", -4, 40, false, -16, 12],
  portugal: ["葡萄牙", "Portugal", -8, 39.5, false, -20, 4],
  italy: ["意大利", "Italy", 12.5, 42.5, false, 14, 12],
  poland: ["波兰", "Poland", 19, 52, false, 14, 4],
  estonia: ["爱沙尼亚", "Estonia", 25, 59, false, 18, 4],
  hungary: ["匈牙利", "Hungary", 19.5, 47.2, false, 16, 8],
  greece: ["希腊", "Greece", 22, 39, false, 12, 12],
  ukraine: ["乌克兰", "Ukraine", 31, 49, false, 16, 4],
  russia: ["俄罗斯", "Russia", 92, 62, false, 0, -14],
  turkey: ["土耳其", "Turkey", 35, 39, false, 0, 16],
  china: ["中国大陆", "China", 104, 35, true, 0, -20],
  hongkong: ["中国香港", "Hong Kong", 114.2, 22.3, false, 24, 6],
  "hong-kong": ["中国香港", "Hong Kong", 114.2, 22.3, false, 24, 6],
  japan: ["日本", "Japan", 138, 36, false, 22, 4],
  "south-korea": ["韩国", "South Korea", 127.8, 36.5, false, 0, -12],
  singapore: ["新加坡", "Singapore", 103.8, 1.3, true, -24, 16],
  india: ["印度", "India", 79, 22, false, 0, 16],
  indonesia: ["印度尼西亚", "Indonesia", 114, -2, false, 0, 16],
  malaysia: ["马来西亚", "Malaysia", 102, 4, false, -18, -8],
  thailand: ["泰国", "Thailand", 101, 15, false, -18, 4],
  vietnam: ["越南", "Vietnam", 108, 16, false, 18, 4],
  philippines: ["菲律宾", "Philippines", 122, 13, false, 20, 4],
  australia: ["澳大利亚", "Australia", 134, -25, true, 0, -18],
  newzealand: ["新西兰", "New Zealand", 172, -42, true, -26, 14],
  "new-zealand": ["新西兰", "New Zealand", 172, -42, true, -26, 14],
}

const inquiryRoutes = [
  {
    code: "ROUTE 01",
    title: "追踪一项全球政策如何落入本土课堂",
    question: "当 OECD 或世界银行推出新指标，国家与学校怎样借用、过滤与转译？",
    steps: [
      ["Global Education Governing Complex", "全球教育治理复合体"],
      ["Policy Brokerage", "政策中介"],
      ["Transfer Space", "转移空间"],
      ["Recontextualization", "再情境化"],
    ],
  },
  {
    code: "ROUTE 02",
    title: "判断一项教育干预究竟“有效”到何种程度",
    question: "从实验设计到清算中心评级，怎样识别因果净效应与情境边界？",
    steps: [
      ["Randomised Controlled Trials", "随机对照试验"],
      ["Meta-analysis", "元分析"],
      ["Evidence Standards", "证据标准"],
      ["Evidence-Informed Practice", "证据知情实践"],
    ],
  },
  {
    code: "ROUTE 03",
    title: "从模糊选题推进到经得起审查的研究设计",
    question: "研究问题如何决定质性、量化或混合路径，以及对应的效度检验？",
    steps: [
      ["Research Question", "研究问题"],
      ["Operationalization", "操作化"],
      ["Mixed Methods Research", "混合方法研究"],
      ["Internal Validity", "内部效度"],
    ],
  },
  {
    code: "ROUTE 04",
    title: "为批判性思维与创造力寻找合适测评工具",
    question: "纸笔测验、情境任务与专家量规各自捕捉到什么能力证据？",
    steps: [
      ["Higher-Order Thinking Skills", "高阶思维技能"],
      ["Critical Thinking", "批判性思维"],
      ["Halpern Critical Thinking Assessment", "HCTA 测评"],
      ["Authentic Assessment", "真实性评价"],
    ],
  },
]

const titleFor = (p) => p.frontmatter?.title ?? p.slug.split("/").pop()
const displayFor = (p) => p.frontmatter?.argument_display_title ?? titleFor(p)
const linksCount = (p) => (Array.isArray(p.links) ? p.links.length : Object.keys(p.links ?? {}).length)
const fmt = (n) => new Intl.NumberFormat("en-US").format(n || 0)

function renderAtlasSvg(findPage) {
  const renderNode = (node) => {
    const page = node.title ? findPage(node.title) : null
    const href = node.href ?? (page ? `/${page.slug}` : undefined)
    const isHub = node.kind === "hub"
    const isCounter = node.kind === "counter"
    const hBox = isHub ? 36 : 26
    const inner = h(
      "g",
      {
        class: `ev-mm-node${isCounter ? " is-counter" : ""}${isHub ? " is-hub-rect" : ""}`,
        "data-rm-node": node.key,
        "data-rm-layers": node.layers.join(" "),
        "data-rm-label": node.label,
        "data-rm-badge": node.badge,
        "data-rm-desc": node.desc,
        "data-rm-has-link": String(Boolean(href)),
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
    return href
      ? h(
          "a",
          {
            href,
            class: "internal ev-mm-link rm-map-link",
            "data-no-popover": "true",
            "data-rm-link": node.key,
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
      class: "ev-mindmap-svg ev-intl-svg rm-map-svg",
      viewBox: "0 0 1200 540",
      role: "group",
      "aria-label": "知识库六大研究专题与跨专题核心概念交互星图",
    },
    h(
      "defs",
      null,
      h(
        "linearGradient",
        { id: "rm-map-hub", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
        h("stop", { offset: "0%", "stop-color": "#b45335" }),
        h("stop", { offset: "100%", "stop-color": "#7d2d15" }),
      ),
      h(
        "marker",
        {
          id: "rm-map-arrow",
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
          id: "rm-map-counter-arrow",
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

    // Subtle 3-band backdrop: Macro Policy / Cross-Topic Bridges / Micro Pedagogy & Methods
    h(
      "g",
      { class: "ev-pipe-lanes" },
      h("rect", { x: 14, y: 12, width: 1172, height: 172, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 30, class: "ev-pipe-lane-title" }, "宏观政策与跨国治理层（Comparative · Governance · Evidence）"),
      h("rect", { x: 14, y: 196, width: 1172, height: 148, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 214, class: "ev-pipe-lane-title" }, "跨专题概念枢纽带（Cross-Cutting Conceptual Bridges）"),
      h("rect", { x: 14, y: 356, width: 1172, height: 172, rx: 10, class: "ev-pipe-lane" }),
      h("text", { x: 26, y: 374, class: "ev-pipe-lane-title" }, "课程、高阶素养与方法论层"),
    ),

    // Edges
    h(
      "g",
      { class: "ev-mm-edges ev-intl-edges rm-map-edges", fill: "none" },
      atlasEdges.map((edge) =>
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
          "data-rm-layers": edge.layers.join(" "),
          "marker-end":
            edge.kind === "counter" ? "url(#rm-map-counter-arrow)" : "url(#rm-map-arrow)",
        }),
      ),
    ),

    // Nodes
    atlasNodes.map(renderNode),
  )
}

export function renderResearchMapPage({ pages = [], displayClass, findPage }) {
  const wikiPages = pages.filter((p) => (p.slug ?? "").startsWith("wiki/"))
  const totalLinks = wikiPages.reduce((sum, p) => sum + linksCount(p), 0)

  // Compute inbound link counts across the vault to identify true gravitational hubs
  const inbound = new Map()
  for (const p of pages) {
    const targets = Array.isArray(p.links) ? p.links : Object.keys(p.links ?? {})
    for (const t of new Set(targets)) inbound.set(t, (inbound.get(t) ?? 0) + 1)
  }
  const degreeFor = (p) => (inbound.get(p.slug) ?? 0) + linksCount(p)

  // 7 Knowledge Object Types with live counts & top 6 hub entries each
  const typeStats = entryTypes.map((t) => {
    const pool = wikiPages.filter((p) => (p.slug ?? "").startsWith(t.prefix) && !p.slug.endsWith("/index"))
    const topHubs = [...pool]
      .sort((a, b) => degreeFor(b) - degreeFor(a) || titleFor(a).localeCompare(titleFor(b)))
      .slice(0, 6)
    return { ...t, count: pool.length, topHubs }
  })
  const totalTyped = typeStats.reduce((s, t) => s + t.count, 0) || 1

  // Regional Fact Archives computed dynamically from wiki/facts/<region>/
  // Normalize aliases (e.g. newzealand/new-zealand, hongkong/hong-kong) while preserving actual folder link
  const regionMap = new Map()
  for (const p of wikiPages) {
    const m = (p.slug ?? "").match(/^wiki\/facts\/([^/]+)\/(.+)$/)
    if (!m || m[2] === "index") continue
    const rawKey = m[1].toLowerCase()
    const canonKey = rawKey === "new-zealand" ? "newzealand" : rawKey === "hong-kong" ? "hongkong" : rawKey
    if (!regionMap.has(canonKey)) regionMap.set(canonKey, { key: rawKey, canonKey, list: [] })
    regionMap.get(canonKey).list.push(p)
  }
  const allRegions = [...regionMap.values()]
    .map(({ key, canonKey, list }) => {
      const meta = regionLabels[canonKey] ?? regionLabels[key] ?? [key.toUpperCase(), key, null, null]
      const [zh, en, lon, lat, showLabel = false, dx = 0, dy = -14] = meta
      const sorted = [...list].sort((a, b) => degreeFor(b) - degreeFor(a) || titleFor(a).localeCompare(titleFor(b)))
      const coords = lon != null && lat != null ? projLonLat(lon, lat) : null
      return {
        key,
        canonKey,
        zh,
        en,
        count: list.length,
        topEntries: sorted.slice(0, 6),
        coords,
        showLabel,
        dx,
        dy,
        isGeo: Boolean(coords),
      }
    })
    .sort((a, b) => b.count - a.count)

  const geoRegions = allRegions.filter((r) => r.isGeo)
  const supraRegions = allRegions.filter((r) => !r.isGeo)
  const defaultRegionKey = allRegions[0]?.canonKey ?? "us"

  return h(
    "div",
    {
      class: [displayClass, "knowledge-explore knowledge-topic-page rm-page"].filter(Boolean).join(" "),
      "data-rm-page": "true",
    },

    // --------------------------------------------------------------- Masthead Hero
    h(
      "header",
      { class: "rm-hero" },
      h(
        "div",
        { class: "rm-hero-copy" },
        h("p", { class: "rm-kicker", lang: "en" }, "Research Atlas · Knowledge Topology"),
        h("h1", null, "研究地图"),
        h(
          "p",
          null,
          "不是静态文件夹目录，而是这座教育研究知识库的实时导航星图：从六大核心专题进入概念网络，按七类知识对象定位高频枢纽，或沿国别档案与研究路线穿行。",
        ),
      ),
      h(
        "aside",
        { class: "rm-hero-meta" },
        h("strong", null, fmt(totalTyped)),
        h("span", null, `个核心条目 · ${fmt(totalLinks)} 条链接`),
        h("small", null, "6 大专题 · 7 类对象 · 多国现场"),
      ),
      // Proportional composition bar
      h(
        "div",
        { class: "rm-composition", "aria-label": "知识库七类条目构成比例" },
        h(
          "div",
          { class: "rm-comp-bar", "aria-hidden": "true" },
          typeStats.map((t) =>
            h("span", {
              key: t.key,
              style: { flexGrow: Math.max(t.count, 1), backgroundColor: t.color },
              title: `${t.label}：${t.count} 条`,
            }),
          ),
        ),
        h(
          "div",
          { class: "rm-comp-legend" },
          typeStats.map((t) =>
            h(
              "a",
              { href: t.href, class: "rm-comp-pill", key: t.key },
              h("i", { style: { backgroundColor: t.color }, "aria-hidden": "true" }),
              h("span", null, t.label),
              h("strong", null, fmt(t.count)),
            ),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §01 Constellation Atlas
    h(
      "section",
      { class: "ev-section rm-section" },
      h(
        "header",
        { class: "ev-head" },
        h(
          "div",
          null,
          h("span", { class: "ev-eyebrow" }, h("b", null, "§01"), "Topic Constellation"),
          h("h2", { id: "rm-constellation" }, "六大专题与跨领域概念星图"),
        ),
        h(
          "div",
          { class: "ev-head-side" },
          h("p", null, "点击深红枢纽进入专题页，悬停任意概念枢纽高亮其所串联的研究脉络。"),
        ),
      ),
      h(
        "div",
        { class: "ev-intl-stage rm-map", "data-rm-stage": "true", "data-active-layer": "all" },
        h(
          "div",
          { class: "ev-intl-toolbar" },
          h(
            "div",
            { class: "ev-intl-filters", role: "group", "aria-label": "星图视角筛选" },
            atlasLayers.map(([key, label, hint], index) =>
              h(
                "button",
                {
                  type: "button",
                  class: "ev-intl-filter",
                  "data-rm-layer": key,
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
            h("span", { class: "ev-intl-swatch is-hub" }, "专题入口"),
            h("span", { class: "ev-intl-swatch is-counter" }, "⇄ 核心批判张力"),
          ),
        ),
        h("div", { class: "ev-intl-scroll" }, renderAtlasSvg(findPage)),
        h(
          "div",
          { class: "ev-intl-inspector", "data-rm-inspector": "true", "aria-live": "polite" },
          h("span", { class: "ev-intl-inspector-badge", "data-rm-badge-out": "true" }, "星图导览"),
          h(
            "p",
            { "data-rm-desc-out": "true" },
            "悬停或聚焦任意节点高亮跨专题连接与说明，点击专题枢纽进入专题页，点击概念节点直接打开条目。",
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §02 7-Type Hub Explorer
    h(
      "section",
      { class: "ev-section rm-section" },
      h(
        "header",
        { class: "ev-head" },
        h(
          "div",
          null,
          h("span", { class: "ev-eyebrow" }, h("b", null, "§02"), "Knowledge Architecture"),
          h("h2", { id: "rm-architecture" }, "七类知识对象与高频枢纽"),
        ),
        h(
          "div",
          { class: "ev-head-side" },
          h("p", null, "切换条目类型，即时查看该类在研究中的定位及当前连接度最高的 6 个核心枢纽。"),
        ),
      ),
      h(
        "div",
        { class: "rm-type-explorer", "data-rm-type-tabs": "true" },
        h(
          "div",
          { class: "ev-intl-filters rm-type-tabs", role: "tablist", "aria-label": "选择知识对象类型" },
          typeStats.map((t, index) =>
            h(
              "button",
              {
                type: "button",
                role: "tab",
                class: "ev-intl-filter",
                "data-rm-type-tab": t.key,
                "aria-selected": String(index === 0),
                "aria-pressed": String(index === 0),
                key: t.key,
              },
              `${t.label} · ${fmt(t.count)}`,
            ),
          ),
        ),
        typeStats.map((t, index) =>
          h(
            "div",
            {
              class: "rm-type-panel",
              "data-rm-type-panel": t.key,
              hidden: index !== 0,
              key: t.key,
            },
            h(
              "div",
              { class: "rm-type-summary" },
              h("span", { class: "rm-card-meta" }, `${t.en.toUpperCase()} · ${fmt(t.count)} 条`),
              h("h3", null, `${t.label}库`),
              h("p", null, t.role),
              h("a", { href: t.href, class: "rm-portal-btn" }, `浏览全部${t.label} ↗`),
            ),
            h(
              "div",
              { class: "rm-hub-list" },
              t.topHubs.map((hub) =>
                h(
                  "a",
                  { href: `/${hub.slug}`, class: "internal rm-hub-item", key: hub.slug },
                  h("strong", null, displayFor(hub)),
                  h("span", null, `${degreeFor(hub)} 关联 ↗`),
                ),
              ),
            ),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §03 Inquiry Routes
    h(
      "section",
      { class: "ev-section rm-section" },
      h(
        "header",
        { class: "ev-head" },
        h(
          "div",
          null,
          h("span", { class: "ev-eyebrow" }, h("b", null, "§03"), "Guided Inquiry Routes"),
          h("h2", { id: "rm-routes" }, "四条问题驱动的穿行路线"),
        ),
        h(
          "div",
          { class: "ev-head-side" },
          h("p", null, "带着具体研究问题按序点读，把分散文献连成完整证据链。"),
        ),
      ),
      h(
        "div",
        { class: "rm-routes-grid" },
        inquiryRoutes.map((route) =>
          h(
            "article",
            { class: "rm-route-card", key: route.code },
            h("span", { class: "rm-card-meta" }, route.code),
            h("h3", null, route.title),
            h("p", null, route.question),
            h(
              "nav",
              { class: "rm-route-chain", "aria-label": `${route.title}推荐阅读链` },
              route.steps.map(([title, label], i) => {
                const page = findPage(title)
                const item = page
                  ? h("a", { href: `/${page.slug}`, class: "internal rm-route-chip", key: title }, label)
                  : h("span", { class: "rm-route-chip is-muted", key: title }, label)
                return i === 0 ? item : [h("i", { class: "rm-route-sep", "aria-hidden": "true" }, "→"), item]
              }),
            ),
          ),
        ),
      ),
    ),

    // --------------------------------------------------------------- §04 Interactive World Map
    allRegions.length > 0 &&
      h(
        "section",
        { class: "ev-section rm-section" },
        h(
          "header",
          { class: "ev-head" },
          h(
            "div",
            null,
            h("span", { class: "ev-eyebrow" }, h("b", null, "§04"), "Global Field Sites Atlas"),
            h("h2", { id: "rm-regions" }, "地理与制度现场"),
          ),
          h(
            "div",
            { class: "ev-head-side" },
            h("p", null, "点击地图上的国家坐标点或上方区域缩放，右侧实时呈现该国最高频事实条目。"),
          ),
        ),
        h(
          "div",
          {
            class: "ev-intl-stage rm-world-stage",
            "data-rm-world": "true",
            "data-world-zoom": "global",
            "data-selected-region": defaultRegionKey,
          },
          h(
            "div",
            { class: "ev-intl-toolbar" },
            h(
              "div",
              { class: "ev-intl-filters", role: "group", "aria-label": "世界地图区域缩放" },
              worldViews.map((v, i) =>
                h(
                  "button",
                  {
                    type: "button",
                    class: "ev-intl-filter",
                    "data-world-view": v.key,
                    "data-world-viewbox": v.viewBox,
                    "aria-pressed": String(i === 0),
                    key: v.key,
                  },
                  v.label,
                ),
              ),
            ),
            supraRegions.length > 0 &&
              h(
                "div",
                { class: "rm-world-supra", role: "group", "aria-label": "跨国与超国家档案" },
                h("span", { class: "rm-world-supra-label" }, "跨国 / 区域："),
                supraRegions.map((r) =>
                  h(
                    "button",
                    {
                      type: "button",
                      class: "rm-world-chip",
                      "data-world-select": r.canonKey,
                      "aria-pressed": String(r.canonKey === defaultRegionKey),
                      key: r.canonKey,
                    },
                    `${r.zh} · ${r.count}`,
                  ),
                ),
              ),
          ),
          h(
            "div",
            { class: "rm-world-grid" },
            h(
              "div",
              { class: "rm-world-canvas" },
              h(
                "svg",
                {
                  class: "rm-world-svg",
                  "data-world-svg": "true",
                  viewBox: "0 0 1000 480",
                  role: "group",
                  "aria-label": "教育研究事实档案世界互动地图",
                },
                // Subtle latitude/longitude graticule
                h(
                  "g",
                  { class: "rm-world-graticule", "aria-hidden": "true" },
                  [110, 210, 276, 376].map((y) => h("line", { x1: 0, y1: y, x2: 1000, y2: y })),
                  [167, 333, 500, 667, 833].map((x) => h("line", { x1: x, y1: 0, x2: x, y2: 480 })),
                ),
                // Landmasses
                h(
                  "g",
                  { class: "rm-world-land", "aria-hidden": "true" },
                  worldLandmasses.map((d, i) => h("path", { d, key: i })),
                ),
                // Country Proportional Bubbles
                h(
                  "g",
                  { class: "rm-world-pins" },
                  geoRegions.map((r) => {
                    const [x, y] = r.coords
                    const radius = Math.min(16.5, Math.max(5.5, 4.2 + Math.log2(r.count + 1) * 1.45))
                    const selected = r.canonKey === defaultRegionKey
                    return h(
                      "g",
                      {
                        class: `rm-world-pin${selected ? " is-selected" : ""}${r.showLabel ? " has-global-label" : ""}`,
                        "data-world-select": r.canonKey,
                        tabIndex: 0,
                        role: "button",
                        "aria-label": `${r.zh}（${r.en}）：${r.count} 条事实档案`,
                        key: r.canonKey,
                      },
                      h("title", null, `${r.zh}（${r.en}）· ${r.count} 条`),
                      r.count >= 30 &&
                        h("circle", { cx: x, cy: y, r: radius + 4.5, class: "rm-pin-halo" }),
                      h("circle", { cx: x, cy: y, r: radius, class: "rm-pin-dot" }),
                      h(
                        "text",
                        {
                          x: x + r.dx,
                          y: y + r.dy,
                          "text-anchor": "middle",
                          class: "rm-pin-label",
                        },
                        `${r.zh} ${r.count}`,
                      ),
                    )
                  }),
                ),
              ),
            ),
            // Right-hand Live Field-Site Detail Panel
            h(
              "aside",
              { class: "rm-world-detail", "aria-live": "polite" },
              allRegions.map((r) =>
                h(
                  "div",
                  {
                    class: "rm-world-panel",
                    "data-world-panel": r.canonKey,
                    hidden: r.canonKey !== defaultRegionKey,
                    key: r.canonKey,
                  },
                  h(
                    "header",
                    { class: "rm-world-panel-head" },
                    h("span", { class: "rm-card-meta", lang: "en" }, `${r.en.toUpperCase()} · ${r.count} 条档案`),
                    h("h3", null, r.zh),
                  ),
                  h(
                    "div",
                    { class: "rm-world-entries" },
                    r.topEntries.map((entry) =>
                      h(
                        "a",
                        { href: `/${entry.slug}`, class: "internal rm-world-entry", key: entry.slug },
                        h("strong", null, displayFor(entry)),
                        h("span", null, `${degreeFor(entry)} 关联 ↗`),
                      ),
                    ),
                  ),
                  h(
                    "a",
                    { href: `/wiki/facts/${r.key}`, class: "rm-portal-btn rm-world-portal" },
                    `进入${r.zh}全部档案（${r.count} 条） ↗`,
                  ),
                ),
              ),
            ),
          ),
          // Bottom Quick-Jump Rail for all geographic regions
          h(
            "div",
            { class: "rm-world-rail", "aria-label": "快速切换国家与地区" },
            geoRegions.map((r) =>
              h(
                "button",
                {
                  type: "button",
                  class: "rm-world-chip",
                  "data-world-select": r.canonKey,
                  "aria-pressed": String(r.canonKey === defaultRegionKey),
                  key: r.canonKey,
                },
                `${r.zh} · ${r.count}`,
              ),
            ),
          ),
        ),
      ),
  )
}

export const researchMapScript = `
function bindResearchMap() {
  const root = document.querySelector('[data-rm-page]')
  if (!root || root.dataset.bound) return
  root.dataset.bound = 'true'

  // 1. Constellation filter + hover spotlight + inspector
  const stage = root.querySelector('[data-rm-stage]')
  if (stage) {
    const filterButtons = [...stage.querySelectorAll('[data-rm-layer]')]
    const nodes = [...stage.querySelectorAll('[data-rm-node]')]
    const edges = [...stage.querySelectorAll('.rm-map-edges path')]
    const badgeOut = stage.querySelector('[data-rm-badge-out]')
    const descOut = stage.querySelector('[data-rm-desc-out]')
    const defaultBadge = badgeOut?.textContent ?? '星图导览'
    const defaultDesc = descOut?.textContent ?? ''

    const applyLayer = (layer) => {
      stage.dataset.activeLayer = layer
      filterButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.rmLayer === layer)))
      const isAll = layer === 'all'
      nodes.forEach((n) => n.classList.toggle('is-dimmed', !isAll && !(n.dataset.rmLayers || '').split(' ').includes(layer)))
      edges.forEach((e) => e.classList.toggle('is-dimmed', !isAll && !(e.dataset.rmLayers || '').split(' ').includes(layer)))
    }

    const focusNode = (key) => {
      if (!key) {
        stage.removeAttribute('data-hover-active')
        nodes.forEach((n) => n.classList.remove('is-connected'))
        edges.forEach((e) => e.classList.remove('is-connected'))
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
      stage.dataset.hoverActive = 'true'
      let activeEl = null
      nodes.forEach((n) => {
        const isRel = related.has(n.dataset.rmNode)
        n.classList.toggle('is-connected', isRel)
        if (n.dataset.rmNode === key) activeEl = n
      })
      if (activeEl && badgeOut && descOut) {
        badgeOut.textContent = activeEl.dataset.rmLabel + ' · ' + activeEl.dataset.rmBadge
        descOut.textContent = activeEl.dataset.rmDesc + (activeEl.dataset.rmHasLink === 'true' ? '（点击打开 ↗）' : '')
      }
    }

    filterButtons.forEach((btn) => btn.addEventListener('click', () => applyLayer(btn.dataset.rmLayer)))
    stage.addEventListener('pointerover', (event) => {
      const node = event.target.closest('[data-rm-node]')
      if (node) focusNode(node.dataset.rmNode)
    })
    stage.addEventListener('pointerleave', () => {
      const focused = document.activeElement?.closest('[data-rm-link]')?.dataset.rmLink
      focusNode(focused || null)
    })
    stage.addEventListener('focusin', (event) => {
      const linkEl = event.target.closest('[data-rm-link]')
      if (linkEl) focusNode(linkEl.dataset.rmLink)
    })
    stage.addEventListener('focusout', (event) => {
      if (!stage.contains(event.relatedTarget)) focusNode(null)
    })
  }

  // 2. 7-type Hub Explorer tabs
  const tabWrap = root.querySelector('[data-rm-type-tabs]')
  if (tabWrap) {
    const tabs = [...tabWrap.querySelectorAll('[data-rm-type-tab]')]
    const panels = [...tabWrap.querySelectorAll('[data-rm-type-panel]')]
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.rmTypeTab
        tabs.forEach((t) => {
          const active = t === tab
          t.setAttribute('aria-selected', String(active))
          t.setAttribute('aria-pressed', String(active))
        })
        panels.forEach((p) => { p.hidden = p.dataset.rmTypePanel !== key })
      })
    })
  }

  // 3. Interactive World Map (zoom presets + pin/chip selection)
  const world = root.querySelector('[data-rm-world]')
  if (world) {
    const svg = world.querySelector('[data-world-svg]')
    const viewButtons = [...world.querySelectorAll('[data-world-view]')]
    const selectors = [...world.querySelectorAll('[data-world-select]')]
    const panels = [...world.querySelectorAll('[data-world-panel]')]

    const selectRegion = (key) => {
      if (!key) return
      world.dataset.selectedRegion = key
      selectors.forEach((el) => {
        const active = el.dataset.worldSelect === key
        el.classList.toggle('is-selected', active)
        if (el.tagName === 'BUTTON') el.setAttribute('aria-pressed', String(active))
      })
      panels.forEach((p) => { p.hidden = p.dataset.worldPanel !== key })
    }

    viewButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const zoomKey = btn.dataset.worldView
        const vb = btn.dataset.worldViewbox
        if (svg && vb) svg.setAttribute('viewBox', vb)
        world.dataset.worldZoom = zoomKey
        viewButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      })
    })

    selectors.forEach((el) => {
      el.addEventListener('click', () => selectRegion(el.dataset.worldSelect))
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          selectRegion(el.dataset.worldSelect)
        }
      })
    })
  }
}
document.addEventListener('nav', bindResearchMap)
bindResearchMap()
`

export const researchMapCss = `
body[data-slug="wiki/research-map"] .breadcrumb-container,
body[data-slug="wiki/research-map"] .article-title,
body[data-slug="wiki/research-map"] .reading-tools,
body[data-slug="wiki/research-map"] #quartz-body .center > article,
body[data-slug="wiki/research-map"] #quartz-body .center > hr { display: none !important; }
body[data-slug="wiki/research-map"] #quartz-body .page-header { margin: 0 !important; }

body[data-slug="wiki/research-map"] .rm-page {
  --ev-ink: #1c1611;
  --ev-body: #3a2f25;
  --ev-muted: #5c4c3e;
  --ev-accent: #8f371d;
  --rm-control: #fffdf8;
  --rm-control-border: #cbb79d;
  --rm-on-accent: #fffdf8;
  --rm-counter: #e5ecef;
  --rm-counter-border: #92aab5;
  --rm-ocean: #f9f5ee;
  --ev-card-bg: #f3eadc;
  --ev-border: #d4c2aa;
  --ev-hairline: #dacab5;
  display: flex !important;
  flex-direction: column !important;
  gap: 2rem !important;
  color: var(--ev-ink) !important;
  padding-bottom: 1.5rem !important;
}

/* This page lives under wiki/, outside the explore/ theme rules. */
:root[saved-theme="dark"] body[data-slug="wiki/research-map"] .rm-page {
  --ev-ink: var(--ed-ink);
  --ev-body: var(--ed-body);
  --ev-muted: var(--ed-muted);
  --ev-accent: var(--ed-primary-active);
  --ev-card-bg: var(--ed-surface-soft);
  --ev-border: var(--ed-hairline-strong);
  --ev-hairline: var(--ed-hairline-strong);
  --rm-control: var(--ed-canvas);
  --rm-control-border: #786754;
  --rm-on-accent: var(--ed-on-dark);
  --rm-inspector: var(--ed-surface);
  --rm-badge: var(--ed-primary-soft);

  --rm-concepts: var(--ed-primary);
  --rm-arguments: #ffad87;
  --rm-facts: var(--ed-gold);
  --rm-persons: #efca85;
  --rm-theories: #abd0dc;
  --rm-methods: #699daf;
  --rm-instruments: #bc9c7b;

  --rm-lane: var(--ed-surface);
  --rm-lane-border: var(--ed-hairline-strong);
  --rm-node: var(--ed-surface-card);
  --rm-node-border: var(--rm-control-border);
  --rm-counter: #20363e;
  --rm-counter-border: #6792a3;
  --rm-counter-ink: #c4e2ef;
  --rm-bridge: var(--ed-primary);
  --rm-hub-border: var(--ed-primary);

  --rm-ocean: var(--ed-canvas);
  --rm-grid: var(--ed-hairline-strong);
  --rm-land: #4c4237;
  --rm-coast: #87735e;
  --rm-pin: var(--ed-primary-active);
  --rm-pin-active: #ffdb9b;
  --rm-pin-halo: var(--ed-primary-ring);
  --rm-pin-selected: var(--ed-primary-border);
  --rm-pin-ink: var(--ed-ink);
  --rm-detail: var(--ed-surface);
  --rm-entry: var(--ed-surface-soft);
  --rm-entry-border: var(--ed-hairline-strong);
}

/* Masthead Hero + Composition Bar */
body[data-slug="wiki/research-map"] .rm-hero {
  display: grid !important;
  grid-template-columns: minmax(0, 1.6fr) minmax(220px, 0.45fr) !important;
  align-items: end !important;
  gap: 0.9rem 2rem !important;
  padding: 0.15rem 0 1.15rem !important;
  border-bottom: 1px solid var(--ev-border) !important;
}
body[data-slug="wiki/research-map"] .rm-kicker {
  margin: 0 0 0.25rem !important;
  font-family: var(--codeFont) !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  letter-spacing: 0.12em !important;
  color: var(--ev-accent) !important;
  text-transform: uppercase !important;
}
body[data-slug="wiki/research-map"] .rm-hero-copy h1 {
  margin: 0 0 0.35rem !important;
  font-family: var(--headerFont) !important;
  font-size: clamp(1.7rem, 2.5vw, 2.15rem) !important;
  line-height: 1.18 !important;
  color: var(--ev-ink) !important;
}
body[data-slug="wiki/research-map"] .rm-hero-copy p:not(.rm-kicker) {
  margin: 0 !important;
  font-size: 0.92rem !important;
  line-height: 1.6 !important;
  color: var(--ev-body) !important;
}
body[data-slug="wiki/research-map"] .rm-hero-meta {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-end !important;
  text-align: right !important;
  gap: 2px !important;
}
body[data-slug="wiki/research-map"] .rm-hero-meta strong {
  font-family: var(--headerFont) !important;
  font-size: 2.15rem !important;
  line-height: 1 !important;
  color: var(--ev-accent) !important;
  font-variant-numeric: tabular-nums !important;
}
body[data-slug="wiki/research-map"] .rm-hero-meta span { font-size: 12px !important; font-weight: 600 !important; color: var(--ev-ink) !important; }
body[data-slug="wiki/research-map"] .rm-hero-meta small {
  margin-top: 4px !important;
  padding-top: 4px !important;
  border-top: 1px solid var(--ev-hairline) !important;
  font-family: var(--codeFont) !important;
  font-size: 11px !important;
  color: var(--ev-muted) !important;
}

body[data-slug="wiki/research-map"] .rm-composition {
  grid-column: 1 / -1 !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
  padding-top: 0.65rem !important;
  border-top: 1px solid var(--ev-hairline) !important;
}
body[data-slug="wiki/research-map"] .rm-comp-bar {
  display: flex !important;
  height: 8px !important;
  border-radius: 999px !important;
  overflow: hidden !important;
  gap: 2px !important;
}
body[data-slug="wiki/research-map"] .rm-comp-legend {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 8px 16px !important;
}
body[data-slug="wiki/research-map"] .rm-comp-pill {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  font-size: 12.5px !important;
  color: var(--ev-ink) !important;
  background: none !important;
  padding: 0 !important;
  text-decoration: none !important;
}
body[data-slug="wiki/research-map"] .rm-comp-pill i { width: 8px !important; height: 8px !important; border-radius: 999px !important; display: inline-block !important; }
body[data-slug="wiki/research-map"] .rm-comp-pill strong { font-family: var(--codeFont) !important; font-size: 12px !important; color: var(--ev-muted) !important; font-variant-numeric: tabular-nums !important; }
body[data-slug="wiki/research-map"] .rm-comp-pill:hover span,
body[data-slug="wiki/research-map"] .rm-comp-pill:hover strong { color: var(--ev-accent) !important; }

/* Reuse Flour & Terracotta SVG stage tokens on wiki/research-map */
body[data-slug="wiki/research-map"] .ev-head {
  display: flex !important;
  align-items: flex-end !important;
  justify-content: space-between !important;
  gap: 12px 24px !important;
  padding-bottom: 8px !important;
  border-bottom: 1px solid var(--ev-hairline) !important;
}
body[data-slug="wiki/research-map"] .ev-eyebrow { display: inline-flex !important; gap: 6px !important; font-family: var(--codeFont) !important; font-size: 11px !important; font-weight: 700 !important; letter-spacing: 0.1em !important; color: var(--ev-muted) !important; text-transform: uppercase !important; }
body[data-slug="wiki/research-map"] .ev-eyebrow b { color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .ev-head h2 { margin: 2px 0 0 !important; font-family: var(--headerFont) !important; font-size: 1.35rem !important; color: var(--ev-ink) !important; }
body[data-slug="wiki/research-map"] .ev-head-side p { margin: 0 !important; font-size: 12.5px !important; color: var(--ev-muted) !important; text-align: right !important; }

body[data-slug="wiki/research-map"] .rm-section { display: flex !important; flex-direction: column !important; gap: 12px !important; }
body[data-slug="wiki/research-map"] .ev-intl-stage {
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
  padding: 14px 16px 12px !important;
  background: var(--ev-card-bg) !important;
  border: 1px solid var(--ev-border) !important;
  border-left: 3px solid var(--ev-accent) !important;
  border-radius: 10px !important;
}
body[data-slug="wiki/research-map"] .ev-intl-toolbar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 8px 14px !important; padding-bottom: 10px !important; border-bottom: 1px solid var(--ev-hairline) !important; }
body[data-slug="wiki/research-map"] .ev-intl-filters { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; }
body[data-slug="wiki/research-map"] .ev-intl-filter {
  appearance: none !important;
  padding: 4px 11px !important;
  border-radius: 999px !important;
  border: 1px solid var(--rm-control-border) !important;
  background: var(--rm-control) !important;
  color: var(--ev-ink) !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
}
body[data-slug="wiki/research-map"] .ev-intl-filter:hover { border-color: var(--ev-accent) !important; color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .ev-intl-filter[aria-pressed="true"] { background: var(--ev-accent) !important; border-color: var(--ev-accent) !important; color: var(--rm-on-accent) !important; }
body[data-slug="wiki/research-map"] .ev-intl-legend { display: flex !important; gap: 10px !important; font-size: 11px !important; color: var(--ev-muted) !important; }
body[data-slug="wiki/research-map"] .ev-intl-swatch { display: inline-flex !important; align-items: center !important; gap: 5px !important; font-weight: 600 !important; }
body[data-slug="wiki/research-map"] .ev-intl-swatch::before { content: "" !important; width: 10px !important; height: 10px !important; border-radius: 3px !important; display: inline-block !important; }
body[data-slug="wiki/research-map"] .ev-intl-swatch.is-hub::before { background: linear-gradient(135deg, #b45335, #7d2d15) !important; border-radius: 999px !important; }
body[data-slug="wiki/research-map"] .ev-intl-swatch.is-counter::before { background: var(--rm-counter) !important; border: 1px solid var(--rm-counter-border) !important; }
body[data-slug="wiki/research-map"] .ev-intl-scroll { width: 100% !important; overflow-x: auto !important; }
body[data-slug="wiki/research-map"] .rm-map-svg { width: 100% !important; min-width: 820px !important; height: auto !important; display: block !important; }
body[data-slug="wiki/research-map"] .ev-pipe-lane { fill: var(--rm-lane, rgba(255, 253, 248, 0.52)) !important; stroke: var(--rm-lane-border, #dfd0bc) !important; stroke-width: 1 !important; }
body[data-slug="wiki/research-map"] .ev-pipe-lane-title { fill: var(--ev-accent) !important; font-family: var(--codeFont) !important; font-size: 10.5px !important; font-weight: 700 !important; }
body[data-slug="wiki/research-map"] .rm-map-edges path { stroke: #b59b7d !important; stroke-width: 1.35 !important; stroke-dasharray: 4 3 !important; transition: opacity 160ms ease, stroke-width 160ms ease !important; }
body[data-slug="wiki/research-map"] .rm-map-edges path.is-bridge { stroke: var(--rm-bridge, #a3472b) !important; stroke-width: 1.5 !important; }
body[data-slug="wiki/research-map"] .rm-map-edges path.is-counter { stroke: #7c97a3 !important; stroke-dasharray: 3 3 !important; }
body[data-slug="wiki/research-map"] .ev-mm-pill { fill: var(--rm-node, #fffdf8) !important; stroke: var(--rm-node-border, #c4ae92) !important; stroke-width: 1.2 !important; transition: fill 140ms ease, stroke 140ms ease !important; }
body[data-slug="wiki/research-map"] .ev-mm-label { fill: var(--ev-ink) !important; font-size: 11px !important; font-weight: 600 !important; font-family: var(--bodyFont) !important; }
body[data-slug="wiki/research-map"] .ev-mm-hub-pill { fill: url(#rm-map-hub) !important; stroke: var(--rm-hub-border, #7d2d15) !important; stroke-width: 1.2 !important; }
body[data-slug="wiki/research-map"] .ev-mm-hub-label { fill: #fffdf8 !important; font-family: var(--headerFont) !important; font-size: 13px !important; font-weight: 700 !important; }
body[data-slug="wiki/research-map"] .ev-mm-node.is-counter .ev-mm-pill { fill: var(--rm-counter) !important; stroke: var(--rm-counter-border) !important; }
body[data-slug="wiki/research-map"] .ev-mm-node.is-counter .ev-mm-label { fill: var(--rm-counter-ink, #1f3c47) !important; }
body[data-slug="wiki/research-map"] .ev-mm-link:hover .ev-mm-pill { fill: var(--ev-accent) !important; stroke: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .ev-mm-link:hover .ev-mm-label { fill: var(--rm-on-accent) !important; }
body[data-slug="wiki/research-map"] .ev-mm-link:hover .ev-mm-node.is-counter .ev-mm-pill { fill: #244653 !important; stroke: var(--rm-counter-ink, #244653) !important; }
body[data-slug="wiki/research-map"] .ev-mm-link:hover .ev-mm-node.is-counter .ev-mm-label { fill: #fffdf8 !important; }
body[data-slug="wiki/research-map"] .rm-map .is-dimmed { opacity: 0.18 !important; }
body[data-slug="wiki/research-map"] .rm-map[data-hover-active="true"] [data-rm-node]:not(.is-connected) { opacity: 0.24 !important; }
body[data-slug="wiki/research-map"] .rm-map[data-hover-active="true"] .rm-map-edges path:not(.is-connected) { opacity: 0.12 !important; }
body[data-slug="wiki/research-map"] .rm-map[data-hover-active="true"] .rm-map-edges path.is-connected { opacity: 1 !important; stroke-width: 2.2 !important; }
body[data-slug="wiki/research-map"] .rm-map[data-hover-active="true"] [data-rm-node].is-connected { opacity: 1 !important; }
body[data-slug="wiki/research-map"] .rm-map [data-rm-node] { transition: opacity 160ms ease !important; }
body[data-slug="wiki/research-map"] .ev-intl-inspector { display: flex !important; align-items: baseline !important; gap: 10px !important; padding: 8px 12px !important; border-radius: 8px !important; background: var(--rm-inspector, rgba(255, 253, 248, 0.78)) !important; border: 1px solid var(--ev-hairline) !important; min-height: 38px !important; }
body[data-slug="wiki/research-map"] .ev-intl-inspector-badge { flex-shrink: 0 !important; padding: 2px 8px !important; border-radius: 999px !important; background: var(--rm-badge, rgba(163, 71, 43, 0.1)) !important; color: var(--ev-accent) !important; font-size: 11px !important; font-weight: 700 !important; white-space: nowrap !important; }
body[data-slug="wiki/research-map"] .ev-intl-inspector p { margin: 0 !important; font-size: 12px !important; line-height: 1.5 !important; color: var(--ev-body) !important; }

/* §02 7-Type Hub Explorer */
body[data-slug="wiki/research-map"] .rm-type-explorer {
  display: flex !important;
  flex-direction: column !important;
  gap: 12px !important;
  padding: 14px 16px !important;
  background: var(--ev-card-bg) !important;
  border: 1px solid var(--ev-border) !important;
  border-radius: 10px !important;
}
body[data-slug="wiki/research-map"] .rm-type-panel {
  display: grid !important;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr) !important;
  gap: 16px !important;
  padding-top: 10px !important;
  border-top: 1px solid var(--ev-hairline) !important;
}
body[data-slug="wiki/research-map"] .rm-type-panel[hidden] { display: none !important; }
body[data-slug="wiki/research-map"] .rm-type-summary { display: flex !important; flex-direction: column !important; gap: 6px !important; }
body[data-slug="wiki/research-map"] .rm-card-meta { font-family: var(--codeFont) !important; font-size: 10.5px !important; font-weight: 700 !important; letter-spacing: 0.08em !important; color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .rm-type-summary h3 { margin: 0 !important; font-family: var(--headerFont) !important; font-size: 1.15rem !important; }
body[data-slug="wiki/research-map"] .rm-type-summary p { margin: 0 !important; font-size: 13px !important; line-height: 1.6 !important; color: var(--ev-body) !important; }
body[data-slug="wiki/research-map"] .rm-portal-btn {
  align-self: flex-start !important;
  margin-top: 6px !important;
  padding: 5px 12px !important;
  border-radius: 999px !important;
  background: var(--ev-accent) !important;
  color: var(--rm-on-accent) !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  text-decoration: none !important;
}
body[data-slug="wiki/research-map"] .rm-hub-list { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
body[data-slug="wiki/research-map"] .rm-hub-item {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding: 8px 11px !important;
  border-radius: 8px !important;
  background: var(--rm-control) !important;
  border: 1px solid var(--ev-hairline) !important;
  color: var(--ev-ink) !important;
  text-decoration: none !important;
}
body[data-slug="wiki/research-map"] .rm-hub-item:hover { border-color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .rm-hub-item strong { font-size: 13px !important; font-weight: 600 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
body[data-slug="wiki/research-map"] .rm-hub-item span { flex-shrink: 0 !important; font-family: var(--codeFont) !important; font-size: 11px !important; color: var(--ev-accent) !important; }

/* §03 Inquiry Routes */
body[data-slug="wiki/research-map"] .rm-routes-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; }
body[data-slug="wiki/research-map"] .rm-route-card {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  padding: 0.95rem 1.05rem !important;
  background: var(--ev-card-bg) !important;
  border: 1px solid var(--ev-border) !important;
  border-radius: 9px !important;
}
body[data-slug="wiki/research-map"] .rm-route-card h3 { margin: 0 !important; font-family: var(--headerFont) !important; font-size: 1rem !important; }
body[data-slug="wiki/research-map"] .rm-route-card p { margin: 0 !important; font-size: 12.5px !important; line-height: 1.55 !important; color: var(--ev-body) !important; }
body[data-slug="wiki/research-map"] .rm-route-chain { display: flex !important; flex-wrap: wrap !important; align-items: center !important; gap: 5px !important; margin-top: auto !important; padding-top: 8px !important; border-top: 1px solid var(--ev-hairline) !important; }
body[data-slug="wiki/research-map"] .rm-route-chip {
  padding: 2px 9px !important;
  border-radius: 999px !important;
  background: var(--rm-control) !important;
  border: 1px solid var(--rm-control-border) !important;
  color: var(--ev-ink) !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  text-decoration: none !important;
}
body[data-slug="wiki/research-map"] .rm-route-chip:hover { border-color: var(--ev-accent) !important; color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .rm-route-sep { font-style: normal !important; font-size: 11px !important; color: var(--ev-muted) !important; }

/* §04 Interactive World Map */
body[data-slug="wiki/research-map"] .rm-world-supra {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  gap: 6px !important;
}
body[data-slug="wiki/research-map"] .rm-world-supra-label {
  font-size: 11.5px !important;
  font-weight: 600 !important;
  color: var(--ev-muted) !important;
}
body[data-slug="wiki/research-map"] .rm-world-chip {
  appearance: none !important;
  padding: 3px 10px !important;
  border-radius: 999px !important;
  border: 1px solid var(--rm-control-border) !important;
  background: var(--rm-control) !important;
  color: var(--ev-ink) !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease !important;
}
body[data-slug="wiki/research-map"] .rm-world-chip:hover {
  border-color: var(--ev-accent) !important;
  color: var(--ev-accent) !important;
}
body[data-slug="wiki/research-map"] .rm-world-chip[aria-pressed="true"],
body[data-slug="wiki/research-map"] .rm-world-chip.is-selected {
  background: var(--ev-accent) !important;
  border-color: var(--ev-accent) !important;
  color: var(--rm-on-accent) !important;
}

body[data-slug="wiki/research-map"] .rm-world-grid {
  display: grid !important;
  grid-template-columns: minmax(0, 1.85fr) minmax(280px, 1fr) !important;
  gap: 14px !important;
  align-items: stretch !important;
}
body[data-slug="wiki/research-map"] .rm-world-canvas {
  border-radius: 8px !important;
  background: var(--rm-ocean) !important;
  border: 1px solid var(--ev-hairline) !important;
  overflow: hidden !important;
  display: flex !important;
  align-items: center !important;
}
body[data-slug="wiki/research-map"] .rm-world-svg {
  width: 100% !important;
  height: auto !important;
  display: block !important;
}
body[data-slug="wiki/research-map"] .rm-world-graticule line {
  stroke: var(--rm-grid, #e6dac8) !important;
  stroke-width: 0.7 !important;
  stroke-dasharray: 3 4 !important;
}
body[data-slug="wiki/research-map"] .rm-world-land path {
  fill: var(--rm-land, #e8dcc8) !important;
  stroke: var(--rm-coast, #cab69a) !important;
  stroke-width: 0.8 !important;
  stroke-linejoin: round !important;
}
body[data-slug="wiki/research-map"] .rm-world-pin { cursor: pointer !important; outline: none !important; }
body[data-slug="wiki/research-map"] .rm-pin-halo {
  fill: var(--rm-pin-halo, rgba(143, 55, 29, 0.14)) !important;
  transition: r 160ms ease, fill 160ms ease !important;
}
body[data-slug="wiki/research-map"] .rm-pin-dot {
  fill: var(--rm-pin, #b45335) !important;
  stroke: var(--rm-control) !important;
  stroke-width: 1.4 !important;
  transition: fill 140ms ease, transform 140ms ease !important;
}
body[data-slug="wiki/research-map"] .rm-world-pin:hover .rm-pin-dot,
body[data-slug="wiki/research-map"] .rm-world-pin.is-selected .rm-pin-dot {
  fill: var(--rm-pin-active, #7d2d15) !important;
  stroke-width: 2 !important;
}
body[data-slug="wiki/research-map"] .rm-world-pin.is-selected .rm-pin-halo {
  fill: var(--rm-pin-selected, rgba(143, 55, 29, 0.28)) !important;
}
body[data-slug="wiki/research-map"] .rm-pin-label {
  fill: var(--rm-pin-ink, #2c2117) !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  font-family: var(--bodyFont) !important;
  paint-order: stroke !important;
  stroke: var(--rm-ocean) !important;
  stroke-width: 3px !important;
  stroke-linejoin: round !important;
  pointer-events: none !important;
  opacity: 0 !important;
  transition: opacity 140ms ease !important;
}
body[data-slug="wiki/research-map"] .rm-world-pin.has-global-label .rm-pin-label,
body[data-slug="wiki/research-map"] .rm-world-pin:hover .rm-pin-label,
body[data-slug="wiki/research-map"] .rm-world-pin.is-selected .rm-pin-label {
  opacity: 1 !important;
}
body[data-slug="wiki/research-map"] .rm-world-stage[data-world-zoom="europe"] .rm-pin-label {
  font-size: 4.5px !important;
  stroke-width: 1.2px !important;
  opacity: 1 !important;
}
body[data-slug="wiki/research-map"] .rm-world-stage[data-world-zoom="europe"] .rm-pin-dot {
  stroke-width: 0.7 !important;
}
body[data-slug="wiki/research-map"] .rm-world-stage[data-world-zoom="apac"] .rm-pin-label {
  font-size: 7px !important;
  stroke-width: 2px !important;
  opacity: 1 !important;
}
body[data-slug="wiki/research-map"] .rm-world-stage[data-world-zoom="americas"] .rm-pin-label {
  font-size: 8px !important;
  stroke-width: 2.2px !important;
  opacity: 1 !important;
}

body[data-slug="wiki/research-map"] .rm-world-detail {
  display: flex !important;
  flex-direction: column !important;
  padding: 12px 14px !important;
  border-radius: 8px !important;
  background: var(--rm-detail, rgba(255, 253, 248, 0.85)) !important;
  border: 1px solid var(--ev-hairline) !important;
}
body[data-slug="wiki/research-map"] .rm-world-panel {
  display: flex !important;
  flex-direction: column !important;
  gap: 8px !important;
  height: 100% !important;
}
body[data-slug="wiki/research-map"] .rm-world-panel[hidden] { display: none !important; }
body[data-slug="wiki/research-map"] .rm-world-panel-head h3 {
  margin: 2px 0 0 !important;
  font-family: var(--headerFont) !important;
  font-size: 1.2rem !important;
  color: var(--ev-ink) !important;
}
body[data-slug="wiki/research-map"] .rm-world-entries {
  display: flex !important;
  flex-direction: column !important;
  gap: 5px !important;
  margin-top: 2px !important;
}
body[data-slug="wiki/research-map"] .rm-world-entry {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding: 6px 9px !important;
  border-radius: 7px !important;
  background: var(--rm-entry, #f6efe3) !important;
  border: 1px solid var(--rm-entry-border, #e2d5c1) !important;
  color: var(--ev-ink) !important;
  text-decoration: none !important;
  font-size: 12.5px !important;
}
body[data-slug="wiki/research-map"] .rm-world-entry:hover { border-color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .rm-world-entry strong { font-weight: 600 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
body[data-slug="wiki/research-map"] .rm-world-entry span { flex-shrink: 0 !important; font-family: var(--codeFont) !important; font-size: 10.5px !important; color: var(--ev-accent) !important; }
body[data-slug="wiki/research-map"] .rm-world-portal { margin-top: auto !important; }
body[data-slug="wiki/research-map"] .rm-world-rail {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 6px !important;
  padding-top: 8px !important;
  border-top: 1px solid var(--ev-hairline) !important;
}

@media (max-width: 1000px) {
  body[data-slug="wiki/research-map"] .rm-type-panel,
  body[data-slug="wiki/research-map"] .rm-routes-grid,
  body[data-slug="wiki/research-map"] .rm-world-grid { grid-template-columns: 1fr !important; }
}
@media (max-width: 640px) {
  body[data-slug="wiki/research-map"] .rm-hero,
  body[data-slug="wiki/research-map"] .rm-hub-list { grid-template-columns: 1fr !important; }
}
`
