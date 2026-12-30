// One small interface over the two kinds of clip: our own MP4 files (<video>) and
// segments of a YouTube video (IFrame API). Times are always seconds from the clip start.
import { onBeforeUnmount, ref } from 'vue'

let ytApi = null
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  if (ytApi) return ytApi
  ytApi = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev && prev()
      resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.onerror = () => reject(new Error('Could not load YouTube'))
    document.head.appendChild(s)
  })
  return ytApi
}

export function useClipSource() {
  const ready = ref(false)
  const ended = ref(false)
  const error = ref('')
  let kind = null
  let video = null
  let yt = null
  let offset = 0
  let endAt = null
  let poll = null

  // mount(clip, el): el is a <video> for files, or an empty <div> for YouTube.
  async function mount(clip, el, { controls = false, src = null } = {}) {
    destroy()
    ready.value = false
    ended.value = false
    error.value = ''
    if (clip.source === 'youtube') {
      kind = 'yt'
      offset = clip.ytStart ?? 0
      endAt = clip.ytEnd ?? null
      try {
        const YT = await loadYouTubeApi()
        yt = new YT.Player(el, {
          videoId: clip.youtubeId,
          width: '100%',
          height: '100%',
          playerVars: {
            start: Math.floor(offset),
            ...(endAt && !controls ? { end: Math.ceil(endAt) } : {}),
            controls: controls ? 1 : 0,
            disablekb: controls ? 0 : 1,
            fs: 0,
            rel: 0,
            playsinline: 1,
            iv_load_policy: 3,
            modestbranding: 1
          },
          events: {
            onReady: () => {
              yt.mute()
              ready.value = true
            },
            onStateChange: (e) => {
              if (e.data === 0) ended.value = true
            },
            onError: () => (error.value = 'This YouTube video cannot be played here.')
          }
        })
      } catch (e) {
        error.value = 'YouTube could not be loaded. Check your connection.'
      }
    } else {
      kind = 'file'
      video = el
      offset = 0
      endAt = null
      video.src = src || new URL(clip.file, document.baseURI).href
      video.onloadeddata = () => (ready.value = true)
      video.onended = () => (ended.value = true)
      video.onerror = () => (error.value = 'The video file could not be loaded.')
      video.load()
    }
  }

  function time() {
    if (kind === 'yt' && yt && yt.getCurrentTime) return Math.max(0, yt.getCurrentTime() - offset)
    if (kind === 'file' && video) return video.currentTime
    return 0
  }
  // Absolute position in the source video (used by the editor for YouTube segments).
  function absTime() {
    if (kind === 'yt' && yt && yt.getCurrentTime) return yt.getCurrentTime()
    return time()
  }

  function play() {
    ended.value = false
    if (kind === 'yt' && yt) {
      yt.seekTo(offset, true)
      yt.playVideo()
      clearInterval(poll)
      // The YouTube "end" parameter is not always exact, so also stop ourselves.
      poll = setInterval(() => {
        if (endAt && yt.getCurrentTime && yt.getCurrentTime() >= endAt - 0.05) {
          yt.pauseVideo()
          ended.value = true
          clearInterval(poll)
        }
      }, 100)
    } else if (video) {
      video.currentTime = 0
      return video.play()
    }
  }

  function pause() {
    if (kind === 'yt' && yt) yt.pauseVideo()
    else if (video) video.pause()
  }

  function seek(t) {
    if (kind === 'yt' && yt) yt.seekTo(offset + t, true)
    else if (video) video.currentTime = t
  }

  function duration() {
    if (kind === 'yt' && yt && yt.getDuration) return (endAt ?? yt.getDuration()) - offset
    if (video && isFinite(video.duration)) return video.duration
    return 0
  }

  function destroy() {
    clearInterval(poll)
    if (yt && yt.destroy) yt.destroy()
    yt = null
    if (video) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
    video = null
  }

  onBeforeUnmount(destroy)
  return { ready, ended, error, mount, play, pause, seek, time, absTime, duration, destroy }
}
