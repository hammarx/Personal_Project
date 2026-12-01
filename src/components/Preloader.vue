<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['loaded'])

const isVisible = ref(true)
const isExpanded = ref(false)
const firstRest = 'ussein'.split('')
const lastRest = 'mmar'.split('')

let timers = []

onMounted(() => {
  timers.push(setTimeout(() => (isExpanded.value = true), 320))
  timers.push(
    setTimeout(() => {
      isVisible.value = false
      emit('loaded')
    }, 1750)
  )
})

onUnmounted(() => {
  timers.forEach(clearTimeout)
  timers = []
})
</script>

<template>
  <Transition name="preloader-fade">
    <div v-if="isVisible" class="preloader-overlay">
      <div class="preloader-stage">
        <div :class="['preloader-brand', { 'is-expanded': isExpanded }]" aria-label="Hussein Ammar">
          <span class="pb-wordmark">
            <span class="pb-char">h</span>

            <span class="pb-group">
              <span class="pb-inner">
                <span
                  v-for="(ch, idx) in firstRest"
                  :key="'f-' + idx"
                  class="pb-char pb-char--reveal"
                  :style="{ '--i': idx }"
                >{{ ch }}</span>
              </span>
            </span>

            <span class="pb-char pb-char--last-start">a</span>

            <span class="pb-group">
              <span class="pb-inner">
                <span
                  v-for="(ch, idx) in lastRest"
                  :key="'l-' + idx"
                  class="pb-char pb-char--last pb-char--reveal"
                  :style="{ '--i': idx + firstRest.length }"
                >{{ ch }}</span>
              </span>
            </span>

            <svg class="pb-asterisk" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>

            <span class="pb-underline" aria-hidden="true"></span>
          </span>
        </div>

        <div class="preloader-caption font-mono">
          <span>HUSSEIN AMMAR</span>
          <span class="preloader-line"><span></span></span>
          <span>LOADING</span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.preloader-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: #0d0d0f;
  color: #f3f0e7;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.preloader-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.preloader-brand {
  transform: scale(0.96);
  opacity: 0;
  animation: brand-in 0.45s var(--ease-out) forwards;
}

@keyframes brand-in {
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.pb-wordmark {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 6vw, 3.4rem);
  line-height: 1;
  color: #f3f0e7;
}

.pb-char {
  display: inline-block;
  font-weight: 800;
  letter-spacing: -0.055em;
}

.pb-char--last-start {
  font-weight: 600;
  margin-left: 0.02em;
}

.pb-char--last {
  font-weight: 400;
  font-style: italic;
  letter-spacing: -0.015em;
  color: rgba(243, 240, 231, 0.72);
}

.pb-group {
  display: inline-grid;
  grid-template-columns: 0fr;
  overflow: hidden;
}

.pb-inner {
  min-width: 0;
  overflow: hidden;
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
}

.pb-char--reveal {
  opacity: 0;
  transform: translateY(0.28em);
  clip-path: inset(0 0 100% 0);
  transition:
    opacity 0.35s ease,
    transform 0.5s var(--ease-out),
    clip-path 0.5s var(--ease-out);
  transition-delay: calc(var(--i) * 24ms);
}

.preloader-brand.is-expanded .pb-group {
  grid-template-columns: 1fr;
}

.preloader-brand.is-expanded .pb-inner {
  min-width: max-content;
}

.preloader-brand.is-expanded .pb-char--reveal {
  opacity: 1;
  transform: translateY(0);
  clip-path: inset(0 0 -15% 0);
}

.pb-asterisk {
  align-self: flex-start;
  margin-left: 0.18rem;
  margin-top: 0.18rem;
  color: var(--brand);
  flex-shrink: 0;
}

.pb-underline {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.45rem;
  height: 2px;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.7s var(--ease-out) 0.1s;
}

.preloader-brand.is-expanded .pb-underline {
  transform: scaleX(1);
}

.preloader-caption {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: #6e6e77;
}

.preloader-line {
  width: 110px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.preloader-line span {
  display: block;
  height: 100%;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: left;
  animation: line-fill 1.15s var(--ease-out) 0.2s forwards;
}

@keyframes line-fill {
  to {
    transform: scaleX(1);
  }
}

.preloader-fade-leave-active {
  transition:
    opacity 0.5s var(--ease-out),
    transform 0.5s var(--ease-out);
}

.preloader-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
