import { h } from "preact"

const CATEGORIES = [
  { label: "地图首页", href: "/", match: (slug) => slug === "index" },
  { label: "概念", href: "/bases/concepts", match: (slug) => slug === "bases/concepts" || slug.startsWith("wiki/concepts") },
  { label: "论证", href: "/bases/arguments", match: (slug) => slug === "bases/arguments" || slug.startsWith("wiki/arguments") },
  { label: "理论", href: "/bases/theories", match: (slug) => slug === "bases/theories" || slug.startsWith("wiki/theories") },
  { label: "方法", href: "/bases/methods", match: (slug) => slug === "bases/methods" || slug.startsWith("wiki/methods") },
  { label: "人物", href: "/bases/persons", match: (slug) => slug === "bases/persons" || slug.startsWith("wiki/persons") },
  { label: "事实", href: "/bases/facts", match: (slug) => slug === "bases/facts" || slug.startsWith("wiki/facts") },
  { label: "量表", href: "/bases/instruments", match: (slug) => slug === "bases/instruments" || slug.startsWith("wiki/instruments") },
]

const ATLAS_TOPICS = [
  { label: "教育研究方法", href: "/explore/methods", key: "explore/methods" },
  { label: "比较教育学", href: "/explore/comparative-education", key: "explore/comparative-education" },
  { label: "循证教育", href: "/explore/evidence", key: "explore/evidence" },
  { label: "全球教育治理", href: "/explore/governance", key: "explore/governance" },
  { label: "学习科学与课堂教学", href: "/explore/curriculum", key: "explore/curriculum" },
  { label: "高阶能力及测评", href: "/explore/higher-order-assessment", key: "explore/higher-order-assessment" },
]

const TOOLS = [
  { label: "选题指南", href: "/static/tools/topic_strategy_guide_undergrad.html" },
  { label: "选题 Prompt", href: "/static/tools/topic_prompt_generator_undergrad.html" },
  { label: "参考文献", href: "/static/tools/citecraft-v9_5_0-editor.html" },
  { label: "综述 Prompt", href: "/static/tools/literature_review_prompt_v6_9_ref_style.html" },
  { label: "研究逻辑", href: "/static/tools/research_logic_prompt_generator_v12_1.html" },
  { label: "问卷工具", href: "/static/tools/questionnaire_prompt_generator/" },
]

function formatCount(n) {
  return new Intl.NumberFormat("en-US").format(n || 0)
}

export default function EditorialNav() {
  const Component = ({ fileData, allFiles, cfg }) => {
    const slug = String(fileData?.slug || "index")
    const files = Array.isArray(allFiles) ? allFiles : []
    const noteCount = files.filter((f) => {
      const s = String(f?.slug || "")
      return s && s !== "index" && !s.startsWith("tags/")
    }).length
    const linkCount = files.reduce((sum, f) => sum + (Array.isArray(f?.links) ? f.links.length : 0), 0)
    const siteTitle = cfg?.pageTitle || "绍杨的知识库"

    return h(
      "div",
      { class: "ed-shell" },
      h(
        "header",
        { class: "ed-nav" },
        h(
          "div",
          { class: "ed-nav-inner" },
          h(
            "a",
            { href: "/", class: "ed-brand" },
            h(
              "span",
              { class: "ed-brand-mark", "aria-hidden": "true" },
              h(
                "svg",
                { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none" },
                h("path", {
                  d: "M4.5 5.25C4.5 4.56 5.06 4 5.75 4H10.5C11.6 4 12.5 4.9 12.5 6V19.25C12.5 18.42 11.83 17.75 11 17.75H5.75C5.06 17.75 4.5 17.19 4.5 16.5V5.25Z",
                  stroke: "currentColor",
                  "stroke-width": "1.7",
                  "stroke-linejoin": "round",
                }),
                h("path", {
                  d: "M19.5 5.25C19.5 4.56 18.94 4 18.25 4H14.5C13.4 4 12.5 4.9 12.5 6V19.25C12.5 18.42 13.17 17.75 14 17.75H18.25C18.94 17.75 19.5 17.19 19.5 16.5V5.25Z",
                  stroke: "currentColor",
                  "stroke-width": "1.7",
                  "stroke-linejoin": "round",
                }),
              ),
            ),
            h("span", { class: "ed-brand-title" }, siteTitle),
          ),
          h(
            "span",
            { class: "ed-brand-meta" },
            `${formatCount(noteCount)} 条目 · ${formatCount(linkCount)} 链接`,
          ),
          h("div", { class: "ed-nav-spacer" }),
          h(
            "div",
            { class: "ed-nav-actions" },
            fileData.bookGuide && h("button", {
              class: "ed-icon-btn book-search", type: "button", "data-ed-action": "search",
              "aria-label": "搜索知识库",
            }, h("svg", { width: 16, height: 16, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", "stroke-width": 1.5, "aria-hidden": "true" },
              h("circle", { cx: 8.5, cy: 8.5, r: 6 }), h("path", { d: "M13 13l5 5" })),
              h("span", null, "搜索")),
            fileData.bookGuide && h("button", {
              class: "ed-icon-btn book-site-nav", type: "button", popovertarget: "book-site-menu",
            }, "全站导航"),
            h(
              "a",
              { href: "/wiki/research-map", class: "ed-nav-link" },
              h(
                "svg",
                { class: "ed-btn-icon", width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true" },
                h("path", { d: "M3 5.2L7.5 3.5L12.5 5.5L17 3.8V14.8L12.5 16.5L7.5 14.5L3 16.2V5.2Z", stroke: "currentColor", "stroke-width": "1.5", "stroke-linejoin": "round" }),
                h("path", { d: "M7.5 3.5V14.5M12.5 5.5V16.5", stroke: "currentColor", "stroke-width": "1.3" }),
              ),
              "研究地图",
            ),
            h(
              "button",
              {
                type: "button",
                class: "ed-icon-btn",
                "data-ed-action": "darkmode",
                title: "切换深浅色主题",
                "aria-label": "切换深浅色主题",
              },
              h(
                "svg",
                { class: "ed-btn-icon", width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true" },
                h("circle", { cx: "10", cy: "10", r: "4", stroke: "currentColor", "stroke-width": "1.5" }),
                h("path", { d: "M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3", stroke: "currentColor", "stroke-width": "1.4", "stroke-linecap": "round" }),
              ),
              "深 / 浅",
            ),
          ),
        ),
      ),
      h(
        "div",
        { class: "ed-toolbar", ...(fileData.bookGuide && { id: "book-site-menu", popover: "auto" }) },
        h(
          "div",
          { class: "ed-filter-deck" },
          h(
            "div",
            { class: "ed-command-bar" },
            !fileData.bookGuide && h(
              "button",
              {
                type: "button",
                class: "ed-command-search",
                "data-ed-action": "search",
                "aria-label": "搜索知识库条目",
              },
              h(
                "svg",
                { class: "ed-search-icon", width: "15", height: "15", viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true" },
                h("circle", { cx: "9", cy: "9", r: "6", stroke: "currentColor", "stroke-width": "1.6" }),
                h("path", { d: "M13.5 13.5L17 17", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round" }),
              ),
              h("span", { class: "ed-search-placeholder" }, "搜索概念 / 论文 / 论证 / 方法 / 人物…"),
              h("kbd", { class: "ed-kbd" }, "⌘K"),
            ),
            h(
              "nav",
              { class: "ed-source-track", "aria-label": "知识库分类" },
              CATEGORIES.map((item) =>
                h(
                  "a",
                  {
                    href: item.href,
                    class: `ed-seg${item.match(slug) ? " active" : ""}`,
                    "aria-current": item.match(slug) ? "page" : undefined,
                  },
                  item.label,
                ),
              ),
            ),
          ),
          h(
            "div",
            { class: "ed-filter-strip" },
            h(
              "div",
              { class: "ed-strip-group ed-strip-topics", role: "navigation", "aria-label": "六大研究专题" },
              h("span", { class: "ed-strip-label" }, "专题"),
              ATLAS_TOPICS.map((topic, index) => {
                const active = slug === topic.key || slug === `${topic.key}/index`
                return h(
                  "a",
                  {
                    href: topic.href,
                    class: `ed-pill ed-pill-topic${active ? " active" : ""}`,
                    "aria-current": active ? "page" : undefined,
                  },
                  h("span", { class: "ed-pill-num", "aria-hidden": "true" }, String(index + 1).padStart(2, "0")),
                  h("span", null, topic.label),
                )
              }),
            ),
            h(
              "div",
              { class: "ed-strip-group ed-strip-tools", role: "navigation", "aria-label": "研究工具" },
              h("span", { class: "ed-strip-label" }, "工具"),
              TOOLS.map((tool) =>
                h(
                  "a",
                  {
                    href: tool.href,
                    class: "ed-pill ed-pill-tool",
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                  h("span", null, tool.label),
                  h("span", { class: "ed-pill-arrow", "aria-hidden": "true" }, "↗"),
                ),
              ),
            ),
          ),
        ),
      ),
    )
  }

  Component.afterDOMLoaded = `
    function bindEditorialNavActions() {
      if (window.__edNavActionsBound) return;
      window.__edNavActionsBound = true;
      document.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest ? e.target.closest("[data-ed-action]") : null;
        if (!btn) return;
        const action = btn.dataset.edAction;
        if (action === "search") {
          const target = document.querySelector(".search > .search-button");
          if (target) target.click();
        } else if (action === "darkmode") {
          const cur = document.documentElement.getAttribute("saved-theme") === "dark" ? "dark" : "light";
          const next = cur === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("saved-theme", next);
          try {
            localStorage.setItem("theme", next);
          } catch (_) {}
          document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: next } }));
        } else if (action === "readermode") {
          const target = document.querySelector(".readermode");
          if (target) target.click();
        }
      });
    }

    function initSplitPane() {
      if (window.__edSplitBound) return;
      window.__edSplitBound = true;

      let historyStack = [];
      let currentUrl = "";
      let activeToken = 0;

      function ensurePane() {
        let pane = document.getElementById("edSplitPane");
        if (pane) return pane;
        pane = document.createElement("aside");
        pane.id = "edSplitPane";
        pane.className = "ed-split-pane";
        pane.setAttribute("aria-label", "对照阅读分屏");
        pane.hidden = true;
        pane.innerHTML = [
          '<div class="ed-split-head">',
          '  <div class="ed-split-head-left">',
          '    <button type="button" class="ed-split-back" id="edSplitBack" title="返回上一条预览" hidden>←</button>',
          '    <div class="ed-split-meta">',
          '      <span class="ed-split-kicker">对照阅读</span>',
          '      <strong class="ed-split-title" id="edSplitTitle"></strong>',
          '    </div>',
          '  </div>',
          '  <div class="ed-split-actions">',
          '    <button type="button" class="ed-split-promote" id="edSplitPromote" title="将主视图切换为当前条目">切到主视图 ↗</button>',
          '    <button type="button" class="ed-split-close" id="edSplitClose" title="关闭分屏 (Esc)" aria-label="关闭分屏">×</button>',
          '  </div>',
          '</div>',
          '<div class="ed-split-body" id="edSplitBody"></div>',
        ].join("");
        document.body.appendChild(pane);

        document.getElementById("edSplitClose").addEventListener("click", closeSplit);
        document.getElementById("edSplitBack").addEventListener("click", () => {
          if (!historyStack.length) return;
          const prev = historyStack.pop();
          openSplit(prev, { pushHistory: false });
        });
        document.getElementById("edSplitPromote").addEventListener("click", () => {
          if (!currentUrl) return;
          const target = currentUrl;
          closeSplit();
          if (typeof window.spaNavigate === "function") {
            window.spaNavigate(new URL(target, window.location.href));
          } else {
            window.location.href = target;
          }
        });
        return pane;
      }

      function closeSplit() {
        activeToken += 1;
        currentUrl = "";
        historyStack = [];
        document.body.classList.remove("ed-split-open");
        const pane = document.getElementById("edSplitPane");
        if (pane) pane.hidden = true;
      }

      function normalizeLinks(root, baseHref) {
        root.querySelectorAll("a[href]").forEach((a) => {
          const raw = a.getAttribute("href");
          if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("javascript:")) return;
          try {
            a.setAttribute("href", new URL(raw, baseHref).href);
          } catch (_) {}
        });
        root.querySelectorAll("img[src]").forEach((img) => {
          const raw = img.getAttribute("src");
          if (!raw) return;
          try {
            img.setAttribute("src", new URL(raw, baseHref).href);
          } catch (_) {}
        });
      }

      async function openSplit(url, { pushHistory = true } = {}) {
        const pane = ensurePane();
        const resolved = new URL(url, window.location.href);
        if (pushHistory && currentUrl && currentUrl !== resolved.href) {
          historyStack.push(currentUrl);
        }
        currentUrl = resolved.href;

        const token = ++activeToken;
        document.body.classList.add("ed-split-open");
        pane.hidden = false;

        const backBtn = document.getElementById("edSplitBack");
        const titleEl = document.getElementById("edSplitTitle");
        const bodyEl = document.getElementById("edSplitBody");
        backBtn.hidden = historyStack.length === 0;
        titleEl.textContent = "加载中…";
        bodyEl.innerHTML = '<div class="ed-split-loading">正在加载条目内容…</div>';
        bodyEl.scrollTop = 0;

        try {
          const res = await fetch(resolved.href, { credentials: "same-origin" });
          if (token !== activeToken) return;
          if (!res.ok) throw new Error("HTTP " + res.status);
          const html = await res.text();
          if (token !== activeToken) return;

          const doc = new DOMParser().parseFromString(html, "text/html");
          const h1 = doc.querySelector("h1.article-title");
          const title = (h1 && h1.textContent.trim()) || (doc.title || "").trim() || "条目预览";
          titleEl.textContent = title;
          titleEl.title = title;

          const frag = document.createDocumentFragment();
          const meta = doc.querySelector(".content-meta");
          if (meta) {
            const metaClone = meta.cloneNode(true);
            metaClone.classList.add("ed-split-content-meta");
            frag.appendChild(metaClone);
          }
          const tags = doc.querySelector("ul.tags");
          if (tags) {
            const tagsClone = tags.cloneNode(true);
            normalizeLinks(tagsClone, resolved.href);
            frag.appendChild(tagsClone);
          }
          const article = doc.querySelector(".center article") || doc.querySelector("article");
          if (article) {
            const clone = article.cloneNode(true);
            normalizeLinks(clone, resolved.href);
            frag.appendChild(clone);
          } else {
            const empty = document.createElement("p");
            empty.className = "ed-split-loading";
            empty.textContent = "未找到可预览的正文内容，可点击右上角切到主视图查看。";
            frag.appendChild(empty);
          }

          bodyEl.replaceChildren(frag);
          if (resolved.hash) {
            const targetId = decodeURIComponent(resolved.hash.slice(1));
            const anchor = bodyEl.querySelector("#" + CSS.escape(targetId));
            if (anchor) anchor.scrollIntoView({ block: "start" });
          }
        } catch (err) {
          if (token !== activeToken) return;
          titleEl.textContent = "加载失败";
          bodyEl.innerHTML = '<div class="ed-split-loading">无法加载该条目（' + String(err.message || err) + '），可点击右上角切到主视图打开。</div>';
        }
      }

      document.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (window.innerWidth < 960) return;

        const link = event.target && event.target.closest ? event.target.closest("a.internal") : null;
        if (!link) return;
        if (link.classList.contains("tag-link") || link.classList.contains("broken")) return;
        if (link.getAttribute("role") === "anchor" || link.hasAttribute("data-no-popover")) return;

        const inSplit = Boolean(link.closest("#edSplitPane"));
        const inArticle = Boolean(link.closest(".center article, .note-properties, .backlinks"));
        if (!inSplit && !inArticle) return;
        if (!inSplit && document.body.dataset.slug === "index") return;

        const rawHref = link.getAttribute("href");
        if (!rawHref || rawHref.startsWith("#")) return;
        let dest;
        try {
          dest = new URL(rawHref, window.location.href);
        } catch (_) {
          return;
        }
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.hash) return;

        event.preventDefault();
        event.stopImmediatePropagation();
        openSplit(dest.href, { pushHistory: inSplit });
      }, true);

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && document.body.classList.contains("ed-split-open")) {
          closeSplit();
        }
      });

      document.addEventListener("nav", () => {
        closeSplit();
      });
    }

    function initRecentBoardTabs() {
      document.querySelectorAll(".ed-recent-board").forEach((board) => {
        if (board.dataset.edRecentBound === "1") return;
        board.dataset.edRecentBound = "1";
        const tabs = Array.from(board.querySelectorAll(".ed-recent-tab"));
        const cards = Array.from(board.querySelectorAll(".ed-recent-card"));
        const moreLink = board.querySelector(".ed-recent-more");
        function applyFilter(typeKey) {
          tabs.forEach((tab) => {
            const on = tab.dataset.recentType === typeKey;
            tab.classList.toggle("active", on);
            tab.setAttribute("aria-pressed", String(on));
          });
          let shown = 0;
          cards.forEach((card) => {
            const match = typeKey === "all"
              ? card.dataset.recentAll === "1"
              : card.dataset.recentType === typeKey;
            card.hidden = !match;
            if (match) shown += 1;
          });
          if (moreLink) {
            const activeTab = tabs.find((t) => t.dataset.recentType === typeKey);
            const href = activeTab && activeTab.dataset.baseHref;
            const label = activeTab && activeTab.dataset.typeLabel;
            if (href && label) {
              moreLink.href = href;
              moreLink.textContent = "浏览全部「" + label + "」索引 →";
              moreLink.hidden = false;
            } else {
              moreLink.hidden = true;
            }
          }
          board.dataset.activeCount = String(shown);
        }
        tabs.forEach((tab) => {
          tab.addEventListener("click", () => applyFilter(tab.dataset.recentType || "all"));
        });
        applyFilter("all");
      });
    }

    function initHeroGlyphConstellation() {
      const SHAPES = [
        { name: "A", pts: [[50, 14, "top"], [22, 86, "bottom"], [78, 86, "bottom"], [34, 56, "left"], [66, 56, "right"]], edges: [[0, 3], [3, 1], [0, 4], [4, 2], [3, 4]] },
        { name: "E", pts: [[26, 16, "top"], [74, 16, "top"], [26, 50, "left"], [66, 50, "right"], [26, 84, "bottom"], [74, 84, "bottom"]], edges: [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5]] },
        { name: "F", pts: [[28, 16, "top"], [76, 16, "top"], [28, 50, "left"], [66, 50, "right"], [28, 86, "bottom"]], edges: [[0, 1], [0, 2], [2, 3], [2, 4]] },
        { name: "H", pts: [[24, 16, "top"], [24, 50, "left"], [24, 84, "bottom"], [76, 16, "top"], [76, 50, "right"], [76, 84, "bottom"]], edges: [[0, 1], [1, 2], [3, 4], [4, 5], [1, 4]] },
        { name: "K", pts: [[26, 16, "top"], [26, 50, "left"], [26, 84, "bottom"], [76, 16, "top"], [76, 84, "bottom"]], edges: [[0, 1], [1, 2], [1, 3], [1, 4]] },
        { name: "M", pts: [[18, 84, "bottom"], [22, 18, "top"], [50, 56, "bottom"], [78, 18, "top"], [82, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
        { name: "N", pts: [[24, 84, "bottom"], [24, 16, "top"], [76, 84, "bottom"], [76, 16, "top"]], edges: [[0, 1], [1, 2], [2, 3]] },
        { name: "T", pts: [[20, 20, "top"], [50, 20, "top"], [80, 20, "top"], [50, 84, "bottom"]], edges: [[0, 1], [1, 2], [1, 3]] },
        { name: "V", pts: [[22, 18, "top"], [50, 84, "bottom"], [78, 18, "top"]], edges: [[0, 1], [1, 2]] },
        { name: "W", pts: [[16, 18, "top"], [33, 84, "bottom"], [50, 46, "top"], [67, 84, "bottom"], [84, 18, "top"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
        { name: "X", pts: [[24, 18, "top"], [76, 18, "top"], [50, 50, "right"], [24, 82, "bottom"], [76, 82, "bottom"]], edges: [[0, 2], [2, 4], [1, 2], [2, 3]] },
        { name: "Y", pts: [[24, 18, "top"], [76, 18, "top"], [50, 50, "right"], [50, 86, "bottom"]], edges: [[0, 2], [1, 2], [2, 3]] },
        { name: "Z", pts: [[22, 18, "top"], [78, 18, "top"], [22, 82, "bottom"], [78, 82, "bottom"]], edges: [[0, 1], [1, 2], [2, 3]] },
        { name: "□ 正方形", pts: [[24, 20, "top"], [76, 20, "top"], [76, 80, "bottom"], [24, 80, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
        { name: "△ 三角形", pts: [[50, 16, "top"], [80, 82, "bottom"], [20, 82, "bottom"]], edges: [[0, 1], [1, 2], [2, 0]] },
        { name: "◇ 菱形", pts: [[50, 14, "top"], [82, 50, "right"], [50, 86, "bottom"], [18, 50, "left"]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
        { name: "⬠ 五边形", pts: [[50, 14, "top"], [82, 40, "right"], [70, 84, "bottom"], [30, 84, "bottom"], [18, 40, "left"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
        { name: "⬡ 六边形", pts: [[32, 16, "top"], [68, 16, "top"], [84, 50, "right"], [68, 84, "bottom"], [32, 84, "bottom"], [16, 50, "left"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] },
        { name: "☆ 五角星", pts: [[50, 14, "top"], [82, 40, "right"], [70, 84, "bottom"], [30, 84, "bottom"], [18, 40, "left"]], edges: [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]] },
        { name: "⌛ 沙漏", pts: [[24, 16, "top"], [76, 16, "top"], [50, 50, "right"], [24, 84, "bottom"], [76, 84, "bottom"]], edges: [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]] },
        { name: "✦ 北斗七星", pts: [[14, 34, "top"], [28, 28, "top"], [42, 42, "bottom"], [56, 52, "top"], [60, 78, "bottom"], [84, 72, "bottom"], [82, 44, "top"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
        { name: "✦ 十字星", pts: [[50, 14, "top"], [80, 50, "right"], [50, 86, "bottom"], [20, 50, "left"], [50, 50, "bottom"]], edges: [[0, 4], [4, 2], [3, 4], [4, 1]] },
        { name: "✦ 钻石", pts: [[30, 18, "top"], [70, 18, "top"], [86, 40, "right"], [50, 86, "bottom"], [14, 40, "left"], [50, 40, "top"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [5, 2], [0, 5], [1, 5], [5, 3]] },
        { name: "⌂ 书房", pts: [[50, 14, "top"], [80, 44, "right"], [80, 84, "bottom"], [20, 84, "bottom"], [20, 44, "left"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 1]] },
        { name: "📖 展开的书", pts: [[16, 24, "top"], [50, 34, "top"], [84, 24, "top"], [84, 76, "bottom"], [50, 86, "bottom"], [16, 76, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4]] },
        { name: "∞ 无限", pts: [[16, 50, "left"], [34, 20, "top"], [50, 50, "top"], [66, 80, "bottom"], [84, 50, "right"], [66, 20, "top"], [34, 80, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [2, 6], [6, 0]] },
        { name: "⚡ 灵感闪电", pts: [[60, 14, "top"], [26, 52, "left"], [58, 52, "right"], [38, 86, "bottom"]], edges: [[0, 1], [1, 2], [2, 3]] },
        { name: "1 数字一", pts: [[38, 28, "left"], [52, 16, "top"], [52, 50, "right"], [52, 84, "bottom"], [34, 84, "bottom"], [70, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [4, 3], [3, 5]] },
        { name: "2 数字二", pts: [[28, 18, "top"], [72, 18, "top"], [72, 48, "right"], [28, 52, "left"], [28, 84, "bottom"], [72, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
        { name: "3 数字三", pts: [[28, 18, "top"], [72, 18, "top"], [72, 50, "right"], [38, 50, "left"], [72, 84, "bottom"], [28, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5]] },
        { name: "4 数字四", pts: [[62, 16, "top"], [28, 56, "left"], [62, 56, "right"], [76, 56, "bottom"], [62, 86, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [0, 2], [2, 4]] },
        { name: "5 数字五", pts: [[72, 18, "top"], [28, 18, "top"], [28, 48, "left"], [72, 48, "right"], [72, 84, "bottom"], [28, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
        { name: "6 数字六", pts: [[72, 18, "top"], [28, 18, "top"], [28, 50, "left"], [28, 84, "bottom"], [72, 84, "bottom"], [72, 50, "right"]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2]] },
        { name: "7 数字七", pts: [[26, 18, "top"], [74, 18, "top"], [52, 52, "right"], [34, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3]] },
        { name: "8 数字八", pts: [[30, 18, "top"], [70, 18, "top"], [30, 50, "left"], [70, 50, "right"], [30, 84, "bottom"], [70, 84, "bottom"]], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]] },
        { name: "9 数字九", pts: [[28, 18, "top"], [72, 18, "top"], [72, 50, "right"], [28, 50, "left"], [72, 84, "bottom"], [28, 84, "bottom"]], edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5]] },
      ];

      document.querySelectorAll(".ed-hero-glyph").forEach((box) => {
        if (box.dataset.edGlyphBound === "1") return;
        box.dataset.edGlyphBound = "1";
        const CODE_TO_META = {
          c: { k: "concepts", l: "概念" },
          a: { k: "arguments", l: "论证" },
          t: { k: "theories", l: "理论" },
          m: { k: "methods", l: "方法" },
          p: { k: "persons", l: "人物" },
          f: { k: "facts", l: "事实" },
          i: { k: "instruments", l: "量表" },
          o: { k: "other", l: "条目" },
        };
        function unpackAtlas(raw) {
          if (!raw || !Array.isArray(raw.nodes)) return raw;
          const nodes = raw.nodes.map((entry) => {
            if (Array.isArray(entry)) {
              const meta = CODE_TO_META[entry[2]] || CODE_TO_META.o;
              return { t: entry[0], h: entry[1], k: meta.k, l: meta.l, n: entry[3] || 0 };
            }
            return entry;
          });
          return { nodes, shapes: raw.shapes || {}, stats: raw.stats || {} };
        }

        let atlas = null;
        let pool = [];
        try {
          if (box.dataset.glyphAtlas) {
            atlas = unpackAtlas(JSON.parse(box.dataset.glyphAtlas));
          }
        } catch (_) {}
        try {
          if (!atlas && box.dataset.glyphPool) {
            pool = JSON.parse(box.dataset.glyphPool || "[]");
          }
        } catch (_) {}
        let nodesTable = atlas && Array.isArray(atlas.nodes) ? atlas.nodes : pool;
        if (!nodesTable.length) return;

        let availableShapes = atlas && atlas.shapes
          ? SHAPES.filter((s) => Array.isArray(atlas.shapes[s.name]) && atlas.shapes[s.name].length > 0)
          : SHAPES;
        if (!availableShapes.length) return;

        const stage = box.querySelector("[data-glyph-stage]");
        const labelEl = box.querySelector("[data-glyph-label]");
        const captionEl = box.querySelector("[data-glyph-caption]");
        const nextBtn = box.querySelector("[data-glyph-next]");
        if (!stage) return;

        let lastShapeIdx = -1;
        const sampleCursor = new Map();
        const defaultCaption = atlas
          ? "真实链接子图 · 每条连线均为知识库真实引用 · 悬停亮起邻接"
          : "每个断点都是一个真实条目 · 悬停亮起连线 · 点击直达";

        const glyphSrc = box.dataset.glyphSrc || "";
        let fullAtlasLoaded = false;
        function loadFullAtlas() {
          if (!glyphSrc || fullAtlasLoaded) return;
          fullAtlasLoaded = true;
          if (!window.__glyphAtlasPromise) {
            window.__glyphAtlasPromise = fetch(glyphSrc)
              .then((r) => (r.ok ? r.json() : null))
              .then((data) => (data ? unpackAtlas(data) : null))
              .catch(() => null);
          }
          window.__glyphAtlasPromise.then((full) => {
            if (!full || !Array.isArray(full.nodes) || !full.nodes.length) return;
            atlas = full;
            nodesTable = full.nodes;
            const nextShapes = SHAPES.filter(
              (s) => Array.isArray(full.shapes[s.name]) && full.shapes[s.name].length > 0,
            );
            if (nextShapes.length) availableShapes = nextShapes;
            sampleCursor.clear();
            box.dataset.glyphFullLoaded = String(full.stats?.totalSamples || 0);
          });
        }
        if (glyphSrc) {
          if ("requestIdleCallback" in window) {
            window.requestIdleCallback(() => loadFullAtlas(), { timeout: 2500 });
          } else {
            window.setTimeout(() => loadFullAtlas(), 1200);
          }
        }

        function pickRandomNotes(count) {
          const copy = nodesTable.slice();
          for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
          }
          return copy.slice(0, count);
        }

        function pickRealSubgraph(shape) {
          if (atlas && atlas.shapes && Array.isArray(atlas.shapes[shape.name]) && atlas.shapes[shape.name].length) {
            const list = atlas.shapes[shape.name];
            const prev = sampleCursor.has(shape.name) ? sampleCursor.get(shape.name) : Math.floor(Math.random() * list.length);
            const next = (prev + 1) % list.length;
            sampleCursor.set(shape.name, next);
            return list[next].map((idx) => atlas.nodes[idx]);
          }
          return pickRandomNotes(shape.pts.length);
        }

        function shortTitle(text) {
          const clean = String(text || "").trim();
          return clean.length > 22 ? clean.slice(0, 21) + "…" : clean;
        }

        function renderShape(shapeIdx) {
          const shape = availableShapes[shapeIdx];
          lastShapeIdx = shapeIdx;
          const notes = pickRealSubgraph(shape);
          if (labelEl) labelEl.textContent = "SHAPE · " + shape.name;
          if (captionEl) captionEl.textContent = defaultCaption;

          const svgNS = "http://www.w3.org/2000/svg";
          const svg = document.createElementNS(svgNS, "svg");
          svg.setAttribute("class", "ed-glyph-svg");
          svg.setAttribute("viewBox", "0 0 100 100");
          svg.setAttribute("preserveAspectRatio", "none");
          svg.setAttribute("aria-hidden", "true");

          const edgeEls = shape.edges.map(([a, b]) => {
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute("x1", String(shape.pts[a][0]));
            line.setAttribute("y1", String(shape.pts[a][1]));
            line.setAttribute("x2", String(shape.pts[b][0]));
            line.setAttribute("y2", String(shape.pts[b][1]));
            line.setAttribute("class", "ed-glyph-edge");
            line.dataset.a = String(a);
            line.dataset.b = String(b);
            svg.appendChild(line);
            return line;
          });

          const nodesWrap = document.createElement("div");
          nodesWrap.className = "ed-glyph-nodes";

          shape.pts.forEach(([x, y, pos], idx) => {
            const note = notes[idx] || nodesTable[idx % nodesTable.length];
            const safePos = (pos === "left" && x <= 32) ? "top" : (pos === "right" && x >= 68) ? "top" : pos;
            const link = document.createElement("a");
            link.href = note.h;
            link.className = "ed-glyph-node internal pos-" + safePos + " type-" + note.k;
            link.style.left = x + "%";
            link.style.top = y + "%";
            link.title = note.l + " · " + note.t;

            const dot = document.createElement("span");
            dot.className = "ed-glyph-dot";
            dot.setAttribute("aria-hidden", "true");

            const tag = document.createElement("span");
            tag.className = "ed-glyph-tag";
            tag.textContent = shortTitle(note.t);

            link.append(dot, tag);
            link.addEventListener("mouseenter", () => {
              edgeEls.forEach((el) => {
                const hit = el.dataset.a === String(idx) || el.dataset.b === String(idx);
                el.classList.toggle("lit", hit);
              });
              if (captionEl) {
                captionEl.textContent = "「" + note.l + "」" + note.t + " · 全库 " + note.n + " 条真实链接";
              }
            });
            link.addEventListener("mouseleave", () => {
              edgeEls.forEach((el) => el.classList.remove("lit"));
              if (captionEl) captionEl.textContent = defaultCaption;
            });
            nodesWrap.appendChild(link);
          });

          stage.replaceChildren(svg, nodesWrap);
        }

        function nextRandom() {
          let next = Math.floor(Math.random() * availableShapes.length);
          if (next === lastShapeIdx) next = (next + 1) % availableShapes.length;
          renderShape(next);
        }

        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            loadFullAtlas();
            nextRandom();
          });
        }
        nextRandom();
      });
    }

    function loadContentIndex() {
      if (!window.__edContentIndexPromise) {
        if (typeof fetchData !== "undefined" && fetchData && typeof fetchData.then === "function") {
          window.__edContentIndexPromise = Promise.resolve(fetchData).catch(() => ({}));
        } else {
          window.__edContentIndexPromise = fetch("/static/contentIndex.json", { credentials: "same-origin" })
            .then((r) => (r.ok ? r.json() : {}))
            .catch(() => ({}));
        }
      }
      return window.__edContentIndexPromise;
    }

    function initBasesFilterBar() {
      const BUCKET_LABELS = {
        // Countries & regions (facts & persons)
        china: "中国", us: "美国", usa: "美国", uk: "英国", denmark: "丹麦",
        finland: "芬兰", australia: "澳大利亚", "new-zealand": "新西兰", newzealand: "新西兰",
        global: "全球", eu: "欧盟", europe: "欧洲", japan: "日本", germany: "德国",
        france: "法国", netherlands: "荷兰", canada: "加拿大", singapore: "新加坡",
        "hong-kong": "香港", hongkong: "香港", taiwan: "台湾", macau: "澳门",
        russia: "俄罗斯", korea: "韩国", "south-korea": "韩国", sweden: "瑞典",
        norway: "挪威", switzerland: "瑞士", poland: "波兰", portugal: "葡萄牙",
        ireland: "爱尔兰", italy: "意大利", spain: "西班牙", india: "印度",
        brazil: "巴西", mexico: "墨西哥", africa: "非洲", asia: "亚洲",
        "east-asia": "东亚", "latin-america": "拉美", estonia: "爱沙尼亚",
        austria: "奥地利", belgium: "比利时", greece: "希腊", hungary: "匈牙利",
        chile: "智利", argentina: "阿根廷", indonesia: "印尼", malaysia: "马来西亚",
        philippines: "菲律宾", pakistan: "巴基斯坦", vietnam: "越南", thailand: "泰国",
        israel: "以色列", "south-africa": "南非", multi: "跨国比较",
        bolivia: "玻利维亚", brunei: "文莱", bulgaria: "保加利亚", cambodia: "柬埔寨",
        cyprus: "塞浦路斯", czech: "捷克", ecuador: "厄瓜多尔", eswatini: "斯威士兰",
        ghana: "加纳", haiti: "海地", myanmar: "缅甸", paraguay: "巴拉圭",
        peru: "秘鲁", schools: "学派", turkey: "土耳其", uae: "阿联酋",
        ukraine: "乌克兰", venezuela: "委内瑞拉", "united states": "美国",
        // Fact kinds
        document: "文献档案", event: "事件", infrastructure: "基础设施",
        institution: "制度机构", organization: "组织", policy: "政策", program: "项目",
        // Domains (concepts / theories)
        "research-methodology": "研究方法", "comparative-education": "比较教育",
        "curriculum": "课程", "instruction-pedagogy": "教学法",
        "educational-policy-reform": "教育政策改革", "higher-education": "高等教育",
        "educational-psychology": "教育心理学", "learning-science-cognitive-science": "学习科学",
        "political-economy-geopolitics": "政治经济", "competency-and-assessment": "能力与测评",
        "educational-philosophy": "教育哲学", "sociology-of-education": "教育社会学",
        "teacher-education": "教师教育", "educational-technology": "教育技术",
        "educational-leadership-administration": "教育领导与管理", "educational-finance": "教育财政",
        "epistemology": "认识论", "economics": "经济学", "academic-writing": "学术写作",
        "chinese-philosophy": "中国哲学", "science-policy": "科学政策",
        "science-communication": "科学传播", "ethics-of-technology": "技术伦理",
        "university-industry-collaboration": "产学研合作",
        "argumentation-and-logic": "论证与逻辑", "learning-cognition": "学习与认知",
        // Arguments
        books: "专著", "journal-articles": "期刊论文", "reports-policy-documents": "政策报告",
        // Methods
        quantitative: "定量方法", qualitative: "质性方法", mixed: "混合方法", "mixed-methods": "混合方法",
        "review-synthesis": "系统综述", "design-causal": "因果设计",
        // Instruments (unified Chinese, plural & singular)
        questionnaires: "问卷", questionnaire: "问卷",
        scales: "量表", scale: "量表",
        rubrics: "量规", rubric: "量规",
        tests: "测验", test: "测验",
        observation: "观察工具", "observation-tools": "观察工具", "observation-tool": "观察工具",
        checklists: "核查表", checklist: "核查表",
        inventories: "测查清单", inventory: "测查清单",
        "interview-tools": "访谈工具", "interview-tool": "访谈工具",
      };

      const PAGE_DIM = {
        "bases/facts": { prefix: "wiki/facts/", label: "国家 / 地区", all: "全部国家 / 地区" },
        "bases/persons": { prefix: "wiki/persons/", label: "国家 / 地区", all: "全部国家 / 地区" },
        "bases/concepts": { prefix: "wiki/concepts/", label: "知识领域", all: "全部知识领域" },
        "bases/theories": { prefix: "wiki/theories/", label: "理论领域", all: "全部理论领域" },
        "bases/arguments": { prefix: "wiki/arguments/", label: "文献类型", all: "全部文献类型" },
        "bases/methods": { prefix: "wiki/methods/", label: "方法范式", all: "全部方法范式" },
        "bases/instruments": { prefix: "wiki/instruments/", label: "工具类型", all: "全部工具类型" },
      };

      function labelBucket(key) {
        const k = String(key || "").toLowerCase();
        return BUCKET_LABELS[k] || key;
      }

      document.querySelectorAll(".bases-page").forEach((page) => {
        if (page.dataset.edBasesBound === "1") return;
        page.dataset.edBasesBound = "1";

        const views = Array.from(page.querySelectorAll(".bases-view"));
        const tabWrap = page.querySelector(".bases-view-tabs");
        const tabBtns = tabWrap ? Array.from(tabWrap.querySelectorAll("button")) : [];
        const container = page.querySelector(".bases-view-container");
        if (!views.length || !container) return;

        // 1. Hide empty views' tabs so users never hit "No data found."
        let firstNonEmptyIdx = -1;
        views.forEach((view, idx) => {
          const isEmpty = Boolean(view.querySelector(".bases-empty")) ||
            (view.querySelectorAll(".bases-card").length === 0 &&
             view.querySelectorAll("tbody tr:not(.bases-table-group-header)").length === 0);
          if (!isEmpty && firstNonEmptyIdx < 0) firstNonEmptyIdx = idx;
          if (isEmpty && tabBtns[idx]) {
            tabBtns[idx].hidden = true;
          }
        });
        const activeView = views.find((v) => v.classList.contains("is-active"));
        if (activeView && activeView.querySelector(".bases-empty") && firstNonEmptyIdx >= 0 && tabBtns[firstNonEmptyIdx]) {
          tabBtns[firstNonEmptyIdx].click();
        }

        const pageSlug = String(document.body.dataset.slug || "").toLowerCase();
        const dimCfg = PAGE_DIM[pageSlug] || null;

        function slugForEl(el) {
          if (el.dataset.slug) return el.dataset.slug;
          const a = el.querySelector("a.internal[data-slug], a.bases-card-title");
          if (a && a.dataset.slug) return a.dataset.slug;
          if (a && a.getAttribute("href")) {
            try {
              const p = new URL(a.getAttribute("href"), window.location.href).pathname;
              return decodeURIComponent(p).replace(/^\\/+|\\/+$/g, "").replace(/\\.html$/i, "");
            } catch (_) {}
          }
          return "";
        }

        function bucketForEl(el) {
          if (!dimCfg) return "";
          const slug = slugForEl(el).toLowerCase();
          if (!slug.startsWith(dimCfg.prefix)) return "";
          const rest = slug.slice(dimCfg.prefix.length);
          const parts = rest.split("/");
          return parts.length >= 2 ? parts[0] : "";
        }

        function journalForEl(el) {
          if (pageSlug !== "bases/arguments") return "";
          const slug = slugForEl(el);
          const lower = slug.toLowerCase();
          const prefix = "wiki/arguments/journal-articles/";
          if (!lower.startsWith(prefix)) return "";
          const rest = slug.slice(prefix.length);
          const parts = rest.split("/");
          return parts.length >= 2 ? parts[0].replace(/-/g, " ") : "";
        }

        function yearForEl(el) {
          const cell = el.querySelector(
            '.bases-card-row[data-column="year"] .bases-card-value, ' +
            '.bases-card-row[data-column="original_year"] .bases-card-value, ' +
            'td[data-column="year"], td[data-column="original_year"]'
          );
          if (!cell) return "";
          const m = (cell.textContent || "").match(/(19|20)\\d{2}/);
          return m ? m[0] : "";
        }

        // Localize English taxonomy slugs inside card metadata cells to unified Chinese
        const TAXONOMY_COLS = '[data-column="domain"], [data-column="theory_field"], [data-column="method_family"], [data-column="fact_region"], [data-column="fact_kind"], [data-column="person_region"], [data-column="instrument_type"]';
        page.querySelectorAll(".bases-card-row").forEach((row) => {
          if (!row.matches(TAXONOMY_COLS)) return;
          const valEl = row.querySelector(".bases-card-value .bases-text, .bases-card-value");
          if (!valEl) return;
          const raw = (valEl.textContent || "").trim();
          const zh = BUCKET_LABELS[raw.toLowerCase()];
          if (zh && zh !== raw) {
            valEl.textContent = zh;
          }
        });

        // 2. Collect semantic dimension buckets, journals (for arguments), and years
        const bucketCounts = new Map();
        const journalCounts = new Map();
        const yearCounts = new Map();
        const seenSlugs = new Set();
        page.querySelectorAll(".bases-card, tbody tr:not(.bases-table-group-header)").forEach((el) => {
          const s = slugForEl(el).toLowerCase();
          if (!s || seenSlugs.has(s)) return;
          seenSlugs.add(s);
          const b = bucketForEl(el);
          if (b) bucketCounts.set(b, (bucketCounts.get(b) || 0) + 1);
          const j = journalForEl(el);
          if (j) journalCounts.set(j, (journalCounts.get(j) || 0) + 1);
          const y = yearForEl(el);
          if (y) yearCounts.set(y, (yearCounts.get(y) || 0) + 1);
        });
        const buckets = [...bucketCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        const journals = [...journalCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        const years = [...yearCounts.entries()].sort((a, b) => Number(b[0]) - Number(a[0]));

        // 3. Build single-row editorial command filter bar (search + bucket + cascading journal + year + sort + count + reset)
        const bar = document.createElement("div");
        bar.className = "ed-bases-toolbar";
        bar.innerHTML = [
          '<div class="ed-bases-row">',
          '  <div class="ed-bases-search-wrap">',
          '    <svg class="ed-search-icon" width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">',
          '      <circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.6"/>',
          '      <path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
          '    </svg>',
          '    <input type="search" class="ed-bases-search" placeholder="筛选当前索引的标题 / 摘要 / 分类 / 标签…" aria-label="筛选当前索引">',
          '  </div>',
          buckets.length ? '<select class="ed-bases-select ed-bases-bucket" aria-label="' + dimCfg.label + '"><option value="">' + dimCfg.all + '</option></select>' : '',
          journals.length ? '<select class="ed-bases-select ed-bases-journal" aria-label="选择期刊" hidden><option value="">全部期刊</option></select>' : '',
          years.length ? '<select class="ed-bases-select ed-bases-year" aria-label="选择年份"><option value="">全部年份</option></select>' : '',
          '  <select class="ed-bases-select ed-bases-sort" aria-label="排序方式">',
          '    <option value="default">默认排序</option>',
          '    <option value="created-desc">最近新建</option>',
          '    <option value="created-asc">最早新建</option>',
          '    <option value="links">连接数优先</option>',
          years.length ? '    <option value="year-desc">年份最新</option>' : '',
          '    <option value="az">标题 A–Z</option>',
          '    <option value="za">标题 Z–A</option>',
          '  </select>',
          '  <span class="ed-bases-count" role="status"></span>',
          '  <button type="button" class="ed-bases-reset">重置</button>',
          '</div>',
        ].join("");

        const bucketSel = bar.querySelector(".ed-bases-bucket");
        const journalSel = bar.querySelector(".ed-bases-journal");
        const yearSel = bar.querySelector(".ed-bases-year");
        let activeBucket = "";
        let activeJournal = "";
        let activeYear = "";

        function syncBucketUI() {
          if (bucketSel) {
            bucketSel.value = activeBucket;
            bucketSel.dataset.active = String(Boolean(activeBucket));
          }
          if (journalSel) {
            const showJournal = activeBucket === "journal-articles";
            journalSel.hidden = !showJournal;
            if (!showJournal) activeJournal = "";
            journalSel.value = activeJournal;
            journalSel.dataset.active = String(Boolean(activeJournal));
          }
          if (yearSel) {
            yearSel.value = activeYear;
            yearSel.dataset.active = String(Boolean(activeYear));
          }
        }

        if (bucketSel) {
          buckets.forEach(([key, count]) => {
            const name = labelBucket(key);
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = name + " (" + count + ")";
            bucketSel.appendChild(opt);
          });
          bucketSel.addEventListener("change", () => {
            activeBucket = bucketSel.value;
            syncBucketUI();
            applyBasesFilter();
          });
        }

        if (journalSel) {
          journals.forEach(([name, count]) => {
            const opt = document.createElement("option");
            opt.value = name.toLowerCase();
            opt.textContent = name + " (" + count + ")";
            journalSel.appendChild(opt);
          });
          journalSel.addEventListener("change", () => {
            activeJournal = journalSel.value;
            syncBucketUI();
            applyBasesFilter();
          });
        }

        if (yearSel) {
          years.forEach(([yr, count]) => {
            const opt = document.createElement("option");
            opt.value = yr;
            opt.textContent = yr + " (" + count + ")";
            yearSel.appendChild(opt);
          });
          yearSel.addEventListener("change", () => {
            activeYear = yearSel.value;
            syncBucketUI();
            applyBasesFilter();
          });
        }

        const searchInput = bar.querySelector(".ed-bases-search");
        const sortSel = bar.querySelector(".ed-bases-sort");
        const countEl = bar.querySelector(".ed-bases-count");
        const resetBtn = bar.querySelector(".ed-bases-reset");
        const tagsRow = null;
        const tagListEl = null;

        container.parentNode.insertBefore(bar, container);

        let indexData = null;
        let activeTag = "";

        function entryForEl(el) {
          if (!indexData) return null;
          const slug = slugForEl(el);
          if (!slug) return null;
          return indexData[slug] || indexData[slug.toLowerCase()] || null;
        }

        function itemMeta(el) {
          const titleEl = el.querySelector(".bases-card-title, td[data-column='file.name'], a.internal");
          const title = (titleEl ? titleEl.textContent : el.textContent || "").trim();
          const entry = entryForEl(el);
          const tags = Array.isArray(entry && entry.tags) ? entry.tags.map((t) => String(t)) : [];
          const bucket = bucketForEl(el);
          const journal = journalForEl(el).toLowerCase();
          const year = yearForEl(el);
          const text = ((el.textContent || "") + " " + labelBucket(bucket) + " " + bucket + " " + journal + " " + year + " " + tags.join(" ")).toLowerCase();
          const linkCell = el.querySelector('.bases-card-row[data-column$="related_count"] .bases-card-value, td[data-column$="related_count"]');
          const numMatch = linkCell ? linkCell.textContent.match(/\\d+/) : null;
          const links = numMatch
            ? parseInt(numMatch[0], 10)
            : (Array.isArray(entry && entry.links) ? entry.links.length : 0);
          const createdTs = Number(el.dataset.created || 0) || 0;
          return { title, text, tags, bucket, journal, year: year ? Number(year) : 0, yearStr: year, links, createdTs };
        }

        function buildQuickTags() {
          if (!indexData || !tagListEl) return;
          const current = views.find((v) => v.classList.contains("is-active")) || views[0];
          if (!current) return;
          const items = current.querySelectorAll(".bases-card, tbody tr:not(.bases-table-group-header)");
          const counts = new Map();
          items.forEach((el) => {
            const entry = entryForEl(el);
            if (!entry || !Array.isArray(entry.tags)) return;
            entry.tags.forEach((raw) => {
              const tag = String(raw || "").replace(/^#/, "").trim();
              if (!tag) return;
              counts.set(tag, (counts.get(tag) || 0) + 1);
            });
          });
          const top = [...counts.entries()]
            .filter(([, c]) => c >= 2)
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, 10);
          if (!tagsRow || !tagListEl) return;
          if (!top.length) {
            tagsRow.hidden = true;
            return;
          }
          tagListEl.replaceChildren();
          top.forEach(([tag, count]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ed-bases-tag-pill";
            btn.dataset.tag = tag;
            btn.setAttribute("aria-pressed", String(activeTag === tag));
            if (activeTag === tag) btn.classList.add("active");
            btn.innerHTML = "#" + tag + " <em>" + count + "</em>";
            btn.addEventListener("click", () => {
              activeTag = activeTag === tag ? "" : tag;
              tagListEl.querySelectorAll(".ed-bases-tag-pill").forEach((b) => {
                const on = b.dataset.tag === activeTag;
                b.classList.toggle("active", on);
                b.setAttribute("aria-pressed", String(on));
              });
              applyBasesFilter();
            });
            tagListEl.appendChild(btn);
          });
          tagsRow.hidden = false;
        }

        // Keep only the active non-empty view in DOM so hidden duplicate views don't bloat layout/memory
        const primaryView = views.find((v) => v.classList.contains("is-active") && !v.querySelector(".bases-empty"))
          || (firstNonEmptyIdx >= 0 ? views[firstNonEmptyIdx] : views[0]);
        if (primaryView) {
          views.forEach((v) => {
            if (v !== primaryView) v.remove();
          });
          page.querySelectorAll(".bases-view-tabs").forEach((el) => el.remove());
          page.dataset.initialView = "0";
          primaryView.dataset.viewIndex = "0";
          primaryView.classList.add("is-active");
        }

        const primaryCardsWrap = primaryView ? primaryView.querySelector(".bases-cards") : null;
        const primaryTbody = primaryView ? primaryView.querySelector("tbody") : null;
        const allItems = primaryCardsWrap
          ? Array.from(primaryCardsWrap.querySelectorAll(":scope > .bases-card"))
          : primaryTbody
            ? Array.from(primaryTbody.querySelectorAll(":scope > tr:not(.bases-table-group-header)"))
            : [];
        allItems.forEach((el, idx) => {
          el.dataset.origIdx = String(idx);
        });

        let metaCache = new WeakMap();
        function getCachedMeta(el) {
          let m = metaCache.get(el);
          if (!m) {
            m = itemMeta(el);
            metaCache.set(el, m);
          }
          return m;
        }

        const PAGE_SIZE = 36;
        let currentMatched = [];
        let renderedCount = 0;

        const moreBar = document.createElement("div");
        moreBar.className = "ed-bases-more";
        moreBar.hidden = true;
        moreBar.innerHTML = '<button type="button" class="ed-bases-more-btn">加载更多</button>';
        const moreBtn = moreBar.querySelector(".ed-bases-more-btn");
        if (primaryCardsWrap && primaryCardsWrap.parentNode) {
          primaryCardsWrap.parentNode.appendChild(moreBar);
        }

        function appendNextBatch() {
          if (!primaryCardsWrap) return;
          if (renderedCount >= currentMatched.length) {
            moreBar.hidden = true;
            return;
          }
          const nextEnd = Math.min(renderedCount + PAGE_SIZE, currentMatched.length);
          const frag = document.createDocumentFragment();
          for (let i = renderedCount; i < nextEnd; i++) {
            const el = currentMatched[i];
            el.hidden = false;
            frag.appendChild(el);
          }
          primaryCardsWrap.appendChild(frag);
          renderedCount = nextEnd;
          if (renderedCount < currentMatched.length) {
            moreBar.hidden = false;
            moreBtn.textContent = "加载更多（已显示 " + renderedCount + " / " + currentMatched.length + " 条）";
          } else {
            moreBar.hidden = true;
          }
        }

        if (moreBtn) {
          moreBtn.addEventListener("click", appendNextBatch);
        }

        if (primaryCardsWrap && "IntersectionObserver" in window) {
          const lazyObserver = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                appendNextBatch();
              }
            },
            { rootMargin: "420px 0px" },
          );
          lazyObserver.observe(moreBar);
        }

        function applyBasesFilter() {
          if (!primaryView) return;
          const q = (searchInput.value || "").trim().toLowerCase();
          const sortMode = sortSel.value;
          sortSel.dataset.active = String(sortMode !== "default");

          const matched = [];
          for (let i = 0; i < allItems.length; i++) {
            const el = allItems[i];
            const { text, tags, bucket, journal, yearStr } = getCachedMeta(el);
            const okQ = !q || text.includes(q);
            const okB = !activeBucket || bucket === activeBucket;
            const okJ = !activeJournal || journal === activeJournal;
            const okY = !activeYear || yearStr === activeYear;
            const okT = !activeTag || tags.some((t) => t.replace(/^#/, "") === activeTag);
            if (okQ && okB && okJ && okY && okT) {
              matched.push(el);
            }
          }

          if (sortMode !== "default") {
            matched.sort((a, b) => {
              const ma = getCachedMeta(a);
              const mb = getCachedMeta(b);
              if (sortMode === "az") return ma.title.localeCompare(mb.title, "zh-CN");
              if (sortMode === "za") return mb.title.localeCompare(ma.title, "zh-CN");
              if (sortMode === "created-desc") return mb.createdTs - ma.createdTs || ma.title.localeCompare(mb.title, "zh-CN");
              if (sortMode === "created-asc") {
                const ta = ma.createdTs || Number.MAX_SAFE_INTEGER;
                const tb = mb.createdTs || Number.MAX_SAFE_INTEGER;
                return ta - tb || ma.title.localeCompare(mb.title, "zh-CN");
              }
              if (sortMode === "links") return mb.links - ma.links || ma.title.localeCompare(mb.title, "zh-CN");
              if (sortMode === "year-desc") return mb.year - ma.year || mb.links - ma.links || ma.title.localeCompare(mb.title, "zh-CN");
              return 0;
            });
          } else {
            matched.sort((a, b) => Number(a.dataset.origIdx) - Number(b.dataset.origIdx));
          }

          if (primaryCardsWrap) {
            currentMatched = matched;
            renderedCount = 0;
            primaryCardsWrap.replaceChildren();
            appendNextBatch();
          } else if (primaryTbody) {
            const matchedSet = new Set(matched);
            allItems.forEach((el) => {
              el.hidden = !matchedSet.has(el);
            });
            const hasGroups = primaryTbody.querySelector(".bases-table-group-header");
            if (!hasGroups) {
              const frag = document.createDocumentFragment();
              matched.forEach((el) => frag.appendChild(el));
              primaryTbody.appendChild(frag);
            }
          }

          if (countEl) {
            countEl.textContent = allItems.length
              ? (matched.length === allItems.length ? allItems.length + " 条" : matched.length + " / " + allItems.length + " 条")
              : "";
          }
        }

        let searchTimer = 0;
        searchInput.addEventListener("input", () => {
          clearTimeout(searchTimer);
          searchTimer = setTimeout(() => {
            applyBasesFilter();
            if (!indexData && searchInput.value.trim()) {
              loadContentIndex().then((data) => {
                indexData = data || {};
                metaCache = new WeakMap();
                applyBasesFilter();
              });
            }
          }, 140);
        });
        sortSel.addEventListener("change", applyBasesFilter);
        resetBtn.addEventListener("click", () => {
          searchInput.value = "";
          activeBucket = "";
          activeJournal = "";
          activeYear = "";
          syncBucketUI();
          sortSel.value = "default";
          activeTag = "";
          if (tagListEl) {
            tagListEl.querySelectorAll(".ed-bases-tag-pill").forEach((b) => {
              b.classList.remove("active");
              b.setAttribute("aria-pressed", "false");
            });
          }
          applyBasesFilter();
        });
        tabBtns.forEach((btn) => {
          btn.addEventListener("click", () => setTimeout(() => {
            applyBasesFilter();
          }, 0));
        });

        applyBasesFilter();
      });
    }

    bindEditorialNavActions();
    initSplitPane();
    initRecentBoardTabs();
    initHeroGlyphConstellation();
    initBasesFilterBar();
    document.addEventListener("nav", () => {
      bindEditorialNavActions();
      initRecentBoardTabs();
      initHeroGlyphConstellation();
      initBasesFilterBar();
    });
  `

  return Component
}

export { EditorialNav }
