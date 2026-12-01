<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap, ScrollTrigger } from '../motion'

const sections = [
  { id: 'hero', num: '01', label: 'MAIN' },
  { id: 'services', num: '02', label: 'SERVICES & STRATEGY' },
  { id: 'projects', num: '03', label: 'WORK' },
  { id: 'contact', num: '04', label: 'CONTACT' }
]

const railTotal = String(sections.length).padStart(2, '0')

const currentIndex = ref(0)

const progressEl = ref(null)
const railFillEl = ref(null)
const railCurrentEl = ref(null)
const flashEl = ref(null)
const flashNumberEl = ref(null)
const flashNameEl = ref(null)
const flashRuleEl = ref(null)

let triggers = []
let stackTweens = []
let sectionEls = []
let flashTl = null
let reduceMotion = false
let hasInitialized = false

function updateProgress(self) {
  if (progressEl.value) {
    progressEl.value.style.transform = `scaleX(${self.progress})`
  }
  if (railFillEl.value) {
    railFillEl.value.style.transform = `scaleY(${self.progress})`
  }

  const marker = window.scrollY + window.innerHeight * 0.45
  let nextIndex = 0
  sectionEls.forEach((el, index) => {
    if (el.getBoundingClientRect().top + window.scrollY <= marker) {
      nextIndex = index
    }
  })
  if (!hasInitialized) {
    hasInitialized = true
    currentIndex.value = nextIndex
    if (railCurrentEl.value) {
      railCurrentEl.value.textContent = sections[nextIndex].num
    }
    return
  }

  activate(nextIndex)
}

function activate(index) {
  if (currentIndex.value === index) return

  const previous = currentIndex.value
  currentIndex.value = index
  const section = sections[index]

  if (railCurrentEl.value) {
    railCurrentEl.value.textContent = section.num
  }

  if (reduceMotion) return

  if (railCurrentEl.value) {
    gsap.fromTo(
      railCurrentEl.value,
      { yPercent: previous < index ? 80 : -80, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    )
  }

  if (flashNumberEl.value) flashNumberEl.value.textContent = section.num
  if (flashNameEl.value) flashNameEl.value.textContent = section.label

  if (flashTl) flashTl.kill()
  flashTl = gsap.timeline()
  flashTl
    .set(flashEl.value, { autoAlpha: 1, y: 24, clipPath: 'inset(0 0 100% 0)' })
    .to(flashEl.value, {
      y: 0,
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.55,
      ease: 'power3.out'
    })
    .fromTo(
      flashRuleEl.value,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.5, ease: 'power3.out' },
      '-=0.5'
    )
    .to(flashEl.value, {
      autoAlpha: 0,
      y: -18,
      clipPath: 'inset(0 100% 0 0)',
      duration: 0.45,
      ease: 'power2.in'
    }, '+=0.28')
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  sectionEls = sections
    .map((section) => document.getElementById(section.id))
    .filter(Boolean)

  const main = document.querySelector('main')
  if (main) {
    const trigger = ScrollTrigger.create({
      trigger: main,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: updateProgress
    })
    triggers.push(trigger)
    updateProgress(trigger)
  }

  if (!reduceMotion) {
    sectionEls.slice(1).forEach((el, index) => {
      const previous = sectionEls[index]
      const target = getComputedStyle(el).getPropertyValue('--stack-radius').trim() || '24px'

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'top 12%',
          scrub: 0.5
        }
      })

      tl.fromTo(
        el,
        {
          yPercent: 12,
          scale: 0.94,
          transformOrigin: '50% 0%',
          '--stack-radius': '56px',
          '--stack-shadow': '0.28'
        },
        {
          yPercent: 0,
          scale: 1,
          '--stack-radius': target,
          '--stack-shadow': '0.08',
          ease: 'none'
        },
        0
      ).fromTo(
        previous,
        { scale: 1, y: 0 },
        { scale: 0.97, y: -36, ease: 'none', immediateRender: false },
        0
      )

      stackTweens.push(tl)
    })
  }

  ScrollTrigger.refresh()
})

onUnmounted(() => {
  triggers.forEach((trigger) => trigger.kill())
  triggers = []
  stackTweens.forEach((tween) => {
    if (tween.scrollTrigger) tween.scrollTrigger.kill()
    tween.kill()
  })
  stackTweens = []
  sectionEls = []
  hasInitialized = false
  if (flashTl) flashTl.kill()
})
</script>

<template>
  <div class="scroll-experience" aria-hidden="true">
    <div class="scroll-progress">
      <span ref="progressEl"></span>
    </div>

    <div class="chapter-rail font-mono">
      <span ref="railCurrentEl" class="rail-current">01</span>
      <span class="rail-track"><span ref="railFillEl"></span></span>
      <span class="rail-total">{{ railTotal }}</span>
    </div>

    <div ref="flashEl" class="chapter-flash">
      <span ref="flashNumberEl" class="flash-number font-display">01</span>
      <span class="flash-copy">
        <span ref="flashNameEl" class="flash-name font-mono">MAIN</span>
        <span ref="flashRuleEl" class="flash-rule"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 95;
  pointer-events: none;
}

.scroll-progress span {
  display: block;
  height: 100%;
  width: 100%;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: left;
}

.chapter-rail {
  position: fixed;
  right: 1.5rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--ink-3);
  pointer-events: none;
}

.rail-current {
  color: var(--brand);
}

.rail-track {
  display: block;
  width: 1px;
  height: 84px;
  background-color: var(--line-strong);
  overflow: hidden;
}

.rail-track span {
  display: block;
  width: 100%;
  height: 100%;
  background-color: var(--brand);
  transform: scaleY(0);
  transform-origin: top;
}

.chapter-flash {
  position: fixed;
  left: 45px;
  bottom: 2rem;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 1rem;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.flash-number {
  font-size: clamp(3rem, 7vw, 5.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px var(--brand);
}

.flash-copy {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.flash-name {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--ink-2);
}

.flash-rule {
  display: block;
  width: 72px;
  height: 2px;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: left;
}

@media (max-width: 640px) {
  .chapter-rail {
    right: 1rem;
  }

  .chapter-flash {
    left: 1.5rem;
    bottom: 1.5rem;
  }

  .flash-number {
    font-size: 3.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapter-flash {
    display: none;
  }
}
</style>
