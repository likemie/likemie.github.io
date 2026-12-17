import assert from "node:assert/strict"
import { test } from "node:test"
import { adaptObsidianCss } from "./sync-obsidian-styles.mjs"

test("body theme selectors follow the Quartz html theme without raising specificity", () => {
  const css = adaptObsidianCss("html body.theme-dark .callout { color: white }")
  assert.equal(
    css,
    'html body:is([saved-theme="dark"], body:where([saved-theme="dark"] *)) .callout { color: white }',
  )
  assert.ok(!css.includes("body[saved-theme="))
})

test("ancestor themes, root tokens and zero-specificity theme scopes remain supported", () => {
  const css = adaptObsidianCss(
    ".theme-dark, .theme-dark body { --ink: white } .callout:where(.theme-dark *) { color: white }",
  )
  assert.ok(css.includes(':is([saved-theme="dark"], body:where([saved-theme="dark"] *)) body'))
  assert.ok(css.includes(':where(:is([saved-theme="dark"], body:where([saved-theme="dark"] *)) *)'))
})

test("light selectors work for explicit light and the default theme", () => {
  assert.equal(
    adaptObsidianCss("body.theme-light {}"),
    'body:is(:root:where(:not([saved-theme="dark"])), body:where(:root:not([saved-theme="dark"]) *)) {}',
  )
})

test("inline link colours, hover and focus use Quartz classes", () => {
  assert.equal(
    adaptObsidianCss(
      "a.internal-link:hover, a.external-link:focus-visible { color: inherit !important }",
    ),
    "a.internal:hover, a.external:focus-visible { color: inherit !important }",
  )
  assert.equal(adaptObsidianCss(".internal-link-extra {}"), ".internal-link-extra {}")
})

test("Obsidian table wrappers match Quartz without touching longer class names", () => {
  assert.equal(
    adaptObsidianCss(
      ".callout-content:has(> .table-wrapper th:nth-child(6)) > .table-wrapper, .bases-table-wrapper {}",
    ),
    ".callout-content:has(> .table-container th:nth-child(6)) > .table-container, .bases-table-wrapper {}",
  )
})

import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { generateObsidianStyles, readingTableStyles } from "./sync-obsidian-styles.mjs"

test("enabled companion snippets are synced in Obsidian order; disabled snippets are excluded", async () => {
  const vault = await mkdtemp(join(tmpdir(), "callout-sync-"))
  try {
    await mkdir(join(vault, ".obsidian/snippets"), { recursive: true })
    await writeFile(
      join(vault, ".obsidian/appearance.json"),
      JSON.stringify({
        enabledCssSnippets: ["argument-callouts", "type-scale", "figure", "unrelated"],
      }),
    )
    for (const name of ["argument-callouts", "type-scale", "figure", "method-manual"]) {
      await writeFile(
        join(vault, `.obsidian/snippets/${name}.css`),
        `/* ${name} */ body.theme-dark { --test-${name}: 1; }`,
      )
    }
    const css = await generateObsidianStyles(vault)
    assert.ok(
      css.indexOf("Snippet: argument-callouts.css") < css.indexOf("Snippet: type-scale.css"),
    )
    assert.ok(css.indexOf("Snippet: type-scale.css") < css.indexOf("Snippet: figure.css"))
    assert.ok(css.includes("--test-type-scale"))
    assert.ok(!css.includes("body.theme-dark"))
    assert.ok(!css.includes("method-manual"))
    await rm(join(vault, ".obsidian/snippets/type-scale.css"))
    await assert.rejects(generateObsidianStyles(vault), /ENOENT/)
  } finally {
    await rm(vault, { recursive: true, force: true })
  }
})

test("metadata tables keep their first-child rules through the Quartz table wrapper", () => {
  assert.equal(
    adaptObsidianCss(".callout > .callout-content > table:first-child td { padding: 1em }"),
    ".callout > .callout-content > :is(table:first-child, .table-container:first-child > table) td { padding: 1em }",
  )
})

test("reading tables follow the vault, respect disabling, and support pre-snippet builds", async () => {
  const vault = await mkdtemp(join(tmpdir(), "table-sync-"))
  const file = join(vault, ".obsidian/snippets/reading-tables.css")
  const setEnabled = (enabledCssSnippets) =>
    writeFile(join(vault, ".obsidian/appearance.json"), JSON.stringify({ enabledCssSnippets }))
  try {
    await mkdir(join(vault, ".obsidian/snippets"), { recursive: true })
    await setEnabled([])
    assert.equal(await readingTableStyles(vault), null)
    await setEnabled(["reading-tables"])
    await assert.rejects(readingTableStyles(vault), /ENOENT/)
    await writeFile(file, ".theme-dark .table-wrapper a.internal-link { color: teal; }")
    const css = await readingTableStyles(vault)
    assert.match(css, /saved-theme="dark"/)
    assert.ok(css.includes(".table-container a.internal { color: teal; }"))
    await setEnabled([])
    assert.match(await readingTableStyles(vault), /disabled/)
  } finally {
    await rm(vault, { recursive: true, force: true })
  }
})
