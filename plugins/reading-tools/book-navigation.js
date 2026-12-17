import { Fragment, h } from "preact"

// A small engraved bookplate, drawn at the heading's type scale.
function bookplate() {
  const leaves = Array.from({ length: 11 }, (_, i) =>
    h("path", {
      d: `M0 ${94 + i * 1.25} Q-36 ${41 + i * 4.9} ${-70 - i * 3.65} ${30 + i * 5.9} L${-72 - i * 3.65} ${37 + i * 5.9} Q-33 ${51 + i * 4.5} 0 ${98 + i * 1.25}`,
    }),
  )
  return h(
    "svg",
    { class: "bookplate", viewBox: "0 0 226 116", fill: "none", "aria-hidden": "true" },
    h("circle", { cx: 123, cy: 37, r: 20, fill: "var(--book-rust)" }),
    h(
      "g",
      { transform: "translate(113 0)", stroke: "currentColor", "stroke-width": 0.95 },
      ...leaves,
      h("g", { transform: "scale(-1 1)" }, ...leaves),
    ),
  )
}

export function BookNavigation({ guide }) {
  const { items, count, author, publisher, year } = guide
  const list = () =>
    h(
      "nav",
      { class: "book-list", "aria-label": "本书目录" },
      [{ id: "book-overview", title: "章节总览" }, ...items].map(({ id, title, number }) =>
        h(
          "a",
          { href: "#" + id, "data-book-target": id },
          number && h("span", { class: "book-number" }, number.padStart(2, "0")),
          title,
        ),
      ),
    )
  return h(
    Fragment,
    null,
    h("div", { class: "book-kicker" }, "教材研读", h("span", null, "全 " + count + " 章")),
    h("p", { class: "book-imprint" }, author, h("span", null, publisher), year + " 年"),
    bookplate(),
    h(
      "aside",
      { class: "book-rail" },
      h("a", { class: "book-home", href: "#quartz-root" }, guide.title),
      list(),
    ),
    h(
      "div",
      { class: "book-compact" },
      h(
        "button",
        { type: "button", popovertarget: "book-menu" },
        "目录",
        h("span", { class: "book-location" }, "章节总览"),
      ),
      h("div", { id: "book-menu", popover: "auto" }, list()),
    ),
  )
}

export function installBookNavigation() {
  function connect() {
    const rail = document.querySelector("#quartz-body .book-rail")
    if (!rail) return
    // Keep the original key intact for search and copying. Wrap at word boundaries.
    const title = document.querySelector("#quartz-body .page-header .article-title")
    const words = rail.querySelector(".book-home").textContent.split(" ")
    const labelText = words.join("")
    if (title?.textContent.endsWith("_" + labelText) && !title.children.length) {
      const prefix = document.createElement("span")
      prefix.className = "book-key"
      prefix.textContent = title.textContent.slice(0, -labelText.length)
      const parts = words.map((word) => {
        const span = document.createElement("span")
        span.textContent = word
        return span
      })
      title.replaceChildren(prefix, ...parts)
    }
    const label = document.querySelector(".page-header .note-properties-title")
    if (label) label.textContent = "书目信息与关联条目"
    const compact = document.querySelector(".book-compact")
    const panel = compact.querySelector("#book-menu")
    const location = compact.querySelector(".book-location")
    const links = [...rail.querySelectorAll("[data-book-target]")]
    const menuLinks = [...panel.querySelectorAll("[data-book-target]")]
    const sections = links.map((link) => document.getElementById(link.dataset.bookTarget))
    let current = -1
    const update = () => {
      const edge = Math.min(innerHeight * 0.25, 160)
      const next = Math.max(
        0,
        sections.findLastIndex((el) => el && el.getBoundingClientRect().top <= edge),
      )
      if (next === current) return
      for (const group of [links, menuLinks]) {
        group[current]?.removeAttribute("aria-current")
        group[next].setAttribute("aria-current", "location")
      }
      current = next
      const link = links[current]
      location.textContent = link.textContent.replace(/^(\d+)/, "$1  ")
      if (rail.offsetWidth) {
        const row = link.getBoundingClientRect()
        const box = rail.getBoundingClientRect()
        if (row.top < box.top || row.bottom > box.bottom)
          rail.scrollTop += row.top - box.top - box.height / 2
      }
    }
    // Quartz scrolls before the SPA swap has painted. A smooth scroll still
    // running on the previous page can shift the new section on its first paint.
    // Re-align only a freshly targeted section, never a restored reading position.
    const target = sections[links.findIndex((link) => link.hash === window.location.hash)]
    if (target) {
      const top = parseFloat(getComputedStyle(target).scrollMarginTop)
      const aligned = () => Math.abs(target.getBoundingClientRect().top - top) < 2
      if (aligned()) {
        const hash = window.location.hash
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (target.isConnected && window.location.hash === hash && !aligned())
              target.scrollIntoView({ behavior: "instant" })
          }),
        )
      }
    }

    const controller = new AbortController()
    const opts = { signal: controller.signal, passive: true }
    panel.addEventListener(
      "click",
      (event) => {
        if (event.target.closest("a")) panel.hidePopover()
      },
      opts,
    )
    window.addEventListener("scroll", update, opts)
    window.addEventListener("resize", update, opts)
    window.addCleanup?.(() => controller.abort())
    update()
  }
  document.addEventListener("nav", connect)
}
