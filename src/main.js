import { createApp } from 'vue'
import 'lenis/dist/lenis.css'
import './style.css'
import App from './App.vue'
import { initMotion } from './motion'
import { reveal } from './directives/reveal'

const app = createApp(App)
app.directive('reveal', reveal)
app.mount('#app')

// Mount first so Lenis measures the real document height, then share its
// ticker with ScrollTrigger for perfectly synced scroll-linked animation.
initMotion()
