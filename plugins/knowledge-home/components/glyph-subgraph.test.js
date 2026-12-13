import test from "node:test"
import assert from "node:assert/strict"
import { buildGlyphAtlas, packGlyphAtlas, GLYPH_SHAPES } from "./glyph-subgraph.js"

test("buildGlyphAtlas samples exact isomorphic real-link subgraphs", () => {
  // Construct a small complete K10 graph over wiki/concepts/ so every 3-7 vertex shape has exact embeddings
  const pages = Array.from({ length: 10 }, (_, i) => ({
    slug: `wiki/concepts/node-${i}`,
    title: `Concept ${i}`,
    links: Array.from({ length: 10 }, (_, j) => (j !== i ? `wiki/concepts/node-${j}` : null)).filter(Boolean),
  }))

  const atlas = buildGlyphAtlas(
    pages,
    {
      outgoingSlugs: (p) => p.links,
      titleFor: (p) => p.title,
      hrefFor: (p) => `/${p.slug}`,
      typeOf: () => ({ key: "concepts", label: "概念" }),
    },
    { samplesPerShape: 3, seed: 42 },
  )

  assert.equal(atlas.stats.matchedShapes, GLYPH_SHAPES.length)
  assert.equal(atlas.shapes.length, GLYPH_SHAPES.length)
  for (const sh of atlas.shapes) {
    assert.ok(sh.samples.length >= 1, `Expected samples for ${sh.name}`)
    for (const sample of sh.samples) {
      assert.equal(new Set(sample).size, sh.pts.length, `All vertices in ${sh.name} must be distinct`)
    }
  }
})

test("buildGlyphAtlas never fabricates edges on a disconnected graph", () => {
  // Only 2 isolated pairs (no triangles or paths of length >= 2)
  const pages = [
    { slug: "wiki/concepts/a", title: "A", links: ["wiki/concepts/b"] },
    { slug: "wiki/concepts/b", title: "B", links: [] },
    { slug: "wiki/concepts/c", title: "C", links: ["wiki/concepts/d"] },
    { slug: "wiki/concepts/d", title: "D", links: [] },
  ]

  const atlas = buildGlyphAtlas(
    pages,
    {
      outgoingSlugs: (p) => p.links,
      titleFor: (p) => p.title,
      hrefFor: (p) => `/${p.slug}`,
      typeOf: () => ({ key: "concepts", label: "概念" }),
    },
    { samplesPerShape: 2, seed: 7 },
  )

  assert.equal(atlas.stats.matchedShapes, 0)
  assert.equal(atlas.shapes.length, 0)
})

test("packGlyphAtlas slices seed samples and reindexes compact node tuples", () => {
  const pages = Array.from({ length: 12 }, (_, i) => ({
    slug: `wiki/concepts/node-${i}`,
    title: `Concept ${i}`,
    links: Array.from({ length: 12 }, (_, j) => (j !== i ? `wiki/concepts/node-${j}` : null)).filter(Boolean),
  }))
  const atlas = buildGlyphAtlas(
    pages,
    {
      outgoingSlugs: (p) => p.links,
      titleFor: (p) => p.title,
      hrefFor: (p) => `/${p.slug}`,
      typeOf: () => ({ key: "concepts", label: "概念" }),
    },
    { samplesPerShape: 8, seed: 99 },
  )
  const full = packGlyphAtlas(atlas)
  const seed = packGlyphAtlas(atlas, 2)
  assert.equal(full.v, 2)
  assert.equal(seed.v, 2)
  assert.ok(full.stats.totalSamples > seed.stats.totalSamples)
  for (const [name, samples] of Object.entries(seed.shapes)) {
    assert.ok(samples.length <= 2, `Seed ${name} should have <= 2 samples`)
    for (const s of samples) {
      for (const idx of s) {
        assert.ok(idx >= 0 && idx < seed.nodes.length, `Valid reindexed node index for ${name}`)
        assert.equal(seed.nodes[idx].length, 4)
        assert.equal(seed.nodes[idx][2], "c")
      }
    }
  }
})
