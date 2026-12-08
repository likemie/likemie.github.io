// Bind in the prescript so visible callouts work while the rest of the page loads.
document.addEventListener("click", (event) => {
  const target = event.target
  if (!(target instanceof Element) || target.closest("a, button")) return

  const title = target.closest(".callout.is-collapsible > .callout-title")
  const callout = title?.parentElement
  const content = callout?.querySelector<HTMLElement>(":scope > .callout-content")
  if (!callout || !content) return

  const collapsed = callout.classList.toggle("is-collapsed")
  content.style.gridTemplateRows = collapsed ? "0fr" : "1fr"
})
