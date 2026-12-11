import { h } from "preact"

const sections = [
  { id: "assessment-constructs", title: "能力构念", question: "高阶能力包含哪些构念？" },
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
        h("p", null, "围绕批判性思维与创造力，查阅构念定义、教学研究和测评工具。"),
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
      "从高阶思维技能出发，分别查看两种能力的定义与测评。",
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
      2,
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
