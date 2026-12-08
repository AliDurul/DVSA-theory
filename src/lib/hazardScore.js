// Hazard perception scoring, modelled on the DVSA test.
// Each hazard has a scoring window [start, end] (seconds from the start of the clip), split into
// five equal parts. The first click inside the window scores 5, 4, 3, 2 or 1 depending on which
// part it falls in. Clicks before the window do not score and are not penalised. No click = 0.
// Clicking too often, or in a steady rhythm, scores 0 for the whole clip. DVSA does not publish
// its exact rules for this; the limits below are this app's own.

export const MAX_POINTS = 5
export const LIMITS = {
  maxClicks: 15, // more than this in one clip = 0
  maxPer10s: 3, // average clicks per 10 seconds of clip
  rhythmMin: 6, // at least this many clicks...
  rhythmCv: 0.15 // ...with intervals this regular (coefficient of variation) = 0
}

// Points for one click time inside a window (0 if outside).
export function pointsAt(t, start, end) {
  if (t < start || t > end) return 0
  const part = (end - start) / MAX_POINTS
  const i = Math.min(MAX_POINTS - 1, Math.floor((t - start) / part))
  return MAX_POINTS - i
}

// Start/end of each band, for drawing the timeline (5 first).
export function bands(start, end) {
  const part = (end - start) / MAX_POINTS
  return Array.from({ length: MAX_POINTS }, (_, i) => ({
    points: MAX_POINTS - i,
    from: start + i * part,
    to: start + (i + 1) * part
  }))
}

// Returns a reason string if the click pattern counts as cheating, otherwise null.
export function cheatReason(clicks, duration) {
  const n = clicks.length
  if (n > LIMITS.maxClicks) return `More than ${LIMITS.maxClicks} clicks in one clip`
  if (duration > 0 && n > 3 && n / (duration / 10) > LIMITS.maxPer10s) return 'Clicking too often'
  if (n >= LIMITS.rhythmMin) {
    const sorted = [...clicks].sort((a, b) => a - b)
    const gaps = sorted.slice(1).map((t, i) => t - sorted[i])
    const mean = gaps.reduce((s, g) => s + g, 0) / gaps.length
    const sd = Math.sqrt(gaps.reduce((s, g) => s + (g - mean) ** 2, 0) / gaps.length)
    if (mean > 0 && sd / mean < LIMITS.rhythmCv) return 'Clicking in a regular pattern'
  }
  return null
}

// Score a whole clip. clicks = array of seconds; hazards = [{ start, end, ... }].
export function scoreClip(clicks, hazards, duration) {
  const cheat = cheatReason(clicks, duration)
  const sorted = [...clicks].sort((a, b) => a - b)
  const perHazard = hazards.map((h) => {
    const hit = sorted.find((t) => t >= h.start && t <= h.end)
    return { ...h, clickAt: hit ?? null, points: cheat || hit === undefined ? 0 : pointsAt(hit, h.start, h.end) }
  })
  const total = perHazard.reduce((s, h) => s + h.points, 0)
  return { total, max: hazards.length * MAX_POINTS, perHazard, cheat, clicks: sorted }
}
