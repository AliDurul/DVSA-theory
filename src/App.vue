<script setup>
import { useRoute } from 'vue-router'
import InstallPrompt from './components/InstallPrompt.vue'

const route = useRoute()

const icons = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  topics: 'M4 5h16M4 12h16M4 19h10',
  mock: 'M9 3h6M12 3v3M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2',
  signs: 'M12 3l10 17H2z',
  more: 'M5 12h.01M12 12h.01M19 12h.01'
}

const nav = [
  { to: '/', en: 'Home', icon: 'home' },
  { to: '/topics', en: 'Topics', icon: 'topics', match: ['/topics', '/practice'] },
  { to: '/mock', en: 'Mock test', icon: 'mock' },
  { to: '/signs', en: 'Signs', icon: 'signs' },
  { to: '/review', en: 'Mistakes' },
  { to: '/hazard', en: 'Hazard perception', match: ['/hazard'] },
  { to: '/guide', en: 'Exam guide & tables' },
  { to: '/sources', en: 'Sources' }
]

const tabs = [
  nav[0],
  nav[1],
  nav[2],
  nav[3],
  { to: '/guide', en: 'More', icon: 'more', match: ['/guide', '/review', '/hazard', '/sources'] }
]

const isActive = (item) => item.match && item.match.some((p) => route.path.startsWith(p))
</script>

<template>
  <div class="shell">
    <aside class="rail" aria-label="Main navigation">
      <router-link to="/" class="brand"><span class="brand-mark">L</span>Theory Test Route</router-link>
      <router-link v-for="item in nav" :key="item.to" :to="item.to" class="nav" :class="{ active: isActive(item) }">
        {{ item.en }}
      </router-link>
      <div class="spacer"></div>
    </aside>

    <header class="topbar">
      <router-link to="/" class="brand"><span class="brand-mark">L</span>Theory Route</router-link>
    </header>

    <main class="main">
      <router-view :key="route.fullPath" />
    </main>
    <InstallPrompt />

    <nav class="tabbar" aria-label="Tabs">
      <router-link v-for="t in tabs" :key="t.en" :to="t.to" :class="{ active: isActive(t) }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="icons[t.icon]" /></svg>
        {{ t.en }}
      </router-link>
    </nav>
  </div>
</template>
