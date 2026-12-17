import assert from "node:assert/strict"
import test from "node:test"
import { prepareBookGuide } from "./book-guide.js"

const slug =
  "wiki/arguments/books/qimei_2015_educationalresearchmethods/argument_qimei_2015_educationalresearchmethods"

function el(tagName, properties, ...children) {
  return {
    type: "element",
    tagName,
    properties,
    children: children.map((value) =>
      typeof value === "string" ? { type: "text", value } : value,
    ),
  }
}

function fixture() {
  const concept = el("a", { href: "/concept" }, "研究主题")
  const intro = el("td", {}, "第1章 ", concept, "选择")
  const overview = el(
    "blockquote",
    { dataCallout: "textbook-overview" },
    el("tr", {}, intro, el("td", {}, "第2章 不能拿概要当章名")),
    el("tr", {}, el("td", {}, "第2章 课题论证")),
  )
  const tree = {
    type: "root",
    children: [
      overview,
      el("blockquote", { "data-callout": "knowledge-map" }, "知识路线图"),
      el("blockquote", { dataCallout: "knowledge-map" }, "第1章：概念地图"),
      el("h4", { id: "章节内容" }, "章节内容"),
      el("h3", { id: "第二章" }, "第2章 课题论证(不考)"),
      el("h2", { id: "来源" }, "来源"),
    ],
  }
  return { tree, intro, concept }
}

test("builds an index from maps and explicit chapter headings without losing links or deep links", () => {
  const { tree, intro, concept } = fixture()
  const title = "Argument_QiMei_2015_EducationalResearchMethods"
  const data = { slug, frontmatter: { title, argument_key: title }, toc: [{ slug: "第二章" }] }
  prepareBookGuide(tree, data)
  assert.equal(data.frontmatter.argument_key, title)
  assert.equal(data.frontmatter.title, title)
  assert.equal(data.bookGuide.title, "Educational Research Methods")
  assert.equal(data.frontmatter.lang, "zh-CN")
  assert.deepEqual(
    data.bookGuide.items.map((item) => item.id),
    ["book-map", "chapter-1", "第二章", "来源"],
  )
  assert.equal(data.bookGuide.items[1].title, "研究主题选择")
  assert.equal(intro.children[0].properties.href, "#chapter-1")
  assert.ok(intro.children.includes(concept))
  assert.equal(tree.children[2].properties.id, "chapter-1")
  assert.equal(tree.children[4].properties.id, "章节内容")
  assert.equal(tree.children[5].children[0].value, "第2章 课题论证(不考)")
})

test("leaves unrelated notes and incomplete outlines untouched", () => {
  for (const selected of [true, false]) {
    const { tree } = fixture()
    if (selected) tree.children.splice(2, 1)
    const data = { slug: selected ? slug : "other", toc: [{ slug: "来源" }] }
    const before = structuredClone({ tree, data })
    prepareBookGuide(tree, data)
    assert.deepEqual({ tree, data }, before)
  }
})
