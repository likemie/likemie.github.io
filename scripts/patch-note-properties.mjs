import fs from "node:fs"
import path from "node:path"
import { buildSync } from "esbuild"

const mermaidPlugin = ".quartz/plugins/obsidian-flavored-markdown"
const mermaidScript = `${mermaidPlugin}/src/scripts/mermaid.inline.ts`

const patches = [
  ...[
    [`${mermaidPlugin}/src/transformer.ts`, "calloutScript"],
    [`${mermaidPlugin}/dist/index.js`, "callout_inline_default"],
  ].map(([file, script]) => ({
    file,
    find: `      if (opts.callouts) {
        js.push({
          script: ${script},
          loadTime: "afterDOMReady",
          contentType: "inline"${file.endsWith(".ts") ? "," : ""}
        });
      }`,
    replace: `      // Quartz's prescript handles callout clicks before navigation starts.`,
  })),
  {
    file: mermaidScript,
    find: `let mermaidImport = undefined;`,
    replace: `let mermaidImport = undefined;
let nextDiagramId = 0;`,
  },
  {
    file: mermaidScript,
    find: `    textMapping.set(node, node.innerText);`,
    replace: `    textMapping.set(node, node.textContent ?? "");`,
  },
  {
    file: mermaidScript,
    find: `    // de-init any other diagrams
    for (const node of nodes) {
      node.removeAttribute("data-processed");
      const oldText = textMapping.get(node);
      if (oldText) {
        node.innerHTML = oldText;
      }
    }

`,
    replace: "",
  },
  {
    file: mermaidScript,
    find: `    await mermaid.run({ nodes });`,
    replace: `    // Let Mermaid measure in its own document-level container. The reading
    // node may be inside a collapsed callout, where SVG bounds are zero.
    for (const node of nodes) {
      if (!node.isConnected) continue;
      const id = "quartz-mermaid-" + ++nextDiagramId;
      try {
        const { svg, bindFunctions } = await mermaid.render(id, textMapping.get(node) ?? "");
        if (!node.isConnected) continue;
        node.innerHTML = svg;
        const diagram = node.querySelector("svg");
        const width = diagram?.viewBox.baseVal.width ?? 0;
        if (width > 0) diagram?.style.setProperty("--mermaid-natural-width", width + "px");
        bindFunctions?.(node);
      } catch (error) {
        document.getElementById("d" + id)?.remove();
        console.error("Could not render Mermaid diagram", error);
      }
    }`,
  },
  {
    file: mermaidScript,
    find: `      if (!content) return;
      removeAllChildren(content);

      // Clone the mermaid content
      const mermaidContent = codeBlock.querySelector("svg")!.cloneNode(true) as SVGElement;`,
    replace: `      const diagram = codeBlock.querySelector("svg");
      if (!content || !diagram) return;
      removeAllChildren(content);

      const mermaidContent = diagram.cloneNode(true) as SVGElement;`,
  },
  {
    file: ".quartz/plugins/note-properties/src/transformer.ts",
    find: `function getVisibleProperties(
  data: Record<string, unknown>,
  opts: NotePropertiesOptions,
): Record<string, unknown> {`,
    replace: `function hasVisiblePropertyValue(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some((item) => hasVisiblePropertyValue(item));
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function getVisibleProperties(
  data: Record<string, unknown>,
  opts: NotePropertiesOptions,
): Record<string, unknown> {`,
  },
  {
    file: ".quartz/plugins/note-properties/src/transformer.ts",
    find: `      if (!excluded.has(key)) {
        result[key] = value;
      }`,
    replace: `      if (!excluded.has(key) && hasVisiblePropertyValue(value)) {
        result[key] = value;
      }`,
  },
  {
    file: ".quartz/plugins/note-properties/src/transformer.ts",
    find: `    if (!excluded.has(key) && data[key] !== undefined) {
      result[key] = data[key];
    }`,
    replace: `    if (!excluded.has(key) && hasVisiblePropertyValue(data[key])) {
      result[key] = data[key];
    }`,
  },
  {
    file: ".quartz/plugins/note-properties/dist/index.js",
    find: `function getVisibleProperties(data, opts) {`,
    replace: `function hasVisiblePropertyValue(value2) {
  if (value2 === null || value2 === void 0) return false;
  if (typeof value2 === "string") return value2.trim().length > 0;
  if (Array.isArray(value2)) return value2.some((item) => hasVisiblePropertyValue(item));
  if (typeof value2 === "object") return Object.keys(value2).length > 0;
  return true;
}
function getVisibleProperties(data, opts) {`,
  },
  {
    file: ".quartz/plugins/note-properties/dist/index.js",
    find: `      if (!excluded.has(key)) {
        result2[key] = value2;
      }`,
    replace: `      if (!excluded.has(key) && hasVisiblePropertyValue(value2)) {
        result2[key] = value2;
      }`,
  },
  {
    file: ".quartz/plugins/note-properties/dist/index.js",
    find: `    if (!excluded.has(key) && data[key] !== void 0) {
      result[key] = data[key];
    }`,
    replace: `    if (!excluded.has(key) && hasVisiblePropertyValue(data[key])) {
      result[key] = data[key];
    }`,
  },
  {
    file: ".quartz/plugins/bases-page/src/components/views/cards.tsx",
    find: `          return (
            <a href={href} class="internal internal-link bases-card" data-slug={entry.slug}>`,
    replace: `          return (
            <div class="bases-card" data-slug={entry.slug}>`,
  },
  {
    file: ".quartz/plugins/bases-page/src/components/views/cards.tsx",
    find: `                <span class="bases-card-title">{entry.title}</span>`,
    alsoFind: [
      `                <a href={href} class="internal internal-link bases-card-title">
                  {entry.title}
                </a>`,
    ],
    replace: `                <a href={href} class="internal internal-link bases-card-title">
                  {String(resolveEntryPropertyValue("argument_display_title", entry) || entry.title)}
                </a>`,
  },
  {
    file: ".quartz/plugins/bases-page/src/components/views/cards.tsx",
    find: `                      <div class="bases-card-row">`,
    replace: `                      <div class="bases-card-row" data-column={column}>`,
  },
  {
    file: ".quartz/plugins/bases-page/src/components/views/cards.tsx",
    find: `            </a>
          );`,
    replace: `            </div>
          );`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/chunk-4HXXKSJ4.js",
    find: `      return /* @__PURE__ */ u("a", { href, class: "internal internal-link bases-card", "data-slug": entry.slug, children: [`,
    replace: `      return /* @__PURE__ */ u("div", { class: "bases-card", "data-slug": entry.slug, children: [`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/chunk-4HXXKSJ4.js",
    find: `          /* @__PURE__ */ u("span", { class: "bases-card-title", children: entry.title }),`,
    alsoFind: [
      `          /* @__PURE__ */ u("a", { href, class: "internal internal-link bases-card-title", children: entry.title }),`,
    ],
    replace: `          /* @__PURE__ */ u("a", { href, class: "internal internal-link bases-card-title", children: String(resolveEntryPropertyValue("argument_display_title", entry) || entry.title) }),`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/chunk-4HXXKSJ4.js",
    find: `            return /* @__PURE__ */ u("div", { class: "bases-card-row", children: [`,
    replace: `            return /* @__PURE__ */ u("div", { class: "bases-card-row", "data-column": column, children: [`,
  },
  {
    file: ".quartz/plugins/darkmode/src/components/scripts/darkmode.inline.ts",
    find: `const userPref = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
const currentTheme = localStorage.getItem("theme") ?? userPref;
document.documentElement.setAttribute("saved-theme", currentTheme);`,
    replace: `const currentTheme = (localStorage.getItem("theme") as "light" | "dark" | null) ?? "dark";
document.documentElement.setAttribute("saved-theme", currentTheme);`,
  },
  {
    file: ".quartz/plugins/darkmode/src/components/scripts/darkmode.inline.ts",
    find: `    (document.documentElement.getAttribute("saved-theme") as "light" | "dark") ?? "light";`,
    replace: `    (document.documentElement.getAttribute("saved-theme") as "light" | "dark") ?? "dark";`,
  },
  {
    file: ".quartz/plugins/darkmode/src/components/scripts/darkmode.inline.ts",
    find: `
  const themeChange = (e: MediaQueryListEvent) => {
    const newTheme = e.matches ? "dark" : "light";
    document.documentElement.setAttribute("saved-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    syncBodyThemeClass(newTheme);
    emitThemeChangeEvent(newTheme);
  };
`,
    replace: ``,
  },
  {
    file: ".quartz/plugins/darkmode/src/components/scripts/darkmode.inline.ts",
    find: `
  // Listen for changes in prefers-color-scheme
  const colorSchemeMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  colorSchemeMediaQuery.addEventListener("change", themeChange);
  window.addCleanup(() => colorSchemeMediaQuery.removeEventListener("change", themeChange));`,
    replace: ``,
  },
  {
    file: ".quartz/plugins/darkmode/dist/index.js",
    find: `var darkmode_inline_default = 'var r=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark",h=localStorage.getItem("theme")??r;document.documentElement.setAttribute("saved-theme",h);var m=t=>{document.body?.classList.remove("theme-dark","theme-light"),document.body?.classList.add(\`theme-\${t}\`)},c=t=>{let n=new CustomEvent("themechange",{detail:{theme:t}});document.dispatchEvent(n)},s=()=>{let t=document.documentElement.getAttribute("saved-theme")??"light";m(t);let n=()=>{let e=document.documentElement.getAttribute("saved-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("saved-theme",e),localStorage.setItem("theme",e),m(e),c(e)},o=e=>{let d=e.matches?"dark":"light";document.documentElement.setAttribute("saved-theme",d),localStorage.setItem("theme",d),m(d),c(d)};for(let e of document.getElementsByClassName("darkmode"))e.addEventListener("click",n),window.addCleanup(()=>e.removeEventListener("click",n));let a=window.matchMedia("(prefers-color-scheme: dark)");a.addEventListener("change",o),window.addCleanup(()=>a.removeEventListener("change",o))};document.addEventListener("nav",s);document.addEventListener("render",s);\\n';`,
    replace: `var darkmode_inline_default = 'var r=localStorage.getItem("theme")??"dark";document.documentElement.setAttribute("saved-theme",r);var c=t=>{document.body?.classList.remove("theme-dark","theme-light"),document.body?.classList.add(\`theme-\${t}\`)},m=t=>{let n=new CustomEvent("themechange",{detail:{theme:t}});document.dispatchEvent(n)},s=()=>{let t=document.documentElement.getAttribute("saved-theme")??"dark";c(t);let n=()=>{let e=document.documentElement.getAttribute("saved-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("saved-theme",e),localStorage.setItem("theme",e),c(e),m(e)};for(let e of document.getElementsByClassName("darkmode"))e.addEventListener("click",n),window.addCleanup(()=>e.removeEventListener("click",n))};document.addEventListener("nav",s);document.addEventListener("render",s);\\n';`,
  },
  {
    file: ".quartz/plugins/darkmode/dist/components/index.js",
    find: `var darkmode_inline_default = 'var r=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark",h=localStorage.getItem("theme")??r;document.documentElement.setAttribute("saved-theme",h);var m=t=>{document.body?.classList.remove("theme-dark","theme-light"),document.body?.classList.add(\`theme-\${t}\`)},c=t=>{let n=new CustomEvent("themechange",{detail:{theme:t}});document.dispatchEvent(n)},s=()=>{let t=document.documentElement.getAttribute("saved-theme")??"light";m(t);let n=()=>{let e=document.documentElement.getAttribute("saved-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("saved-theme",e),localStorage.setItem("theme",e),m(e),c(e)},o=e=>{let d=e.matches?"dark":"light";document.documentElement.setAttribute("saved-theme",d),localStorage.setItem("theme",d),m(d),c(d)};for(let e of document.getElementsByClassName("darkmode"))e.addEventListener("click",n),window.addCleanup(()=>e.removeEventListener("click",n));let a=window.matchMedia("(prefers-color-scheme: dark)");a.addEventListener("change",o),window.addCleanup(()=>a.removeEventListener("change",o))};document.addEventListener("nav",s);document.addEventListener("render",s);\\n';`,
    replace: `var darkmode_inline_default = 'var r=localStorage.getItem("theme")??"dark";document.documentElement.setAttribute("saved-theme",r);var c=t=>{document.body?.classList.remove("theme-dark","theme-light"),document.body?.classList.add(\`theme-\${t}\`)},m=t=>{let n=new CustomEvent("themechange",{detail:{theme:t}});document.dispatchEvent(n)},s=()=>{let t=document.documentElement.getAttribute("saved-theme")??"dark";c(t);let n=()=>{let e=document.documentElement.getAttribute("saved-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("saved-theme",e),localStorage.setItem("theme",e),c(e),m(e)};for(let e of document.getElementsByClassName("darkmode"))e.addEventListener("click",n),window.addCleanup(()=>e.removeEventListener("click",n))};document.addEventListener("nav",s);document.addEventListener("render",s);\\n';`,
  },
  {
    file: ".quartz/plugins/obsidian-flavored-markdown/src/transformer.ts",
    find: `                  class="callout-title"
                >
                  <div class="callout-icon"></div>`,
    replace: `                  class="callout-title"
                  data-callout-default-title="\${useDefaultTitle ? "true" : "false"}"
                >
                  <div class="callout-icon"></div>`,
  },
  {
    file: ".quartz/plugins/obsidian-flavored-markdown/dist/index.js",
    find: `                  class="callout-title"
                >
                  <div class="callout-icon"></div>`,
    replace: `                  class="callout-title"
                  data-callout-default-title="\${useDefaultTitle ? "true" : "false"}"
                >
                  <div class="callout-icon"></div>`,
  },
  // Obsidian parses numbered sub-claim titles as lists; Quartz otherwise keeps
  // "1. ..." in a paragraph, so the snippet's marker colour never applies.
  ...[
    ".quartz/plugins/obsidian-flavored-markdown/src/transformer.ts",
    ".quartz/plugins/obsidian-flavored-markdown/dist/index.js",
  ].map((file) => ({
    file,
    find: "const title = mdastToHtml(titleNode);",
    replace: `const numberedSubClaim = calloutType === "sub-claim" && titleContent.match(/^(\\d+)[.)]\\s+/);
                if (numberedSubClaim && titleNode.children[0]?.type === "text") {
                  titleNode.children[0].value = titleNode.children[0].value.slice(numberedSubClaim[0].length);
                }
                const title = mdastToHtml(numberedSubClaim ? {
                  type: "list", ordered: true, start: Number(numberedSubClaim[1]), spread: false,
                  children: [{ type: "listItem", spread: false, children: [titleNode] }],
                } : titleNode);`,
  })),
  // Lazy-load GeoGebra's external deployggb.js only on pages that actually contain a GeoGebra embed.
  ...[
    ".quartz/plugins/quartz-geogebra-embed/index.js",
    ".quartz/plugins/quartz-geogebra-embed/dist/index.js",
  ].flatMap((file) => [
    {
      file,
      find: `  var defaults = \${JSON.stringify(defaults)};

  function waitForGGBApplet(timeoutMs) {`,
      replace: `  var defaults = \${JSON.stringify(defaults)};
  var deployScriptUrl = \${JSON.stringify(options.deployScriptUrl)};

  function ensureDeployScript() {
    if (typeof window.GGBApplet === "function" || window.__quartzGeogebraScriptInjected) return;
    window.__quartzGeogebraScriptInjected = true;
    var s = document.createElement("script");
    s.src = deployScriptUrl;
    s.async = true;
    document.head.appendChild(s);
  }

  function waitForGGBApplet(timeoutMs) {`,
    },
    {
      file,
      find: `  function run() {
    waitForGGBApplet(15000)`,
      replace: `  function run() {
    if (!document.querySelector(".geogebra-embed--local[data-ggb-filename]")) return;
    ensureDeployScript();
    waitForGGBApplet(15000)`,
    },
    {
      file,
      find: `        js: [
          {
            loadTime: "afterDOMReady",
            contentType: "external",
            spaPreserve: true,
            src: options.deployScriptUrl,
          },
          {
            loadTime: "afterDOMReady",
            contentType: "inline",
            spaPreserve: true,
            script: buildClientScript(options),
          },
        ],`,
      replace: `        js: [
          {
            loadTime: "afterDOMReady",
            contentType: "inline",
            spaPreserve: true,
            script: buildClientScript(options),
          },
        ],`,
    },
  ]),
  // Slim contentIndex.json by capping per-note content to a 400-char snippet (keeps title/tags/links intact).
  {
    file: ".quartz/plugins/content-index/src/emitter.ts",
    find: `      Array.from(linkIndex).map(([slug, content]) => {
        delete content.description;
        delete content.date;
        return [slug, content];
      }),`,
    replace: `      Array.from(linkIndex).map(([slug, content]) => {
        delete content.description;
        delete content.date;
        if (typeof content.content === "string") {
          content.content = content.content.replace(/\\s+/g, " ").trim().slice(0, 400);
        }
        return [slug, content];
      }),`,
  },
  {
    file: ".quartz/plugins/content-index/dist/index.js",
    find: `      Array.from(linkIndex).map(([slug2, content2]) => {
        delete content2.description;
        delete content2.date;
        return [slug2, content2];
      })`,
    replace: `      Array.from(linkIndex).map(([slug2, content2]) => {
        delete content2.description;
        delete content2.date;
        if (typeof content2.content === "string") {
          content2.content = content2.content.replace(/\\s+/g, " ").trim().slice(0, 400);
        }
        return [slug2, content2];
      })`,
  },
  // Lazy-initialize Search index only when user opens search or types, instead of on every page load.
  ...[
    ".quartz/plugins/search/dist/index.js",
    ".quartz/plugins/search/dist/components/index.js",
  ].flatMap((file) => [
    {
      file,
      find: `var Rt=!1;async function Ti(){Rt||(Z=await bi(),await ki(),Rt=!0)}`,
      replace: `var Rt=!1,TiP=null;async function Ti(){if(Rt)return;if(!TiP)TiP=(async()=>{Z=await bi(),await ki(),Rt=!0})().catch(e=>{TiP=null;throw e});return TiP}`,
    },
    {
      file,
      find: `async function Mn(){Ai(),await Ti(),await wi(),Li()}`,
      replace: `async function Mn(){Ai(),await wi(),Li()}`,
    },
    {
      file,
      find: `W=_=>{Me=_,u&&(u.style.zIndex="9999"),n.classList.add("active"),r.setAttribute("aria-expanded","true"),i.focus()}`,
      replace: `W=_=>{void Ti(),Me=_,u&&(u.style.zIndex="9999"),n.classList.add("active"),r.setAttribute("aria-expanded","true"),i.focus()}`,
    },
    {
      file,
      find: `nt=async _=>{let A=_.target.value;`,
      replace: `nt=async _=>{Rt||await Ti();let A=_.target.value;`,
    },
  ]),
  // Lazy-render local Graph only when its container is visible and scrolled near the viewport.
  ...[
    ".quartz/plugins/graph/dist/index.js",
    ".quartz/plugins/graph/dist/components/index.js",
  ].map((file) => ({
    file,
    find: `function Y(){f();var _=++t,w=u();c(w);for(var A=document.querySelectorAll(".graph-container"),g=0;g<A.length;g++)(function(K){D(K,w,_).then(function(S){_===t&&d.push(S)}).catch(function(S){console.error("[Graph] Local render error:",S)})})(A[g])}`,
    replace: `function Y(){f();var _=++t,w=u();c(w);for(var A=document.querySelectorAll(".graph-container"),g=0;g<A.length;g++)(function(K){if(K.offsetParent===null)return;var m=function(){_===t&&D(K,w,_).then(function(S){_===t&&d.push(S)}).catch(function(S){console.error("[Graph] Local render error:",S)})};if("IntersectionObserver"in window){var o=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++)if(es[j].isIntersecting){o.disconnect(),m();break}},{rootMargin:"200px 0px"});o.observe(K),d.push(function(){o.disconnect()})}else m()})(A[g])}`,
  })),
  // Emit only the primary active view (preferring cards) on bases pages (single-row editorial filter bar handles all filtering/sorting).
  // Also omit redundant .bases-view-tabs on inline bases so bases.inline.ts never deactivates non-zero initialIndex views.
  {
    file: ".quartz/plugins/bases-page/dist/index.js",
    find: `  const selectorHtml = K(
    k(S, null, ViewSelector({ views, activeIndex: initialIndex, locale }))
  );`,
    replace: `  const selectorHtml = "";`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/index.js",
    find: `  const viewPanels = views.map((view, index2) => {`,
    alsoFind: [
      `  const primaryViewIdx = views.findIndex((v, i) => i >= initialIndex && resolveBasesEntries(basesData, allFiles, v, selfContext).entries.length > 0);
  const keepIdx = primaryViewIdx >= 0 ? primaryViewIdx : initialIndex;
  const viewPanels = [views[keepIdx]].filter(Boolean).map((view) => {
    const index2 = initialIndex;`,
    ],
    replace: `  const firstCardsIdx = views.findIndex((v) => v.type === "cards" && resolveBasesEntries(basesData, allFiles, v, selfContext).entries.length > 0);
  const firstAnyIdx = views.findIndex((v) => resolveBasesEntries(basesData, allFiles, v, selfContext).entries.length > 0);
  const keepIdx = firstCardsIdx >= 0 ? firstCardsIdx : (firstAnyIdx >= 0 ? firstAnyIdx : 0);
  const viewPanels = [views[keepIdx]].filter(Boolean).map((view) => {
    const index2 = initialIndex;`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/chunk-3MNNFWJ7.js",
    find: `      /* @__PURE__ */ u("div", { class: "bases-view-container", children: views.map((view, index) => {`,
    alsoFind: [
      `      /* @__PURE__ */ u("div", { class: "bases-view-container", children: (() => {
        const primaryIdx = views.findIndex((v, i) => i >= initialIndex && resolveBasesEntries(basesData, props.allFiles, v, basesSelfContext).entries.length > 0);
        const keepIdx = primaryIdx >= 0 ? primaryIdx : initialIndex;
        return [views[keepIdx]].filter(Boolean);
      })().map((view) => {
        const index = initialIndex;`,
    ],
    replace: `      /* @__PURE__ */ u("div", { class: "bases-view-container", children: (() => {
        const firstCardsIdx = views.findIndex((v) => v.type === "cards" && resolveBasesEntries(basesData, props.allFiles, v, basesSelfContext).entries.length > 0);
        const firstAnyIdx = views.findIndex((v) => resolveBasesEntries(basesData, props.allFiles, v, basesSelfContext).entries.length > 0);
        const keepIdx = firstCardsIdx >= 0 ? firstCardsIdx : (firstAnyIdx >= 0 ? firstAnyIdx : 0);
        return [views[keepIdx]].filter(Boolean);
      })().map((view) => {
        const index = initialIndex;`,
  },
  // Expose note creation timestamp (ms) on bases cards and table rows for client-side 最近新建/最早新建 sorting.
  {
    file: ".quartz/plugins/bases-page/dist/chunk-3MNNFWJ7.js",
    find: `      return /* @__PURE__ */ u("div", { class: "bases-card", "data-slug": entry.slug, children: [`,
    replace: `      const createdDate = entry.fileProperties?.ctime || (entry.frontmatter?.created ? new Date(entry.frontmatter.created) : null);
      const createdAttr = createdDate && !Number.isNaN(createdDate.getTime()) ? String(createdDate.getTime()) : "";
      return /* @__PURE__ */ u("div", { class: "bases-card", "data-slug": entry.slug, "data-created": createdAttr, children: [`,
  },
  {
    file: ".quartz/plugins/bases-page/dist/chunk-3MNNFWJ7.js",
    find: `  return /* @__PURE__ */ u("tr", { children: columns.map((column) => {`,
    replace: `  const createdDate = entry.fileProperties?.ctime || (entry.frontmatter?.created ? new Date(entry.frontmatter.created) : null);
  const createdAttr = createdDate && !Number.isNaN(createdDate.getTime()) ? String(createdDate.getTime()) : "";
  return /* @__PURE__ */ u("tr", { "data-created": createdAttr, children: columns.map((column) => {`,
  },
]

function resolvePatchFile(patch) {
  if (fs.existsSync(patch.file)) return patch.file

  const directory = path.dirname(patch.file)
  const filename = path.basename(patch.file)
  if (!filename.startsWith("chunk-") || !fs.existsSync(directory)) return patch.file

  const candidates = fs
    .readdirSync(directory)
    .filter((candidate) => candidate.startsWith("chunk-") && candidate.endsWith(".js"))
    .map((candidate) => path.join(directory, candidate))
    .filter((candidate) => {
      const contents = fs.readFileSync(candidate, "utf8")
      return [patch.find, ...(patch.alsoFind ?? []), patch.replace].some(
        (anchor) => anchor && contents.includes(anchor),
      )
    })

  if (candidates.length !== 1) return patch.file
  return candidates[0]
}

for (const patch of patches) {
  const patchFile = resolvePatchFile(patch)
  if (!fs.existsSync(patchFile)) {
    throw new Error(`Cannot patch missing file: ${patch.file}`)
  }

  const original = fs.readFileSync(patchFile, "utf8")
  if (patch.replace && original.includes(patch.replace)) continue
  const anchor = [patch.find, ...(patch.alsoFind ?? [])].find((candidate) =>
    original.includes(candidate),
  )
  if (!anchor) {
    if (patch.replace === "") continue
    throw new Error(`Patch anchor not found in ${patchFile}`)
  }

  fs.writeFileSync(patchFile, original.replace(anchor, patch.replace))
}

// Quartz loads the installed plugin's bundled entry point. Rebuild only the
// inline client script so the rest of the pinned plugin stays as shipped.
const mermaidBundle = buildSync({
  entryPoints: [mermaidScript],
  bundle: true,
  write: false,
  minify: true,
  platform: "browser",
  target: "es2022",
}).outputFiles[0].text
const mermaidDist = `${mermaidPlugin}/dist/index.js`
const originalMermaidDist = fs.readFileSync(mermaidDist, "utf8")
const mermaidInlineExport = /^var mermaid_inline_default = .*;$/m
if (!mermaidInlineExport.test(originalMermaidDist)) {
  throw new Error(`Mermaid client script not found in ${mermaidDist}`)
}
const patchedMermaidDist = originalMermaidDist.replace(
  mermaidInlineExport,
  () => `var mermaid_inline_default = ${JSON.stringify(mermaidBundle)};`,
)
if (patchedMermaidDist !== originalMermaidDist) {
  fs.writeFileSync(mermaidDist, patchedMermaidDist)
}

console.log("Patched Quartz plugins.")
