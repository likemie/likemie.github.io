import { h } from "preact"

const paths = [
  {
    id: "practice",
    label: "记忆与练习",
    question: "学过的内容，隔几天还能想起来吗？",
    note: "从分散练习入手，比较复习的间隔、提取知识的机会以及不同题型的排列方式。",
    entries: [
      ["Spaced Practice", "分散练习"],
      ["Practice Testing and Retrieval", "练习测验与提取练习"],
      ["Interleaved Practice", "交错练习"],
      ["Working Memory", "工作记忆"],
      ["Self Explanation", "自我解释"],
      ["Transfer Strategies", "迁移策略"],
    ],
  },
  {
    id: "guidance",
    label: "示范与探究",
    question: "什么时候给学生看完整解法？",
    note: "对照初学者与熟练者的需要，再读先尝试解题、后听教师讲解的研究。",
    entries: [
      ["Worked Examples", "样例学习"],
      ["Cognitive Load Theory", "认知负荷理论"],
      ["Expertise Reversal Effect", "专业知识反转效应"],
      ["Scaffolding", "教学脚手架"],
      ["Productive Failure", "生产性失败"],
      ["Inquiry-Based Learning", "探究式学习"],
    ],
  },
  {
    id: "dialogue",
    label: "对话与合作",
    question: "怎样让学生用得上同伴的解释？",
    note: "拼图法给每位成员分配不同的材料，交互教学让师生轮流主持阅读讨论。两种组织方式可以对读。",
    entries: [
      ["Cooperative Learning", "合作学习"],
      ["Social Interdependence Theory", "社会互赖理论"],
      ["Jigsaw", "拼图法"],
      ["Reciprocal Teaching", "交互教学"],
      ["Revoicing", "话语重铸"],
      ["Zone of Proximal Development", "最近发展区"],
    ],
  },
  {
    id: "feedback",
    label: "反馈与自评",
    question: "学生拿到反馈后，怎样决定下一步？",
    note: "从一次作业的反馈出发，读教师怎样了解学生的困难，以及学生怎样依据标准检查自己的学习。",
    entries: [
      ["Feedback", "教学反馈"],
      ["Formative Assessment", "形成性评价"],
      ["Peer Assessment", "同伴互评"],
      ["Student Self-Assessment", "学生自我评价"],
      ["Metacognition", "元认知"],
      ["Self-Monitoring in Learning", "学习自我监控"],
    ],
  },
]

const observations = [
  [
    "Stallings Classroom Observation System",
    "Stallings",
    "课堂时间",
    "按时间抽样，记录师生当时在做什么。",
  ],
  [
    "Flanders Interaction Analysis Categories",
    "FIAC",
    "课堂言语",
    "对师生发言逐次编码，考察言语互动的次序。",
  ],
  [
    "Classroom Assessment Scoring System",
    "CLASS",
    "师生互动",
    "观察情感支持、课堂组织和教学支持。",
  ],
  [
    "Teach Classroom Observation Tool",
    "Teach",
    "教学实践",
    "结合时间快照与行为评分，考察课堂文化和教学指导。",
  ],
]

const readings = [
  [
    "Argument_Zhang_2022_EPR",
    "L. Zhang et al. (2022)",
    "科学教学中的显性指导",
    "作者如何用样例学习研究讨论初学者所需的指导？",
  ],
  [
    "Argument_Lazonder_2016_RER",
    "Lazonder & Harmsen (2016)",
    "探究时需要多少指导？",
    "这项元分析分别考察学生当场的任务表现和事后的学习成果。",
  ],
  [
    "Argument_Kremers_2014_CooperativeLearning",
    "Kremers (2014)",
    "合作学习的课堂条件",
    "从拼图法和角色轮换读起，考察教师在小组活动中的工作。",
  ],
  [
    "Argument_Hattie_2005_ACER",
    "Hattie (2005)",
    "教师怎样使用评价证据？",
    "以新西兰 asTTle 为例，读教师怎样利用评价结果判断下一步教什么。",
  ],
]

export const curriculumTopic = {
  key: "curriculum",
  eyebrow: "Learning Sciences & Classroom Teaching",
  title: "学习科学与课堂教学",
  body: "从学生怎样记住、理解和解释所学内容出发，查阅课堂教学策略、观察工具与相关研究。",
  questions: paths.map((path) => path.question),
  anchors: [
    ...paths.flatMap((path) => path.entries.map(([title]) => title)),
    "Classroom Observation",
    "Three Basic Dimensions of Teaching Quality",
    ...observations.map(([title]) => title),
    ...readings.map(([title]) => title),
  ],
}

export function renderCurriculumPage({ displayClass, findPage, hrefFor }) {
  function entry(title, label, className = "") {
    const page = findPage(title)
    return page && h("a", { class: "internal " + className, href: hrefFor(page) }, label)
  }

  function sectionHead(id, name, title) {
    return h(
      "header",
      { class: "ls-section-head" },
      h("span", { class: "ls-label", lang: "en" }, name),
      h("h2", { id }, title),
    )
  }

  const navItems = [
    ["paths", "阅读路径"],
    ["observe", "课堂观察"],
    ["readings", "研究文献"],
  ]
  return h(
    "section",
    { class: [displayClass, "ls-topic"].filter(Boolean).join(" ") },
    h(
      "header",
      { class: "ls-hero" },
      h(
        "div",
        { class: "ls-intro" },
        h("span", { class: "ls-label", lang: "en" }, curriculumTopic.eyebrow),
        h("h1", null, "学习科学", h("wbr"), "与课堂教学"),
        h("p", null, curriculumTopic.body),
        h(
          "nav",
          { class: "ls-nav", "aria-label": "专题目录" },
          navItems.map(([id, label]) =>
            h("a", { href: "#" + id }, label, h("span", { "aria-hidden": "true" }, " ↓")),
          ),
        ),
      ),
      h(
        "aside",
        { class: "ls-example", "aria-label": "样例学习示例" },
        h(
          "header",
          null,
          h("strong", null, "一道方程的样例"),
          entry("Worked Examples", "样例学习 ↗"),
        ),
        h("div", { class: "ls-equation" }, h("span", null, "原式"), h("b", null, "3x + 6 = 18")),
        h("div", { class: "ls-equation" }, h("span", null, "两边减 6"), h("b", null, "3x = 12")),
        h("details", null, h("summary", null, "两边除以 3，查看结果"), h("b", null, "x = 4")),
      ),
    ),
    h(
      "section",
      null,
      sectionHead("paths", "Reading paths", "从课堂问题开始"),
      h(
        "div",
        { class: "ls-paths" },
        paths.map((path) =>
          h(
            "article",
            { class: "ls-path", id: path.id },
            h("span", { class: "ls-path-label" }, path.label),
            h("h3", null, path.question),
            h("p", null, path.note),
            h(
              "div",
              { class: "ls-links" },
              path.entries.map(([title, label]) => entry(title, label)),
            ),
          ),
        ),
      ),
    ),
    h(
      "section",
      null,
      sectionHead("observe", "Classroom observation", "选择课堂观察工具"),
      h(
        "p",
        { class: "ls-context" },
        entry("Classroom Observation", "课堂观察"),
        "可以记录时间分配，也可以评定互动质量。",
        entry("Three Basic Dimensions of Teaching Quality", "教学质量三大基准维度"),
        "提供了理解课堂管理、认知激活与建设性支持的框架。",
      ),
      h(
        "div",
        { class: "ls-tools" },
        observations.map(([title, name, focus, note]) =>
          entry(
            title,
            [h("small", null, focus), h("strong", { lang: "en" }, name), h("span", null, note)],
            "ls-tool",
          ),
        ),
      ),
    ),
    h(
      "section",
      null,
      sectionHead("readings", "Research readings", "回到研究文献"),
      h(
        "div",
        { class: "ls-readings" },
        readings.map(([title, author, name, note]) =>
          entry(
            title,
            [h("small", null, author), h("strong", null, name), h("span", null, note)],
            "ls-paper",
          ),
        ),
      ),
    ),
  )
}

export const curriculumCss = `
.ls-topic {
  --ls-ink: var(--ed-ink, var(--dark));
  --ls-body: var(--ed-body, var(--darkgray));
  --ls-accent: var(--secondary);
  --ls-line: var(--ed-hairline, var(--lightgray));
  --ls-paper: color-mix(in srgb, var(--ls-accent) 5%, var(--light));
  color: var(--ls-body);
  display: grid;
  gap: clamp(2rem, 4vw, 3.5rem);
  min-width: 0;

  h1, h2, h3, p { margin: 0; }
  h1, h2, h3, strong { color: var(--ls-ink); }
  h2, article[id] { scroll-margin-top: 5rem; }
  .ls-label, small {
    font: 600 .73rem/1.5 var(--codeFont);
    color: var(--ls-accent);
  }
  .ls-label { letter-spacing: .12em; text-transform: uppercase; }
  a { color: var(--ls-accent); text-decoration: none; }
  a:hover { text-decoration: underline; text-underline-offset: .22em; }
  :is(a, summary):focus-visible { outline: 2px solid var(--ls-accent); outline-offset: 3px; }
  .ls-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(15rem, .8fr);
    align-items: center;
    gap: clamp(1rem, 4vw, 4rem);
    padding: 1rem 0 1.5rem;
    border-bottom: 1px solid var(--ls-line);
  }
  .ls-intro h1 { font-size: clamp(2rem, 3.7vw, 3.7rem); line-height: 1.2; margin: .55rem 0 .8rem; text-wrap: balance; }
  .ls-intro p, .ls-path p, .ls-context { line-height: 1.75; }
  .ls-nav, .ls-links { display: flex; flex-wrap: wrap; gap: .35rem 1rem; }
  .ls-nav { margin-top: 1.1rem; font-size: .85rem; }
  .ls-nav a, .ls-links a { display: inline-flex; align-items: center; gap: .3rem; padding: .25rem 0; }
  .ls-example { background: var(--ls-paper); border: 1px solid var(--ls-line); border-top: 3px solid var(--ls-accent); padding: 1.15rem 1.4rem; }
  .ls-example header, .ls-equation { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; }
  .ls-example header { margin-bottom: .5rem; }
  .ls-example header a, .ls-equation span, summary { font-size: .82rem; }
  .ls-equation { padding: .45rem 0; border-bottom: 1px solid var(--ls-line); }
  .ls-example b { font: italic 1.4rem/1.25 Georgia, serif; color: var(--ls-ink); }
  .ls-example summary { cursor: pointer; color: var(--ls-accent); padding: .6rem 0 .15rem; }
  .ls-example details b { display: block; text-align: end; }
  .ls-section-head { margin-bottom: 1rem; }
  .ls-section-head h2 { font-size: clamp(1.4rem, 2.2vw, 2rem); line-height: 1.35; }
  .ls-paths, .ls-readings { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem 2rem; }
  .ls-path, .ls-paper { border-top: 1px solid var(--ls-line); padding: 1rem 0 .45rem; }
  .ls-path-label { color: var(--ls-accent); font-size: .8rem; font-weight: 650; }
  .ls-path h3 { font-size: 1.2rem; line-height: 1.55; margin: .4rem 0; }
  .ls-path p, .ls-context, .ls-tool span, .ls-paper span { font-size: .92rem; }
  .ls-links { margin-top: .65rem; gap: .25rem .85rem; font-size: .82rem; }
  .ls-links a { border-bottom: 1px solid var(--ls-line); }
  .ls-context { margin-bottom: 1.2rem; }
  .ls-tools { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: .75rem; }
  .ls-tool, .ls-paper { display: flex; flex-direction: column; gap: .45rem; }
  a.ls-tool, a.ls-paper { color: var(--ls-body); }
  a:is(.ls-tool, .ls-paper):hover { text-decoration: none; }
  a:is(.ls-tool, .ls-paper):hover strong { color: var(--ls-accent); text-decoration: underline; }
  .ls-tool { background: var(--ls-paper); border: 1px solid var(--ls-line); padding: 1rem; }
  .ls-tool strong { font: 600 1.6rem/1.2 Georgia, serif; }
  .ls-tool span, .ls-paper span { line-height: 1.65; }
  @media (max-width: 780px) {
    .ls-hero, .ls-paths, .ls-readings { grid-template-columns: 1fr; }
    .ls-nav a, .ls-links a { min-height: 2rem; }
  }
}
`
