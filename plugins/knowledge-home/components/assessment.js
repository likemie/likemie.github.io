import { h } from "preact"

const sections = [
  { id: "assessment-constructs", title: "能力构念", question: "高阶能力包含哪些构念？" },
  { id: "assessment-frameworks", title: "素养框架", question: "各框架列出哪些能力？" },
  { id: "assessment-teaching", title: "教学与证据", question: "教学如何培养这些能力？" },
  { id: "assessment-tools", title: "测评工具", question: "不同任务能提供什么证据？" },
]

const pathways = [
  {
    title: "批判性思维",
    term: "Critical Thinking",
    summary: "分析论证、评价证据，并据此作出判断。阅读时可分别考察思维技能与运用这些技能的倾向。",
    pages: [
      ["Critical Thinking", "批判性思维"],
      ["Critical Thinking Disposition", "批判性思维倾向"],
      ["Critical Thinking Assessment", "批判性思维测评"],
    ],
  },
  {
    title: "创造力",
    term: "Creativity",
    summary:
      "创造力涉及在具体情境中形成新颖且适切的成果。测评可以关注创造潜能，也可以直接评定作品。",
    pages: [
      ["Creativity", "创造力"],
      ["Creativity Assessment", "创造力测评"],
      ["PISA Creative Thinking", "PISA 创造性思维"],
    ],
  },
  {
    title: "协作",
    term: "Collaboration",
    summary: "在跨学科团队中分工，协调成员的不同判断，共同解决问题。",
    pages: [
      ["Cooperative Learning", "合作学习"],
      ["Problem Solving", "问题解决"],
    ],
  },
  {
    title: "沟通",
    term: "Communication",
    summary: "使用多种表达形式，向不同受众清楚地传达复杂观点及其理由。",
    pages: [["Argument_Zelinka_2022_SCD_subjectivity", "Zelinka (2022) · 技能话语与沟通"]],
  },
]

const skillsDiscourse = ["21st Century Skills and Competencies Discourse", "21 世纪技能与素养话语"]

const frameworks = [
  {
    title: "P21 框架",
    date: "2009",
    skills: ["基础学科核心", "4C 学习与创新技能", "信息、媒体与技术技能", "生活与职业技能"],
  },
  {
    title: "世界经济论坛技能框架",
    date: "2016",
    skills: [
      ["Foundational Literacy and Numeracy", "基础素养（读写、数理、信息通信技术与财商）"],
      "能力（4C）",
      "性格品质（如好奇心与韧性）",
    ],
  },
  {
    title: "经合组织学习罗盘 2030",
    date: "2019",
    skills: ["核心基础素养", "学生能动性", "变革性胜任力（创造新价值、调和张力与承担责任）"],
  },
  {
    title: "欧洲资格框架",
    date: "2008 / 2017",
    page: ["European Qualifications Framework", "欧洲资格框架"],
    skills: ["知识", "技能", "自主与责任", "6–8 级涉及批判分析与前沿创新"],
  },
  {
    title: "英国皇家学会交叉素养蓝图",
    date: "2026",
    page: ["Argument_RoyalSociety_2026_ScienceForSociety_Ch01", "英国皇家学会交叉素养蓝图"],
    skills: [
      ["Scientific Literacy", "科学素养（评估证据）"],
      ["Data Literacy", "数据素养（理解风险与概率）"],
      ["AI Literacy", "人工智能素养"],
      "气候生态素养",
    ],
  },
  {
    title: "白宫科技政策办公室制造公地与手艺素养",
    date: "2026",
    page: ["Argument_Kratsios_2026_OSTP", "白宫科技政策办公室制造公地与手艺素养"],
    skills: [
      ["Problem Solving", "现场排障"],
      ["Process Knowledge", "默会过程知识"],
      "车间动手手艺",
      ["Man-Computer Symbiosis", "人机协同验证"],
    ],
  },
]

const relatedSkills = [
  {
    title: "跨国测评",
    skills: ["协作问题解决", ["PISA Creative Thinking", "创造性思维"]],
  },
  {
    title: "社会与公民素养",
    skills: [["Global Citizenship", "全球公民素养"], "环境伦理", "文化同理心", "社会正义"],
  },
  {
    title: "其他框架与政策",
    skills: [
      "enGauge 框架（2003）",
      "21 世纪技能评估与教学项目（ATCS）",
      "美国国家研究委员会（NRC）报告（2012）",
      "欧盟八大关键素养",
      ["Lisbon Strategy", "里斯本战略"],
      ["Melbourne Declaration", "墨尔本宣言"],
    ],
  },
]

const teaching = [
  {
    title: "批判性思维教学",
    summary: "了解如何在课程中显性教授思维技能，再阅读元分析对课堂对话、真实任务与导师指导的比较。",
    pages: [
      ["Explicit Critical Thinking Instruction", "显性批判性思维教学"],
      ["Argument_Abrami_2015_RER", "Abrami et al. (2015) · 批判性思维教学元分析"],
    ],
  },
  {
    title: "创造力训练",
    summary: "从认知策略与探究活动入手，结合二阶元分析区分创造力作为干预结果与作为预测变量的研究。",
    pages: [
      ["Creativity Training", "创造力训练"],
      ["Argument_Runco_2026_CRJ", "Runco et al. (2026) · 创造力研究的二阶元分析"],
    ],
  },
  {
    title: "合作学习与高阶能力",
    summary: "阅读合作学习的二阶元分析，查看拼图法等教学活动如何用于培养高阶技能。",
    pages: [
      ["Cooperative Learning", "合作学习"],
      ["Jigsaw", "拼图法"],
      ["Argument_Gungor_2026_CP", "Güngör et al. (2026) · 合作学习二阶元分析"],
    ],
  },
]

const tools = [
  {
    page: ["Halpern Critical Thinking Assessment", "霍尔珀恩批判性思维测评"],
    format: "开放作答与选择题",
    evidence: "从情境题的回答观察论证分析、假设检验和决策等技能。",
  },
  {
    page: ["Critical Thinking Assessment Test", "批判性思维测验（TTU-CAT）"],
    format: "情境表现任务",
    evidence: "从实际情境中的作答考察信息整合与创造性问题解决。",
  },
  {
    page: ["Torrance Tests of Creative Thinking", "托兰斯创造性思维测验"],
    format: "言语与图形任务",
    evidence: "以流畅性、独创性等指标描述发散思维表现。",
  },
  {
    page: ["Consensual Assessment Technique", "共识评估技术"],
    format: "专家评定作品",
    evidence: "由领域专家独立评定创造性作品的新颖性与适切性。",
  },
  {
    page: [
      "OECD Rubrics for Creativity and Critical Thinking",
      "经合组织创造力与批判性思维评价量规",
    ],
    format: "课堂观察与量规",
    evidence: "用探究、想象、实作与反思维度描述课堂任务中的思维表现。",
  },
]

export function renderAssessmentTopicPage({ topicConfig, displayClass, findPage }) {
  const link = ([title, label], className) => {
    const page = findPage(title)
    return (
      page && h("a", { href: `/${page.slug}`, class: `internal ${className}`, key: title }, label)
    )
  }

  const list = (entries) =>
    h(
      "div",
      { class: "assessment-reading" },
      entries.map((entry) => link(entry, "assessment-reading-link")),
    )

  const skillList = (skills) =>
    h(
      "ul",
      { class: "assessment-skills" },
      skills.map((skill) =>
        h(
          "li",
          { key: typeof skill === "string" ? skill : skill[1] },
          typeof skill === "string" ? skill : (link(skill, "assessment-skill-link") ?? skill[1]),
        ),
      ),
    )

  const section = (index, description, content) => {
    const { id, title } = sections[index]
    return h(
      "section",
      { class: "assessment-section", id, "aria-labelledby": `${id}-title` },
      h(
        "header",
        { class: "assessment-section-head" },
        h("h2", { id: `${id}-title` }, title),
        h("p", null, description),
      ),
      content,
    )
  }

  return h(
    "div",
    {
      class: [displayClass, "knowledge-explore knowledge-topic-page knowledge-assessment-page"]
        .filter(Boolean)
        .join(" "),
    },
    h(
      "header",
      { class: "assessment-hero" },
      h("a", { href: "/", class: "knowledge-route-back" }, "← 返回首页"),
      h(
        "div",
        { class: "assessment-intro" },
        h("p", { class: "assessment-kicker", lang: "en" }, "Higher-order Thinking & Assessment"),
        h("h1", null, topicConfig.title),
        h("p", null, "从 4C 核心能力读起，比较 21 世纪素养框架，查阅培养研究与测评工具。"),
      ),
      h(
        "nav",
        { class: "assessment-nav", "aria-label": "专题导航" },
        sections.map(({ id, title, question }) =>
          h(
            "a",
            { href: `#${id}`, key: id },
            h("span", null, title),
            h("strong", null, question),
            h("span", { class: "assessment-arrow", "aria-hidden": "true" }, "↘"),
          ),
        ),
      ),
    ),
    section(
      0,
      "4C 涵盖批判性思维与创造力，也关注协作与沟通。",
      h(
        "div",
        null,
        link(["Higher-Order Thinking Skills", "查看高阶思维技能概述"], "assessment-overview"),
        h(
          "div",
          { class: "assessment-pathways" },
          pathways.map(({ title, term, summary, pages }) =>
            h(
              "article",
              { class: "assessment-pathway", key: title },
              h("p", { class: "assessment-kicker", lang: "en" }, term),
              h("h3", null, title),
              h("p", { class: "assessment-summary" }, summary),
              list(pages),
            ),
          ),
        ),
      ),
    ),
    section(
      1,
      "对照六套框架中的素养分类及其具体能力。",
      h(
        "div",
        null,
        link(skillsDiscourse, "assessment-overview"),
        h(
          "div",
          { class: "assessment-pathways" },
          frameworks.map(({ title, date, page, skills }) =>
            h(
              "article",
              { class: "assessment-pathway assessment-framework", key: title },
              h("p", { class: "assessment-kicker" }, date),
              h("h3", null, (page && link(page, "assessment-skill-link")) || title),
              skillList(skills),
            ),
          ),
        ),
        h(
          "div",
          { class: "assessment-related-skills" },
          relatedSkills.map(({ title, skills }) =>
            h("div", { key: title }, h("h3", null, title), skillList(skills)),
          ),
        ),
      ),
    ),
    section(
      2,
      "把教学设计与已有的研究综合对照阅读。",
      h(
        "div",
        { class: "assessment-teaching" },
        teaching.map(({ title, summary, pages }) =>
          h(
            "article",
            { class: "assessment-teaching-row", key: title },
            h("div", null, h("h3", null, title), h("p", { class: "assessment-summary" }, summary)),
            list(pages),
          ),
        ),
      ),
    ),
    section(
      3,
      "按作答形式和可观察的表现比较工具。",
      h(
        "div",
        { class: "assessment-tools" },
        tools
          .filter(({ page }) => findPage(page[0]))
          .map(({ page, format, evidence }) =>
            h(
              "article",
              { class: "assessment-tool", key: page[0] },
              h("h3", null, link(page, "assessment-tool-link")),
              h("span", { class: "assessment-format" }, format),
              h("p", null, evidence),
            ),
          ),
        list([
          ["Authentic Assessment", "真实性评价"],
          ["TESTA Project", "TESTA 全课程整合评价"],
          ["Argument_Bouckaert_2023_OECD", "Bouckaert (2023) · 高等教育核心素养评价"],
        ]),
      ),
    ),
  )
}

export const assessmentCss = `
.knowledge-assessment-page {
  --assessment-accent: #086850;
  --assessment-line: color-mix(in srgb, var(--dark) 16%, var(--light));
  --assessment-paper: color-mix(in srgb, var(--light) 95%, var(--assessment-accent));
  --assessment-wash: color-mix(in srgb, var(--light) 89%, var(--assessment-accent));
  --assessment-radius: .85rem;
  gap: clamp(2.5rem, 5vw, 4.25rem);
  width: 100%;
  margin-inline: auto;
}

:root[saved-theme="dark"] .knowledge-assessment-page {
  --assessment-accent: #83d1b5;
}

.knowledge-assessment-page :is(h1, h2, h3, p) { margin: 0; }
.knowledge-assessment-page :is(h1, h2, h3) { color: var(--dark); }
.knowledge-assessment-page a { text-decoration: none; }
.knowledge-assessment-page a:focus-visible {
  outline: 2px solid var(--assessment-accent);
  outline-offset: 3px;
}
.knowledge-assessment-page .assessment-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  column-gap: clamp(1.75rem, 5vw, 4.5rem);
  row-gap: clamp(.9rem, 3vw, 2rem);
  align-items: center;
  padding: clamp(1.2rem, 4.5vw, 3.25rem);
  border: 1px solid var(--assessment-line);
  border-radius: var(--assessment-radius);
  background: var(--assessment-wash);
  animation: assessment-enter 280ms ease-out;
}
@keyframes assessment-enter {
  from { opacity: .65; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
.assessment-hero .knowledge-route-back {
  grid-column: 1 / -1;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--assessment-accent);
}
.assessment-hero .knowledge-route-back:hover { text-decoration: underline; }
.knowledge-assessment-page .assessment-kicker {
  color: var(--assessment-accent);
  font-size: .76rem;
  font-weight: 700;
  letter-spacing: .035em;
}
.knowledge-assessment-page .assessment-intro h1 {
  margin: .7rem 0 1rem;
  font-size: clamp(2.05rem, 4.2vw, 3.9rem);
  line-height: 1.15;
}
.knowledge-assessment-page .assessment-intro > p:last-child {
  max-width: 22em;
  color: var(--darkgray);
  font-size: 1rem;
  line-height: 1.7;
}
.knowledge-assessment-page .assessment-nav {
  border-block-start: 1px solid var(--assessment-line);
}
.knowledge-assessment-page .assessment-nav > a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: .22rem .5rem;
  padding: .78rem .6rem;
  border-block-end: 1px solid var(--assessment-line);
  color: var(--dark);
  transition: background-color 160ms ease;
}
.assessment-nav > a > span:first-child {
  color: var(--assessment-accent);
  font-size: .76rem;
  font-weight: 700;
}
.assessment-nav > a > strong { grid-column: 1; line-height: 1.4; }
.assessment-arrow {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  color: var(--assessment-accent);
  transition: transform 160ms ease;
}
.knowledge-assessment-page .assessment-nav > a:hover { background: var(--assessment-paper); }
.assessment-nav > a:hover .assessment-arrow { transform: translate(2px, 2px); }
.assessment-nav > a:active .assessment-arrow { transform: translate(3px, 3px); }

.assessment-section { scroll-margin-top: 5rem; }
.assessment-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .4rem 1rem;
  margin-bottom: 1.15rem;
  padding-bottom: .85rem;
  border-bottom: 1px solid var(--assessment-line);
}
.assessment-section-head h2 { font-size: clamp(1.5rem, 2.6vw, 2.2rem); line-height: 1.2; }
.assessment-section-head p,
.assessment-summary,
.assessment-tool p { color: var(--darkgray); line-height: 1.65; }

.assessment-pathways {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}
.assessment-pathway {
  display: flex;
  flex-direction: column;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid var(--assessment-line);
  border-radius: var(--assessment-radius);
  background: var(--assessment-paper);
}
.knowledge-assessment-page .assessment-pathway h3 {
  margin-block: .35rem .55rem;
  font-size: clamp(1.35rem, 2.3vw, 1.8rem);
}
.assessment-framework .assessment-skills {
  display: grid;
  gap: .35rem;
  margin: .4rem 0 0;
  padding-inline-start: 1.2rem;
}
.assessment-skills li { color: var(--darkgray); line-height: 1.55; }
.knowledge-assessment-page .assessment-skill-link { color: var(--assessment-accent); }
.knowledge-assessment-page .assessment-skill-link:hover {
  text-decoration: underline;
  text-underline-offset: .2em;
}
.assessment-related-skills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  padding: 1rem;
  border-block: 1px solid var(--assessment-line);
}
.assessment-related-skills .assessment-skills { margin: .45rem 0 0; padding-inline-start: 1.2rem; }
.assessment-tools > .assessment-reading { margin-top: 1rem; }

.assessment-pathway .assessment-summary { margin-bottom: 1rem; }
.assessment-pathway .assessment-reading { margin-top: auto; }
.assessment-reading { display: grid; }
.knowledge-assessment-page :is(.assessment-reading-link, .assessment-overview, .assessment-tool-link) {
  display: flex;
  align-items: center;
  gap: .4rem;
  min-height: 44px;
  color: var(--assessment-accent);
  font-weight: 650;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.knowledge-assessment-page :is(.assessment-reading-link, .assessment-overview, .assessment-tool-link):hover {
  text-decoration: underline;
  text-underline-offset: .2em;
}
.assessment-reading-link { border-top: 1px solid var(--assessment-line); }
.assessment-overview { width: fit-content; margin-block: -.45rem .65rem; }
.assessment-overview::after { content: "→" / ""; }

.assessment-teaching-row,
.assessment-tool {
  display: grid;
  align-items: center;
  gap: .3rem 1.5rem;
  padding: .85rem 1rem;
  border-bottom: 1px solid var(--assessment-line);
}
.assessment-teaching-row { grid-template-columns: 1fr 1fr; }
.knowledge-assessment-page .assessment-teaching-row h3 { margin-bottom: .35rem; }
.assessment-teaching-row .assessment-reading-link:first-child { border-top: 0; }
.assessment-tool { grid-template-columns: minmax(0, 1.2fr) minmax(0, .75fr) minmax(0, 1.6fr); }
.assessment-tool:nth-child(odd) { background: var(--assessment-paper); }
.assessment-tool h3 { font-size: 1rem; }
.assessment-format { color: var(--dark); font-size: .86rem; font-weight: 650; }
.assessment-tool p { font-size: .92rem; }

@media (max-width: 650px) {
  .knowledge-assessment-page .assessment-hero,
  .assessment-pathways,
  .assessment-related-skills,
  .assessment-teaching-row,
  .assessment-tool { grid-template-columns: 1fr; }
  .assessment-tool { gap: .15rem; }
  .assessment-tool p { margin-top: .2rem; }
}
@media (prefers-reduced-motion: reduce) {
  .knowledge-assessment-page .assessment-hero { animation: none; }
  .assessment-nav > a,
  .assessment-arrow { transition: none; }
}
`
