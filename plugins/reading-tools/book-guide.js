import { visit } from "unist-util-visit"

const bookSlug =
  "wiki/arguments/books/qimei_2015_educationalresearchmethods/argument_qimei_2015_educationalresearchmethods"

function text(node) {
  return node.type === "text" ? node.value : (node.children ?? []).map(text).join("")
}

function element(tagName, properties, ...children) {
  return {
    type: "element",
    tagName,
    properties,
    children: children.map((value) =>
      typeof value === "string" ? { type: "text", value } : value,
    ),
  }
}

// This edition starts chapters with either a concept map or an explicit heading.
// Match by chapter number, not by the order of the maps or repeated "章节内容" IDs.
export function prepareBookGuide(tree, data) {
  if (data.slug !== bookSlug) return
  const chapters = new Map()
  const starts = []
  let overview, roadmap
  visit(tree, "element", (node, index, parent) => {
    const kind = node.properties?.dataCallout ?? node.properties?.["data-callout"]
    if (kind === "textbook-overview") {
      overview = node
      visit(node, { tagName: "tr" }, (row) => {
        const cells = row.children.filter((child) => child.tagName === "td")
        const cell = cells[0]
        if (!cell) return
        const match = text(cell)
          .trim()
          .match(/^第(\d+)章\s+(.+)$/u)
        if (match) chapters.set(match[1], { title: match[2], cell, related: cells[2] })
      })
    } else if (kind === "knowledge-map" || node.tagName === "h3") {
      const label = text(node).trim()
      const match = label.match(/^第(\d+)章/u)
      if (match) starts.push({ node, parent, number: match[1] })
      else if (kind === "knowledge-map") roadmap = node
    }
  })
  if (
    !overview ||
    !starts.length ||
    starts.length !== chapters.size ||
    new Set(starts.map(({ number }) => number)).size !== starts.length ||
    starts.some(({ number }) => !chapters.has(number))
  )
    return

  const items = []
  overview.properties.id = "book-overview"
  if (roadmap) {
    roadmap.properties.id = "book-map"
    items.push({ id: "book-map", title: "知识路线图" })
  }
  for (const { node, parent, number } of starts) {
    const { title, cell, related } = chapters.get(number)
    if (related) {
      related.children = related.children.map((child) =>
        child.type === "text" && child.value.trim() === "、"
          ? element("span", { className: ["book-separator"] }, child)
          : child,
      )
    }
    const id = (node.tagName === "h3" && node.properties.id) || "chapter-" + number
    const heading = node.tagName === "h3" ? node : element("h2", {}, "第" + number + "章 " + title)
    if (heading !== node) parent.children.splice(parent.children.indexOf(node), 0, heading)
    heading.tagName = "h2"
    Object.assign(heading.properties, { id, className: ["book-chapter"], tabIndex: -1 })
    const lead = cell.children[0]
    if (lead?.type === "text" && lead.value.startsWith("第" + number + "章")) {
      lead.value = lead.value.replace(/^第\d+章\s*/u, "")
      cell.children.unshift(
        element(
          "a",
          {
            className: ["chapter-jump"],
            href: "#" + id,
            ariaLabel: "阅读第" + number + "章 " + title,
          },
          "第" + number + "章",
        ),
      )
    }
    items.push({ id, title, number })
  }
  visit(tree, "element", (node) => {
    if (node.tagName === "h4") node.tagName = "h3"
    else if (node.tagName === "h5") node.tagName = "h4"
    else if (node.tagName === "h2" && text(node).trim() === "来源" && node.properties.id)
      items.push({ id: node.properties.id, title: "来源" })
  })
  // Display metadata from this edition's citation. Keep the vault key and URL intact.
  data.frontmatter = { ...data.frontmatter, title: "教育研究方法", lang: "zh-CN" }
  data.bookGuide = {
    title: data.frontmatter.title,
    items,
    count: starts.length,
    author: "齐梅",
    publisher: "高等教育出版社",
    year: "2015",
  }
  delete data.toc
}
