// "Install as an app" state, shared by the prompt and the Home page card.
// Android/desktop Chrome: the browser offers install through `beforeinstallprompt`; we keep that event
// and call prompt() when the learner says yes. iPhone/iPad: sites cannot install themselves, so we
// show the Share → Add to Home Screen steps instead.
import { reactive } from 'vue'

const KEY = 'theory-route-install'
const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch (e) {
    return {}
  }
}
function save(v) {
  try {
    localStorage.setItem(KEY, JSON.stringify(v))
  } catch (e) {
    /* storage unavailable */
  }
}

const isStandalone = () => {
  try {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
  } catch (e) {
    return false
  }
}

const isIOS = /iPad|iPhone|iPod/.test(ua) || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export const install = reactive({
  standalone: typeof window !== 'undefined' ? isStandalone() : false,
  ios: isIOS,
  iosChrome: isIOS && /CriOS/.test(ua),
  inApp: /FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|TikTok|Snapchat|LinkedInApp/.test(ua),
  canPrompt: false, // the browser has offered install (Android/desktop)
  open: false,
  autoShown: !!readSaved().autoShown, // the first-visit prompt has already appeared once
  installed: false
})

let deferred = null

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e
    install.canPrompt = true
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    install.canPrompt = false
    install.installed = true
    install.open = false
  })
}

// Whether there is anything useful to offer on this device.
export const canOffer = () => !install.standalone && !install.installed && (install.canPrompt || install.ios)

export function openInstall() {
  install.open = true
}

export function markAutoShown() {
  install.autoShown = true
  save({ ...readSaved(), autoShown: true })
}

export function closeInstall() {
  install.open = false
}

export async function runInstall() {
  if (!deferred) return
  const e = deferred
  deferred = null
  install.canPrompt = false
  install.open = false
  try {
    await e.prompt()
    await e.userChoice
  } catch (err) {
    /* prompt not available */
  }
}
