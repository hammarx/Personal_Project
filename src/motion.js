import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let rafId = null

/**
 * OTTO-style motion foundation: inertial scrolling with ScrollTrigger kept in
 * sync. Lenis runs on its own rAF loop so it never sleeps when GSAP has no
 * active tweens.
 */
export function initMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    document.documentElement.classList.add('reduce-motion')
    return { lenis: null, gsap, ScrollTrigger }
  }

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4
  })

  lenis.on('scroll', ScrollTrigger.update)

  const raf = (time) => {
    lenis.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  document.addEventListener('click', onAnchorClick)

  return { lenis, gsap, ScrollTrigger }
}

function onAnchorClick(event) {
  if (!lenis) return
  const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
  if (!anchor) return

  const selector = anchor.getAttribute('href')
  if (!selector || selector === '#') return

  const target = document.querySelector(selector)
  if (!target) return

  event.preventDefault()
  scrollToElement(target)
}

/** Single entry point for in-page scrolling — keeps CTAs and nav on the same easing. */
export function scrollToElement(target, options = {}) {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return

  if (lenis) {
    lenis.scrollTo(element, { offset: -80, ...options })
  } else {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function destroyMotion() {
  if (rafId) cancelAnimationFrame(rafId)
  document.removeEventListener('click', onAnchorClick)
  if (lenis) lenis.destroy()
  lenis = null
  rafId = null
}

export { gsap, ScrollTrigger }
