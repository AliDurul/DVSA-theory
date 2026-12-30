<script setup>
// "Install as an app" sheet. Opens by itself once, a few seconds after the first visit to the Home page
// (never during a test), and again whenever the Home page card is tapped.
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { install, canOffer, closeInstall, markAutoShown, runInstall } from '../composables/useInstall.js'

const route = useRoute()
const dlg = ref(null)
let timer = 0

function scheduleAuto() {
  clearTimeout(timer)
  if (route.path !== '/' || install.autoShown || !canOffer()) return
  timer = setTimeout(() => {
    if (route.path === '/' && !install.autoShown && canOffer()) {
      markAutoShown()
      install.open = true
    }
  }, 3000)
}
watch(() => [route.path, install.canPrompt], scheduleAuto, { immediate: true })
onBeforeUnmount(() => clearTimeout(timer))

watch(
  () => install.open,
  async (open) => {
    await nextTick()
    const d = dlg.value
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }
)
const onClick = (e) => e.target === dlg.value && closeInstall()
const iconUrl = new URL('icons/apple-touch-icon.png', document.baseURI).href
</script>

<template>
  <dialog ref="dlg" class="sheet install-sheet" aria-labelledby="install-title" @close="install.open && closeInstall()" @click="onClick">
    <div class="sheet-body">
      <div class="row" style="flex-wrap: nowrap; gap: 14px; align-items: center">
        <img :src="iconUrl" alt="" width="56" height="56" style="border-radius: 13px; flex: none" />
        <div>
          <h2 id="install-title" style="margin: 0">Install Theory Route</h2>
          <p class="small muted" style="margin: 2px 0 0">Opens from your Home Screen, full screen, and works offline.</p>
        </div>
      </div>

      <!-- Android / desktop: the browser can install it for us -->
      <template v-if="install.canPrompt">
        <p style="margin: 16px 0">Add the app to this device so you can open it like any other app?</p>
        <div class="row" style="justify-content: flex-end">
          <button class="btn ghost" @click="closeInstall">Not now</button>
          <button class="btn green" @click="runInstall">Install</button>
        </div>
      </template>

      <!-- iPhone / iPad inside an app such as Instagram -->
      <template v-else-if="install.ios && install.inApp">
        <p style="margin: 16px 0">Open this page in <b>Safari</b> to install it on your Home Screen.</p>
        <div class="row" style="justify-content: flex-end"><button class="btn" @click="closeInstall">OK</button></div>
      </template>

      <!-- iPhone / iPad: show the steps -->
      <template v-else-if="install.ios">
        <ol class="install-steps">
          <li>
            Tap the <b>Share</b> button
            <svg class="ios-icon" viewBox="0 0 24 24" aria-label="Share icon"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" /><path d="M8 11H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2" /></svg>
            <span class="muted">{{ install.iosChrome ? '(top right, next to the address bar)' : '(in the bar at the bottom of Safari)' }}</span>
          </li>
          <li>
            Scroll down and choose <b>Add to Home Screen</b>
            <svg class="ios-icon" viewBox="0 0 24 24" aria-label="Add icon"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8.5v7M8.5 12h7" /></svg>
          </li>
          <li>Tap <b>Add</b> in the top right corner.</li>
        </ol>
        <div class="row" style="justify-content: flex-end"><button class="btn" @click="closeInstall">Got it</button></div>
      </template>
    </div>
  </dialog>
</template>
