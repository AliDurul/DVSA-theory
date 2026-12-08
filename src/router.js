import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/topics', name: 'topics', component: () => import('./views/Topics.vue') },
  { path: '/topics/:id', name: 'lesson', component: () => import('./views/Lesson.vue'), props: true },
  { path: '/practice/:topic?', name: 'practice', component: () => import('./views/Practice.vue'), props: true },
  { path: '/mock', name: 'mock', component: () => import('./views/Mock.vue') },
  { path: '/signs', name: 'signs', component: () => import('./views/Signs.vue') },
  { path: '/review', name: 'review', component: () => import('./views/Review.vue') },
  { path: '/hazard', name: 'hazard', component: () => import('./views/Hazard.vue') },
  { path: '/hazard/clip/:id', name: 'hazard-clip', component: () => import('./views/HazardClip.vue'), props: true },
  { path: '/hazard/editor', name: 'hazard-editor', component: () => import('./views/HazardEditor.vue') },
  { path: '/guide', name: 'guide', component: () => import('./views/Guide.vue') },
  { path: '/sources', name: 'sources', component: () => import('./views/Sources.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})
