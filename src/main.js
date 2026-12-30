import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import './composables/useInstall.js' // listens for the browser's install offer from the first moment
import './styles.css'

createApp(App).use(router).mount('#app')

// Service worker: makes the app installable and lets it open offline.
// Skipped where it isn't allowed (http, sandboxed previews).
try {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {})
    })
  }
} catch (e) {
  /* not available here */
}
