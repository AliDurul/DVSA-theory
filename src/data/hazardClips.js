// Hazard perception practice clips.
// Times are seconds from the start of the clip. For YouTube clips, ytStart/ytEnd pick a segment
// of the video (seconds in the YouTube video). Use the clip editor (/#/hazard/editor) to mark them.
//
// Sources:
// - DVSA's own YouTube videos may be embedded without permission (DVSA's practice clips may NOT be
//   copied into the app; that needs a paid DVSA licence).
// - Own recordings: prepared with scripts/prepare-clip.sh into public/clips/.
export const hazardClips = [
  {
    id: 'dvsa-guide',
    title: 'DVSA official guide — example clip',
    source: 'youtube',
    youtubeId: 'SdQRkmdhwJs',
    ytStart: null, // set with the clip editor
    ytEnd: null,
    credit: 'Driver and Vehicle Standards Agency, "Hazard perception test: official DVSA guide" (YouTube, embedded)',
    hazards: []
  },
  {
    // Synthetic clip used by the automated tests only (a box moves into the road). Not listed in the app.
    id: 'selftest',
    hidden: true,
    title: 'Self-test clip',
    source: 'file',
    file: 'clips/selftest.mp4',
    hazards: [{ start: 4, end: 9, label: 'Box moves into the road', explain: 'Synthetic test hazard.' }]
  }
]

export const clipById = Object.fromEntries(hazardClips.map((c) => [c.id, c]))

// A clip can be played once its timing and at least one hazard window are set.
export function clipIsReady(c) {
  if (!c.hazards?.length) return false
  if (c.source === 'youtube') return c.ytStart != null && c.ytEnd != null && c.ytEnd > c.ytStart
  return !!c.file
}
