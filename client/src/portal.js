// Kinukuha ang eksaktong pwesto ng butas ng pinto/bintana na kinlik
// para doon mismo lalabas ang portal papasok sa kabilang eksena.
export function portalFromEvent(e, shape = 'arch') {
  const target = e?.currentTarget
  if (!target?.getBoundingClientRect) return null
  const el = target.querySelector?.('[data-portal]') ?? target
  const r = el.getBoundingClientRect()
  return {
    shape,
    rect: { x: r.left, y: r.top, w: r.width, h: r.height },
  }
}
