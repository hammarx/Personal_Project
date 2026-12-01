<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { scrollToElement } from '../motion'

const accentWords = ['expressive', 'successful', 'impressive'].map((word) => ({
  word,
  chars: [...word]
}))
const activeIndex = ref(0)
const leavingIndex = ref(null)

let cycleTimer = null
let leaveTimer = null

function scheduleNextWord(delay) {
  cycleTimer = window.setTimeout(() => {
    if (leaveTimer) window.clearTimeout(leaveTimer)
    leavingIndex.value = activeIndex.value
    activeIndex.value = (activeIndex.value + 1) % accentWords.length
    leaveTimer = window.setTimeout(() => (leavingIndex.value = null), 750)
    scheduleNextWord(3000)
  }, delay)
}

function scrollTo(id) {
  scrollToElement(document.getElementById(id))
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scheduleNextWord(2800)
  }
})

onUnmounted(() => {
  if (cycleTimer) window.clearTimeout(cycleTimer)
  if (leaveTimer) window.clearTimeout(leaveTimer)
})
</script>

<template>
  <section id="hero" class="hero-section">
    <div class="hero-inner">
      <div class="hero-meta">
        <p class="hero-eyebrow font-mono" v-reveal>
          <span class="eyebrow-name">HUSSEIN AMMAR</span>
          <span class="eyebrow-sep">—</span>
          <span class="eyebrow-role">CIVIL &amp; SOFTWARE ENGINEER</span>
          <span class="eyebrow-sep">/</span>
          <span class="eyebrow-loc">KIEL</span>
        </p>
        <span class="hero-index font-mono" v-reveal="{ delay: 80 }">01 / MAIN</span>
      </div>

      <h1 class="hero-title font-display">
        <span class="title-line" v-reveal="{ delay: 120 }">Building fast,</span>
        <span class="title-line" v-reveal="{ delay: 200 }">
          <span class="title-accent" role="text" :aria-label="accentWords[activeIndex].word">
            <span
              v-for="(item, index) in accentWords"
              :key="item.word"
              class="accent-word"
              :class="{ 'is-active': index === activeIndex, 'is-leaving': index === leavingIndex }"
              aria-hidden="true"
            >
              <span
                v-for="(ch, charIndex) in item.chars"
                :key="charIndex"
                class="accent-char"
                :style="{ '--i': charIndex }"
              >{{ ch }}</span>
            </span>
          </span> web systems.
        </span>
      </h1>

      <p class="hero-intro font-display" v-reveal="{ delay: 280 }">
        Civil and software engineer building digital platforms for social justice, legal
        advocacy, and the people behind the cases. I turn complex, high-stakes problems
        into clear, tactile interfaces that load fast and feel human.
      </p>

      <div class="hero-actions" v-reveal="{ delay: 360 }">
        <button class="hero-primary font-mono" type="button" @click="scrollTo('projects')">
          VIEW WORK <span aria-hidden="true">&rarr;</span>
        </button>
        <button class="hero-secondary font-mono" type="button" @click="scrollTo('contact')">
          GET IN TOUCH
        </button>
      </div>

      <div class="hero-foot font-mono" v-reveal="{ delay: 440 }">
        <button class="scroll-hint" type="button" @click="scrollTo('services')">
          SCROLL <span aria-hidden="true">&darr;</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  background-color: var(--paper);
}

.hero-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 6.5rem 1.5rem 3.5rem;
}

@media (min-width: 768px) {
  .hero-inner {
    padding: 7.5rem 1.5rem 4rem;
  }
}

.hero-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: var(--ink);
}

.eyebrow-role {
  color: var(--brand);
}

.eyebrow-sep {
  color: var(--ink-3);
  font-weight: 500;
}

.eyebrow-loc {
  color: var(--ink-2);
}

@media (max-width: 640px) {
  .hero-eyebrow {
    font-size: 10px;
    gap: 0.4rem;
  }
}

.hero-index {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--brand);
}

.hero-title {
  margin: 0 0 1.75rem;
  font-size: clamp(2.6rem, 6.5vw, 5.4rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.05em;
  color: var(--ink);
}

.title-line {
  display: block;
}

.title-accent {
  display: inline-grid;
  vertical-align: baseline;
  white-space: nowrap;
  perspective: 800px;
  color: var(--brand);
}

.accent-word {
  grid-area: 1 / 1;
  position: relative;
  display: inline-flex;
  transform-style: preserve-3d;
  pointer-events: none;
}

.accent-char {
  display: inline-block;
  color: var(--ink);
  opacity: 0;
  transform: translate3d(0, 0.42em, 0) rotateX(-90deg);
  filter: blur(6px);
  transform-origin: 50% 100%;
  transition:
    transform 0.58s var(--ease-out),
    opacity 0.38s ease,
    filter 0.5s ease,
    color 0.45s ease;
  transition-delay: calc(var(--i) * 26ms);
  will-change: transform, opacity, filter;
}

.title-line.is-revealed .accent-word.is-active .accent-char {
  color: var(--brand);
  opacity: 1;
  transform: translate3d(0, 0, 0) rotateX(0deg);
  filter: blur(0);
}

.title-line.is-revealed .accent-word.is-leaving .accent-char {
  opacity: 0;
  transform: translate3d(0, -0.4em, 0) rotateX(90deg);
  filter: blur(6px);
  transition-delay: calc(var(--i) * 16ms);
}

.accent-word::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.08em;
  height: 3px;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s ease;
}

.title-line.is-revealed .accent-word.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
  transition: transform 0.65s var(--ease-out) 0.24s;
}

.title-line.is-revealed .accent-word.is-leaving::after {
  transform: scaleX(0);
  transform-origin: right;
}

.hero-intro {
  max-width: 600px;
  margin: 0 0 2.25rem;
  font-size: clamp(1.1rem, 1.9vw, 1.4rem);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.015em;
  color: var(--ink-2);
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.hero-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 1rem 1.6rem;
  border: 1px solid var(--ink);
  border-radius: 999px;
  background: var(--ink);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
  transition: background 0.25s var(--ease-out), border-color 0.25s var(--ease-out);
}

.hero-primary span {
  transition: transform 0.25s var(--ease-out);
}

.hero-primary:hover {
  background: var(--brand);
  border-color: var(--brand);
}

.hero-primary:hover span {
  transform: translateX(4px);
}

.hero-secondary {
  padding: 0.4rem 0;
  border: 0;
  border-bottom: 1px solid var(--ink);
  background: transparent;
  color: var(--ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
  transition: color 0.25s var(--ease-out), border-color 0.25s var(--ease-out);
}

.hero-secondary:hover {
  color: var(--brand);
  border-color: var(--brand);
}

.hero-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--ink-3);
}

.scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  letter-spacing: inherit;
  color: var(--ink-2);
  cursor: pointer;
  transition: color 0.25s var(--ease-out);
}

.scroll-hint span {
  color: var(--brand);
  transition: transform 0.25s var(--ease-out);
}

.scroll-hint:hover {
  color: var(--ink);
}

.scroll-hint:hover span {
  transform: translateY(3px);
}

@media (max-width: 640px) {
  .hero-meta,
  .hero-foot {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-actions {
    gap: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .accent-char,
  .accent-word::after {
    transition: none !important;
    filter: none !important;
  }
}
</style>
