// Exact subgraph isomorphism sampler for the Homepage Hero Glyph Constellation.
// Builds the full undirected wiki link graph G = (V, E) at build time and samples
// exact isomorphic embeddings H ↪ G for each geometric shape using maximum-constraint
// vertex ordering + smallest-set adjacency intersection backtracking.

export const GLYPH_SHAPES = [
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
]

function normalizeSlug(raw) {
  let s = String(raw || "").trim()
  try {
    s = decodeURIComponent(s)
  } catch (_) {}
  return s.replace(/^\/+|\/+$/g, "").replace(/\.md$/i, "").toLowerCase()
}

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function computeSearchOrder(numVerts, edges) {
  const hAdj = Array.from({ length: numVerts }, () => new Set())
  for (const [u, v] of edges) {
    hAdj[u].add(v)
    hAdj[v].add(u)
  }
  const order = []
  const placed = new Set()
  // Start with highest-degree vertex in H
  let first = 0
  for (let i = 1; i < numVerts; i++) {
    if (hAdj[i].size > hAdj[first].size) first = i
  }
  order.push(first)
  placed.add(first)

  // Greedily pick next vertex with maximum already-placed neighbors (ties: higher degree)
  while (order.length < numVerts) {
    let best = -1
    let bestPlacedNbrs = -1
    let bestDeg = -1
    for (let i = 0; i < numVerts; i++) {
      if (placed.has(i)) continue
      let pn = 0
      for (const nb of hAdj[i]) {
        if (placed.has(nb)) pn++
      }
      const deg = hAdj[i].size
      if (pn > bestPlacedNbrs || (pn === bestPlacedNbrs && deg > bestDeg)) {
        best = i
        bestPlacedNbrs = pn
        bestDeg = deg
      }
    }
    order.push(best)
    placed.add(best)
  }

  // Precompute for each step i: which earlier H-vertices must be adjacent to order[i]
  const backConstraints = order.map((hv, step) => {
    const req = []
    for (let j = 0; j < step; j++) {
      if (hAdj[hv].has(order[j])) req.push(order[j])
    }
    return req
  })
  const hDeg = hAdj.map((s) => s.size)
  return { order, backConstraints, hDeg }
}

function intersectCandidates(adj, requiredGraphNodes, minDeg, usedSet, rng, maxCandidates = 28) {
  // Always iterate over the smallest adjacency set first (classic leapfrog/MRV optimization)
  let smallest = adj[requiredGraphNodes[0]]
  for (let i = 1; i < requiredGraphNodes.length; i++) {
    const s = adj[requiredGraphNodes[i]]
    if (s.size < smallest.size) smallest = s
  }
  const result = []
  for (const cand of smallest) {
    if (usedSet.has(cand)) continue
    if (adj[cand].size < minDeg) continue
    let ok = true
    for (let i = 0; i < requiredGraphNodes.length; i++) {
      const s = adj[requiredGraphNodes[i]]
      if (s !== smallest && !s.has(cand)) {
        ok = false
        break
      }
    }
    if (ok) result.push(cand)
  }
  // Partial Fisher-Yates shuffle to sample uniformly without sorting the entire list
  const k = Math.min(result.length, maxCandidates)
  for (let i = 0; i < k; i++) {
    const j = i + Math.floor(rng() * (result.length - i))
    const tmp = result[i]
    result[i] = result[j]
    result[j] = tmp
  }
  return result.slice(0, k)
}

export function sampleSubgraphEmbedding(adj, eligibleSeeds, shape, plan, rng, avoidRoots = new Set()) {
  const { order, backConstraints, hDeg } = plan
  const nH = order.length
  const rootH = order[0]
  const minRootDeg = hDeg[rootH]

  // Pick a random pool of candidate roots with degree >= minRootDeg
  const rootPool = eligibleSeeds.filter((v) => adj[v].size >= minRootDeg && !avoidRoots.has(v))
  const fallbackPool = rootPool.length ? rootPool : eligibleSeeds.filter((v) => adj[v].size >= minRootDeg)
  if (!fallbackPool.length) return null

  const mapping = new Array(nH).fill(-1)
  const used = new Set()
  let steps = 0
  const MAX_STEPS = 450

  function backtrack(step) {
    if (step === nH) return true
    if (++steps > MAX_STEPS) return false
    const hv = order[step]
    const reqH = backConstraints[step]
    const reqG = reqH.map((u) => mapping[u])
    const cands = intersectCandidates(adj, reqG, hDeg[hv], used, rng, 24)
    for (let i = 0; i < cands.length; i++) {
      const gNode = cands[i]
      mapping[hv] = gNode
      used.add(gNode)
      if (backtrack(step + 1)) return true
      used.delete(gNode)
      mapping[hv] = -1
    }
    return false
  }

  // Try up to 40 distinct random roots
  const attempts = Math.min(40, fallbackPool.length)
  for (let a = 0; a < attempts; a++) {
    const rIdx = Math.floor(rng() * fallbackPool.length)
    const rootG = fallbackPool[rIdx]
    steps = 0
    mapping.fill(-1)
    used.clear()
    mapping[rootH] = rootG
    used.add(rootG)
    if (backtrack(1)) {
      return mapping.slice()
    }
  }
  return null
}

/**
 * Build the complete real-link Hero Glyph Atlas from all wiki pages.
 * @param {Array} pages - All Quartz page objects
 * @param {Object} helpers - { outgoingSlugs, titleFor, hrefFor, typeOf }
 * @param {Object} [options] - { samplesPerShape = 6, seed = 20261213 }
 */
export function buildGlyphAtlas(pages, helpers, options = {}) {
  const { outgoingSlugs, titleFor, hrefFor, typeOf } = helpers
  const samplesPerShape = options.samplesPerShape ?? 6
  const rng = mulberry32(options.seed ?? 20261213)

  const wikiPages = []
  const slugToId = new Map()
  for (const p of pages) {
    const rawSlug = String(p?.slug || "")
    const norm = normalizeSlug(rawSlug)
    if (!norm.startsWith("wiki/") || norm.endsWith("/index")) continue
    if (slugToId.has(norm)) continue
    const id = wikiPages.length
    slugToId.set(norm, id)
    wikiPages.push(p)
  }

  const adj = Array.from({ length: wikiPages.length }, () => new Set())
  let edgeCount = 0
  for (let u = 0; u < wikiPages.length; u++) {
    const links = outgoingSlugs(wikiPages[u])
    for (const rawTarget of links) {
      const v = slugToId.get(normalizeSlug(rawTarget))
      if (v === undefined || v === u) continue
      if (!adj[u].has(v)) {
        adj[u].add(v)
        adj[v].add(u)
        edgeCount++
      }
    }
  }

  // Eligible seeds: all connected nodes (preferring nodes with degree >= 2)
  const eligibleSeeds = []
  for (let i = 0; i < wikiPages.length; i++) {
    if (adj[i].size >= 2) eligibleSeeds.push(i)
  }

  // Sample exact real-link embeddings for every shape
  const usedNodeIds = new Map() // graphId -> compactNodeIdx
  const compactNodes = []
  function internNode(graphId) {
    let idx = usedNodeIds.get(graphId)
    if (idx !== undefined) return idx
    idx = compactNodes.length
    usedNodeIds.set(graphId, idx)
    const p = wikiPages[graphId]
    const meta = typeOf(p)
    compactNodes.push({
      t: titleFor(p),
      h: hrefFor(p),
      k: meta.key,
      l: meta.label,
      n: adj[graphId].size,
    })
    return idx
  }

  const shapesOut = []
  let matchedShapes = 0
  for (const shape of GLYPH_SHAPES) {
    const plan = computeSearchOrder(shape.pts.length, shape.edges)
    const samples = []
    const usedRoots = new Set()
    const seenSigs = new Set()

    for (let s = 0; s < samplesPerShape * 3 && samples.length < samplesPerShape; s++) {
      const emb = sampleSubgraphEmbedding(adj, eligibleSeeds, shape, plan, rng, usedRoots)
      if (!emb) break
      const sig = emb.join(",")
      if (seenSigs.has(sig)) continue
      seenSigs.add(sig)
      usedRoots.add(emb[plan.order[0]])
      samples.push(emb.map(internNode))
    }

    if (samples.length > 0) {
      matchedShapes++
      shapesOut.push({
        name: shape.name,
        pts: shape.pts,
        edges: shape.edges,
        samples,
      })
    }
  }

  return {
    nodes: compactNodes,
    shapes: shapesOut,
    stats: {
      totalNodes: wikiPages.length,
      totalEdges: edgeCount,
      matchedShapes,
      totalShapes: GLYPH_SHAPES.length,
    },
  }
}

const TYPE_TO_CODE = {
  concepts: "c",
  arguments: "a",
  theories: "t",
  methods: "m",
  persons: "p",
  facts: "f",
  instruments: "i",
  other: "o",
}

/**
 * Pack a built glyph atlas into a compact JSON-friendly structure.
 * Nodes are encoded as 4-tuples: [title, href, typeCode, degree].
 * If maxSamplesPerShape is specified, only the first N samples per shape
 * and their referenced nodes are retained (for lightweight inline HTML seeds).
 */
export function packGlyphAtlas(atlas, maxSamplesPerShape = Infinity) {
  const reindex = new Map()
  const nodes = []
  const shapes = {}
  let totalSamples = 0

  for (const s of atlas.shapes || []) {
    const sliced = Number.isFinite(maxSamplesPerShape)
      ? s.samples.slice(0, maxSamplesPerShape)
      : s.samples
    if (!sliced.length) continue
    shapes[s.name] = sliced.map((sample) =>
      sample.map((oldIdx) => {
        let nextIdx = reindex.get(oldIdx)
        if (nextIdx === undefined) {
          nextIdx = nodes.length
          reindex.set(oldIdx, nextIdx)
          const n = atlas.nodes[oldIdx]
          nodes.push([n.t, n.h, TYPE_TO_CODE[n.k] || "o", n.n])
        }
        return nextIdx
      }),
    )
    totalSamples += sliced.length
  }

  return {
    v: 2,
    nodes,
    shapes,
    stats: {
      ...(atlas.stats || {}),
      totalSamples,
      uniqueNodes: nodes.length,
    },
  }
}
